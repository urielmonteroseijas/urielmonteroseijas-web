import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';

export interface DossierMotionBeat {
  id: string;
  year: string;
  code: string;
  headline: string;
  typewriterLine: string;
  stamp?: string;
  nodes?: Array<{ label: string; sub?: string; tone?: 'gold' | 'cyan' | 'red' | 'muted' }>;
  metrics?: Array<{ label: string; value: string }>;
}

export interface DossierMotionPayload {
  dossierCode: string;
  classification: string;
  videoBgSrc?: string;
  audioVoiceSrc?: string;
  beats: DossierMotionBeat[];
}

interface DossierMotionStageProps {
  payload: DossierMotionPayload;
  compact?: boolean;
}

// Síntesis ligera de teclado mecánico Olivetti + timbre de retorno de carro vía Web Audio API
function playOlivettiKey(ctx: AudioContext | null) {
  if (!ctx || ctx.state !== 'running') return;
  try {
    const now = ctx.currentTime;
    const bufferSize = Math.floor(ctx.sampleRate * 0.025);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.28));
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1800 + Math.random() * 700;
    filter.Q.value = 2.2;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.09, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.024);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);
  } catch {
    // Ignore audio context issues
  }
}

function playCarriageBell(ctx: AudioContext | null) {
  if (!ctx || ctx.state !== 'running') return;
  try {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(2480, now);
    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.42);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.45);
  } catch {
    // Ignore audio context issues
  }
}

export default function DossierMotionStage({ payload, compact = false }: DossierMotionStageProps) {
  const { beats } = payload;
  const [beatIndex, setBeatIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [soundOn, setSoundOn] = useState(false);
  const [typedText, setTypedText] = useState('');
  const audioCtxRef = useRef<AudioContext | null>(null);

  const activeBeat = beats[beatIndex] ?? beats[0];

  const ensureAudioContext = useCallback(() => {
    if (!audioCtxRef.current && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        audioCtxRef.current = new AudioCtx();
      }
    }
    if (audioCtxRef.current && audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume().catch(() => {});
    }
  }, []);

  const toggleSound = () => {
    const next = !soundOn;
    if (next) ensureAudioContext();
    setSoundOn(next);
  };

  // Efecto máquina de escribir Olivetti sincronizado por fase
  useEffect(() => {
    const full = activeBeat.typewriterLine;
    setTypedText('');
    let cursor = 0;

    if (soundOn) {
      playCarriageBell(audioCtxRef.current);
    }

    const interval = window.setInterval(() => {
      cursor += 1;
      setTypedText(full.slice(0, cursor));
      if (soundOn && cursor % 2 === 1 && full[cursor - 1] !== ' ') {
        playOlivettiKey(audioCtxRef.current);
      }
      if (cursor >= full.length) {
        window.clearInterval(interval);
      }
    }, 34);

    return () => window.clearInterval(interval);
  }, [activeBeat.id, activeBeat.typewriterLine, soundOn]);

  // Avance automático entre fases cuando está en reproducción
  useEffect(() => {
    if (!playing || beats.length <= 1) return;
    const timer = window.setTimeout(() => {
      setBeatIndex((prev) => (prev + 1) % beats.length);
    }, 7500);
    return () => window.clearTimeout(timer);
  }, [beatIndex, playing, beats.length]);

  useEffect(() => {
    return () => {
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  return (
    <div
      className={`relative w-full overflow-hidden bg-[#090a0d] text-[#e6e1d6] select-none flex flex-col justify-between ${
        compact
          ? 'rounded-xl border border-gold/30 p-3.5 min-h-[290px]'
          : 'h-[42vh] sm:h-[46vh] lg:h-full p-5 sm:p-8 border-b lg:border-b-0 lg:border-r border-white/10'
      }`}
    >
      {/* Fondo: vídeo opcional de la Olivetti en bucle o atmósfera de archivo clasificado */}
      {payload.videoBgSrc ? (
        <video
          src={payload.videoBgSrc}
          autoPlay
          loop
          muted
          playsInline
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30 grayscale contrast-125"
        />
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(212,175,55,0.12),transparent_55%),radial-gradient(circle_at_75%_80%,rgba(0,229,255,0.08),transparent_55%)]"
        />
      )}

      {/* Cuadrícula de archivo + grano fílmico */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.25) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />
      <div className="pointer-events-none absolute inset-0 film-grain opacity-35" />

      {/* Cabecera del expediente */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.26em] text-gold font-bold truncate">
            {payload.dossierCode}
          </p>
          <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-500 truncate">
            {payload.classification}
          </p>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={toggleSound}
            title={soundOn ? 'Silenciar teclado Olivetti' : 'Activar sonido mecánico Olivetti'}
            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider transition-colors ${
              soundOn
                ? 'border-gold bg-gold/15 text-gold'
                : 'border-white/15 bg-black/50 text-zinc-400 hover:text-white'
            }`}
          >
            {soundOn ? <Volume2 size={11} /> : <VolumeX size={11} />}
            {!compact && <span>{soundOn ? 'Olivetti ON' : 'Sonido'}</span>}
          </button>

          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? 'Pausar secuencia' : 'Reproducir secuencia'}
            className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-black/50 text-zinc-300 hover:border-cyan hover:text-cyan transition-colors"
          >
            {playing ? <Pause size={12} /> : <Play size={12} />}
          </button>

          {!compact && (
            <button
              type="button"
              onClick={() => {
                setBeatIndex(0);
                setPlaying(true);
              }}
              aria-label="Reiniciar expediente"
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-black/50 text-zinc-400 hover:border-gold hover:text-gold transition-colors"
            >
              <RotateCcw size={12} />
            </button>
          )}
        </div>
      </div>

      {/* Centro: Folio mecanografiado Olivetti + Motion Graphics de nodos/cifras */}
      <div className="relative z-10 my-auto py-3">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeBeat.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="space-y-4"
          >
            {/* Hoja de papel mecanografiada emergiendo del rodillo */}
            <div className="relative rounded-xl border border-gold/30 bg-[#12110e]/90 backdrop-blur-md p-4 sm:p-5 shadow-[0_14px_40px_rgba(0,0,0,0.65)]">
              <div className="flex items-center justify-between gap-2 pb-2.5 mb-3 border-b border-white/10">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-cyan">
                  {activeBeat.code}
                </span>
                <span className="font-display text-lg sm:text-xl tracking-wider text-gold">
                  {activeBeat.year}
                </span>
              </div>

              <h3 className={`font-heading text-white leading-snug ${compact ? 'text-base' : 'text-xl sm:text-2xl'}`}>
                {activeBeat.headline}
              </h3>

              {/* Línea mecanografiada en tiempo real con cursor parpadeante */}
              <p className={`mt-2.5 font-mono text-zinc-300 leading-relaxed ${compact ? 'text-[11px] min-h-[3.2rem]' : 'text-xs sm:text-[13px] min-h-[3.6rem]'}`}>
                {typedText}
                <span className="inline-block w-1.5 h-3.5 bg-gold ml-0.5 align-middle animate-pulse" />
              </p>

              {/* Sello animado de archivo */}
              {activeBeat.stamp && (
                <motion.div
                  initial={{ scale: 1.5, opacity: 0, rotate: -12 }}
                  animate={{ scale: 1, opacity: 0.92, rotate: -6 }}
                  transition={{ delay: 0.45, duration: 0.25, ease: 'easeOut' }}
                  className="mt-3 inline-block rounded border-2 border-red-500/75 px-2.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.24em] text-red-400"
                >
                  {activeBeat.stamp}
                </motion.div>
              )}
            </div>

            {/* Diagrama animado de cadena de poder o métricas */}
            {!compact && activeBeat.nodes && activeBeat.nodes.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {activeBeat.nodes.map((node, i) => (
                  <motion.div
                    key={node.label}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + i * 0.14, duration: 0.3 }}
                    className={`rounded-lg border p-2.5 backdrop-blur-sm ${
                      node.tone === 'gold'
                        ? 'border-gold/50 bg-gold/10'
                        : node.tone === 'cyan'
                          ? 'border-cyan/45 bg-cyan/10'
                          : node.tone === 'red'
                            ? 'border-red-500/45 bg-red-500/10'
                            : 'border-white/15 bg-black/50'
                    }`}
                  >
                    <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-white font-bold leading-tight">
                      {node.label}
                    </p>
                    {node.sub && (
                      <p className="mt-1 font-mono text-[9px] text-zinc-400 leading-tight">
                        {node.sub}
                      </p>
                    )}
                  </motion.div>
                ))}
              </div>
            )}

            {!compact && activeBeat.metrics && activeBeat.metrics.length > 0 && (
              <div className="grid grid-cols-3 gap-2">
                {activeBeat.metrics.map((m, i) => (
                  <motion.div
                    key={m.label}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 + i * 0.12 }}
                    className="rounded-lg border border-white/10 bg-black/55 p-2.5 text-center"
                  >
                    <p className="font-display text-lg text-gold">{m.value}</p>
                    <p className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-zinc-400 mt-0.5">
                      {m.label}
                    </p>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Pie: Línea temporal interactiva de fases (1963 · 1965 · 1967 · 1971) */}
      <div className="relative z-10 pt-3 border-t border-white/10 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 flex-wrap">
          {beats.map((b, idx) => {
            const active = idx === beatIndex;
            return (
              <button
                key={b.id}
                type="button"
                onClick={() => {
                  setBeatIndex(idx);
                  setPlaying(false);
                }}
                className={`rounded-full border px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.16em] transition-all ${
                  active
                    ? 'border-gold bg-gold text-black font-bold'
                    : 'border-white/15 bg-black/45 text-zinc-400 hover:border-cyan/50 hover:text-white'
                }`}
              >
                {b.year}
              </button>
            );
          })}
        </div>

        <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-zinc-500 shrink-0">
          OLIVETTI · MOTION
        </span>
      </div>
    </div>
  );
}
