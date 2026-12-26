import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, BookOpen, Cpu, Film, Sparkles, Users } from 'lucide-react';
import { getReaderPiece } from '../data/readerCatalog';
import type { ReaderPiece } from '../data/readerTypes';
import { usePageMeta } from '../hooks/usePageMeta';
import AtmosphereBackdrop from '../components/AtmosphereBackdrop';
import SectionRailNav, { type RailSection } from '../components/SectionRailNav';
import ContentReaderModal from '../components/reader/ContentReaderModal';
import AuthorNotes from '../components/AuthorNotes';

type CollectionId = 'zoologico' | 'autopsias' | 'mil-vueltas';

interface ScreeningItem {
  pieceId: string;
  collection: CollectionId;
  shortTag: string;
  formatLabel: string;
  thumb: string;
  thumbClass?: string;
  highlights: string[];
}

const MILVUELTAS_SECTIONS: RailSection[] = [
  {
    id: 'milvueltas-portada',
    index: '01',
    label: 'Mil Vueltas',
    subtitle: 'No es un blog: mente inquieta',
    thumb: '/images/autor-fama/nobel-camisa-flores.jpg',
    thumbClass: 'object-[50%_20%]',
  },
  {
    id: 'milvueltas-sala',
    index: '02',
    label: 'Proyección',
    subtitle: '10 piezas en 3 colecciones',
    thumb: '/images/boke-noir-hero.webp',
  },
];

const COLLECTIONS: Array<{
  id: CollectionId;
  index: string;
  label: string;
  subtitle: string;
  cardDesc: string;
  icon: typeof Users;
}> = [
  {
    id: 'zoologico',
    index: '01 · SÁTIRA',
    label: 'Zoológico Humano',
    subtitle: 'Comportamiento cotidiano y oficina',
    cardDesc: 'El dedo acusador, aeropuertos y la brújula moral de goma.',
    icon: Users,
  },
  {
    id: 'autopsias',
    index: '02 · CINE',
    label: 'Autopsias de Ficción',
    subtitle: 'Guiones de Hollywood bajo rayos X',
    cardDesc: 'Terminator 1984 y los clichés imposibles del detective.',
    icon: Film,
  },
  {
    id: 'mil-vueltas',
    index: '03 · ANTI-HYPE',
    label: 'IA sin humo',
    subtitle: 'Criterio propio, código y oficio',
    cardDesc: 'Las Dos Pirámides, Vibe Coding y Manifiesto Anti-Hype.',
    icon: Cpu,
  },
];

const SCREENING_ITEMS: ScreeningItem[] = [
  {
    pieceId: 'el-metodo-showrunner',
    collection: 'zoologico',
    shortTag: 'Confesión',
    formatLabel: 'Recorrido + ensayo · 2 min',
    thumb: '/images/pequena-fenicia.webp',
    highlights: [
      'Por qué solo terminé cuatro novelas cuando nos encerraron en pandemia',
      'El pacto ShowRunner: publico el piloto y, si gusta y me dan dinero, la termino… o no',
    ],
  },
  {
    pieceId: 'las-heridas-y-el-alcohol',
    collection: 'zoologico',
    shortTag: 'Oficio & Vida',
    formatLabel: 'Recorrido + ensayo · 2 min',
    thumb: '/images/mesa-autor/mesa-35mm.webp',
    highlights: [
      'Por qué en mis novelas los personajes importantes piden infusión en vez de whisky',
      'Las heridas, el humor y el origen real de las camisas hawaianas de mi padre',
    ],
  },
  {
    pieceId: 'el-dedo-acusador',
    collection: 'zoologico',
    shortTag: 'Hipótesis 01',
    formatLabel: 'Visual tour · 90 s + ensayo',
    thumb: '/images/autor-fama/oscar-spielberg.jpg',
    thumbClass: 'object-[50%_20%]',
    highlights: [
      'Por qué quien produce menos acaba fijando la vara moral del grupo',
      'Incluye 5 escenas gráficas y el ensayo íntegro desplegable',
    ],
  },
  {
    pieceId: 'util-para-quien',
    collection: 'zoologico',
    shortTag: 'Hipótesis 02',
    formatLabel: 'Recorrido + ensayo · 3 min',
    thumb: '/images/autor.webp',
    highlights: ['El voto útil y el precio de retirar mi apoyo', 'La prueba del cambio de siglas'],
  },
  {
    pieceId: 'delirio-bruselas',
    collection: 'zoologico',
    shortTag: 'Calle #01',
    formatLabel: 'Visual tour · 2 min',
    thumb: '/images/autor-fama/cemento-paseo-fama.jpg',
    thumbClass: 'object-[50%_20%]',
    highlights: [
      'Cincuenta adultos caminando en fila india detrás de una gabardina en Bruselas',
      'Incluye comparativa gráfica y texto completo',
    ],
  },
  {
    pieceId: 'delirio-patinete',
    collection: 'zoologico',
    shortTag: 'Calle #02',
    formatLabel: 'Visual tour · 2 min',
    thumb: '/images/autor-fama/nobel-academica.jpg',
    thumbClass: 'object-[50%_20%]',
    highlights: [
      'Cómo llamamos «despiste humano» a nuestros errores y delito a los del prójimo',
      'Autopsia de una discusión real en redes',
    ],
  },
  {
    pieceId: 'delirio-tres-favores',
    collection: 'zoologico',
    shortTag: 'Calle #03',
    formatLabel: 'Visual tour · 2 min',
    thumb: '/images/autor-fama/midnight-mansion-cover.jpg',
    thumbClass: 'object-[50%_20%]',
    highlights: [
      'La curva exacta entre el «¡te debo la vida!» y el «¡espabila, que me urge!»',
      'Regla de oro para cortar a tiempo',
    ],
  },
  {
    pieceId: 'delirio-terminator',
    collection: 'autopsias',
    shortTag: 'Autopsia 1984',
    formatLabel: 'Visual tour · 2 min',
    thumb: '/images/boke-noir-hero.webp',
    highlights: [
      'La verdadera jugada de Kyle Reese quitando los sintetizadores',
      'De una fractura temporal en 2029 a un motel en dos frases',
    ],
  },
  {
    pieceId: 'delirio-detective',
    collection: 'autopsias',
    shortTag: 'Clichés',
    formatLabel: 'Lectura · 3 min',
    thumb: '/images/reglas-noche-optimized.webp',
    highlights: [
      'Por qué el cine convierte una sanción disciplinaria en inmunidad diplomática',
      'Cómo resuelve Boke Noir las consecuencias reales',
    ],
  },
  {
    pieceId: 'el-momento-lumiere',
    collection: 'mil-vueltas',
    shortTag: 'Expediente #00',
    formatLabel: 'Tesis + Vídeo 50/50 · 2 min',
    thumb: '/images/piloto-lumiere/photo-02b-giro.webp',
    highlights: [
      'Piloto #01 en vídeo 50/50: del 3D en Blender al plano secuencia en 35mm (Discoteca La Isla)',
      'Comparador interactivo Before/After con los 5 fotogramas clave del recorrido',
    ],
  },
  {
    pieceId: 'las-dos-piramides',
    collection: 'mil-vueltas',
    shortTag: 'Expediente #01',
    formatLabel: 'Animado · 2 min + ensayo largo',
    thumb: '/images/boke-noir-hero.webp',
    highlights: [
      'Qué vale cuando generar texto o código competente cuesta casi cero',
      'Incluye gráficos animados y ensayo completo',
    ],
  },
  {
    pieceId: 'vibe-coding-con-cabeza',
    collection: 'mil-vueltas',
    shortTag: 'Expediente #02',
    formatLabel: 'Animado · 2 min + ensayo largo',
    thumb: '/images/pequena-fenicia.webp',
    highlights: [
      'Cómo acelerar con agentes de código sin entregarles las llaves de tu arquitectura',
      'Protocolo de 5 reglas en producción',
    ],
  },
  {
    pieceId: 'manifiesto-anti-hype',
    collection: 'mil-vueltas',
    shortTag: 'Expediente #03',
    formatLabel: 'Animado · 2 min',
    thumb: '/images/autor-fama/nobel-camisa-flores.jpg',
    thumbClass: 'object-[50%_20%]',
    highlights: [
      'Cero tablas de benchmarks, cero loros de repetición',
      'Probar antes de opinar y construir antes de juzgar',
    ],
  },
];

const DELIRIOS_POLL_OPTIONS = [
  {
    id: 'dedo-acusador',
    label: 'El dedo acusador: quien menos produce marca la vara de medir',
    revealNote:
      'Es la hipótesis que más respuestas genera en lectores: todos hemos trabajado al lado de un «vigilante de pausas».',
  },
  {
    id: 'sindrome-bruselas',
    label: 'Síndrome de Bruselas: seguir la nuca de delante sin mirar el cartel',
    revealNote:
      'La comedia pura de observar diez aeropuertos sin levantar la cabeza hacia las señales luminosas.',
  },
  {
    id: 'tres-favores',
    label: 'Teoría de los 3 favores: de la gratitud eterna a la exigencia',
    revealNote:
      'Regla de supervivencia social: ayuda dos veces con gusto; a la tercera, cobra por escrito.',
  },
  {
    id: 'moral-goma',
    label: 'Brújula moral de goma: mis despistes son humanos, los tuyos delito',
    revealNote:
      'La piedra angular de cualquier protagonista cínico en novela negra: nadie se siente el malo de su propia historia.',
  },
];

export default function Ensayos() {
  usePageMeta(
    'Mil Vueltas · Zoológico Humano, Autopsias de Ficción e IA sin humo',
    'No es un blog: es el resultado de una mente inquieta. Sátiras cotidianas, autopsias de cine y pensamiento crítico sobre IA sin postureo.',
  );

  const [searchParams, setSearchParams] = useSearchParams();
  const [activeSectionId, setActiveSectionId] = useState<string>('milvueltas-portada');

  const initialColParam = searchParams.get('col') as CollectionId | null;
  const activeCollection: CollectionId =
    initialColParam && COLLECTIONS.some((c) => c.id === initialColParam)
      ? initialColParam
      : 'zoologico';

  const collectionItems = useMemo(
    () => SCREENING_ITEMS.filter((item) => item.collection === activeCollection),
    [activeCollection],
  );

  const [selectedPieceId, setSelectedPieceId] = useState<string>(() => collectionItems[0].pieceId);
  const [readerPieceId, setReaderPieceId] = useState<string | null>(() => {
    const param = searchParams.get('ver') || searchParams.get('pieza');
    return param && getReaderPiece(param) ? param : null;
  });

  useEffect(() => {
    document.documentElement.classList.add('home-hide-scrollbar');
    return () => {
      document.documentElement.classList.remove('home-hide-scrollbar');
    };
  }, []);

  useEffect(() => {
    if (!collectionItems.some((item) => item.pieceId === selectedPieceId)) {
      setSelectedPieceId(collectionItems[0].pieceId);
    }
  }, [collectionItems, selectedPieceId]);

  useEffect(() => {
    const param = searchParams.get('ver') || searchParams.get('pieza');
    if (param && getReaderPiece(param)) {
      setReaderPieceId(param);
    }
  }, [searchParams]);

  const activeItem =
    collectionItems.find((item) => item.pieceId === selectedPieceId) ?? collectionItems[0];
  const previewPiece: ReaderPiece | null = getReaderPiece(activeItem.pieceId);
  const readerPiece = getReaderPiece(readerPieceId);
  const currentCollectionMeta =
    COLLECTIONS.find((c) => c.id === activeCollection) ?? COLLECTIONS[0];

  const handleSelectCollection = (col: CollectionId, scrollToRoom = false) => {
    const next = new URLSearchParams(searchParams);
    next.set('col', col);
    setSearchParams(next, { replace: true });
    if (scrollToRoom) {
      const el = document.getElementById('milvueltas-sala');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setActiveSectionId('milvueltas-sala');
      }
    }
  };

  const openInReader = (pieceId: string) => {
    setReaderPieceId(pieceId);
    const next = new URLSearchParams(searchParams);
    next.set('ver', pieceId);
    setSearchParams(next, { replace: false });
  };

  const closeReader = () => {
    setReaderPieceId(null);
    if (searchParams.has('ver') || searchParams.has('pieza')) {
      const next = new URLSearchParams(searchParams);
      next.delete('ver');
      next.delete('pieza');
      setSearchParams(next, { replace: true });
    }
  };

  const bgImage =
    activeSectionId === 'milvueltas-portada'
      ? '/images/autor-fama/nobel-camisa-flores.jpg'
      : activeItem.thumb;

  return (
    <div className="relative min-h-screen bg-noir-deep text-text-main flex flex-col">
      <AtmosphereBackdrop
        imageSrc={bgImage}
        imageKey={`${activeSectionId}-${activeItem.pieceId}`}
        opacity={0.2}
      />
      <SectionRailNav sections={MILVUELTAS_SECTIONS} onActiveChange={setActiveSectionId} />

      {/* PANTALLA 01 — PORTADA: MIL VUELTAS (No es un blog, es una mente inquieta) */}
      <section
        id="milvueltas-portada"
        className="relative z-10 overflow-hidden border-b border-white/10 pt-24 pb-12 lg:pt-[104px] lg:pb-9 lg:h-dvh lg:flex lg:flex-col"
      >
        <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8 flex-1 grid gap-6 lg:gap-8 xl:gap-10 lg:grid-cols-[1fr_270px] items-stretch">
          <div className="flex flex-col justify-between gap-8 h-full">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-cyan/40 bg-[#0a0a0c]/80 backdrop-blur-md px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-cyan shadow-[0_0_16px_rgba(0,229,255,0.14)]">
                No es un blog · Mente inquieta
              </p>

              <h1 className="mt-3.5 font-display text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-white leading-[1.03] drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)]">
                Mil Vueltas <span className="text-gold">a la cabeza.</span>
              </h1>

              <div className="mt-4 h-[2px] w-48 max-w-[60vw] bg-gradient-to-r from-cyan via-cyan/60 to-transparent shadow-[0_0_16px_rgba(0,240,255,0.6)]" />

              <div className="mt-5 max-w-2xl space-y-3.5 text-base sm:text-[17px] text-zinc-300 leading-relaxed">
                <p>
                  Un blog suele ser una obligación de calendario: publicar cada martes aunque no tengas nada que decir.{' '}
                  <strong className="text-white font-medium">Mil Vueltas</strong> es justo lo contrario: el resultado inevitable de una mente inquieta que piensa demasiadas cosas y necesita diseccionarlas.
                </p>
                <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                  Aquí aterrizan las obsesiones que no caben en una novela: fauna cotidiana de oficina y aeropuertos, agujeros de guion de Hollywood y ensayos visuales sobre IA y código lejos del humo corporativo.
                </p>
              </div>
            </div>

            {/* 3 cajas pequeñas de salto directo a cada colección */}
            <div className="mt-auto grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {COLLECTIONS.map((col) => {
                const count = SCREENING_ITEMS.filter((i) => i.collection === col.id).length;
                return (
                  <button
                    key={col.id}
                    type="button"
                    onClick={() => handleSelectCollection(col.id, true)}
                    className="group rounded-xl border border-cyan/35 bg-[#0a0a0c]/85 backdrop-blur-md p-3.5 text-left hover:border-cyan hover:shadow-[0_0_20px_rgba(0,229,255,0.28)] transition-all hover:-translate-y-0.5 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-gold font-bold">
                          {col.index}
                        </span>
                        <span className="h-1.5 w-1.5 rounded-full bg-cyan/50 group-hover:bg-cyan group-hover:shadow-[0_0_6px_#00e5ff]" />
                      </div>
                      <h2 className="font-heading text-sm uppercase tracking-wide text-white group-hover:text-cyan font-bold truncate">
                        {col.label}
                      </h2>
                      <p className="mt-1 text-xs text-zinc-400 leading-snug line-clamp-2">
                        {col.cardDesc}
                      </p>
                    </div>
                    <span className="mt-3 pt-2 border-t border-white/10 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-cyan/80 group-hover:text-cyan">
                      <span>Ver {count} piezas</span>
                      <span className="group-hover:translate-y-0.5 transition-transform">↓</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tarjeta derecha compacta hacia El Momento Lumière */}
          <aside className="self-start w-full lg:mt-[42px] flex lg:justify-end">
            <button
              type="button"
              onClick={() => openInReader('el-momento-lumiere')}
              className="group w-full max-w-[236px] text-left rounded-xl border border-cyan/35 bg-[#0a0a0c]/85 backdrop-blur-xl p-3 shadow-[0_0_30px_rgba(0,229,255,0.1)] hover:border-cyan hover:shadow-[0_0_20px_rgba(0,229,255,0.35)] transition-all transform hover:-translate-y-0.5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-gold font-bold">
                    EXPEDIENTE #00 · 90 S
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan shadow-[0_0_6px_#00e5ff]" />
                </div>

                <div className="relative w-full aspect-square overflow-hidden rounded-lg border border-cyan/25 bg-black">
                  <img
                    src="/images/boke-noir-hero.webp"
                    alt="El Momento Lumière"
                    className="w-full h-full object-cover opacity-85 transition-all duration-500 group-hover:opacity-100 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c]/85 via-[#0a0a0c]/15 to-transparent" />
                </div>

                <h2 className="font-heading text-sm uppercase tracking-wide text-white group-hover:text-cyan font-bold mt-2.5 transition-colors">
                  El Momento Lumière
                </h2>
                <p className="font-mono text-[10px] uppercase tracking-wider text-cyan/80 mt-0.5">
                  Tesis visual · Obra vs. Demo
                </p>
                <p className="font-body text-[11px] text-[#8b949e] group-hover:text-[#e6edf3]/90 mt-1.5 line-clamp-2 leading-snug transition-colors">
                  Dejar de abrir la boca con la IA para centrarnos en crear la película.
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

      {/* PANTALLA 02 — SALA DE PROYECCIÓN + PIE REDUCIDO HORIZONTAL (100dvh) */}
      <section
        id="milvueltas-sala"
        className="relative z-10 pt-24 lg:pt-[104px] lg:min-h-dvh flex flex-col justify-between"
      >
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 pb-8 lg:pb-4 flex-1 flex flex-col justify-between">
          {/* Cabecera elevada + Selector de 3 colecciones alineado con el título */}
          <header className="flex flex-col lg:flex-row lg:items-start justify-between gap-5">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-cyan/40 bg-[#0a0a0c]/80 backdrop-blur-md px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-cyan shadow-[0_0_16px_rgba(0,229,255,0.14)]">
                Sala de proyección &amp; Hemeroteca
              </p>
              <h2 className="mt-3.5 font-display text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight text-white leading-[1.04] drop-shadow-[0_4px_20px_rgba(0,0,0,0.8)]">
                Explorar <span className="text-gold">colecciones.</span>
              </h2>
              <div className="mt-3.5 h-[2px] w-44 max-w-[55vw] bg-gradient-to-r from-cyan via-cyan/60 to-transparent shadow-[0_0_14px_rgba(0,240,255,0.55)]" />
            </div>

            <div
              className="grid gap-2 sm:grid-cols-3 lg:w-[540px] lg:mt-[38px] shrink-0"
              role="tablist"
              aria-label="Colecciones de Mil Vueltas"
            >
              {COLLECTIONS.map((col) => {
                const Icon = col.icon;
                const active = col.id === activeCollection;
                return (
                  <button
                    key={col.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleSelectCollection(col.id)}
                    className={`rounded-xl border px-3 py-2 text-left transition-all backdrop-blur-md ${
                      active
                        ? 'border-cyan bg-cyan/10 shadow-[0_0_20px_rgba(0,240,255,0.16)]'
                        : 'border-white/15 bg-[#0a0a0c]/80 hover:border-white/30'
                    }`}
                  >
                    <div className="flex items-center gap-1.5">
                      <Icon size={14} className={active ? 'text-cyan shrink-0' : 'text-gold shrink-0'} />
                      <span className="font-heading text-xs sm:text-sm text-white truncate">
                        {col.label}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[10px] text-zinc-400 truncate">{col.subtitle}</p>
                  </button>
                );
              })}
            </div>
          </header>

          {/* 3 Columnas calibradas sin saltos verticales */}
          <div className="mt-6 lg:my-auto grid gap-4 lg:grid-cols-[265px_1fr_315px] items-stretch lg:min-h-[455px]">
            <aside aria-label="Programación de la colección" className="space-y-2">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-400 px-1">
                {currentCollectionMeta.label} · {collectionItems.length} piezas
              </p>
              {collectionItems.map((item) => {
                const piece = getReaderPiece(item.pieceId);
                if (!piece) return null;
                const active = item.pieceId === activeItem.pieceId;
                return (
                  <button
                    key={item.pieceId}
                    type="button"
                    onClick={() => setSelectedPieceId(item.pieceId)}
                    className={`w-full rounded-xl border p-2.5 text-left transition-all flex items-center gap-2.5 backdrop-blur-md ${
                      active
                        ? 'border-gold/70 bg-gold/12 shadow-[0_0_18px_rgba(212,175,55,0.16)]'
                        : 'border-white/10 bg-[#0d1016]/85 hover:border-cyan/40'
                    }`}
                  >
                    <img
                      src={item.thumb}
                      alt=""
                      className={`h-11 w-11 rounded-lg object-cover border border-white/15 shrink-0 ${
                        item.thumbClass || ''
                      }`}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1.5">
                        <span className="font-mono text-[9px] uppercase tracking-wider text-cyan truncate">
                          {item.shortTag}
                        </span>
                        <span className="rounded bg-black/50 px-1.5 py-0.5 font-mono text-[9px] text-zinc-400 border border-white/10 shrink-0">
                          {item.formatLabel.split('·')[0].trim()}
                        </span>
                      </div>
                      <p
                        className={`mt-0.5 font-heading text-sm leading-snug line-clamp-1 ${
                          active ? 'text-gold' : 'text-white'
                        }`}
                      >
                        {piece.title}
                      </p>
                    </div>
                  </button>
                );
              })}
            </aside>

            {/* Cabina de proyección de pieza activa */}
            {previewPiece && (
              <section
                aria-label="Pieza en proyección"
                className="rounded-2xl border border-cyan/30 bg-gradient-to-br from-[#121620]/90 via-[#0c0f15]/90 to-[#080a0e]/90 backdrop-blur-md p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="relative h-28 w-full overflow-hidden rounded-xl border border-white/10 bg-black">
                    <img
                      src={activeItem.thumb}
                      alt={previewPiece.title}
                      className={`h-full w-full object-cover opacity-75 ${
                        activeItem.thumbClass || ''
                      }`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0c0f15] via-[#0c0f15]/35 to-transparent" />
                    <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-cyan truncate">
                        {previewPiece.eyebrow}
                      </span>
                      <span className="rounded-full border border-gold/40 bg-black/80 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-gold shrink-0">
                        {activeItem.formatLabel}
                      </span>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-heading text-2xl sm:text-3xl text-gold leading-tight line-clamp-2 lg:min-h-[4.5rem]">
                      {previewPiece.title}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-zinc-300 leading-relaxed line-clamp-2 lg:min-h-[2.6rem]">
                      {previewPiece.subtitle || ''}
                    </p>
                  </div>

                  <ul className="space-y-1.5 rounded-xl border border-white/10 bg-black/35 p-3 text-xs text-zinc-300 lg:min-h-[5.5rem]">
                    {activeItem.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <Sparkles size={13} className="text-gold shrink-0 mt-0.5" />
                        <span className="line-clamp-2">{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto">
                  <button
                    type="button"
                    onClick={() => openInReader(previewPiece.id)}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-gold px-5 py-2.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-black hover:brightness-110 transition-all shadow-[0_0_24px_rgba(212,175,55,0.22)]"
                  >
                    <BookOpen size={15} />
                    Abrir pieza en el Reader
                    <ArrowRight size={14} />
                  </button>
                </div>
              </section>
            )}

            {/* Notas del autor */}
            <section className="rounded-2xl border border-cyan/25 bg-[#0d1016]/90 backdrop-blur-md p-5 flex flex-col justify-start">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-cyan block mb-2">
                Veredicto rápido
              </span>
              <AuthorNotes
                question="¿Cuál de estas dinámicas ves más a menudo en tu día a día?"
                options={DELIRIOS_POLL_OPTIONS}
                compact
              />
            </section>
          </div>
        </div>

        {/* Pie de página reducido horizontal en una sola línea */}
        <footer className="relative z-10 border-t border-white/10 bg-[#07090d]/85 backdrop-blur-md">
          <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 py-3 flex flex-col lg:flex-row lg:items-center justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400">
              <span className="text-gold font-bold whitespace-nowrap">Mil Vueltas · {SCREENING_ITEMS.length} piezas</span>
              <span aria-hidden="true" className="hidden sm:inline text-zinc-600">·</span>
              <span className="text-zinc-300 sm:whitespace-nowrap">
                Zoológico Humano · Autopsias de Ficción · IA sin humo
              </span>
            </div>

            <div className="flex flex-wrap lg:flex-nowrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.14em] shrink-0">
              <Link
                to="/autor"
                className="group inline-flex items-center gap-1.5 rounded-full border border-cyan/35 bg-cyan/10 px-3 py-1 text-cyan hover:border-cyan hover:bg-cyan/20 transition-colors whitespace-nowrap"
              >
                <span>Siguiente: El Autor</span>
                <ArrowRight size={11} className="transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link to="/novelas" className="text-zinc-400 hover:text-gold transition-colors whitespace-nowrap">
                Novelas
              </Link>
              <Link to="/universo" className="text-zinc-400 hover:text-gold transition-colors whitespace-nowrap">
                Universos
              </Link>
            </div>
          </div>
        </footer>
      </section>

      <ContentReaderModal
        piece={readerPiece}
        onClose={closeReader}
        onSelectPiece={(nextId) => openInReader(nextId)}
      />
    </div>
  );
}
