-- Migración idempotente · Medición anónima de visitas, lecturas y clics.
-- No guarda IP, correo ni identificador de visitante.
-- Proyecto Supabase: uospwkeipycoodqduall (Boke Noir)

CREATE TABLE IF NOT EXISTS public.portal_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  event_type text NOT NULL CHECK (
    event_type IN (
      'page_view',
      'reader_open',
      'reader_complete',
      'amazon_click',
      'social_click',
      'video_play'
    )
  ),
  piece_id text,
  route text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  meta jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_portal_events_created_at
  ON public.portal_events (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_portal_events_type_created
  ON public.portal_events (event_type, created_at DESC);

ALTER TABLE public.portal_events ENABLE ROW LEVEL SECURITY;

-- Cero policies públicas sobre portal_events:
-- ningún cliente anónimo puede listar o inspeccionar eventos de navegación.

CREATE OR REPLACE FUNCTION public.record_portal_event(
  p_event_type text,
  p_piece_id text DEFAULT NULL,
  p_route text DEFAULT NULL,
  p_utm_source text DEFAULT NULL,
  p_utm_medium text DEFAULT NULL,
  p_utm_campaign text DEFAULT NULL,
  p_meta jsonb DEFAULT '{}'::jsonb
)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_type text := trim(coalesce(p_event_type, ''));
BEGIN
  IF v_type NOT IN (
    'page_view',
    'reader_open',
    'reader_complete',
    'amazon_click',
    'social_click',
    'video_play'
  ) THEN
    RAISE EXCEPTION 'Tipo de evento no permitido';
  END IF;

  INSERT INTO public.portal_events (
    event_type,
    piece_id,
    route,
    utm_source,
    utm_medium,
    utm_campaign,
    meta
  )
  VALUES (
    v_type,
    NULLIF(left(trim(coalesce(p_piece_id, '')), 120), ''),
    NULLIF(left(trim(coalesce(p_route, '')), 200), ''),
    NULLIF(left(lower(trim(coalesce(p_utm_source, ''))), 64), ''),
    NULLIF(left(lower(trim(coalesce(p_utm_medium, ''))), 64), ''),
    NULLIF(left(trim(coalesce(p_utm_campaign, '')), 96), ''),
    CASE WHEN pg_column_size(p_meta) <= 1024 THEN coalesce(p_meta, '{}'::jsonb) ELSE '{}'::jsonb END
  );
END;
$$;

REVOKE ALL ON FUNCTION public.record_portal_event(text, text, text, text, text, text, jsonb) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.record_portal_event(text, text, text, text, text, text, jsonb) TO anon, authenticated;

CREATE OR REPLACE FUNCTION public.get_portal_funnel_summary(p_days integer DEFAULT 30)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_days integer := GREATEST(1, LEAST(coalesce(p_days, 30), 365));
  v_since timestamptz := now() - make_interval(days => v_days);
  v_by_event jsonb;
  v_by_source jsonb;
  v_by_piece jsonb;
  v_opens bigint;
  v_completes bigint;
BEGIN
  SELECT coalesce(jsonb_object_agg(event_type, total), '{}'::jsonb)
  INTO v_by_event
  FROM (
    SELECT event_type, count(*)::bigint AS total
    FROM public.portal_events
    WHERE created_at >= v_since
    GROUP BY event_type
  ) t;

  SELECT count(*) INTO v_opens
  FROM public.portal_events
  WHERE created_at >= v_since AND event_type = 'reader_open';

  SELECT count(*) INTO v_completes
  FROM public.portal_events
  WHERE created_at >= v_since AND event_type = 'reader_complete';

  SELECT coalesce(jsonb_agg(row_to_json(s)), '[]'::jsonb)
  INTO v_by_source
  FROM (
    SELECT
      coalesce(utm_source, 'direct') AS utm_source,
      count(*)::bigint AS events,
      count(*) FILTER (WHERE event_type = 'reader_open')::bigint AS reader_opens,
      count(*) FILTER (WHERE event_type = 'reader_complete')::bigint AS reader_completes,
      count(*) FILTER (WHERE event_type = 'amazon_click')::bigint AS conversions
    FROM public.portal_events
    WHERE created_at >= v_since
    GROUP BY coalesce(utm_source, 'direct')
    ORDER BY events DESC
    LIMIT 20
  ) s;

  SELECT coalesce(jsonb_agg(row_to_json(p)), '[]'::jsonb)
  INTO v_by_piece
  FROM (
    SELECT
      piece_id,
      count(*) FILTER (WHERE event_type = 'reader_open')::bigint AS opens,
      count(*) FILTER (WHERE event_type = 'reader_complete')::bigint AS completes,
      count(*) FILTER (WHERE event_type = 'amazon_click')::bigint AS amazon_clicks
    FROM public.portal_events
    WHERE created_at >= v_since AND piece_id IS NOT NULL
    GROUP BY piece_id
    ORDER BY opens DESC, amazon_clicks DESC
    LIMIT 30
  ) p;

  RETURN jsonb_build_object(
    'days', v_days,
    'by_event', v_by_event,
    'completion_rate_pct', CASE WHEN v_opens > 0 THEN round((v_completes::numeric / v_opens::numeric) * 100, 1) ELSE 0 END,
    'by_source', v_by_source,
    'by_piece', v_by_piece
  );
END;
$$;

REVOKE ALL ON FUNCTION public.get_portal_funnel_summary(integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.get_portal_funnel_summary(integer) TO service_role;
