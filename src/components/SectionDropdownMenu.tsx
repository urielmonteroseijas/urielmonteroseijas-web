import { useState, useRef, useEffect, ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export interface DropdownMenuItem {
  id: string | number;
  icon: ReactNode;
  title: string;
  subtitle?: string;
}

interface SectionDropdownMenuProps {
  items: DropdownMenuItem[];
  currentIndex: number;
  onSelect: (index: number) => void;
  className?: string;
}

export default function SectionDropdownMenu({
  items,
  currentIndex,
  onSelect,
  className = '',
}: SectionDropdownMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const currentItem = items[currentIndex] || items[0];

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  if (!currentItem) return null;

  return (
    <div className={`relative z-50 ${className}`} ref={menuRef}>
      {/* Botón activador del desplegable */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-haspopup="true"
        className="relative flex h-10 w-56 sm:w-60 items-center gap-3 px-3.5 py-2 backdrop-blur-xl bg-[#0a0a0c]/90 border border-cyan/35 rounded-xl hover:border-cyan hover:shadow-[0_0_20px_rgba(0,229,255,0.35)] transition-all transform hover:-translate-y-0.5 duration-200 group focus:outline-none focus:ring-1 focus:ring-cyan"
      >
        <span className="text-cyan transition-transform duration-200 group-hover:scale-110 shrink-0">
          {currentItem.icon}
        </span>
        <span className="min-w-0 flex-1 truncate font-heading text-sm uppercase tracking-wide text-gold group-hover:text-gold-light text-left font-medium">
          {currentItem.title}
        </span>
        <ChevronDown
          size={16}
          className={`text-cyan transition-transform duration-300 shrink-0 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {/* Menú flotante desplegado */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="absolute top-full left-0 mt-2.5 z-50"
          >
            {/* Caret / Rabillo triangular superior */}
            <div className="absolute -top-2 left-6 w-0 h-0 border-l-8 border-r-8 border-b-8 border-l-transparent border-r-transparent border-b-cyan/40 pointer-events-none" />
            <div className="absolute -top-[6px] left-[25px] w-0 h-0 border-l-[7px] border-r-[7px] border-b-[7px] border-l-transparent border-r-transparent border-b-[#0a0a0c] pointer-events-none" />

            <div className="backdrop-blur-xl bg-[#0a0a0c]/95 border border-cyan/35 rounded-xl p-2.5 shadow-[0_12px_40px_rgba(0,0,0,0.85),0_0_25px_rgba(0,229,255,0.18)] min-w-[260px] max-w-xs">
              <nav className="space-y-1.5" role="menu">
                {items.map((item, idx) => {
                  const isSelected = currentIndex === idx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        onSelect(idx);
                        setIsOpen(false);
                      }}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 text-left group transform ${
                        isSelected
                          ? 'bg-cyan/15 border border-cyan/50 shadow-[0_0_15px_rgba(0,229,255,0.25)] hover:border-cyan hover:shadow-[0_0_20px_rgba(0,229,255,0.35)] hover:-translate-y-0.5'
                          : 'border border-transparent bg-transparent hover:border-cyan hover:bg-cyan/10 hover:shadow-[0_0_20px_rgba(0,229,255,0.3)] hover:-translate-y-0.5'
                      }`}
                    >
                      {/* Icono: se colorea en cian brillante al hacer hover sobre la opción */}
                      <span
                        className={`shrink-0 transition-all duration-200 ${
                          isSelected
                            ? 'text-cyan drop-shadow-[0_0_8px_rgba(0,229,255,0.8)]'
                            : 'text-[#8b949e] group-hover:text-cyan group-hover:drop-shadow-[0_0_10px_rgba(0,229,255,0.9)] group-hover:scale-110'
                        }`}
                      >
                        {item.icon}
                      </span>
                      <div className="flex-1 min-w-0">
                        <p
                          className={`font-heading text-sm uppercase tracking-wide truncate transition-colors duration-200 ${
                            isSelected
                              ? 'text-cyan font-bold'
                              : 'text-gold group-hover:text-cyan font-medium'
                          }`}
                        >
                          {item.title}
                        </p>
                        {item.subtitle && (
                          <p
                            className={`text-xs truncate mt-0.5 font-sans transition-colors duration-200 ${
                              isSelected
                                ? 'text-[#e6edf3]/90'
                                : 'text-[#8b949e] group-hover:text-[#e6edf3]/95'
                            }`}
                          >
                            {item.subtitle}
                          </p>
                        )}
                      </div>
                    </button>
                  );
                })}
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
