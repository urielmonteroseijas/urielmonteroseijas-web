import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import type { ReaderEndCard as ReaderEndCardType } from '../../data/readerTypes';
import { SHOWRUNNER_STRIPE_URL } from '../../data/siteConfig';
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
      onClose={onClose}
    />
  );
}

function FeniciaEndInteractive({
  endCard,
  isPaper,
  cardSurface,
  mutedText,
  onSelectPiece,
  onClose,
}: {
  endCard: Extract<ReaderEndCardType, { kind: 'fenicia-preview' }>;
  isPaper: boolean;
  cardSurface: string;
  mutedText: string;
  onSelectPiece?: (pieceId: string) => void;
  onClose: () => void;
}) {
  const [pactoChoice, setPactoChoice] = useState<'money' | 'free' | null>(null);

  const handleBackMoney = () => {
    trackPortalEvent('pilot_back_money', {
      pieceId: 'la-pequena-fenicia',
      meta: { hasStripeLink: Boolean(SHOWRUNNER_STRIPE_URL), step: 'reveal_confession' },
    });
    setPactoChoice('money');
  };

  const handleVoteFree = () => {
    trackPortalEvent('pilot_vote_free', {
      pieceId: 'la-pequena-fenicia',
    });
    setPactoChoice('free');
  };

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

      {/* Pacto ShowRunner: sinceridad radical sobre proyectos abiertos */}
      <div
        className={`rounded-xl border p-4 sm:p-5 space-y-3.5 ${
          isPaper
            ? 'border-[#c8bc9e] bg-[#f6f1e5]'
            : 'border-cyan/30 bg-[#0d1118]'
        }`}
      >
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan font-semibold">
          Pacto ShowRunner · Temporada de pilotos
        </p>
        <p className="text-sm sm:text-base leading-relaxed">
          Me cuesta horrores terminar una novela salvo que nos encierren en una pandemia. De esa incapacidad para atarme a un único proyecto nació este formato: publico el piloto gratis en Internet y,{' '}
          <strong>si gusta y me dan dinero, la termino… o no.</strong>
        </p>

        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          {SHOWRUNNER_STRIPE_URL && (
            <button
              type="button"
              onClick={handleBackMoney}
              className="inline-flex items-center gap-2 rounded-lg bg-gold px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-black hover:brightness-110 transition-all"
            >
              Meter dinero para que la termine
              <ArrowRight size={14} />
            </button>
          )}
          <button
            type="button"
            onClick={handleVoteFree}
            className={`inline-flex items-center rounded-lg border px-3.5 py-2.5 text-xs font-medium transition-colors ${
              isPaper
                ? 'border-[#1b1917]/25 text-[#1b1917] hover:bg-black/5'
                : 'border-white/20 text-zinc-200 hover:border-cyan hover:text-cyan'
            }`}
          >
            Me gusta, pero no suelto un euro
          </button>
        </div>

        {pactoChoice === 'money' && (
          <div
            className={`rounded-lg border p-3.5 sm:p-4 text-xs sm:text-sm leading-relaxed space-y-3 ${
              isPaper
                ? 'border-[#b9a982] bg-[#ebe2ce] text-[#1c1917]'
                : 'border-gold/35 bg-gold/10 text-zinc-100'
            }`}
          >
            {SHOWRUNNER_STRIPE_URL ? (
              <>
                <p>
                  <strong>Confesión administrativa:</strong> me llegué a crear la cuenta de Stripe, pero me daba tal pereza pelearme con los formularios que el enlace de pago me lo ha tenido que configurar el asistente. Si quieres meter unos euros para que este piloto suba en la cola (sin promesa ante notario; de momento está en modo pruebas para ver si el invento pita), la ventanilla es tuya.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-0.5">
                  <a
                    href={SHOWRUNNER_STRIPE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackPortalEvent('pilot_back_money', {
                        pieceId: 'la-pequena-fenicia',
                        meta: { hasStripeLink: true, step: 'open_stripe_link' },
                      })
                    }
                    className="inline-flex items-center gap-2 rounded-lg bg-gold px-4 py-2 text-xs font-bold uppercase tracking-wider text-black hover:brightness-110 transition-all"
                  >
                    Abrir pasarela de Stripe
                    <ExternalLink size={13} />
                  </a>
                  <Link
                    to="/novelas"
                    onClick={onClose}
                    className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-gold font-bold underline underline-offset-4"
                  >
                    O ir sobre seguro con las 4 novelas de pandemia →
                  </Link>
                </div>
              </>
            ) : (
              <>
                <p>
                  <strong>Confesión administrativa:</strong> me llegué a crear la cuenta de Stripe, pero soy tan vago para el papeleo que todavía no he configurado ni el enlace de pago. Mientras me digno a activarlo, la vía oficial para financiar que termine este piloto es comprarte una de las cuatro novelas que sí acabé en pandemia.
                </p>
                <Link
                  to="/novelas"
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-gold font-bold underline underline-offset-4"
                >
                  Ver las 4 novelas terminadas en Amazon →
                </Link>
              </>
            )}
          </div>
        )}

        {pactoChoice === 'free' && (
          <p className={`text-xs sm:text-sm leading-relaxed ${mutedText}`}>
            Anotado. Tu entusiasmo moral no paga las infusiones, pero queda registrado en el marcador para cuando decida a qué historia meterle mano… si no se me cruza otra antes.
          </p>
        )}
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
