import { useState } from 'react';
import { MessageSquareQuote } from 'lucide-react';

export interface AuthorNoteOption {
  id: string;
  label: string;
  revealNote?: string;
}

interface AuthorNotesProps {
  question: string;
  options: AuthorNoteOption[];
  theme?: 'paper' | 'noir';
  compact?: boolean;
}

/** Pregunta con respuestas del autor: elegir una abre su nota. No cuenta ni guarda votos. */
export default function AuthorNotes({
  question,
  options,
  theme = 'noir',
  compact = false,
}: AuthorNotesProps) {
  const [openId, setOpenId] = useState<string | null>(null);
  const isPaper = theme === 'paper';

  return (
    <div className={compact ? 'space-y-2' : 'space-y-3'}>
      <p className={`text-sm font-semibold ${isPaper ? 'text-[#1b1917]' : 'text-white'}`}>
        {question}
      </p>

      <div className={compact ? 'space-y-1.5' : 'space-y-2'}>
        {options.map((option) => {
          const open = openId === option.id;
          return (
            <div key={option.id}>
              <button
                type="button"
                aria-expanded={open}
                onClick={() => setOpenId(open ? null : option.id)}
                className={`w-full rounded-lg border text-left transition-colors ${
                  compact ? 'px-3.5 py-2 text-xs sm:text-[13px] leading-snug' : 'px-4 py-2.5 text-xs sm:text-sm'
                } ${
                  open
                    ? 'border-cyan bg-cyan/10 font-semibold'
                    : isPaper
                      ? 'border-black/15 bg-white/60 text-[#1b1917] hover:border-black/35'
                      : 'border-white/10 bg-black/35 text-zinc-200 hover:border-white/30'
                }`}
              >
                {option.label}
              </button>
              {open && option.revealNote && (
                <div
                  className={`mt-2 rounded-lg border p-3 text-xs sm:text-sm leading-relaxed flex items-start gap-2.5 ${
                    isPaper
                      ? 'border-[#b39559]/40 bg-[#e4dac5] text-[#2c2720]'
                      : 'border-gold/30 bg-gold/10 text-zinc-200'
                  }`}
                >
                  <MessageSquareQuote
                    size={16}
                    className={`shrink-0 mt-0.5 ${isPaper ? 'text-[#8a5d00]' : 'text-gold'}`}
                  />
                  <p>{option.revealNote}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
