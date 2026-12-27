import { useEffect, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export interface RailSection {
  id: string;
  index: string;
  label: string;
  subtitle: string;
  thumb?: string;
  thumbClass?: string;
}

interface SectionRailNavProps {
  sections: RailSection[];
  onActiveChange?: (id: string) => void;
}

export default function SectionRailNav({ sections, onActiveChange }: SectionRailNavProps) {
  const [activeId, setActiveId] = useState<string>(sections[0]?.id ?? '');

  useEffect(() => {
    if (typeof window === 'undefined' || sections.length === 0) return;
    let rafId = 0;

    const measure = () => {
      rafId = 0;
      const scrollY =
        window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0;
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

      if (maxScroll > 20 && scrollY >= maxScroll - 24) {
        const lastId = sections[sections.length - 1]!.id;
        setActiveId((prev) => {
          if (prev !== lastId) {
            onActiveChange?.(lastId);
            return lastId;
          }
          return prev;
        });
        return;
      }

      const probeY = window.innerHeight * 0.42;
      let chosenId = sections[0]?.id ?? '';
      let bestDist = Number.POSITIVE_INFINITY;

      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          chosenId = s.id;
          bestDist = 0;
        } else if (bestDist > 0) {
          const dist = Math.min(Math.abs(rect.top - probeY), Math.abs(rect.bottom - probeY));
          if (dist < bestDist) {
            bestDist = dist;
            chosenId = s.id;
          }
        }
      }

      setActiveId((prev) => {
        if (prev !== chosenId) {
          onActiveChange?.(chosenId);
          return chosenId;
        }
        return prev;
      });
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('scroll', onScroll, { capture: true, passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('scroll', onScroll, true);
      window.removeEventListener('resize', onScroll);
    };
  }, [sections, onActiveChange]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (id === sections[0]?.id) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const rect = el.getBoundingClientRect();
      const currentY =
        window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0;
      const scrollMargin = parseFloat(window.getComputedStyle(el).scrollMarginTop || '0') || 0;
      window.scrollTo({
        top: Math.max(0, currentY + rect.top - scrollMargin),
        behavior: 'smooth',
      });
    }
    setActiveId(id);
    onActiveChange?.(id);
  };

  const activeIdx = Math.max(
    0,
    sections.findIndex((s) => s.id === activeId),
  );
  const prevSection = activeIdx > 0 ? sections[activeIdx - 1] : null;
  const nextSection = activeIdx < sections.length - 1 ? sections[activeIdx + 1] : null;

  return (
    <nav
      aria-label="Navegación entre secciones de esta pantalla"
      className="hidden md:flex fixed right-3 lg:right-5 top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-1 rounded-2xl border border-white/20 bg-[#090c12]/90 backdrop-blur-md p-1.5 shadow-[0_10px_30px_rgba(0,0,0,0.65)]"
    >
      <button
        type="button"
        disabled={!prevSection}
        onClick={() => prevSection && scrollToSection(prevSection.id)}
        aria-label={prevSection ? `Subir a ${prevSection.label}` : 'Primera sección'}
        title={prevSection ? `Subir: ${prevSection.label}` : 'Inicio de pantalla'}
        className="flex h-7 w-7 items-center justify-center rounded-lg text-zinc-300 hover:bg-white/10 hover:text-gold disabled:opacity-25 disabled:pointer-events-none transition-colors"
      >
        <ChevronUp size={15} />
      </button>

      <div className="flex flex-col items-center gap-1 py-0.5">
        {sections.map((section) => {
          const active = section.id === activeId;
          return (
            <button
              key={section.id}
              type="button"
              onClick={() => scrollToSection(section.id)}
              aria-label={`Ir a ${section.label}`}
              aria-current={active ? 'true' : undefined}
              className={`group relative flex h-7 w-7 items-center justify-center rounded-lg text-[11px] font-semibold tabular-nums transition-colors ${
                active
                  ? 'bg-gold text-black shadow-[0_0_12px_rgba(212,175,55,0.45)]'
                  : 'text-zinc-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              <span>{section.index}</span>

              {/* Viñeta informativa a la izquierda al pasar el ratón */}
              <div
                aria-hidden="true"
                className="pointer-events-none opacity-0 translate-x-1.5 group-hover:opacity-100 group-hover:translate-x-0 transition-opacity duration-150 absolute right-full mr-3 top-1/2 -translate-y-1/2 w-48"
              >
                <div className="preview-bubble-right p-2.5 text-left">
                  <p className="text-xs font-semibold text-gold leading-tight">
                    {section.label}
                  </p>
                  {section.thumb && (
                    <div className="mt-1.5 relative h-14 w-full overflow-hidden rounded-md border border-white/10 bg-black">
                      <img
                        src={section.thumb}
                        alt=""
                        className={`h-full w-full object-cover ${section.thumbClass || ''}`}
                      />
                    </div>
                  )}
                  <p className="mt-1 text-[11px] text-zinc-300 leading-snug">
                    {section.subtitle}
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        disabled={!nextSection}
        onClick={() => nextSection && scrollToSection(nextSection.id)}
        aria-label={nextSection ? `Bajar a ${nextSection.label}` : 'Última sección'}
        title={nextSection ? `Bajar: ${nextSection.label}` : 'Final de pantalla'}
        className="flex h-7 w-7 items-center justify-center rounded-lg text-zinc-300 hover:bg-white/10 hover:text-gold disabled:opacity-25 disabled:pointer-events-none transition-colors"
      >
        <ChevronDown size={15} />
      </button>
    </nav>
  );
}
