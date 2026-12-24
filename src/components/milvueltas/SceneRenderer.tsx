import { type ReactNode } from 'react';
import { motion } from 'framer-motion';
import type {
  Scene,
  StatementScene,
  PyramidsScene,
  BarsScene,
  StepsScene,
  CompareScene,
  QuoteScene,
  PyramidLayer,
} from '../../data/milVueltas';

/* ------------------------------------------------------------------ */
/* Utilidades                                                          */
/* ------------------------------------------------------------------ */

/** Convierte "texto *énfasis* texto" en palabras animables con énfasis dorado. */
function parseEmphasis(text: string): Array<{ word: string; strong: boolean }> {
  const out: Array<{ word: string; strong: boolean }> = [];
  let strong = false;
  text.split(/(\*)/).forEach((chunk) => {
    if (chunk === '*') {
      strong = !strong;
      return;
    }
    chunk
      .split(/\s+/)
      .filter(Boolean)
      .forEach((word) => out.push({ word, strong }));
  });
  return out;
}

function Kicker({ children }: { children?: ReactNode }) {
  if (!children) return null;
  return (
    <motion.span
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="inline-block font-mono text-[10px] uppercase tracking-[0.3em] text-gold font-bold border border-gold/40 rounded px-2 py-0.5"
    >
      {children}
    </motion.span>
  );
}

/* ------------------------------------------------------------------ */
/* Escena: statement                                                   */
/* ------------------------------------------------------------------ */

function StatementView({ scene }: { scene: StatementScene }) {
  const words = parseEmphasis(scene.text);
  return (
    <div className="flex flex-col items-center text-center gap-[3vh] max-w-3xl">
      <Kicker>{scene.kicker}</Kicker>
      <p className="font-heading font-bold leading-[1.2] text-white text-[clamp(1.35rem,4.6vh,2.6rem)]">
        {words.map((w, i) => (
          <span key={i}>
            <motion.span
              initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ delay: 0.15 + i * 0.07, duration: 0.45, ease: 'easeOut' }}
              className={`inline-block ${
                w.strong ? 'text-gold drop-shadow-[0_0_14px_rgba(212,175,55,0.45)]' : ''
              }`}
            >
              {w.word}
            </motion.span>
            {i < words.length - 1 ? ' ' : null}
          </span>
        ))}
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Escena: pirámides                                                   */
/* ------------------------------------------------------------------ */

const PY_W = 200;
const PY_H = 132;
const PY_TOP = 56; // anchura de la cara superior (pirámide truncada)

function layerPoints(i: number, n: number) {
  const y0 = (PY_H / n) * i;
  const y1 = (PY_H / n) * (i + 1);
  const wAt = (y: number) => PY_TOP + ((PY_W - PY_TOP) * y) / PY_H;
  const w0 = wAt(y0);
  const w1 = wAt(y1) - 1.5;
  const gap = 1.5;
  const ya = y0 + gap;
  const xa0 = (PY_W - w0) / 2;
  const xa1 = (PY_W + w0) / 2;
  const xb0 = (PY_W - w1) / 2;
  const xb1 = (PY_W + w1) / 2;
  return {
    points: `${xa0},${ya} ${xa1},${ya} ${xb1},${y1} ${xb0},${y1}`,
    cy: (ya + y1) / 2,
  };
}

function Pyramid({
  title,
  layers,
  baseDelay,
  accent,
}: {
  title: string;
  layers: PyramidLayer[];
  baseDelay: number;
  accent: 'cyan' | 'gold';
}) {
  const n = layers.length;
  const stroke = accent === 'cyan' ? '#00F0FF' : '#D4AF37';
  return (
    <div className="flex flex-col items-center gap-2 min-w-0">
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: baseDelay }}
        className={`font-mono text-xs uppercase tracking-[0.3em] font-bold ${
          accent === 'cyan' ? 'text-cyan' : 'text-gold'
        }`}
      >
        {title}
      </motion.span>
      <svg
        viewBox={`0 0 ${PY_W} ${PY_H}`}
        className="w-[min(36vw,42vh,300px)] h-auto overflow-visible"
        role="img"
        aria-label={`Pirámide ${title}: ${layers.map((l) => l.label).join(', ')}`}
      >
        {layers.map((layer, i) => {
          const { points, cy } = layerPoints(i, n);
          const eroded = layer.state === 'eroded';
          const delay = baseDelay + 0.15 + i * 0.18;
          return (
            <g key={layer.label}>
              <motion.polygon
                points={points}
                initial={{ opacity: 0, scaleY: 0.4 }}
                animate={{ opacity: eroded ? [0, 0.55, 0.22, 0.4] : 1, scaleY: 1 }}
                transition={{
                  delay,
                  duration: eroded ? 1.6 : 0.5,
                  ease: 'easeOut',
                  ...(eroded ? { repeat: Infinity, repeatType: 'reverse' as const, duration: 2.2 } : {}),
                }}
                style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                fill={eroded ? 'rgba(255,255,255,0.03)' : `${stroke}22`}
                stroke={eroded ? 'rgba(255,255,255,0.35)' : stroke}
                strokeWidth={eroded ? 0.8 : 1.2}
                strokeDasharray={eroded ? '3 3' : undefined}
              />
              <motion.text
                x={PY_W / 2}
                y={cy}
                textAnchor="middle"
                dominantBaseline="middle"
                initial={{ opacity: 0 }}
                animate={{ opacity: eroded ? 0.5 : 1 }}
                transition={{ delay: delay + 0.25 }}
                fill={eroded ? '#9CA3AF' : '#ffffff'}
                style={{ fontSize: 8, letterSpacing: '0.12em', fontFamily: 'JetBrains Mono, monospace', fontWeight: 700 }}
              >
                {layer.label.toUpperCase()}
              </motion.text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function PyramidsView({ scene }: { scene: PyramidsScene }) {
  return (
    <div className="flex flex-col items-center gap-[3vh]">
      <Kicker>{scene.kicker}</Kicker>
      <div className="flex items-end justify-center gap-[4vw]">
        <Pyramid title={scene.before.title} layers={scene.before.layers} baseDelay={0.1} accent="gold" />
        <motion.span
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.9 }}
          className="font-mono text-cyan text-2xl pb-[10vh]"
          aria-hidden="true"
        >
          →
        </motion.span>
        <Pyramid title={scene.after.title} layers={scene.after.layers} baseDelay={1.0} accent="cyan" />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Escena: barras                                                      */
/* ------------------------------------------------------------------ */

const toneBar: Record<string, string> = {
  cyan: 'from-cyan/80 to-cyan shadow-[0_0_14px_rgba(0,240,255,0.5)]',
  gold: 'from-gold/80 to-gold shadow-[0_0_14px_rgba(212,175,55,0.5)]',
  muted: 'from-white/20 to-white/40',
};

function BarsView({ scene }: { scene: BarsScene }) {
  return (
    <div className="flex flex-col items-center gap-[2.5vh] w-full max-w-2xl">
      <Kicker>{scene.kicker}</Kicker>
      <h3 className="font-heading text-white font-bold text-center text-[clamp(1.1rem,3.2vh,1.8rem)]">
        {scene.title}
      </h3>
      <div className="w-full flex flex-col gap-[2.2vh]">
        {scene.items.map((item, i) => (
          <div key={item.label}>
            <div className="flex items-baseline justify-between mb-1">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#e6edf3]/90">
                {item.label}
              </span>
              {item.note && (
                <span className="font-mono text-[10px] uppercase tracking-wider text-gold">{item.note}</span>
              )}
            </div>
            <div className="h-3 rounded-full bg-white/5 border border-white/10 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${item.value}%` }}
                transition={{ delay: 0.3 + i * 0.35, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className={`h-full rounded-full bg-gradient-to-r ${toneBar[item.tone ?? 'cyan']}`}
              />
            </div>
          </div>
        ))}
      </div>
      {scene.footnote && (
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
          className="font-mono text-[9px] uppercase tracking-[0.25em] text-[#8b949e]"
        >
          {scene.footnote}
        </motion.span>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Escena: pasos                                                       */
/* ------------------------------------------------------------------ */

function StepsView({ scene }: { scene: StepsScene }) {
  return (
    <div className="flex flex-col items-center gap-[2.5vh] w-full max-w-2xl">
      <Kicker>{scene.kicker}</Kicker>
      <h3 className="font-heading text-white font-bold text-center text-[clamp(1.1rem,3.2vh,1.8rem)]">
        {scene.title}
      </h3>
      <ol className="w-full flex flex-col gap-[1.2vh]">
        {scene.steps.map((step, i) => (
          <motion.li
            key={step.title}
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.25 + i * 0.4, duration: 0.45, ease: 'easeOut' }}
            className="flex items-start gap-3 rounded-lg border border-cyan/25 bg-[#0a0a0c]/70 px-3 py-[0.9vh]"
          >
            <span className="font-mono text-gold font-bold text-sm leading-6 w-6 shrink-0">
              {String(i + 1).padStart(2, '0')}
            </span>
            <div className="min-w-0">
              <p className="font-heading text-sm text-white font-bold leading-6">{step.title}</p>
              <p className="font-body text-xs text-[#8b949e] leading-snug">{step.desc}</p>
            </div>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Escena: comparativa                                                 */
/* ------------------------------------------------------------------ */

function CompareView({ scene }: { scene: CompareScene }) {
  return (
    <div className="flex flex-col items-center gap-[2.5vh] w-full max-w-3xl">
      <Kicker>{scene.kicker}</Kicker>
      <h3 className="font-heading text-white font-bold text-center text-[clamp(1.1rem,3.2vh,1.8rem)]">
        {scene.title}
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
        {scene.columns.map((col, ci) => {
          const cyan = col.tone === 'cyan';
          return (
            <motion.div
              key={col.title}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + ci * 0.5, duration: 0.45 }}
              className={`rounded-xl border p-3.5 ${
                cyan
                  ? 'border-cyan/50 bg-cyan/[0.04] shadow-[0_0_24px_rgba(0,240,255,0.12)]'
                  : 'border-white/10 bg-white/[0.02]'
              }`}
            >
              <p
                className={`font-mono text-xs uppercase tracking-[0.3em] font-bold mb-2 ${
                  cyan ? 'text-cyan' : 'text-[#8b949e]'
                }`}
              >
                {col.title}
              </p>
              <ul className="flex flex-col gap-[0.9vh]">
                {col.items.map((it, ii) => (
                  <motion.li
                    key={it}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + ci * 0.5 + ii * 0.22 }}
                    className={`flex items-start gap-2 text-sm leading-snug ${
                      cyan ? 'text-white' : 'text-[#8b949e] line-through decoration-white/20'
                    }`}
                  >
                    <span className={`font-mono text-xs leading-5 ${cyan ? 'text-cyan' : 'text-[#8b949e]'}`}>
                      {cyan ? '✓' : '✕'}
                    </span>
                    <span>{it}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Escena: cita final                                                  */
/* ------------------------------------------------------------------ */

function QuoteView({ scene }: { scene: QuoteScene }) {
  return (
    <div className="flex flex-col items-center text-center gap-[3vh] max-w-2xl">
      <motion.blockquote
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="font-heading italic text-gold leading-snug border-l-2 border-cyan pl-5 text-left text-[clamp(1.4rem,4.4vh,2.4rem)] drop-shadow-[0_0_18px_rgba(212,175,55,0.3)]"
      >
        “{scene.text}”
      </motion.blockquote>
      {scene.by && (
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="font-mono text-[10px] uppercase tracking-[0.3em] text-cyan/80"
        >
          — {scene.by}
        </motion.span>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Despachador                                                         */
/* ------------------------------------------------------------------ */

export default function SceneRenderer({ scene }: { scene: Scene }) {
  switch (scene.kind) {
    case 'statement':
      return <StatementView scene={scene} />;
    case 'pyramids':
      return <PyramidsView scene={scene} />;
    case 'bars':
      return <BarsView scene={scene} />;
    case 'steps':
      return <StepsView scene={scene} />;
    case 'compare':
      return <CompareView scene={scene} />;
    case 'quote':
      return <QuoteView scene={scene} />;
  }
}
