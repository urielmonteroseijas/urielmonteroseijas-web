export interface SocialProfile {
  id: 'instagram' | 'youtube';
  label: string;
  shortLabel: string;
  handle: string;
  url: string;
}

export const SITE_NAME = 'Uriel Montero Seijas';
export const SITE_URL = 'https://urielmonteroseijas.com';
export const CONTACT_EMAIL = 'contacto@urielmonteroseijas.com';

/**
 * Enlace de Stripe Payment Link para financiar pilotos del modo ShowRunner.
 * Por defecto apunta al enlace configurado en el entorno de prueba (override mediante VITE_SHOWRUNNER_STRIPE_URL al pasar a livemode).
 */
export const SHOWRUNNER_STRIPE_URL: string =
  import.meta.env.VITE_SHOWRUNNER_STRIPE_URL?.trim() ||
  'https://buy.stripe.com/test_28E5kw92f77Y2ts8D6cMM01';

/**
 * Lectura de ediciones publicadas desde Supabase. Requiere aplicar antes
 * supabase/migrations/20261119173000_published_reader_editions.sql.
 */
export const SUPABASE_INTERACTIVITY_READY =
  import.meta.env.VITE_SUPABASE_INTERACTIVITY === 'true';

export const SOCIAL_PROFILES: SocialProfile[] = [
  {
    id: 'instagram',
    label: 'Instagram',
    shortLabel: 'IG',
    handle: '@urielmonteroseijas',
    url: 'https://www.instagram.com/urielmonteroseijas/',
  },
  {
    id: 'youtube',
    label: 'YouTube',
    shortLabel: 'YT',
    handle: '@urielmonteroseijas',
    url: 'https://www.youtube.com/@urielmonteroseijas',
  },
];

export const ACTIVE_SOCIAL_PROFILES = SOCIAL_PROFILES;
