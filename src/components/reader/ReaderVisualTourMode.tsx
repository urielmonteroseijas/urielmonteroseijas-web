import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Film,
  Maximize2,
  Minimize2,
  SlidersHorizontal,
} from 'lucide-react';
import type { Chapter } from '../../data/novelas';
import type { ReaderEndCard as ReaderEndCardType, VisualTourSlide } from '../../data/readerTypes';
import SceneRenderer from '../milvueltas/SceneRenderer';
import GagVisualStage from '../milvueltas/GagVisualStage';
import ReaderEndCard from './ReaderEndCard';

interface ReaderVisualTourModeProps {
  slides: VisualTourSlide[];
  fullEssayTitle?: string;
  fullEssayMarkdown?: string;
  fullEssayChapters?: Chapter[];
  currentSlide: number;
  onChangeSlide: (index: number) => void;
  endCard?: ReaderEndCardType;
  onSelectPiece?: (pieceId: string) => void;
  onClose: () => void;
}

/** Escenario y texto: en columna en pantallas estrechas, lado a lado en las anchas para que quepan sin scroll. */
function Lamina({ stage, text, extra }: { stage: ReactNode; text?: ReactNode; extra?: ReactNode }) {
  if (!text && !extra) return <div className="w-full max-w-4xl mx-auto">{stage}</div>;
  return (
    <div className="w-full grid gap-5 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-8 lg:items-center">
      <div className="min-w-0 flex flex-col items-center">{stage}</div>
      <div className="min-w-0 w-full max-w-2xl mx-auto text-left space-y-4 lg:[&_section]:mt-0 lg:[&_section]:p-5">
        {text && <div>{text}</div>}
        {extra}
      </div>
    </div>
  );
}

function DedoVisualStage({ variant }: { variant: 0 | 1 | 2 | 3 | 4 }) {
  if (variant < 3) {
    return (
      <div className="relative w-full max-w-2xl rounded-xl border border-white/10 bg-[#10151c] p-6 sm:p-8">
        {variant > 0 && (
          <div className="mb-5 rounded border-l-2 border-gold bg-[#0a0c10] px-4 py-2 text-xs sm:text-sm text-gold">
            {variant === 1
              ? '«Fulanito ha vuelto a salir a fumar cinco minutos.»'
              : '«Esta única parte la he hecho yo. Mirad qué bien quedó.»'}
          </div>
        )}
        <div className="grid grid-cols-[1fr_110px] gap-6 items-center">
          <div
            className={`transition-opacity duration-500 ${
              variant === 1 ? 'opacity-35' : variant === 2 ? 'opacity-15' : 'opacity-100'
            }`}
          >
            <span className="text-xs font-mono uppercase tracking-wider text-zinc-400">
              Quien sostiene el trabajo
            </span>
            <div className="grid grid-cols-11 gap-1 max-w-[300px] mt-3">
              {Array.from({ length: 99 }, (_, i) => (
                <span key={i} className="h-2 rounded-sm bg-cyan/75" />
              ))}
            </div>
            <span className="text-xs text-zinc-400 block mt-3">99 piezas entregadas</span>
          </div>

          <div className="text-center">
            <span className="text-xs font-mono uppercase tracking-wider text-zinc-400">
              El dedo
            </span>
            <div
              className={`w-7 h-7 mx-auto my-8 bg-gold rounded-sm transition-transform duration-500 ${
                variant === 2 ? 'scale-[2.1] shadow-[0_0_24px_rgba(212,175,55,0.5)]' : ''
              }`}
            />
            <span className="text-xs text-zinc-400">1 pieza visible</span>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 3) {
    return (
      <div className="w-full max-w-2xl rounded-xl border border-white/10 bg-[#10151c] p-8 sm:p-10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
        {[
          { role: 'Compañeros', note: 'Dejan de señalar para no ser señalados.' },
          { role: 'Quien dirige', note: 'Compra el síntoma visible por falta de tiempo.' },
          { role: 'Quien incumple', note: 'Fija la vara con la que todos se defienden.' },
        ].map((item) => (
          <div key={item.role} className="rounded-lg border border-white/10 bg-black/30 p-4">
            <p className="font-heading text-lg text-gold">{item.role}</p>
            <p className="mt-2 text-xs text-zinc-300 leading-relaxed">{item.note}</p>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl rounded-xl border border-gold/30 bg-[#10151c] p-8 sm:p-12 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan">Paradoja final</p>
      <p className="mt-3 font-heading text-2xl sm:text-4xl text-gold leading-snug">
        ¿Qué pasa cuando protegerse del dedo acusador resulta más rentable que trabajar?
      </p>
    </div>
  );
}

function VideoShowcaseStage({
  slide,
  extra,
}: {
  slide: Extract<VisualTourSlide, { kind: 'video-showcase' }>;
  extra?: ReactNode;
}) {
  const [activeTrackId, setActiveTrackId] = useState(slide.tracks[0]?.id ?? '');
  const track = slide.tracks.find((t) => t.id === activeTrackId) ?? slide.tracks[0];

  if (!track) return null;

  return (
    <Lamina
      extra={extra}
      stage={
        <div className="w-full max-w-3xl lg:max-w-[calc((100dvh-300px)*16/9)]">
          {/* Selector de pista */}
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex rounded-lg border border-white/15 bg-[#10141b] p-1 gap-1">
              {slide.tracks.map((item) => {
                const active = item.id === track.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTrackId(item.id)}
                    className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-all ${
                      active
                        ? 'bg-gold text-black font-bold shadow-[0_0_16px_rgba(212,175,55,0.3)]'
                        : 'text-zinc-300 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <Film size={12} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
            {slide.pipelineBadge && (
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-cyan/85">
                {slide.pipelineBadge}
              </span>
            )}
          </div>

          {/* Reproductor 16:9 */}
          <div className="relative overflow-hidden rounded-xl border border-gold/30 bg-black shadow-[0_0_40px_rgba(0,0,0,0.65)] aspect-video">
            <video
              key={track.src}
              src={track.src}
              poster={track.poster}
              controls
              playsInline
              preload="metadata"
              className="w-full h-full object-contain bg-black"
            />
          </div>
        </div>
      }
      text={
        <>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan">
            {slide.kicker}
          </p>
          <h3 className="mt-1 font-heading text-xl sm:text-2xl text-gold">{slide.headline}</h3>
          <p className="mt-2 text-sm sm:text-base text-zinc-300 leading-relaxed">{slide.caption}</p>
          <p className="mt-3 text-xs sm:text-[13px] leading-relaxed text-zinc-400">{track.note}</p>
        </>
      }
    />
  );
}

function BeforeAfterGalleryStage({
  slide,
  extra,
}: {
  slide: Extract<VisualTourSlide, { kind: 'before-after-gallery' }>;
  extra?: ReactNode;
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [splitPct, setSplitPct] = useState(50);
  const item = slide.items[activeIdx] ?? slide.items[0];

  if (!item) return null;

  return (
    <Lamina
      extra={extra}
      stage={
        <div className="w-full max-w-3xl lg:max-w-[calc((100dvh-300px)*16/9)]">
          {/* Selector de hitos */}
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {slide.items.map((it, idx) => {
                const active = idx === activeIdx;
                return (
                  <button
                    key={it.id}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`rounded-md border px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider transition-all ${
                      active
                        ? 'border-gold bg-gold/15 text-gold font-bold'
                        : 'border-white/15 bg-white/5 text-zinc-300 hover:border-cyan/50 hover:text-white'
                    }`}
                  >
                    {it.label}
                  </button>
                );
              })}
            </div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
              <SlidersHorizontal size={12} className="text-cyan" />
              <span>{item.frameTag}</span>
            </span>
          </div>

          {/* Comparador interactivo Before / After */}
          <div className="relative overflow-hidden rounded-xl border border-white/15 bg-black aspect-video select-none">
            <img
              src={item.afterSrc}
              alt={`${item.label} — ${slide.afterLabel}`}
              className="absolute inset-0 w-full h-full object-cover"
              draggable={false}
            />
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }}
            >
              <img
                src={item.beforeSrc}
                alt={`${item.label} — ${slide.beforeLabel}`}
                className="w-full h-full object-cover"
                draggable={false}
              />
            </div>

            {/* Línea divisoria dorada */}
            <div
              className="pointer-events-none absolute top-0 bottom-0 w-[2px] bg-gold shadow-[0_0_12px_rgba(212,175,55,0.85)]"
              style={{ left: `${splitPct}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 h-8 w-8 rounded-full border-2 border-gold bg-black/85 text-gold flex items-center justify-center text-xs font-mono shadow-lg">
                ↔
              </div>
            </div>

            {/* Etiquetas */}
            <span className="pointer-events-none absolute top-3 left-3 rounded bg-black/70 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-white border border-white/15">
              {slide.beforeLabel}
            </span>
            <span className="pointer-events-none absolute top-3 right-3 rounded bg-black/70 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-gold border border-gold/30">
              {slide.afterLabel}
            </span>

            {/* Control deslizante accesible sobre toda la imagen */}
            <input
              type="range"
              min={0}
              max={100}
              value={splitPct}
              onChange={(e) => setSplitPct(Number(e.target.value))}
              aria-label={`Comparar ${slide.beforeLabel} y ${slide.afterLabel}`}
              className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
            />
          </div>
        </div>
      }
      text={
        <>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan">
            {slide.kicker}
          </p>
          <h3 className="mt-1 font-heading text-xl sm:text-2xl text-gold">{slide.headline}</h3>
          <p className="mt-2 text-sm sm:text-base text-zinc-300 leading-relaxed">{slide.caption}</p>
          <p className="mt-3 text-xs sm:text-[13px] leading-relaxed text-zinc-400">{item.note}</p>
        </>
      }
    />
  );
}

export default function ReaderVisualTourMode({
  slides,
  fullEssayTitle,
  fullEssayMarkdown,
  fullEssayChapters,
  currentSlide,
  onChangeSlide,
  endCard,
  onSelectPiece,
  onClose,
}: ReaderVisualTourModeProps) {
  const [zoomed, setZoomed] = useState(false);
  const [readingEssay, setReadingEssay] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const safeIdx = Math.max(0, Math.min(slides.length - 1, currentSlide));

  useEffect(() => {
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'auto' });
  }, [safeIdx, readingEssay]);
  const slide = slides[safeIdx];
  const isLast = safeIdx === slides.length - 1;
  const hasEssay = Boolean(fullEssayMarkdown || fullEssayChapters?.length);

  if (readingEssay && hasEssay) {
    return (
      <div className="flex-1 overflow-y-auto bg-[#111317] text-[#e7e5df] px-5 py-7 sm:px-10 sm:py-10">
        <div className="mx-auto max-w-[62ch]">
          <button
            type="button"
            onClick={() => setReadingEssay(false)}
            className="mb-6 inline-flex items-center gap-2 rounded-lg border border-cyan/40 bg-cyan/10 px-4 py-2 text-xs font-mono uppercase tracking-wider text-cyan hover:bg-cyan/20 transition-colors"
          >
            <ArrowLeft size={14} />
            Volver al recorrido visual
          </button>

          {fullEssayTitle && (
            <h2 className="font-heading text-2xl sm:text-3xl text-gold mb-6">{fullEssayTitle}</h2>
          )}

          {fullEssayMarkdown && (
            <article className="space-y-4 text-zinc-200 leading-[1.78] text-base sm:text-lg">
              {fullEssayMarkdown
                .split('\n')
                .map((line) => line.trim())
                .filter(Boolean)
                .map((line, i) => {
                  if (line.startsWith('# ')) {
                    return (
                      <h3 key={i} className="font-heading text-2xl text-white pt-4">
                        {line.slice(2)}
                      </h3>
                    );
                  }
                  if (line.startsWith('## ')) {
                    return (
                      <h4 key={i} className="font-heading text-xl text-gold pt-4">
                        {line.slice(3)}
                      </h4>
                    );
                  }
                  if (line.startsWith('> ')) {
                    return (
                      <blockquote
                        key={i}
                        className="border-l-2 border-cyan/60 pl-4 italic text-zinc-300"
                      >
                        {line.slice(2)}
                      </blockquote>
                    );
                  }
                  return <p key={i}>{line.replace(/^- /, '').replace(/\*\*/g, '')}</p>;
                })}
            </article>
          )}

          {fullEssayChapters && (
            <div className="space-y-8 text-zinc-200 leading-[1.78] text-base sm:text-lg">
              {fullEssayChapters.map((ch) => (
                <section key={ch.id} className="space-y-3">
                  <h3 className="font-heading text-xl text-gold">{ch.title}</h3>
                  {ch.subtitle && <p className="italic text-zinc-400">{ch.subtitle}</p>}
                  {ch.content.map((block, bIdx) =>
                    block.split('\n\n').map((p, pIdx) => <p key={`${bIdx}-${pIdx}`}>{p}</p>),
                  )}
                </section>
              ))}
            </div>
          )}

          {endCard && (
            <ReaderEndCard
              endCard={endCard}
              theme="noir"
              onSelectPiece={onSelectPiece}
              onClose={onClose}
            />
          )}
        </div>
      </div>
    );
  }

  if (!slide) return null;

  const extra =
    hasEssay || (isLast && endCard) ? (
      <>
        {hasEssay && (
          <button
            type="button"
            onClick={() => setReadingEssay(true)}
            className="inline-flex items-center gap-2 rounded-lg border border-gold/40 bg-gold/10 px-4 py-2 text-xs font-medium text-gold hover:bg-gold/20 transition-colors"
          >
            <BookOpen size={15} />
            Leer ensayo completo
          </button>
        )}
        {isLast && endCard && (
          <ReaderEndCard
            endCard={endCard}
            theme="noir"
            onSelectPiece={onSelectPiece}
            onClose={onClose}
          />
        )}
      </>
    ) : undefined;

  return (
    <div
      className="flex-1 min-h-0 flex flex-col bg-[#0b0d10] text-[#e7e5df]"
      onTouchStart={(e) => {
        touchStartX.current = e.changedTouches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const dx = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
        touchStartX.current = null;
        if (dx > 55 && safeIdx > 0) {
          setZoomed(false);
          onChangeSlide(safeIdx - 1);
        } else if (dx < -55 && safeIdx < slides.length - 1) {
          setZoomed(false);
          onChangeSlide(safeIdx + 1);
        }
      }}
    >
      <div
        ref={scrollContainerRef}
        className="flex-1 min-h-0 overflow-y-auto flex flex-col px-4 py-5 sm:px-8"
      >
        <div className="m-auto w-full flex flex-col items-center">
          {/* Escenario visual central */}
          {slide.kind === 'editorial' && (
            <Lamina
              extra={extra}
              stage={
                <article className="w-full max-w-2xl mx-auto border-y-4 border-double border-stone-700 bg-stone-100 px-6 py-10 text-stone-900 sm:px-12 sm:py-8">
                  <p className="font-mono text-xs uppercase tracking-widest">{slide.title}</p>
                  <h3 className="my-6 font-serif text-3xl leading-tight sm:text-5xl">
                    {slide.headline}
                  </h3>
                  <p className="border-t border-stone-400 pt-4 text-lg">{slide.question}</p>
                </article>
              }
            />
          )}
          {slide.kind === 'image' && (
            <Lamina
              extra={extra}
              stage={
                <div className="relative w-full overflow-hidden rounded-xl border border-white/10 bg-black flex items-center justify-center">
                  <img
                    src={slide.src}
                    alt={slide.alt}
                    onClick={() => setZoomed((z) => !z)}
                    className={`w-full transition-transform duration-300 cursor-pointer ${
                      zoomed
                        ? 'max-h-[75vh] lg:max-h-[calc(100dvh-230px)] object-contain scale-[1.35]'
                        : 'max-h-[54vh] lg:max-h-[calc(100dvh-230px)] object-contain'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setZoomed((z) => !z)}
                    className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/75 px-3 py-1.5 text-[11px] font-mono text-zinc-200 hover:border-gold hover:text-gold transition-colors"
                    aria-label={zoomed ? 'Reducir imagen' : 'Ampliar imagen'}
                  >
                    {zoomed ? <Minimize2 size={13} /> : <Maximize2 size={13} />}
                    <span>{zoomed ? 'Ajustar' : 'Ampliar'}</span>
                  </button>
                </div>
              }
              text={
                <>
                  {slide.kicker && (
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan">
                      {slide.kicker}
                    </p>
                  )}
                  <h3 className="mt-1 font-heading text-2xl sm:text-3xl text-gold">
                    {slide.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base text-zinc-200 leading-relaxed">
                    {slide.caption}
                  </p>
                  {slide.footnote && (
                    <p className="mt-2 font-mono text-[11px] text-zinc-500">{slide.footnote}</p>
                  )}
                </>
              }
            />
          )}

          {slide.kind === 'milvueltas-scene' && (
            <Lamina
              extra={extra}
              stage={
                <div className="w-full min-h-[340px] sm:min-h-[min(400px,calc(100dvh-240px))] rounded-xl border border-white/10 bg-[#0e1116] px-5 py-8 sm:px-10 sm:py-6 flex items-center justify-center">
                  <SceneRenderer key={`${slide.id}-${safeIdx}`} scene={slide.scene} />
                </div>
              }
            />
          )}

          {slide.kind === 'dedo-scene' && (
            <Lamina
              extra={extra}
              stage={<DedoVisualStage variant={slide.visualVariant} />}
              text={
                <>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan">
                    {slide.kicker}
                  </p>
                  <h3 className="mt-1 font-heading text-xl sm:text-2xl text-gold">
                    {slide.headline}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-zinc-300 leading-relaxed">
                    {slide.detail}
                  </p>
                </>
              }
            />
          )}

          {slide.kind === 'gag-stage' && (
            <Lamina
              extra={extra}
              stage={
                <div className="w-full max-w-2xl rounded-xl border border-white/10 bg-[#0e1219] p-4 sm:p-6">
                  <GagVisualStage key={slide.id} gagId={slide.gagId} />
                </div>
              }
              text={
                <>
                  <h3 className="font-heading text-xl sm:text-2xl text-gold">
                    {slide.headline}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-zinc-300 leading-relaxed">
                    {slide.caption}
                  </p>
                </>
              }
            />
          )}

          {slide.kind === 'video-showcase' && (
            <VideoShowcaseStage key={slide.id} slide={slide} extra={extra} />
          )}

          {slide.kind === 'before-after-gallery' && (
            <BeforeAfterGalleryStage key={slide.id} slide={slide} extra={extra} />
          )}
        </div>
      </div>

      {/* Navegador de láminas */}
      <nav
        aria-label="Navegación del recorrido visual"
        className="shrink-0 w-full px-4 py-3 sm:px-8 border-t border-white/10 flex items-center justify-between gap-3"
      >
        <button
          type="button"
          disabled={safeIdx === 0}
          onClick={() => {
            setZoomed(false);
            onChangeSlide(safeIdx - 1);
          }}
          className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-4 py-2 text-xs sm:text-sm font-medium text-zinc-200 hover:border-cyan hover:text-cyan disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
        >
          <ArrowLeft size={16} />
          Anterior
        </button>

        <div className="flex items-center gap-1.5" aria-label="Progreso de láminas">
          {slides.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              aria-label={`Ir a lámina ${idx + 1}: ${item.title}`}
              onClick={() => {
                setZoomed(false);
                onChangeSlide(idx);
              }}
              className={`h-2 rounded-full transition-all ${
                idx === safeIdx ? 'w-6 bg-gold' : 'w-2 bg-white/25 hover:bg-white/50'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          disabled={isLast}
          onClick={() => {
            setZoomed(false);
            onChangeSlide(safeIdx + 1);
          }}
          className="inline-flex items-center gap-2 rounded-lg bg-gold px-4 py-2 text-xs sm:text-sm font-bold text-black hover:brightness-110 disabled:opacity-35 disabled:cursor-not-allowed transition-all"
        >
          Siguiente
          <ArrowRight size={16} />
        </button>
      </nav>
    </div>
  );
}
