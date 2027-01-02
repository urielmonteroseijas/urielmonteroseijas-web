import type { VinetaProps } from './tipos';
import { Bocadillo, Escena, FONDO, Movil, PAPEL, Persona, ROJO, TINTA } from './piezas';

function Coche() {
  return (
    <>
      <path d="M-95 -22 V-52 Q-95 -62 -84 -63 L-58 -66 L-34 -100 H34 L62 -64 L86 -58 Q96 -55 96 -44 V-22 Z" fill={TINTA} />
      <path d="M-44 -66 L-26 -90 H0 V-66 Z M9 -90 H30 L48 -66 H9 Z" fill={FONDO} />
      {[-56, 56].map((x) => (
        <g key={x}>
          <circle cx={x} cy={-20} r={21} fill={TINTA} stroke={FONDO} strokeWidth={5} />
          <circle cx={x} cy={-20} r={6} fill={FONDO} />
        </g>
      ))}
    </>
  );
}

export function Patinete({ paso, respuesta }: VinetaProps) {
  const disculpa = respuesta === 'prisa';
  const coche = paso === 0 ? 110 : 335;
  const chico = paso === 0 ? 660 : paso < 3 ? 525 : 610;
  return (
    <Escena titulo="Un coche se salta el semáforo en rojo y casi atropella a un chico en patinete. El conductor se indigna con el chico.">
      <path d="M0 380 H720" stroke={TINTA} strokeWidth={5} />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={462 + i * 34} y={388} width={22} height={40} fill={PAPEL} />)}
      <path d="M250 380 V190" stroke={TINTA} strokeWidth={6} />
      <rect x={226} y={92} width={48} height={100} rx={8} fill={TINTA} />
      <circle cx={250} cy={120} r={15} fill={paso > 0 ? '#ff3b2f' : '#5a4a18'} />
      <circle cx={250} cy={163} r={15} fill="#5a4a18" />
      <Movil x={coche} y={382} tiempo={0.7}>
        <g className={paso === 3 && !respuesta ? 'v-tiembla' : undefined}><Coche /></g>
      </Movil>
      <Movil x={chico} y={380} giro={paso === 1 ? 9 : 0} tiempo={0.7}>
        <path d="M-34 -10 H24 L36 -84 H22" fill="none" stroke={TINTA} strokeWidth={6} />
        <circle cx={-34} cy={-8} r={8} fill={TINTA} />
        <circle cx={28} cy={-8} r={8} fill={TINTA} />
        <g transform="translate(-4 -12) scale(.8)"><Persona color={ROJO} /></g>
      </Movil>
      <Bocadillo x={4} y={26} ancho={196} lineas={['«No tienen', 'ninguna', 'vergüenza.»']} punta={90} visible={paso === 0} />
      <Bocadillo x={392} y={40} ancho={305} lineas={['«El que no tiene', 'vergüenza es usted.»']} visible={paso === 2} />
      <Bocadillo x={290} y={110} ancho={150} lineas={['«¡¿Yo?!»']} punta={52} visible={paso === 3} color={ROJO} tinta="#fff" />
      <Movil x={345} y={214} giro={-7} visible={paso >= 4}>
        <rect x={-112} y={-27} width={224} height={52} fill={PAPEL} stroke={TINTA} strokeWidth={4} />
        <text textAnchor="middle" y={9} className="v-sello" fill={TINTA}>{respuesta === 'salte' ? 'CULPABLE' : 'DESPISTE'}</text>
      </Movil>
      <Movil x={592} y={214} giro={6} visible={paso >= 4} espera={0.25}>
        <rect x={-112} y={-27} width={224} height={52} fill={ROJO} />
        <text textAnchor="middle" y={9} className="v-sello" fill="#fff">{respuesta === 'salte' ? 'IBA EN VERDE' : disculpa ? 'CÁRCEL' : 'INSOLENTE'}</text>
      </Movil>
    </Escena>
  );
}

export function Favores({ paso, respuesta }: VinetaProps) {
  const favor = Math.max(0, Math.min(3, paso - 1));
  const el = [1, 0.72, 1.15, 2.35][favor]!;
  const yo = respuesta === 'vale' ? 0.45 : [1.15, 1.6, 1.1, 0.7][favor]!;
  const huye = respuesta === 'corro';
  return (
    <Escena titulo="Quien pide el favor empieza de rodillas y va creciendo hasta hacerse gigante, mientras quien ayuda encoge.">
      <path d="M0 400 H720" stroke={TINTA} strokeWidth={5} />
      <Movil x={215} y={400} escala={el} giro={favor === 1 ? 34 : 0} tiempo={1.1}><Persona /></Movil>
      <Movil x={huye ? 790 : 540} y={favor === 1 ? 340 : 400} escala={yo} giro={huye ? 12 : 0} tiempo={huye ? 1.3 : 1.1}>
        <Persona color={ROJO} />
        {paso >= 5 && !huye && <rect x={-17} y={-54} width={34} height={18} fill={PAPEL} />}
      </Movil>
      <Movil x={540} y={400} visible={favor === 1}><path d="M-60 0 V-60 H60 V0 Z" fill={TINTA} /></Movil>
      <Movil x={650} y={74} visible={favor > 0}>
        <text textAnchor="middle" className="v-numero" fill={TINTA}>{favor}</text>
        <text textAnchor="middle" y={34} className="v-rotulo" fill={TINTA}>{favor === 1 ? 'favor' : 'favores'}</text>
      </Movil>
      <Bocadillo x={60} y={190} ancho={240} lineas={['«¡Eres mi', 'salvación!»']} punta={175} visible={favor === 1} />
      <Bocadillo x={110} y={180} ancho={165} lineas={['«Gracias.»']} punta={104} visible={favor === 2} />
      <Bocadillo x={292} y={150} ancho={250} lineas={['«A ver si', 'espabilas.»']} punta={12} visible={favor === 3 && !huye} color={ROJO} tinta="#fff" />
      <Movil x={540} y={432} visible={paso >= 5 && !huye}>
        <text textAnchor="middle" className="v-rotulo" fill={TINTA}>en prácticas</text>
      </Movil>
    </Escena>
  );
}

const NOVENTA_Y_NUEVE = Array.from({ length: 99 }, (_, i) => i);

function Mano() {
  return (
    <g fill={ROJO}>
      <rect x={-150} y={-15} width={152} height={30} rx={15} />
      <rect x={-232} y={-15} width={98} height={82} rx={24} />
      <rect x={-172} y={-48} width={32} height={62} rx={16} transform="rotate(-24 -156 -18)" />
      <rect x={-330} y={-2} width={110} height={56} />
    </g>
  );
}

export function Dedo({ paso, respuesta }: VinetaProps) {
  const seApaga = (i: number) => {
    if (respuesta === 'horas') return 1;
    if (paso === 3) return 0.13;
    if (paso === 4) return i === 37 ? 1 : 0.4;
    if (paso === 5) return i % 3 ? 0.13 : 0.75;
    return 1;
  };
  const propia = paso === 3 ? 3.2 : 1;
  const alDedo = respuesta === 'horas' || paso === 6;
  return (
    <Escena titulo="Noventa y nueve piezas de trabajo hechas por uno y una sola hecha por otro. Un dedo enorme señala a quien hizo las noventa y nueve.">
      {NOVENTA_Y_NUEVE.map((i) => {
        const pausa = i === 37 && paso >= 1;
        return (
          <rect
            key={i}
            x={356 + (i % 11) * 32}
            y={62 + Math.floor(i / 11) * 32}
            width={24}
            height={24}
            fill={pausa ? PAPEL : TINTA}
            className="movil"
            style={{ opacity: seApaga(i), transitionDelay: `${(i % 11) * 0.03}s` }}
          />
        );
      })}
      <text x={528} y={388} textAnchor="middle" className="v-rotulo" fill={TINTA}>{paso === 5 && !respuesta ? 'cubriéndose las espaldas' : 'noventa y nueve'}</text>
      <Movil x={104} y={120} escala={propia}><rect x={-12} y={-12} width={24} height={24} fill={ROJO} /></Movil>
      <Movil x={104} y={alDedo ? 88 : paso === 3 ? 196 : 166}><text textAnchor="middle" className="v-rotulo" fill={TINTA}>{paso === 3 ? '¡miradla!' : 'una'}</text></Movil>
      <Movil x={alDedo ? 104 : paso >= 1 ? 462 : 250} y={alDedo ? 196 : paso >= 1 ? 170 : 300} giro={alDedo ? -90 : 0} visible={paso >= 1 && paso !== 3} tiempo={1.1}><Mano /></Movil>
      <Bocadillo x={30} y={320} ancho={295} lineas={['«Lleva veinte minutos', 'sin hacer nada.»']} visible={(paso === 1 || paso === 2 || paso === 4) && !respuesta} />
      <Movil x={178} y={442} visible={paso === 7 && !respuesta}>
        {[-130, -75, -20, 35, 90].map((x) => <g key={x} transform={`translate(${x} 0) scale(.62)`}><Persona /></g>)}
      </Movil>
      <Movil x={178} y={442} visible={respuesta === 'sitio'}>
        {[-130, -75, -20, 35, 90].map((x) => <g key={x} transform={`translate(${x} 0) scale(.62) rotate(8)`}><Persona color={ROJO} /></g>)}
      </Movil>
    </Escena>
  );
}

export function Util({ paso, respuesta }: VinetaProps) {
  const otros = respuesta === 'siglas' || (paso >= 3 && !respuesta);
  const periodico = (paso >= 2 && paso < 4) || Boolean(respuesta);
  return (
    <Escena titulo="Una papeleta que no entra en la urna y un mismo titular de periódico firmado primero por los míos y luego por los otros.">
      <Movil visible={!periodico}>
        <rect x={450} y={220} width={200} height={170} fill={TINTA} />
        <rect x={500} y={236} width={100} height={12} rx={6} fill={FONDO} />
        <path d="M400 390 H700" stroke={TINTA} strokeWidth={6} />
      </Movil>
      <Movil x={paso === 1 ? 420 : paso >= 4 ? 345 : 210} y={paso === 1 ? 150 : 300} giro={paso === 1 ? 14 : -7} visible={!periodico} tiempo={1.1}>
        <rect x={-76} y={-48} width={152} height={96} fill={PAPEL} stroke={TINTA} strokeWidth={4} />
        <path d="M-76 -48 L0 14 L76 -48" fill="none" stroke={TINTA} strokeWidth={4} />
      </Movil>
      <Bocadillo x={60} y={40} ancho={300} lineas={['«Vótame a mí', 'o gana el otro.»']} punta={255} visible={paso === 1 && !respuesta} color={ROJO} tinta="#fff" />
      <Movil x={126} y={372} visible={paso >= 4 && !periodico}>
        <g transform="rotate(-90) translate(0 50)"><Persona /></g>
        <text x={10} y={-50} className="v-sello" fill={TINTA}>Zzz</text>
      </Movil>
      <text x={210} y={430} textAnchor="middle" className="v-rotulo" fill={TINTA} opacity={paso >= 4 && !periodico ? 1 : 0}>en el recuento, lo mismo</text>

      <Movil x={360} y={periodico ? 222 : 500} giro={-2} visible={periodico} tiempo={0.8}>
        <rect x={-290} y={-178} width={580} height={360} fill={PAPEL} />
        <text textAnchor="middle" y={-132} className="v-rotulo" fill={TINTA}>El diario de siempre</text>
        <path d="M-262 -112 H262" stroke={TINTA} strokeWidth={4} />
        <text textAnchor="middle" className="v-titular" fill={TINTA}>
          <tspan x={0} y={-58}>La mayoría elegirá</tspan>
          <tspan x={0} y={-10}>a quien dirija a los jueces</tspan>
        </text>
        <text x={-255} y={62} className="v-rotulo" fill={TINTA}>Gobiernan</text>
        <rect x={-120} y={28} width={370} height={70} fill={TINTA} />
        <Movil x={65} y={76} visible={!otros}><text textAnchor="middle" className="v-siglas" fill={FONDO}>LOS MÍOS</text></Movil>
        <Movil x={65} y={76} visible={otros}><text textAnchor="middle" className="v-siglas" fill="#ff8a7c">LOS OTROS</text></Movil>
        <path d="M-262 124 H262 M-262 146 H262" stroke={TINTA} strokeWidth={3} opacity={0.3} />
      </Movil>
      <Movil x={565} y={100} giro={-12} visible={Boolean(respuesta)} espera={0.3}>
        <rect x={-130} y={-30} width={260} height={56} fill={ROJO} />
        <text textAnchor="middle" y={9} className="v-sello" fill="#fff">{respuesta === 'principio' ? 'PRINCIPIO' : 'CONVENIENCIA'}</text>
      </Movil>
    </Escena>
  );
}
