import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import * as Popover from '@radix-ui/react-popover';
import { BookOpen, List, X } from 'lucide-react';
import type { ReaderPiece } from '../../data/readerTypes';
import { trackPortalEvent } from '../../lib/portalAnalytics';
import ReaderTextMode from './ReaderTextMode';
import { flattenTextPages } from './textPagination';
import ReaderVisualTourMode from './ReaderVisualTourMode';
import ReaderVideoMode from './ReaderVideoMode';
import ReaderAudioMode from './ReaderAudioMode';
import ShowReaderNovelMode from './ShowReaderNovelMode';
import ReaderShareButton from './ReaderShareButton';

const PREFS_STORAGE_KEY = 'ums_reader_prefs_v1';
const PROGRESS_STORAGE_KEY = 'ums_reader_progress_v1';

interface ReaderPrefs {
  theme: 'paper' | 'noir';
  fontSize: number;
}

function loadPrefs(): ReaderPrefs {
  try {
    const raw = window.localStorage.getItem(PREFS_STORAGE_KEY);
    if (!raw) return { theme: 'noir', fontSize: 19 };
    const parsed = JSON.parse(raw) as Partial<ReaderPrefs>;
    return {
      theme: parsed.theme === 'paper' ? 'paper' : 'noir',
      fontSize:
        typeof parsed.fontSize === 'number' && parsed.fontSize >= 16 && parsed.fontSize <= 26
          ? parsed.fontSize
          : 19,
    };
  } catch {
    return { theme: 'noir', fontSize: 19 };
  }
}

function loadSavedIndex(pieceId: string): number {
  try {
    const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return 0;
    const map = JSON.parse(raw) as Record<string, number>;
    const idx = map[pieceId];
    return typeof idx === 'number' && idx > 0 ? idx : 0;
  } catch {
    return 0;
  }
}

function savePieceIndex(pieceId: string, idx: number) {
  try {
    const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    const map = raw ? (JSON.parse(raw) as Record<string, number>) : {};
    map[pieceId] = idx;
    window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage errors in privacy mode
  }
}

interface ContentReaderModalProps {
  piece: ReaderPiece | null;
  onClose: () => void;
  onSelectPiece?: (pieceId: string) => void;
}

export default function ContentReaderModal({
  piece,
  onClose,
  onSelectPiece,
}: ContentReaderModalProps) {
  if (!piece) return null;
  return (
    <ReaderSession
      key={piece.id}
      piece={piece}
      onClose={onClose}
      onSelectPiece={onSelectPiece}
    />
  );
}

function ReaderSession({
  piece,
  onClose,
  onSelectPiece,
}: {
  piece: ReaderPiece;
  onClose: () => void;
  onSelectPiece?: (pieceId: string) => void;
}) {
  const [prefs, setPrefs] = useState<ReaderPrefs>(loadPrefs);

  const flatTextPages = useMemo(
    () => (piece.mode === 'text' && piece.text ? flattenTextPages(piece.text) : []),
    [piece],
  );
  const totalUnits =
    piece.mode === 'text'
      ? flatTextPages.length
      : piece.mode === 'visual-tour' && piece.visualTour
        ? piece.visualTour.slides.length
        : piece.mode === 'cinematic' && piece.cinematic
          ? piece.cinematic.scenes.length
          : 1;

  const initialSaved = useMemo(() => {
    if (piece.mode !== 'text' || totalUnits <= 1) return 0;
    return Math.min(totalUnits - 1, loadSavedIndex(piece.id));
  }, [piece.id, piece.mode, totalUnits]);

  const [index, setIndex] = useState(initialSaved);
  const [resumedBanner, setResumedBanner] = useState(initialSaved > 0);
  const [tocOpen, setTocOpen] = useState(false);
  const openedPieceRef = useRef<string | null>(null);
  const completedPieceRef = useRef<string | null>(null);

  useEffect(() => {
    if (openedPieceRef.current === piece.id) return;
    openedPieceRef.current = piece.id;
    trackPortalEvent('reader_open', {
      pieceId: piece.id,
      meta: { mode: piece.mode },
    });
  }, [piece.id, piece.mode]);

  useEffect(() => {
    if (
      (piece.mode === 'text' || piece.mode === 'visual-tour' || piece.mode === 'cinematic') &&
      totalUnits > 0 &&
      index >= totalUnits - 1 &&
      completedPieceRef.current !== piece.id
    ) {
      completedPieceRef.current = piece.id;
      trackPortalEvent('reader_complete', {
        pieceId: piece.id,
        meta: { mode: piece.mode },
      });
    }
  }, [index, piece.id, piece.mode, totalUnits]);

  const updatePrefs = (updater: (prev: ReaderPrefs) => ReaderPrefs) => {
    setPrefs((prev) => {
      const next = updater(prev);
      try {
        window.localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage failure
      }
      return next;
    });
  };

  const handleSetIndex = (nextIdx: number) => {
    const clamped = Math.max(0, Math.min(Math.max(0, totalUnits - 1), nextIdx));
    setIndex(clamped);
    setResumedBanner(false);
    if (piece.mode === 'text') {
      savePieceIndex(piece.id, clamped);
    }
  };

  useEffect(() => {
    if (piece.mode === 'text') {
      savePieceIndex(piece.id, index);
    }
  }, [index, piece.id, piece.mode]);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (totalUnits <= 1 || event.ctrlKey || event.altKey || event.metaKey) return;
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      handleSetIndex(index + 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      handleSetIndex(index - 1);
    }
  };

  const progressPct = totalUnits > 1 ? Math.round(((index + 1) / totalUnits) * 100) : 100;
  const isPaperText = piece.mode === 'text' && prefs.theme === 'paper';

  // Índice agrupado por capítulos (en texto) o láminas (en visual-tour)
  const chapterIndexEntries = useMemo(() => {
    if (piece.mode === 'text' && piece.text) {
      const seen = new Set<number>();
      return flatTextPages
        .filter((page) => {
          if (seen.has(page.chapterIndex)) return false;
          seen.add(page.chapterIndex);
          return true;
        })
        .map((page) => ({
          id: `ch-${page.chapterIndex}`,
          label: page.chapterTitle,
          sublabel: page.chapterSubtitle,
          targetIndex: page.globalIndex,
          active: flatTextPages[index]?.chapterIndex === page.chapterIndex,
        }));
    }
    if (piece.mode === 'visual-tour' && piece.visualTour) {
      return piece.visualTour.slides.map((slide, idx) => ({
        id: slide.id,
        label: slide.title,
        sublabel: `Lámina ${idx + 1}`,
        targetIndex: idx,
        active: index === idx,
      }));
    }
    return [];
  }, [flatTextPages, index, piece]);

  if (piece.mode === 'cinematic' && piece.cinematic) {
    return (
      <Dialog.Root open onOpenChange={(nextOpen) => { if (!nextOpen) onClose(); }}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[120] bg-black/90 backdrop-blur-md" />
          <Dialog.Content
            aria-describedby={undefined}
            onKeyDown={handleKeyDown}
            className="fixed inset-0 sm:inset-3 md:inset-5 z-[121] mx-auto flex flex-col overflow-hidden sm:rounded-2xl border border-white/15 bg-[#0b0b0d] shadow-[0_0_70px_rgba(0,0,0,0.95)] focus:outline-none max-w-[1440px]"
          >
            <Dialog.Title className="sr-only">{piece.title}</Dialog.Title>
            <ShowReaderNovelMode
              piece={piece}
              payload={piece.cinematic}
              sceneIndex={index}
              onSceneIndexChange={handleSetIndex}
              onClose={onClose}
              onSelectPiece={onSelectPiece}
            />
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    );
  }

  return (
    <Dialog.Root open onOpenChange={(nextOpen) => { if (!nextOpen) onClose(); }}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[120] bg-black/85 backdrop-blur-sm" />
        <Dialog.Content
          aria-describedby={undefined}
          onKeyDown={handleKeyDown}
          className="fixed inset-0 sm:inset-4 md:inset-6 z-[121] mx-auto flex flex-col overflow-hidden sm:rounded-xl border border-gold/30 bg-[#0b0d10] shadow-[0_0_60px_rgba(0,0,0,0.9)] focus:outline-none max-w-6xl"
        >
          {/* Barra superior de progreso */}
          <div className="h-[2px] w-full bg-white/10 shrink-0" aria-hidden="true">
            <div
              className="h-full bg-gradient-to-r from-cyan via-gold to-gold transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          {/* Cabecera limpia — presupuesto máximo 3 controles: Índice (si >1), Aa (solo texto), Cerrar */}
          <header
            className={`shrink-0 flex items-center justify-between gap-3 border-b px-4 py-3 sm:px-6 ${
              isPaperText
                ? 'border-[#d8cfbe] bg-[#ebe3d3] text-[#1b1917]'
                : 'border-white/10 bg-[#0d1016] text-white'
            }`}
          >
            <div className="min-w-0 flex items-center gap-3">
              <BookOpen
                size={18}
                className={isPaperText ? 'text-[#8a5d00] shrink-0' : 'text-gold shrink-0'}
                aria-hidden="true"
              />
              <div className="min-w-0">
                <p
                  className={`truncate font-mono text-[10px] uppercase tracking-[0.2em] ${
                    isPaperText ? 'text-[#7c580c]' : 'text-cyan'
                  }`}
                >
                  {piece.eyebrow}
                </p>
                <Dialog.Title className="truncate font-heading text-base sm:text-lg leading-snug">
                  {piece.title}
                </Dialog.Title>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {/* Control 1 (condicional): Índice vía Popover sin diálogo anidado */}
              {chapterIndexEntries.length > 1 && (
                <Popover.Root open={tocOpen} onOpenChange={setTocOpen}>
                  <Popover.Trigger asChild>
                    <button
                      type="button"
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                        isPaperText
                          ? 'border-black/20 text-[#1b1917] hover:bg-black/5'
                          : 'border-white/15 text-zinc-200 hover:border-cyan hover:text-cyan'
                      }`}
                      aria-label="Abrir índice"
                    >
                      <List size={15} />
                      <span className="hidden sm:inline">Índice</span>
                    </button>
                  </Popover.Trigger>
                  <Popover.Portal>
                    <Popover.Content
                      role="region"
                      aria-label="Índice de la pieza"
                      align="end"
                      sideOffset={8}
                      className="z-[130] w-72 max-h-[65vh] overflow-y-auto rounded-xl border border-gold/30 bg-[#0d1016] p-2 text-zinc-200 shadow-2xl"
                    >
                      <p className="px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-gold">
                        Índice de la pieza
                      </p>
                      <div className="mt-1 space-y-1">
                        {chapterIndexEntries.map((entry, idx) => (
                          <button
                            key={entry.id}
                            type="button"
                            onClick={() => {
                              handleSetIndex(entry.targetIndex);
                              setTocOpen(false);
                            }}
                            className={`w-full rounded-lg px-3 py-2 text-left text-xs transition-colors ${
                              entry.active
                                ? 'bg-cyan/15 text-cyan font-semibold'
                                : 'hover:bg-white/[0.06] text-zinc-300'
                            }`}
                          >
                            <span className="font-mono text-[10px] text-gold mr-2">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <span>{entry.label}</span>
                            {entry.sublabel && (
                              <span className="block pl-5 text-[11px] text-zinc-400 truncate">
                                {entry.sublabel}
                              </span>
                            )}
                          </button>
                        ))}
                      </div>
                    </Popover.Content>
                  </Popover.Portal>
                </Popover.Root>
              )}

              {/* Control 2 (solo texto): Tipografía Aa + Papel / Noir */}
              {piece.mode === 'text' && (
                <Popover.Root>
                  <Popover.Trigger asChild>
                    <button
                      type="button"
                      className={`inline-flex items-center justify-center rounded-lg border px-3 py-1.5 text-xs font-mono font-bold transition-colors ${
                        isPaperText
                          ? 'border-black/20 text-[#1b1917] hover:bg-black/5'
                          : 'border-white/15 text-zinc-200 hover:border-cyan hover:text-cyan'
                      }`}
                      aria-label="Ajustes de lectura"
                      title="Tamaño de letra y tema"
                    >
                      Aa
                    </button>
                  </Popover.Trigger>
                  <Popover.Portal>
                    <Popover.Content
                      role="region"
                      aria-label="Ajustes tipográficos y de tema"
                      align="end"
                      sideOffset={8}
                      className="z-[130] w-64 rounded-xl border border-gold/30 bg-[#0d1016] p-4 text-zinc-200 shadow-2xl space-y-4"
                    >
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400 mb-2">
                          Tema de lectura
                        </p>
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => updatePrefs((p) => ({ ...p, theme: 'paper' }))}
                            className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                              prefs.theme === 'paper'
                                ? 'border-gold bg-[#f3eee3] text-[#1b1917]'
                                : 'border-white/15 bg-[#f3eee3]/85 text-[#1b1917] opacity-75 hover:opacity-100'
                            }`}
                          >
                            Papel
                          </button>
                          <button
                            type="button"
                            onClick={() => updatePrefs((p) => ({ ...p, theme: 'noir' }))}
                            className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                              prefs.theme === 'noir'
                                ? 'border-cyan bg-[#111317] text-white'
                                : 'border-white/15 bg-[#111317] text-zinc-400 hover:text-white'
                            }`}
                          >
                            Noir
                          </button>
                        </div>
                      </div>

                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400 mb-2">
                          Tamaño de letra
                        </p>
                        <div className="flex items-center justify-between gap-2">
                          <button
                            type="button"
                            disabled={prefs.fontSize <= 16}
                            onClick={() =>
                              updatePrefs((p) => ({ ...p, fontSize: Math.max(16, p.fontSize - 1) }))
                            }
                            aria-label="Reducir tamaño de letra"
                            className="rounded-lg border border-white/15 px-3.5 py-1.5 text-xs font-bold hover:border-cyan disabled:opacity-35"
                          >
                            A−
                          </button>
                          <span className="font-mono text-xs text-gold">{prefs.fontSize} px</span>
                          <button
                            type="button"
                            disabled={prefs.fontSize >= 26}
                            onClick={() =>
                              updatePrefs((p) => ({ ...p, fontSize: Math.min(26, p.fontSize + 1) }))
                            }
                            aria-label="Aumentar tamaño de letra"
                            className="rounded-lg border border-white/15 px-3.5 py-1.5 text-xs font-bold hover:border-cyan disabled:opacity-35"
                          >
                            A+
                          </button>
                        </div>
                      </div>
                    </Popover.Content>
                  </Popover.Portal>
                </Popover.Root>
              )}

              {/* Compartir enlace directo */}
              <ReaderShareButton
                pieceId={piece.id}
                pieceTitle={piece.title}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                  isPaperText
                    ? 'border-black/20 text-[#1b1917] hover:bg-black/5'
                    : 'border-white/15 text-zinc-200 hover:border-cyan hover:text-cyan'
                }`}
                copiedClassName={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  isPaperText
                    ? 'border-[#8a5d00] bg-[#8a5d00]/10 text-[#6e4a00]'
                    : 'border-gold/60 bg-gold/15 text-gold'
                }`}
              />

              {/* Cerrar */}
              <Dialog.Close asChild>
                <button
                  type="button"
                  aria-label="Cerrar visor"
                  className={`grid h-9 w-9 place-items-center rounded-lg border transition-colors ${
                    isPaperText
                      ? 'border-black/20 text-[#1b1917] hover:bg-black/5'
                      : 'border-white/15 text-zinc-300 hover:border-gold hover:text-gold'
                  }`}
                >
                  <X size={18} />
                </button>
              </Dialog.Close>
            </div>
          </header>

          {/* Contenido adaptativo según modo */}
          {piece.mode === 'text' && piece.text && (
            <ReaderTextMode
              payload={piece.text}
              theme={prefs.theme}
              fontSize={prefs.fontSize}
              currentPage={index}
              resumedFromSaved={resumedBanner}
              onChangePage={handleSetIndex}
              endCard={piece.endCard}
              onSelectPiece={onSelectPiece}
              onClose={onClose}
            />
          )}

          {piece.mode === 'visual-tour' && piece.visualTour && (
            <ReaderVisualTourMode
              slides={piece.visualTour.slides}
              fullEssayTitle={piece.visualTour.fullEssayTitle}
              fullEssayMarkdown={piece.visualTour.fullEssayMarkdown}
              fullEssayChapters={piece.visualTour.fullEssayChapters}
              currentSlide={index}
              onChangeSlide={handleSetIndex}
              endCard={piece.endCard}
              onSelectPiece={onSelectPiece}
              onClose={onClose}
            />
          )}

          {piece.mode === 'video' && piece.video && (
            <ReaderVideoMode
              pieceId={piece.id}
              title={piece.title}
              payload={piece.video}
              endCard={piece.endCard}
              onSelectPiece={onSelectPiece}
              onClose={onClose}
            />
          )}

          {piece.mode === 'audio' && piece.audio && (
            <ReaderAudioMode
              title={piece.title}
              payload={piece.audio}
              endCard={piece.endCard}
              onSelectPiece={onSelectPiece}
              onClose={onClose}
            />
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
