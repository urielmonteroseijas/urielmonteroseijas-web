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
