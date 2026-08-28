import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import ManifestoModal from './ManifestoModal';
import PendingModal, { PendingModalConfig } from './PendingModal';

export default function Navbar() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [manifestoOpen, setManifestoOpen] = useState(false);
  const [pendingModal, setPendingModal] = useState<PendingModalConfig | null>(null);

  const links = [
    { to: '/autor', label: 'Autor' },
    { to: '/obras', label: 'Novelas' },
    { to: '/mapa', label: 'Boke Noir' },
    { to: '/archivo', label: 'Mapa' },
  ];

  const handleOpenContact = () => {
    setPendingModal({
      title: 'Contacto en Preparación',
      eyebrow: 'Canal directo',
      badge: 'Próximamente',
      description:
        'El canal directo de contacto y prensa se encuentra actualmente en configuración. Estará habilitado muy pronto para propuestas editoriales, colaboraciones y lectores.',
    });
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 glass">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setManifestoOpen(true)}
            className="group rounded-full transition-transform duration-300 hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
            aria-label="Abrir manifiesto"
            title="Manifiesto"
          >
          <img
            src="/images/sello-ums.svg"
            alt="Sello Uriel Montero Seijas"
            className="h-12 w-12 drop-shadow-[0_0_8px_rgba(212,175,55,0.28)] transition-[filter] duration-300 group-hover:drop-shadow-[0_0_14px_rgba(212,175,55,0.65)]"
          />
          </button>
          <Link to="/" className="flex items-center gap-1 sm:gap-2">
          <span className="flex items-center gap-1 sm:gap-2">
            <span className="font-display text-base sm:text-xl md:text-2xl text-gold tracking-wider">URIEL</span>
            <span className="font-display text-base sm:text-xl md:text-2xl text-white tracking-wider">MONTERO</span>
            <span className="font-display text-base sm:text-xl md:text-2xl text-gold tracking-wider">SEIJAS</span>
          </span>
        </Link>
        </div>

        <div className="hidden md:grid grid-cols-4 items-center gap-3">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`link-nav flex h-9 w-28 items-center justify-center text-center ${location.pathname === l.to ? 'active' : ''}`}
            >
              {l.label}
            </Link>
          ))}
        </div>

        <button
          type="button"
          onClick={handleOpenContact}
          className="hidden md:inline-flex btn-cyan text-xs py-2 px-4"
        >
          Contacto
        </button>

        <button className="md:hidden text-text-main" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden glass border-t border-gold-border">
          <div className="px-4 py-4 flex flex-col gap-4">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className={`link-nav ${location.pathname === l.to ? 'active' : ''}`}
                onClick={() => setMobileOpen(false)}
              >
                {l.label}
              </Link>
            ))}
            <button
              type="button"
              className="btn-cyan text-center w-full"
              onClick={() => {
                setMobileOpen(false);
                handleOpenContact();
              }}
            >
              Contacto
            </button>
          </div>
        </div>
      )}
      </nav>

      <ManifestoModal open={manifestoOpen} onClose={() => setManifestoOpen(false)} />
      <PendingModal config={pendingModal} onClose={() => setPendingModal(null)} />
    </>
  );
}
