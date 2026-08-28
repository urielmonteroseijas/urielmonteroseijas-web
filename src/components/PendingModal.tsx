import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, X } from 'lucide-react';
import { useEffect } from 'react';

export interface PendingModalConfig {
  title: string;
  eyebrow?: string;
  description: string;
  badge?: string;
}

interface PendingModalProps {
  config: PendingModalConfig | null;
  onClose: () => void;
}

export default function PendingModal({ config, onClose }: PendingModalProps) {
  useEffect(() => {
    if (!config) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [config, onClose]);

  return (
    <AnimatePresence>
      {config && (
        <motion.div
          className="fixed inset-0 z-[99] flex items-center justify-center bg-black/80 px-4 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.article
            role="dialog"
            aria-modal="true"
            aria-label={config.title}
            className="relative w-full max-w-md overflow-hidden rounded-xl border border-cyan/40 bg-noir-deep p-6 shadow-[0_0_50px_rgba(0,240,255,0.2)] md:p-8"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.95 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border border-cyan/30 bg-noir-surface text-cyan transition-colors hover:bg-cyan/10"
              aria-label="Cerrar ventana"
            >
              <X size={18} />
            </button>

            <div className="flex items-center gap-2 text-cyan">
              <AlertCircle size={18} />
              <p className="font-mono text-[11px] uppercase tracking-[0.25em]">
                {config.eyebrow || 'Aviso'}
              </p>
            </div>

            <h2 className="mt-3 font-display text-2xl uppercase tracking-wide text-gold md:text-3xl">
              {config.title}
            </h2>

            <div className="my-4 h-px w-full bg-gradient-to-r from-cyan/50 via-gold/30 to-transparent" />

            <p className="text-sm leading-relaxed text-text-muted md:text-base">
              {config.description}
            </p>

            <div className="mt-6 flex items-center justify-between border-t border-cyan/15 pt-4">
              <span className="font-mono text-[11px] uppercase tracking-wider text-cyan/80 border border-cyan/30 px-2.5 py-1 rounded">
                {config.badge || 'En preparación'}
              </span>
              <button
                type="button"
                onClick={onClose}
                className="btn-cyan py-2 px-5 text-xs font-medium"
              >
                Entendido
              </button>
            </div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
