import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Link2, Mail, Map } from 'lucide-react';
import SiteMapModal from './SiteMapModal';
import ContactModal from './ContactModal';
import { ACTIVE_SOCIAL_PROFILES } from '../data/siteConfig';

export default function Footer() {
  const [siteMapOpen, setSiteMapOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <>
      <footer className="bg-noir-surface border-t border-gold-border py-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-heading text-sm uppercase tracking-[0.28em] text-gold">
              Pie de página
            </p>
            <p className="mt-2 max-w-xl text-sm text-text-muted">
              Enlaces útiles, mapa del sitio y formas de contacto para quien haya llegado hasta aquí por voluntad propia.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setSiteMapOpen(true)}
              className="inline-flex items-center gap-2 border border-cyan/30 px-4 py-2 text-xs uppercase tracking-wider text-cyan transition-colors hover:bg-cyan/10"
            >
              <Map size={14} />
              Mapa del sitio
            </button>
            <Link
              to="/enlaces"
              className="inline-flex items-center gap-2 border border-white/15 px-4 py-2 text-xs uppercase tracking-wider text-text-main transition-colors hover:border-cyan hover:text-cyan"
            >
              <Link2 size={14} />
              Enlaces
            </Link>
            <button
              type="button"
              onClick={() => setContactOpen(true)}
              className="inline-flex items-center gap-2 border border-gold/40 px-4 py-2 text-xs uppercase tracking-wider text-gold transition-colors hover:bg-gold/10"
              aria-label="Contacto"
            >
              <Mail size={14} />
              Contacto
            </button>
            {ACTIVE_SOCIAL_PROFILES.map((profile) => (
              <a
                key={profile.id}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white/15 px-3 py-2 text-xs uppercase tracking-wider text-text-muted transition-colors hover:border-cyan hover:text-cyan"
              >
                {profile.label}
              </a>
            ))}
          </div>

          <p className="text-xs text-text-muted md:text-right">
            © 2026 Uriel Montero Seijas.
          </p>
        </div>
      </footer>

      <SiteMapModal open={siteMapOpen} onClose={() => setSiteMapOpen(false)} />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </>
  );
}
