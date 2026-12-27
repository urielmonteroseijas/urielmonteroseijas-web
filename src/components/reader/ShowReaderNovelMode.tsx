import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlignJustify,
  ChevronLeft,
  ChevronRight,
  Columns2,
  Moon,
  Settings,
  Sun,
  X,
} from 'lucide-react';
import type {
  CinematicReaderPayload,
  CinematicScene,
  ReaderPiece,
} from '../../data/readerTypes';
import DossierMotionStage from './DossierMotionStage';
import ReaderEndCard from './ReaderEndCard';
import ReaderShareButton from './ReaderShareButton';

type ScreenView = 'index' | 'scene-card' | 'reader';
type ThemeMode = 'light' | 'sepia' | 'dark';
type FontFamily = 'serif' | 'sans' | 'mono';
type LineHeightLevel = 'tight' | 'normal' | 'relaxed';
type WidthLevel = 'narrow' | 'medium' | 'wide';
type SceneDrawerTab = 'overview' | 'an' | 'vi' | 'in';

interface ShowReaderSettings {
  theme: ThemeMode;
  font: FontFamily;
  fontSize: number;
  lineHeight: LineHeightLevel;
  width: WidthLevel;
}

const SETTINGS_KEY = 'ums_showreader_boke_prefs_v1';

const DEFAULT_SETTINGS: ShowReaderSettings = {
  theme: 'light',
  font: 'serif',
  fontSize: 17,
  lineHeight: 'normal',
  width: 'medium',
};

function loadSettings(): ShowReaderSettings {
  try {
    const raw = window.localStorage.getItem(SETTINGS_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<ShowReaderSettings>;
    return {
      theme: parsed.theme === 'sepia' || parsed.theme === 'dark' ? parsed.theme : 'light',
      font: parsed.font === 'sans' || parsed.font === 'mono' ? parsed.font : 'serif',
      fontSize:
        typeof parsed.fontSize === 'number' && parsed.fontSize >= 14 && parsed.fontSize <= 24
          ? parsed.fontSize
          : 17,
      lineHeight:
        parsed.lineHeight === 'tight' || parsed.lineHeight === 'relaxed'
          ? parsed.lineHeight
          : 'normal',
      width: parsed.width === 'narrow' || parsed.width === 'wide' ? parsed.width : 'medium',
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

interface ThemePalette {
  shellBg: string;
  surfaceBg: string;
  sidebarBg: string;
  text: string;
  muted: string;
  border: string;
  accent: string;
  pillActive: string;
  primaryBtn: string;
  secondaryBtn: string;
  popoverBg: string;
}

const PALETTES: Record<ThemeMode, ThemePalette> = {
  light: {
    shellBg: 'bg-[#f6f1e7]',
    surfaceBg: 'bg-[#fcfaf5]',
    sidebarBg: 'bg-[#f1eadc]',
    text: 'text-[#1c1917]',
    muted: 'text-[#78716c]',
    border: 'border-[#e2d8c5]',
    accent: 'text-[#8c6428]',
    pillActive: 'bg-[#e9dec9] text-[#1c1917] font-semibold border-l-2 border-[#8c6428]',
    primaryBtn: 'bg-[#1a1816] text-[#f8f4ec] hover:bg-[#322d28]',
    secondaryBtn: 'border border-[#d8ccb6] bg-[#fcfaf5] text-[#292524] hover:border-[#8c6428]',
    popoverBg: 'bg-[#faf6ee] border-[#dfd4be] text-[#1c1917]',
  },
  sepia: {
    shellBg: 'bg-[#efe4ce]',
    surfaceBg: 'bg-[#f5ecd9]',
    sidebarBg: 'bg-[#e8dabf]',
    text: 'text-[#2c2216]',
    muted: 'text-[#7a6852]',
    border: 'border-[#d7c5a5]',
    accent: 'text-[#85541a]',
    pillActive: 'bg-[#dfcea9] text-[#2c2216] font-semibold border-l-2 border-[#85541a]',
    primaryBtn: 'bg-[#2c2216] text-[#f5ecd9] hover:bg-[#463623]',
    secondaryBtn: 'border border-[#cbb58d] bg-[#f5ecd9] text-[#2c2216] hover:border-[#85541a]',
    popoverBg: 'bg-[#f4e9d3] border-[#d2be9a] text-[#2c2216]',
  },
  dark: {
    shellBg: 'bg-[#0b0c0f]',
    surfaceBg: 'bg-[#12141a]',
    sidebarBg: 'bg-[#0e1015]',
    text: 'text-[#e6e1d6]',
    muted: 'text-[#8b949e]',
    border: 'border-white/10',
    accent: 'text-[#d4af37]',
    pillActive: 'bg-[#d4af37]/15 text-[#d4af37] font-semibold border-l-2 border-[#d4af37]',
    primaryBtn: 'bg-[#d4af37] text-black font-bold hover:brightness-110',
    secondaryBtn: 'border border-white/15 bg-white/[0.03] text-zinc-200 hover:border-[#00e5ff] hover:text-[#00e5ff]',
    popoverBg: 'bg-[#12151d] border-white/15 text-[#e6e1d6]',
  },
};

interface ShowReaderNovelModeProps {
  piece: ReaderPiece;
  payload: CinematicReaderPayload;
  sceneIndex: number;
  onSceneIndexChange: (next: number) => void;
  onClose: () => void;
  onSelectPiece?: (pieceId: string) => void;
}

function PreviewBubble({
  scene,
  index,
  align,
}: {
  scene: CinematicScene;
  index: number;
  align: 'left' | 'right';
}) {
  const thumb = scene.media[0]?.poster || scene.media[0]?.src || '/images/boke-noir-hero.webp';
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 absolute bottom-full mb-3.5 z-50 w-52 ${
        align === 'left' ? 'left-0' : 'right-0'
      }`}
    >
      <div
        className={`preview-bubble-bottom ${
          align === 'left' ? 'preview-bubble-bottom-left' : 'preview-bubble-bottom-right'
        } p-2 text-left`}
      >
        <div className="flex items-center justify-between gap-2 mb-1.5 px-0.5">
          <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-gold font-bold truncate">
            {String(index + 1).padStart(2, '0')} · {scene.dossierMotion ? 'EXPEDIENTE' : 'ESCENA'}
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-cyan shadow-[0_0_6px_#00e5ff] shrink-0" />
        </div>
        <div className="relative h-16 w-full overflow-hidden rounded-md border border-white/10 bg-black">
          <img src={thumb} alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
        </div>
        <p className="mt-1.5 font-heading text-xs text-white leading-tight line-clamp-1">
          {scene.title}
        </p>
        <p className="mt-0.5 font-mono text-[9px] text-cyan/85 uppercase tracking-wider line-clamp-1">
          {scene.location}
        </p>
      </div>
    </div>
  );
}

export default function ShowReaderNovelMode({
  piece,
  payload,
  sceneIndex,
  onSceneIndexChange,
  onClose,
  onSelectPiece,
}: ShowReaderNovelModeProps) {
  const scenes = payload.scenes;
  const safeIndex = Math.max(0, Math.min(sceneIndex, scenes.length - 1));
  const scene = scenes[safeIndex];
  const prevScene = safeIndex > 0 ? scenes[safeIndex - 1] : null;
  const nextScene = safeIndex < scenes.length - 1 ? scenes[safeIndex + 1] : null;

  const [screen, setScreen] = useState<ScreenView>('index');
  const [settings, setSettings] = useState<ShowReaderSettings>(loadSettings);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [drawerTab, setDrawerTab] = useState<SceneDrawerTab>('overview');
  const [mediaIndex, setMediaIndex] = useState(0);
  const readerScrollRef = useRef<HTMLDivElement | null>(null);

  const pal = PALETTES[settings.theme];
  const coverSrc = scenes[0]?.media[0]?.src || '/images/pequena-fenicia.webp';

  const updateSettings = (patch: Partial<ShowReaderSettings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...patch };
      try {
        window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  useEffect(() => {
    setMediaIndex(0);
    setDrawerTab('overview');
    if (readerScrollRef.current) {
      readerScrollRef.current.scrollTop = 0;
    }
  }, [safeIndex, screen]);

  // Agrupación limpia por bloques para el Índice de Novela
  const blocks = useMemo(
    () =>
      scenes.map((sc, idx) => ({
        sceneIndex: idx,
        scene: sc,
        eyebrow: sc.dossierMotion
          ? 'EXPEDIENTE · MOTION GRAPHICS'
          : idx === 0
            ? 'PRÓLOGO · APERTURA'
            : `BLOQUE ${String(idx).padStart(2, '0')}`,
        badge: sc.dossierMotion
          ? 'OLIVETTI MOTION · ARCHIVO DESCLASIFICADO'
          : `${sc.media.length} ${sc.media.length === 1 ? 'PLANO' : 'PLANOS'} · LECTURA + GUIÓN`,
        thumb: sc.media[0]?.poster || sc.media[0]?.src || coverSrc,
      })),
    [scenes, coverSrc],
  );

  const fontClass =
    settings.font === 'sans'
      ? 'font-body'
      : settings.font === 'mono'
        ? 'font-mono'
        : 'font-heading';

  const lineHeightValue =
    settings.lineHeight === 'tight' ? 1.55 : settings.lineHeight === 'relaxed' ? 2.0 : 1.78;

  const widthClass =
    settings.width === 'narrow'
      ? 'max-w-lg'
      : settings.width === 'wide'
        ? 'max-w-3xl'
        : 'max-w-2xl';

  const progressPct = Math.round(((safeIndex + 1) / scenes.length) * 100);
  const isLastScene = safeIndex === scenes.length - 1;
  const currentMedia = scene.media[mediaIndex] ?? scene.media[0];
  const pad2 = (n: number) => String(n).padStart(2, '0');

  return (
    <div className={`relative h-full w-full flex flex-col overflow-hidden transition-colors duration-200 ${pal.shellBg} ${pal.text}`}>
      {/* =========================================================
          VISTA 1: ÍNDICE DE NOVELA (Estilo bokenoir.com Captura 1)
          ========================================================= */}
      {screen === 'index' && (
        <>
          <header className={`shrink-0 h-14 px-5 sm:px-8 border-b ${pal.border} flex items-center justify-between gap-4`}>
            <span className={`hidden sm:inline font-mono text-[11px] uppercase tracking-[0.22em] ${pal.muted}`}>
              SHOWREADER
            </span>
            <h1 className={`min-w-0 font-body text-sm sm:text-base font-semibold tracking-tight truncate ${pal.text}`}>
              {piece.title}<span className="hidden sm:inline"> — <span className="uppercase tracking-wider text-xs">ÍNDICE DE NOVELA</span></span>
            </h1>
            <div className="flex items-center gap-2">
              <ReaderShareButton
                pieceId={piece.id}
                pieceTitle={piece.title}
                className={`inline-flex h-8 items-center gap-1.5 rounded-lg border ${pal.border} ${pal.surfaceBg} px-2.5 text-xs font-medium hover:opacity-80 transition-opacity`}
                copiedClassName={`inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#b08a47] ${pal.surfaceBg} px-2.5 text-xs font-semibold ${pal.accent}`}
              />
              <button
                type="button"
                onClick={() => updateSettings({ theme: settings.theme === 'dark' ? 'light' : 'dark' })}
                aria-label="Cambiar tema claro u oscuro"
                className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border ${pal.border} ${pal.surfaceBg} hover:opacity-80 transition-opacity`}
              >
                {settings.theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
              </button>
              <button
                type="button"
                onClick={onClose}
                className={`rounded-lg border ${pal.border} ${pal.surfaceBg} px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] hover:opacity-80 transition-opacity`}
              >
                CERRAR
              </button>
            </div>
          </header>

          <main className="flex-1 overflow-y-auto px-5 sm:px-10 py-8">
            <div className="mx-auto max-w-6xl grid gap-8 lg:grid-cols-[260px_1fr] items-start">
              {/* Columna izquierda: Portada fija */}
              <aside className="space-y-4 lg:sticky lg:top-2">
                <div className="aspect-[2/3] w-48 sm:w-56 lg:w-full overflow-hidden rounded-xl border border-black/15 shadow-2xl bg-black">
                  <img
                    src={coverSrc}
                    alt={`Portada de ${piece.title}`}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <p className={`font-mono text-[10px] uppercase tracking-[0.22em] ${pal.accent} font-semibold`}>
                    READER INMERSIVO
                  </p>
                  <h2 className={`mt-1 font-body text-xl font-bold leading-snug ${pal.text}`}>
                    {piece.title}
                  </h2>
                  <p className={`mt-1.5 text-xs leading-relaxed ${pal.muted}`}>
                    Elige bloque para entrar directo a lectura limpia o abre la ficha cinematográfica con galería, notas de guion y Motion Graphics.
                  </p>
                </div>
              </aside>

              {/* Columna derecha: Lista de bloques */}
              <div className="space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-1">
                  <h3 className={`font-body text-lg sm:text-xl font-bold ${pal.text}`}>
                    {blocks.length} bloques de lectura · {scenes.length} escenas
                  </h3>
                  <span className={`font-mono text-[10px] uppercase tracking-[0.2em] ${pal.muted}`}>
                    {payload.authorLine}
                  </span>
                </div>

                <div className="space-y-3.5">
                  {blocks.map((block) => (
                    <article
                      key={block.scene.id}
                      className={`rounded-xl border ${pal.border} ${pal.surfaceBg} p-4 sm:p-5 shadow-sm flex flex-col sm:flex-row sm:items-center gap-4 transition-all hover:shadow-md`}
                    >
                      <div className="h-20 w-20 rounded-lg overflow-hidden border border-black/10 bg-black shrink-0">
                        <img
                          src={block.thumb}
                          alt={block.scene.title}
                          className="h-full w-full object-cover"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <span className={`font-mono text-[9px] uppercase tracking-[0.22em] ${pal.muted}`}>
                          {block.eyebrow}
                        </span>
                        <h4 className="mt-0.5 font-body text-base sm:text-lg font-bold leading-snug">
                          {block.scene.title}
                        </h4>
                        <p className={`mt-1 text-xs sm:text-sm leading-relaxed line-clamp-2 ${pal.muted}`}>
                          {block.scene.thoughts?.lead || block.scene.situation[0]}
                        </p>
                        <p className={`mt-2 font-mono text-[9px] uppercase tracking-[0.18em] ${pal.accent} font-semibold`}>
                          {block.badge}
                        </p>
                      </div>

                      <div className="flex sm:flex-col gap-2 shrink-0 sm:w-28">
                        <button
                          type="button"
                          onClick={() => {
                            onSceneIndexChange(block.sceneIndex);
                            setScreen('reader');
                          }}
                          className={`flex-1 rounded-lg px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors ${pal.primaryBtn}`}
                        >
                          LEER
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            onSceneIndexChange(block.sceneIndex);
                            setScreen('scene-card');
                          }}
                          className={`flex-1 rounded-lg px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors ${pal.secondaryBtn}`}
                        >
                          ESCENAS
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </main>
        </>
      )}

      {/* =========================================================
          VISTA 2: FICHA DE ESCENA 50/50 (Estilo bokenoir.com Captura 4 + AN/VI/IN + Motion Graphics)
          ========================================================= */}
      {screen === 'scene-card' && (
        <>
          <header className={`shrink-0 h-14 px-5 sm:px-8 border-b ${pal.border} flex items-center justify-between gap-4`}>
            <span className={`font-mono text-[11px] uppercase tracking-[0.22em] ${pal.muted}`}>
              SHOWREADER
            </span>
            <h1 className={`font-body text-sm sm:text-base font-semibold truncate ${pal.text}`}>
              {piece.title} — <span className="uppercase tracking-wider text-xs">{scene.chapterLabel}</span>
            </h1>
            <div className="flex items-center gap-2.5">
              <ReaderShareButton
                pieceId={piece.id}
                pieceTitle={piece.title}
                showLabelOnDesktop={false}
                className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border ${pal.border} ${pal.surfaceBg} hover:opacity-80 transition-opacity`}
                copiedClassName={`inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#b08a47] ${pal.surfaceBg} ${pal.accent}`}
              />
              <button
                type="button"
                onClick={() => setScreen('index')}
                className={`font-mono text-[10px] uppercase tracking-[0.2em] ${pal.muted} hover:opacity-75`}
              >
                ÍNDICE NOVELA
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar lector"
                className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border ${pal.border} ${pal.surfaceBg}`}
              >
                <X size={14} />
              </button>
            </div>
          </header>

          <main className="flex-1 overflow-y-auto px-4 sm:px-8 py-6 flex items-center justify-center">
            <div className={`w-full max-w-5xl rounded-2xl border ${pal.border} ${pal.surfaceBg} shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-2 min-h-[470px]`}>
              {/* Mitad izquierda: Motion Graphics Olivetti OR Imagen/Vídeo */}
              <div className="relative bg-black min-h-[280px] lg:min-h-[470px] overflow-hidden">
                {scene.dossierMotion ? (
                  <DossierMotionStage payload={scene.dossierMotion} />
                ) : (
                  <>
                    {currentMedia.kind === 'video' ? (
                      <video
                        src={currentMedia.src}
                        poster={currentMedia.poster}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <motion.img
                        key={`${scene.id}-${mediaIndex}`}
                        src={currentMedia.src}
                        alt={currentMedia.alt || scene.title}
                        initial={{ opacity: 0.2, scale: 1.04 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.45 }}
                        className="h-full w-full object-cover"
                      />
                    )}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25" />
                    <span className="absolute top-3.5 left-3.5 rounded-full bg-black/70 border border-white/15 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.2em] text-white">
                      {scene.location}
                    </span>
                    {scene.media.length > 1 && (
                      <div className="absolute bottom-3.5 right-3.5 flex items-center gap-1 rounded-full bg-black/75 border border-white/15 px-2 py-1 text-white font-mono text-[10px]">
                        <button
                          type="button"
                          onClick={() => setMediaIndex((i) => (i - 1 + scene.media.length) % scene.media.length)}
                          className="p-0.5 hover:text-gold"
                          aria-label="Plano anterior"
                        >
                          <ChevronLeft size={13} />
                        </button>
                        <span className="px-1">{pad2(mediaIndex + 1)}/{pad2(scene.media.length)}</span>
                        <button
                          type="button"
                          onClick={() => setMediaIndex((i) => (i + 1) % scene.media.length)}
                          className="p-0.5 hover:text-gold"
                          aria-label="Siguiente plano"
                        >
                          <ChevronRight size={13} />
                        </button>
                      </div>
                    )}
                  </>
                )}
              </div>

              {/* Mitad derecha: Ficha editorial + Botones circulares funcionales AN / VI / IN */}
              <div className="p-6 sm:p-9 flex flex-col justify-between gap-5">
                <div className="space-y-4">
                  <div>
                    <p className={`font-mono text-[10px] uppercase tracking-[0.22em] ${pal.muted}`}>
                      {scene.dossierMotion ? 'ARCHIVO CLASIFICADO · OLIVETTI' : 'ESCENA · BOKE NOIR'}
                    </p>
                    <h2 className={`mt-1 font-body text-2xl sm:text-3xl font-bold leading-tight ${pal.text}`}>
                      {scene.title}
                    </h2>
                    <p className={`mt-1 font-mono text-[10px] uppercase tracking-[0.2em] ${pal.accent} font-semibold`}>
                      {scene.location}
                    </p>
                  </div>

                  {/* Contenido dinámico según botón circular activo (Overview / AN / VI / IN) */}
                  <AnimatePresence mode="wait">
                    {drawerTab === 'overview' && (
                      <motion.div
                        key="overview"
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.18 }}
                        className="space-y-4"
                      >
                        <p className={`text-sm leading-relaxed ${pal.muted}`}>
                          {scene.thoughts?.paragraphs[0] || scene.situation[0]}
                        </p>
                        {scene.thoughts?.lead && (
                          <blockquote className={`border-l-2 border-[#b08a47] pl-4 py-1 font-heading italic text-base leading-relaxed`}>
                            «{scene.thoughts.lead}»
                          </blockquote>
                        )}
                      </motion.div>
                    )}

                    {drawerTab === 'an' && scene.thoughts && (
                      <motion.div
                        key="an"
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.18 }}
                        className="space-y-2.5 text-xs sm:text-sm leading-relaxed"
                      >
                        <p className={`font-mono text-[10px] uppercase tracking-[0.2em] ${pal.accent} font-bold`}>
                          AN · {scene.thoughts.heading}
                        </p>
                        {scene.thoughts.paragraphs.map((p, i) => (
                          <p key={i} className={pal.muted}>{p}</p>
                        ))}
                      </motion.div>
                    )}

                    {drawerTab === 'vi' && (
                      <motion.div
                        key="vi"
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.18 }}
                        className="space-y-2.5"
                      >
                        <p className={`font-mono text-[10px] uppercase tracking-[0.2em] ${pal.accent} font-bold`}>
                          VI · Planos visuales ({scene.media.length})
                        </p>
                        <div className="grid grid-cols-3 gap-2">
                          {scene.media.map((m, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => setMediaIndex(idx)}
                              className={`relative aspect-[4/3] overflow-hidden rounded-lg border-2 transition-all ${
                                idx === mediaIndex ? 'border-[#b08a47] scale-[1.02]' : 'border-transparent opacity-65 hover:opacity-100'
                              }`}
                            >
                              <img src={m.poster || m.src} alt="" className="h-full w-full object-cover" />
                            </button>
                          ))}
                        </div>
                        {currentMedia.caption && (
                          <p className={`font-mono text-[10px] ${pal.muted}`}>{currentMedia.caption}</p>
                        )}
                      </motion.div>
                    )}

                    {drawerTab === 'in' && scene.scriptNotes && (
                      <motion.div
                        key="in"
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.18 }}
                        className="space-y-2 font-mono text-[11px] leading-relaxed max-h-52 overflow-y-auto pr-1"
                      >
                        <p className={`text-[10px] uppercase tracking-[0.2em] ${pal.accent} font-bold`}>
                          IN · Hoja de Dirección / Guion
                        </p>
                        <p className="font-bold">{scene.scriptNotes.slugline}</p>
                        <p className={pal.muted}>{scene.scriptNotes.action}</p>
                        {scene.scriptNotes.sections.slice(0, 2).map((s) => (
                          <p key={s.label} className={pal.muted}>
                            <strong className={pal.text}>{s.label}:</strong>{' '}
                            {Array.isArray(s.body) ? s.body[0] : s.body}
                          </p>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Botón LEER ESCENA + botones circulares AN / VI / IN */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setScreen('reader')}
                    className={`rounded-lg px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.2em] transition-colors ${pal.primaryBtn}`}
                  >
                    LEER ESCENA
                  </button>

                  <div className="flex items-center gap-2">
                    {[
                      { id: 'an' as const, label: 'AN', title: 'Anotaciones y pensamientos' },
                      { id: 'vi' as const, label: 'VI', title: 'Galería visual de planos' },
                      { id: 'in' as const, label: 'IN', title: 'Hoja de guion / dirección' },
                    ].map((btn) => {
                      const active = drawerTab === btn.id;
                      return (
                        <button
                          key={btn.id}
                          type="button"
                          title={btn.title}
                          onClick={() => setDrawerTab(active ? 'overview' : btn.id)}
                          className={`inline-flex h-9 w-9 items-center justify-center rounded-full border font-mono text-[10px] uppercase transition-all ${
                            active
                              ? 'border-[#b08a47] bg-[#b08a47] text-white font-bold'
                              : `${pal.border} ${pal.muted} hover:border-[#b08a47]`
                          }`}
                        >
                          {btn.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </main>

          {/* Pie de Ficha de Escena con viñetas de cómic + miniatura al pasar el ratón */}
          <footer className={`shrink-0 h-16 px-6 sm:px-10 border-t ${pal.border} flex items-center justify-between`}>
            <div className="relative group">
              {prevScene && <PreviewBubble scene={prevScene} index={safeIndex - 1} align="left" />}
              <button
                type="button"
                disabled={!prevScene}
                onClick={() => onSceneIndexChange(safeIndex - 1)}
                aria-label="Escena anterior"
                className={`inline-flex h-10 w-10 items-center justify-center rounded-full border ${pal.border} ${pal.surfaceBg} disabled:opacity-30 disabled:pointer-events-none hover:border-[#b08a47] transition-colors`}
              >
                <ChevronLeft size={16} />
              </button>
            </div>

            <div className="text-center font-mono">
              <p className={`text-xs font-bold tracking-[0.2em] ${pal.accent}`}>
                {safeIndex + 1} / {scenes.length}
              </p>
              <p className={`text-[10px] uppercase tracking-[0.2em] ${pal.muted}`}>
                {scene.title}
              </p>
            </div>

            <div className="relative group">
              {nextScene && <PreviewBubble scene={nextScene} index={safeIndex + 1} align="right" />}
              <button
                type="button"
                disabled={!nextScene}
                onClick={() => onSceneIndexChange(safeIndex + 1)}
                aria-label="Escena siguiente"
                className={`inline-flex h-10 w-10 items-center justify-center rounded-full border ${pal.border} ${pal.surfaceBg} disabled:opacity-30 disabled:pointer-events-none hover:border-[#b08a47] transition-colors`}
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </footer>
        </>
      )}

      {/* =========================================================
          VISTA 3: LECTOR MINIMALISTA (Estilo bokenoir.com Capturas 2 y 3 + Viñetas Cómic)
          ========================================================= */}
      {screen === 'reader' && (
        <>
          <header className={`relative z-30 shrink-0 h-14 px-5 sm:px-8 border-b ${pal.border} flex items-center justify-between gap-4`}>
            <button
              type="button"
              onClick={() => setScreen('index')}
              className={`font-mono text-[10px] uppercase tracking-[0.22em] ${pal.muted} hover:opacity-75`}
            >
              <span className="sm:hidden">ÍNDICE</span>
              <span className="hidden sm:inline">VOLVER AL ÍNDICE</span>
            </button>

            <h1 className={`min-w-0 font-body text-sm sm:text-base font-bold truncate ${pal.text}`}>
              {piece.title}
            </h1>

            <div className="flex items-center gap-2 relative">
              <button
                type="button"
                onClick={() => setScreen('scene-card')}
                title="Ver ficha cinematográfica de la escena"
                className={`hidden sm:inline-flex items-center gap-1.5 rounded-lg border ${pal.border} ${pal.surfaceBg} px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider hover:opacity-80`}
              >
                <Columns2 size={13} />
                <span>Escena</span>
              </button>

              <ReaderShareButton
                pieceId={piece.id}
                pieceTitle={piece.title}
                showLabelOnDesktop={false}
                className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border ${pal.border} ${pal.surfaceBg} hover:opacity-80 transition-opacity`}
                copiedClassName={`inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#b08a47] ${pal.surfaceBg} ${pal.accent}`}
              />

              <button
                type="button"
                onClick={() => updateSettings({ theme: settings.theme === 'dark' ? 'light' : 'dark' })}
                aria-label="Alternar modo claro u oscuro"
                className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border ${pal.border} ${pal.surfaceBg} hover:opacity-80`}
              >
                {settings.theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
              </button>

              <button
                type="button"
                onClick={() => setSettingsOpen((o) => !o)}
                aria-label="Ajustes de lectura"
                aria-expanded={settingsOpen}
                className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border ${pal.border} ${pal.surfaceBg} hover:opacity-80`}
              >
                <Settings size={14} />
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar lector"
                className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border ${pal.border} ${pal.surfaceBg} hover:opacity-80`}
              >
                <X size={14} />
              </button>

              {/* POPOVER DE AJUSTES (Exacto a Captura 3 de bokenoir.com) */}
              {settingsOpen && (
                <div
                  className={`absolute right-0 top-11 z-50 w-72 rounded-2xl border p-4 shadow-2xl space-y-4 ${pal.popoverBg}`}
                >
                  {/* Tema de lectura */}
                  <div className="space-y-2">
                    <p className={`font-mono text-[9px] uppercase tracking-[0.22em] font-semibold ${pal.muted}`}>
                      TEMA DE LECTURA
                    </p>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: 'light' as const, label: 'Claro', dot: 'bg-[#f6f1e7] border-[#d6cbb6]' },
                        { id: 'sepia' as const, label: 'Sepia', dot: 'bg-[#e8d7b7] border-[#c8b288]' },
                        { id: 'dark' as const, label: 'Oscuro', dot: 'bg-[#111216] border-white/30' },
                      ].map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => updateSettings({ theme: t.id })}
                          className={`rounded-xl border p-2.5 flex flex-col items-center gap-1.5 text-xs transition-all ${
                            settings.theme === t.id
                              ? 'border-[#b08a47] ring-1 ring-[#b08a47]/60 font-semibold'
                              : `${pal.border} opacity-75 hover:opacity-100`
                          }`}
                        >
                          <span className={`h-5 w-5 rounded-full border ${t.dot}`} />
                          <span>{t.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Tipografía */}
                  <div className="space-y-2">
                    <p className={`font-mono text-[9px] uppercase tracking-[0.22em] font-semibold ${pal.muted}`}>
                      TIPOGRAFÍA
                    </p>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: 'serif' as const, label: 'Serif', cls: 'font-heading' },
                        { id: 'sans' as const, label: 'Sans', cls: 'font-body' },
                        { id: 'mono' as const, label: 'Mono', cls: 'font-mono' },
                      ].map((f) => (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() => updateSettings({ font: f.id })}
                          className={`rounded-xl border py-2 flex flex-col items-center gap-0.5 transition-all ${
                            settings.font === f.id
                              ? 'border-[#b08a47] ring-1 ring-[#b08a47]/60 font-semibold'
                              : `${pal.border} opacity-75 hover:opacity-100`
                          }`}
                        >
                          <span className={`text-base ${f.cls}`}>Aa</span>
                          <span className="text-[10px]">{f.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Tamaño de letra */}
                  <div className="space-y-2">
                    <p className={`font-mono text-[9px] uppercase tracking-[0.22em] font-semibold ${pal.muted}`}>
                      TAMAÑO DE LETRA
                    </p>
                    <div className={`flex items-center justify-between rounded-xl border ${pal.border} p-1`}>
                      <button
                        type="button"
                        onClick={() => updateSettings({ fontSize: Math.max(14, settings.fontSize - 1) })}
                        className="h-8 w-10 rounded-lg font-bold hover:bg-black/5"
                      >
                        −
                      </button>
                      <span className="font-mono text-xs font-bold tracking-wider">
                        {settings.fontSize} PX
                      </span>
                      <button
                        type="button"
                        onClick={() => updateSettings({ fontSize: Math.min(24, settings.fontSize + 1) })}
                        className="h-8 w-10 rounded-lg font-bold hover:bg-black/5"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Interlineado */}
                  <div className="space-y-2">
                    <p className={`font-mono text-[9px] uppercase tracking-[0.22em] font-semibold ${pal.muted}`}>
                      INTERLINEADO
                    </p>
                    <div className="grid grid-cols-3 gap-2">
                      {(['tight', 'normal', 'relaxed'] as const).map((lh, idx) => (
                        <button
                          key={lh}
                          type="button"
                          onClick={() => updateSettings({ lineHeight: lh })}
                          aria-label={`Interlineado ${lh}`}
                          className={`rounded-xl border py-2 flex items-center justify-center transition-all ${
                            settings.lineHeight === lh
                              ? 'border-[#b08a47] ring-1 ring-[#b08a47]/60'
                              : `${pal.border} opacity-70 hover:opacity-100`
                          }`}
                        >
                          <AlignJustify size={13 + idx} />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Ancho de lectura */}
                  <div className="space-y-2">
                    <p className={`font-mono text-[9px] uppercase tracking-[0.22em] font-semibold ${pal.muted}`}>
                      ANCHO DE LECTURA
                    </p>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: 'narrow' as const, w: 'w-2.5' },
                        { id: 'medium' as const, w: 'w-4' },
                        { id: 'wide' as const, w: 'w-6' },
                      ].map((w) => (
                        <button
                          key={w.id}
                          type="button"
                          onClick={() => updateSettings({ width: w.id })}
                          aria-label={`Ancho ${w.id}`}
                          className={`rounded-xl border py-2 flex items-center justify-center transition-all ${
                            settings.width === w.id
                              ? 'border-[#b08a47] ring-1 ring-[#b08a47]/60'
                              : `${pal.border} opacity-70 hover:opacity-100`
                          }`}
                        >
                          <span className={`h-3.5 ${w.w} rounded-sm border border-current`} />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </header>

          {/* Cuerpo: Índice lateral izquierdo + Columna de lectura limpia */}
          <div className="flex-1 flex min-h-0 overflow-hidden">
            <aside className={`hidden lg:flex w-60 shrink-0 flex-col border-r ${pal.border} ${pal.sidebarBg} p-5 overflow-y-auto`}>
              <p className={`font-mono text-[10px] uppercase tracking-[0.24em] ${pal.muted} mb-3`}>
                ÍNDICE
              </p>
              <nav className="space-y-1">
                {scenes.map((sc, idx) => {
                  const active = idx === safeIndex;
                  return (
                    <button
                      key={sc.id}
                      type="button"
                      onClick={() => onSceneIndexChange(idx)}
                      className={`w-full flex items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs transition-colors ${
                        active ? pal.pillActive : `${pal.muted} hover:opacity-80`
                      }`}
                    >
                      <span className="font-mono text-[10px] shrink-0">{pad2(idx + 1)}</span>
                      <span className="truncate">{sc.title}</span>
                    </button>
                  );
                })}
              </nav>
            </aside>

            <div
              ref={readerScrollRef}
              onClick={() => { if (settingsOpen) setSettingsOpen(false); }}
              className="flex-1 overflow-y-auto px-6 sm:px-12 py-8 sm:py-12"
            >
              <div className={`mx-auto ${widthClass} space-y-6`}>
                {/* Si la escena es Expediente con Motion Graphics, mostramos el módulo Olivetti compacto arriba */}
                {scene.dossierMotion && (
                  <div className="mb-6">
                    <DossierMotionStage payload={scene.dossierMotion} compact />
                  </div>
                )}

                <div className="space-y-1 pb-2">
                  <p className={`font-mono text-[10px] uppercase tracking-[0.24em] ${pal.accent} font-semibold`}>
                    {scene.location}
                  </p>
                  <h2 className={`font-heading text-2xl sm:text-3xl font-bold leading-tight ${pal.text}`}>
                    {scene.title}
                  </h2>
                </div>

                {/* Prosa con barrido sutil de entrada por párrafo y separadores *** limpios */}
                <div
                  className={`${fontClass} space-y-5`}
                  style={{ fontSize: `${settings.fontSize}px`, lineHeight: lineHeightValue }}
                >
                  {scene.situation.map((paragraph, idx) =>
                    paragraph.trim() === '***' ? (
                      <div
                        key={idx}
                        aria-hidden="true"
                        className={`py-2 flex items-center justify-center gap-3 font-mono text-xs tracking-[0.4em] ${pal.accent}`}
                      >
                        <span className="h-px w-10 bg-current opacity-25" />
                        <span>· · ·</span>
                        <span className="h-px w-10 bg-current opacity-25" />
                      </div>
                    ) : (
                      <motion.p
                        key={`${scene.id}-p-${idx}`}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.28, delay: Math.min(idx * 0.03, 0.25) }}
                        className={
                          idx === 0
                            ? 'first-letter:float-left first-letter:font-heading first-letter:text-[50px] first-letter:leading-[0.82] first-letter:pr-3 first-letter:pt-1 first-letter:text-[#b08a47]'
                            : undefined
                        }
                      >
                        {paragraph}
                      </motion.p>
                    ),
                  )}
                </div>

                {isLastScene && piece.endCard && (
                  <div className="mt-10 pt-6 border-t border-black/10">
                    <ReaderEndCard
                      endCard={piece.endCard}
                      onSelectPiece={onSelectPiece}
                      onClose={onClose}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Pie minimalista estilo Captura 2 con VIÑETAS DE CÓMIC + MINIATURA al pasar el ratón */}
          <footer className={`shrink-0 h-14 px-6 sm:px-10 border-t ${pal.border} flex items-center justify-between gap-4`}>
            <div className="relative group">
              {prevScene && <PreviewBubble scene={prevScene} index={safeIndex - 1} align="left" />}
              <button
                type="button"
                disabled={!prevScene}
                onClick={() => onSceneIndexChange(safeIndex - 1)}
                className={`inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] disabled:opacity-30 disabled:pointer-events-none hover:opacity-75`}
              >
                <ChevronLeft size={13} />
                <span>ANTERIOR</span>
              </button>
            </div>

            <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em]">
              <span className={pal.muted}>
                ESCENA {safeIndex + 1} / {scenes.length}
              </span>
              <div className="hidden sm:block h-1 w-28 overflow-hidden rounded-full bg-black/15">
                <div
                  className="h-full bg-[#b08a47] transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <span className={`hidden sm:inline ${pal.muted}`}>{progressPct}%</span>
            </div>

            <div className="relative group">
              {nextScene && <PreviewBubble scene={nextScene} index={safeIndex + 1} align="right" />}
              <button
                type="button"
                disabled={!nextScene}
                onClick={() => onSceneIndexChange(safeIndex + 1)}
                className={`inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] font-semibold disabled:opacity-30 disabled:pointer-events-none hover:opacity-75`}
              >
                <span>SIGUIENTE</span>
                <ChevronRight size={13} />
              </button>
            </div>
          </footer>
        </>
      )}
    </div>
  );
}
