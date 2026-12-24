import { useState } from 'react';
import { BookOpen, MapPin } from 'lucide-react';
import { COSTA_DEL_SOL_PINS, type CostaPin } from '../../data/universoData';

interface CostaDelSolMapProps {
  onOpenPiece: (pieceId: string) => void;
}

export default function CostaDelSolMap({ onOpenPiece }: CostaDelSolMapProps) {
  const [selectedId, setSelectedId] = useState<string>(COSTA_DEL_SOL_PINS[0].id);
  const activePin: CostaPin =
    COSTA_DEL_SOL_PINS.find((pin) => pin.id === selectedId) ?? COSTA_DEL_SOL_PINS[0];

  return (
    <div className="grid gap-5 lg:grid-cols-[1.25fr_1fr] items-center">
      {/* Lienzo cartográfico SVG + chinchetas HTML accesibles */}
      <div className="relative overflow-hidden rounded-2xl border border-cyan/30 bg-[#080d14] shadow-[0_0_45px_rgba(0,0,0,0.6)]">
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 bg-[#0b1018]">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-cyan">
            Cartografía criminal · Litoral Costa del Sol
          </span>
          <span className="font-mono text-[10px] text-zinc-400">
            Haz clic en cada enclave
          </span>
        </div>

        <div className="relative w-full aspect-[800/380] select-none">
          <svg
            viewBox="0 0 800 380"
            className="h-full w-full block"
            aria-hidden="true"
            preserveAspectRatio="xMidYMid slice"
          >
            <defs>
              <linearGradient id="seaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#07131e" />
                <stop offset="100%" stopColor="#04080e" />
              </linearGradient>
              <linearGradient id="landGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#141822" />
                <stop offset="100%" stopColor="#0c0f15" />
              </linearGradient>
              <pattern id="noirGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path
                  d="M 40 0 L 0 0 0 40"
                  fill="none"
                  stroke="rgba(255,255,255,0.04)"
                  strokeWidth="1"
                />
              </pattern>
            </defs>

            {/* Mar de Alborán */}
            <rect width="800" height="380" fill="url(#seaGrad)" />
            <rect width="800" height="380" fill="url(#noirGrid)" />

            {/* Relieve tierra Costa del Sol (Estepona -> Marbella -> Torremolinos -> Málaga) */}
            <path
              d="M 0,0 L 800,0 L 800,118 C 745,105 695,95 645,112 C 605,126 575,152 548,162 C 510,176 472,186 435,208 C 392,232 342,248 282,256 C 228,264 176,262 125,274 C 76,286 35,310 0,322 Z"
              fill="url(#landGrad)"
              stroke="rgba(0, 240, 255, 0.35)"
              strokeWidth="2"
            />

            {/* Trazado interior simbólico A-7 / autopista */}
            <path
              d="M 30,270 C 125,244 210,234 285,224 C 370,214 435,176 520,142 C 590,115 665,78 755,82"
              fill="none"
              stroke="rgba(212, 175, 55, 0.25)"
              strokeWidth="1.5"
              strokeDasharray="6 6"
            />

            {/* Etiquetas geográficas de orientación */}
            <text
              x="640"
              y="328"
              fill="rgba(0, 240, 255, 0.28)"
              fontSize="12"
              fontFamily="monospace"
              letterSpacing="5"
            >
              MAR DE ALBORÁN
            </text>
            <text
              x="36"
              y="44"
              fill="rgba(255, 255, 255, 0.16)"
              fontSize="11"
              fontFamily="monospace"
              letterSpacing="3"
            >
              SERRANÍA E INTERIOR
            </text>
          </svg>

          {/* Chinchetas interactivas */}
          {COSTA_DEL_SOL_PINS.map((pin) => {
            const active = pin.id === activePin.id;
            return (
              <button
                key={pin.id}
                type="button"
                onClick={() => setSelectedId(pin.id)}
                style={{ left: `${pin.xPct}%`, top: `${pin.yPct}%` }}
                aria-label={`${pin.name} (${pin.novelTitle})`}
                aria-pressed={active}
                className={`group absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none z-10`}
              >
                <span
                  className={`relative flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full border transition-all ${
                    active
                      ? 'scale-110 border-gold bg-gold text-black shadow-[0_0_20px_rgba(212,175,55,0.65)]'
                      : 'border-cyan/60 bg-[#0b1018]/90 text-cyan hover:scale-110 hover:border-gold hover:text-gold'
                  }`}
                >
                  <MapPin size={14} />
                </span>
                <span
                  className={`pointer-events-none mt-1 block whitespace-nowrap rounded px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider transition-colors ${
                    active
                      ? 'bg-black/90 text-gold border border-gold/40'
                      : 'bg-black/75 text-zinc-300 border border-white/10 hidden sm:block'
                  }`}
                >
                  {pin.zone}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Inspector lateral del enclave seleccionado */}
      <aside
        aria-label="Detalle del enclave seleccionado"
        className="rounded-2xl border border-gold/30 bg-[#0d1016] p-5 space-y-3"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-cyan">
            {activePin.zone} · {activePin.yearTag}
          </span>
          <span className="rounded border border-gold/35 bg-gold/10 px-2 py-0.5 font-mono text-[10px] uppercase text-gold">
            {activePin.novelTitle}
          </span>
        </div>

        <h3 className="font-heading text-xl sm:text-2xl text-gold leading-snug">
          {activePin.name}
        </h3>

        <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">{activePin.summary}</p>

        <blockquote className="border-l-2 border-cyan/50 pl-3 text-xs italic text-cyan/95">
          {activePin.quote}
        </blockquote>

        <div className="pt-1">
          <button
            type="button"
            onClick={() => onOpenPiece(activePin.readerPieceId)}
            className="inline-flex items-center gap-2 rounded-lg bg-gold px-4 py-2 text-xs font-bold uppercase tracking-wider text-black hover:brightness-110 transition-all"
          >
            <BookOpen size={14} />
            Leer escena de esta zona
          </button>
        </div>
      </aside>
    </div>
  );
}
