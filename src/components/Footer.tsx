import { useState } from 'react';
import { Instagram, Mail, Map, Twitter, Youtube } from 'lucide-react';
import SiteMapModal from './SiteMapModal';
import PendingModal, { PendingModalConfig } from './PendingModal';

export default function Footer() {
  const [siteMapOpen, setSiteMapOpen] = useState(false);
  const [pendingModal, setPendingModal] = useState<PendingModalConfig | null>(null);

  const handlePending = (type: 'email' | 'twitter' | 'youtube') => {
    const configMap: Record<string, PendingModalConfig> = {
      email: {
        title: 'Contacto en Preparación',
        eyebrow: 'Canal directo',
        badge: 'Próximamente',
        description:
          'El formulario y canal oficial de contacto por correo electrónico está siendo configurado. Estará disponible en breve.',
      },
      twitter: {
        title: 'Perfil X / Twitter en Preparación',
        eyebrow: 'Redes Sociales',
        badge: 'Próximamente',
        description:
          'La cuenta oficial en X / Twitter se publicará coincidiendo con los nuevos lanzamientos y noticias del autor.',
      },
      youtube: {
        title: 'Canal de YouTube en Preparación',
        eyebrow: 'Multimedia',
        badge: 'Próximamente',
        description:
          'El canal de vídeos, booktrailers y contenidos transmedia del universo Boke Noir está en producción.',
      },
    };
    setPendingModal(configMap[type]);
  };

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
            <button
              type="button"
              onClick={() => handlePending('email')}
              className="text-text-muted transition-colors hover:text-cyan"
              aria-label="Email"
              title="Contacto"
            >
              <Mail size={22} />
            </button>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-muted transition-colors hover:text-cyan"
              aria-label="Instagram"
              title="Instagram"
            >
              <Instagram size={22} />
            </a>
            <button
              type="button"
              onClick={() => handlePending('twitter')}
              className="text-text-muted transition-colors hover:text-cyan"
              aria-label="Twitter / X"
              title="Twitter / X"
            >
              <Twitter size={22} />
            </button>
            <button
              type="button"
              onClick={() => handlePending('youtube')}
              className="text-text-muted transition-colors hover:text-cyan"
              aria-label="YouTube"
              title="YouTube"
            >
              <Youtube size={22} />
            </button>
          </div>

          <p className="text-xs text-text-muted md:text-right">
            © 2026 Uriel Montero Seijas.
          </p>
        </div>
      </footer>

      <SiteMapModal open={siteMapOpen} onClose={() => setSiteMapOpen(false)} />
      <PendingModal config={pendingModal} onClose={() => setPendingModal(null)} />
    </>
  );
}
