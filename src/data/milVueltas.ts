/**
 * MIL VUELTAS · Canon de "Expediente animado"
 *
 * Cada expediente es una pieza breve (≈2 min) construida como una secuencia
 * de escenas con gramática visual fija. Mismo esqueleto, mismos componentes,
 * distinto tema. Ver docs/mil-vueltas-canon.md para el razonamiento completo.
 *
 * Esqueleto narrativo recomendado (no obligatorio, pero es el canon):
 *   1. TESIS     -> statement   (una afirmación incómoda)
 *   2. PRUEBA    -> pyramids | bars | compare   (el dato o la imagen que la sostiene)
 *   3. GIRO      -> statement | steps           (lo que cambia o lo que hay que hacer)
 *   4. FIRMA     -> quote                        (la frase que se queda)
 *
 * Marcado de énfasis en textos: *palabra* se pinta en dorado.
 */

export type PyramidLayerState = 'solid' | 'eroded';

export interface PyramidLayer {
  label: string;
  state?: PyramidLayerState;
}

export interface BarItem {
  label: string;
  /** 0 - 100 */
  value: number;
  tone?: 'cyan' | 'gold' | 'muted';
  note?: string;
}

export interface StepItem {
  title: string;
  desc: string;
}

export interface CompareColumn {
  title: string;
  tone: 'muted' | 'cyan';
  items: string[];
}

interface SceneBase {
  /** Etiqueta corta para el índice lateral de escenas */
  label: string;
  /** Duración en ms cuando la reproducción automática está activa */
  ms?: number;
}

export interface StatementScene extends SceneBase {
  kind: 'statement';
  kicker?: string;
  text: string;
}

export interface PyramidsScene extends SceneBase {
  kind: 'pyramids';
  kicker?: string;
  before: { title: string; layers: PyramidLayer[] };
  after: { title: string; layers: PyramidLayer[] };
}

export interface BarsScene extends SceneBase {
  kind: 'bars';
  kicker?: string;
  title: string;
  items: BarItem[];
  footnote?: string;
}

export interface StepsScene extends SceneBase {
  kind: 'steps';
  kicker?: string;
  title: string;
  steps: StepItem[];
}

export interface CompareScene extends SceneBase {
  kind: 'compare';
  kicker?: string;
  title: string;
  columns: [CompareColumn, CompareColumn];
}

export interface QuoteScene extends SceneBase {
  kind: 'quote';
  text: string;
  by?: string;
}

export type Scene =
  | StatementScene
  | PyramidsScene
  | BarsScene
  | StepsScene
  | CompareScene
  | QuoteScene;

export interface DossierSection {
  heading: string;
  paragraphs: string[];
}

export interface ExpedienteDossier {
  readTime: string;
  wordCount: string;
  lead: string;
  sections: DossierSection[];
  takeaways?: string[];
}

export interface Expediente {
  id: string;
  num: string;
  menuTitle: string;
  menuSubtitle: string;
  eyebrow: string;
  title: string;
  dek: string;
  tags: string[];
  scenes: Scene[];
  dossier?: ExpedienteDossier;
}

export const EXPEDIENTES: Expediente[] = [
  {
    id: 'piramides',
    num: '01',
    menuTitle: 'LAS DOS PIRÁMIDES',
    menuSubtitle: 'Talento, fama e IA',
    eyebrow: 'EXPEDIENTE #01 · TALENTO, FAMA Y DOMINIO DE IA',
    title: 'LAS DOS PIRÁMIDES',
    dek: 'Qué se queda cuando producir deja de costar.',
    tags: ['IA', 'Criterio', 'Oficio'],
    scenes: [
      {
        kind: 'statement',
        label: 'Tesis',
        kicker: 'TESIS',
        text: 'Producir texto o código competente ya no cuesta casi nada. Lo que *vale* ahora es otra cosa.',
        ms: 7000,
      },
      {
        kind: 'pyramids',
        label: 'Las pirámides',
        kicker: 'PRUEBA',
        before: {
          title: 'ANTES',
          layers: [
            { label: 'Firma' },
            { label: 'Criterio' },
            { label: 'Oficio' },
            { label: 'Repetición' },
          ],
        },
        after: {
          title: 'AHORA',
          layers: [
            { label: 'Firma' },
            { label: 'Criterio' },
            { label: 'Oficio', state: 'eroded' },
            { label: 'Repetición', state: 'eroded' },
          ],
        },
        ms: 9000,
      },
      {
        kind: 'bars',
        label: 'Coste marginal',
        kicker: 'PRUEBA',
        title: 'Coste de producir algo competente',
        items: [
          { label: 'Antes de la IA', value: 100, tone: 'muted' },
          { label: 'Con IA generativa', value: 6, tone: 'cyan' },
          { label: 'Coste de responder por el resultado', value: 100, tone: 'gold', note: 'no baja' },
        ],
        footnote: 'ESCALA ILUSTRATIVA, NO ES UNA MEDICIÓN',
        ms: 8000,
      },
      {
        kind: 'statement',
        label: 'Giro',
        kicker: 'GIRO',
        text: 'El valor se desplaza hacia la *responsabilidad moral*, el *criterio personal* y la *firma* de quien se hace cargo.',
        ms: 7500,
      },
      {
        kind: 'quote',
        label: 'Firma',
        text: 'La máquina puede escribirlo. Alguien tiene que responder por ello.',
        by: 'MIL VUELTAS A LA CABEZA',
        ms: 6000,
      },
    ],
    dossier: {
      readTime: 'Lectura: 5 min',
      wordCount: '1.240 palabras',
      lead: 'La automatización no ha destruido el mérito; ha demolido el refugio de quienes cobraban por mecanografiar obviedades.',
      sections: [
        {
          heading: '1. La colisión de dos pirámides históricas',
          paragraphs: [
            'Durante más de un siglo, el mundo laboral y la creación intelectual compartían una estructura jerárquica predecible. En la base de la pirámide técnica se situaba la mano de obra intensiva: redactores júnior, programadores de mantenimiento, traductores de catálogo y documentalistas. Era una base ancha, pesada, que requería miles de horas para depurar el oficio antes de aspirar a una posición de criterio.',
            'La irrupción de modelos frontera y agentes de código con coste marginal cercano a cero no ha erosionado la cúspide; ha vaporizado la base. Lo que antes llevaba una semana de trabajo repetitivo ahora se resuelve con un prompt estructurado en cuatro segundos. Pero confundir la velocidad de generación con la calidad de la resolución es el pecado capital del hype contemporáneo.',
          ],
        },
        {
          heading: '2. Por qué el coste marginal nulo desplaza el valor',
          paragraphs: [
            'Cuando el coste de producir texto o código competente es cero, la competencia ya no es una ventaja competitiva. El mercado se satura instantáneamente de artefactos "correctos" pero indistinguibles entre sí. Se produce la paradoja de la sobreabundancia: nunca antes fue tan fácil publicar y nunca antes fue tan difícil ser leído.',
            'En este nuevo escenario, el valor económico y reputacional se desplaza en vertical hacia dos atributos no automatizables: el criterio para saber qué no debe construirse y la responsabilidad legal y moral para firmar el resultado cuando las cosas salgan mal.',
          ],
        },
        {
          heading: '3. El rescate de la firma',
          paragraphs: [
            'Nadie contrata a un arquitecto para que dibuje vigas con una regla; se le contrata para que el edificio no se caiga y para que asuma las consecuencias si colapsa. Con la literatura y el software sucede exactamente lo mismo.',
            'Quienes aspiran a refugiarse en la mera operación de herramientas automáticas serán devorados por la siguiente iteración de pesos del modelo. Quienes cultiven una voz propia, un canon riguroso y una firma intransferible encontrarán en la IA un multiplicador implacable.',
          ],
        },
      ],
      takeaways: [
        'Producir rápido sin criterio multiplica la deuda técnica y narrativa.',
        'La firma personal y la responsabilidad moral son el único foso defensivo sostenible.',
        'No delegues en la máquina aquello de lo que no puedas dar cuenta personalmente en producción.',
      ],
    },
  },
  {
    id: 'vibe',
    num: '02',
    menuTitle: 'VIBE CODING CON CABEZA',
    menuSubtitle: 'Dirigir sin perder el control',
    eyebrow: 'EXPEDIENTE #02 · SISTEMAS PROPIOS DIRIGIENDO A LA MÁQUINA',
    title: 'VIBE CODING CON CABEZA',
    dek: 'Acelerar con agentes sin hipotecar la arquitectura.',
    tags: ['Software', 'Agentes', 'Deuda técnica'],
    scenes: [
      {
        kind: 'statement',
        label: 'Tesis',
        kicker: 'TESIS',
        text: 'Programar al *vibe* promete resultados inmediatos. Hasta que el primer servicio *colapsa en producción*.',
        ms: 7500,
      },
      {
        kind: 'compare',
        label: 'Vibe vs protocolo',
        kicker: 'PRUEBA',
        title: 'Dos formas de usar al mismo agente',
        columns: [
          {
            title: 'VIBE',
            tone: 'muted',
            items: [
              'Se pide, se pega, se reza',
              'Nadie sabe por qué funciona',
              'La deuda es invisible',
              'Producción: sorpresa',
            ],
          },
          {
            title: 'PROTOCOLO',
            tone: 'cyan',
            items: [
              'Se diseña, se delega, se verifica',
              'Cada pieza se entiende',
              'La deuda se mide',
              'Producción: previsible',
            ],
          },
        ],
        ms: 9000,
      },
      {
        kind: 'steps',
        label: 'El protocolo',
        kicker: 'GIRO',
        title: 'Cinco reglas para dirigir la máquina',
        steps: [
          { title: 'Arquitectura primero', desc: 'El diseño lo decides tú, antes de pedir una sola línea.' },
          { title: 'Pasos pequeños', desc: 'Cambios revisables, no volcados de mil líneas.' },
          { title: 'Leer lo que entra', desc: 'Si no puedes explicarlo, no entra.' },
          { title: 'Pruebas como barandilla', desc: 'Lo que no se prueba, se rompe en silencio.' },
          { title: 'Rastro de decisiones', desc: 'Dejar escrito el porqué, no solo el qué.' },
        ],
        ms: 11000,
      },
      {
        kind: 'quote',
        label: 'Firma',
        text: 'El agente es un acelerador de titanio. El volante sigue siendo tuyo.',
        by: 'MIL VUELTAS A LA CABEZA',
        ms: 6000,
      },
    ],
  },
  {
    id: 'antihype',
    num: '03',
    menuTitle: 'MANIFIESTO ANTI-HYPE',
    menuSubtitle: 'Más obra y menos ruido',
    eyebrow: 'EXPEDIENTE #03 · CRITERIO HUMANO FRENTE AL RUIDO',
    title: 'MANIFIESTO ANTI-HYPE',
    dek: 'Cero clickbait, cero benchmarks, cien por cien práctica.',
    tags: ['Criterio', 'Método', 'Divulgación'],
    scenes: [
      {
        kind: 'statement',
        label: 'Tesis',
        kicker: 'TESIS',
        text: 'Cada semana hay un modelo nuevo y mil *loros de repetición* anunciándolo. Casi nadie lo ha probado.',
        ms: 7500,
      },
      {
        kind: 'compare',
        label: 'Humo vs obra',
        kicker: 'PRUEBA',
        title: 'Cómo se distingue uno del otro',
        columns: [
          {
            title: 'HUMO',
            tone: 'muted',
            items: [
              'Titular antes que prueba',
              'Tabla de benchmarks',
              'Opina sin haber construido',
              'Aplauso del algoritmo',
            ],
          },
          {
            title: 'OBRA',
            tone: 'cyan',
            items: [
              'Prueba antes que titular',
              'Caso real, reproducible',
              'Construye y luego opina',
              'Criterio que perdura',
            ],
          },
        ],
        ms: 9000,
      },
      {
        kind: 'steps',
        label: 'Las reglas',
        kicker: 'GIRO',
        title: 'Cuatro reglas de la casa',
        steps: [
          { title: 'Probar antes de opinar', desc: 'Sin terminal abierta no hay dictamen.' },
          { title: 'Cero clickbait', desc: 'El título promete lo que el contenido cumple.' },
          { title: 'Cero tablas de benchmarks', desc: 'Importa lo que sirve para hacer algo real.' },
          { title: 'Aplicación práctica', desc: 'Cada pieza deja algo que se puede usar.' },
        ],
        ms: 10000,
      },
      {
        kind: 'quote',
        label: 'Firma',
        text: 'Más obra y menos ruido.',
        by: 'MIL VUELTAS A LA CABEZA',
        ms: 5500,
      },
    ],
  },
];
