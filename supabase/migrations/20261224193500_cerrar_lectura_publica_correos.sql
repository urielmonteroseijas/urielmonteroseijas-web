-- Los correos del boletín y los mensajes de contacto dejan de ser legibles
-- con la clave pública de la web. No borra datos.
ALTER TABLE public.newsletter ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Anyone can read subscriptions" ON public.newsletter_subscribers;
DROP POLICY IF EXISTS "Anyone can read messages" ON public.contact_messages;
