import type { ReactNode } from 'react';

export const TINTA = '#1b1500';
export const PAPEL = '#fff8e6';
export const ROJO = '#b3261e';
export const FONDO = 'var(--hebra)';

/** Lienzo común de las viñetas: 720 × 450. */
export function Escena({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <svg viewBox="0 0 720 450" role="img" aria-label={titulo} className="vineta">
      {children}
    </svg>
  );
}

interface MovilProps {
  x?: number;
  y?: number;
  escala?: number;
  giro?: number;
  visible?: boolean;
  tiempo?: number;
  espera?: number;
  className?: string;
  children: ReactNode;
}

/** Grupo que se desplaza, gira o aparece con suavidad al cambiar de escena. */
export function Movil({ x = 0, y = 0, escala = 1, giro = 0, visible = true, tiempo = 0.9, espera = 0, className, children }: MovilProps) {
  return (
    <g
      className={`movil ${className ?? ''}`}
      style={{
        transform: `translate(${x}px, ${y}px) rotate(${giro}deg) scale(${escala})`,
        opacity: visible ? 1 : 0,
        transitionDuration: `${tiempo}s, .45s`,
        transitionDelay: `${espera}s`,
      }}
    >
      {children}
    </g>
  );
}

/** Muñeco de señalética con los pies en el origen. */
export function Persona({ color = TINTA }: { color?: string }) {
  return (
    <>
      <circle cy={-98} r={19} fill={color} />
      <path d="M-25 -48 A25 25 0 0 1 25 -48 V-18 H14 V0 H-14 V-18 H-25 Z" fill={color} />
    </>
  );
}

interface BocadilloProps {
  x: number;
  y: number;
  ancho: number;
  lineas: string[];
  /** Posición horizontal de la punta, relativa al bocadillo. Sin valor, no lleva. */
  punta?: number;
  visible?: boolean;
  color?: string;
  tinta?: string;
}

export function Bocadillo({ x, y, ancho, lineas, punta, visible = true, color = PAPEL, tinta = TINTA }: BocadilloProps) {
  const alto = lineas.length * 31 + 24;
  return (
    <Movil x={x} y={visible ? y : y + 14} visible={visible} tiempo={0.5}>
      <rect width={ancho} height={alto} rx={14} fill={color} />
      {punta !== undefined && <path d={`M${punta - 13} ${alto - 1} L${punta} ${alto + 24} L${punta + 13} ${alto - 1} Z`} fill={color} />}
      <text className="v-dicho" fill={tinta} textAnchor="middle">
        {lineas.map((l, i) => (
          <tspan key={l} x={ancho / 2} y={37 + i * 31}>{l}</tspan>
        ))}
      </text>
    </Movil>
  );
}
