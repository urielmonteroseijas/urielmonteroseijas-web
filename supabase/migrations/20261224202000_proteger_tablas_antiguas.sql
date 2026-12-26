-- Tablas de versiones anteriores de la web: sin acceso con la clave pública.
-- No borra datos. Ya aplicada en Supabase.
ALTER TABLE public.multimedia_personajes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cronologia ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.usuarios_lectura ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.capitulos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.transacciones ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.multimedia ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
