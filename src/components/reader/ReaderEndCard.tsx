import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import type { ReaderEndCard as ReaderEndCardType } from '../../data/readerTypes';
import { trackPortalEvent } from '../../lib/portalAnalytics';
import AuthorNotes from '../AuthorNotes';

interface ReaderEndCardProps {
  endCard: ReaderEndCardType;
  theme?: 'paper' | 'noir';
  onSelectPiece?: (pieceId: string) => void;
  onClose: () => void;
}

export default function ReaderEndCard({
  endCard,
  theme = 'noir',
  onSelectPiece,
  onClose,
}: ReaderEndCardProps) {
  const isPaper = theme === 'paper';
  const cardSurface = isPaper
    ? 'border-[#d6ccb8] bg-[#ebe3d3] text-[#1b1917]'
    : 'border-gold/30 bg-[#151820] text-[#e7e5df]';
  const mutedText = isPaper ? 'text-[#575249]' : 'text-zinc-400';

  if (endCard.kind === 'buy-book') {
    return (
      <section
        aria-label="Continuar leyendo la novela"
        className={`mt-10 rounded-xl border p-6 sm:p-7 ${cardSurface}`}
      >
        <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold font-semibold">
          {endCard.eyebrow}
        </span>
        <p className="mt-2.5 text-base sm:text-lg leading-relaxed font-medium">
          {endCard.hook}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <a
            href={endCard.buyUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackPortalEvent('amazon_click', {
                pieceId: endCard.detailPath.replace('/novelas/', ''),
                meta: { origin: 'reader-endcard' },
              })
            }
            className="inline-flex items-center gap-2 rounded-lg bg-gold px-5 py-2.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-black hover:brightness-110 transition-all"
          >
            {endCard.ctaLabel}
            <ExternalLink size={15} />
          </a>
          <Link
            to={endCard.detailPath}
            onClick={onClose}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-4 py-2.5 text-xs sm:text-sm font-medium transition-colors ${
              isPaper
                ? 'border-[#1b1917]/25 text-[#1b1917] hover:bg-black/5'
                : 'border-white/20 text-zinc-200 hover:border-cyan hover:text-cyan'
            }`}
          >
            Ver ficha completa
          </Link>
          {endCard.secondaryPieceId && endCard.secondaryLabel && onSelectPiece && (
            <button
              type="button"
              onClick={() => onSelectPiece(endCard.secondaryPieceId!)}
              className={`inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium underline underline-offset-4 ${
                isPaper ? 'text-[#8a5d00] hover:text-black' : 'text-cyan hover:text-white'
              }`}
            >
              {endCard.secondaryLabel}
              <ArrowRight size={14} />
            </button>
          )}
        </div>
      </section>
    );
  }

  if (endCard.kind === 'next-piece') {
    return (
      <section
        aria-label="Siguiente recomendación"
        className={`mt-8 rounded-xl border p-6 sm:p-7 ${cardSurface}`}
      >
        <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-cyan font-semibold">
          {endCard.eyebrow}
        </span>
        <h3
          className={`mt-2 font-heading text-2xl sm:text-3xl ${
            isPaper ? 'text-[#1b1917]' : 'text-gold'
          }`}
        >
          {endCard.title}
        </h3>
        <p className={`mt-2.5 text-sm sm:text-base leading-relaxed ${mutedText}`}>
          {endCard.description}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          {onSelectPiece && (
            <button
              type="button"
              onClick={() => onSelectPiece(endCard.targetPieceId)}
              className="inline-flex items-center gap-2 rounded-lg bg-gold px-5 py-2.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-black hover:brightness-110 transition-all"
            >
              {endCard.ctaLabel}
              <ArrowRight size={15} />
            </button>
          )}
          {endCard.secondaryPath && endCard.secondaryLabel && (
            <Link
              to={endCard.secondaryPath}
              onClick={onClose}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-4 py-2.5 text-xs sm:text-sm font-medium transition-colors ${
                isPaper
                  ? 'border-[#1b1917]/25 text-[#1b1917] hover:bg-black/5'
                  : 'border-white/20 text-zinc-200 hover:border-cyan hover:text-cyan'
              }`}
            >
              {endCard.secondaryLabel}
            </Link>
          )}
        </div>
      </section>
    );
  }

  return (
    <FeniciaEndInteractive
      endCard={endCard}
      isPaper={isPaper}
      cardSurface={cardSurface}
      mutedText={mutedText}
      onSelectPiece={onSelectPiece}
    />
  );
}

function FeniciaEndInteractive({
  endCard,
  isPaper,
  cardSurface,
  mutedText,
  onSelectPiece,
}: {
  endCard: Extract<ReaderEndCardType, { kind: 'fenicia-preview' }>;
  isPaper: boolean;
  cardSurface: string;
  mutedText: string;
  onSelectPiece?: (pieceId: string) => void;
}) {
  return (
    <section
      aria-label="Sigue en La Pequeña Fenicia"
      className={`mt-10 rounded-xl border p-6 sm:p-7 space-y-6 ${cardSurface}`}
    >
      <div>
        <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold font-semibold">
          {endCard.eyebrow}
        </span>
        <p className="mt-2 text-base leading-relaxed font-medium">{endCard.hook}</p>
      </div>

      <AuthorNotes
        question={endCard.notesQuestion}
        options={endCard.notesOptions}
        theme={isPaper ? 'paper' : 'noir'}
      />

      {onSelectPiece && (
        <div
          className={`pt-5 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
            isPaper ? 'border-black/10' : 'border-white/10'
          }`}
        >
          <div>
            <p className="text-sm font-semibold">
              Expediente I: «La Isla de la Libertad», 1963–1971
            </p>
            <p className={`text-xs ${mutedText}`}>El dossier completo, abierto y sin registro.</p>
          </div>
          <button
            type="button"
            onClick={() => onSelectPiece(endCard.bonusPieceId)}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-gold px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-black hover:brightness-110 transition-all shrink-0"
          >
            Leer Expediente I
            <ArrowRight size={14} />
          </button>
        </div>
      )}
    </section>
  );
}
