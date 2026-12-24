import { useEffect, useMemo, useRef } from 'react';
import { ArrowLeft, ArrowRight, BookmarkCheck, Headphones } from 'lucide-react';
import type { ReaderEndCard as ReaderEndCardType, TextReaderPayload } from '../../data/readerTypes';
import ReaderEndCard from './ReaderEndCard';
import { flattenTextPages } from './textPagination';

interface ReaderTextModeProps {
  payload: TextReaderPayload;
  theme: 'paper' | 'noir';
  fontSize: number;
  currentPage: number;
  resumedFromSaved: boolean;
  onChangePage: (index: number) => void;
  endCard?: ReaderEndCardType;
  onSelectPiece?: (pieceId: string) => void;
  onClose: () => void;
}

export default function ReaderTextMode({
  payload,
  theme,
  fontSize,
  currentPage,
  resumedFromSaved,
  onChangePage,
  endCard,
  onSelectPiece,
  onClose,
}: ReaderTextModeProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const pages = useMemo(() => flattenTextPages(payload), [payload]);
  const safeIdx = Math.max(0, Math.min(pages.length - 1, currentPage));
  const active = pages[safeIdx];

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0, behavior: 'auto' });
  }, [safeIdx]);

  if (!active) {
    return (
      <div className="p-8 text-center text-sm text-zinc-400">
        No hay páginas de lectura disponibles todavía para esta pieza.
      </div>
    );
  }

  const isPaper = theme === 'paper';
  const isLastPage = safeIdx === pages.length - 1;
  const paragraphs = active.body.split('\n\n').filter(Boolean);

  return (
    <div
      ref={scrollRef}
      className={`flex-1 overflow-y-auto px-5 py-7 sm:px-10 sm:py-10 transition-colors duration-200 ${
        isPaper ? 'bg-[#f3eee3] text-[#1b1917]' : 'bg-[#111317] text-[#e7e5df]'
      }`}
    >
      <div className="mx-auto w-full max-w-[62ch]">
        {resumedFromSaved && (
          <div
            className={`mb-5 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-mono ${
              isPaper
                ? 'border-[#b39559]/40 bg-[#e8dfcd] text-[#6d5119]'
                : 'border-gold/30 bg-gold/10 text-gold'
            }`}
          >
            <BookmarkCheck size={14} />
            <span>Retomado donde lo dejaste (pág. {safeIdx + 1})</span>
          </div>
        )}

        {payload.audioCompanion?.src && (
          <div
            className={`mb-6 rounded-lg border p-3.5 ${
              isPaper ? 'border-black/15 bg-black/[0.04]' : 'border-white/10 bg-white/[0.03]'
            }`}
          >
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider mb-2">
              <Headphones size={14} className={isPaper ? 'text-[#8a5d00]' : 'text-cyan'} />
              <span>
                {payload.audioCompanion.title} · {payload.audioCompanion.durationLabel}
              </span>
            </div>
            <audio controls preload="metadata" src={payload.audioCompanion.src} className="w-full" />
          </div>
        )}

        {/* Cabecera del capítulo */}
        <header className="mb-7">
          <p
            className={`font-mono text-[11px] uppercase tracking-[0.22em] ${
              isPaper ? 'text-[#7c580c]' : 'text-cyan'
            }`}
          >
            Capítulo {active.chapterIndex + 1} · Parte {active.pageInChapter}/{active.totalInChapter}
          </p>
          <h2
            className={`mt-1.5 font-heading text-2xl sm:text-3xl leading-tight ${
              isPaper ? 'text-[#1b1917]' : 'text-gold'
            }`}
          >
            {active.chapterTitle}
          </h2>
          {active.chapterSubtitle && (
            <p className={`mt-1 text-sm italic ${isPaper ? 'text-[#5c5549]' : 'text-zinc-400'}`}>
              {active.chapterSubtitle}
            </p>
          )}
        </header>

        {/* Epígrafe si inicia capítulo */}
        {active.epigraph && (
          <blockquote
            className={`mb-7 border-l-2 pl-4 italic text-sm sm:text-base ${
              isPaper
                ? 'border-[#b39559] text-[#433e36]'
                : 'border-gold/60 text-zinc-300'
            }`}
          >
            <p>{active.epigraph.quote}</p>
            {active.epigraph.author && (
              <footer className={`mt-1 text-xs not-italic ${isPaper ? 'text-[#6e675a]' : 'text-zinc-400'}`}>
                — {active.epigraph.author}
              </footer>
            )}
          </blockquote>
        )}

        {/* Prosa */}
        <div
          className="font-body space-y-5 leading-[1.78] tracking-[0.005em]"
          style={{ fontSize: `${fontSize}px` }}
        >
          {paragraphs.map((para, idx) =>
            para === '· · ·' ? (
              <p
                key={idx}
                className={`text-center tracking-[0.6em] py-2 ${
                  isPaper ? 'text-[#8c8374]' : 'text-zinc-500'
                }`}
              >
                · · ·
              </p>
            ) : (
              <p key={idx} className="text-pretty">
                {para}
              </p>
            ),
          )}
        </div>

        {/* Tarjeta de conversión / siguiente paso al terminar el extracto */}
        {isLastPage && endCard && (
          <ReaderEndCard
            endCard={endCard}
            theme={theme}
            onSelectPiece={onSelectPiece}
            onClose={onClose}
          />
        )}

        {/* Controles inferiores de página */}
        <nav
          aria-label="Navegación de páginas"
          className={`mt-10 pt-5 border-t flex items-center justify-between gap-4 ${
            isPaper ? 'border-black/10' : 'border-white/10'
          }`}
        >
          <button
            type="button"
            disabled={safeIdx === 0}
            onClick={() => onChangePage(safeIdx - 1)}
            className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-xs sm:text-sm font-medium transition-colors disabled:opacity-35 disabled:cursor-not-allowed ${
              isPaper
                ? 'border-black/20 text-[#1b1917] hover:bg-black/5'
                : 'border-white/15 text-zinc-200 hover:border-cyan hover:text-cyan'
            }`}
          >
            <ArrowLeft size={16} />
            Anterior
          </button>

          <span
            aria-live="polite"
            className={`font-mono text-xs ${isPaper ? 'text-[#5c5549]' : 'text-zinc-400'}`}
          >
            {safeIdx + 1} / {pages.length}
          </span>

          {!isLastPage ? (
            <button
              type="button"
              onClick={() => onChangePage(safeIdx + 1)}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs sm:text-sm font-bold transition-all ${
                isPaper
                  ? 'bg-[#1b1917] text-[#f3eee3] hover:bg-black'
                  : 'bg-gold text-black hover:brightness-110'
              }`}
            >
              Siguiente
              <ArrowRight size={16} />
            </button>
          ) : (
            <button
              type="button"
              onClick={onClose}
              className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-xs sm:text-sm font-medium transition-colors ${
                isPaper
                  ? 'border-black/25 text-[#1b1917] hover:bg-black/5'
                  : 'border-gold/40 text-gold hover:bg-gold/10'
              }`}
            >
              Cerrar lectura
            </button>
          )}
        </nav>
      </div>
    </div>
  );
}
