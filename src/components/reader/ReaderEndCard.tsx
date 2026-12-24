import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ExternalLink, LockOpen, Sparkles } from 'lucide-react';
import type { ReaderEndCard as ReaderEndCardType } from '../../data/readerTypes';
import { trackPortalEvent } from '../../lib/portalAnalytics';
import InteractivePoll from '../InteractivePoll';
import {
  isCompliceUnlocked,
  joinClubComplicesRemote,
} from '../../lib/communityStore';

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
  const [unlocked, setUnlocked] = useState(() => isCompliceUnlocked());
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleJoin = async (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitting(true);
    const res = await joinClubComplicesRemote(email, consent, 'reader-fenicia');
    setSubmitting(false);
    setFeedback(res.message);
    if (res.ok) {
      setUnlocked(true);
    }
  };

  return (
    <section
      aria-label="Participa en La Pequeña Fenicia"
      className={`mt-10 rounded-xl border p-6 sm:p-7 space-y-6 ${cardSurface}`}
    >
      <div>
        <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold font-semibold">
          {endCard.eyebrow}
        </span>
        <p className="mt-2 text-base leading-relaxed font-medium">{endCard.hook}</p>
      </div>

      <InteractivePoll
        pollId={endCard.pollId}
        question={endCard.pollQuestion}
        options={endCard.pollOptions}
        theme={isPaper ? 'paper' : 'noir'}
      />

      {/* Desbloqueo de Expediente I */}
      <div
        className={`pt-5 border-t ${
          isPaper ? 'border-black/10' : 'border-white/10'
        }`}
      >
        {unlocked ? (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-2.5">
              <LockOpen size={18} className="text-cyan shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold">
                  Expediente I («La Isla de la Libertad», 1963–1971) desbloqueado
                </p>
                <p className={`text-xs ${mutedText}`}>
                  {feedback || 'Ya puedes abrir el dossier desclasificado de la Costa del Sol.'}
                </p>
              </div>
            </div>
            {onSelectPiece && (
              <button
                type="button"
                onClick={() => onSelectPiece(endCard.bonusPieceId)}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-gold px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-black hover:brightness-110 transition-all shrink-0"
              >
                Leer Expediente I
                <ArrowRight size={14} />
              </button>
            )}
          </div>
        ) : (
          <form onSubmit={handleJoin} className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-gold">
              <Sparkles size={14} />
              <span>Club de Cómplices · Desbloquea el Expediente I ahora</span>
            </div>
            <p className={`text-xs sm:text-sm ${mutedText}`}>
              Deja tu correo para recibir los nuevos capítulos de La Pequeña Fenicia y abrir ahora el dossier de 1963–1971.
            </p>
            <div className="flex flex-col sm:flex-row gap-2.5">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@correo.com"
                className={`flex-1 rounded-lg border px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-cyan ${
                  isPaper
                    ? 'border-black/20 bg-white text-[#1b1917]'
                    : 'border-white/15 bg-black/50 text-white placeholder:text-zinc-500'
                }`}
              />
              <button
                type="submit"
                disabled={submitting}
                className="rounded-lg bg-gold px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-black hover:brightness-110 transition-all shrink-0 disabled:opacity-50"
              >
                {submitting ? 'Guardando...' : 'Desbloquear'}
              </button>
            </div>
            <label className={`flex items-start gap-2 text-xs cursor-pointer ${mutedText}`}>
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-0.5 accent-[#D4AF37]"
              />
              <span>Acepto recibir capítulos y avisos puntuales de Uriel Montero Seijas.</span>
            </label>
            {feedback && (
              <p className="text-xs text-red-400 flex items-center gap-1.5" role="status">
                <CheckCircle2 size={14} />
                {feedback}
              </p>
            )}
          </form>
        )}
      </div>
    </section>
  );
}
