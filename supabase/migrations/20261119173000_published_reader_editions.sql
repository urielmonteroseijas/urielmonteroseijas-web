-- Ediciones publicadas de Prometheus Studio (no aplicada todavía).

CREATE TABLE IF NOT EXISTS public.published_reader_editions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  piece_id text NOT NULL,
  revision integer NOT NULL CHECK (revision > 0),
  schema_version text NOT NULL DEFAULT 'prometheus.reader.v1',
  payload jsonb NOT NULL,
  assets jsonb NOT NULL DEFAULT '[]'::jsonb,
  status text NOT NULL CHECK (status IN ('published', 'archived')),
  is_active boolean NOT NULL DEFAULT false,
  published_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (piece_id, revision)
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_published_reader_editions_active
  ON public.published_reader_editions (piece_id)
  WHERE is_active = true;

ALTER TABLE public.published_reader_editions ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can read active published editions" ON public.published_reader_editions;
CREATE POLICY "Public can read active published editions"
  ON public.published_reader_editions
  FOR SELECT
  TO anon, authenticated
  USING (status = 'published' AND is_active = true);
