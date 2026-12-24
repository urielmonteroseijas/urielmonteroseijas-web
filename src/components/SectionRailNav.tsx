import { useEffect, useState } from 'react';

export interface RailSection {
  id: string;
  index: string;
  label: string;
  subtitle: string;
  thumb: string;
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

    const elements = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target.id) {
          setActiveId(visible.target.id);
          onActiveChange?.(visible.target.id);
        }
      },
      {
        rootMargin: '-20% 0px -20% 0px',
        threshold: [0.25, 0.5, 0.75],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sections, onActiveChange]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setActiveId(id);
    onActiveChange?.(id);
  };

  return (
    <nav
      aria-label="Navegación rápida entre pantallas"
      className="hidden xl:flex fixed right-6 2xl:right-9 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-6 py-4"
    >
      {sections.map((section) => {
        const active = section.id === activeId;
        return (
          <button
            key={section.id}
            type="button"
            onClick={() => scrollToSection(section.id)}
            aria-label={`Ir a ${section.label}`}
            aria-current={active ? 'true' : undefined}
            className="group relative flex items-center justify-end gap-2.5 py-2 pl-4 focus:outline-none"
          >
            {/* Viñeta con miniatura al pasar el ratón */}
            <div
              aria-hidden="true"
              className="pointer-events-none opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 absolute right-[72px] top-1/2 -translate-y-1/2 w-48"
            >
              <div className="preview-bubble-right p-2 text-left">
                <div className="flex items-center justify-between gap-2 mb-1.5 px-0.5">
                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-gold font-bold">
                    {section.index} · {section.label}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan shadow-[0_0_6px_#00e5ff]" />
                </div>
                <div className="relative h-16 w-full overflow-hidden rounded-md border border-white/10 bg-black">
                  <img
                    src={section.thumb}
                    alt=""
                    className={`h-full w-full object-cover ${section.thumbClass || ''}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                </div>
                <p className="mt-1.5 text-[10px] text-zinc-300 leading-tight line-clamp-1">
                  {section.subtitle}
                </p>
              </div>
            </div>

            {/* Número de escena (visible en activa y al hacer hover) */}
            <span
              className={`font-mono text-[10px] tracking-[0.2em] transition-all duration-300 ${
                active
                  ? 'opacity-100 translate-x-0 text-gold font-bold drop-shadow-[0_0_8px_rgba(212,175,55,0.45)]'
                  : 'opacity-0 translate-x-1.5 text-zinc-400 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-gold'
              }`}
            >
              {section.index}
            </span>

            {/* Trazo horizontal estilo visor cinematográfico */}
            <span
              className={`block h-[2px] rounded-full transition-all duration-300 ${
                active
                  ? 'w-8 bg-cyan shadow-[0_0_12px_rgba(0,229,255,0.95)]'
                  : 'w-3.5 bg-white/30 group-hover:w-6 group-hover:bg-gold group-hover:shadow-[0_0_8px_rgba(212,175,55,0.65)]'
              }`}
            />
          </button>
        );
      })}
    </nav>
  );
}
