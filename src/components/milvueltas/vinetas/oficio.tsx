import { useState } from 'react';
import type { VinetaProps } from './tipos';
import { PROCESO_LUMIERE } from '../../../data/readerCatalog';
import { Bocadillo, Escena, FONDO, Movil, PAPEL, Persona, ROJO, TINTA } from './piezas';

const BUTACAS = [70, 165, 260, 355, 450, 545, 640];

function PerroSurfero() {
  return (
    <>
      <path d="M-150 44 Q-95 8 -40 40 T70 40 T160 34 V76 H-150 Z" fill={TINTA} />
      <path d="M-92 30 Q0 56 96 14 Q40 20 -92 30 Z" fill={ROJO} />
      <path d="M-52 28 L-46 -6 Q-44 -26 -22 -26 H20 L30 -52 L40 -40 H58 L62 -26 L44 -18 L36 2 L40 20 H28 L20 2 H-22 L-34 28 Z M-48 -12 L-72 -40 L-66 -44 L-40 -20 Z" fill={TINTA} />
    </>
  );
}

function CortinillaLumiere({ hito }: { hito: number }) {
  const [corte, setCorte] = useState(50);
  const item = PROCESO_LUMIERE.items[hito]!;
  return (
    <figure className="lumiere">
      <div className="lumiere-cortinilla">
        <img src={item.afterSrc} alt={`${item.label}, revelado en 35 mm`} />
        <img src={item.beforeSrc} alt={`${item.label}, bloqueado en Blender`} style={{ clipPath: `inset(0 ${100 - corte}% 0 0)` }} />
        <i style={{ left: `${corte}%` }} />
        <input type="range" min={0} max={100} value={corte} aria-label="Comparar Blender y revelado" onChange={(e) => setCorte(Number(e.target.value))} />
      </div>
      <figcaption>Arrastra: a la izquierda, Blender; a la derecha, la película.</figcaption>
    </figure>
  );
}

export function Lumiere({ paso, respuesta }: VinetaProps) {
  if (paso >= 3) {
    const hito = paso - 4;
    if (hito >= 0 && PROCESO_LUMIERE.items[hito]) return <CortinillaLumiere hito={hito} />;
    const pista = PROCESO_LUMIERE.tracks[hito < 0 || respuesta === 'truco' ? 0 : 1]!;
    return (
      <figure className="lumiere">
        <video key={pista.src} src={pista.src} poster={pista.poster} controls playsInline preload="metadata" />
        <figcaption>Generado con IA. Por si no te habías dado cuenta.</figcaption>
      </figure>
    );
  }
  return (
    <Escena titulo="Un público de espaldas mira una pantalla. Primero salen obreros de una fábrica y después un perro haciendo surf.">
      <rect x={130} y={24} width={460} height={252} fill={PAPEL} stroke={TINTA} strokeWidth={6} />
      <text x={360} y={62} textAnchor="middle" className="v-rotulo" fill={TINTA}>{['1895', 'esta semana', 'apaga el proyector'][paso]}</text>
      <Movil visible={paso === 0}>
        <path d="M160 262 V120 L230 90 V120 L300 90 V262 Z M420 262 V120 H560 V262 Z" fill={TINTA} />
        {[320, 358, 396].map((x, i) => <g key={x} transform={`translate(${x} 262) scale(${0.72 + i * 0.05})`} className="v-anda"><Persona /></g>)}
      </Movil>
      <Movil x={360} y={200} visible={paso === 1}><g className="v-ola"><PerroSurfero /></g></Movil>
      <Movil x={360} y={185} visible={paso === 2}>
        <text textAnchor="middle" className="v-siglas" fill={TINTA}>¿Y LA PELÍCULA?</text>
      </Movil>
      {BUTACAS.map((x, i) => (
        <Movil key={x} x={x} y={paso === 2 && i !== 3 ? 560 : 452} visible={paso < 2 || i === 3} espera={i * 0.06}>
          <g transform="scale(1.05)"><Persona color={i === 3 ? ROJO : TINTA} /></g>
        </Movil>
      ))}
      <Bocadillo x={8} y={paso ? 222 : 262} ancho={170} lineas={[paso === 0 ? '«¡Se mueve!»' : '«¡Lo cambia']
        .concat(paso === 0 ? [] : ['todo!»'])} visible={paso < 2} color={ROJO} tinta="#fff" />
    </Escena>
  );
}

const CAPAS = ['Firma', 'Criterio', 'Oficio', 'Repetición'];

export function Piramides({ paso, respuesta }: VinetaProps) {
  const cae = paso >= 1;
  const puente = paso >= 3;
  const roto = Boolean(respuesta);
  return (
    <Escena titulo="Una pirámide de cuatro pisos pierde los dos de abajo. Arriba quedan el criterio y la firma, y alguien responde por el puente.">
      <Movil visible={!puente} x={paso === 2 ? 250 : 360} y={30} tiempo={1.1}>
        {CAPAS.map((c, i) => (
          <Movil key={c} y={cae && i > 1 ? 440 : cae ? 130 : 0} giro={cae && i > 1 ? (i % 2 ? 16 : -20) : 0} tiempo={1.1} espera={cae ? (3 - i) * 0.12 : 0}>
            <path d={`M${-i * 62 - (i ? 0 : 5)} ${i * 94} H${i * 62 + (i ? 0 : 5)} L${(i + 1) * 62} ${(i + 1) * 94 - 8} H${-(i + 1) * 62} Z`} fill={i ? TINTA : ROJO} />
            <text y={i * 94 + (i ? 58 : 78)} textAnchor="middle" className="v-rotulo" fill={i ? FONDO : '#fff'}>{c}</text>
          </Movil>
        ))}
      </Movil>
      {Array.from({ length: 18 }, (_, i) => (
        <Movil key={i} x={470 + (i % 3) * 88 - 6} y={paso === 2 ? 424 - Math.floor(i / 3) * 66 : -120} giro={((i * 37) % 17) - 8} visible={paso === 2} espera={i * 0.05}>
          <rect x={-36} y={-28} width={72} height={56} fill={PAPEL} stroke={TINTA} strokeWidth={3} />
          <path d="M-24 -12 H24 M-24 2 H24 M-24 16 H10" stroke={TINTA} strokeWidth={4} />
        </Movil>
      ))}
      <Movil visible={puente}>
        <path d="M0 260 H170 V450 H0 Z M550 260 H720 V450 H550 Z" fill={TINTA} />
        <Movil x={170} y={260} giro={roto ? 38 : 0}><path d="M0 0 H190 V22 H0 Z" fill={TINTA} /></Movil>
        <Movil x={550} y={260} giro={roto ? -38 : 0}><path d="M0 0 H-190 V22 H0 Z" fill={TINTA} /></Movil>
        <Movil x={95} y={260} visible={respuesta !== 'maquina'} escala={1.25}><Persona color={ROJO} /></Movil>
        <Movil x={95} y={260} visible={respuesta === 'maquina'}>
          <rect x={-58} y={-100} width={116} height={84} rx={8} fill={TINTA} /><rect x={-46} y={-88} width={92} height={60} fill={PAPEL} />
          <path d="M-22 -16 H22 V0 H-22 Z" fill={TINTA} />
          <text y={-46} textAnchor="middle" className="v-sello" fill={TINTA}>:)</text>
        </Movil>
        <Bocadillo x={170} y={62} ancho={300} lineas={respuesta === 'maquina' ? ['«Como modelo,', 'no tengo cuello.»'] : ['«Esto lo he', 'diseñado yo.»']} punta={22} visible={puente} />
      </Movil>
    </Escena>
  );
}

const TORRE = Array.from({ length: 9 }, (_, i) => i);

export function Vibe({ paso, respuesta }: VinetaProps) {
  const orden = respuesta ? respuesta === 'lapiz' : paso === 3;
  const caida = respuesta === 'reza';
  return (
    <Escena titulo="Una torre de bloques crece torcida a toda velocidad. Con plano y reglas, los mismos bloques quedan rectos.">
      <path d="M0 420 H720" stroke={TINTA} strokeWidth={5} />
      {TORRE.map((i) => {
        const puesta = paso > 0 || i < 4;
        const x = orden ? 470 + ((i % 3) - 1) * 104 : caida ? 330 + ((i * 97) % 340) : 500 + Math.sin(i * 1.9) * (14 + i * 5);
        const y = orden ? 418 - Math.floor(i / 3) * 54 : caida ? 418 - (i % 2) * 20 : 418 - i * 42;
        return (
          <Movil key={i} x={x} y={puesta ? y : -60} giro={orden ? 0 : caida ? i * 47 : Math.sin(i * 2.3) * 8} visible={puesta} espera={i * 0.06}>
            <rect x={-48} y={orden ? -48 : -38} width={96} height={orden ? 48 : 38} fill={i === 2 ? ROJO : TINTA} />
            <text y={orden ? -15 : -11} textAnchor="middle" className="v-rotulo" fill={i === 2 ? '#fff' : FONDO}>{orden ? '✓' : '???'}</text>
          </Movil>
        );
      })}
      <Movil x={150} y={420} escala={1.35}><Persona color={paso === 2 || caida ? ROJO : TINTA} /></Movil>
      <Movil visible={paso === 2 && !respuesta}>
        <path d="M60 232 V420 M100 232 V420 M140 232 V420 M180 232 V420 M220 232 V420 M240 232 H40" stroke={TINTA} strokeWidth={8} />
      </Movil>
      <Movil x={150} y={110} visible={paso === 0 || caida}>
        <rect x={-112} y={-64} width={224} height={92} rx={8} fill={TINTA} />
        <text textAnchor="middle" y={4} className="v-numero" fill={ROJO}>03:07</text>
      </Movil>
      <Bocadillo x={30} y={60} ancho={250} lineas={['«Levanta', 'sin errores.»']} punta={118} visible={paso === 1} />
      <Bocadillo x={30} y={60} ancho={250} lineas={['«Soy su', 'primer rehén.»']} punta={118} visible={paso === 2 && !respuesta} />
      <Movil x={150} y={150} giro={-3} visible={orden}>
        <rect x={-112} y={-106} width={224} height={164} fill={PAPEL} stroke={TINTA} strokeWidth={4} />
        <path d="M-84 -78 H-24 V-40 H-84 Z M24 -78 H84 V-40 H24 Z M-30 -4 H30 V34 H-30 Z M-54 -40 L-14 -4 M54 -40 L14 -4" fill="none" stroke={TINTA} strokeWidth={5} />
      </Movil>
    </Escena>
  );
}

const LOROS = [80, 192, 304, 416, 528, 640];

function Loro({ color = TINTA }: { color?: string }) {
  return (
    <>
      <path d="M-22 40 Q-34 -6 -18 -34 Q0 -60 22 -38 L38 -24 L20 -20 Q26 12 10 40 L2 88 L-12 88 Z" fill={color} />
      <circle cx={6} cy={-32} r={5} fill={FONDO} />
    </>
  );
}

export function AntiHype({ paso, respuesta }: VinetaProps) {
  const quedan = respuesta === 'probado' ? 0 : paso === 0 || respuesta === 'titular' ? 6 : paso === 1 ? 3 : 1;
  const trabajo = paso > 0 && respuesta !== 'titular';
  return (
    <Escena titulo="Seis loros en un cable repiten que lo cambia todo. Van callando mientras alguien, debajo, trabaja en una mesa.">
      <path d="M0 196 Q360 216 720 196" fill="none" stroke={TINTA} strokeWidth={5} />
      {LOROS.map((x, i) => (
        <Movil key={x} x={i < quedan ? x : x + 200} y={i < quedan ? 158 : -120} giro={i < quedan ? 0 : 30} visible={i < quedan} espera={i * 0.07}>
          <Loro color={respuesta === 'titular' && i === 5 ? ROJO : TINTA} />
        </Movil>
      ))}
      {LOROS.map((x, i) => (
        <Movil key={x} x={x + (i % 2 ? 6 : -6)} y={i % 2 ? 84 : 48} visible={i < quedan}>
          <text textAnchor="middle" className="v-rotulo" fill={TINTA}>{['¡brutal!', '¡histórico!', '¡brutal!', '¡se acabó!', '¡brutal!', '¡histórico!'][i]}</text>
        </Movil>
      ))}
      <Movil x={360} y={trabajo ? 424 : 620} visible={trabajo} tiempo={1}>
        <path d="M-240 -64 H240 V-50 H-240 Z M-220 -50 V16 H-206 V-50 Z M206 -50 V16 H220 V-50 Z" fill={TINTA} />
        <g transform="translate(-130 -34) scale(1.1)"><Persona color={ROJO} /></g>
        <path d="M-240 -64 H240 V-50 H-240 Z" fill={TINTA} />
        <Movil visible={paso >= 1}><rect x={-10} y={-84} width={130} height={20} fill={PAPEL} stroke={TINTA} strokeWidth={3} /></Movil>
        <Movil visible={paso >= 2} y={paso >= 2 ? 0 : -30}><rect x={2} y={-106} width={130} height={20} fill={PAPEL} stroke={TINTA} strokeWidth={3} /></Movil>
        <Movil visible={paso >= 2} y={paso >= 2 ? 0 : -50} espera={0.2}><rect x={-16} y={-128} width={130} height={20} fill={ROJO} /></Movil>
        <text x={54} y={-142} textAnchor="middle" className="v-rotulo" fill={TINTA}>{paso >= 2 ? 'obra' : ''}</text>
      </Movil>
    </Escena>
  );
}

const PILOTOS = [
  { id: 'castillo', lineas: ['Terror en', 'un castillo'] },
  { id: 'marbella', lineas: ['Crimen en', 'Marbella'] },
  { id: 'otra', lineas: ['Una idea', 'mejor'] },
];

export function Showrunner({ paso, respuesta }: VinetaProps) {
  const tele = paso >= 2;
  return (
    <Escena titulo="Encerrado en casa, alguien acaba cuatro novelas. En libertad se le escapan las ideas, hasta que las convierte en episodios piloto.">
      <path d="M0 420 H720" stroke={TINTA} strokeWidth={5} />
      <Movil visible={!tele}>
        <path d="M120 420 V190 L290 70 L460 190 V420" fill="none" stroke={TINTA} strokeWidth={9} />
        <Movil x={210} y={420} escala={1.3}><Persona color={ROJO} /></Movil>
        {[0, 1, 2, 3].map((i) => (
          <Movil key={i} x={375} y={paso === 0 ? 416 - i * 40 : 416} visible={paso === 0 || i === 0} espera={i * 0.14}>
            <rect x={-62} y={-36} width={124} height={34} fill={TINTA} />
            <text y={-11} textAnchor="middle" className="v-rotulo" fill={FONDO}>{paso === 0 ? 'Fin' : 'Cap. 2'}</text>
          </Movil>
        ))}
        <Movil x={290} y={214} giro={-8} visible={paso === 0}>
          <rect x={-140} y={-28} width={280} height={52} fill={ROJO} /><text y={9} textAnchor="middle" className="v-sello" fill="#fff">PROHIBIDO SALIR</text>
        </Movil>
        {['castillo', 'Marbella', 'un ensayo', 'otra app'].map((t, i) => (
          <Movil key={t} x={paso === 1 ? 592 : 250} y={paso === 1 ? 60 + i * 92 : 380} giro={i % 2 ? 7 : -6} visible={paso === 1} espera={i * 0.12}>
            <rect x={-96} y={-30} width={192} height={56} fill={PAPEL} stroke={TINTA} strokeWidth={4} />
            <text y={8} textAnchor="middle" className="v-rotulo" fill={TINTA}>{t}</text>
          </Movil>
        ))}
      </Movil>
      <Movil visible={tele}>
        {PILOTOS.map((p, i) => {
          const elegido = respuesta === p.id;
          return (
            <Movil key={p.id} x={125 + i * 235} y={140} escala={elegido ? 1.12 : respuesta ? 0.84 : 1}>
              <path d="M-46 -100 L0 -72 L46 -100" fill="none" stroke={TINTA} strokeWidth={6} />
              <rect x={-104} y={-74} width={208} height={150} rx={14} fill={elegido ? ROJO : TINTA} />
              <rect x={-88} y={-58} width={176} height={118} rx={8} fill={respuesta && !elegido ? '#6d6144' : PAPEL} />
              <text textAnchor="middle" className="v-rotulo" fill={TINTA}><tspan x={0} y={-8}>{p.lineas[0]}</tspan><tspan x={0} y={24}>{p.lineas[1]}</tspan></text>
            </Movil>
          );
        })}
        {[110, 235, 360, 485, 610].map((x, i) => (
          <Movil key={x} x={respuesta ? 125 + PILOTOS.findIndex((p) => p.id === respuesta) * 210 + (i - 2) * 46 : x} y={420} espera={i * 0.07}><Persona color={i === 2 ? ROJO : TINTA} /></Movil>
        ))}
      </Movil>
      <Movil x={360} y={268} giro={-3} visible={paso === 3 && !respuesta}>
        <rect x={-250} y={-34} width={500} height={60} fill={ROJO} /><text y={9} textAnchor="middle" className="v-sello" fill="#fff">LETRA PEQUEÑA: …O NO</text>
      </Movil>
    </Escena>
  );
}

function Flor({ x, y, color }: { x: number; y: number; color: string }) {
  return <g transform={`translate(${x} ${y})`}>{[0, 72, 144, 216, 288].map((g) => <ellipse key={g} cy={-15} rx={9} ry={15} transform={`rotate(${g})`} fill={color} />)}<circle r={7} fill={PAPEL} /></g>;
}

export function Heridas({ paso, respuesta }: VinetaProps) {
  const camisa = paso >= 3 && !respuesta;
  const taza = paso === 1 || respuesta === 'infusion';
  const vaso = paso === 0 || respuesta === 'bourbon';
  return (
    <Escena titulo="Un vaso de whisky se cambia por una infusión. Una herida se cura y una camisa negra se llena de flores hawaianas.">
      <Movil visible={vaso || taza}>
        {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={440} y={40 + i * 40} width={240} height={taza ? 6 : 26} fill={TINTA} style={{ transition: 'height .8s' }} />)}
        <path d="M30 380 H690" stroke={TINTA} strokeWidth={9} />
      </Movil>
      <Movil x={230} y={vaso ? 376 : 560} visible={vaso}>
        <path d="M-82 -170 H82 L68 0 H-68 Z" fill="none" stroke={TINTA} strokeWidth={9} />
        <path d="M-73 -84 H73 L66 -5 H-66 Z" fill={ROJO} /><rect x={-30} y={-104} width={44} height={44} fill={PAPEL} transform="rotate(12)" />
      </Movil>
      <Movil x={230} y={taza ? 376 : 560} visible={taza}>
        <path d="M-95 -124 H95 V-50 Q95 0 45 0 H-45 Q-95 0 -95 -50 Z" fill={TINTA} />
        <path d="M95 -104 H122 Q150 -104 150 -74 T112 -40 H92" fill="none" stroke={TINTA} strokeWidth={14} />
        <path d="M-40 -150 Q-60 -180 -40 -206 T-40 -262 M20 -150 Q0 -180 20 -206 T20 -262" fill="none" stroke={TINTA} strokeWidth={8} className="v-vaho" />
        <path d="M40 -124 V-66" stroke={PAPEL} strokeWidth={4} /><rect x={22} y={-68} width={36} height={36} fill={PAPEL} />
      </Movil>
      <Movil visible={paso === 2}>
        <path d="M360 410 C120 250 170 60 290 70 C340 74 360 120 360 130 C360 120 380 74 430 70 C550 60 600 250 360 410 Z" fill={ROJO} />
        <path d="M360 130 L330 190 L382 240 L340 300 L362 350" fill="none" stroke={FONDO} strokeWidth={12} />
        <g transform="translate(360 235) rotate(-18)"><rect x={-92} y={-27} width={184} height={54} rx={27} fill={PAPEL} stroke={TINTA} strokeWidth={4} /><path d="M-25 -27 V27 M25 -27 V27" stroke={TINTA} strokeWidth={4} /></g>
      </Movil>
      <Movil visible={camisa}>
        <path d="M290 50 L190 92 L110 210 L182 258 L222 212 V420 H498 V212 L538 258 L610 210 L530 92 L430 50 L360 104 Z" fill={paso >= 4 ? '#12707a' : TINTA} style={{ transition: 'fill 1.2s' }} />
        <Movil visible={paso >= 4} espera={0.3}>
          <Flor x={275} y={170} color={ROJO} /><Flor x={430} y={150} color="#ffb32c" /><Flor x={300} y={300} color="#ffb32c" /><Flor x={440} y={280} color={ROJO} /><Flor x={370} y={380} color="#ff7a59" /><Flor x={180} y={190} color="#ff7a59" /><Flor x={545} y={195} color="#ffb32c" />
        </Movil>
        <path d="M360 104 V420" stroke={paso >= 4 ? PAPEL : FONDO} strokeWidth={4} />
      </Movil>
    </Escena>
  );
}
