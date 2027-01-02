import { useEffect, useRef, useState } from 'react';
import { animate, useReducedMotion } from 'framer-motion';
import type { VinetaProps } from './tipos';

const PASAJEROS = Array.from({ length: 50 }, (_, i) => i);
const ESPACIO = 21;
// El pasillo en T: se sube por el centro y se gira a un lado u otro.
const CRUCE = { x: 390, y: 300 };
const PUERTA = 62;
const SUBIDA = 260;

/** Distancia recorrida por el de la gabardina en cada párrafo. */
const AVANCES = [SUBIDA - 55, SUBIDA + 120, SUBIDA + 620, SUBIDA + 1500, SUBIDA + 1500];

function posicion(i: number, avance: number): [number, number] {
  const d = avance - i * ESPACIO;
  if (d <= SUBIDA) return [CRUCE.x + Math.sin(i * 1.7) * 5, CRUCE.y + SUBIDA - d];
  // Se van amontonando contra la puerta, de cinco en fondo.
  const tope = CRUCE.x - (PUERTA + 24 + Math.floor(i / 5) * 21);
  const recorrido = Math.min(d - SUBIDA, tope);
  const apretado = Math.max(0, 1 - (tope - recorrido) / 110);
  return [CRUCE.x - recorrido, CRUCE.y + ((i % 5) - 2) * 20 * apretado];
}

/** El lector entra solo por el pasillo cuando los demás ya están contra la puerta. */
function posicionLector(avance: number, sentido: 1 | -1): [number, number] {
  return avance <= SUBIDA ? [CRUCE.x, CRUCE.y + SUBIDA - avance] : [CRUCE.x + (avance - SUBIDA) * sentido, CRUCE.y];
}

/** Lleva un número hasta `meta` fotograma a fotograma. */
function useAvance(meta: number, inicial: number, quieto: boolean | null) {
  const [valor, setValor] = useState(inicial);
  const actual = useRef(inicial);
  useEffect(() => {
    const control = animate(actual.current, meta, {
      duration: quieto ? 0 : Math.min(3.2, 0.9 + Math.abs(meta - actual.current) / 420),
      ease: [0.3, 0, 0.3, 1],
      onUpdate: (v) => {
        actual.current = v;
        setValor(v);
      },
    });
    return () => control.stop();
  }, [meta, quieto]);
  return valor;
}

function Lector({ sentido, quieto }: { sentido: 1 | -1; quieto: boolean | null }) {
  const avance = useAvance(SUBIDA + (sentido === 1 ? 290 : 92), 0, quieto);
  const [x, y] = posicionLector(avance, sentido);
  return (
    <>
      <circle cx={x} cy={y} r={11} className="bruselas-lector" />
      <text x={x} y={y - 21} textAnchor="middle" className="bruselas-tu">tú</text>
    </>
  );
}

export default function Bruselas({ paso, respuesta }: VinetaProps) {
  const quieto = useReducedMotion();
  const avance = useAvance(AVANCES[Math.min(paso, AVANCES.length - 1)]!, AVANCES[0]!, quieto);
  const atascados = avance > SUBIDA + 1250;

  return (
    <svg
      viewBox="30 78 714 440"
      role="img"
      aria-label="Cincuenta pasajeros en fila suben por un pasillo, ignoran el cartel de salida de la derecha y se amontonan a la izquierda contra la puerta de un cuarto de escobas."
    >
      <path d="M62 240 H720 M62 360 H330 V540 M450 540 V360 H720" fill="none" stroke="#1b1500" strokeWidth={5} />
      <g className={`bruselas-cartel${paso > 0 ? ' encendido' : ''}`}>
        <path d="M600 150 V240" stroke="#1b1500" strokeWidth={5} />
        <rect x="462" y="92" width="270" height="64" rx="5" />
        <text x="597" y="133" textAnchor="middle">SALIDA / EQUIPAJES →</text>
      </g>
      <rect x="42" y="238" width="22" height="124" className={`bruselas-puerta${atascados ? ' golpeada' : ''}`} />
      <text x="42" y="222" className="bruselas-rotulo">cuarto de escobas</text>
      {PASAJEROS.map((i) => {
        const [x, y] = posicion(i, avance);
        return y > 540 ? null : <circle key={i} cx={x} cy={y} r={i ? 8.5 : 10.5} fill={i ? '#1b1500' : '#b3261e'} />;
      })}
      {respuesta && <Lector key={respuesta} sentido={respuesta === 'cartel' ? 1 : -1} quieto={quieto} />}
      <text x="62" y="400" className={`bruselas-queja${atascados ? ' visible' : ''}`}>
        «Creo que nos hemos
        <tspan x="62" dy="1.15em">equivocado»</tspan>
      </text>
    </svg>
  );
}
