import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

type SectionRoute = '/novelas' | '/universo' | '/delirios' | '/autor';

interface StopDef {
  to: SectionRoute;
  badge: string;
  title: string;
  subtitle: string;
  thumb: string;
  thumbClass: string;
}

const PORTAL_STOPS: StopDef[] = [
  {
    to: '/novelas',
    badge: 'PARADA 01 · LIBRERÍA',
    title: 'Novelas y extractos',
    subtitle: 'Cinco títulos con arranque real gratis dentro del visor.',
    thumb: '/images/reglas-noche-optimized.webp',
    thumbClass: 'object-cover',
  },
  {
    to: '/universo',
    badge: 'PARADA 02 · MESA VIVA',
    title: 'Universo e inéditos',
    subtitle: 'La Pequeña Fenicia en vivo, votaciones y mapa de la Costa del Sol.',
    thumb: '/images/pequena-fenicia.webp',
    thumbClass: 'object-cover',
  },
  {
    to: '/delirios',
    badge: 'PARADA 03 · PROYECCIÓN',
    title: 'Delirios y ensayos',
    subtitle: 'Zoológico Humano, autopsias de cine y cuaderno Mil Vueltas.',
    thumb: '/images/autor-fama/nobel-camisa-flores.jpg',
    thumbClass: 'object-cover object-[50%_20%]',
  },
  {
    to: '/autor',
    badge: 'PARADA 04 · EL AUTOR',
    title: 'Real ⇄ Apócrifa',
    subtitle: 'Manifiesto Imprudente, contacto directo y las 6 láminas satíricas.',
    thumb: '/images/autor.webp',
    thumbClass: 'bg-white object-cover object-top',
  },
];

export default function NextStopBanner({ currentPath }: { currentPath: SectionRoute }) {
  const nextStops = PORTAL_STOPS.filter((stop) => stop.to !== currentPath);

  return (
    <section
      aria-label="Siguiente parada del portal"
      className="border-t border-white/10 bg-[#080a0f]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8 py-6 space-y-3">
        <div className="flex items-center justify-between gap-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-cyan">
            Siguiente parada del recorrido
          </p>
          <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 hidden sm:inline">
            Navega entre secciones con vista previa
          </span>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-3">
          {nextStops.map((stop) => (
            <Link
              key={stop.to}
              to={stop.to}
              className="group rounded-xl border border-cyan/35 bg-[#0a0a0c]/90 p-3 hover:border-cyan hover:shadow-[0_0_22px_rgba(0,229,255,0.22)] transition-all flex items-center gap-3.5"
            >
              <div className="h-16 w-14 sm:h-[74px] sm:w-16 overflow-hidden rounded-lg border border-white/15 bg-black shrink-0">
                <img
                  src={stop.thumb}
                  alt=""
                  loading="lazy"
                  className={`h-full w-full ${stop.thumbClass} group-hover:scale-105 transition-transform duration-300`}
                />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-gold font-bold truncate">
                    {stop.badge}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan/50 group-hover:bg-cyan group-hover:shadow-[0_0_6px_#00e5ff] shrink-0" />
                </div>
                <p className="mt-1 font-heading text-sm sm:text-base text-white group-hover:text-cyan transition-colors truncate">
                  {stop.title}
                </p>
                <p className="mt-0.5 text-[11px] text-zinc-400 line-clamp-2 leading-snug">
                  {stop.subtitle}
                </p>
                <span className="mt-1.5 inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-cyan/80 group-hover:text-cyan">
                  Ir a sección <ArrowRight size={11} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
