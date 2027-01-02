import { HILOS, type HiloId } from '../../data/hilos';

const ANCHO = 600;
const ALTO = 560;
const PUNTOS = 420;

/** Un hilo enredado alrededor del centro que acaba saliendo hacia su cabo. */
function trazo(k: number, fin: [number, number], tirar: [number, number], centro: [number, number], escala: number) {
  const puntos = Array.from({ length: PUNTOS + 1 }, (_, i) => {
    const t = i / PUNTOS;
    const a = t * Math.PI * 2 * (6.3 + k * 0.37) + k * 1.6;
    const r = (95 + 55 * Math.sin(a * 0.31 + k) + 40 * Math.sin(a * 0.83 + k * 2)) * Math.min(1, t * 6 + 0.25) * escala;
    return [centro[0] + r * 1.08 * Math.cos(a + 0.5 * Math.sin(a * 0.4)), centro[1] + r * Math.sin(a * 1.03)] as const;
  });
  const [x, y] = puntos[PUNTOS]!;
  const [px, py] = puntos[PUNTOS - 3]!;
  const q = (70 * escala) / Math.hypot(x - px, y - py);
  const linea = puntos.map(([a, b], i) => `${i ? 'L' : 'M'}${a.toFixed(1)} ${b.toFixed(1)}`).join('');
  return `${linea}C${(x + (x - px) * q).toFixed(1)} ${(y + (y - py) * q).toFixed(1)} ${tirar[0]} ${tirar[1]} ${fin[0]} ${fin[1]}`;
}

// Escritorio: cada cabo sale a la altura de su nombre. Móvil: bajan juntos hacia la lista.
const ANCHOS = HILOS.map((_, i) => {
  const y = (ALTO * (i + 0.5)) / HILOS.length;
  return trazo(i, [ANCHO - 8, y], [ANCHO - 150, y], [255, 285], 1.12);
});
const ESTRECHOS = HILOS.map((_, i) => {
  const x = 48 - i * 12;
  return trazo(i, [x, 300], [x, 230], [190, 138], 0.66);
});

interface OvilloProps {
  activo: HiloId | null;
  tirando: HiloId | null;
}

export default function Ovillo({ activo, tirando }: OvilloProps) {
  const clase = (id: HiloId) =>
    `hebra hilo-${id}${activo && activo !== id ? ' hebra-floja' : ''}${activo === id ? ' hebra-tensa' : ''}${tirando === id ? ' hebra-tirada' : ''}`;
  return (
    <>
      <svg className="ovillo ovillo-ancho" viewBox={`0 0 ${ANCHO} ${ALTO}`} aria-hidden="true">
        {HILOS.map((h, i) => (
          <g key={h.id} className={clase(h.id)}>
            <path d={ANCHOS[i]} pathLength={1} />
            <circle cx={ANCHO - 8} cy={(ALTO * (i + 0.5)) / HILOS.length} r={6} />
          </g>
        ))}
      </svg>
      <svg className="ovillo ovillo-estrecho" viewBox="0 0 340 300" aria-hidden="true">
        {HILOS.map((h, i) => (
          <g key={h.id} className={clase(h.id)}>
            <path d={ESTRECHOS[i]} pathLength={1} />
          </g>
        ))}
      </svg>
    </>
  );
}
