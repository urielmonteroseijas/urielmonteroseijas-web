import { useState } from 'react';
import { Instagram, Mail, Map, Twitter, Youtube } from 'lucide-react';
import SiteMapModal from './SiteMapModal';

export default function Footer() {
  const [siteMapOpen, setSiteMapOpen] = useState(false);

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
            <a
              href="mailto:contacto@urielmonteroseijas.com"
              className="text-text-muted transition-colors hover:text-cyan"
              aria-label="Email"
            >
              <Mail size={22} />
            </a>
            <a
              href="#"
              className="text-text-muted transition-colors hover:text-cyan"
              aria-label="Instagram"
            >
              <Instagram size={22} />
            </a>
            <a
              href="#"
              className="text-text-muted transition-colors hover:text-cyan"
              aria-label="Twitter"
            >
              <Twitter size={22} />
            </a>
            <a
              href="#"
              className="text-text-muted transition-colors hover:text-cyan"
              aria-label="YouTube"
            >
              <Youtube size={22} />
            </a>
          </div>

          <p className="text-xs text-text-muted md:text-right">
            © 2026 Uriel Montero Seijas.
          </p>
        </div>
      </footer>

      <SiteMapModal open={siteMapOpen} onClose={() => setSiteMapOpen(false)} />
    </>
  );
}
