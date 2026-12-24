import { motion, AnimatePresence } from 'framer-motion';
import { X, BookOpen, Clock, Tag } from 'lucide-react';
import { Expediente } from '../../data/milVueltas';

interface DossierModalProps {
  expediente: Expediente | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function DossierModal({ expediente, isOpen, onClose }: DossierModalProps) {
  if (!expediente) return null;
  const dossier = expediente.dossier;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md"
        >
          <motion.div
            initial={{ scale: 0.96, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0, y: 15 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[88vh] rounded-2xl border border-cyan/50 bg-[#0a0a0c]/95 p-6 sm:p-8 shadow-[0_0_60px_rgba(0,229,255,0.25)] flex flex-col text-left overflow-hidden"
          >
            {/* Botón Cerrar */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar dossier"
              className="absolute top-5 right-5 w-8 h-8 rounded-full border border-cyan/40 bg-white/5 hover:bg-cyan/20 hover:border-cyan text-cyan flex items-center justify-center transition-all focus:outline-none"
            >
              <X size={16} />
            </button>

            {/* Cabecera del Dossier */}
            <div className="pr-12 border-b border-white/10 pb-4 shrink-0">
              <div className="flex items-center gap-3 mb-2 flex-wrap">
                <span className="font-mono text-[10px] uppercase tracking-widest text-gold font-bold border border-gold/40 px-2 py-0.5 rounded">
                  EXPEDIENTE #{expediente.num}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-widest text-cyan font-semibold flex items-center gap-1">
                  <Clock size={12} />
                  {dossier?.readTime || 'Lectura: 4 min'}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-400 flex items-center gap-1">
                  <BookOpen size={12} />
                  {dossier?.wordCount || '850 palabras'}
                </span>
              </div>

              <h2 className="font-display text-2xl sm:text-3xl text-white uppercase tracking-wider font-extrabold leading-tight">
                {expediente.title}
              </h2>

              <p className="font-mono text-xs text-cyan/90 mt-1 uppercase tracking-wide">
                {expediente.dek}
              </p>
            </div>

            {/* Contenido con scroll independiente de lectura profunda */}
            <div className="mt-5 space-y-6 overflow-y-auto pr-3 font-body text-sm sm:text-base leading-relaxed text-[#e6edf3]/90 selection:bg-cyan selection:text-black custom-scrollbar">
              {/* Resumen ejecutivo / Lead */}
              {dossier?.lead && (
                <blockquote className="border-l-2 border-cyan pl-4 py-2 text-base sm:text-lg italic font-serif text-white/95 bg-cyan/[0.03] rounded-r">
                  “{dossier.lead}”
                </blockquote>
              )}

              {/* Secciones estructuradas del ensayo */}
              {dossier?.sections.map((sec, idx) => (
                <div key={idx} className="space-y-3">
                  <h3 className="font-heading text-lg sm:text-xl text-gold font-bold pt-2 border-t border-white/5">
                    {sec.heading}
                  </h3>
                  {sec.paragraphs.map((p, pIdx) => (
                    <p key={pIdx} className="text-justify leading-relaxed font-body text-sm sm:text-base text-zinc-300">
                      {p}
                    </p>
                  ))}
                </div>
              ))}

              {/* Conclusión editorial */}
              {dossier?.takeaways && dossier.takeaways.length > 0 && (
                <div className="rounded-xl border border-cyan/30 bg-cyan/[0.02] p-4 mt-6">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-cyan font-bold block mb-2">
                    // CONCLUSIONES OPERATIVAS
                  </span>
                  <ul className="space-y-2">
                    {dossier.takeaways.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300">
                        <span className="text-cyan font-mono font-bold">›</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Pie del modal */}
            <div className="mt-5 pt-3.5 border-t border-white/10 flex items-center justify-between text-xs font-mono text-[#8b949e] shrink-0">
              <div className="flex items-center gap-2">
                <Tag size={13} className="text-cyan" />
                <span className="hidden sm:inline">Palabras clave:</span>
                <span className="text-zinc-300">{expediente.tags.join(', ')}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-1.5 rounded-lg border border-cyan/50 text-cyan hover:bg-cyan/15 font-heading uppercase tracking-wider font-semibold transition-all"
              >
                Cerrar expediente
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
