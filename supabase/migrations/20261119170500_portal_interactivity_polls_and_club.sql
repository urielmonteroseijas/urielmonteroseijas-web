-- Migracion idempotente para interactividad real del portal:
-- encuestas de 1 clic + Club de Complices con RLS estricto y funciones RPC SECURITY DEFINER.
-- Proyecto Supabase: uospwkeipycoodqduall (Boke Noir)

CREATE TABLE IF NOT EXISTS public.portal_polls (
  id text PRIMARY KEY,
  question text NOT NULL,
  options jsonb NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.portal_poll_votes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  poll_id text NOT NULL REFERENCES public.portal_polls(id) ON DELETE CASCADE,
  option_id text NOT NULL,
  voter_token text NOT NULL CHECK (char_length(trim(voter_token)) BETWEEN 8 AND 128),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (poll_id, voter_token)
);

CREATE INDEX IF NOT EXISTS idx_portal_poll_votes_poll_option
  ON public.portal_poll_votes (poll_id, option_id);

CREATE TABLE IF NOT EXISTS public.club_complices_subscribers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL UNIQUE CHECK (email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  source text NOT NULL DEFAULT 'portal',
  consent_rgpd boolean NOT NULL CHECK (consent_rgpd = true),
  is_active boolean NOT NULL DEFAULT true,
  unsubscribe_token uuid NOT NULL DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.portal_polls ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.portal_poll_votes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.club_complices_subscribers ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can read portal poll definitions" ON public.portal_polls;
CREATE POLICY "Public can read portal poll definitions"
  ON public.portal_polls
  FOR SELECT
  TO anon, authenticated
  USING (true);

-- Cero policies publicas en portal_poll_votes y club_complices_subscribers:
-- ninguna peticion con anon key puede listar correos ni votos individuales.

INSERT INTO public.portal_polls (id, question, options)
VALUES
  (
    'fenicia-hilo',
    '¿Qué hilo de La Pequeña Fenicia quieres leer antes en el próximo adelanto?',
    '[
      {"id": "pacto-1962", "label": "El pacto de 1962 y Mario Salazar en Málaga"},
      {"id": "ray-salazar-1995", "label": "Ray Salazar, Eugenia y Blanca en los noventa"},
      {"id": "expediente-torremolinos", "label": "Los archivos policiales de La Isla de la Libertad"}
    ]'::jsonb
  ),
  (
    'fenicia-sospechoso',
    'Termómetro de sospecha: ¿en quién confías menos tras leer el arranque?',
    '[
      {"id": "mario-salazar", "label": "Mario Salazar (1962) · El hombre del traje gris que no fuma en público"},
      {"id": "klaus-zimmerman", "label": "Klaus-Otto Zimmerman · El banquero alemán que solo bebe agua con gas"},
      {"id": "blanca-segura", "label": "Blanca Segura · La recién llegada que brinda demasiado pronto"},
      {"id": "valcarcel", "label": "Teniente Coronel Valcárcel · El militar que firma el pacto con asco"}
    ]'::jsonb
  ),
  (
    'delirios-veredicto',
    '¿Cuál de estas dinámicas ves más a menudo en tu día a día?',
    '[
      {"id": "dedo-acusador", "label": "El dedo acusador: quien menos produce marca la vara de medir"},
      {"id": "sindrome-bruselas", "label": "Síndrome de Bruselas: seguir la nuca de delante sin mirar el cartel"},
      {"id": "tres-favores", "label": "Teoría de los 3 favores: de la gratitud eterna a la exigencia"},
      {"id": "moral-goma", "label": "Brújula moral de goma: mis despistes son humanos, los tuyos delito"}
    ]'::jsonb
  ),
  (
    'apocrifa-verdad',
    '¿Cuál de estas burradas crees que esconde un 1% de verdad?',
    '[
      {"id": "spielberg", "label": "El forcejeo con Spielberg en el Dolby Theatre"},
      {"id": "nobel", "label": "Estocolmo aceptando la camisa hawaiana en el Konserthuset"},
      {"id": "playboy", "label": "Hugh Hefner leyendo Boke Noir antes de bajar a cenar"},
      {"id": "ninguna", "label": "Ninguna, pero casi todas las solapas literarias mienten peor"}
    ]'::jsonb
  )
ON CONFLICT (id) DO NOTHING;

CREATE OR REPLACE FUNCTION public.get_portal_poll_results(p_poll_id text)
RETURNS TABLE(option_id text, votes bigint)
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT opt.elem ->> 'id' AS option_id,
         COUNT(v.id)::bigint AS votes
  FROM public.portal_polls p
  CROSS JOIN LATERAL jsonb_array_elements(p.options) AS opt(elem)
  LEFT JOIN public.portal_poll_votes v
    ON v.poll_id = p.id
   AND v.option_id = (opt.elem ->> 'id')
  WHERE p.id = p_poll_id
  GROUP BY opt.elem ->> 'id', opt.elem;
$$;

CREATE OR REPLACE FUNCTION public.vote_portal_poll(
  p_poll_id text,
  p_option_id text,
  p_voter_token text
)
RETURNS TABLE(option_id text, votes bigint)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_clean_token text := trim(coalesce(p_voter_token, ''));
  v_valid boolean;
BEGIN
  IF char_length(v_clean_token) < 8 OR char_length(v_clean_token) > 128 THEN
    RAISE EXCEPTION 'Token de votante no válido';
  END IF;

  SELECT EXISTS (
    SELECT 1
    FROM public.portal_polls p
    WHERE p.id = p_poll_id
      AND EXISTS (
        SELECT 1
        FROM jsonb_array_elements(p.options) AS elem
        WHERE elem ->> 'id' = p_option_id
      )
  ) INTO v_valid;

  IF NOT v_valid THEN
    RAISE EXCEPTION 'Encuesta u opción desconocida';
  END IF;

  INSERT INTO public.portal_poll_votes (poll_id, option_id, voter_token)
  VALUES (p_poll_id, p_option_id, v_clean_token)
  ON CONFLICT (poll_id, voter_token)
  DO UPDATE SET
    option_id = EXCLUDED.option_id,
    updated_at = now();

  RETURN QUERY
  SELECT r.option_id, r.votes
  FROM public.get_portal_poll_results(p_poll_id) AS r;
END;
$$;

CREATE OR REPLACE FUNCTION public.join_club_complices(
  p_email text,
  p_consent boolean,
  p_source text DEFAULT 'portal'
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_email text := lower(trim(coalesce(p_email, '')));
  v_source text := left(coalesce(nullif(trim(p_source), ''), 'portal'), 64);
  v_inserted_id uuid;
BEGIN
  IF p_consent IS DISTINCT FROM true THEN
    RAISE EXCEPTION 'Debes aceptar el consentimiento para unirte';
  END IF;

  IF v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' OR char_length(v_email) > 254 THEN
    RAISE EXCEPTION 'Correo electrónico no válido';
  END IF;

  INSERT INTO public.club_complices_subscribers (email, source, consent_rgpd)
  VALUES (v_email, v_source, true)
  ON CONFLICT (email) DO NOTHING
  RETURNING id INTO v_inserted_id;

  RETURN jsonb_build_object(
    'ok', true,
    'already_joined', (v_inserted_id IS NULL)
  );
END;
$$;

REVOKE ALL ON FUNCTION public.get_portal_poll_results(text) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.vote_portal_poll(text, text, text) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.join_club_complices(text, boolean, text) FROM PUBLIC;

GRANT EXECUTE ON FUNCTION public.get_portal_poll_results(text) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.vote_portal_poll(text, text, text) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.join_club_complices(text, boolean, text) TO anon, authenticated;
