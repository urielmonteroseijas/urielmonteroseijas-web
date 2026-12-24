import { ReactNode, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export interface SliderArrowItem {
  id?: string | number;
  title: string;
  subtitle?: string;
  kicker?: string;
  heading?: string;
  excerpt?: string;
  image?: string;
  icon?: ReactNode;
}

interface SliderNavigationArrowsProps {
  prevItem?: SliderArrowItem | null;
  nextItem?: SliderArrowItem | null;
  onPrev: () => void;
  onNext: () => void;
  hasPrev: boolean;
  hasNext: boolean;
  fallbackImage?: string;
}

interface ArrowButtonProps {
  direction: 'prev' | 'next';
  item?: SliderArrowItem | null;
  disabled: boolean;
  onClick: () => void;
  fallbackImage?: string;
}

function ArrowButton({ direction, item, disabled, onClick, fallbackImage }: ArrowButtonProps) {
  const [showTooltip, setShowTooltip] = useState(false);
  const hoverTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isPrev = direction === 'prev';
  const label = isPrev ? 'Anterior' : 'Siguiente';

  const handleMouseEnter = () => {
    if (disabled || !item) return;
    hoverTimeoutRef.current = setTimeout(() => setShowTooltip(true), 100);
  };

  const handleMouseLeave = () => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }
    setShowTooltip(false);
  };

  const handleClick = () => {
    setShowTooltip(false);
    onClick();
  };

  const hasDirectImage = Boolean(item?.image);
  const displayImage = item?.image || fallbackImage || '/images/boke-noir-hero.webp';

  return (
    <div
      className={`fixed ${isPrev ? 'left-3 sm:left-5 md:left-8' : 'right-3 sm:right-5 md:right-8'} top-1/2 -translate-y-1/2 z-40 hidden md:block`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="relative">
        <button
          type="button"
          onClick={handleClick}
          disabled={disabled}
          aria-label={label}
          className={`w-12 h-12 rounded-full border border-cyan/50 flex items-center justify-center transition-all duration-300 ${
            disabled
              ? 'opacity-25 cursor-not-allowed border-cyan/20'
              : 'hover:bg-cyan/20 hover:border-cyan hover:shadow-[0_0_20px_rgba(0,212,255,0.35)] cursor-pointer'
          }`}
        >
          {isPrev ? (
            <ChevronLeft className="text-cyan" size={24} />
          ) : (
            <ChevronRight className="text-cyan" size={24} />
          )}
        </button>

        <AnimatePresence>
          {showTooltip && item && !disabled && (
            <div
              className={`absolute bottom-full mb-3 pointer-events-none z-50 ${
                isPrev ? 'left-0' : 'right-0'
              }`}
            >
              <motion.div
                key={`${direction}-${item.id ?? item.title}`}
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                className="relative"
              >
                {/* 1. Contenedor con ancho fijo estricto de 260px en todas las secciones */}
                <div className="relative w-[260px] min-w-[260px] max-w-[260px] rounded-xl border border-cyan/50 bg-[#0a0a0c] p-2.5 shadow-[0_15px_40px_rgba(0,0,0,0.85),0_0_25px_rgba(0,240,255,0.25)] backdrop-blur-xl">
                  {/* 2. Recuadro superior unificado 16:9 con altura fija de 140px */}
                  <div className="relative w-full h-[140px] overflow-hidden rounded-lg bg-black border border-cyan/25 flex items-center justify-center">
                    <img
                      src={displayImage}
                      alt={item.title}
                      className={`w-full h-full object-cover block transition-transform duration-500 ${
                        !hasDirectImage ? 'opacity-35 brightness-75 contrast-125' : ''
                      }`}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    <div
                      className={`absolute inset-0 pointer-events-none ${
                        hasDirectImage
                          ? 'bg-gradient-to-t from-noir-deep/90 via-noir-deep/20 to-transparent'
                          : 'bg-gradient-to-t from-noir-deep/95 via-noir-deep/60 to-noir-deep/40'
                      }`}
                    />

                    {/* Si no tiene imagen directa propia, superponer centrado el título grande en dorado (16px) */}
                    {!hasDirectImage && (
                      <div className="absolute inset-0 flex flex-col items-center justify-center p-3 text-center z-10">
                        {item.kicker && (
                          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-cyan mb-1.5 drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] truncate max-w-full">
                            {item.kicker}
                          </span>
                        )}
                        <h4 className="font-heading text-[16px] uppercase tracking-wider text-gold font-bold leading-snug drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)] max-w-full line-clamp-2">
                          {item.heading || item.title}
                        </h4>
                      </div>
                    )}
                  </div>

                  {/* 3. Recuadro inferior: Icono + Título + Dirección */}
                  <div className="mt-2 px-1 py-0.5 text-left flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 min-w-0">
                      {item.icon && <span className="text-cyan shrink-0">{item.icon}</span>}
                      <p className="font-heading text-xs uppercase tracking-wide text-white truncate">
                        {item.title}
                      </p>
                    </div>
                    <span className="font-mono text-[9px] uppercase tracking-wider text-cyan/80 shrink-0">
                      {isPrev ? '← Anterior' : 'Siguiente →'}
                    </span>
                  </div>

                  {/* Rabillo / Caret integrado en el bocadillo, alineado con el centro del botón circular */}
                  <div
                    className={`absolute -bottom-2 w-3.5 h-3.5 rotate-45 bg-[#0a0a0c] border-b border-r border-cyan/50 z-10 pointer-events-none ${
                      isPrev ? 'left-6 -translate-x-1/2' : 'right-6 translate-x-1/2'
                    }`}
                  />
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function SliderNavigationArrows({
  prevItem,
  nextItem,
  onPrev,
  onNext,
  hasPrev,
  hasNext,
  fallbackImage,
}: SliderNavigationArrowsProps) {
  return (
    <>
      <ArrowButton
        direction="prev"
        item={prevItem}
        disabled={!hasPrev}
        onClick={onPrev}
        fallbackImage={fallbackImage}
      />
      <ArrowButton
        direction="next"
        item={nextItem}
        disabled={!hasNext}
        onClick={onNext}
        fallbackImage={fallbackImage}
      />
    </>
  );
}
