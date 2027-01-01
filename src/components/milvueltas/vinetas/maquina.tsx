import type { VinetaProps } from './tipos';
import { Bocadillo, Escena, FONDO, Movil, PAPEL, Persona, TINTA } from './piezas';

const CUBILETES = ['izquierda', 'centro', 'derecha'];

export function Trilero({ paso, respuesta }: VinetaProps) {
  const sitios = paso === 0 ? [150, 360, 570] : paso === 1 ? [360, 570, 150] : [570, 150, 360];
  return (
    <Escena titulo="Tres cubiletes de trilero. Debajo nunca aparece la verdad, solo una coartada.">
      <path d="M40 372 H680" stroke={TINTA} strokeWidth={6} />
      <Movil x={360} y={348} visible={paso === 0} tiempo={0.3}>
        <circle r={23} fill={PAPEL} />
        <text y={-170} textAnchor="middle" className="v-rotulo" fill={TINTA}>la verdad</text>
        <path d="M0 -156 V-128" stroke={TINTA} strokeWidth={4} />
      </Movil>
      {sitios.map((x, i) => {
        // Al preguntar, cada cubilete levantado por el lector esconde lo mismo.
        const levantado = paso === 0 ? i === 1 : CUBILETES[[150, 360, 570].indexOf(x)] === respuesta;
        return (
          <g key={i}>
            <Movil x={x} y={356} visible={paso > 0 && levantado} tiempo={0.1}>
              <text textAnchor="middle" className="v-sello" fill={TINTA}>COARTADA</text>
            </Movil>
            <Movil x={x} y={levantado ? 274 : 368} tiempo={paso === 0 ? 0.6 : 1.1} espera={respuesta ? 0 : i * 0.12}>
              <path d="M-72 0 L-52 -128 H52 L72 0 Z" fill={TINTA} />
              <path d="M-67 -28 H67" stroke={FONDO} strokeWidth={6} />
            </Movil>
          </g>
        );
      })}
      <Movil x={360} y={54} visible={paso === 1}>
        <rect x={-235} y={-34} width={470} height={58} fill={TINTA} />
        <text textAnchor="middle" y={6} className="v-sello" fill={PAPEL}>CERRADO POR AHORRO</text>
      </Movil>
      <Bocadillo x={175} y={28} ancho={370} lineas={['«Lo que yo decía.»']} visible={paso === 2 && !respuesta} />
    </Escena>
  );
}

export function Quantum({ paso, respuesta }: VinetaProps) {
  const apagada = respuesta === 'apago';
  return (
    <Escena titulo="Una pantalla que parece llorar. Al abrirla, dentro solo hay sílabas repartidas como cartas.">
      <Movil x={paso === 3 ? 245 : 330} y={205} escala={paso === 1 ? 1.1 : 1}>
        <path d="M-44 120 H44 L62 196 H-62 Z" fill={TINTA} />
        <rect x={-185} y={-140} width={370} height={262} rx={18} fill={TINTA} />
        <rect x={-163} y={-118} width={326} height={218} rx={6} fill={apagada ? '#3a1d14' : PAPEL} style={{ transition: 'fill .5s' }} />
        <Movil visible={paso !== 2 && !apagada}>
          <circle cx={-62} cy={-42} r={13} fill={TINTA} />
          <circle cx={62} cy={-42} r={13} fill={TINTA} />
          <path d={paso === 1 ? 'M-40 26 Q0 -6 40 26' : 'M-40 8 Q0 34 40 8'} fill="none" stroke={TINTA} strokeWidth={8} strokeLinecap="round" />
          <text y={78} textAnchor="middle" className="v-dicho" fill={TINTA}>
            {respuesta === 'perdon' ? '«Gracias.»' : paso === 0 ? '«Por ___»' : paso === 1 ? '«Me duele existir.»' : '«Haz esto.»'}
          </text>
          <path d="M66 -22 Q50 6 66 10 Q82 6 66 -22 Z" fill="#2f7fd0" opacity={paso === 1 ? 1 : 0} className={paso === 1 ? 'v-lagrima' : undefined} />
        </Movil>
        <Movil visible={paso === 2 && !respuesta}>
          {[['do', 31], ['lor', 99], ['mir', 7]].map(([s, n], i) => (
            <g key={s} transform={`translate(${(i - 1) * 100} ${i === 1 ? -22 : -6}) rotate(${(i - 1) * 7})`}>
              <rect x={-40} y={-64} width={80} height={120} rx={8} fill={i === 1 ? TINTA : '#fff'} stroke={TINTA} strokeWidth={4} />
              <text textAnchor="middle" y={-2} className="v-sello" fill={i === 1 ? PAPEL : TINTA}>{s}</text>
              <text textAnchor="middle" y={34} className="v-rotulo" fill={i === 1 ? PAPEL : TINTA}>{n}%</text>
            </g>
          ))}
        </Movil>
      </Movil>
      {['favor', 'pena', 'fin'].map((s, i) => (
        <Movil key={s} x={paso === 0 ? 612 : 760} y={96 + i * 92} giro={i * 4 - 4} visible={paso === 0} espera={i * 0.12}>
          <rect x={-78} y={-34} width={156} height={66} rx={8} fill={i ? 'none' : PAPEL} stroke={TINTA} strokeWidth={4} />
          <text textAnchor="middle" y={9} className="v-rotulo" fill={TINTA}>{s} {['99,9', '0,06', '0,04'][i]}</text>
        </Movil>
      ))}
      <Movil x={paso === 3 ? 590 : 780} y={402} giro={paso === 3 && !apagada ? -14 : 0} escala={1.35} tiempo={1.2}><Persona /></Movil>
    </Escena>
  );
}

const OPINIONES = Array.from({ length: 15 }, (_, i) => ({
  x: 46 + (i % 3) * 62 + ((i * 37) % 23),
  y: 74 + Math.floor(i / 3) * 72 + ((i * 53) % 29),
  lado: i % 4,
}));

function Opinion({ lado, color = TINTA }: { lado: number; color?: string }) {
  if (lado === 0) return <circle r={16} fill={color} />;
  if (lado === 1) return <rect x={-15} y={-15} width={30} height={30} fill={color} />;
  if (lado === 2) return <path d="M0 -19 L19 15 H-19 Z" fill={color} />;
  return <path d="M0 -19 L19 0 L0 19 L-19 0 Z" fill={color} />;
}

export function CajaNegra({ paso, respuesta }: VinetaProps) {
  const acepta = respuesta === 'evidente';
  const fuera = paso >= 2 && !acepta;
  return (
    <Escena titulo="Formas distintas entran en una caja negra y salen todas iguales y en fila. Una se queda fuera.">
      {OPINIONES.map((o, i) => (
        <g key={i} transform={`translate(${o.x} ${o.y})`}><Opinion lado={o.lado} /></g>
      ))}
      <Movil x={345} y={225} escala={1}>
        <rect x={-95} y={-145} width={190} height={290} fill={TINTA} />
        <text textAnchor="middle" y={10} className="v-siglas" fill={FONDO}>?</text>
      </Movil>
      <Movil y={paso >= 1 ? 52 : 0} tiempo={1.2}><path d="M440 130 H720" stroke={TINTA} strokeWidth={6} /></Movil>
      <Movil y={paso >= 1 ? -52 : 0} tiempo={1.2}><path d="M440 320 H720" stroke={TINTA} strokeWidth={6} /></Movil>
      {[478, 528, 578, 628, 678].map((x, i) => (
        <Movil key={x} x={x} y={paso >= 1 ? 225 : 190 + (i % 2) * 70} tiempo={1.2}><Opinion lado={0} /></Movil>
      ))}
      <Movil x={fuera ? 585 : acepta ? 703 : 585} y={fuera ? 92 : 225} escala={fuera ? 1.7 : 1} visible={paso >= 2} tiempo={1.1}>
        <Opinion lado={acepta ? 0 : 3} color={PAPEL} />
      </Movil>
      <Movil x={585} y={398} visible={paso >= 2}>
        <text textAnchor="middle" className="v-sello" fill={TINTA}>{acepta ? 'TODO EN ORDEN' : 'AVERÍA'}</text>
      </Movil>
    </Escena>
  );
}
