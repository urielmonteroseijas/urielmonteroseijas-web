import type { VinetaProps } from './tipos';
import { Bocadillo, Escena, FONDO, Movil, PAPEL, Persona, ROJO, TINTA } from './piezas';

const EDIFICIOS = [[0, 190, 90], [84, 130, 70], [150, 215, 80], [226, 90, 76], [298, 170, 92], [386, 120, 66], [448, 205, 86], [530, 145, 78], [604, 100, 60], [660, 185, 60]] as const;

export function Terminator({ paso, respuesta }: VinetaProps) {
  const coche = paso >= 2 && paso < 6 && !respuesta;
  const motel = (paso >= 6 && respuesta !== 'llamo') || respuesta === 'subo';
  return (
    <Escena titulo="Un tipo cae del cielo, roba una gabardina y le cuenta a Sarah Connor una guerra futura dentro de un coche. Acaban en un motel.">
      <Movil y={motel || coche ? 130 : 0} visible={!coche}>
        {EDIFICIOS.map(([x, y, w]) => <rect key={x} x={x} y={y} width={w} height={460} fill={TINTA} opacity={0.24} />)}
      </Movil>
      <path d="M0 420 H720" stroke={TINTA} strokeWidth={5} />
      <Movil x={360} y={paso === 0 ? 130 : -90} visible={paso === 0}>
        <text textAnchor="middle" className="v-siglas" fill={TINTA}>GUERRA TOTAL</text>
        <text textAnchor="middle" y={42} className="v-rotulo" fill={TINTA}>eso ponía en el cartel</text>
      </Movil>
      <Movil x={paso === 0 ? 360 : 300} y={paso === 0 ? 300 : 420} giro={paso === 0 ? 148 : 0} escala={1.3} visible={paso < 2}>
        <Persona color={ROJO} />
        <Movil visible={paso === 1}><path d="M-31 -72 H31 L37 -6 H-37 Z" fill={TINTA} /><path d="M0 -72 V-6" stroke={FONDO} strokeWidth={4} /></Movil>
      </Movil>
      <Movil x={520} y={420} escala={1.3} visible={paso === 1}><Persona color={PAPEL} /></Movil>
      <Movil x={coche ? 360 : 800} y={418} visible={coche} tiempo={1}>
        <path d="M-330 -34 V-100 Q-328 -122 -300 -126 L-214 -140 L-132 -222 H132 L204 -140 L300 -122 Q332 -116 332 -84 V-34 Z" fill={TINTA} />
        <path d="M-186 -138 L-122 -204 H-8 V-138 Z M8 -138 V-204 H122 L178 -138 Z" fill={FONDO} />
        <circle cx={-72} cy={-166} r={19} fill={ROJO} /><path d="M-102 -138 Q-72 -160 -42 -138 Z" fill={ROJO} />
        <circle cx={72} cy={-166} r={19} fill={PAPEL} /><path d="M42 -138 Q72 -160 102 -138 Z" fill={PAPEL} />
        <circle cx={-205} cy={-34} r={44} fill={TINTA} stroke={FONDO} strokeWidth={8} /><circle cx={205} cy={-34} r={44} fill={TINTA} stroke={FONDO} strokeWidth={8} />
      </Movil>
      <Bocadillo x={30} y={56} ancho={300} lineas={['«¿Te apetece', 'tomar algo?»']} punta={240} visible={coche && paso === 2} />
      <Movil x={180} y={100} visible={coche && paso === 2} espera={0.9}><path d="M-145 30 L145 -32" stroke={ROJO} strokeWidth={9} /></Movil>
      <Bocadillo x={30} y={24} ancho={350} lineas={['«Vengo del año 2029', 'y tu hijo salvará', 'a la humanidad.»']} punta={246} visible={coche && paso === 3} color={ROJO} tinta="#fff" />
      <Bocadillo x={360} y={56} ancho={320} lineas={['«Oiga, que yo no', 'tengo ningún hijo.»']} punta={72} visible={coche && paso >= 4} />
      <Bocadillo x={24} y={66} ancho={310} lineas={['«Ahí quería', 'yo llegar.»']} punta={252} visible={coche && paso === 5} color={ROJO} tinta="#fff" />
      <Movil visible={motel} y={motel ? 0 : 60}>
        <path d="M60 420 V250 H470 V420 Z" fill={TINTA} />
        {[100, 220, 340].map((x, i) => <g key={x}><rect x={x} y={300} width={56} height={120} fill={i === 1 ? ROJO : FONDO} /><rect x={x + 66} y={306} width={36} height={44} fill={i === 1 ? PAPEL : FONDO} /></g>)}
        <path d="M590 420 V190" stroke={TINTA} strokeWidth={12} /><rect x={492} y={66} width={200} height={128} rx={12} fill={TINTA} />
        <text x={592} y={128} textAnchor="middle" className="v-siglas v-neon" fill="#ff8a7c">MOTEL</text>
        <text x={592} y={170} textAnchor="middle" className="v-rotulo" fill={FONDO}>futuro: sí</text>
      </Movil>
      <Movil visible={respuesta === 'llamo'}>
        <Movil x={250} y={420} escala={1.3}><Persona color={ROJO} /></Movil>
        <Movil x={480} y={420} escala={1.3}><Persona /></Movil>
        <path d="M444 306 Q480 268 516 306 Z" fill={TINTA} />
        <path d="M284 350 H446" stroke={TINTA} strokeWidth={9} />
        <Bocadillo x={100} y={110} ancho={300} lineas={['«¿Y en comisaría', 'hay camareras?»']} punta={150} />
      </Movil>
    </Escena>
  );
}

export function Detective({ paso, respuesta }: VinetaProps) {
  const torno = (paso === 1 && !respuesta) || respuesta === 'torno';
  const heroe = (paso >= 2 && !respuesta) || respuesta === 'placa';
  return (
    <Escena titulo="Un detective tira la placa y se va. En la vida real se queda en el torno. En el cine consigue un helicóptero.">
      <path d="M0 420 H720" stroke={TINTA} strokeWidth={5} />
      <Movil visible={paso === 0 && !respuesta}>
        <path d="M320 270 H690 V292 H668 V420 H342 V292 H320 Z" fill={TINTA} />
        <g transform="translate(580 300) scale(1.3)"><Persona /></g><path d="M320 270 H690 V292 H320 Z" fill={TINTA} />
        <path d="M430 262 l10 -24 l24 8 l20 -16 l12 22 l25 4 l-9 22 z" fill={PAPEL} className="v-golpe" />
      </Movil>
      <Movil x={torno ? 250 : heroe ? 360 : 150} y={heroe ? 330 : 420} giro={heroe ? -12 : 0} escala={1.35} tiempo={1}>
        <Persona color={ROJO} />
        <path d="M-34 -108 H34 M-20 -110 V-126 H20 V-110 Z" fill={TINTA} stroke={TINTA} strokeWidth={6} />
      </Movil>
      <Bocadillo x={190} y={70} ancho={270} lineas={['«¡Métase la placa', 'donde quiera!»']} punta={16} visible={paso === 0 && !respuesta} color={ROJO} tinta="#fff" />
      <Movil visible={torno}>
        <rect x={330} y={290} width={54} height={130} fill={TINTA} /><path d="M330 320 H240 M330 320 L286 372" stroke={TINTA} strokeWidth={12} />
        <circle cx={357} cy={314} r={9} fill={ROJO} />
        <path d="M430 420 V120 H690 V420" fill="none" stroke={TINTA} strokeWidth={9} /><text x={560} y={170} textAnchor="middle" className="v-sello" fill={TINTA}>COMISARÍA</text>
        <circle cx={560} cy={260} r={58} fill={PAPEL} stroke={TINTA} strokeWidth={8} /><path d="M560 260 V218 M560 260 L588 278" stroke={TINTA} strokeWidth={8} />
        <text x={560} y={366} textAnchor="middle" className="v-rotulo" fill={TINTA}>las 16:00</text>
        <text x={210} y={100} textAnchor="middle" className="v-sello" fill={TINTA}>PASE DENEGADO</text>
      </Movil>
      <Movil x={heroe ? 0 : -500} visible={heroe} tiempo={1.1}>
        <g className="v-ola">
          <path d="M130 52 H470 M300 52 V84" stroke={TINTA} strokeWidth={8} />
          <path d="M210 84 H380 Q432 92 436 142 Q420 168 370 168 H250 L110 118 L92 78 L120 84 L140 104 H210 Z" fill={TINTA} /><path d="M360 98 Q404 104 410 136 H360 Z" fill={FONDO} />
          <path d="M330 168 V150 M345 168 L362 196" stroke={TINTA} strokeWidth={5} />
        </g>
        {[540, 590, 640, 690].map((x, i) => <path key={x} d={`M${x} 420 V${330 - i * 24} L${x + 16} ${300 - i * 24} L${x + 32} ${330 - i * 24} V420 Z`} fill={TINTA} />)}
      </Movil>
      <Movil x={170} y={382} giro={-5} visible={heroe}>
        <rect x={-150} y={-30} width={300} height={56} fill={PAPEL} stroke={TINTA} strokeWidth={4} /><text textAnchor="middle" y={9} className="v-sello" fill={TINTA}>SUSPENDIDO</text>
      </Movil>
    </Escena>
  );
}

const INVITADOS = Array.from({ length: 12 }, (_, i) => i);

export function Christie({ paso, respuesta }: VinetaProps) {
  const culpable = respuesta === 'sobrino' ? 3 : respuesta === 'mayordomo' ? 10 : respuesta === 'forense' ? -1 : -2;
  const cientifico = paso >= 2;
  return (
    <Escena titulo="Doce invitados toman el té alrededor de un muerto. Llega un forense y el caso se cierra en cuatro páginas.">
      <path d="M0 424 H720" stroke={TINTA} strokeWidth={5} />
      <path d="M292 250 V92 H428 V250 Z M274 76 H446 V94 H274 Z" fill={TINTA} /><path d="M318 250 V150 Q360 110 402 150 V250 Z" fill={FONDO} />
      <path d="M360 240 Q326 220 352 184 Q356 206 370 176 Q396 218 360 240 Z" fill={ROJO} className="v-ola" />
      {INVITADOS.map((i) => {
        const fila = Math.floor(i / 6);
        const lado = i % 6;
        const x = 48 + lado * 46 + (lado > 2 ? 350 : 0) + fila * 18;
        const marcado = i === culpable;
        return (
          <Movil key={i} x={x} y={marcado ? 232 : 250 + fila * 96} escala={marcado ? 1.25 : 0.86} visible={culpable === -2 || marcado || culpable === -1}>
            <Persona color={marcado ? ROJO : TINTA} />
            <path d="M16 -58 H36 V-44 Q26 -36 16 -44 Z" fill={PAPEL} />
          </Movil>
        );
      })}
      <Movil x={360} y={408}>
        <g transform="rotate(90) translate(-4 62)"><Persona color={ROJO} /></g>
      </Movil>
      <Movil x={250} y={392} giro={-12} visible={paso === 1}>
        <rect x={-38} y={-34} width={76} height={62} fill={PAPEL} stroke={TINTA} strokeWidth={3} /><text textAnchor="middle" y={8} className="v-sello" fill={ROJO}>A. C.</text>
      </Movil>
      <Movil x={cientifico ? 360 : 820} y={386} visible={cientifico && !respuesta} escala={1.05}>
        <Persona color={PAPEL} /><rect x={-20} y={-106} width={40} height={13} fill={TINTA} />
      </Movil>
      <Movil x={360} y={46} visible={cientifico}>
        <rect x={-205} y={-32} width={410} height={56} fill={ROJO} />
        <text textAnchor="middle" y={9} className="v-sello" fill="#fff">
          {respuesta === 'sobrino' ? 'HUELLA EN EL CANDELABRO' : respuesta === 'mayordomo' ? 'MÓVIL: EN EL BAR' : respuesta === 'forense' ? 'FALTA EL DISCURSO' : paso === 2 ? 'CASO CERRADO: PÁG. 4' : 'AUTOPSIA, NO CLUEDO'}
        </text>
      </Movil>
    </Escena>
  );
}
