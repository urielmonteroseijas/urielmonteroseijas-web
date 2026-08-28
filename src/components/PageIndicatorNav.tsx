import { ReactNode, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, Coffee, Instagram, Mail, Map, Twitter, X, Youtube } from 'lucide-react';
import SiteMapModal from './SiteMapModal';
import PendingModal, { PendingModalConfig } from './PendingModal';

export interface PageIndicatorItem {
  id: string | number;
  title: string;
  subtitle?: string;
  preview: ReactNode;
}

interface PageIndicatorNavProps {
  items: PageIndicatorItem[];
  currentIndex: number;
  onSelect: (index: number) => void;
}

type UtilityModal = 'novels' | 'support' | null;

interface FooterUtilityModalProps {
  type: UtilityModal;
  onClose: () => void;
}

function FooterUtilityModal({ type, onClose }: FooterUtilityModalProps) {
  const content = {
    novels: {
      eyebrow: 'Novelas',
      title: 'Obra publicada',
      body: 'Acceso rápido a las novelas, sus fichas y futuros enlaces de lectura o compra. Nada garantiza que los personajes salgan bien de ahí.',
      actionLabel: 'Ver novelas',
      href: '/obras',
    },
    support: {
      eyebrow: 'Apoyar',
      title: 'Colaborar con el autor',
      body: 'Aquí puede vivir una forma de apoyar esta cadena de malas decisiones: donación, preventa, suscripción o lo que no parezca demasiado digno.',
      actionLabel: 'Pendiente',
      href: '#',
    },
  }[type ?? 'novels'];

  return (
    <AnimatePresence>
      {type && (
        <motion.div
          className="fixed inset-0 z-[95] flex items-center justify-center bg-black/75 px-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.article
            role="dialog"
            aria-modal="true"
            aria-label={content.title}
            className="relative w-full max-w-lg overflow-hidden rounded-lg border border-cyan/30 bg-noir-deep shadow-[0_0_40px_rgba(0,240,255,0.12)]"
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full border border-cyan/30 bg-noir-deep/85 text-cyan transition-colors hover:bg-cyan/10"
              aria-label="Cerrar"
            >
              <X size={18} />
            </button>
            <div className="border-b border-cyan/20 px-6 py-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-cyan">
                {content.eyebrow}
              </p>
              <h2 className="mt-2 font-display text-3xl uppercase tracking-wide text-gold">
                {content.title}
              </h2>
            </div>
            <div className="px-6 py-6">
              <p className="text-sm leading-relaxed text-text-main md:text-base">{content.body}</p>
              <a
                href={content.href}
                onClick={(event) => {
                  if (content.href === '#') event.preventDefault();
                }}
                className={`mt-6 inline-flex border px-4 py-2 text-xs uppercase tracking-wider transition-colors ${
                  content.href === '#'
                    ? 'cursor-not-allowed border-gold/30 text-text-muted'
                    : 'border-cyan/30 text-cyan hover:bg-cyan/10'
                }`}
              >
                {content.actionLabel}
              </a>
            </div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function PageIndicator({
  item,
  index,
  active,
  onSelect,
}: {
  item: PageIndicatorItem;
  index: number;
  active: boolean;
  onSelect: (index: number) => void;
}) {
  const [showThumbnail, setShowThumbnail] = useState(false);
  const hoverTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleMouseEnter = () => {
    hoverTimeoutRef.current = setTimeout(() => setShowThumbnail(true), 120);
  };

  const handleMouseLeave = () => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }
    setShowThumbnail(false);
  };

  return (
    <div
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <button
        onClick={() => onSelect(index)}
        className={`transition-all duration-300 ${
          active
            ? 'h-3 w-10 rounded-full bg-gold shadow-[0_0_10px_rgba(212,175,55,0.65)]'
            : 'h-3 w-3 rounded-full bg-gold/35 hover:scale-125 hover:bg-gold/60'
        }`}
        aria-label={`Ir a ${item.title}`}
      />

      <AnimatePresence>
        {showThumbnail && (
          <div className="absolute bottom-full left-1/2 z-50 mb-4 -translate-x-1/2 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.9 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="relative"
            >
              <div className="relative w-40 md:w-52 aspect-[16/10] overflow-hidden rounded-lg border border-cyan/40 bg-noir-deep shadow-[0_15px_40px_rgba(0,0,0,0.6),0_0_20px_rgba(0,240,255,0.2)]">
                <div
                  className="origin-top-left pointer-events-none"
                  style={{
                    transform: 'scale(0.15)',
                    width: '666%',
                    height: '666%',
                  }}
                >
                  {item.preview}
                </div>
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-noir-deep via-noir-deep/85 to-transparent" />
                <div className="absolute inset-x-0 bottom-2 px-3 text-center">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-cyan">
                    {item.title}
                  </p>
                  {item.subtitle && (
                    <p className="mt-0.5 truncate text-[8px] uppercase tracking-widest text-text-muted">
                      {item.subtitle}
                    </p>
                  )}
                </div>
              </div>
              <div className="absolute left-1/2 top-full h-4 w-4 -translate-x-1/2 -translate-y-2 rotate-45 border-b border-r border-cyan/40 bg-noir-deep" />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function PageIndicatorNav({
  items,
  currentIndex,
  onSelect,
}: PageIndicatorNavProps) {
  const [siteMapOpen, setSiteMapOpen] = useState(false);
  const [utilityModal, setUtilityModal] = useState<UtilityModal>(null);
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
      <div className="fixed inset-x-0 bottom-0 z-40 bg-noir-deep/95 pb-4 pt-3 backdrop-blur-sm">
        <div className="mb-3 h-px w-full bg-gradient-to-r from-transparent via-gold to-transparent" />
        <div className="grid grid-cols-[1fr_auto_1fr] items-center px-5 md:px-12">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSiteMapOpen(true)}
              className="grid h-10 w-10 place-items-center rounded-full border border-gold/35 bg-gold/10 text-gold transition-all duration-200 hover:border-gold/60 hover:bg-gold/20 hover:shadow-glow-gold"
              aria-label="Mapa del sitio"
              title="Mapa del sitio"
            >
              <Map size={18} />
            </button>
            <button
              type="button"
              onClick={() => setUtilityModal('novels')}
              className="grid h-10 w-10 place-items-center rounded-full border border-gold/35 bg-gold/10 text-gold transition-all duration-200 hover:border-gold/60 hover:bg-gold/20 hover:shadow-glow-gold"
              aria-label="Novelas"
              title="Novelas"
            >
              <BookOpen size={18} />
            </button>
            <button
              type="button"
              onClick={() => setUtilityModal('support')}
              className="grid h-10 w-10 place-items-center rounded-full border border-gold/35 bg-gold/10 text-gold transition-all duration-200 hover:border-gold/60 hover:bg-gold/20 hover:shadow-glow-gold"
              aria-label="Apoyar"
              title="Apoyar"
            >
              <Coffee size={18} />
            </button>
          </div>
          <nav className="flex items-center justify-center" aria-label="Diapositivas">
            <div className="flex items-center justify-center gap-8">
              {items.map((item, index) => (
                <PageIndicator
                  key={item.id}
                  item={item}
                  index={index}
                  active={currentIndex === index}
                  onSelect={onSelect}
                />
              ))}
            </div>
          </nav>
          <div className="flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => handlePending('email')}
              className="grid h-10 w-10 place-items-center rounded-full border border-gold/35 bg-gold/10 text-gold transition-all duration-200 hover:border-gold/60 hover:bg-gold/20 hover:shadow-glow-gold"
              aria-label="Email"
              title="Contacto"
            >
              <Mail size={18} />
            </button>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="grid h-10 w-10 place-items-center rounded-full border border-gold/35 bg-gold/10 text-gold transition-all duration-200 hover:border-gold/60 hover:bg-gold/20 hover:shadow-glow-gold"
              aria-label="Instagram"
              title="Instagram"
            >
              <Instagram size={18} />
            </a>
            <button
              type="button"
              onClick={() => handlePending('twitter')}
              className="hidden h-10 w-10 place-items-center rounded-full border border-gold/35 bg-gold/10 text-gold transition-all duration-200 hover:border-gold/60 hover:bg-gold/20 hover:shadow-glow-gold sm:grid"
              aria-label="Twitter / X"
              title="Twitter / X"
            >
              <Twitter size={18} />
            </button>
            <button
              type="button"
              onClick={() => handlePending('youtube')}
              className="hidden h-10 w-10 place-items-center rounded-full border border-gold/35 bg-gold/10 text-gold transition-all duration-200 hover:border-gold/60 hover:bg-gold/20 hover:shadow-glow-gold sm:grid"
              aria-label="YouTube"
              title="YouTube"
            >
              <Youtube size={18} />
            </button>
          </div>
        </div>
      </div>
      <SiteMapModal open={siteMapOpen} onClose={() => setSiteMapOpen(false)} />
      <FooterUtilityModal type={utilityModal} onClose={() => setUtilityModal(null)} />
      <PendingModal config={pendingModal} onClose={() => setPendingModal(null)} />
    </>
  );
}
