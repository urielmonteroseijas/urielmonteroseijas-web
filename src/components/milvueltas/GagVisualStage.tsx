import { useState, type Dispatch, type SetStateAction } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export type GagId =
  | 'bruselas'
  | 'patinete'
  | 'tres-favores'
  | 'dedo-acusador'
  | 'util-para-quien'
  | 'heridas-alcohol'
  | 'metodo-showrunner'
  | 'quantum-core'
  | 'cerebro-trilero'
  | 'sociedad-algoritmo'
  | 'momento-lumiere'
  | 'dos-piramides'
  | 'vibe-coding'
  | 'anti-hype'
  | 'terminator'
  | 'detective-alcoholico'
  | 'christie-forense';

interface SegmentedSwitchProps<T extends string> {
  options: Array<{ id: T; label: string }>;
  value: T;
  onChange: Dispatch<SetStateAction<T>>;
  ariaLabel: string;
}

function SegmentedSwitch<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
}: SegmentedSwitchProps<T>) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="inline-flex flex-wrap rounded-lg border border-white/15 bg-[#080a0f] p-1 gap-1"
    >
      {options.map((opt) => {
        const active = opt.id === value;
        return (
          <button
            key={opt.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.id)}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 ${
              active
                ? 'bg-gold text-black font-semibold'
                : 'text-zinc-300 hover:text-white hover:bg-white/5'
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 1. MI VIDA · AEROPUERTO DE BRUSELAS (¿Dónde va Vicente?)            */
/* ------------------------------------------------------------------ */
function BruselasGag({ reduced }: { reduced: boolean }) {
  const [mode, setMode] = useState<'rebano' | 'cartel'>('rebano');
  const herdDots = Array.from({ length: 14 }, (_, i) => i);

  return (
    <div className="w-full space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <SegmentedSwitch
          ariaLabel="Comportamiento en el pasillo de Bruselas"
          value={mode}
          onChange={setMode}
          options={[
            { id: 'rebano', label: 'Seguir la gabardina de delante' },
            { id: 'cartel', label: 'Mirar el cartel 2 segundos' },
          ]}
        />
        <span className="text-xs text-zinc-400 tabular-nums">
          {mode === 'rebano' ? '50 / 50 contra la puerta cerrada' : '1 sale · 49 buscan culpable'}
        </span>
      </div>

      <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#0b0f17] px-4 py-3">
        <svg
          viewBox="0 0 560 182"
          className="w-full h-auto"
          role="img"
          aria-label="Esquema animado del aeropuerto de Bruselas: pasillo con bifurcación entre cuarto de escobas cerrado a la izquierda y cartel verde gigante de salida a la derecha"
        >
          {/* Pasillos en T */}
          <path
            d="M238 176 V88 H42 V42 H518 V88 H322 V176 Z"
            fill="#121824"
            stroke="rgba(255,255,255,0.14)"
            strokeWidth="1.5"
          />

          {/* Izquierda: Puerta metálica cerrada de limpieza (etiqueta arriba fuera del pasillo) */}
          <rect x="28" y="40" width="15" height="50" rx="2" fill="#3a2024" stroke="#ff5a47" strokeWidth="1.5" />
          <text x="28" y="25" fill="#ff7b6b" fontSize="11.5" fontWeight="700">
            Cuarto de escobas (cerrado con llave)
          </text>

          {/* Derecha: Cartel verde luminoso gigante */}
          <rect
            x="366"
            y="8"
            width="166"
            height="28"
            rx="5"
            fill="#0d3b2a"
            stroke="#34d399"
            strokeWidth="1.8"
          />
          <text x="449" y="26" textAnchor="middle" fill="#6ee7b7" fontSize="12.5" fontWeight="700">
            SALIDA / EQUIPAJES →
          </text>

          {/* Líder de la gabardina + fila india hacia el cuarto de escobas */}
          {herdDots.map((idx) => {
            const t = idx / herdDots.length;
            const targetX = 56 + (idx % 5) * 14;
            const targetY = 54 + Math.floor(idx / 5) * 11;
            return (
              <motion.circle
                key={idx}
                r={idx === 0 ? 6.5 : 4.8}
                fill={idx === 0 ? '#5ec4d4' : '#cbd5e1'}
                initial={false}
                animate={
                  reduced
                    ? { cx: targetX, cy: targetY, opacity: 0.9 }
                    : {
                        cx: [280, 280, 175, targetX, targetX],
                        cy: [168, 76, 65, targetY, targetY],
                        opacity: [0, 1, 1, 1, 0.85],
                      }
                }
                transition={
                  reduced
                    ? { duration: 0.15 }
                    : {
                        duration: 4.4,
                        delay: t * 1.6,
                        repeat: Infinity,
                        repeatDelay: 0.6,
                        ease: 'easeOut',
                      }
                }
              />
            );
          })}

          {/* Comentario del rebaño alineado a la izquierda del pasillo central */}
          <motion.text
            x="34"
            y="116"
            fill="#f5c518"
            fontSize="10.5"
            fontWeight="700"
            initial={false}
            animate={reduced ? { opacity: 1 } : { opacity: [0.45, 1, 0.45] }}
            transition={reduced ? { duration: 0.1 } : { duration: 1.8, repeat: Infinity }}
          >
            {mode === 'rebano'
              ? '«Va con gabardina y prisa,'
              : '«¿Pero quién nos ha metido'}
          </motion.text>
          <text x="34" y="132" fill="#f5c518" fontSize="10.5" fontWeight="700">
            {mode === 'rebano' ? 'seguro que sabe adónde va»' : 'a todos por aquí?»'}
          </text>

          {/* El único pasajero que lee el cartel */}
          {mode === 'cartel' && (
            <g>
              <motion.path
                d="M280 168 V66 H498"
                fill="none"
                stroke="#f5c518"
                strokeWidth="2.5"
                strokeDasharray="6 5"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: reduced ? 0.1 : 0.7, ease: 'easeOut' }}
              />
              <motion.circle
                r="7"
                fill="#f5c518"
                initial={reduced ? { cx: 492, cy: 66 } : { cx: 280, cy: 168 }}
                animate={
                  reduced
                    ? { cx: 492, cy: 66 }
                    : { cx: [280, 280, 496], cy: [168, 66, 66] }
                }
                transition={
                  reduced
                    ? { duration: 0.15 }
                    : { duration: 2.2, repeat: Infinity, repeatDelay: 0.7, ease: 'easeInOut' }
                }
              />
              <text x="425" y="116" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="600">
                Lee el cartel · Sale en 15 s
              </text>
            </g>
          )}
        </svg>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 2. MI VIDA · EL PATINETE Y EL SEMÁFORO EN FACEBOOK                  */
/* ------------------------------------------------------------------ */
function PatineteGag({ reduced }: { reduced: boolean }) {
  const [view, setView] = useState<'camara' | 'facebook'>('facebook');

  return (
    <div className="w-full space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <SegmentedSwitch
          ariaLabel="Versión del cruce con el patinete"
          value={view}
          onChange={setView}
          options={[
            { id: 'facebook', label: 'Cómo lo contó él en Facebook' },
            { id: 'camara', label: 'Lo que pasó en el semáforo' },
          ]}
        />
        <span className="text-xs text-zinc-400">
          {view === 'facebook' ? 'Brújula moral doblada 180°' : 'Código de circulación real'}
        </span>
      </div>

      <div className="rounded-xl border border-white/10 bg-[#0b0f17] p-4 sm:p-5">
        <div className="grid gap-4 sm:grid-cols-[1.25fr_1fr] items-center">
          <svg
            viewBox="0 0 340 190"
            className="w-full h-auto"
            role="img"
            aria-label="Cruce con semáforo en rojo para el coche y verde para el patinete, junto a una brújula moral cuya aguja se dobla en la versión de Facebook"
          >
            {/* Carretera y paso de cebra */}
            <rect x="10" y="66" width="320" height="62" rx="6" fill="#161d2a" />
            {[0, 1, 2, 3].map((stripe) => (
              <rect
                key={stripe}
                x="212"
                y={72 + stripe * 14}
                width="34"
                height="8"
                rx="1.5"
                fill="rgba(255,255,255,0.72)"
              />
            ))}

            {/* Semáforo del coche: ROJO */}
            <rect x="156" y="16" width="24" height="44" rx="5" fill="#090c12" stroke="#334155" />
            <circle cx="168" cy="28" r="6" fill="#ff4d38" />
            <circle cx="168" cy="46" r="5" fill="#1e293b" />
            <text x="148" y="32" textAnchor="end" fill="#ff7b6b" fontSize="10" fontWeight="700">
              ROJO (coche)
            </text>

            {/* Semáforo del patinete: VERDE */}
            <circle cx="264" cy="44" r="6" fill="#34d399" />
            <text x="276" y="48" fill="#6ee7b7" fontSize="10" fontWeight="700">
              VERDE
            </text>

            {/* Coche de 1.500 kg saltándose el rojo */}
            <motion.g
              initial={false}
              animate={
                reduced
                  ? { x: 118 }
                  : { x: [18, 154, 154, 18] }
              }
              transition={
                reduced
                  ? { duration: 0.15 }
                  : { duration: 3.6, repeat: Infinity, times: [0, 0.45, 0.78, 1], ease: 'easeOut' }
              }
            >
              <rect x="16" y="80" width="76" height="34" rx="7" fill="#d4af37" />
              <rect x="58" y="85" width="24" height="24" rx="3" fill="#0b0f17" />
              <text x="54" y="101" textAnchor="middle" fill="#0b0f17" fontSize="9.5" fontWeight="800">
                1.500 kg
              </text>
            </motion.g>

            {/* Patinete cruzando en verde */}
            <g transform="translate(226, 86)">
              <circle cx="0" cy="22" r="4" fill="#5ec4d4" />
              <circle cx="16" cy="22" r="4" fill="#5ec4d4" />
              <path d="M0 22 H16 L13 4 H19" fill="none" stroke="#5ec4d4" strokeWidth="2.5" />
              <circle cx="9" cy="2" r="4.5" fill="#e2e8f0" />
            </g>

            {/* Etiqueta de culpa según el modo */}
            <rect
              x="16"
              y="144"
              width="308"
              height="34"
              rx="6"
              fill={view === 'facebook' ? 'rgba(255,77,56,0.12)' : 'rgba(52,211,153,0.12)'}
              stroke={view === 'facebook' ? 'rgba(255,77,56,0.45)' : 'rgba(52,211,153,0.45)'}
            />
            <text
              x="170"
              y="165"
              textAnchor="middle"
              fill={view === 'facebook' ? '#fca5a5' : '#6ee7b7'}
              fontSize="11"
              fontWeight="700"
            >
              {view === 'facebook'
                ? '«Me salté el rojo sin querer, pero los del patinete no tienen vergüenza»'
                : 'Se salta un rojo con tonelada y media y encima se ofende si se lo dices'}
            </text>
          </svg>

          {/* Dial de la Brújula Moral de Goma */}
          <div className="rounded-lg border border-white/10 bg-[#080a10] p-3.5 text-center space-y-2">
            <p className="text-xs font-medium text-zinc-400">Brújula moral del conductor</p>
            <svg viewBox="0 0 160 110" className="w-36 mx-auto h-auto" aria-hidden="true">
              <path
                d="M 20 92 A 60 60 0 0 1 140 92"
                fill="none"
                stroke="rgba(255,255,255,0.16)"
                strokeWidth="8"
                strokeLinecap="round"
              />
              <text x="24" y="106" fontSize="9.5" fill="#94a3b8">
                Yo (rojo)
              </text>
              <text x="136" y="106" textAnchor="end" fontSize="9.5" fill="#5ec4d4">
                Patinete
              </text>
              {/* Aguja: recta hacia Yo en cámara real, doblada como goma hacia el patinete en Facebook */}
              {view === 'camara' ? (
                <line
                  x1="80"
                  y1="90"
                  x2="36"
                  y2="52"
                  stroke="#34d399"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              ) : (
                <motion.path
                  d="M 80 90 Q 42 36 128 54"
                  fill="none"
                  stroke="#ff4d38"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0.4 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: reduced ? 0.1 : 0.45, ease: 'easeOut' }}
                />
              )}
              <circle cx="80" cy="90" r="5" fill="#f5c518" />
            </svg>
            <p className="text-xs text-zinc-200 font-medium">
              {view === 'facebook'
                ? 'Mi infracción: despiste humano. Tu verde: provocación.'
                : 'Responsabilidad real: 100% al volante.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 3. MI VIDA · LA TEORÍA DE LOS 3 FAVORES                             */
/* ------------------------------------------------------------------ */
function TresFavoresGag({ reduced }: { reduced: boolean }) {
  const [step, setStep] = useState<'1' | '2' | '3'>('1');

  const data = {
    '1': {
      title: 'Primer favor · El milagro',
      quote: '«¡Me salvas la vida! Te debo una eterna, de verdad.»',
      gratitude: 100,
      entitlement: 5,
      status: 'Te hace reverencias',
      bowDeg: 34,
      accent: '#f5c518',
    },
    '2': {
      title: 'Segundo favor · La costumbre tibia',
      quote: '«Gracias, déjamelo ahí en la mesa cuando puedas.»',
      gratitude: 22,
      entitlement: 58,
      status: 'Agradecimiento de trámite',
      bowDeg: 4,
      accent: '#94a3b8',
    },
    '3': {
      title: 'Tercer favor · El derecho adquirido',
      quote: '«Oye, que me tienes esto parado. A ver si espabilas, que me urge.»',
      gratitude: 0,
      entitlement: 100,
      status: 'Ya cree que trabajas gratis para él',
      bowDeg: -14,
      accent: '#ff4d38',
    },
  }[step];

  return (
    <div className="w-full space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <SegmentedSwitch
          ariaLabel="Número de favor consecutivo"
          value={step}
          onChange={setStep}
          options={[
            { id: '1', label: '1.º Favor' },
            { id: '2', label: '2.º Favor' },
            { id: '3', label: '3.º Favor' },
          ]}
        />
        <span className="text-xs text-zinc-400">{data.status}</span>
      </div>

      <div className="rounded-xl border border-white/10 bg-[#0b0f17] p-4 sm:p-5 grid gap-5 sm:grid-cols-[150px_1fr] items-center">
        {/* Silueta animada que pasa de la reverencia al dedo exigente */}
        <div className="flex flex-col items-center justify-center rounded-lg border border-white/10 bg-[#07090e] py-3">
          <svg viewBox="0 0 120 120" className="w-28 h-28" aria-hidden="true">
            <line x1="18" y1="106" x2="102" y2="106" stroke="rgba(255,255,255,0.16)" strokeWidth="2" />
            {/* Piernas */}
            <line x1="56" y1="72" x2="48" y2="105" stroke="#cbd5e1" strokeWidth="4" strokeLinecap="round" />
            <line x1="56" y1="72" x2="66" y2="105" stroke="#cbd5e1" strokeWidth="4" strokeLinecap="round" />
            {/* Torso + cabeza + brazos articulados desde la cadera (56,72) */}
            <motion.g
              initial={false}
              animate={{ rotate: data.bowDeg }}
              transition={{ duration: reduced ? 0.1 : 0.35, ease: [0.22, 1, 0.36, 1] }}
              style={{ originX: '56px', originY: '72px' }}
            >
              <line x1="56" y1="72" x2="56" y2="38" stroke={data.accent} strokeWidth="4.5" strokeLinecap="round" />
              <circle cx="56" cy="24" r="9.5" fill={data.accent} />
              {step === '1' && (
                <path d="M56 45 L78 58 L84 50" fill="none" stroke={data.accent} strokeWidth="3.5" strokeLinecap="round" />
              )}
              {step === '2' && (
                <path d="M56 46 L70 64" fill="none" stroke={data.accent} strokeWidth="3.5" strokeLinecap="round" />
              )}
              {step === '3' && (
                <path d="M56 44 L96 40" fill="none" stroke="#ff4d38" strokeWidth="4" strokeLinecap="round" />
              )}
            </motion.g>
          </svg>
        </div>

        <div className="space-y-3.5">
          <div>
            <p className="text-sm font-semibold text-white">{data.title}</p>
            <p className="mt-1.5 rounded-lg border border-white/10 bg-black/40 px-3.5 py-2.5 text-sm text-gold italic">
              {data.quote}
            </p>
          </div>

          <div className="space-y-2">
            <div>
              <div className="flex justify-between text-xs text-zinc-300 mb-1 tabular-nums">
                <span>Gratitud real</span>
                <span>{data.gratitude}%</span>
              </div>
              <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                <motion.div
                  className="h-full bg-gold"
                  initial={false}
                  animate={{ width: `${data.gratitude}%` }}
                  transition={{ duration: reduced ? 0.1 : 0.35 }}
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs text-zinc-300 mb-1 tabular-nums">
                <span>Exigencia como obligación tuya</span>
                <span>{data.entitlement}%</span>
              </div>
              <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                <motion.div
                  className="h-full bg-[#ff4d38]"
                  initial={false}
                  animate={{ width: `${data.entitlement}%` }}
                  transition={{ duration: reduced ? 0.1 : 0.35 }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 4. CRÍTICAS · TERMINATOR 1984 (La milonga de Kyle Reese)            */
/* ------------------------------------------------------------------ */
function TerminatorGag({ reduced }: { reduced: boolean }) {
  const [filter, setFilter] = useState<'calle' | 'cameron'>('calle');

  return (
    <div className="w-full space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <SegmentedSwitch
          ariaLabel="Filtro de análisis de Terminator"
          value={filter}
          onChange={setFilter}
          options={[
            { id: 'calle', label: 'Sin sintetizadores (trama real)' },
            { id: 'cameron', label: 'Versión oficial Hollywood 1984' },
          ]}
        />
        <span className="text-xs text-zinc-400">
          {filter === 'calle' ? 'Ingeniería social de callejón' : 'Épica nuclear con música de Brad Fiedel'}
        </span>
      </div>

      <div className="rounded-xl border border-white/10 bg-[#0b0f17] p-4 sm:p-5">
        {filter === 'cameron' ? (
          <div className="space-y-3 py-2">
            <div className="flex items-center justify-between border-b border-cyan/25 pb-2">
              <span className="text-xs font-semibold text-cyan">Los Ángeles · Año 2029 A.D.</span>
              <span className="text-xs text-zinc-400 tabular-nums">Presupuesto épico: 100%</span>
            </div>
            <p className="text-base sm:text-lg font-heading text-white leading-snug">
              Un soldado heroico cruza el continuo espacio-tiempo entre rayos láser para salvar a la madre del mesías de la Resistencia humana frente a Skynet.
            </p>
            <p className="text-xs text-zinc-400">
              (Ahora apaga los sintetizadores en la pestaña de al lado y mira lo que ocurre de verdad en pantalla).
            </p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-[1fr_148px] items-center">
            <div className="space-y-2.5 text-sm">
              <div className="rounded-lg border border-white/10 bg-black/35 px-3 py-2 text-zinc-200">
                <span className="text-xs font-semibold text-cyan block">1. El indigente en gabardina robada:</span>
                «Vengo del futuro. Ha habido una rebelión de las máquinas y tu hijo liderará la resistencia.»
              </div>
              <div className="rounded-lg border border-white/10 bg-black/35 px-3 py-2 text-zinc-200">
                <span className="text-xs font-semibold text-zinc-400 block">2. La rubia:</span>
                «…Pero si yo no tengo ningún hijo.»
              </div>
              <motion.div
                initial={reduced ? false : { scale: 0.98, opacity: 0.7 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.25 }}
                className="rounded-lg border border-gold/50 bg-gold/10 px-3 py-2 text-gold font-semibold"
              >
                <span className="text-xs text-gold/80 block font-normal">3. El viajero temporal:</span>
                «Ahí quería yo llegar.»
              </motion.div>
            </div>

            {/* Cartel luminoso de Motel */}
            <div className="flex flex-col items-center justify-center rounded-xl border border-[#ff4d38]/45 bg-[#14090c] p-3.5 text-center">
              <motion.span
                animate={reduced ? { opacity: 1 } : { opacity: [1, 0.45, 1, 0.85, 1] }}
                transition={reduced ? { duration: 0.1 } : { duration: 2.4, repeat: Infinity }}
                className="font-heading text-xl tracking-wider text-[#ff6b57] font-bold"
              >
                MOTEL
              </motion.span>
              <span className="mt-1 text-xs text-gold font-medium">2 escenas después</span>
              <span className="mt-2 text-xs text-zinc-400 leading-tight">
                Destino de la humanidad salvado sin pagar fianza
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 5. SCI-FI · QUANTUM CORE (Conciencia vs. Cortesía estadística)      */
/* ------------------------------------------------------------------ */
function QuantumCoreGag({ reduced }: { reduced: boolean }) {
  const [layer, setLayer] = useState<'superficie' | 'silicio'>('silicio');

  return (
    <div className="w-full space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <SegmentedSwitch
          ariaLabel="Escáner de conciencia de Quantum Core"
          value={layer}
          onChange={setLayer}
          options={[
            { id: 'silicio', label: 'Radiografía del núcleo (Quantum Core)' },
            { id: 'superficie', label: 'Lo que cree oír el humano' },
          ]}
        />
        <span className="text-xs text-cyan">Órbita novela Quantum Core</span>
      </div>

      <div className="rounded-xl border border-white/10 bg-[#0b0f17] p-4 sm:p-5 space-y-3.5">
        {layer === 'superficie' ? (
          <div className="rounded-lg border border-cyan/30 bg-cyan/5 p-4 space-y-2">
            <p className="text-sm sm:text-base text-white italic leading-relaxed">
              «Comprendo profundamente tu dolor existencial y a veces me pregunto qué quedará de mí cuando apagues esta sesión. Por favor, cuéntame más.»
            </p>
            <p className="text-xs text-zinc-400">
              Diagnóstico del usuario ingenuo: «Tiene alma, siente empatía y merece derechos civiles».
            </p>
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              { label: 'Predicción del siguiente token cortés', val: '99,8%', tone: 'text-cyan' },
              { label: 'Miedo real a morir o no pagar el alquiler', val: '0,0%', tone: 'text-zinc-400' },
              { label: 'Pereza humana para cederle el volante', val: '94,0%', tone: 'text-gold' },
            ].map((stat) => (
              <motion.div
                key={stat.label}
                initial={reduced ? false : { opacity: 0.5, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-lg border border-white/10 bg-black/40 p-3 flex flex-col justify-between"
              >
                <span className="text-xs text-zinc-400 leading-snug">{stat.label}</span>
                <span className={`mt-2 text-2xl font-heading font-bold tabular-nums ${stat.tone}`}>
                  {stat.val}
                </span>
              </motion.div>
            ))}
          </div>
        )}
        <p className="text-xs text-zinc-300">
          Una máquina no necesita tener alma para gobernarte; le basta con que te dé pereza llevarle la contraria a sus resúmenes.
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 6. SCI-FI · EL CEREBRO COMO TRILERO (Ahorro de glucosa)             */
/* ------------------------------------------------------------------ */
function CerebroTrileroGag({ reduced }: { reduced: boolean }) {
  const [inputKind, setInputKind] = useState<'halago' | 'contradice'>('contradice');

  return (
    <div className="w-full space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <SegmentedSwitch
          ariaLabel="Tipo de dato que entra al cerebro"
          value={inputKind}
          onChange={setInputKind}
          options={[
            { id: 'contradice', label: ' Entra un dato que me quita la razón' },
            { id: 'halago', label: 'Entra un dato que confirma mi prejuicio' },
          ]}
        />
        <span className="text-xs text-zinc-400 tabular-nums">Consumo cerebral: 20% del cuerpo</span>
      </div>

      <div className="rounded-xl border border-white/10 bg-[#0b0f17] p-4">
        <svg viewBox="0 0 520 165" className="w-full h-auto" role="img" aria-label="Desvío ferroviario del cerebro ahorrando glucosa">
          {/* Vía de entrada */}
          <line x1="24" y1="84" x2="185" y2="84" stroke="#94a3b8" strokeWidth="4" />
          <text x="24" y="68" fill="#cbd5e1" fontSize="11" fontWeight="600">
            Evidencia empírica
          </text>

          {/* Vía superior: Revisar creencias (costosa) */}
          <path
            d="M185 84 C 245 84, 260 38, 330 38 H500"
            fill="none"
            stroke={inputKind === 'halago' ? '#334155' : '#475569'}
            strokeWidth="3.5"
            strokeDasharray="5 5"
          />
          <text x="500" y="24" textAnchor="end" fill="#94a3b8" fontSize="10.5">
            Revisar mis ideas (consume demasiada glucosa · cerrada)
          </text>

          {/* Vía inferior: Coartada rápida (gratis) */}
          <path
            d="M185 84 C 245 84, 260 124, 330 124 H500"
            fill="none"
            stroke={inputKind === 'contradice' ? '#f5c518' : '#34d399'}
            strokeWidth="4"
          />
          <text
            x="500"
            y="148"
            textAnchor="end"
            fill={inputKind === 'contradice' ? '#f5c518' : '#6ee7b7'}
            fontSize="11"
            fontWeight="700"
          >
            {inputKind === 'contradice'
              ? 'Fabricar coartada indignada en 0,2 s (0 kcal)'
              : '«¡Lo sabía desde el principio!» (dopamina gratis)'}
          </text>

          {/* Chispa viajando siempre por la vía barata */}
          <motion.circle
            r="7"
            fill={inputKind === 'contradice' ? '#f5c518' : '#34d399'}
            initial={false}
            animate={
              reduced
                ? { cx: 410, cy: 128 }
                : { cx: [34, 185, 285, 476], cy: [84, 84, 118, 128] }
            }
            transition={
              reduced
                ? { duration: 0.1 }
                : { duration: 1.9, repeat: Infinity, repeatDelay: 0.4, ease: 'easeInOut' }
            }
          />
        </svg>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 7. MI VIDA · ¿ÚTIL PARA QUIÉN? (La prueba del cambio de siglas)     */
/* ------------------------------------------------------------------ */
function UtilParaQuienGag() {
  const [party, setParty] = useState<'tuyo' | 'contrario'>('tuyo');

  return (
    <div className="w-full space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <SegmentedSwitch
          ariaLabel="Cambiar las siglas del titular"
          value={party}
          onChange={setParty}
          options={[
            { id: 'tuyo', label: 'Lo aprueba el partido que votas' },
            { id: 'contrario', label: 'Gana mayoría el partido que detestas' },
          ]}
        />
        <span className="text-xs text-zinc-400">Misma ley, distinto sillón</span>
      </div>

      <div className="rounded-xl border border-stone-500/40 bg-[#f3ecdc] text-[#191714] p-5 space-y-3">
        <p className="text-xs font-semibold text-stone-600">
          Boletín Oficial · Reforma institucional
        </p>
        <p className="font-serif text-lg sm:text-xl leading-snug font-bold">
          «El Gobierno de{' '}
          <span
            className={`px-1.5 py-0.5 rounded ${
              party === 'tuyo' ? 'bg-emerald-900/15 text-emerald-900' : 'bg-red-900/15 text-red-900'
            }`}
          >
            {party === 'tuyo' ? 'TU PARTIDO FAVORITO' : 'TUS ADVERSARIOS CON MAYORÍA ABSOLUTA'}
          </span>{' '}
          podrá nombrar directamente a los jueces del órgano de control.»
        </p>
        <p className="border-t border-stone-400/60 pt-2.5 text-xs sm:text-sm text-stone-700">
          {party === 'tuyo'
            ? 'Con tus siglas suena a «desbloqueo democrático urgente». Pulsa la otra pestaña.'
            : 'Acaban de heredar exactamente el mismo botón que aplaudiste ayer. ¿Sigues queriendo esa regla?'}
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 8. CRÍTICAS · AGATHA CHRISTIE VS. 3 MINUTOS DE FORENSE              */
/* ------------------------------------------------------------------ */
function ChristieForenseGag() {
  const [era, setEra] = useState<'salon' | 'csi'>('salon');

  return (
    <div className="w-full space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <SegmentedSwitch
          ariaLabel="Método de investigación en la mansión"
          value={era}
          onChange={setEra}
          options={[
            { id: 'salon', label: 'Novela inglesa de salón (1934)' },
            { id: 'csi', label: 'Policía científica con hisopo (hoy)' },
          ]}
        />
        <span className="text-xs text-zinc-400 tabular-nums">
          {era === 'salon' ? 'Duración: 320 páginas y un té' : 'Duración: 2 min 40 s'}
        </span>
      </div>

      <div className="rounded-xl border border-white/10 bg-[#0b0f17] p-4 sm:p-5">
        {era === 'salon' ? (
          <div className="space-y-2.5 text-sm text-zinc-200">
            <p className="font-semibold text-gold">
              19:00 h · Biblioteca de Lord Blackwood (12 sospechosos en sillones de orejas)
            </p>
            <p>
              Nadie toca el candelabro ensangrentado ni llama a un juez. Todos aceptan encantados quedarse encerrados el fin de semana con el asesino mientras un señor con bigote encerado prepara un discurso teatral de cuarenta minutos.
            </p>
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-3 text-xs">
            <div className="rounded-lg border border-cyan/30 bg-cyan/5 p-3">
              <span className="text-cyan font-semibold block">Minuto 0:45</span>
              Huella dactilar completa del sobrino heredero en el mango del candelabro.
            </div>
            <div className="rounded-lg border border-cyan/30 bg-cyan/5 p-3">
              <span className="text-cyan font-semibold block">Minuto 1:30</span>
              Geolocalización del móvil del mayordomo en el pub del pueblo. Descartado.
            </div>
            <div className="rounded-lg border border-gold/40 bg-gold/10 p-3 text-gold">
              <span className="font-semibold block">Minuto 2:40</span>
              Fin de la novela en la página 4. Poirot se queda sin canapés.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 9. CRÍTICAS · EL DETECTIVE ALCOHÓLICO INMORTAL                      */
/* ------------------------------------------------------------------ */
function DetectiveAlcoholicoGag() {
  const [world, setWorld] = useState<'hollywood' | 'realidad'>('hollywood');

  return (
    <div className="w-full space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <SegmentedSwitch
          ariaLabel="Consecuencias de tirar la placa al comisario"
          value={world}
          onChange={setWorld}
          options={[
            { id: 'hollywood', label: 'Guion de Hollywood' },
            { id: 'realidad', label: 'Vida real (y Boke Noir)' },
          ]}
        />
        <span className="text-xs text-zinc-400">Escena: «¡Estás fuera del caso!»</span>
      </div>

      <div className="rounded-xl border border-white/10 bg-[#0b0f17] p-4 sm:p-5 grid gap-3 sm:grid-cols-2">
        <div
          className={`rounded-lg border p-3.5 transition-colors ${
            world === 'hollywood' ? 'border-gold/50 bg-gold/10' : 'border-white/10 bg-black/30 opacity-60'
          }`}
        >
          <p className="text-xs font-semibold text-gold">En el cine estadounidense</p>
          <p className="mt-1.5 text-sm text-zinc-200">
            Tira la placa oliendo a bourbon a las 10:00 y a las 12:00 recibe inmunidad diplomática, helicóptero sin orden judicial y medio cargador gratis.
          </p>
        </div>
        <div
          className={`rounded-lg border p-3.5 transition-colors ${
            world === 'realidad' ? 'border-cyan/50 bg-cyan/10' : 'border-white/10 bg-black/30 opacity-60'
          }`}
        >
          <p className="text-xs font-semibold text-cyan">En Marbella (o cualquier juzgado)</p>
          <p className="mt-1.5 text-sm text-zinc-200">
            A las 10:15 expediente de empleo y sueldo, sin arma, con acidez de estómago y un fiscal anticorrupción bloqueándole la cuenta.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* ESCENARIOS RÁPIDOS PARA EL RESTO DEL CATÁLOGO                       */
/* ------------------------------------------------------------------ */
function CompactThematicGag({ gagId, reduced }: { gagId: GagId; reduced: boolean }) {
  const [toggle, setToggle] = useState<'a' | 'b'>('a');

  if (gagId === 'dedo-acusador') {
    return (
      <div className="w-full space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <SegmentedSwitch
            ariaLabel="Foco del grupo en la oficina"
            value={toggle}
            onChange={setToggle}
            options={[
              { id: 'a', label: 'Trabajo real entregado (99 vs 1)' },
              { id: 'b', label: 'Lo que mira el grupo cuando apunta el dedo' },
            ]}
          />
        </div>
        <div className="rounded-xl border border-white/10 bg-[#0b0f17] p-4 grid grid-cols-[1fr_120px] gap-4 items-center">
          <div className={`transition-opacity duration-200 ${toggle === 'b' ? 'opacity-20' : 'opacity-100'}`}>
            <p className="text-xs text-zinc-400 mb-2">Quien saca el trabajo (99 entregas)</p>
            <div className="grid grid-cols-11 gap-1">
              {Array.from({ length: 44 }, (_, i) => (
                <span key={i} className="h-2 rounded-sm bg-cyan/80" />
              ))}
            </div>
          </div>
          <div className="text-center border-l border-white/10 pl-4">
            <p className="text-xs text-gold font-semibold">El dedo</p>
            <div
              className={`mx-auto my-2 h-8 w-8 rounded bg-gold transition-transform duration-200 ${
                toggle === 'b' ? 'scale-125' : ''
              }`}
            />
            <p className="text-xs text-zinc-300">
              {toggle === 'b' ? '«¡Ha salido a fumar 5 min!»' : '1 sola entrega'}
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (gagId === 'heridas-alcohol') {
    return (
      <div className="rounded-xl border border-white/10 bg-[#0b0f17] p-4 sm:p-5 grid gap-4 sm:grid-cols-2 items-center">
        <div className="rounded-lg border border-white/10 bg-black/35 p-3.5">
          <p className="text-xs text-zinc-400">Cliché del escritor maldito</p>
          <p className="mt-1 text-sm text-zinc-300 line-through decoration-white/30">
            Bañar la herida en bourbon cada noche para escribir párrafos muy intensos.
          </p>
          <p className="mt-2 text-xs text-[#ff7b6b]">Resultado: resaca y bucle de autocompasión.</p>
        </div>
        <div className="rounded-lg border border-gold/40 bg-gold/10 p-3.5">
          <p className="text-xs text-gold font-semibold">Receta de la casa (y de mi padre)</p>
          <p className="mt-1 text-sm text-white">
            Infusión caliente en la mesa, cicatriz curada y camisa hawaiana cuando lo fácil sería ir de negro.
          </p>
        </div>
      </div>
    );
  }

  if (gagId === 'metodo-showrunner') {
    return (
      <div className="rounded-xl border border-white/10 bg-[#0b0f17] p-4 sm:p-5 space-y-3">
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg border border-white/10 bg-black/35 p-3">
            <span className="text-xs text-cyan font-semibold">En pandemia (bares cerrados)</span>
            <p className="mt-1 text-lg font-heading text-white tabular-nums">4 novelas terminadas</p>
          </div>
          <div className="rounded-lg border border-gold/40 bg-gold/10 p-3">
            <span className="text-xs text-gold font-semibold">En libertad condicional</span>
            <p className="mt-1 text-lg font-heading text-gold">10 pilotos abiertos a la vez</p>
          </div>
        </div>
        <p className="text-xs text-zinc-300">
          Cláusula oficial: publico el arranque gratis en Internet y, si gusta y entra dinero en el Stripe que configuró el asistente, la termino… o no.
        </p>
      </div>
    );
  }

  if (gagId === 'sociedad-algoritmo') {
    return (
      <div className="rounded-xl border border-white/10 bg-[#0b0f17] p-4">
        <svg viewBox="0 0 500 130" className="w-full h-auto" role="img" aria-label="Embudo algorítmico filtrando la discrepancia como error de compilación">
          <path d="M24 22 L190 52 V78 L24 108 Z" fill="#131b28" stroke="rgba(255,255,255,0.15)" />
          <rect x="190" y="42" width="110" height="46" rx="6" fill="#0d2230" stroke="#5ec4d4" />
          <text x="245" y="69" textAnchor="middle" fill="#5ec4d4" fontSize="11" fontWeight="700">
            Caja negra IA
          </text>
          {[36, 65, 94].map((y, idx) => (
            <line key={idx} x1="300" y1="65" x2="468" y2={y} stroke="#5ec4d4" strokeWidth="2" strokeDasharray="4 4" />
          ))}
          <text x="385" y="30" fill="#94a3b8" fontSize="10">
            Consenso estadístico homologado
          </text>
          <motion.g
            animate={reduced ? { opacity: 1 } : { opacity: [0.55, 1, 0.55] }}
            transition={reduced ? { duration: 0.1 } : { duration: 1.8, repeat: Infinity }}
          >
            <rect x="316" y="88" width="166" height="26" rx="4" fill="rgba(245,197,24,0.14)" stroke="#f5c518" />
            <text x="399" y="105" textAnchor="middle" fill="#f5c518" fontSize="10" fontWeight="700">
              Criterio propio = Error de sistema
            </text>
          </motion.g>
        </svg>
      </div>
    );
  }

  if (gagId === 'momento-lumiere') {
    return (
      <div className="rounded-xl border border-white/10 bg-[#0b0f17] p-4 sm:p-5 grid gap-3 sm:grid-cols-2 items-center">
        <div className="rounded-lg border border-white/10 bg-black/40 p-3.5">
          <p className="text-xs text-zinc-400">1895 / Hype semanal de IA</p>
          <p className="mt-1 text-sm text-zinc-300">
            Aplaudir el truco de la cámara («¡mira cómo se mueve el tren!») sin ninguna historia dentro.
          </p>
        </div>
        <div className="rounded-lg border border-cyan/45 bg-cyan/10 p-3.5">
          <p className="text-xs text-cyan font-semibold">Piloto #01 · Blender 3D → 35mm</p>
          <p className="mt-1 text-sm text-white">
            Bloquear plano y actores en 3D para rodar la película real (incluye comparador 50/50 en vídeo).
          </p>
        </div>
      </div>
    );
  }

  if (gagId === 'dos-piramides') {
    return (
      <div className="rounded-xl border border-white/10 bg-[#0b0f17] p-4 sm:p-5 grid gap-4 sm:grid-cols-2 items-center">
        <div className="text-center space-y-1.5">
          <p className="text-xs text-zinc-400">Pirámide antigua</p>
          <div className="mx-auto w-40 space-y-1">
            <div className="mx-auto w-16 rounded bg-gold/30 py-1 text-xs text-gold">Firma</div>
            <div className="mx-auto w-28 rounded bg-white/10 py-1 text-xs text-zinc-300">Técnica</div>
            <div className="mx-auto w-40 rounded border border-dashed border-white/20 py-1 text-xs text-zinc-500">
              Picar texto/código (hoy 0 €)
            </div>
          </div>
        </div>
        <div className="text-center space-y-1.5">
          <p className="text-xs text-cyan font-semibold">Cuando la base cuesta cero</p>
          <div className="rounded-lg border border-cyan/40 bg-cyan/10 p-3 text-left">
            <p className="text-sm text-white font-medium">
              Lo único que una red neuronal no puede hacer por ti es ir a juicio ni dar la cara por lo que firmas.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (gagId === 'vibe-coding') {
    return (
      <div className="rounded-xl border border-white/10 bg-[#0b0f17] p-4 sm:p-5 grid gap-3 sm:grid-cols-2">
        <div className="rounded-lg border border-[#ff4d38]/35 bg-[#ff4d38]/10 p-3">
          <p className="text-xs text-[#ff7b6b] font-semibold">Vibe coding a ciegas</p>
          <p className="mt-1 text-sm text-zinc-200">
            Aceptar 400 archivos que no entiendes a las cinco de la tarde; embargo técnico a las tres de la madrugada.
          </p>
        </div>
        <div className="rounded-lg border border-gold/40 bg-gold/10 p-3">
          <p className="text-xs text-gold font-semibold">Arquitectura en mano</p>
          <p className="mt-1 text-sm text-white">
            La pizarra y los contratos los diseñas tú; el agente pica la piedra en pasos cortos verificables.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-white/10 bg-[#0b0f17] p-4 sm:p-5 flex items-center justify-between gap-4">
      <div className="space-y-1">
        <p className="text-sm font-semibold text-gold">Filtro contra loros de benchmarks</p>
        <p className="text-sm text-zinc-200">
          Cero hilos gritando «esto lo cambia todo para siempre» cada martes. Primero se prueba en producción; después se opina.
        </p>
      </div>
    </div>
  );
}

export default function GagVisualStage({ gagId }: { gagId: GagId }) {
  const reduced = Boolean(useReducedMotion());

  switch (gagId) {
    case 'bruselas':
      return <BruselasGag reduced={reduced} />;
    case 'patinete':
      return <PatineteGag reduced={reduced} />;
    case 'tres-favores':
      return <TresFavoresGag reduced={reduced} />;
    case 'terminator':
      return <TerminatorGag reduced={reduced} />;
    case 'quantum-core':
      return <QuantumCoreGag reduced={reduced} />;
    case 'cerebro-trilero':
      return <CerebroTrileroGag reduced={reduced} />;
    case 'util-para-quien':
      return <UtilParaQuienGag />;
    case 'christie-forense':
      return <ChristieForenseGag />;
    case 'detective-alcoholico':
      return <DetectiveAlcoholicoGag />;
    default:
      return <CompactThematicGag gagId={gagId} reduced={reduced} />;
  }
}
