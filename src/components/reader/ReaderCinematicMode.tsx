import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Columns2,
  PanelLeft,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import type { CinematicReaderPayload, ReaderPiece } from '../../data/readerTypes';
import ReaderEndCard from './ReaderEndCard';
import DossierMotionStage from './DossierMotionStage';

type CinematicTab = 'situacion' | 'pensamientos' | 'guion';
type SplitLayout = '50-50' | '25-75';

const LAYOUT_STORAGE_KEY = 'ums_showreader_layout_v1';

function loadSavedLayout(): SplitLayout {
  try {
    const raw = window.localStorage.getItem(LAYOUT_STORAGE_KEY);
    return raw === '25-75' ? '25-75' : '50-50';
  } catch {
    return '50-50';
  }
}

interface ReaderCinematicModeProps {
  piece: ReaderPiece;
  payload: CinematicReaderPayload;
  sceneIndex: number;
  onSceneIndexChange: (next: number) => void;
  onClose: () => void;
  onSelectPiece?: (pieceId: string) => void;
}

export default function ReaderCinematicMode({
  piece,
  payload,
  sceneIndex,
  onSceneIndexChange,
  onClose,
  onSelectPiece,
}: ReaderCinematicModeProps) {
  const scenes = payload.scenes;
  const safeIndex = Math.max(0, Math.min(sceneIndex, scenes.length - 1));
  const scene = scenes[safeIndex];

  const [activeTab, setActiveTab] = useState<CinematicTab>('situacion');
  const [layout, setLayout] = useState<SplitLayout>(loadSavedLayout);
  const [mediaIndex, setMediaIndex] = useState(0);
  const [muted, setMuted] = useState(true);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const toggleLayout = (next: SplitLayout) => {
    setLayout(next);
    try {
      window.localStorage.setItem(LAYOUT_STORAGE_KEY, next);
    } catch {
      // Ignore storage error
    }
  };

  const availableTabs: Array<{ id: CinematicTab; num: string; label: string }> = [
    { id: 'situacion', num: '01', label: 'SITUACIÓN' },
    ...(scene.thoughts ? [{ id: 'pensamientos' as const, num: '02', label: 'PENSAMIENTOS DEL PERSONAJE' }] : []),
    ...(scene.scriptNotes ? [{ id: 'guion' as const, num: '03', label: 'NOTAS DE GUIÓN' }] : []),
  ];

  useEffect(() => {
    setMediaIndex(0);
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [safeIndex]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [activeTab]);

  // Atajos de teclado: 1 / 2 / 3 para pestañas, V para permutar 50/50 ⇄ 25/75
  useEffect(() => {
    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;

      if (e.key === '1') {
        setActiveTab('situacion');
      } else if (e.key === '2' && scene.thoughts) {
        setActiveTab('pensamientos');
      } else if (e.key === '3' && scene.scriptNotes) {
        setActiveTab('guion');
      } else if (e.key === 'v' || e.key === 'V') {
        setLayout((prev) => {
          const next = prev === '50-50' ? '25-75' : '50-50';
          try {
            window.localStorage.setItem(LAYOUT_STORAGE_KEY, next);
          } catch {
            // Ignore
          }
          return next;
        });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [scene.thoughts, scene.scriptNotes]);

  const currentMedia = scene.media[mediaIndex] ?? scene.media[0];
  const hasGallery = scene.media.length > 1;
  const isLastScene = safeIndex === scenes.length - 1;
  const isReadingLayout = layout === '25-75';
  const pad2 = (n: number) => String(n).padStart(2, '0');

  return (
    <div
      className={`relative h-full w-full grid grid-cols-1 bg-[#0b0b0d] text-[#e6e1d6] overflow-hidden transition-all duration-300 ${
        isReadingLayout ? 'lg:grid-cols-[340px_1fr]' : 'lg:grid-cols-2'
      }`}
    >
      {/* PANEL IZQUIERDO: MODO 50/50 (A SANGRE) vs. MODO 25/75 (MESA VISUAL + MINIATURAS + ESCENAS) */}
      {isReadingLayout ? (
        <aside className="relative flex flex-col justify-between gap-4 bg-[#09090c] p-5 border-b lg:border-b-0 lg:border-r border-white/10 overflow-y-auto">
          <div className="space-y-4">
            {/* Localización y estado */}
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-zinc-400 truncate">
                {scene.location}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.2em] text-gold shrink-0">
                <span className="h-1.5 w-1.5 rounded-full bg-gold shadow-[0_0_6px_rgba(212,175,55,0.85)]" />
                {currentMedia.kind === 'video' ? 'En bucle' : `Escena ${pad2(safeIndex + 1)}`}
              </span>
            </div>

            {/* Visor compacto en proporción 4:3 o Motion Graphics si es un expediente */}
            {scene.dossierMotion ? (
              <DossierMotionStage payload={scene.dossierMotion} compact />
            ) : (
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-white/15 bg-black shadow-2xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${scene.id}-${mediaIndex}-compact`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="absolute inset-0"
                >
                  {currentMedia.kind === 'video' ? (
                    <video
                      src={currentMedia.src}
                      poster={currentMedia.poster}
                      autoPlay
                      loop={currentMedia.loop ?? true}
                      muted={muted}
                      playsInline
                      className="h-full w-full object-cover brightness-95"
                    />
                  ) : (
                    <img
                      src={currentMedia.src}
                      alt={currentMedia.alt || scene.title}
                      className="h-full w-full object-cover brightness-90 contrast-105"
                    />
                  )}
                </motion.div>
              </AnimatePresence>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />

              {currentMedia.kind === 'video' && (
                <button
                  type="button"
                  onClick={() => setMuted((m) => !m)}
                  aria-label={muted ? 'Activar sonido del clip' : 'Silenciar clip'}
                  className="absolute top-2.5 right-2.5 inline-flex items-center justify-center h-7 w-7 rounded-full border border-white/20 bg-black/60 text-zinc-200 hover:border-gold hover:text-gold transition-colors"
                >
                  {muted ? <VolumeX size={13} /> : <Volume2 size={13} />}
                </button>
              )}

              {hasGallery && (
                <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1 rounded-full border border-white/15 bg-black/70 backdrop-blur-md px-1.5 py-0.5">
                  <button
                    type="button"
                    onClick={() => setMediaIndex((i) => (i - 1 + scene.media.length) % scene.media.length)}
                    aria-label="Plano anterior"
                    className="p-0.5 text-zinc-300 hover:text-gold"
                  >
                    <ChevronLeft size={12} />
                  </button>
                  <span className="font-mono text-[9px] text-zinc-300 px-0.5">
                    {pad2(mediaIndex + 1)}/{pad2(scene.media.length)}
                  </span>
                  <button
                    type="button"
                    onClick={() => setMediaIndex((i) => (i + 1) % scene.media.length)}
                    aria-label="Siguiente plano"
                    className="p-0.5 text-zinc-300 hover:text-gold"
                  >
                    <ChevronRight size={12} />
                  </button>
                </div>
              )}
            </div>
            )}

            <div>
              <h2 className="font-heading text-xl text-white leading-snug">
                {scene.title}
              </h2>
              {currentMedia.caption && (
                <p className="mt-1 font-mono text-[10px] leading-snug text-zinc-400">
                  {currentMedia.caption}
                </p>
              )}
            </div>

            {/* Carrusel de miniaturas clicables */}
            {hasGallery && (
              <div className="space-y-1.5">
                <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-zinc-500">
                  Planos de la escena ({scene.media.length})
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {scene.media.map((item, idx) => {
                    const activeThumb = idx === mediaIndex;
                    return (
                      <button
                        key={`${scene.id}-thumb-${idx}`}
                        type="button"
                        onClick={() => setMediaIndex(idx)}
                        aria-label={`Ver plano ${idx + 1}`}
                        className={`relative aspect-[4/3] overflow-hidden rounded-lg border transition-all ${
                          activeThumb
                            ? 'border-gold ring-1 ring-gold/60 opacity-100 scale-[1.02]'
                            : 'border-white/15 opacity-55 hover:opacity-90 hover:border-white/40'
                        }`}
                      >
                        <img
                          src={item.kind === 'video' ? item.poster || item.src : item.src}
                          alt=""
                          className="h-full w-full object-cover"
                        />
                        <span className="absolute bottom-1 right-1 rounded bg-black/75 px-1 font-mono text-[8px] text-zinc-200">
                          {pad2(idx + 1)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Mini-índice rápido de escenas en modo 25/75 */}
          <div className="hidden lg:block pt-4 border-t border-white/10 space-y-1.5">
            <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-zinc-500 mb-2">
              Índice de escenas
            </p>
            {scenes.map((sc, idx) => {
              const activeSc = idx === safeIndex;
              return (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => onSceneIndexChange(idx)}
                  className={`w-full flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-left transition-colors ${
                    activeSc
                      ? 'bg-gold/12 border border-gold/40 text-gold'
                      : 'border border-transparent text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.03]'
                  }`}
                >
                  <span className="font-mono text-[10px] font-bold shrink-0">
                    {pad2(idx + 1)}
                  </span>
                  <span className="font-heading text-xs truncate">{sc.title}</span>
                </button>
              );
            })}
          </div>
        </aside>
      ) : scene.dossierMotion ? (
        <DossierMotionStage payload={scene.dossierMotion} />
      ) : (
        <div className="relative h-[38vh] sm:h-[42vh] lg:h-full w-full overflow-hidden bg-black select-none border-b lg:border-b-0 lg:border-r border-white/10">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${scene.id}-${mediaIndex}`}
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1.0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="absolute inset-0"
            >
              {currentMedia.kind === 'video' ? (
                <video
                  src={currentMedia.src}
                  poster={currentMedia.poster}
                  autoPlay
                  loop={currentMedia.loop ?? true}
                  muted={muted}
                  playsInline
                  className="h-full w-full object-cover brightness-[0.86] contrast-[1.08]"
                />
              ) : (
                <motion.img
                  src={currentMedia.src}
                  alt={currentMedia.alt || scene.title}
                  initial={{ scale: 1.0 }}
                  animate={{ scale: 1.07 }}
                  transition={{ duration: 18, repeat: Infinity, repeatType: 'reverse', ease: 'linear' }}
                  className="h-full w-full object-cover brightness-[0.84] contrast-[1.08]"
                />
              )}
            </motion.div>
          </AnimatePresence>

          {/* Grano fílmico + viñetas cinematográficas */}
          <div className="pointer-events-none absolute inset-0 film-grain opacity-30" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/55" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/35 via-transparent to-black/45" />

          {/* Barra superior visual: Localización + Estado de bucle/sonido */}
          <div className="absolute top-4 left-5 right-5 flex items-center justify-between gap-3 z-10">
            <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-zinc-200/85 drop-shadow">
              {scene.location}
            </span>

            <div className="flex items-center gap-2.5">
              {currentMedia.kind === 'video' && (
                <button
                  type="button"
                  onClick={() => setMuted((m) => !m)}
                  aria-label={muted ? 'Activar sonido del clip' : 'Silenciar clip'}
                  className="inline-flex items-center justify-center h-7 w-7 rounded-full border border-white/20 bg-black/55 text-zinc-200 hover:border-gold hover:text-gold transition-colors"
                >
                  {muted ? <VolumeX size={13} /> : <Volume2 size={13} />}
                </button>
              )}
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-300/90 drop-shadow">
                <span className="h-1.5 w-1.5 rounded-full bg-gold shadow-[0_0_8px_rgba(212,175,55,0.85)]" />
                {currentMedia.kind === 'video' ? 'En bucle' : 'Atmósfera'}
              </span>
            </div>
          </div>

          {/* Pie visual: Escena + Título en serif + controles de galería */}
          <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 z-10">
            <div className="min-w-0">
              <p className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.26em] text-gold/90">
                <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                Escena {pad2(safeIndex + 1)} / {pad2(scenes.length)}
              </p>
              <h2 className="mt-1 font-heading text-2xl sm:text-3xl lg:text-[38px] text-white leading-[1.08] drop-shadow-[0_4px_20px_rgba(0,0,0,0.85)]">
                {scene.title}
              </h2>
              {currentMedia.caption && (
                <p className="mt-1.5 font-mono text-[10px] tracking-[0.14em] text-zinc-300/80 uppercase">
                  {currentMedia.caption}
                </p>
              )}
            </div>

            {hasGallery && (
              <div className="flex items-center gap-1.5 rounded-full border border-white/15 bg-black/65 backdrop-blur-md px-2 py-1 shrink-0">
                <button
                  type="button"
                  onClick={() => setMediaIndex((i) => (i - 1 + scene.media.length) % scene.media.length)}
                  aria-label="Plano anterior"
                  className="p-1 text-zinc-300 hover:text-gold transition-colors"
                >
                  <ChevronLeft size={13} />
                </button>
                <span className="font-mono text-[10px] tracking-[0.16em] text-zinc-300 px-1">
                  {pad2(mediaIndex + 1)}/{pad2(scene.media.length)}
                </span>
                <button
                  type="button"
                  onClick={() => setMediaIndex((i) => (i + 1) % scene.media.length)}
                  aria-label="Siguiente plano"
                  className="p-1 text-zinc-300 hover:text-gold transition-colors"
                >
                  <ChevronRight size={13} />
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* PANEL DERECHO (50% o 75%): LECTURA EDITORIAL + HOJA DE DIRECCIÓN */}
      <div className="relative flex flex-col h-[62vh] sm:h-[58vh] lg:h-full min-h-0 bg-[#0d0d10]">
        {/* Cabecera editorial + Switch 50/50 ⇄ 25/75 */}
        <header className="shrink-0 px-6 sm:px-10 pt-5 sm:pt-7 pb-4 border-b border-white/10">
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-zinc-400">
              {payload.authorLine}
            </span>
            <div className="flex items-center gap-2.5">
              {/* Switch de distribución 50/50 (Cine) ⇄ 25/75 (Lectura) en escritorio */}
              <div
                role="group"
                aria-label="Distribución del visor"
                className="hidden lg:inline-flex items-center rounded-full border border-white/15 bg-black/50 p-0.5 font-mono text-[9px] uppercase tracking-[0.16em]"
              >
                <button
                  type="button"
                  onClick={() => toggleLayout('50-50')}
                  aria-pressed={!isReadingLayout}
                  title="Vista 50/50 Cinematográfica (tecla V)"
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 transition-colors ${
                    !isReadingLayout
                      ? 'bg-gold text-black font-bold'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <Columns2 size={11} />
                  <span>50/50</span>
                </button>
                <button
                  type="button"
                  onClick={() => toggleLayout('25-75')}
                  aria-pressed={isReadingLayout}
                  title="Vista 25/75 Lectura + Miniaturas (tecla V)"
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 transition-colors ${
                    isReadingLayout
                      ? 'bg-cyan text-black font-bold'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <PanelLeft size={11} />
                  <span>25/75</span>
                </button>
              </div>

              <span className="hidden xl:inline font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-500">
                {payload.editorialTag}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar visor cinematográfico"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-zinc-300 hover:border-gold hover:text-gold transition-colors"
              >
                <X size={15} />
              </button>
            </div>
          </div>

          <h1 className="mt-2 font-heading text-2xl sm:text-[28px] text-white leading-tight">
            {piece.title}
          </h1>
          <p className="mt-0.5 font-heading italic text-sm text-zinc-400">
            {scene.chapterLabel}
          </p>

          <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-500">
            ← → Escenas &nbsp;&nbsp;·&nbsp;&nbsp; 1 2 3 Pestañas &nbsp;&nbsp;·&nbsp;&nbsp; V Vista
          </p>
        </header>

        {/* Barra de pestañas 01 / 02 / 03 */}
        <div
          role="tablist"
          aria-label="Capas de la escena"
          className="shrink-0 px-6 sm:px-10 border-b border-white/10 flex items-center gap-6 overflow-x-auto"
        >
          {availableTabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`relative py-3 font-mono text-[10px] uppercase tracking-[0.2em] whitespace-nowrap transition-colors ${
                  active ? 'text-white font-semibold' : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                <span className={active ? 'text-gold mr-1.5' : 'text-zinc-600 mr-1.5'}>
                  {tab.num}
                </span>
                {tab.label}
                {active && (
                  <span className="absolute inset-x-0 bottom-0 h-[1.5px] bg-gold shadow-[0_0_10px_rgba(212,175,55,0.65)]" />
                )}
              </button>
            );
          })}
        </div>

        {/* Cuerpo de lectura / dirección (más ancho en modo 25/75) */}
        <div
          ref={scrollRef}
          className="flex-1 overflow-y-auto px-6 sm:px-10 py-6 sm:py-8"
        >
          <div className={isReadingLayout ? 'max-w-2xl mx-auto' : 'max-w-xl'}>
            <AnimatePresence mode="wait">
              {activeTab === 'situacion' && (
                <motion.div
                  key={`${scene.id}-situacion`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.22 }}
                  className="space-y-5"
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-zinc-500 flex items-center gap-2">
                    <span className="h-1 w-1 rounded-full bg-gold" />
                    Estado de la escena
                  </p>

                  <div
                    className={`space-y-4 font-heading text-[#dfd9cc] ${
                      isReadingLayout
                        ? 'text-[17px] sm:text-[18.5px] leading-[1.88]'
                        : 'text-[16px] sm:text-[17px] leading-[1.82]'
                    }`}
                  >
                    {scene.situation.map((paragraph, idx) =>
                      paragraph.trim() === '***' ? (
                        <div
                          key={idx}
                          aria-hidden="true"
                          className="py-3 flex items-center justify-center gap-3 text-gold/70 font-mono text-xs tracking-[0.4em]"
                        >
                          <span className="h-px w-10 bg-white/15" />
                          <span>· · ·</span>
                          <span className="h-px w-10 bg-white/15" />
                        </div>
                      ) : (
                        <p
                          key={idx}
                          className={
                            idx === 0
                              ? 'first-letter:float-left first-letter:font-heading first-letter:text-[52px] first-letter:leading-[0.82] first-letter:pr-3 first-letter:pt-1 first-letter:text-gold'
                              : undefined
                          }
                        >
                          {paragraph}
                        </p>
                      ),
                    )}
                  </div>
                </motion.div>
              )}

              {activeTab === 'pensamientos' && scene.thoughts && (
                <motion.div
                  key={`${scene.id}-pensamientos`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.22 }}
                  className="space-y-5"
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-zinc-500 flex items-center gap-2">
                    <span className="h-1 w-1 rounded-full bg-cyan" />
                    {scene.thoughts.heading}
                  </p>

                  {scene.thoughts.lead && (
                    <blockquote className="border-l-2 border-gold/70 pl-4 py-1 font-heading italic text-lg sm:text-xl text-gold/95 leading-relaxed">
                      «{scene.thoughts.lead}»
                    </blockquote>
                  )}

                  <div className="space-y-4 font-heading text-[16px] leading-[1.82] text-zinc-300">
                    {scene.thoughts.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                </motion.div>
              )}

              {activeTab === 'guion' && scene.scriptNotes && (
                <motion.div
                  key={`${scene.id}-guion`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.22 }}
                  className="space-y-5 font-mono text-[12.5px] leading-[1.78] text-zinc-300"
                >
                  <p className="text-[10px] uppercase tracking-[0.26em] text-zinc-500 flex items-center gap-2">
                    <span className="h-1 w-1 rounded-full bg-gold" />
                    Hoja de dirección
                  </p>

                  <div className="pb-3 border-b border-white/10">
                    <p className="text-xs sm:text-[13px] font-bold uppercase tracking-[0.14em] text-white">
                      {scene.scriptNotes.slugline}
                    </p>
                  </div>

                  <p className="text-zinc-300">{scene.scriptNotes.action}</p>

                  <div className="space-y-4 pt-1">
                    {scene.scriptNotes.sections.map((sec) => (
                      <div key={sec.label} className="space-y-1.5">
                        <p className="text-[10px] uppercase tracking-[0.26em] text-gold/90 flex items-center gap-2">
                          <span className="h-1 w-1 rounded-full bg-gold" />
                          {sec.label}
                        </p>
                        {Array.isArray(sec.body) ? (
                          <ul className="space-y-1 text-zinc-300">
                            {sec.body.map((line, i) => (
                              <li key={i} className="flex gap-2">
                                <span className="text-zinc-500 shrink-0">—</span>
                                <span>{line}</span>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p className="text-zinc-300">{sec.body}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Tarjeta de cierre interactiva en la última escena */}
            {isLastScene && piece.endCard && (
              <div className="mt-10 pt-6 border-t border-white/10">
                <ReaderEndCard
                  endCard={piece.endCard}
                  onSelectPiece={onSelectPiece}
                  onClose={onClose}
                />
              </div>
            )}
          </div>
        </div>

        {/* Barra inferior fija: ← ANTERIOR · 01 / 03 · SIGUIENTE → */}
        <footer className="shrink-0 px-6 sm:px-10 py-3.5 border-t border-white/10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em]">
          <button
            type="button"
            disabled={safeIndex <= 0}
            onClick={() => onSceneIndexChange(Math.max(0, safeIndex - 1))}
            className="text-zinc-400 hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-colors"
          >
            ← Anterior
          </button>

          <span className="text-zinc-500">
            <span className="text-gold font-bold">{pad2(safeIndex + 1)}</span> / {pad2(scenes.length)}
          </span>

          <button
            type="button"
            disabled={safeIndex >= scenes.length - 1}
            onClick={() => onSceneIndexChange(Math.min(scenes.length - 1, safeIndex + 1))}
            className="text-zinc-400 hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-colors"
          >
            Siguiente →
          </button>
        </footer>
      </div>
    </div>
  );
}
