import { AnimatePresence, motion } from 'framer-motion';
import { useEffect } from 'react';
import { X } from 'lucide-react';

interface ManifestoModalProps {
  open: boolean;
  onClose: () => void;
}

const declarations = [
  {
    title: 'No creo en las reglas',
    text: 'Me gusta romper hasta las mías. Especialmente cuando alguien insiste demasiado en que son sagradas.',
  },
  {
    title: 'No creo en héroes',
    text: 'Mis personajes son humanos. Por eso mienten, se equivocan y a veces empeoran una situación que ya venía bastante mal.',
  },
  {
    title: 'No creo en villanos de escaparate',
    text: 'La gente peligrosa rara vez se presenta como peligrosa. Suele sonreír, invitar a café y pedirte un favor muy pequeño.',
  },
  {
    title: 'No escribo para hacerme rico',
    text: 'Pero, si ocurre, prometo revisar esta declaración con la falta de principios que merece.',
  },
];

export default function ManifestoModal({ open, onClose }: ManifestoModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 px-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.article
            role="dialog"
            aria-modal="true"
            aria-label="Manifiesto de Uriel Montero Seijas"
            className="relative w-full max-w-3xl overflow-hidden rounded-lg border border-cyan/30 bg-noir-deep shadow-[0_0_44px_rgba(0,240,255,0.14)]"
            initial={{ opacity: 0, y: 22, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full border border-cyan/30 bg-noir-deep/85 text-cyan transition-colors hover:bg-cyan/10"
              aria-label="Cerrar manifiesto"
            >
              <X size={18} />
            </button>

            <div className="relative border-b border-cyan/20 px-6 py-7 md:px-8">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(0,212,255,0.10),_transparent_58%)]" />
              <div className="relative flex items-center gap-4">
                <img
                  src="/images/sello-ums.svg"
                  alt=""
                  className="h-14 w-14 shrink-0 drop-shadow-[0_0_12px_rgba(212,175,55,0.35)]"
                />
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-cyan">
                    Declaración de intenciones
                  </p>
                  <h2 className="mt-2 font-display text-3xl uppercase tracking-wide text-gold md:text-4xl">
                    Manifiesto <span className="text-white">imprudente</span>
                  </h2>
                </div>
              </div>
              <p className="relative mt-5 max-w-2xl text-sm leading-relaxed text-text-main md:text-base">
                Escribo novela negra porque es la única forma de asesinar a la gente que me cae mal
                sin que me metan en la cárcel. Todo lo demás es literatura, coartada o papeleo.
              </p>
            </div>

            <div className="max-h-[68vh] overflow-y-auto px-6 py-6 md:px-8">
              <div className="space-y-5">
                {declarations.map((item, index) => (
                  <motion.section
                    key={item.title}
                    className="border border-gold-border bg-noir-surface/45 p-4"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-text-muted">
                      {String(index + 1).padStart(2, '0')}
                    </p>
                    <h3 className="mt-2 font-heading text-xl uppercase tracking-wide text-gold">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-text-muted md:text-base">
                      {item.text}
                    </p>
                  </motion.section>
                ))}
              </div>

              <p className="mt-6 border-l border-cyan/50 pl-4 text-sm italic leading-relaxed text-cyan">
                Boke Noir es ficción. Cualquier parecido con la realidad es pura casualidad,
                salvo alguna cosilla que puede que sea cierta.
              </p>
            </div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
