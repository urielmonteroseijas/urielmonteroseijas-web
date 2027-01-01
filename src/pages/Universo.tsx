import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Compass,
  Map as MapIcon,
  Sparkles,
  Users,
} from 'lucide-react';
import { BOKE_CHARACTERS, FENICIA_SOSPECHOSO_POLL } from '../data/universoData';
import { getReaderPiece } from '../data/readerCatalog';
import { useReaderPieceParam } from '../hooks/useReaderPieceParam';
import { usePageMeta } from '../hooks/usePageMeta';
import AtmosphereBackdrop from '../components/AtmosphereBackdrop';
import SectionRailNav, { type RailSection } from '../components/SectionRailNav';
import ContentReaderModal from '../components/reader/ContentReaderModal';
import CostaDelSolMap from '../components/universo/CostaDelSolMap';
import AuthorNotes from '../components/AuthorNotes';

type BokeTab = 'fenicia' | 'mapa' | 'personajes';

const UNIVERSOS_SECTIONS: RailSection[] = [
  {
    id: 'universos-portada',
    index: '01',
    label: 'Universos',
    subtitle: 'Concepto y tres territorios',
    thumb: '/images/boke-noir-hero.webp',
  },
  {
    id: 'universo-boke',
    index: '02',
    label: 'Boke Noir',
    subtitle: 'Fenicia, mapa y personajes',
    thumb: '/images/pequena-fenicia.webp',
  },
  {
    id: 'universo-lobo',
    index: '03',
    label: 'Sangre del Lobo',
    subtitle: 'Siete noches y precuela',
    thumb: '/images/siete-noches.webp',
  },
  {
    id: 'universo-justicieros',
    index: '04',
    label: 'Justicieros',
    subtitle: 'La Bestia, Centinela y Furia',
    thumb: '/images/la-bestia.webp',
  },
];

const UNIVERSOS_BG: Record<string, string> = {
  'universos-portada': '/images/boke-noir-hero.webp',
  'universo-boke': '/images/pequena-fenicia.webp',
  'universo-lobo': '/images/siete-noches.webp',
  'universo-justicieros': '/images/la-bestia.webp',
};

const FENICIA_HILO_OPTIONS = [
  {
    id: 'pacto-1962',
    label: 'El pacto de 1962 y Mario Salazar en Málaga',
    revealNote:
      'El Gobierno Civil de 1962 fija las reglas ocultas que condicionan a todos los herederos treinta años más tarde.',
  },
  {
    id: 'ray-salazar-1995',
    label: 'Ray Salazar, Eugenia y Blanca en los noventa',
    revealNote:
      'El Ferrari amarillo y la camisa hawaiana son el disfraz perfecto de quien carga con un pasado que prefiere ocultar.',
  },
  {
    id: 'expediente-torremolinos',
    label: 'Los archivos policiales de La Isla de la Libertad',
    revealNote:
      'Puedes leer el Expediente I íntegro en el bloque de archivos desclasificados aquí al lado.',
  },
];

export default function Universo() {
  usePageMeta(
    'Universos Narrativos · Boke Noir, La Sangre del Lobo y Justicieros',
    'Los tres universos narrativos de Uriel Montero Seijas: Boke Noir (en vivo), La Sangre del Lobo (en desarrollo) y Justicieros (en proyecto).',
  );

  const [searchParams, setSearchParams] = useSearchParams();
  const { activePiece, openPiece, switchPiece, closePiece } = useReaderPieceParam();
  const [activeSectionId, setActiveSectionId] = useState<string>('universos-portada');

  const rawTab = searchParams.get('tab');
  const tab: BokeTab =
    rawTab === 'mapa' ? 'mapa' : rawTab === 'personajes' ? 'personajes' : 'fenicia';

  const setTab = (nextTab: BokeTab) => {
    const next = new URLSearchParams(searchParams);
    next.set('tab', nextTab);
    setSearchParams(next, { replace: true });
  };

  const [notesTab, setNotesTab] = useState<'sospechoso' | 'hilo'>('sospechoso');

  useEffect(() => {
    if (rawTab === 'mapa' || rawTab === 'personajes') {
      const el = document.getElementById('universo-boke');
      if (el) {
        const currentY =
          window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0;
        window.scrollTo({ top: Math.max(0, currentY + el.getBoundingClientRect().top), behavior: 'smooth' });
      }
    }
  }, [rawTab]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const currentY =
      window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0;
    window.scrollTo({
      top: id === 'universos-portada' ? 0 : Math.max(0, currentY + el.getBoundingClientRect().top),
      behavior: 'smooth',
    });
    setActiveSectionId(id);
  };

  const feniciaPiece = getReaderPiece('la-pequena-fenicia');

  return (
    <div className="relative min-h-screen bg-noir-deep text-text-main flex flex-col">
      <AtmosphereBackdrop
        imageSrc={UNIVERSOS_BG[activeSectionId] || '/images/boke-noir-hero.webp'}
        imageKey={activeSectionId}
        opacity={0.22}
      />
      <SectionRailNav sections={UNIVERSOS_SECTIONS} onActiveChange={setActiveSectionId} />

      {/* PANTALLA 01 — PORTADA INFORMATIVA: UNIVERSOS NARRATIVOS (Plantilla 75/25) */}
      <section
        id="universos-portada"
        className="relative z-10 border-b border-white/10 pt-20 pb-10 lg:pt-[88px] lg:pb-7 lg:min-h-dvh lg:flex lg:flex-col"
      >
        <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8 md:pr-16 flex-1 grid gap-6 lg:gap-8 xl:gap-10 lg:grid-cols-[1fr_270px] items-stretch">
          {/* Izquierda (75%): concepto de universo narrativo + 3 cajas salto abajo */}
          <div className="flex flex-col justify-between gap-8 h-full">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-cyan/40 bg-[#0a0a0c]/80 backdrop-blur-md px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-cyan shadow-[0_0_16px_rgba(0,229,255,0.14)]">
                Modo ShowRunner · Tres territorios abiertos
              </p>

              <h1 className="mt-3.5 font-display text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-white leading-[1.03] drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)]">
                Universos <span className="text-gold">y pilotos.</span>
              </h1>

              <div className="mt-4 h-[2px] w-48 max-w-[60vw] bg-gradient-to-r from-cyan via-cyan/60 to-transparent shadow-[0_0_16px_rgba(0,240,255,0.6)]" />

              <div className="mt-5 max-w-2xl space-y-3.5 text-base sm:text-[17px] text-zinc-300 leading-relaxed">
                <p>
                  Me cuesta horrores terminar una novela salvo en pandemia. De esa incapacidad para concentrarme en un único proyecto nació mi versión del oficio de <strong className="text-white font-medium">ShowRunner</strong>: en vez de esconder borradores en un cajón, publico el episodio piloto gratis en Internet sobre el visor <strong className="text-white font-medium">ShowReader</strong>.
                </p>
                <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                  Aquí conviven mis tres territorios abiertos (<strong className="text-zinc-200 font-medium">Boke Noir</strong>, <strong className="text-zinc-200 font-medium">La Sangre del Lobo</strong> y <strong className="text-zinc-200 font-medium">Justicieros</strong>). Si una historia os gusta y me dais dinero, la termino… <strong className="text-gold font-medium">o no</strong>.{' '}
                  <button
                    type="button"
                    onClick={() => openPiece('el-metodo-showrunner')}
                    className="text-cyan underline underline-offset-4 hover:text-gold transition-colors"
                  >
                    Leer las reglas del trato →
                  </button>
                </p>
              </div>
            </div>

            {/* 3 cajas pequeñas de salto directo a cada universo */}
            <div className="mt-auto grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <button
                type="button"
                onClick={() => scrollTo('universo-boke')}
                className="group rounded-xl border border-cyan/35 bg-[#0a0a0c]/85 backdrop-blur-md p-3.5 text-left hover:border-cyan hover:shadow-[0_0_20px_rgba(0,229,255,0.28)] transition-all hover:-translate-y-0.5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-gold font-bold">
                      01 · ACTIVO
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan shadow-[0_0_6px_#00e5ff]" />
                  </div>
                  <h2 className="font-heading text-sm uppercase tracking-wide text-white group-hover:text-cyan font-bold truncate">
                    Boke Noir
                  </h2>
                  <p className="mt-1 text-xs text-zinc-400 leading-snug line-clamp-2">
                    Costa del Sol, 2 novelas publicadas y La Pequeña Fenicia al 85%.
                  </p>
                </div>
                <span className="mt-3 pt-2 border-t border-white/10 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-cyan/80 group-hover:text-cyan">
                  <span>Explorar universo</span>
                  <span className="group-hover:translate-y-0.5 transition-transform">↓</span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => scrollTo('universo-lobo')}
                className="group rounded-xl border border-cyan/35 bg-[#0a0a0c]/85 backdrop-blur-md p-3.5 text-left hover:border-cyan hover:shadow-[0_0_20px_rgba(0,229,255,0.28)] transition-all hover:-translate-y-0.5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-gold font-bold">
                      02 · EN DESARROLLO
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-gold/60 group-hover:bg-gold group-hover:shadow-[0_0_6px_#d4af37]" />
                  </div>
                  <h2 className="font-heading text-sm uppercase tracking-wide text-white group-hover:text-cyan font-bold truncate">
                    La Sangre del Lobo
                  </h2>
                  <p className="mt-1 text-xs text-zinc-400 leading-snug line-clamp-2">
                    Nacido de Siete noches en el castillo, con precuela en marcha.
                  </p>
                </div>
                <span className="mt-3 pt-2 border-t border-white/10 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-cyan/80 group-hover:text-cyan">
                  <span>Ver dossier</span>
                  <span className="group-hover:translate-y-0.5 transition-transform">↓</span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => scrollTo('universo-justicieros')}
                className="group rounded-xl border border-cyan/35 bg-[#0a0a0c]/85 backdrop-blur-md p-3.5 text-left hover:border-cyan hover:shadow-[0_0_20px_rgba(0,229,255,0.28)] transition-all hover:-translate-y-0.5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-gold font-bold">
                      03 · EN PROYECTO
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-white/35 group-hover:bg-cyan group-hover:shadow-[0_0_6px_#00e5ff]" />
                  </div>
                  <h2 className="font-heading text-sm uppercase tracking-wide text-white group-hover:text-cyan font-bold truncate">
                    Justicieros
                  </h2>
                  <p className="mt-1 text-xs text-zinc-400 leading-snug line-clamp-2">
                    La Bestia, Centinela, Furia de Medianoche y la inspectora Soria.
                  </p>
                </div>
                <span className="mt-3 pt-2 border-t border-white/10 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-cyan/80 group-hover:text-cyan">
                  <span>Ver dossier</span>
                  <span className="group-hover:translate-y-0.5 transition-transform">↓</span>
                </span>
              </button>
            </div>
          </div>

          {/* Derecha (25%): tarjeta compacta cuadrada hacia el avance vivo */}
          <aside className="self-start w-full lg:mt-[42px] flex lg:justify-end">
            <button
              type="button"
              onClick={() => openPiece('la-pequena-fenicia')}
              className="group w-full max-w-[236px] text-left rounded-xl border border-cyan/35 bg-[#0a0a0c]/85 backdrop-blur-xl p-3 shadow-[0_0_30px_rgba(0,229,255,0.1)] hover:border-cyan hover:shadow-[0_0_20px_rgba(0,229,255,0.35)] transition-all transform hover:-translate-y-0.5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-gold font-bold">
                    PILOTO #01 · EN ABIERTO
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan shadow-[0_0_6px_#00e5ff]" />
                </div>

                <div className="relative w-full aspect-square overflow-hidden rounded-lg border border-cyan/25 bg-black">
                  <img
                    src="/images/pequena-fenicia.webp"
                    alt="La Pequeña Fenicia"
                    className="w-full h-full object-cover opacity-85 transition-all duration-500 group-hover:opacity-100 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c]/85 via-[#0a0a0c]/15 to-transparent" />
                </div>

                <h2 className="font-heading text-sm uppercase tracking-wide text-white group-hover:text-cyan font-bold mt-2.5 transition-colors">
                  La Pequeña Fenicia
                </h2>
                <p className="font-mono text-[10px] uppercase tracking-wider text-cyan/80 mt-0.5">
                  Boke Noir · Piloto ShowReader
                </p>
                <p className="font-body text-[11px] text-[#8b949e] group-hover:text-[#e6edf3]/90 mt-1.5 line-clamp-2 leading-snug transition-colors">
                  Prólogo de 1962, Cap. 1 y Pacto ShowRunner al final.
                </p>
              </div>

              <div className="mt-2.5 pt-2 border-t border-white/5 flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-cyan/75 group-hover:text-cyan">
                <span>Abrir avance</span>
                <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
              </div>
            </button>
          </aside>
        </div>
      </section>

      {/* PANTALLA 02 — UNIVERSO 01: BOKE NOIR (Mesa viva con 3 pestañas) */}
      <section
        id="universo-boke"
        className="relative z-10 mx-auto w-full max-w-6xl px-5 py-12 sm:px-8 md:pr-16 lg:pt-[88px] lg:pb-7 lg:min-h-dvh flex flex-col justify-between border-b border-white/10"
      >
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-cyan/40 bg-[#0a0a0c]/80 backdrop-blur-md px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-cyan shadow-[0_0_16px_rgba(0,229,255,0.14)]">
              Universo 01 · Activo · Costa del Sol
            </p>
            <h2 className="mt-2.5 font-display text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight text-white leading-[1.04] drop-shadow-[0_4px_20px_rgba(0,0,0,0.8)]">
              Boke <span className="text-gold">Noir.</span>
            </h2>
            <div className="mt-2.5 h-[2px] w-44 max-w-[55vw] bg-gradient-to-r from-cyan via-cyan/60 to-transparent shadow-[0_0_14px_rgba(0,240,255,0.55)]" />
            <p className="mt-2.5 max-w-xl text-sm sm:text-base text-zinc-300 leading-snug">
              Crimen a plena luz del día acompañado de un comentario sarcástico.{' '}
              <span className="text-gold italic">Si esto no es noir de autor, no sé qué lo será.</span>
            </p>
          </div>

          {/* Selector limpio de 3 vistas de Boke Noir alineado con el título */}
          <div
            role="tablist"
            aria-label="Vistas de Boke Noir"
            className="inline-flex flex-wrap rounded-xl border border-white/15 bg-[#0c0f15]/90 backdrop-blur-md p-1 self-start lg:mt-[34px]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'fenicia'}
              onClick={() => setTab('fenicia')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider transition-colors ${
                tab === 'fenicia'
                  ? 'bg-gold text-black font-bold'
                  : 'text-zinc-300 hover:text-white'
              }`}
            >
              <Sparkles size={13} />
              La Pequeña Fenicia
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'mapa'}
              onClick={() => setTab('mapa')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider transition-colors ${
                tab === 'mapa'
                  ? 'bg-cyan text-black font-bold'
                  : 'text-zinc-300 hover:text-white'
              }`}
            >
              <MapIcon size={13} />
              Mapa Costa del Sol
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'personajes'}
              onClick={() => setTab('personajes')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider transition-colors ${
                tab === 'personajes'
                  ? 'bg-cyan text-black font-bold'
                  : 'text-zinc-300 hover:text-white'
              }`}
            >
              <Users size={13} />
              Personajes
            </button>
          </div>
        </div>

        {/* Contenido de la pestaña activa centrado verticalmente */}
        <div className="mt-4 lg:my-auto">
          {tab === 'fenicia' && (
            <div className="grid gap-5 lg:grid-cols-[1.15fr_1fr] items-stretch">
              <div className="rounded-2xl border border-gold/30 bg-[#0d1016]/90 backdrop-blur-md p-4 sm:p-5 space-y-3.5 flex flex-col justify-between">
                <div className="space-y-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-gold font-bold">
                      Piloto principal · Entrega III
                    </span>
                    <span className="rounded-full border border-cyan/40 bg-cyan/10 px-3 py-0.5 font-mono text-[10px] uppercase text-cyan">
                      Modo ShowRunner · En abierto
                    </span>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-xs font-mono text-zinc-400 mb-1.5">
                      <span>Escrito al 85% (a falta de sobornos o nueva pandemia)</span>
                      <span className="text-gold">85%</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                      <div className="h-full w-[85%] bg-gradient-to-r from-cyan to-gold rounded-full" />
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                    <strong className="text-white">La Pequeña Fenicia</strong> conecta el pacto clandestino firmado en los sótanos del Gobierno Civil de Málaga en 1962 con la Costa del Sol de los años noventa.
                  </p>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => openPiece('la-pequena-fenicia')}
                      className="rounded-xl border border-white/15 bg-black/45 p-3 text-left hover:border-gold transition-colors group flex items-center gap-3"
                    >
                      <img
                        src="/images/pequena-fenicia.webp"
                        alt="Portada de La Pequeña Fenicia"
                        className="h-20 w-14 rounded-lg object-cover border border-white/15 shrink-0"
                      />
                      <div className="min-w-0">
                        <span className="font-mono text-[9px] uppercase tracking-wider text-gold block">
                          Muestra abierta · {feniciaPiece?.durationLabel || '8 min'}
                        </span>
                        <p className="mt-0.5 font-heading text-base text-white group-hover:text-gold leading-snug">
                          Prólogo (1962) + Cap. 1
                        </p>
                        <p className="mt-1.5 inline-flex items-center gap-1 text-[11px] text-cyan">
                          <BookOpen size={12} /> Abrir Reader
                        </p>
                      </div>
                    </button>

                    <div className="rounded-xl border border-cyan/30 bg-[#0b131b] p-3 flex items-center gap-3">
                      <img
                        src="/images/char-boss.jpg"
                        alt="Expediente I: La Isla de la Libertad"
                        className="h-20 w-14 rounded-lg object-cover object-top border border-white/15 shrink-0"
                      />
                      <div className="min-w-0">
                        <span className="font-mono text-[9px] uppercase tracking-wider text-cyan inline-flex items-center gap-1">
                          1963–1971
                        </span>
                        <p className="mt-0.5 font-heading text-base text-white leading-snug">
                          Expediente I: Isla de la Libertad
                        </p>
                        <button
                          type="button"
                          onClick={() => openPiece('fenicia-expediente-1')}
                          className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-gold hover:underline"
                        >
                          Leer dossier →
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

              </div>

              <div className="rounded-2xl border border-cyan/30 bg-[#0d1016]/90 backdrop-blur-md p-4 sm:p-5 flex flex-col justify-between gap-3">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2.5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-cyan">
                      Notas del autor
                    </span>
                    <div className="inline-flex rounded-lg border border-white/15 bg-black/50 p-0.5">
                      <button
                        type="button"
                        onClick={() => setNotesTab('sospechoso')}
                        className={`rounded-md px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors ${
                          notesTab === 'sospechoso'
                            ? 'bg-cyan text-black font-bold'
                            : 'text-zinc-400 hover:text-white'
                        }`}
                      >
                        #01 Sospechosos
                      </button>
                      <button
                        type="button"
                        onClick={() => setNotesTab('hilo')}
                        className={`rounded-md px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors ${
                          notesTab === 'hilo'
                            ? 'bg-gold text-black font-bold'
                            : 'text-zinc-400 hover:text-white'
                        }`}
                      >
                        #02 Hilos
                      </button>
                    </div>
                  </div>

                  {notesTab === 'sospechoso' ? (
                    <AuthorNotes
                      question="Termómetro de sospecha: ¿en quién confías menos tras leer el arranque?"
                      options={FENICIA_SOSPECHOSO_POLL}
                      compact
                    />
                  ) : (
                    <AuthorNotes
                      question="Elige un hilo de La Pequeña Fenicia y te cuento algo más."
                      options={FENICIA_HILO_OPTIONS}
                      compact
                    />
                  )}
                </div>

                <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs text-zinc-400">
                    ¿Prefieres ubicar escenas en Marbella y Málaga?
                  </p>
                  <button
                    type="button"
                    onClick={() => setTab('mapa')}
                    className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-cyan hover:text-gold transition-colors"
                  >
                    Abrir Mapa Costa del Sol
                    <ArrowRight size={13} />
                  </button>
                </div>
              </div>
            </div>
          )}

          {tab === 'mapa' && (
            <div aria-label="Mapa interactivo Costa del Sol" className="space-y-3">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-gold">
                <Compass size={14} />
                <h3>Territorio Boke Noir · Del Gobierno Civil a El Paraíso</h3>
              </div>
              <CostaDelSolMap onOpenPiece={openPiece} />
            </div>
          )}

          {tab === 'personajes' && (
            <div aria-label="Personajes de Boke Noir" className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {BOKE_CHARACTERS.map((char) => (
                <article
                  key={char.id}
                  className="rounded-xl border border-cyan/30 bg-[#0a0a0c]/85 backdrop-blur-md p-4 flex flex-col justify-between gap-3 hover:border-cyan transition-colors"
                >
                  <div className="flex items-start gap-3">
                    <img
                      src={char.image}
                      alt={char.name}
                      loading="lazy"
                      className="h-14 w-14 rounded-lg object-cover object-top border border-white/15 shrink-0"
                    />
                    <div className="min-w-0">
                      <h3 className="font-heading text-base text-gold leading-snug">
                        {char.name}
                      </h3>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-cyan mt-0.5">
                        {char.role}
                      </p>
                      <p className="text-[11px] text-zinc-500 mt-0.5 truncate">
                        {char.novels}
                      </p>
                    </div>
                  </div>

                  <p className="text-xs text-zinc-300 leading-relaxed line-clamp-3">
                    {char.dossier}
                  </p>

                  <button
                    type="button"
                    onClick={() => openPiece(char.readerPieceId)}
                    className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-gold hover:text-cyan transition-colors self-start"
                  >
                    Ver en su novela →
                  </button>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* PANTALLA 03 — UNIVERSO 02: LA SANGRE DEL LOBO (Plantilla 75/25) */}
      <section
        id="universo-lobo"
        className="relative z-10 border-b border-white/10 pt-20 pb-10 lg:pt-[88px] lg:pb-7 lg:min-h-dvh lg:flex lg:flex-col"
      >
        <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8 md:pr-16 flex-1 grid gap-6 lg:gap-8 xl:gap-10 lg:grid-cols-[1fr_270px] items-stretch">
          <div className="flex flex-col justify-between gap-8 h-full">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-[#0a0a0c]/80 backdrop-blur-md px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-gold shadow-[0_0_16px_rgba(212,175,55,0.14)]">
                Universo 02 · En desarrollo · Terror Psicotrópico
              </p>

              <h2 className="mt-3.5 font-display text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight text-white leading-[1.04] drop-shadow-[0_4px_20px_rgba(0,0,0,0.8)]">
                La Sangre <span className="text-gold">del Lobo.</span>
              </h2>

              <div className="mt-3.5 h-[2px] w-44 max-w-[55vw] bg-gradient-to-r from-cyan via-cyan/60 to-transparent shadow-[0_0_14px_rgba(0,240,255,0.55)]" />

              <div className="mt-5 max-w-2xl space-y-3.5 text-base sm:text-[17px] text-zinc-300 leading-relaxed">
                <p>
                  El universo que está tomando forma alrededor de{' '}
                  <strong className="text-white font-medium">Siete noches en el castillo</strong> (2019): atmósferas cerradas, memoria bélica contaminada y un horror psicológico que se infiltra poco a poco.
                </p>
                <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                  Actualmente hay una <strong className="text-zinc-200 font-medium">precuela en desarrollo</strong> y una constelación de historias satélite en gestación —en formato todavía abierto entre novela, relato largo o pieza híbrida— alrededor de ese mismo origen.
                </p>
              </div>
            </div>

            <div className="mt-auto grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <button
                type="button"
                onClick={() => openPiece('siete-noches-en-el-castillo')}
                className="group rounded-xl border border-cyan/35 bg-[#0a0a0c]/85 backdrop-blur-md p-3.5 text-left hover:border-cyan hover:shadow-[0_0_20px_rgba(0,229,255,0.28)] transition-all hover:-translate-y-0.5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-gold font-bold">
                      01 · SEMILLA (2019)
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan shadow-[0_0_6px_#00e5ff]" />
                  </div>
                  <h3 className="font-heading text-sm uppercase tracking-wide text-white group-hover:text-cyan font-bold truncate">
                    Siete noches en el castillo
                  </h3>
                  <p className="mt-1 text-xs text-zinc-400 leading-snug line-clamp-2">
                    La obra publicada que inaugura el mito y sus reglas oscuras.
                  </p>
                </div>
                <span className="mt-3 pt-2 border-t border-white/10 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-cyan/80 group-hover:text-cyan">
                  <span>Leer extracto</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </span>
              </button>

              <div className="rounded-xl border border-white/15 bg-[#0a0a0c]/80 backdrop-blur-md p-3.5 text-left flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-gold font-bold">
                      02 · EN ESCRITURA
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-gold/70" />
                  </div>
                  <h3 className="font-heading text-sm uppercase tracking-wide text-white font-bold truncate">
                    Precuela en desarrollo
                  </h3>
                  <p className="mt-1 text-xs text-zinc-400 leading-snug line-clamp-2">
                    El origen anterior al castillo, actualmente en fase de borrador.
                  </p>
                </div>
                <span className="mt-3 pt-2 border-t border-white/10 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                  Estado · En desarrollo
                </span>
              </div>

              <div className="rounded-xl border border-white/15 bg-[#0a0a0c]/80 backdrop-blur-md p-3.5 text-left flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-gold font-bold">
                      03 · EXPANSIÓN
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-white/35" />
                  </div>
                  <h3 className="font-heading text-sm uppercase tracking-wide text-white font-bold truncate">
                    Historias satélite
                  </h3>
                  <p className="mt-1 text-xs text-zinc-400 leading-snug line-clamp-2">
                    Relatos alrededor del mismo territorio con formato aún abierto.
                  </p>
                </div>
                <span className="mt-3 pt-2 border-t border-white/10 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                  Formato por definir
                </span>
              </div>
            </div>
          </div>

          {/* Tarjeta derecha compacta: lectura directa de Siete noches en el castillo */}
          <aside className="self-start w-full lg:mt-[42px] flex lg:justify-end">
            <button
              type="button"
              onClick={() => openPiece('siete-noches-en-el-castillo')}
              className="group w-full max-w-[236px] text-left rounded-xl border border-cyan/35 bg-[#0a0a0c]/85 backdrop-blur-xl p-3 shadow-[0_0_30px_rgba(0,229,255,0.1)] hover:border-cyan hover:shadow-[0_0_20px_rgba(0,229,255,0.35)] transition-all transform hover:-translate-y-0.5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-gold font-bold">
                    OBRA FUNDACIONAL · 2019
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan/50 group-hover:bg-cyan group-hover:shadow-[0_0_6px_#00e5ff] transition-all" />
                </div>

                <div className="relative w-full aspect-square overflow-hidden rounded-lg border border-cyan/25 bg-black">
                  <img
                    src="/images/siete-noches.webp"
                    alt="Siete noches en el castillo"
                    loading="lazy"
                    className="w-full h-full object-cover opacity-85 transition-all duration-500 group-hover:opacity-100 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c]/85 via-[#0a0a0c]/15 to-transparent" />
                </div>

                <h3 className="font-heading text-sm uppercase tracking-wide text-white group-hover:text-cyan font-bold mt-2.5 transition-colors">
                  Siete noches en el castillo
                </h3>
                <p className="font-mono text-[10px] uppercase tracking-wider text-cyan/80 mt-0.5">
                  Terror Psicotrópico · 6 min
                </p>
                <p className="font-body text-[11px] text-[#8b949e] group-hover:text-[#e6edf3]/90 mt-1.5 line-clamp-2 leading-snug transition-colors">
                  Lee el arranque real de la novela que da origen a este universo.
                </p>
              </div>

              <div className="mt-2.5 pt-2 border-t border-white/5 flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-cyan/75 group-hover:text-cyan">
                <span>Abrir en el Reader</span>
                <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
              </div>
            </button>
          </aside>
        </div>
      </section>

      {/* PANTALLA 04 — UNIVERSO 03: JUSTICIEROS + PIE REDUCIDO HORIZONTAL (100dvh) */}
      <section
        id="universo-justicieros"
        className="relative z-10 pt-20 lg:pt-[88px] lg:min-h-dvh flex flex-col justify-between"
      >
        <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8 md:pr-16 pb-8 lg:pb-6 flex-1 grid gap-6 lg:gap-8 xl:gap-10 lg:grid-cols-[1fr_270px] items-stretch">
          <div className="flex flex-col justify-between gap-8 h-full">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#0a0a0c]/80 backdrop-blur-md px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-300">
                Universo 03 · Título provisional · En proyecto
              </p>

              <h2 className="mt-3.5 font-display text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight text-white leading-[1.04] drop-shadow-[0_4px_20px_rgba(0,0,0,0.8)]">
                Justicieros <span className="text-gold">(En proyecto).</span>
              </h2>

              <div className="mt-3.5 h-[2px] w-44 max-w-[55vw] bg-gradient-to-r from-cyan via-cyan/60 to-transparent shadow-[0_0_14px_rgba(0,240,255,0.55)]" />

              <div className="mt-5 max-w-2xl space-y-3.5 text-base sm:text-[17px] text-zinc-300 leading-relaxed">
                <p>
                  Un territorio urbano de thriller delirante y justicia por mano propia construido en torno a{' '}
                  <strong className="text-white font-medium">La Bestia</strong> (2020), pensado para desbordar el formato novela tradicional.
                </p>
                <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                  Sobre la mesa conviven proyectos en formato <strong className="text-zinc-200 font-medium">webserie o microdrama</strong> como{' '}
                  <strong className="text-zinc-200 font-medium">Centinela</strong> y{' '}
                  <strong className="text-zinc-200 font-medium">Furia de Medianoche</strong>, con la idea de tender un hilo común a través de la{' '}
                  <strong className="text-gold font-medium">inspectora Soria</strong>, personaje de <em>La Bestia</em>.
                </p>
              </div>
            </div>

            <div className="mt-auto grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <button
                type="button"
                onClick={() => openPiece('la-bestia')}
                className="group rounded-xl border border-cyan/35 bg-[#0a0a0c]/85 backdrop-blur-md p-3.5 text-left hover:border-cyan hover:shadow-[0_0_20px_rgba(0,229,255,0.28)] transition-all hover:-translate-y-0.5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-gold font-bold">
                      01 · RAÍZ (2020)
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan shadow-[0_0_6px_#00e5ff]" />
                  </div>
                  <h3 className="font-heading text-sm uppercase tracking-wide text-white group-hover:text-cyan font-bold truncate">
                    La Bestia
                  </h3>
                  <p className="mt-1 text-xs text-zinc-400 leading-snug line-clamp-2">
                    La novela publicada donde nace el pulso oscuro y la inspectora Soria.
                  </p>
                </div>
                <span className="mt-3 pt-2 border-t border-white/10 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-cyan/80 group-hover:text-cyan">
                  <span>Leer extracto</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </span>
              </button>

              <div className="rounded-xl border border-white/15 bg-[#0a0a0c]/80 backdrop-blur-md p-3.5 text-left flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-gold font-bold">
                      02 · AUDIOVISUAL
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-gold/70" />
                  </div>
                  <h3 className="font-heading text-sm uppercase tracking-wide text-white font-bold truncate">
                    Centinela &amp; Furia
                  </h3>
                  <p className="mt-1 text-xs text-zinc-400 leading-snug line-clamp-2">
                    Proyectos de webserie o microdrama: Centinela y Furia de Medianoche.
                  </p>
                </div>
                <span className="mt-3 pt-2 border-t border-white/10 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                  En estudio · Microdrama
                </span>
              </div>

              <div className="rounded-xl border border-white/15 bg-[#0a0a0c]/80 backdrop-blur-md p-3.5 text-left flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-gold font-bold">
                      03 · HILO CONECTOR
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-white/35" />
                  </div>
                  <h3 className="font-heading text-sm uppercase tracking-wide text-white font-bold truncate">
                    Inspectora Soria
                  </h3>
                  <p className="mt-1 text-xs text-zinc-400 leading-snug line-clamp-2">
                    Posible nexo común entre La Bestia y las futuras entregas seriadas.
                  </p>
                </div>
                <span className="mt-3 pt-2 border-t border-white/10 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                  Puente narrativo
                </span>
              </div>
            </div>
          </div>

          {/* Tarjeta derecha compacta: lectura directa de La Bestia */}
          <aside className="self-start w-full lg:mt-[42px] flex lg:justify-end">
            <button
              type="button"
              onClick={() => openPiece('la-bestia')}
              className="group w-full max-w-[236px] text-left rounded-xl border border-cyan/35 bg-[#0a0a0c]/85 backdrop-blur-xl p-3 shadow-[0_0_30px_rgba(0,229,255,0.1)] hover:border-cyan hover:shadow-[0_0_20px_rgba(0,229,255,0.35)] transition-all transform hover:-translate-y-0.5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-gold font-bold">
                    OBRA FUNDACIONAL · 2020
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan/50 group-hover:bg-cyan group-hover:shadow-[0_0_6px_#00e5ff] transition-all" />
                </div>

                <div className="relative w-full aspect-square overflow-hidden rounded-lg border border-cyan/25 bg-black">
                  <img
                    src="/images/la-bestia.webp"
                    alt="La Bestia"
                    loading="lazy"
                    className="w-full h-full object-cover opacity-85 transition-all duration-500 group-hover:opacity-100 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c]/85 via-[#0a0a0c]/15 to-transparent" />
                </div>

                <h3 className="font-heading text-sm uppercase tracking-wide text-white group-hover:text-cyan font-bold mt-2.5 transition-colors">
                  La Bestia
                </h3>
                <p className="font-mono text-[10px] uppercase tracking-wider text-cyan/80 mt-0.5">
                  Thriller Delirante · 8 min
                </p>
                <p className="font-body text-[11px] text-[#8b949e] group-hover:text-[#e6edf3]/90 mt-1.5 line-clamp-2 leading-snug transition-colors">
                  Lee las primeras páginas donde entra en escena la inspectora Soria.
                </p>
              </div>

              <div className="mt-2.5 pt-2 border-t border-white/5 flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-cyan/75 group-hover:text-cyan">
                <span>Abrir en el Reader</span>
                <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
              </div>
            </button>
          </aside>
        </div>

        {/* Pie de página reducido horizontal en una línea */}
        <footer className="relative z-10 border-t border-white/10 bg-[#07090d]/85 backdrop-blur-md">
          <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 py-3 flex flex-col lg:flex-row lg:items-center justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400">
              <span className="text-gold font-bold whitespace-nowrap">3 universos narrativos</span>
              <span aria-hidden="true" className="hidden sm:inline text-zinc-600">·</span>
              <span className="text-zinc-300 sm:whitespace-nowrap">
                Boke Noir (Activo) · La Sangre del Lobo · Justicieros
              </span>
            </div>

            <div className="flex flex-wrap lg:flex-nowrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.14em] shrink-0">
              <Link
                to="/delirios"
                className="group inline-flex items-center gap-1.5 rounded-full border border-cyan/35 bg-cyan/10 px-3 py-1 text-cyan hover:border-cyan hover:bg-cyan/20 transition-colors whitespace-nowrap"
              >
                <span>Siguiente: Mil Vueltas</span>
                <ArrowRight size={11} className="transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link to="/novelas" className="text-zinc-400 hover:text-gold transition-colors whitespace-nowrap">
                Novelas
              </Link>
              <Link to="/autor" className="text-zinc-400 hover:text-gold transition-colors whitespace-nowrap">
                El Autor
              </Link>
            </div>
          </div>
        </footer>
      </section>

      <ContentReaderModal
        piece={activePiece}
        onClose={closePiece}
        onSelectPiece={switchPiece}
      />
    </div>
  );
}
