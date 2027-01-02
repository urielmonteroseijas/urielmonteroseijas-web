import { allNovelas, type Novela } from './novelas';
import { FENICIA_EXPEDIENTE_I } from './feniciaExpediente';
import { EXPEDIENTES, type Expediente } from './milVueltas';
import { ENSAYOS } from './ensayos';
import {
  CAPSULE_ISSUES_DELIRIOS,
  DELIRIO_FICCION_ISSUE,
  DELIRIO_SCIFI_ISSUE,
  DELIRIO_VIDA_ISSUE,
} from './deliriosReaderData';
import { buildVideoReaderPieces } from './mediaShowcase';
import type { ReaderSpreadPage } from './autorReaderData';
import type { GagId } from '../components/milvueltas/GagVisualStage';
import type { ReaderEndCard, ReaderPiece, VisualTourSlide } from './readerTypes';
import elDedoEssayMarkdown from '../../docs/MIS_LOCURAS_EL_DEDO_ACUSADOR.md?raw';
import votoEssayMarkdown from '../../docs/MIS_LOCURAS_UTIL_PARA_QUIEN.md?raw';
import heridasEssayMarkdown from '../../docs/MIS_LOCURAS_LAS_HERIDAS_Y_EL_ALCOHOL.md?raw';
import showrunnerEssayMarkdown from '../../docs/MIS_LOCURAS_EL_METODO_SHOWRUNNER.md?raw';

function buildNovelEndCard(novela: Novela): ReaderEndCard {
  if (novela.slug === 'la-pequena-fenicia') {
    return {
      kind: 'fenicia-preview',
      eyebrow: 'La Pequeña Fenicia · Novela en desarrollo',
      hook: novela.endHook,
      notesQuestion: 'Elige un hilo de La Pequeña Fenicia y te cuento algo más.',
      notesOptions: [
        {
          id: 'pacto-1962',
          label: 'El pacto de 1962 y Mario Salazar en Málaga',
          revealNote:
            'El Gobierno Civil de 1962 marca todo el edificio moral de la novela: lo que allí se firmó sigue cobrándose treinta años después.',
        },
        {
          id: 'ray-salazar-1995',
          label: 'Ray Salazar, Eugenia y Blanca en los noventa',
          revealNote:
            'La llegada en Ferrari amarillo y camisa hawaiana es solo la fachada: Ray esconde el motivo real de su regreso a la Costa del Sol.',
        },
        {
          id: 'expediente-torremolinos',
          label: 'Los archivos policiales de La Isla de la Libertad',
          revealNote:
            'Ese dossier existe completo en el archivo desclasificado de la novela: puedes abrirlo aquí abajo mismo.',
        },
      ],
      bonusPieceId: 'fenicia-expediente-1',
    };
  }

  const amazonUrl = novela.enlaces_compra?.Amazon ?? 'https://www.amazon.es/';
  const nextNovelMap: Record<string, { id: string; label: string }> = {
    'las-reglas-de-la-noche': {
      id: 'la-sota-de-corazones',
      label: 'Probar La Sota de Corazones',
    },
    'la-sota-de-corazones': {
      id: 'la-pequena-fenicia',
      label: 'Probar el avance de La Pequeña Fenicia',
    },
    'siete-noches-en-el-castillo': {
      id: 'la-bestia',
      label: 'Probar La Bestia',
    },
    'la-bestia': {
      id: 'las-reglas-de-la-noche',
      label: 'Probar Las Reglas de la Noche',
    },
  };
  const nextPick = nextNovelMap[novela.slug];

  return {
    kind: 'buy-book',
    eyebrow:
      novela.saga === 'boke-noir'
        ? `Sigue leyendo ${novela.titulo}`
        : `Novela completa · ${novela.titulo}`,
    hook: novela.endHook,
    ctaLabel: 'Conseguir la novela en Amazon',
    buyUrl: amazonUrl,
    detailPath: `/novelas/${novela.slug}`,
    secondaryPieceId: nextPick?.id,
    secondaryLabel: nextPick?.label,
  };
}

function splitParagraphs(blocks: string[]): string[] {
  return blocks
    .flatMap((block) => block.split(/\n\n+/))
    .map((p) => p.trim())
    .filter(Boolean);
}

function buildFeniciaCinematicPiece(novela: Novela): ReaderPiece {
  const prologoContent = novela.extracto?.[0]?.content ?? [];
  const cap1Content = novela.extracto?.[1]?.content ?? [];

  return {
    id: novela.slug,
    mode: 'cinematic',
    title: novela.titulo,
    subtitle: novela.subtitulo,
    eyebrow: 'Universo Boke Noir · Visor Cinematográfico',
    badge: 'Avance inédito · 2026',
    durationLabel: novela.readTimeLabel,
    cinematic: {
      authorLine: 'Uriel Montero Seijas · 2026',
      editorialTag: 'Boke Noir · ShowReader',
      scenes: [
        {
          id: 'fenicia-1962',
          location: 'Málaga · Diciembre de 1962',
          title: 'El pacto del Gobierno Civil',
          chapterLabel: 'Prólogo · Bajos del Gobierno Civil',
          media: [
            {
              kind: 'image',
              src: '/images/pequena-fenicia.webp',
              alt: 'La Pequeña Fenicia — Dos épocas en la Costa del Sol',
              caption: 'Plano 01 · Dos caras de la misma costa (listo para clip en bucle)',
            },
            {
              kind: 'image',
              src: '/images/char-boss.jpg',
              alt: 'Retrato atmosférico del pacto de 1962',
              caption: 'Plano 02 · El hombre del traje gris que nunca fuma en público',
            },
            {
              kind: 'image',
              src: '/images/boke-noir-hero.webp',
              alt: 'Nocturno en la costa mediterránea',
              caption: 'Plano 03 · El territorio que se repartieron aquella noche',
            },
          ],
          situation: splitParagraphs(prologoContent),
          thoughts: {
            heading: 'Subtexto · Valcárcel vs. Salazar',
            lead: 'Ofrecer un pacto a esa gente… El Caudillo ha perdido la cabeza.',
            paragraphs: [
              'El teniente coronel Joaquín Valcárcel cruza el umbral con la repulsión intacta de un militar chapado a la antigua: ha ganado una guerra, pero siente que acaba de entregar la costa a delincuentes extranjeros por orden superior.',
              'Al otro lado de la mesa de caoba, Mario Salazar observa exactamente la misma habitación con la frialdad opuesta. Donde el oficial pone distancia y asco, Salazar ve liquidez, impunidad y el plano maestro de los próximos treinta años.',
              'Cuando Valcárcel cierra la puerta, Salazar enciende un cigarro con mechero de plata: ese gesto lento no es un hábito, es el cambio de guardia real en Málaga.',
            ],
          },
          scriptNotes: {
            slugline: 'INT. SÓTANO DEL GOBIERNO CIVIL (MÁLAGA) — NOCHE (DICIEMBRE, 1962)',
            action:
              'Habitación sin ventanas. Humo denso acumulado bajo una lámpara colgante. Una docena de hombres de la OAS y contactos argelinos rodean una mesa de caoba bajada de la planta alta. Al extremo opuesto, Mario Salazar escucha inmóvil con traje gris italiano.',
            sections: [
              {
                label: 'Plano',
                body: 'Medio corto bajo luz cenital dura. El guante negro de Valcárcel y su bastón entran en cuadro antes que su rostro. Contraste fuerte entre el uniforme rígido y el humo suspendido.',
              },
              {
                label: 'Sonido',
                body: [
                  'Murmullo superpuesto en francés y árabe que se corta en seco al abrirse la puerta.',
                  'Golpe seco de la carpeta de cuero sobre la caoba.',
                  'Pasos irregulares del bastón alejándose por el pasillo de piedra.',
                  'Chasquido metálico del mechero de plata de Salazar rompiendo el silencio.',
                ],
              },
              {
                label: 'Cámara',
                body: 'Travelling lateral lentísimo recorriendo los rostros tensos alrededor de la mesa hasta detenerse en el primer plano de Mario Salazar exhalando el humo con una sonrisa calculada.',
              },
              {
                label: 'Nota del director',
                body: 'Escena fundacional del universo Boke Noir. Ideal para abrir con un clip en bucle de 6–8 segundos: humo ascendente bajo la lámpara y el encendido lento del mechero de plata.',
              },
            ],
          },
        },
        {
          id: 'fenicia-1995-club',
          location: 'Marbella · Junio de 1995',
          title: 'Agua con gas en el Beach Club',
          chapterLabel: 'Capítulo 1 · Suerte (Parte I)',
          media: [
            {
              kind: 'image',
              src: '/images/reglas-noche-optimized.webp',
              alt: 'Atardecer y noche en Marbella',
              caption: 'Plano 01 · El sol de junio sobre la costa de Marbella',
            },
            {
              kind: 'image',
              src: '/images/pequena-fenicia.webp',
              alt: 'Villa y atardecer en la Costa del Sol',
              caption: 'Plano 02 · El lujo silencioso de La Buganvilla',
            },
          ],
          situation: splitParagraphs(cap1Content.slice(0, 4)),
          thoughts: {
            heading: 'Pensamientos de Klaus-Otto Zimmerman',
            lead: 'El alcohol nublaba el juicio, y Klaus no se permitía ese lujo ni en su propio cumpleaños.',
            paragraphs: [
              'Más de treinta años en Marbella han convertido al banquero alemán en el guardián silencioso del dinero viejo de la costa. Para Klaus, el verdadero poder nunca hace ruido ni presume en la entrada.',
              'Al ver acercarse a Eugenia Aguilera, inteligente y segura, no logra entender qué la une a un Salazar de fortuna repentina. Conoció al abuelo en otra época y sabe que los apellidos en la Costa del Sol siempre arrastran facturas pendientes.',
            ],
          },
          scriptNotes: {
            slugline: 'EXT. TERRAZA ELEVADA DEL BEACH CLUB (MARBELLA) — ATARDECER (1995)',
            action:
              'Luz dorada de junio cayendo sobre el Mediterráneo. Toldos blancos movidos por la brisa. Klaus-Otto Zimmerman, impecable y adusto, rechaza el champán con un gesto mínimo y pide agua con gas.',
            sections: [
              {
                label: 'Plano',
                body: 'Plano general luminoso que contrasta radicalmente con el sótano claustrofóbico de 1962. Luego plano medio de Klaus observando el jardín desde arriba, como un relojero midiendo piezas.',
              },
              {
                label: 'Sonido',
                body: [
                  'Piano amortiguado desde el otro extremo de la piscina.',
                  'Tintineo suave de copas y conversaciones fragmentadas en tres idiomas.',
                  'Brisa marina golpeando la lona tensa de los toldos.',
                ],
              },
              {
                label: 'Cámara',
                body: 'Steadicam fluida siguiendo a Eugenia entre los invitados hasta el encuentro con Klaus y la llegada medida de Mario Luque.',
              },
              {
                label: 'Nota del director',
                body: 'El salto de 1962 a 1995 debe sentirse en el color: del humo gris-ámbar del Gobierno Civil al sol cegador del Mediterráneo. Mismo poder, distinto escaparate.',
              },
            ],
          },
        },
        {
          id: 'fenicia-1995-ferrari',
          location: 'Puerto Banús · Noche de 1995',
          title: 'El Ferrari amarillo y el ron L-P-F',
          chapterLabel: 'Capítulo 1 · Suerte (Parte II)',
          media: [
            {
              kind: 'image',
              src: '/images/sota-corazones.webp',
              alt: 'Noche criminal en la Costa del Sol',
              caption: 'Plano 01 · Copas vibrando cuando ruge el motor en la entrada',
            },
            {
              kind: 'image',
              src: '/images/pequena-fenicia.webp',
              alt: 'La Pequeña Fenicia — Botella L-P-F',
              caption: 'Plano 02 · L-P-F: La Pequeña Fenicia',
            },
          ],
          situation: splitParagraphs(cap1Content.slice(10)),
          thoughts: {
            heading: 'Monólogo interior · Ray Salazar',
            lead: 'Si te gusta de noche, es vicio; si te gusta de día, es amor. Jenny me gusta a las tres de la tarde y a las dos de la mañana. Mala señal.',
            paragraphs: [
              'Ray llega tarde, con camisa hawaiana, vaqueros y deportivas blancas a una fiesta de etiqueta, llevando un anillo de compromiso escondido en la guantera del Ferrari amarillo.',
              'Bajo la fachada de nuevo rico irreverente late una sospecha constante: todos quieren algo de él —casi siempre dinero—, y la pregunta real que le quema es cómo pedir matrimonio a una mujer a la que no puede contarle su pasado.',
            ],
          },
          scriptNotes: {
            slugline: 'EXT. ENTRADA DEL CLUB / BARRA — NOCHE (1995)',
            action:
              'Un Ferrari amarillo descapotable irrumpe rompiendo el murmullo elegante. Ray Salazar baja con arrogancia calculada, besa a Eugenia sin prisa ante la mirada congelada de Klaus y choca de frente con la entrada teatral de Blanca Segura y su botella de ron L-P-F.',
            sections: [
              {
                label: 'Plano',
                body: 'Detalle del estuche del anillo cerrándose en la guantera; corte rápido a las copas de champán vibrando sobre la bandeja de un camarero.',
              },
              {
                label: 'Sonido',
                body: [
                  'Rugido grave del motor V8 cortando la música de piano.',
                  'Carraspeo seco de Klaus-Otto Zimmerman ignorado por completo.',
                  'Carcajada descarada de Blanca Segura al recitar «Love, Peace and Fornication».',
                ],
              },
              {
                label: 'Cámara',
                body: 'Cámara al hombro nerviosa dentro del coche para el monólogo de Ray; plano secuencia elegante al cruzar la barra para marcar el choque de mundos entre Ray, Eugenia, Mario y Blanca.',
              },
              {
                label: 'Nota del director',
                body: 'El cierre con el brindis de Blanca y las letras doradas L-P-F conecta el humor ácido de Ray con el legado oscuro que arrancó en 1962.',
              },
            ],
          },
        },
        {
          id: 'fenicia-expediente-1-motion',
          location: 'Torremolinos · Costa del Sol (1963–1971)',
          title: 'Expediente I: La Isla de la Libertad',
          chapterLabel: 'Archivo desclasificado · Evolución del Pacto',
          media: [
            {
              kind: 'image',
              src: '/images/char-boss.jpg',
              alt: 'Expediente I: La Isla de la Libertad',
              caption: 'Listo para enlazar tu clip de vídeo de manos veteranas en la Olivetti',
            },
          ],
          dossierMotion: {
            dossierCode: 'EXPEDIENTE I · ARCHIVO RESERVADO',
            classification: 'COSTA DEL SOL · 1963–1971 · OLIVETTI STUDIO',
            beats: [
              {
                id: 'beat-1963',
                year: '1963',
                code: 'FASE 01 · TORREMOLINOS',
                headline: '«La Isla de la Libertad»',
                typewriterLine:
                  'Nadie explica dónde están los límites ni quién los hace cumplir. La respuesta es obvia: no hay límites.',
                stamp: 'DIVISAS SIN CONTROL',
                metrics: [
                  { label: 'Zona', value: 'MÁLAGA' },
                  { label: 'Prioridad', value: 'DIVISAS' },
                  { label: 'Límites', value: '0' },
                ],
              },
              {
                id: 'beat-1965',
                year: '1965',
                code: 'FASE 02 · LAS RATAS',
                headline: 'El dinero atrae a las ratas: «El Rubio»',
                typewriterLine:
                  'Apenas veinte años, ocho o diez muchachos en playas y locales. Sin denuncias no hay diligencias; sin diligencias no hay detenciones.',
                stamp: 'EXPEDIENTE ABIERTO',
                metrics: [
                  { label: 'Cabecilla', value: 'EL RUBIO' },
                  { label: 'Banda', value: '8–10' },
                  { label: 'Denuncias', value: 'NULAS' },
                ],
              },
              {
                id: 'beat-1967',
                year: '1967',
                code: 'FASE 03 · EL ERROR FUNDACIONAL',
                headline: 'El Estado delega el orden en Mario Salazar',
                typewriterLine:
                  'Las instrucciones no nacieron en el Gobierno Civil. Salazar obtuvo resultados inmediatos y sin expedientes.',
                nodes: [
                  { label: 'Instancias ???', sub: 'Conducto ajeno al mando', tone: 'red' },
                  { label: 'Gobernador', sub: 'Ejecutor provincial', tone: 'muted' },
                  { label: 'Mario Salazar', sub: 'Control y red local', tone: 'gold' },
                  { label: 'Ex-OAS + El Rubio', sub: 'Choque y captación', tone: 'cyan' },
                ],
              },
              {
                id: 'beat-1971',
                year: '1971',
                code: 'FASE 04 · ADVERTENCIA FINAL',
                headline: 'Un edificio sin cimientos',
                typewriterLine:
                  'Un sistema que depende de la buena voluntad de un criminal no es un sistema: es una apuesta. Y las apuestas se pierden.',
                stamp: 'ADVERTENCIA ARCHIVADA',
                metrics: [
                  { label: 'Delito callejero', value: '↓ 95%' },
                  { label: 'Poder cedido', value: 'TOTAL' },
                  { label: 'Riesgo', value: 'CRÍTICO' },
                ],
              },
            ],
          },
          situation: [
            'Torremolinos es conocida como el no-lugar, la ciudad o la isla de la libertad. No es una isla ni una ciudad, es un barrio adscrito al municipio de Málaga. La metáfora funciona en el extranjero como sinónimo de lugar aislado. Es cierto: mientras intentamos que los españoles vivan de acuerdo con la ética cristiana que tanto necesitamos, la Costa del Sol representa la degeneración absoluta de la sociedad. Es el destino favorito de una clase de personas que buscan algo más que sol y playa. Han encontrado lo que les falta en sus países: la certeza absoluta de que pueden hacer cualquier cosa sin que nadie haga preguntas.',
            'El dinero que entra con gran alegría en el país ha facilitado el proceso de transición. Las autoridades nacionales han permitido que se construyan hoteles donde antes había huertas familiares; restaurantes en las antiguas casas de los pescadores; lugares destinados al vicio y el pecado donde antes había orden. Un turista de clase media alemán puede vivir en la Costa del Sol como un aristócrata; un hombre adinerado puede hacerlo como un rey. Nadie pone orden, todos miran hacia otro lado.',
            'Se toleran conductas que en cualquier otro punto de la nación serían objeto de intervención inmediata por parte de las autoridades. La explicación oficial es sencilla: el turismo genera divisas; las divisas son necesarias para el desarrollo económico de la nación, y los extranjeros tienen costumbres diferentes que deben respetarse dentro de ciertos límites. Lo que nadie explica es dónde están esos límites, ni quién se encarga de hacerlos cumplir. La respuesta, como resulta obvio, es que no hay límites y que nadie tiene intención de establecerlos.',
            '***',
            'El dinero, como siempre ocurre, atrae a las ratas. A medida que la Costa del Sol se consolida como ese destino turístico que tanto deseaban los empresarios afines al régimen, aparecen grupos de delincuentes comunes. Merece mención aparte el caso de un joven malagueño al que sus asociados conocían como «El Rubio». Con apenas veinte años y una inteligencia que habría merecido mejor destino, lideraba una banda de ocho o diez muchachos que operaban en las playas y los locales nocturnos de Torremolinos con una audacia que rayaba en la temeridad.',
            'Sin embargo, las autoridades provinciales optaron por una solución diferente. Una solución que, a juicio de quien escribe estas líneas, constituye el error fundacional del que se derivan todos los males posteriores: el mismo gobernador de la provincia solicitó la ayuda de un empresario llamado Mario Salazar. La tarea de mantener el orden en la Costa del Sol fue delegada a un particular: Mario Salazar y sus contactos de la OAS.',
            'Cuando la banda de El Rubio fue localizada por los hombres de Salazar, cabía esperar un castigo ejemplar. En cambio, El Rubio fue conducido ante Salazar y, tras una conversación cuyo contenido se desconoce, fue incorporado a la organización. En menos de un año, la delincuencia callejera en Torremolinos se redujo a niveles insignificantes. Las autoridades celebraron el resultado sin preguntar por el método.',
            '***',
            'Debo consignar aquí un hecho que he descubierto recientemente y que me produce una inquietud que no soy capaz de articular del todo. Las instrucciones para la implantación de este sistema no se originaron en el Gobierno Civil de Málaga. El gobernador fue un ejecutor, no un autor. Las directrices procedían de instancias superiores, canalizadas a través de conductos que no se correspondían con la cadena de mando habitual.',
            'Lo que se ha construido es un sistema que se alimenta de su propio éxito. Pero un sistema que depende de la buena voluntad de un criminal para su mantenimiento no es un sistema: es una apuesta. Y las apuestas, por definición, se pierden. Bastará con que cambie una sola de sus variables —un nuevo gobierno, nuevos criminales, la desaparición de Salazar— para que se venga abajo. Quien deba leer estas líneas, si es que alguien las lee algún día, sabrá que la advertencia fue hecha a tiempo.',
          ],
          thoughts: {
            heading: 'Claves del Expediente I',
            lead: 'El gobernador fue un ejecutor, no un autor.',
            paragraphs: [
              'Este dossier cierra el primer capítulo mostrando el puente real entre la reunión de diciembre de 1962 y el ecosistema de poder que heredan Mario Luque, Klaus-Otto Zimmerman y Ray Salazar décadas después.',
              'La voz anónima del informe —un veterano servidor del Estado escribiendo en su Olivetti— introduce la sombra de una instancia superior que sobrevolará toda la novela.',
            ],
          },
          scriptNotes: {
            slugline: 'INT. DESPACHO PRIVADO — NOCHE (1971) · PIEZA MOTION GRAPHICS',
            action:
              'Primer plano cenital de una máquina de escribir Olivetti clásica. Dedos curtidos, de alguien entrado en años que ha servido décadas al Estado, golpean las teclas con cadencia firme. Sobre el papel van apareciendo fechas, sellos y líneas de conexión.',
            sections: [
              {
                label: 'Plano visual (Vídeo en bucle)',
                body: 'Plano detalle de las manos veteranas sobre las teclas de la Olivetti + luz cálida de flexo sobre papel envejecido. Puede integrarse directamente pasando `videoBgSrc` al componente DossierMotionStage.',
              },
              {
                label: 'Diseño sonoro',
                body: [
                  'Golpeo metálico real de teclas Olivetti (ya sintetizado en vivo al pulsar «Olivetti ON»).',
                  'Timbre de retorno de carro al saltar de 1963 → 1965 → 1967 → 1971.',
                  'Espacio listo para pista de voz en off grave narrando el informe.',
                ],
              },
              {
                label: 'Motion Graphics',
                body: 'Tipografía mecanografiada sincronizada, métricas clave, organigrama animado de cuatro nodos (Instancias ??? → Gobernador → Salazar → Ex-OAS) y golpe final del sello rojo «ADVERTENCIA ARCHIVADA».',
              },
            ],
          },
        },
      ],
    },
    endCard: buildNovelEndCard(novela),
  };
}

function buildNovelPiece(novela: Novela): ReaderPiece {
  if (novela.slug === 'la-pequena-fenicia') {
    return buildFeniciaCinematicPiece(novela);
  }
  return {
    id: novela.slug,
    mode: 'text',
    title: novela.titulo,
    subtitle: novela.subtitulo,
    eyebrow:
      novela.saga === 'boke-noir'
        ? 'Universo Boke Noir · Muestra gratuita'
        : 'Obra independiente · Muestra gratuita',
    badge: novela.estado === 'desarrollo' ? 'Avance inédito' : 'Extracto real',
    durationLabel: novela.readTimeLabel,
    text: {
      chapters: novela.extracto ?? [],
    },
    endCard: buildNovelEndCard(novela),
  };
}

function buildDelirioTourPiece(
  id: string,
  page: ReaderSpreadPage,
  eyebrow: string,
  badge: string,
  nextPieceId: string,
  nextLabel: string,
  gagId?: GagId,
  secondaryPath = '/delirios',
): ReaderPiece {
  const slides: VisualTourSlide[] = [];

  if (gagId) {
    slides.push({
      kind: 'gag-stage',
      id: `${id}-gag`,
      title: 'Escena interactiva',
      headline: page.title,
      caption: page.lead,
      gagId,
    });
  } else {
    slides.push({
      kind: 'milvueltas-scene',
      id: `${id}-tesis`,
      title: 'La premisa',
      scene: {
        kind: 'statement',
        label: 'Premisa',
        kicker: eyebrow,
        text: page.lead,
      },
    });
  }

  if (page.animation) {
    slides.push({
      kind: 'milvueltas-scene',
      id: `${id}-bars`,
      title: page.animation.title,
      scene: {
        kind: 'bars',
        label: 'Datos',
        kicker: page.animation.kicker,
        title: page.animation.title,
        items: page.animation.bars,
        footnote: 'ESCALA SATÍRICA ILUSTRATIVA',
      },
    });
    slides.push({
      kind: 'milvueltas-scene',
      id: `${id}-compare`,
      title: 'Mito vs. Realidad',
      scene: {
        kind: 'compare',
        label: 'Contraste',
        kicker: 'CAREO',
        title: page.title,
        columns: [
          {
            title: page.animation.comparison.leftTitle,
            tone: 'muted',
            items: page.animation.comparison.leftItems,
          },
          {
            title: page.animation.comparison.rightTitle,
            tone: 'cyan',
            items: page.animation.comparison.rightItems,
          },
        ],
      },
    });
  }

  if (page.highlightBox) {
    slides.push({
      kind: 'milvueltas-scene',
      id: `${id}-quote`,
      title: page.highlightBox.label,
      scene: {
        kind: 'quote',
        label: 'Veredicto',
        text: page.highlightBox.text.replace(/^[«"]|[»"]$/g, ''),
        by: 'URIEL MONTERO SEIJAS · DELIRIOS CON MÉTODO',
      },
    });
  }

  return {
    id,
    mode: 'visual-tour',
    title: page.title,
    subtitle: page.subtitle,
    eyebrow,
    badge,
    durationLabel: page.readTime,
    visualTour: {
      slides,
      fullEssayTitle: `${page.title} · Lectura completa`,
      fullEssayChapters: [
        {
          id: 1,
          title: page.title,
          subtitle: page.subtitle,
          content: [[page.lead, ...page.paragraphs].join('\n\n')],
        },
      ],
    },
    endCard: {
      kind: 'next-piece',
      eyebrow: 'Sigue en Mil Vueltas',
      title: '¿Otra vuelta de tuerca o saltamos a las novelas?',
      description: 'Pasa a la siguiente pieza animada o entra directo en la ficción.',
      targetPieceId: nextPieceId,
      ctaLabel: nextLabel,
      secondaryPath,
      secondaryLabel: 'Volver a Mil Vueltas',
    },
  };
}

function buildMilVueltasPiece(
  id: string,
  exp: Expediente,
  ensayoIndex: number | null,
  nextPieceId: string,
  nextLabel: string,
): ReaderPiece {
  const longEnsayo = ensayoIndex !== null ? ENSAYOS[ensayoIndex] : null;

  const fullEssayChapters = longEnsayo
    ? longEnsayo.sections.map((section, idx) => ({
        id: idx + 1,
        title: section.heading,
        subtitle: idx === 0 ? longEnsayo.lead : undefined,
        epigraph: section.quote ? { quote: section.quote } : undefined,
        content: [
          idx === longEnsayo.sections.length - 1
            ? [...section.paragraphs, ...longEnsayo.conclusion].join('\n\n')
            : section.paragraphs.join('\n\n'),
        ],
      }))
    : exp.dossier
      ? exp.dossier.sections.map((section, idx) => ({
          id: idx + 1,
          title: section.heading,
          subtitle: idx === 0 ? exp.dossier?.lead : undefined,
          content: [section.paragraphs.join('\n\n')],
        }))
      : undefined;

  return {
    id,
    mode: 'visual-tour',
    title: exp.title,
    subtitle: exp.dek,
    eyebrow: exp.eyebrow,
    badge: 'Expediente animado · 2 min',
    durationLabel: longEnsayo ? longEnsayo.readTime : '2 min',
    visualTour: {
      slides: exp.scenes.map((scene, idx) => ({
        kind: 'milvueltas-scene' as const,
        id: `${id}-scene-${idx}`,
        title: scene.label,
        scene,
      })),
      fullEssayTitle: longEnsayo
        ? `${longEnsayo.title} · Ensayo íntegro`
        : exp.dossier
          ? `${exp.title} · Dossier escrito`
          : undefined,
      fullEssayChapters,
    },
    endCard: {
      kind: 'next-piece',
      eyebrow: 'Del análisis a la acción',
      title: 'La teoría termina donde empieza la sangre en Marbella.',
      description:
        'Salta a otra pieza del cuaderno o abre gratis los primeros capítulos de La Pequeña Fenicia.',
      targetPieceId: nextPieceId,
      ctaLabel: nextLabel,
      secondaryPath: '/delirios?col=mil-vueltas',
      secondaryLabel: 'Ver todos los expedientes',
    },
  };
}

const BIOGRAFIA_APOCRIFA_PIECE: ReaderPiece = {
  id: 'biografia-apocrifa',
  mode: 'visual-tour',
  title: 'Biografía Apócrifa',
  subtitle: '6 pruebas gráficas irrefutables (o cómo mentir con elegancia en una solapa)',
  eyebrow: 'Personalidad del autor · Recorrido visual',
  badge: 'Visual tour · 6 láminas',
  durationLabel: '2 min',
  visualTour: {
    slides: [
      {
        kind: 'image',
        id: 'midnight-mansion',
        kicker: 'LÁMINA 01 / 06 · LA MANSIÓN',
        title: 'Portada de «Midnight in the Mansion»',
        src: '/images/autor-fama/midnight-mansion-cover.jpg',
        alt: 'Montaje editorial apócrifo en portada estilo revista nocturna de los años setenta',
        caption:
          'Bata de terciopelo sobre camisa hawaiana, pipa ceremonial y Hugh Hefner rumiando el desahucio al fondo del salón. Si vas a inflar una solapa editorial, hazlo sin pedir perdón.',
        footnote: 'Archivo apócrifo #01 · Cero postureo literario.',
      },
      {
        kind: 'image',
        id: 'oscar-spielberg',
        kicker: 'LÁMINA 02 / 06 · HOLLYWOOD',
        title: 'El incidente Spielberg en el Dolby Theatre',
        src: '/images/autor-fama/oscar-spielberg.jpg',
        alt: 'Forcejeo humorístico por una estatuilla de cine con Steven Spielberg',
        caption:
          'Steven defendía cuatro décadas de prestigio institucional en esmoquin. Yo defendía el plano secuencia de la Costa del Sol en camisa de flores. La estatuilla sigue en revisión arbitral.',
        footnote: 'Prueba pericial #02 · Los Ángeles.',
      },
      {
        kind: 'image',
        id: 'paseo-fama',
        kicker: 'LÁMINA 03 / 06 · OBRA CIVIL',
        title: 'Cemento fresco sin esperar al permiso municipal',
        src: '/images/autor-fama/cemento-paseo-fama.jpg',
        alt: 'Escena humorística dejando huellas en el cemento fresco ante la cuadrilla de obra',
        caption:
          'Mientras media industria espera que un comité apruebe su placa conmemorativa, en Málaga resolvemos el trámite antes de que fragüe la acera.',
        footnote: 'Prueba pericial #03 · Cemento rápido.',
      },
      {
        kind: 'image',
        id: 'nobel-camisa',
        kicker: 'LÁMINA 04 / 06 · ESTOCOLMO',
        title: 'El Nobel recibido en camisa hawaiana',
        src: '/images/autor-fama/nobel-camisa-flores.jpg',
        alt: 'Rueda de prensa ficticia recibiendo la medalla del Nobel en camisa de flores',
        caption:
          'El crimen nórdico exige niebla, abrigo gris y tristeza existencial. Boke Noir demuestra que los crímenes más turbios se firman a mediodía bajo un sol que derrite el asfalto.',
        footnote: 'Konserthuset · Etiqueta discutida.',
      },
      {
        kind: 'image',
        id: 'nobel-gala',
        kicker: 'LÁMINA 05 / 06 · LA ACADEMIA',
        title: 'Protocolo escandinavo bajo presión tropical',
        src: '/images/autor-fama/nobel-academica.jpg',
        alt: 'Entrega ceremonial apócrifa en salón dorado académico',
        caption:
          'Toda tragedia griega gana pulso cuando el coro lleva gafas de sol. Y toda solapa de escritor gana honestidad cuando reconoce desde la primera línea que te está tomando el pelo.',
        footnote: 'Salón Dorado · Fallo apócrifo.',
      },
      {
        kind: 'image',
        id: 'yate-campo',
        kicker: 'LÁMINA 06 / 06 · TRABAJO DE CAMPO',
        title: 'Auditoría de sociedades pantalla frente a Marbella',
        src: '/images/autor-fama/gintonic-yate.jpg',
        alt: 'Escena en cubierta marítima con copa frente a la Costa del Sol',
        caption:
          'Fin del chiste: en realidad paso las horas frente al teclado escribiendo ficción criminal, depurando software para romper el libro plano y evitando que Hacienda cuestione mis facturas.',
        footnote: 'Costa del Sol · Regreso a la realidad.',
      },
    ],
  },
  endCard: {
    kind: 'next-piece',
    eyebrow: 'Fin del recorrido apócrifo',
    title: 'Vale, todo esto era mentira. Ahora lee 2 minutos de verdad.',
    description:
      'El humor es el envoltorio; la ficción es en serio. Abre ahora el prólogo real de Las Reglas de la Noche en Marbella.',
    targetPieceId: 'las-reglas-de-la-noche',
    ctaLabel: 'Leer Las Reglas de la Noche',
    secondaryPath: '/autor',
    secondaryLabel: 'Ir a El Autor',
  },
};

const EL_DEDO_ACUSADOR_PIECE: ReaderPiece = {
  id: 'el-dedo-acusador',
  mode: 'visual-tour',
  title: 'El dedo acusador',
  subtitle: 'Cómo quien incumple acaba fijando las condiciones para pedirle cuentas',
  eyebrow: 'Delirios con método · Hipótesis 01',
  badge: 'Ensayo visual · 90 s',
  durationLabel: '90 s + ensayo',
  visualTour: {
    slides: [
      {
        kind: 'dedo-scene',
        id: 'dedo-1',
        title: 'El trabajo',
        kicker: 'ESCENA 01 / 05 · EL REPARTO REAL',
        headline: 'Uno saca adelante noventa y nueve partes. El otro vigila la pausa del cigarrillo.',
        detail: 'Lo que alguien deja pendiente termina silenciosamente en la mesa de sus compañeros.',
        visualVariant: 0,
      },
      {
        kind: 'dedo-scene',
        id: 'dedo-2',
        title: 'La vigilancia',
        kicker: 'ESCENA 02 / 05 · EL DESVÍO DE ATENCIÓN',
        headline: 'Dejamos de mirar lo que se ha construido. Miramos a quién señala el dedo.',
        detail: 'Una pausa visible empieza a ocupar más conversación que noventa y nueve entregas cumplidas.',
        visualVariant: 1,
      },
      {
        kind: 'dedo-scene',
        id: 'dedo-3',
        title: 'El encuadre',
        kicker: 'ESCENA 03 / 05 · ASIMETRÍA DE RELATO',
        headline: 'Mi acierto mínimo me representa. Tu mínimo desliz te define.',
        detail: 'La contribución del primero se vuelve invisible; la única pieza del segundo se multiplica en el relato.',
        visualVariant: 2,
      },
      {
        kind: 'dedo-scene',
        id: 'dedo-4',
        title: 'El grupo',
        kicker: 'ESCENA 04 / 05 · EL CONTAGIO',
        headline: 'El dedo necesita que el grupo acepte su vara de medir desigual.',
        detail: 'Cuando el entorno compra ese marco, los que producen dejan de arriesgar para dedicarse a cubrirse las espaldas.',
        visualVariant: 3,
      },
      {
        kind: 'dedo-scene',
        id: 'dedo-5',
        title: 'La paradoja',
        kicker: 'ESCENA 05 / 05 · EL COSTE OCULTO',
        headline: 'Quien incumple consigue que los demás tengan que ser perfectos para exigirle cuentas.',
        detail: '¿Qué ocurre en cualquier equipo cuando protegerse resulta más rentable que contribuir?',
        visualVariant: 4,
      },
    ],
    fullEssayTitle: 'El dedo acusador — Ensayo completo',
    fullEssayMarkdown: elDedoEssayMarkdown,
  },
  endCard: {
    kind: 'next-piece',
    eyebrow: 'Sigue explorando',
    title: '¿Te quedas con las ideas o saltas a la ficción?',
    description:
      'Puedes continuar con el dossier visual «Las Dos Pirámides» sobre IA y criterio personal, o cambiar de tercio con Boke Noir.',
    targetPieceId: 'las-dos-piramides',
    ctaLabel: 'Ver Las Dos Pirámides',
    secondaryPath: '/delirios',
    secondaryLabel: 'Ir a Delirios y Ensayos',
  },
};

const EL_MOMENTO_LUMIERE_PIECE: ReaderPiece = {
  id: 'el-momento-lumiere',
  mode: 'visual-tour',
  title: 'El Momento Lumière',
  subtitle: 'De «Obreros saliendo de la fábrica» al Piloto #01 real: Blender 3D → 35mm',
  eyebrow: 'Mil Vueltas · Expediente #00 · Manifiesto + Piloto #01',
  badge: 'Tesis + Vídeo 50/50',
  durationLabel: '2 min · Vídeo + Visual',
  visualTour: {
    slides: [
      {
        kind: 'milvueltas-scene',
        id: 'lumiere-1895',
        title: '1895 · La fábrica',
        scene: {
          kind: 'statement',
          label: '1895',
          kicker: 'TESIS 01 / 06 · OBREROS SALIENDO DE LA FÁBRICA',
          text: 'En 1895 el público aplaudía a unos obreros saliendo de una fábrica. No les importaba la historia: les fascinaba el truco de la cámara.',
        },
      },
      {
        kind: 'milvueltas-scene',
        id: 'lumiere-hoy',
        title: 'Hoy · El bucle de la IA',
        scene: {
          kind: 'statement',
          label: '2026',
          kicker: 'TESIS 02 / 06 · LA BOCA ABIERTA',
          text: 'Hoy pasa exactamente lo mismo: miles de canales hacen vídeos sobre lo que hace el modelo nuevo de la semana. La tecnología vuelve a comerse a la película.',
        },
      },
      {
        kind: 'milvueltas-scene',
        id: 'lumiere-compare',
        title: 'Herramienta vs. Obra',
        scene: {
          kind: 'compare',
          label: 'Contraste',
          kicker: 'TESIS 03 / 06 · EL CAMBIO DE FOCO',
          title: 'El Momento Lumière',
          columns: [
            {
              title: 'Hacer vídeos sobre la IA',
              tone: 'muted',
              items: [
                'Abrir la boca con cada lanzamiento semanal',
                'Enseñar demos vacías sin historia detrás',
                'Interés efímero en la herramienta, cero obra',
              ],
            },
            {
              title: 'Hacer vídeos creando contenido',
              tone: 'cyan',
              items: [
                'Novelas, universos, cómics y microdramas reales',
                'Enseñar el proceso honesto de construir cada pieza',
                'La tecnología desaparece; lo que importa es la película',
              ],
            },
          ],
        },
      },
      {
        kind: 'video-showcase',
        id: 'lumiere-piloto-video',
        title: 'Piloto #01 · Vídeo 50/50',
        kicker: 'PRUEBA 04 / 06 · PILOTO #01 · DISCOTECA LA ISLA (WEBSERIE ABIGAÍL)',
        headline: 'Del bloqueado 3D en Blender al plano secuencia en 35mm',
        caption:
          'Bloqueamos cada pared, foco y recorrido de cámara en Blender (del coche a la barra pasando por la entrada y la pista). La IA no inventa el plano: lo revela con luz y textura cinematográfica.',
        pipelineBadge: 'Blender 5.1 · Nano Banana · Gemini Omni 1.2 · FFmpeg',
        tracks: [
          {
            id: 'split-50-50',
            label: 'Comparativa 50/50',
            src: '/videos/piloto-lumiere/la-isla-50-50.mp4',
            poster: '/images/piloto-lumiere/photo-02b-giro.webp',
            note: 'Izquierda: cámara real en Blender 3D (EEVEE). Derecha: revelado 35mm continuo con Omni 1.2 Flash. Sincronizado tramo a tramo (13,2 s).',
          },
          {
            id: 'plano-35mm',
            label: 'Plano secuencia 35mm',
            src: '/videos/piloto-lumiere/la-isla-35mm.mp4',
            poster: '/images/piloto-lumiere/photo-01-coche.webp',
            note: 'Resultado completo en 16:9 sin divisoria: 4 tramos cosidos sin cortes ni fundidos (13,75 s) con audio ambiental generado.',
          },
        ],
      },
      {
        kind: 'before-after-gallery',
        id: 'lumiere-piloto-keyframes',
        title: 'Piloto #01 · 5 Keyframes',
        kicker: 'PROCESO 05 / 06 · ARRASTRA LA CORTINILLA EN CADA HITO',
        headline: 'Cinco fotogramas clave pixel-locked desde Blender',
        caption:
          'Cada fotograma fija exactamente la perspectiva de Blender antes de interpolar el movimiento de cámara. El hito 03 (Giro 45°) fue el ajuste clave para lograr una panorámica física sin fundidos.',
        beforeLabel: 'BLENDER 3D',
        afterLabel: '35MM · REVELADO',
        items: [
          {
            id: 'hito-01',
            label: '01 · Coche',
            frameTag: 'FRAME 001 · EXTERIOR',
            beforeSrc: '/images/piloto-lumiere/eevee-01-coche.webp',
            afterSrc: '/images/piloto-lumiere/photo-01-coche.webp',
            note: 'Arranque junto a la berlina en la calle de Marbella mirando hacia la marquesina iluminada de La Isla.',
          },
          {
            id: 'hito-02',
            label: '02 · Entrada',
            frameTag: 'FRAME 100 · UMBRAL',
            beforeSrc: '/images/piloto-lumiere/eevee-02-entrada.webp',
            afterSrc: '/images/piloto-lumiere/photo-02-entrada.webp',
            note: 'Cruce por la puerta rojo coral hacia la pista circular iluminada con neón en techo y suelo.',
          },
          {
            id: 'hito-02b',
            label: '03 · Giro 45°',
            frameTag: 'FRAME 160 · ANCLAJE DE GIRO',
            beforeSrc: '/images/piloto-lumiere/eevee-02b-giro.webp',
            afterSrc: '/images/piloto-lumiere/photo-02b-giro.webp',
            note: 'Keyframe intermedio a 45° donde conviven la columna central y el arco de botellas para evitar cualquier fundido.',
          },
          {
            id: 'hito-03',
            label: '04 · Pista',
            frameTag: 'FRAME 180 · PISTA → BARRA',
            beforeSrc: '/images/piloto-lumiere/eevee-03-pista.webp',
            afterSrc: '/images/piloto-lumiere/photo-03-pista.webp',
            note: 'Encuadre simétrico atravesando la pista entre las parejas hasta alinear la barra iluminada al fondo.',
          },
          {
            id: 'hito-04',
            label: '05 · Barra',
            frameTag: 'FRAME 240 · CIERRE',
            beforeSrc: '/images/piloto-lumiere/eevee-04-barra.webp',
            afterSrc: '/images/piloto-lumiere/photo-04-barra.webp',
            note: 'Cierre íntimo detrás de la protagonista en la barra, junto a su copa y el bolso sobre el taburete.',
          },
        ],
      },
      {
        kind: 'milvueltas-scene',
        id: 'lumiere-cierre',
        title: 'La película',
        scene: {
          kind: 'statement',
          label: 'Criterio',
          kicker: 'TESIS 06 / 06 · LA PELÍCULA',
          text: 'Menos asombro de escaparate y más historias que merezcan tu tiempo.',
        },
      },
    ],
  },
  endCard: {
    kind: 'next-piece',
    eyebrow: 'Del manifiesto a la obra real',
    title: 'Mira cómo se aplica en el ShowReader de La Pequeña Fenicia',
    description:
      'Escenas, notas de dirección, galería visual y el Expediente I en Motion Graphics con máquina de escribir Olivetti.',
    targetPieceId: 'la-pequena-fenicia',
    ctaLabel: 'Abrir La Pequeña Fenicia',
    secondaryPath: '/delirios',
    secondaryLabel: 'Ir a Mil Vueltas',
  },
};

const delirioDetectivePage = DELIRIO_FICCION_ISSUE.pages[1];

const DELIRIO_DETECTIVE_PIECE: ReaderPiece = buildDelirioTourPiece(
  'delirio-detective',
  delirioDetectivePage,
  'Críticas a contrapelo · Arquetipos',
  'Animado · 3 min',
  'delirio-christie',
  'Ver Asesinatos de salón sin forense',
  'detective-alcoholico',
  '/delirios?col=criticas',
);

const FENICIA_EXPEDIENTE_PIECE: ReaderPiece = {
  id: FENICIA_EXPEDIENTE_I.id,
  mode: 'text',
  title: FENICIA_EXPEDIENTE_I.title,
  subtitle: FENICIA_EXPEDIENTE_I.subtitle,
  eyebrow: FENICIA_EXPEDIENTE_I.code,
  badge: 'Lectura abierta',
  durationLabel: FENICIA_EXPEDIENTE_I.readTimeLabel,
  text: {
    chapters: FENICIA_EXPEDIENTE_I.chapters,
  },
  endCard: {
    kind: 'next-piece',
    eyebrow: 'Has desclasificado el Expediente I',
    title: 'Salta ahora al prólogo y primer capítulo de La Pequeña Fenicia.',
    description:
      '1962 en el Gobierno Civil de Málaga y 1995 en la Costa del Sol de Ray Salazar.',
    targetPieceId: 'la-pequena-fenicia',
    ctaLabel: 'Abrir avance de La Pequeña Fenicia',
    secondaryPath: '/universo',
    secondaryLabel: 'Explorar Universo Boke Noir',
  },
};

const ALL_PIECES: ReaderPiece[] = [
  ...allNovelas.map(buildNovelPiece),
  ...buildVideoReaderPieces(),
  FENICIA_EXPEDIENTE_PIECE,
  BIOGRAFIA_APOCRIFA_PIECE,
  EL_DEDO_ACUSADOR_PIECE,
  {
    id: 'util-para-quien',
    title: '¿Útil para quién?',
    mode: 'visual-tour',
    eyebrow: 'Zoológico Humano',
    badge: 'Hipótesis 02',
    subtitle: 'En las últimas elecciones me quedé en casa. ¿Qué tendría que hacer un candidato para perder mi voto?',
    durationLabel: '3 min',
    visualTour: {
      slides: [
        { kind: 'editorial', id: 'voto', title: 'El voto útil', headline: '«Vótame a mí o gana el otro».', question: '¿Y qué tendría que hacer este para perder mi voto?' },
        { kind: 'editorial', id: 'titular', title: 'Titular ficticio', headline: 'El Gobierno propone que el Parlamento elija a los miembros de un órgano judicial', question: 'Imagina que lo propone el partido que prefieres. ¿Le darías esa facultad?' },
        { kind: 'editorial', id: 'relevo', title: 'El cambio de siglas', headline: 'El partido que menos te gusta acaba de ganar la mayoría absoluta', question: 'Heredará esa misma facultad. ¿Conservarías la regla?' },
      ],
      fullEssayTitle: '¿Útil para quién?',
      fullEssayMarkdown: votoEssayMarkdown,
    },
  },
  {
    id: 'las-heridas-y-el-alcohol',
    title: 'Las heridas bañadas en alcohol nunca sanan',
    mode: 'visual-tour',
    eyebrow: 'La mesa del autor · Oficio y cicatrices',
    badge: 'Ensayo breve · 2 min',
    subtitle: 'Sin heridas cuesta escribir algo que importe; sin curarlas —y aprender a reírte de tus desgracias— solo entras en un bucle de tristeza.',
    durationLabel: '2 min',
    visualTour: {
      slides: [
        {
          kind: 'editorial',
          id: 'infusion',
          title: 'La postal del escritor maldito',
          headline: 'En mis novelas casi siempre hay alguien que pide una infusión donde el guion pedía bourbon.',
          question: 'El mito del autor alcohólico queda bien en la foto de la solapa; al día siguiente solo deja malas páginas.',
        },
        {
          kind: 'editorial',
          id: 'cicatriz',
          title: 'Escribir desde la cicatriz, no desde la llaga',
          headline: 'Sin heridas es difícil crear algo de calidad, pero echarles sal cada noche no te vuelve más profundo.',
          question: 'Cuando no puedes curarlas —ni siquiera reírte de tus propias desgracias— la literatura se convierte en autocompasión.',
        },
        {
          kind: 'editorial',
          id: 'camisas',
          title: 'La receta de las camisas hawaianas',
          headline: 'Cuando falleció mi madre, mi padre eligió vestirse de colores vivos en lugar de rendirse al negro.',
          question: 'Las heridas bañadas en alcohol nunca sanan. Pulsa abajo en «Leer ensayo completo» para leer la historia entera.',
        },
      ],
      fullEssayTitle: 'Las heridas bañadas en alcohol nunca sanan',
      fullEssayMarkdown: heridasEssayMarkdown,
    },
    endCard: {
      kind: 'next-piece',
      eyebrow: 'De la mesa a la ficción',
      title: 'Comprueba cómo suena esa filosofía en una novela real.',
      description: 'Abre gratis las primeras páginas de Las Reglas de la Noche o explora la historia completa del autor.',
      targetPieceId: 'las-reglas-de-la-noche',
      ctaLabel: 'Leer Las Reglas de la Noche',
      secondaryPath: '/autor',
      secondaryLabel: 'Ir a El Autor',
    },
  },
  {
    id: 'el-metodo-showrunner',
    title: 'El método ShowRunner (o por qué solo terminé novelas en pandemia)',
    mode: 'visual-tour',
    eyebrow: 'Sinceridad de autor · Pilotos abiertos',
    badge: 'Confesión · 2 min',
    subtitle: 'Publico una historia gratis en Internet y, si gusta y me dan dinero, la termino… o no.',
    durationLabel: '2 min',
    visualTour: {
      slides: [
        {
          kind: 'editorial',
          id: 'pandemia',
          title: 'El secreto de las cuatro novelas',
          headline: 'Me cuesta horrores terminar una novela, salvo que encierren al planeta entero en una pandemia.',
          question: 'En libertad condicional empiezo un capítulo y al tercer día ya se me han cruzado otros cuatro proyectos.',
        },
        {
          kind: 'editorial',
          id: 'piloto',
          title: 'De defecto a oficio: ShowRunner',
          headline: 'En televisión nadie rueda seis temporadas a oscuras en una cueva: sacas el episodio piloto y miras qué pasa.',
          question: 'Por eso lanzo los arranques en abierto sobre ShowReader sin pedirte ni el correo.',
        },
        {
          kind: 'editorial',
          id: 'clausula',
          title: 'La cláusula honesta (y Stripe)',
          headline: 'Publico la historia en Internet y, si gusta y me dan dinero, la termino… o no.',
          question: 'Sí: tenía la cuenta de Stripe muerta de risa y el enlace de pago me lo ha tenido que configurar el asistente porque a mí me daba pereza rellenar los formularios. Pulsa abajo en «Leer ensayo completo».',
        },
      ],
      fullEssayTitle: 'El método ShowRunner (o por qué solo terminé novelas en pandemia)',
      fullEssayMarkdown: showrunnerEssayMarkdown,
    },
    endCard: {
      kind: 'next-piece',
      eyebrow: 'Del método al piloto real',
      title: 'Prueba el piloto principal en abierto: La Pequeña Fenicia.',
      description: 'Málaga 1962 y Costa del Sol 1995 en visor cinematográfico ShowReader con notas de guion y el Pacto ShowRunner al final.',
      targetPieceId: 'la-pequena-fenicia',
      ctaLabel: 'Abrir piloto de La Pequeña Fenicia',
      secondaryPath: '/universo',
      secondaryLabel: 'Ver los 3 universos abiertos',
    },
  },
  buildMilVueltasPiece(
    'las-dos-piramides',
    EXPEDIENTES[0],
    0,
    'la-pequena-fenicia',
    'Leer La Pequeña Fenicia',
  ),
  buildMilVueltasPiece(
    'vibe-coding-con-cabeza',
    EXPEDIENTES[1],
    1,
    'manifiesto-anti-hype',
    'Ver Manifiesto Anti-Hype',
  ),
  buildMilVueltasPiece(
    'manifiesto-anti-hype',
    EXPEDIENTES[2],
    null,
    'las-reglas-de-la-noche',
    'Leer Las Reglas de la Noche',
  ),
  buildDelirioTourPiece(
    'delirio-bruselas',
    DELIRIO_VIDA_ISSUE.pages[0],
    'Mi vida · Efecto rebaño',
    'Interactivo · 2 min',
    'delirio-patinete',
    'Ver El patinete y el semáforo',
    'bruselas',
    '/delirios?col=mi-vida',
  ),
  buildDelirioTourPiece(
    'delirio-patinete',
    DELIRIO_VIDA_ISSUE.pages[1],
    'Mi vida · Moral de goma',
    'Interactivo · 2 min',
    'delirio-tres-favores',
    'Ver La teoría de los 3 favores',
    'patinete',
    '/delirios?col=mi-vida',
  ),
  buildDelirioTourPiece(
    'delirio-tres-favores',
    DELIRIO_VIDA_ISSUE.pages[2],
    'Mi vida · Gratitud inversa',
    'Interactivo · 2 min',
    'el-dedo-acusador',
    'Ver El dedo acusador',
    'tres-favores',
    '/delirios?col=mi-vida',
  ),
  buildDelirioTourPiece(
    'delirio-quantum-core',
    DELIRIO_SCIFI_ISSUE.pages[0],
    'Órbita Quantum Core · Conciencia y silicio',
    'Interactivo · 3 min',
    'delirio-cerebro-trilero',
    'Ver El cerebro como trilero',
    'quantum-core',
    '/delirios?col=scifi',
  ),
  buildDelirioTourPiece(
    'delirio-cerebro-trilero',
    DELIRIO_SCIFI_ISSUE.pages[1],
    'Órbita Quantum Core · Mente biológica',
    'Interactivo · 3 min',
    'delirio-sociedad-algoritmo',
    'Ver Sociedades en caja negra',
    'cerebro-trilero',
    '/delirios?col=scifi',
  ),
  buildDelirioTourPiece(
    'delirio-sociedad-algoritmo',
    CAPSULE_ISSUES_DELIRIOS['delirio-cap-sociedad-algoritmo'].pages[0],
    'Órbita Quantum Core · Sociedad',
    'Interactivo · 2 min',
    'las-dos-piramides',
    'Ver Las Dos Pirámides',
    'sociedad-algoritmo',
    '/delirios?col=scifi',
  ),
  buildDelirioTourPiece(
    'delirio-terminator',
    DELIRIO_FICCION_ISSUE.pages[0],
    'Críticas a contrapelo · Cine 1984',
    'Interactivo · 2 min',
    'delirio-detective',
    'Ver El detective alcohólico inmortal',
    'terminator',
    '/delirios?col=criticas',
  ),
  buildDelirioTourPiece(
    'delirio-christie',
    CAPSULE_ISSUES_DELIRIOS['delirio-cap-misterios-salon'].pages[0],
    'Críticas a contrapelo · Novela clásica',
    'Interactivo · 2 min',
    'las-reglas-de-la-noche',
    'Leer Las Reglas de la Noche',
    'christie-forense',
    '/delirios?col=criticas',
  ),
  EL_MOMENTO_LUMIERE_PIECE,
  DELIRIO_DETECTIVE_PIECE,
];

type VisualSlides = NonNullable<ReaderPiece['visualTour']>['slides'];
type VisualSlide<K> = Extract<VisualSlides[number], { kind: K }>;
const slideLumiere = <K extends VisualSlides[number]['kind']>(kind: K) =>
  EL_MOMENTO_LUMIERE_PIECE.visualTour!.slides.find((s): s is VisualSlide<K> => s.kind === kind)!;

/** Textos, vídeos y fotogramas del Piloto #01, compartidos con el lector de Mil vueltas. */
export const PROCESO_LUMIERE = {
  tesis: EL_MOMENTO_LUMIERE_PIECE.visualTour!.slides.flatMap((s) =>
    s.kind === 'milvueltas-scene' && s.scene.kind === 'statement' ? [s.scene.text] : [],
  ),
  contraste: EL_MOMENTO_LUMIERE_PIECE.visualTour!.slides.flatMap((s) =>
    s.kind === 'milvueltas-scene' && s.scene.kind === 'compare' ? s.scene.columns : [],
  ),
  video: slideLumiere('video-showcase'),
  tracks: slideLumiere('video-showcase').tracks,
  items: slideLumiere('before-after-gallery').items,
};

const PIECE_BY_ID = new Map<string, ReaderPiece>(ALL_PIECES.map((piece) => [piece.id, piece]));

export function getReaderPiece(id: string | null | undefined): ReaderPiece | null {
  if (!id) return null;
  return PIECE_BY_ID.get(id) ?? null;
}

export function listReaderPieces(): ReaderPiece[] {
  return ALL_PIECES;
}
