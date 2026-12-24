import { useRef, useState } from 'react';
import { Headphones, Pause, Play } from 'lucide-react';
import type { AudioReaderPayload, ReaderEndCard as ReaderEndCardType } from '../../data/readerTypes';
import ReaderEndCard from './ReaderEndCard';

interface ReaderAudioModeProps {
  title: string;
  payload: AudioReaderPayload;
  endCard?: ReaderEndCardType;
  onSelectPiece?: (pieceId: string) => void;
  onClose: () => void;
}

function parseTimecode(value: string): number {
  return value.split(':').reduce((acc, part) => acc * 60 + Number(part || 0), 0);
}

function formatSeconds(secs: number): string {
  const safe = Math.max(0, Math.floor(secs));
  const mins = Math.floor(safe / 60);
  const rem = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

export default function ReaderAudioMode({
  title,
  payload,
  endCard,
  onSelectPiece,
  onClose,
}: ReaderAudioModeProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [rate, setRate] = useState<1 | 1.25>(1);

  const togglePlay = () => {
    const el = audioRef.current;
    if (!el) return;
    if (el.paused) {
      void el.play();
    } else {
      el.pause();
    }
  };

  const toggleRate = () => {
    const next: 1 | 1.25 = rate === 1 ? 1.25 : 1;
    setRate(next);
    if (audioRef.current) {
      audioRef.current.playbackRate = next;
    }
  };

  const seekTo = (secs: number) => {
    if (!audioRef.current) return;
    audioRef.current.currentTime = secs;
    setCurrentTime(secs);
  };

  return (
    <div className="flex-1 overflow-y-auto bg-[#0d1015] text-[#e7e5df] px-5 py-8 sm:px-10">
      <div className="mx-auto max-w-2xl space-y-6">
        <div className="rounded-xl border border-gold/30 bg-[#141821] p-6">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-cyan">
            <Headphones size={14} />
            <span>Audio real · {payload.durationLabel}</span>
          </div>
          <h3 className="mt-2 font-heading text-2xl text-gold">{title}</h3>
          {payload.subtitle && (
            <p className="mt-1 text-sm text-zinc-400">{payload.subtitle}</p>
          )}

          <audio
            ref={audioRef}
            src={payload.src}
            preload="metadata"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onEnded={() => setPlaying(false)}
            onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
            onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
          />

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={togglePlay}
              className="inline-flex items-center gap-2 rounded-lg bg-gold px-4 py-2 text-xs font-bold uppercase tracking-wider text-black hover:brightness-110 transition-all"
            >
              {playing ? <Pause size={15} /> : <Play size={15} />}
              {playing ? 'Pausar' : 'Escuchar'}
            </button>

            <input
              type="range"
              min={0}
              max={duration || 100}
              value={Math.min(currentTime, duration || 100)}
              onChange={(e) => seekTo(Number(e.target.value))}
              aria-label="Progreso del audio"
              className="flex-1 min-w-[140px] accent-[#D4AF37]"
            />

            <span className="font-mono text-xs text-zinc-400 tabular-nums">
              {formatSeconds(currentTime)} / {duration ? formatSeconds(duration) : payload.durationLabel}
            </span>

            <button
              type="button"
              onClick={toggleRate}
              className="rounded border border-white/15 px-2.5 py-1 font-mono text-xs text-zinc-300 hover:border-cyan hover:text-cyan transition-colors"
            >
              {rate}x
            </button>
          </div>
        </div>

        {payload.transcript && payload.transcript.length > 0 && (
          <div className="space-y-3">
            <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">
              Transcripción
            </h4>
            {payload.transcript.map((entry, idx) => {
              const start = parseTimecode(entry.time);
              const nextStart = payload.transcript?.[idx + 1]
                ? parseTimecode(payload.transcript[idx + 1].time)
                : Number.POSITIVE_INFINITY;
              const active = currentTime > 0 && currentTime >= start && currentTime < nextStart;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => seekTo(start)}
                  className={`block w-full rounded-lg border p-3.5 text-left transition-colors ${
                    active
                      ? 'border-cyan/60 bg-cyan/10 text-white'
                      : 'border-white/10 bg-white/[0.02] text-zinc-300 hover:border-white/25'
                  }`}
                >
                  <span className="font-mono text-[11px] text-gold">
                    {entry.time}
                    {entry.speaker ? ` · ${entry.speaker}` : ''}
                  </span>
                  <p className="mt-1 text-sm leading-relaxed">{entry.line}</p>
                </button>
              );
            })}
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
