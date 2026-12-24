import { useEffect, useState } from 'react';
import { Check, MessageSquareQuote } from 'lucide-react';
import {
  fetchPollResultsRemote,
  getPollTotals,
  getPollVote,
  submitPollVoteRemote,
} from '../lib/communityStore';
import { trackPortalEvent } from '../lib/portalAnalytics';

export interface InteractivePollOption {
  id: string;
  label: string;
  revealNote?: string;
}

interface InteractivePollProps {
  pollId: string;
  question: string;
  options: InteractivePollOption[];
  theme?: 'paper' | 'noir';
  compact?: boolean;
}

export default function InteractivePoll({
  pollId,
  question,
  options,
  theme = 'noir',
  compact = false,
}: InteractivePollProps) {
  const optionIdsKey = options.map((o) => o.id).join('|');
  const [votedId, setVotedId] = useState<string | null>(() => getPollVote(pollId));
  const [totals, setTotals] = useState<Record<string, number>>(() =>
    getPollTotals(
      pollId,
      options.map((o) => o.id),
    ),
  );
  const [synced, setSynced] = useState(false);

  useEffect(() => {
    let active = true;
    const ids = optionIdsKey ? optionIdsKey.split('|') : [];
    setVotedId(getPollVote(pollId));
    fetchPollResultsRemote(pollId, ids).then((nextTotals) => {
      if (active) setTotals(nextTotals);
    });
    return () => {
      active = false;
    };
  }, [pollId, optionIdsKey]);

  const totalVotes = Object.values(totals).reduce((sum, count) => sum + count, 0) || 1;
  const isPaper = theme === 'paper';
  const selectedOption = options.find((o) => o.id === votedId);

  const handleVote = async (optionId: string) => {
    const ids = options.map((o) => o.id);
    setVotedId(optionId);
    trackPortalEvent('poll_vote', {
      pieceId: pollId,
      meta: { optionId },
    });
    const result = await submitPollVoteRemote(pollId, optionId, ids);
    setTotals(result.totals);
    setSynced(result.synced);
  };

  return (
    <div className={compact ? 'space-y-2.5' : 'space-y-3'}>
      <p
        className={`text-sm font-semibold ${
          isPaper ? 'text-[#1b1917]' : 'text-white'
        }`}
      >
        {question}
      </p>

      <div className="space-y-2">
        {options.map((option) => {
          const count = totals[option.id] ?? 0;
          const pct = Math.round((count / totalVotes) * 100);
          const selected = votedId === option.id;
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => void handleVote(option.id)}
              className={`relative w-full overflow-hidden rounded-lg border px-4 py-2.5 text-left text-xs sm:text-sm transition-colors ${
                selected
                  ? 'border-cyan bg-cyan/10 font-semibold'
                  : isPaper
                    ? 'border-black/15 bg-white/60 text-[#1b1917] hover:border-black/35'
                    : 'border-white/10 bg-black/35 text-zinc-200 hover:border-white/30'
              }`}
            >
              {votedId && (
                <span
                  className={`pointer-events-none absolute inset-y-0 left-0 transition-all duration-300 ${
                    selected
                      ? 'bg-cyan/20'
                      : isPaper
                        ? 'bg-black/5'
                        : 'bg-white/[0.06]'
                  }`}
                  style={{ width: `${pct}%` }}
                  aria-hidden="true"
                />
              )}
              <span className="relative flex items-center justify-between gap-3">
                <span className="flex items-center gap-2">
                  {selected && <Check size={14} className="text-cyan shrink-0" />}
                  <span>{option.label}</span>
                </span>
                {votedId && <span className="font-mono text-xs shrink-0 text-gold">{pct}%</span>}
              </span>
            </button>
          );
        })}
      </div>

      {votedId && (
        <div className="space-y-2 pt-1">
          {selectedOption?.revealNote && (
            <div
              className={`rounded-lg border p-3 text-xs sm:text-sm leading-relaxed flex items-start gap-2.5 ${
                isPaper
                  ? 'border-[#b39559]/40 bg-[#e4dac5] text-[#2c2720]'
                  : 'border-gold/30 bg-gold/10 text-zinc-200'
              }`}
            >
              <MessageSquareQuote
                size={16}
                className={isPaper ? 'text-[#8a5d00] shrink-0 mt-0.5' : 'text-gold shrink-0 mt-0.5'}
              />
              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-gold block">
                  Nota desbloqueada del autor
                </span>
                <p className="mt-0.5">{selectedOption.revealNote}</p>
              </div>
            </div>
          )}
          <p className={`font-mono text-[11px] ${isPaper ? 'text-[#575249]' : 'text-zinc-400'}`}>
            {synced
              ? 'Voto registrado en vivo en el portal. Puedes cambiar tu elección en cualquier momento.'
              : 'Voto guardado. Puedes cambiar tu elección cuando quieras.'}
          </p>
        </div>
      )}
    </div>
  );
}
