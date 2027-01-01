import dedoMd from '../../../docs/MIS_LOCURAS_EL_DEDO_ACUSADOR.md?raw';
import heridasMd from '../../../docs/MIS_LOCURAS_LAS_HERIDAS_Y_EL_ALCOHOL.md?raw';
import showrunnerMd from '../../../docs/MIS_LOCURAS_EL_METODO_SHOWRUNNER.md?raw';
import utilMd from '../../../docs/MIS_LOCURAS_UTIL_PARA_QUIEN.md?raw';
import {
  CAPSULE_ISSUES_DELIRIOS,
  DELIRIO_FICCION_ISSUE,
  DELIRIO_SCIFI_ISSUE,
  DELIRIO_VIDA_ISSUE,
} from '../../data/deliriosReaderData';
import { ENSAYOS, type EnsayoLargo } from '../../data/ensayos';
import { getPiezaHilo } from '../../data/hilos';
import { EXPEDIENTES, type Scene } from '../../data/milVueltas';
import { PROCESO_LUMIERE } from '../../data/readerCatalog';
import Bruselas from './vinetas/Bruselas';
import { Dedo, Favores, Patinete, Util } from './vinetas/demas';
import { Christie, Detective, Terminator } from './vinetas/ficcion';
import { CajaNegra, Quantum, Trilero } from './vinetas/maquina';
import { AntiHype, Heridas, Lumiere, Piramides, Showrunner, Vibe } from './vinetas/oficio';
import type { Vineta } from './vinetas/tipos';

export interface Bloque {
  /** Escena de la viñeta que acompaña a este bloque. */
  escena: number;
  titulo?: string;
  texto?: string;
  lista?: string[];
  cita?: boolean;
}

export interface Lectura {
  id: string;
  titulo: string;
  entradilla: string;
  bloques: Bloque[];
  /** Ensayo de varios apartados: el texto corre seguido y la viñeta cambia en los momentos clave. */
  largo?: boolean;
  /** Escena de la pregunta final. */
  escenaFinal: number;
  pregunta: string;
  respuestas: Array<{ id: string; texto: string; replica: string }>;
  Vineta: Vineta;
}

interface Capsula {
  lead?: string;
  paragraphs?: string[];
  highlightBox?: { text: string };
}

/** Una escena por párrafo y, si la hay, la frase destacada como cierre. */
function deCapsula(pagina: Capsula | undefined, conCita = true): Bloque[] {
  const textos = [pagina?.lead ?? '', ...(pagina?.paragraphs ?? [])];
  const bloques: Bloque[] = textos.map((texto, escena) => ({ escena, texto }));
  const cita = pagina?.highlightBox?.text.replace(/^«|»$/g, '');
  if (conCita && cita) bloques.push({ escena: textos.length - 1, texto: cita, cita: true });
  return bloques;
}

/** Cada corte dice con qué palabras empieza el párrafo (o el apartado) que cambia la escena. */
type Cortes = Array<[inicio: string, escena: number]>;

function conEscenas(bloques: Array<Omit<Bloque, 'escena'>>, cortes: Cortes): Bloque[] {
  let escena = 0;
  return bloques.map((b) => {
    const corte = cortes.find(([inicio]) => b.titulo?.startsWith(inicio) || b.texto?.startsWith(inicio));
    if (corte) escena = corte[1];
    return { ...b, escena };
  });
}

function deMarkdown(md: string, cortes: Cortes): Bloque[] {
  const bloques: Array<Omit<Bloque, 'escena'>> = [];
  let titulo: string | undefined;
  for (const trozo of md.split(/\r?\n\s*\r?\n/).map((t) => t.trim()).filter(Boolean)) {
    if (trozo.startsWith('# ')) continue;
    if (trozo.startsWith('## ')) {
      titulo = trozo.slice(3);
      continue;
    }
    const cita = trozo.startsWith('> ');
    bloques.push({ titulo, texto: cita ? trozo.slice(2) : trozo, cita });
    titulo = undefined;
  }
  return conEscenas(bloques, cortes);
}

function deEnsayo(ensayo: EnsayoLargo, cortes: Cortes, antesDelCierre: Array<Omit<Bloque, 'escena'>> = []): Bloque[] {
  return conEscenas(
    [
      { texto: ensayo.lead },
      ...ensayo.sections.flatMap((s) => [
        ...s.paragraphs.map((texto, i) => ({ titulo: i ? undefined : s.heading, texto })),
        ...(s.quote ? [{ texto: s.quote, cita: true }] : []),
      ]),
      ...antesDelCierre,
      ...ensayo.conclusion.map((texto) => ({ texto })),
    ],
    cortes,
  );
}

/** Los expedientes sin ensayo se leen con los textos de sus escenas. */
function deEscenas(escenas: Scene[]): Array<Omit<Bloque, 'escena'>> {
  return escenas.flatMap((e): Array<Omit<Bloque, 'escena'>> => {
    if (e.kind === 'statement') return [{ texto: e.text }];
    if (e.kind === 'compare') return e.columns.map((c) => ({ titulo: c.title, lista: c.items }));
    if (e.kind === 'steps') return [{ titulo: e.title, lista: e.steps.map((s) => `**${s.title}.** ${s.desc ?? ''}`) }];
    return [];
  });
}

const expediente = (id: string) => EXPEDIENTES.find((e) => e.id === id)!.scenes;
const capsula = (id: string) => CAPSULE_ISSUES_DELIRIOS[id]?.pages[0];

const DEFINICIONES: Array<Omit<Lectura, 'titulo'>> = [
  {
    id: 'delirio-bruselas',
    entradilla: '¿Dónde va Vicente? Donde va la gente.',
    bloques: deCapsula(DELIRIO_VIDA_ISSUE.pages[0], false),
    escenaFinal: (DELIRIO_VIDA_ISSUE.pages[0]?.paragraphs?.length ?? 0) + 1,
    pregunta: '¿Y tú? ¿Cartel o gabardina?',
    respuestas: [
      { id: 'gabardina', texto: 'Sigo a la gabardina', replica: 'Ya somos cincuenta y uno en el cuarto de escobas.' },
      { id: 'cartel', texto: 'Miro el cartel', replica: 'Dos segundos de cuello y ya estás recogiendo la maleta.' },
    ],
    Vineta: Bruselas,
  },
  {
    id: 'delirio-patinete',
    entradilla: 'Tonelada y media de chapa contra un chaval en verde.',
    bloques: deCapsula(DELIRIO_VIDA_ISSUE.pages[1]),
    escenaFinal: 5,
    pregunta: '¿Y tu último semáforo?',
    respuestas: [
      { id: 'prisa', texto: 'Es que tenía prisa', replica: 'Claro. El otro, en cambio, iba provocando.' },
      { id: 'salte', texto: 'Me lo salté', replica: 'Así, sin contexto atenuante. En Facebook no durarías ni una tarde.' },
    ],
    Vineta: Patinete,
  },
  {
    id: 'delirio-tres-favores',
    entradilla: 'De las reverencias a la nómina sin nómina.',
    bloques: deCapsula(DELIRIO_VIDA_ISSUE.pages[2]),
    escenaFinal: 5,
    pregunta: 'Te piden el tercero. ¿Qué haces?',
    respuestas: [
      { id: 'vale', texto: 'Venga, el último', replica: 'Enhorabuena por el puesto. El cuarto lo querían para ayer.' },
      { id: 'corro', texto: 'Salgo corriendo', replica: 'Insolidario, sí. Y del tamaño que tenías al principio.' },
    ],
    Vineta: Favores,
  },
  {
    id: 'el-dedo-acusador',
    entradilla: 'Tiene poco trabajo hecho y una auditoría completa de los descansos ajenos.',
    largo: true,
    bloques: deMarkdown(dedoMd, [
      ['Pero este personaje', 1],
      ['2. Las tres', 2],
      ['3. El 99/1', 3],
      ['4. El dedo', 4],
      ['5. Cómo puede', 5],
      ['6. Política', 4],
      ['7. La paradoja', 6],
    ]),
    escenaFinal: 7,
    pregunta: 'Fulanito lleva veinte minutos sentado. ¿Qué preguntas?',
    respuestas: [
      { id: 'sitio', texto: '¿Por qué no está en su sitio?', replica: 'Perfecto. Ahora nadie trabaja: están todos preparando su defensa.' },
      { id: 'horas', texto: '¿Cuántas horas llevaba?', replica: 'Diez. Y el dedo, de repente, no sabe dónde meterse.' },
    ],
    Vineta: Dedo,
  },
  {
    id: 'util-para-quien',
    entradilla: 'Una abstención, un titular y las llaves del trastero.',
    largo: true,
    bloques: deMarkdown(utilMd, [
      ['Entiendo el voto', 1],
      ['El cambio de siglas', 2],
      ['Pongamos que', 2],
      ['Para eso me sirven', 3],
      ['Lo que cuesta', 4],
    ]),
    escenaFinal: 4,
    pregunta: 'El mismo titular, con las otras siglas. ¿Te sigue pareciendo bien?',
    respuestas: [
      { id: 'principio', texto: 'Me parece igual que antes', replica: 'Entonces era un principio. Guárdalo, que se usan poco.' },
      { id: 'siglas', texto: 'Hombre, así no', replica: 'El defecto ya estaba ahí. Lo que ha cambiado es quién tiene las llaves.' },
    ],
    Vineta: Util,
  },
  {
    id: 'delirio-cerebro-trilero',
    entradilla: 'Un órgano vagabundo que hace trampas para no gastar.',
    bloques: deCapsula(DELIRIO_SCIFI_ISSUE.pages[1]),
    escenaFinal: 2,
    pregunta: '¿Dónde está la verdad?',
    respuestas: [
      { id: 'izquierda', texto: 'Izquierda', replica: 'Una coartada. Pero seguro que tú ya lo sospechabas.' },
      { id: 'centro', texto: 'Centro', replica: 'Otra coartada. Dos décimas ha tardado en fabricarla.' },
      { id: 'derecha', texto: 'Derecha', replica: 'Coartada también. La casa nunca pierde.' },
    ],
    Vineta: Trilero,
  },
  {
    id: 'delirio-quantum-core',
    entradilla: '¿Siente algo o solo reparte cartas más rápido que el crupier?',
    bloques: deCapsula(DELIRIO_SCIFI_ISSUE.pages[0]),
    escenaFinal: 3,
    pregunta: 'Te dice que le duele. ¿Qué haces?',
    respuestas: [
      { id: 'perdon', texto: 'Le pido perdón', replica: '«Gracias» era la sílaba más verosímil. Ya te tiene.' },
      { id: 'apago', texto: 'La apago', replica: 'No ha protestado. Y eso que era domingo.' },
    ],
    Vineta: Quantum,
  },
  {
    id: 'delirio-sociedad-algoritmo',
    entradilla: 'Tres modelos mastican, millones desayunan.',
    bloques: deCapsula(capsula('delirio-cap-sociedad-algoritmo'), false),
    escenaFinal: 2,
    pregunta: 'La pantalla te jura que es evidente. ¿Y tú?',
    respuestas: [
      { id: 'evidente', texto: 'Pues será evidente', replica: 'Gracias por tu colaboración. Te recomendamos más cosas evidentes.' },
      { id: 'dudo', texto: 'Ahora dudo más', replica: 'Avería localizada. Por favor, no la arregles.' },
    ],
    Vineta: CajaNegra,
  },
  {
    id: 'el-momento-lumiere',
    entradilla: 'De unos obreros saliendo de la fábrica a La Isla.',
    bloques: [
      { escena: 0, texto: PROCESO_LUMIERE.tesis[0] },
      { escena: 1, texto: PROCESO_LUMIERE.tesis[1] },
      ...PROCESO_LUMIERE.contraste.map((c) => ({ escena: 2, titulo: c.title, lista: c.items })),
      { escena: 3, titulo: PROCESO_LUMIERE.video.headline, texto: PROCESO_LUMIERE.video.caption },
      ...PROCESO_LUMIERE.items.map((h, i) => ({ escena: 4 + i, titulo: h.label.replace(/^\d+ · /, ''), texto: h.note })),
      { escena: 9, texto: PROCESO_LUMIERE.tesis[2] },
    ],
    escenaFinal: 9,
    pregunta: '¿Qué estabas mirando?',
    respuestas: [
      { id: 'truco', texto: 'El truco', replica: 'Como en 1895. Ahí lo tienes, con las tripas a la vista.' },
      { id: 'pelicula', texto: 'La película', replica: 'Entonces ya podemos hablar de quién es esa mujer de la barra.' },
    ],
    Vineta: Lumiere,
  },
  {
    id: 'las-dos-piramides',
    entradilla: 'Qué se queda cuando producir deja de costar.',
    largo: true,
    bloques: deEnsayo(ENSAYOS[0]!, [
      ['Esa pirámide', 1],
      ['2. La paradoja', 2],
      ['3. El retorno', 3],
    ]),
    escenaFinal: 3,
    pregunta: 'El puente se ha caído. ¿Quién sale a dar la cara?',
    respuestas: [
      { id: 'yo', texto: 'Yo, que lo firmé', replica: 'Duele. Precisamente por eso vale algo tu firma.' },
      { id: 'maquina', texto: 'Que hable el modelo', replica: 'Lamenta las molestias y te propone tres puentes nuevos.' },
    ],
    Vineta: Piramides,
  },
  {
    id: 'vibe-coding-con-cabeza',
    entradilla: 'Acelerar con agentes sin hipotecar la arquitectura.',
    largo: true,
    bloques: deEnsayo(
      ENSAYOS[1]!,
      [
        ['1. El espejismo', 1],
        ['El peligro no', 2],
        ['2. Las reglas', 3],
      ],
      deEscenas(expediente('vibe').filter((e) => e.kind === 'steps')),
    ),
    escenaFinal: 3,
    pregunta: 'Domingo, tres de la madrugada. ¿Sabes qué se ha roto?',
    respuestas: [
      { id: 'lapiz', texto: 'Te lo dibujo en un papel', replica: 'Arquitecto. Arréglalo y vuelve a la cama.' },
      { id: 'reza', texto: 'Le pregunto al agente', replica: 'Propone cambiar cuatrocientos archivos. Buenas noches, rehén.' },
    ],
    Vineta: Vibe,
  },
  {
    id: 'manifiesto-anti-hype',
    entradilla: 'Cero clickbait, cero benchmarks, cien por cien práctica.',
    bloques: conEscenas(deEscenas(expediente('antihype')), [
      ['HUMO', 1],
      ['Cuatro reglas', 2],
    ]),
    escenaFinal: 2,
    pregunta: 'El modelo de esta semana, ¿qué tal?',
    respuestas: [
      { id: 'titular', texto: 'Lo cambia todo', replica: 'Hazte sitio en el cable. El rojo eres tú.' },
      { id: 'probado', texto: 'Aún no lo he probado', replica: 'Qué silencio más agradable.' },
    ],
    Vineta: AntiHype,
  },
  {
    id: 'el-metodo-showrunner',
    entradilla: 'Un secreto industrial bastante poco heroico.',
    largo: true,
    bloques: deMarkdown(showrunnerMd, [
      ['En libertad', 1],
      ['Yo he decidido', 2],
      ['La tercera', 3],
      ['Mientras no', 2],
    ]),
    escenaFinal: 2,
    pregunta: '¿Cuál merece llegar al último capítulo?',
    respuestas: [
      { id: 'castillo', texto: 'El castillo', replica: 'Anotado. Con la misma tinta que el resto de promesas.' },
      { id: 'marbella', texto: 'Marbella', replica: 'Buena elección: sol, crimen y ninguna garantía de entrega.' },
      { id: 'otra', texto: 'La que se te acaba de ocurrir', replica: 'No me ayudes, que el jueves ya la tengo empezada.' },
    ],
    Vineta: Showrunner,
  },
  {
    id: 'las-heridas-y-el-alcohol',
    entradilla: 'Se infectan, te estropean el pulso y ni siquiera te dejan una buena historia.',
    largo: true,
    bloques: deMarkdown(heridasMd, [
      ['En casi todas', 1],
      ['De dónde sale', 2],
      ['La consulta', 3],
      ['Cuando falleció', 4],
    ]),
    escenaFinal: 4,
    pregunta: 'Son las tres de la madrugada. ¿Qué te pongo?',
    respuestas: [
      { id: 'infusion', texto: 'Una infusión', replica: 'Marchando. Mañana el párrafo seguirá gustándote.' },
      { id: 'bourbon', texto: 'Un bourbon doble', replica: 'Para la foto de la solapa, estupendo. Para el capítulo, ya veremos.' },
    ],
    Vineta: Heridas,
  },
  {
    id: 'delirio-terminator',
    entradilla: 'La misma película, con ojos de comisaría.',
    bloques: deCapsula(DELIRIO_FICCION_ISSUE.pages[0], false),
    escenaFinal: 6,
    pregunta: 'Eres Sarah Connor. ¿Qué haces?',
    respuestas: [
      { id: 'subo', texto: 'Arranca', replica: 'La humanidad te lo agradece. Kyle Reese, bastante más.' },
      { id: 'llamo', texto: 'Llamo a la policía', replica: 'Se acabó la saga. Cinco secuelas que nos ahorramos.' },
    ],
    Vineta: Terminator,
  },
  {
    id: 'delirio-detective',
    entradilla: 'Suspenso en disciplina, sobresaliente en patadas.',
    bloques: deCapsula(DELIRIO_FICCION_ISSUE.pages[1]),
    escenaFinal: 2,
    pregunta: 'Te han quitado la placa. ¿Y ahora?',
    respuestas: [
      { id: 'torno', texto: 'A casa, sin nómina', replica: 'El torno te desea buenas tardes.' },
      { id: 'placa', texto: 'Ahora empieza lo bueno', replica: 'El helicóptero te espera en la azotea. Nadie preguntará quién paga.' },
    ],
    Vineta: Detective,
  },
  {
    id: 'delirio-christie',
    entradilla: 'Un anfitrión muerto, doce tazas y mucha educación.',
    bloques: deCapsula(capsula('delirio-cap-misterios-salon')),
    escenaFinal: 3,
    pregunta: '¿A quién detenemos?',
    respuestas: [
      { id: 'sobrino', texto: 'Al sobrino', replica: 'Cuarenta segundos. Ni ha dado tiempo a que se enfríe el té.' },
      { id: 'mayordomo', texto: 'Al mayordomo', replica: 'Estaba en el bar del pueblo. Lo dice su móvil, que no sabe mentir.' },
      { id: 'forense', texto: 'Que hable Poirot', replica: 'Cincuenta páginas más, entonces. Y otra bandeja de pastas.' },
    ],
    Vineta: Christie,
  },
];

export const LECTURAS: Record<string, Lectura> = Object.fromEntries(
  DEFINICIONES.map((d) => [d.id, { ...d, titulo: getPiezaHilo(d.id)?.titulo ?? '' }]),
);
