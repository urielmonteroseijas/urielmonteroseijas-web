import { ChevronRight } from 'lucide-react';
import FooterCenterHub from './FooterCenterHub';

export interface StageFooterNeighbor {
  title: string;
  index: string;
  desc: string;
}

interface StageFooterNavProps {
  counter: string;
  prev: StageFooterNeighbor;
  next: StageFooterNeighbor;
  onPrev: () => void;
  onNext: () => void;
}

/**
 * Barra inferior fija (.bottom-nav-bar) compartida por las vistas interiores:
 * gatillo circular + texto libre, contador, contacto/enlaces y redes activas.
 * El estilo de los botones ANTERIOR / SIGUIENTE vive en index.css
 * (selectores `footer.fixed .group/prev|next > button`), por lo que
 * la estructura DOM de esos extremos se conserva intacta.
 */
export default function StageFooterNav({ counter, prev, next, onPrev, onNext }: StageFooterNavProps) {
  return (
    <footer className="fixed inset-x-0 bottom-0 z-40 bg-[#0a0a0c]/95 h-14 backdrop-blur-md border-t border-white/5 flex items-center justify-between px-4 sm:px-8 max-w-[1536px] mx-auto w-full">
      <div className="relative group/prev">
        <button
          type="button"
          onClick={onPrev}
          className="flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyan/40 bg-[#0a0a0c]/80 text-[#8b949e] hover:text-cyan hover:border-cyan hover:shadow-[0_0_16px_rgba(0,229,255,0.4)] transition-all"
          aria-label={`Sección previa: ${prev.title}`}
        >
          <span className="font-mono text-xs uppercase tracking-wider font-bold">
            ANTERIOR
          </span>
        </button>

        <div className="absolute bottom-full left-0 mb-3 pointer-events-none opacity-0 group-hover/prev:opacity-100 transition-all duration-200 transform translate-y-1 group-hover/prev:translate-y-0 z-50 w-64">
          <div className="relative rounded-xl border border-cyan/50 bg-[#0a0a0c] backdrop-blur-xl p-3 shadow-[0_0_30px_rgba(0,229,255,0.3)] text-left">
            <span className="font-mono text-[9px] uppercase tracking-widest text-gold font-semibold">
              SECCIÓN PREVIA ({prev.index})
            </span>
            <p className="font-heading text-xs uppercase tracking-wide text-cyan font-bold mt-0.5 truncate">
              {prev.title}
            </p>
            <p className="font-body text-[11px] text-[#8b949e] line-clamp-2 mt-1 leading-snug">
              {prev.desc}
            </p>
            <div className="absolute -bottom-[7px] left-6 w-3.5 h-3.5 rotate-45 bg-[#0a0a0c] border-b border-r border-cyan/50 z-10 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Centro: Contador y enlaces reales */}
      <FooterCenterHub counter={counter} />

      <div className="relative group/next">
        <button
          type="button"
          onClick={onNext}
          className="flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyan/40 bg-[#0a0a0c]/80 text-[#8b949e] hover:text-cyan hover:border-cyan hover:shadow-[0_0_16px_rgba(0,229,255,0.4)] transition-all"
          aria-label={`Siguiente sección: ${next.title}`}
        >
          <span className="font-mono text-xs uppercase tracking-wider font-bold">
            SIGUIENTE
          </span>
          <ChevronRight size={16} className="text-cyan transition-transform group-hover/next:translate-x-0.5" />
        </button>

        <div className="absolute bottom-full right-0 mb-3 pointer-events-none opacity-0 group-hover/next:opacity-100 transition-all duration-200 transform translate-y-1 group-hover/next:translate-y-0 z-50 w-64">
          <div className="relative rounded-xl border border-cyan/50 bg-[#0a0a0c] backdrop-blur-xl p-3 shadow-[0_0_30px_rgba(0,229,255,0.3)] text-right">
            <span className="font-mono text-[9px] uppercase tracking-widest text-gold font-semibold">
              SIGUIENTE SECCIÓN ({next.index})
            </span>
            <p className="font-heading text-xs uppercase tracking-wide text-cyan font-bold mt-0.5 truncate">
              {next.title}
            </p>
            <p className="font-body text-[11px] text-[#8b949e] line-clamp-2 mt-1 leading-snug text-left">
              {next.desc}
            </p>
            <div className="absolute -bottom-[7px] right-6 w-3.5 h-3.5 rotate-45 bg-[#0a0a0c] border-b border-r border-cyan/50 z-10 pointer-events-none" />
          </div>
        </div>
      </div>
    </footer>
  );
}
