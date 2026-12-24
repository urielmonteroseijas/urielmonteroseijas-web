import type { ReaderIssue } from './autorReaderData';

// =============================================================================
// MÓDULO 3: MIL VUELTAS (/timeline) · 4 REVISTAS ASOCIADAS (CON PORTADA)
// =============================================================================

export const MV_PIRAMIDES_ISSUE: ReaderIssue = {
  id: 'mv-revista-piramides',
  issueNumber: 'MIL VUELTAS #01 · EXPEDIENTE CENTRAL',
  magazineHeader: 'MIL VUELTAS A LA CABEZA · EXPRESIÓN PROPIA',
  dateLabel: 'TALENTO · FAMA · INTELIGENCIA ARTIFICIAL',
  title: 'EXPEDIENTE #01: LAS DOS PIRÁMIDES',
  subtitle:
    'Cuando producir texto o código cuesta cero esfuerzo mecánico, la base de la pirámide se desploma y todo el valor se concentra en el criterio, el riesgo y la firma del autor.',
  coverImage: '/images/pequena-fenicia.webp',
  coverCaption:
    'Expediente #01 («Las Dos Pirámides»): anatomía de cómo la inteligencia artificial fusiona e invierte la pirámide de la competencia técnica y la del reconocimiento.',
  coverHighlights: [
    'LA PIRÁMIDE DEL TALENTO: De picar piedra a dirigir sistemas',
    'LA PIRÁMIDE DE LA FAMA: Por qué el ruido mediático premia el humo',
    'EL CHOQUE CON LA IA: El colapso del trabajo repetitivo como mérito',
    'EL SUPERVIVIENTE: Quién gana cuando las máquinas hacen el trabajo bruto',
  ],
  editorNote: {
    title: 'NI BLOG NI CANAL DIVULGATIVO CLÓNICO',
    author: 'Uriel Montero Seijas',
    role: 'Autor',
    text: 'En Mil Vueltas no vengo a repetir la noticia tecnológica del martes con cara de susto. Vengo a desarmar lo que nos está pasando como creadores y profesionales con esquemas visuales directos y sin anestesia.',
    sealText: 'MIL VUELTAS · FORMATO DE AUTOR',
  },
  pages: [
    {
      id: 'mv-piramides-p1',
      pageNumber: 1,
      chapterCode: 'CAPÍTULO I · RADIOGRAFÍA DEL CAMBIO',
      title: 'LA INVERSIÓN DE LA PIRÁMIDE TÉCNICA',
      subtitle: 'Por qué hacer algo «correcto» ya no vale absolutamente nada en el mercado',
      mediaType: 'animation',
      readTime: '3 min',
      dropCap: true,
      lead: 'Durante medio siglo te pagaban bien por saber escribir un informe sin faltas o programar un formulario estándar. Hoy eso lo hace un chip en dos segundos por medio céntimo.',
      paragraphs: [
        'Siempre han existido dos pirámides paralelas: la de la competencia real (lo que sabes construir con tus manos y tu cabeza) y la de la visibilidad o fama (lo que el mercado percibe de ti).',
        'La llegada de los modelos generativos ha dinamitado los tres pisos inferiores de ambas pirámides. La ejecución estándar se ha vuelto infinita y gratuita. Lo único que no puede automatizarse es la mirada propia, la responsabilidad sobre el fallo y el coraje de salirse del carril.',
      ],
      highlightBox: {
        label: 'TESIS CENTRAL DE MIL VUELTAS',
        text: '«Cuando todo el mundo tiene una imprenta y una orquesta automática en el bolsillo, el mérito ya no es tocar las notas: es componer algo que merezca ser escuchado.»',
      },
      animation: {
        kicker: 'DINÁMICA DE INVERSIÓN · EL EMBUDO DEL VALOR',
        title: 'DÓNDE ESTABA EL MÉRITO Y DÓNDE ESTÁ HOY',
        bars: [
          {
            label: 'Criterio propio, arquitectura global y mala sombra creativa',
            value: 100,
            note: 'CÚSPIDE IRREDUCTIBLE',
            tone: 'gold',
          },
          {
            label: 'Capacidad de auditar y corregir los alucinaciones de la máquina',
            value: 95,
            note: 'OFICIO REAL',
            tone: 'cyan',
          },
          {
            label: 'Ejecución mecánica obediente sin aportar visión',
            value: 5,
            note: 'AUTOMATIZADO',
            tone: 'muted',
          },
        ],
        comparison: {
          leftTitle: 'LA VIEJA ESCALERA PROFESIONAL',
          leftItems: [
            'Diez años haciendo tareas mecánicas para demostrar esfuerzo',
            'Especialización estrecha en una sola herramienta o lenguaje',
            'Miedo a tocar disciplinas ajenas',
          ],
          rightTitle: 'EL NUEVO TABLERO (DOS PIRÁMIDES)',
          rightItems: [
            'El valor arranca donde termina la respuesta estándar del modelo',
            'Hibridación total: humanidades, código, imagen y estrategia',
            'Quien tiene criterio dirige; quien no lo tiene es dirigido por el prompt',
          ],
        },
        stampText: 'EXPEDIENTE #01 · LAS DOS PIRÁMIDES',
      },
    },
    {
      id: 'mv-piramides-p2',
      pageNumber: 2,
      chapterCode: 'CAPÍTULO II · SECUENCIA VISUAL',
      title: 'TRES ESCENAS DE LA SELVA CONTEMPORÁNEA',
      subtitle: 'De la saturación de clones al refugio de la obra con sello propio',
      mediaType: 'video',
      readTime: '2 min',
      dropCap: true,
      lead: 'Cuanto más fácil es fabricar sucedáneos con un clic, más hambre tiene el lector o el usuario de encontrar a un ser humano real al otro lado.',
      paragraphs: [
        'La paradoja de la inteligencia artificial es que está provocando una inflación brutal de mediocridad correcta y, al mismo tiempo, revalorizando como nunca el estilo personal intransferible.',
      ],
      highlightBox: {
        label: 'ANTÍDOTO PERSONAL',
        text: 'No compitas con la máquina en velocidad de tecleo; compite en tener una vida, un humor y una arquitectura que ningún promedio estadístico pueda imitar.',
      },
      video: {
        title: 'SECUENCIA #01 · EL COLAPSO DEL PROMEDIO',
        subtitle: 'Tres postales sobre talento, postureo y oficio',
        durationLabel: '00:18 · MIL VUELTAS',
        frames: [
          {
            src: '/images/autor-fama/nobel-camisa-flores.jpg',
            tag: 'ESCENA 1 · ROMPER EL UNIFORME',
            timecode: '00:00:05:00',
            subtitle: '«En un salón lleno de textos idénticos vestidos de frac, la voz propia entra en camisa hawaiana.»',
          },
          {
            src: '/images/autor-fama/oscar-spielberg.jpg',
            tag: 'ESCENA 2 · DISPUTAR EL ENCUADRE',
            timecode: '00:00:11:00',
            subtitle: '«No basta con admirar las herramientas: hay que pelear cada plano con criterio de autor.»',
          },
          {
            src: '/images/boke-noir-hero.webp',
            tag: 'ESCENA 3 · CONSTRUIR MUNDO PROPIO',
            timecode: '00:00:16:00',
            subtitle: '«Levantar un territorio narrativo y técnico donde las reglas las pones tú.»',
          },
        ],
      },
    },
  ],
};

export const MV_MAQUINA_ISSUE: ReaderIssue = {
  id: 'mv-revista-maquina',
  issueNumber: 'MIL VUELTAS #02 · DIRECCIÓN TÉCNICA',
  magazineHeader: 'MIL VUELTAS A LA CABEZA · VIBE CODING CON CABEZA',
  dateLabel: 'ARQUITECTURA · CONTROL · SOBERANÍA',
  title: 'EXPEDIENTE #02: DIRIGIR A LA MÁQUINA',
  subtitle:
    'La diferencia abismal entre quien pide deseos a ciegas a un chatbot y quien dirige modelos sabiendo leer los planos de la estructura.',
  coverImage: '/images/autor-fama/avaratar-infiltrado-picha.jpg',
  coverCaption:
    'Expediente #02 («Dirigir a la Máquina»): cómo levantar sistemas complejos y obras multimedia sin caer en la trampa de la deuda técnica ni perder el mando.',
  coverHighlights: [
    'VIBE CODING CON CABEZA: Por qué programar de oído sin planos acaba en derrumbe',
    'EL DIRECTOR DE ORQUESTA: Saber qué pedir, qué rechazar y dónde meter bisturí',
    'DEUDA INVISIBLE: Lo que ocurre cuando no entiendes lo que la máquina ha generado',
    'ESTUDIO DE UN SOLO HOMBRE: Multiplicar por diez la capacidad de producción',
  ],
  editorNote: {
    title: 'PROHIBIDO CONDUCIR CON LOS OJOS VENDADOS',
    author: 'Uriel Montero Seijas',
    role: 'Escritor y desarrollador',
    text: 'Se ha puesto de moda presumir de haber creado una aplicación o un libro en media tarde sin saber nada del oficio. El problema llega al día siguiente, cuando hay que cambiar una viga maestra y no sabes ni dónde está el cuadro eléctrico.',
    sealText: 'INGENIERÍA CON CRITERIO',
  },
  pages: [
    {
      id: 'mv-maquina-p1',
      pageNumber: 1,
      chapterCode: 'CAPÍTULO I · ARQUITECTURA ANTES QUE VELOCIDAD',
      title: 'POR QUÉ EL «VIBE CODING» SIN FUNDAMENTOS ES UN CASTILLO DE NAIPES',
      subtitle: 'Dirigir a la IA exige saber más de estructura que antes, no menos',
      mediaType: 'animation',
      readTime: '3 min',
      dropCap: true,
      lead: 'La máquina es un albañil velocísimo capaz de levantar diez tabiques por minuto; pero si no hay un arquitecto que revise los cimientos, el techo se te cae encima el viernes.',
      paragraphs: [
        'Tanto en el desarrollo de software como en la creación narrativa asistida, delegar la arquitectura en el modelo es receta segura para el desastre. Los modelos optimizan para complacerte en el turno actual, aunque para ello rompan tres piezas del piso de abajo.',
        'Mi regla en Mil Vueltas es simple: usa la máquina para acelerar la ejecución táctica, pero conserva siempre el monopolio del diseño modular, las pruebas de estrés y el corte final.',
      ],
      highlightBox: {
        label: 'REGLA DE DIRECCIÓN',
        text: 'Nunca aceptes un bloque de código ni una escena cuya lógica interna no seas capaz de explicar y desmontar tú mismo.',
      },
      animation: {
        kicker: 'AUDITORÍA DE CONTROL · DIRECCIÓN DE SISTEMAS',
        title: 'VIBE CODING CIEGO VS. DIRECCIÓN CON CABEZA',
        bars: [
          {
            label: 'Diseño previo de arquitectura, datos y experiencia de usuario',
            value: 100,
            note: 'HUMANO AL MANDO',
            tone: 'gold',
          },
          {
            label: 'Velocidad de prototipado e iteración visual',
            value: 96,
            note: 'TURBO SINTÉTICO',
            tone: 'cyan',
          },
          {
            label: 'Revisión línea a línea y poda de código o texto basura',
            value: 94,
            note: 'CONTROL DE CALIDAD',
            tone: 'gold',
          },
          {
            label: 'Copiar y pegar a ciegas rezando para que compile',
            value: 0,
            note: 'SUICIDIO TÉCNICO',
            tone: 'muted',
          },
        ],
        comparison: {
          leftTitle: 'EL TURISTA DEL PROMPT',
          leftItems: [
            'Pide «hazme una web o una novela» y acepta la primera plantilla genérica',
            'Se bloquea en cuanto aparece un error que requiere entender la base',
            'Acumula miles de líneas redundantes que nadie puede mantener',
          ],
          rightTitle: 'EL ARQUITECTO QUE DIRIGE',
          rightItems: [
            'Define los contratos de datos, los componentes y el tono exacto antes de empezar',
            'Sabe cuándo la máquina está improvisando un parche peligroso y la corrige',
            'Construye sistemas limpios, escalables y con identidad propia',
          ],
        },
        stampText: 'DIRECCIÓN SINTÉTICA · CERO HUMO',
      },
    },
    {
      id: 'mv-maquina-p2',
      pageNumber: 2,
      chapterCode: 'CAPÍTULO II · EL CREADOR TOTAL',
      title: 'LEVANTAR UN ECOSISTEMA PROPIO SIN INTERMEDIARIOS',
      subtitle: 'De la idea en el cuaderno al despliegue en vivo',
      mediaType: 'image',
      readTime: '2 min',
      dropCap: true,
      lead: 'Por primera vez en la historia, un autor independiente puede competir en capacidad de ejecución técnica con una editorial o una productora mediana.',
      paragraphs: [
        'Eso cambia por completo las reglas del juego: ya no tienes que convencer a un comité de marketing de que tu formato funciona; lo construyes, lo publicas y dejas que hable por sí mismo.',
      ],
      highlightBox: {
        label: 'SOBERANÍA CREATIVA',
        text: 'Menos pedir permiso en despachos ajenos y más construir tus propias naves.',
      },
      gallery: [
        {
          src: '/images/autor-fama/avaratar-uriel-sheet.jpg',
          tag: 'DIRECCIÓN TÉCNICA · MODEL SHEETS',
          caption: 'Planificación milimétrica de activos visuales antes de pasar a secuencia.',
        },
        {
          src: '/images/autor-fama/eva-periodista-infiltrada.jpg',
          tag: 'CONTINUIDAD Y DETALLE · PRODUCCIÓN',
          caption: 'Mantener el estándar de calidad mediante especificaciones estrictas.',
        },
      ],
    },
  ],
};

export const MV_RUIDO_ISSUE: ReaderIssue = {
  id: 'mv-revista-ruido',
  issueNumber: 'MIL VUELTAS #03 · HIGIENE MENTAL',
  magazineHeader: 'MIL VUELTAS A LA CABEZA · CONTRA EL RUIDO',
  dateLabel: 'AUTOPSIA DEL HYPE · CERO LOROS',
  title: 'EXPEDIENTE #03: AUTOPSIA DEL HYPE',
  subtitle:
    'Por qué odio los blogs de relleno y los canales divulgativos donde cien personas repiten la misma nota de prensa el mismo martes con idéntica cara de asombro.',
  coverImage: '/images/sota-corazones.webp',
  coverCaption:
    'Expediente #03 («Autopsia del Hype»): manual de defensa personal contra los vendedores de humo y la clonación de opiniones en internet.',
  coverHighlights: [
    'EL FIN DEL BLOG SEO: Escribir para humanos, no para robots de búsqueda',
    'LOROS DE REPETICIÓN: La plaga de los canales que opinan sin haber probado nada',
    'MANCHARSE LAS MANOS: Por qué solo vale lo que has verificado en tu propio taller',
    'LA VUELTA DE TUERCA: Cómo nace cada entrega de esta sección',
  ],
  editorNote: {
    title: 'POR QUÉ HICE PUNTO Y APARTE',
    author: 'Uriel Montero Seijas',
    role: 'Autor',
    text: 'Cada semana aparece una supuesta revolución que «lo cambia todo para siempre» anunciada por gente que no ha escrito un libro ni desplegado un sistema en su vida. Mil Vueltas nació como zona libre de ese circo.',
    sealText: 'ZONA LIBRE DE HYPE',
  },
  pages: [
    {
      id: 'mv-ruido-p1',
      pageNumber: 1,
      chapterCode: 'CAPÍTULO I · EL ECOSISTEMA DEL LORO',
      title: 'CUANDO TODOS HABLAN DE LO MISMO, NADIE ESTÁ PENSANDO',
      subtitle: 'Anatomía de la cadena de montaje del ruido digital',
      mediaType: 'animation',
      readTime: '2 min',
      dropCap: true,
      lead: 'Sale una nota de prensa en California a las nueve de la mañana y a las once ya tienes cincuenta vídeos en español diciendo exactamente las mismas tres frases con miniatura de boca abierta.',
      paragraphs: [
        'Ese fenómeno ha vaciado de sentido la palabra «divulgación». Ya no consiste en investigar, probar durante semanas, encontrar los fallos ocultos y ofrecer una síntesis honesta; consiste en llegar el primero al algoritmo aunque sea repitiendo propaganda corporativa.',
        'Por eso diseñé Mil Vueltas en las antípodas de ese modelo: menos entregas, cero urgencia artificial y solo temas en los que me he dejado las pestañas previamente.',
      ],
      highlightBox: {
        label: 'FILTRO DE CALIDAD',
        text: 'Si un tema puede resumirse leyendo el titular de prensa, no entra en Mil Vueltas. Solo entra cuando al desmontarlo descubres que por dentro funciona al revés de como te lo habían contado.',
      },
      animation: {
        kicker: 'DETECTOR DE HUMO · RUIDO VS. SEÑAL',
        title: 'ANATOMÍA DEL CONTENIDO EN RED',
        bars: [
          {
            label: 'Pruebas reales en taller propio antes de abrir la boca',
            value: 100,
            note: 'SELLO MIL VUELTAS',
            tone: 'gold',
          },
          {
            label: 'Diseño visual e interactivo pensado para comprender la idea',
            value: 96,
            note: 'FORMATO PROPIO',
            tone: 'cyan',
          },
          {
            label: 'Miniaturas con cara de susto y titulares de cebo («¡ESTO ACABA CON TODO!»)',
            value: 0,
            note: 'PROHIBIDO',
            tone: 'muted',
          },
        ],
        comparison: {
          leftTitle: 'CANAL DIVULGATIVO CLÓNICO',
          leftItems: [
            'Traduce literalmente el hilo de moda de Estados Unidos sin verificarlo',
            'Promete milagros sin enseñar nunca las costuras ni los fallos',
            'Caduca a las cuarenta y ocho horas cuando sale el siguiente juguete',
          ],
          rightTitle: 'MIL VUELTAS A LA CABEZA',
          rightItems: [
            'Parte de problemas reales encontrados al crear ficción y software',
            'Expone las trampas, los límites y la letra pequeña con ironía',
            'Construye modelos mentales que siguen sirviendo dentro de cinco años',
          ],
        },
        stampText: 'SEÑAL PURA · CERO CLONES',
      },
    },
    {
      id: 'mv-ruido-p2',
      pageNumber: 2,
      chapterCode: 'CAPÍTULO II · AUDIO DE DESPACHO',
      title: 'LA REGLA DEL TALLER MANCHADO',
      subtitle: 'Apunte de voz sobre por qué la teoría sin práctica es literatura fantástica de la mala',
      mediaType: 'audio',
      readTime: '2 min',
      dropCap: true,
      lead: 'Nunca aceptes consejos de carpintería de alguien que tiene la mesa impoluta y sin una sola viruta de madera en el suelo.',
      paragraphs: [
        'Escucha la reflexión en el reproductor izquierdo sobre cómo distingo en cinco minutos a quien sabe de lo que habla de quien vende entradas para el humo.',
      ],
      highlightBox: {
        label: 'REGLA DE ORO',
        text: 'Primero se construye la obra; después, si sobra tiempo y merece la pena, se explica cómo se hizo.',
      },
      audio: {
        title: 'NOTA DE VOZ #03 · EL SÍNDROME DEL COMENTARISTA',
        subtitle: 'Reflexión de madrugada · Uriel Montero Seijas',
        durationLabel: '00:39',
        durationSeconds: 39,
        transcript: [
          {
            time: '00:00',
            speaker: 'URIEL (VOZ EN OFF)',
            line: '«Vivimos rodeados de entrenadores de sofá que te explican cómo escribir una novela sin haber terminado un capítulo o cómo programar con IA sin haber puesto nada en producción.»',
          },
          {
            time: '00:14',
            speaker: 'URIEL (VOZ EN OFF)',
            line: '«En cuanto te pones a construir de verdad, te das cuenta de que el noventa por ciento de lo que dicen en los tutoriales de moda se rompe al segundo día.»',
          },
          {
            time: '00:27',
            speaker: 'URIEL (VOZ EN OFF)',
            line: '«Por eso aquí solo cuento lo que me ha funcionado en la trinchera y lo que me ha explotado en las manos.»',
          },
        ],
      },
    },
  ],
};

export const MV_FUTURO_ISSUE: ReaderIssue = {
  id: 'mv-revista-futuro',
  issueNumber: 'MIL VUELTAS #04 · PROSPECTIVA NARRATIVA',
  magazineHeader: 'MIL VUELTAS A LA CABEZA · NUEVOS FORMATOS',
  dateLabel: 'FICCIÓN MULTICAPA · MÁS ALLÁ DEL PAPEL',
  title: 'EXPEDIENTE #04: LA PRÓXIMA FRONTERA',
  subtitle:
    'Hacia dónde van las historias cuando la barrera entre el libro, el cine, la banda sonora y el archivo interactivo desaparece por completo.',
  coverImage: '/images/autor-fama/avaratar-planeta-bokeron.jpg',
  coverCaption:
    'Expediente #04 («La Próxima Frontera»): de la lectura multicapa en ShowReader a los microdramas seriados y los universos persistentes.',
  coverHighlights: [
    'LECTURA MULTICAPA: Leer, ver y escuchar en el mismo gesto',
    'MICRODRAMAS CON CEREBRO: Formato rápido no significa historia idiota',
    'UNIVERSOS PERSISTENTES: Obras que crecen como ciudades vivas',
    'EL LECTOR CÓMPLICE: Del consumidor pasivo al explorador de expedientes',
  ],
  editorNote: {
    title: 'COLONIZAR TIERRA DE NADIE',
    author: 'Uriel Montero Seijas',
    role: 'Autor',
    text: 'Los escritores tradicionales miran con desprecio todo lo que lleva pantalla; las plataformas audiovisuales miran con impaciencia todo lo que exige leer más de dos líneas. Justo en medio de esos dos prejuicios está el territorio más fascinante de nuestra época.',
    sealText: 'PROSPECTIVA NARRATIVA',
  },
  pages: [
    {
      id: 'mv-futuro-p1',
      pageNumber: 1,
      chapterCode: 'CAPÍTULO I · EL CONTINENTE HÍBRIDO',
      title: 'CUANDO EL LIBRO Y LA PANTALLA DEJAN DE PELEARSE',
      subtitle: 'Cómo diseñar obras nativas para una mente que sabe leer en profundidad y procesar imagen a la vez',
      mediaType: 'video',
      readTime: '3 min',
      dropCap: true,
      lead: 'No es verdad que la gente ya no quiera leer buenas historias; lo que no quiere es que le vendan formatos aburridos diseñados en el siglo XIX para pantallas del siglo XXI.',
      paragraphs: [
        'Las vueltas de tuerca de este cuarto bloque exploran cómo se construyen esos nuevos artefactos: desde revistas interactivas como esta misma hasta series de microepisodios verticales y mapas criminales navegables.',
      ],
      highlightBox: {
        label: 'TESIS DE FUTURO',
        text: 'El formato del futuro no sustituye a la palabra escrita: le pone iluminación, banda sonora y pruebas periciales alrededor.',
      },
      video: {
        title: 'PROYECTOR DE FORMATOS · TRES VÍAS DE EXPANSIÓN',
        subtitle: 'De la novela negra expandida a la sátira interplanetaria',
        durationLabel: '00:20 · FUTURO',
        frames: [
          {
            src: '/images/boke-noir-hero.webp',
            tag: 'VÍA 01 · CANON INTERACTIVO (BOKE NOIR)',
            timecode: '00:00:05:00',
            subtitle: '«Novelas que puedes leer en papel o recorrer por dentro con mapas, cintas policiales y fichas vivas.»',
          },
          {
            src: '/images/autor-fama/derbi-bokeron-betis.jpg',
            tag: 'VÍA 02 · MICROFICCIÓN SERIADA (ANDA’SULÍA)',
            timecode: '00:00:12:00',
            subtitle: '«Cien píldoras de alto voltaje con biblia de cine para demostrar que el formato corto puede tener alma.»',
          },
          {
            src: '/images/pequena-fenicia.webp',
            tag: 'VÍA 03 · SHOWREADER COMO HOGAR PROPIO',
            timecode: '00:00:18:00',
            subtitle: '«Una plataforma independiente donde todas las piezas del rompecabezas encajan sin costuras.»',
          },
        ],
      },
    },
  ],
};

export const MV_SECTION_MAGAZINES: Record<string, ReaderIssue> = {
  piramides: MV_PIRAMIDES_ISSUE,
  maquina: MV_MAQUINA_ISSUE,
  ruido: MV_RUIDO_ISSUE,
  futuro: MV_FUTURO_ISSUE,
};

// =============================================================================
// 16 CÁPSULAS DE LLAMADA A LA ACCIÓN DE MIL VUELTAS (DOBLE HOJA DIRECTO)
// =============================================================================

export const CAPSULE_ISSUES_MV: Record<string, ReaderIssue> = {
  // --- SECCIÓN 01: LAS DOS PIRÁMIDES ---
  'mv-cap-talento': {
    id: 'mv-cap-talento',
    issueNumber: 'PIRÁMIDES #01 · COMPETENCIA',
    magazineHeader: 'MIL VUELTAS · LA PIRÁMIDE DEL TALENTO',
    dateLabel: 'OFICIO · CRITERIO · ESCALONES',
    title: 'LA PIRÁMIDE DEL TALENTO',
    subtitle: 'De ejecutor mecánico a arquitecto: cómo se ordenaban antes las habilidades y qué ha quedado en pie.',
    coverImage: '/images/pequena-fenicia.webp',
    coverCaption: 'La Pirámide del Talento: la base ancha del trabajo repetitivo se ha evaporado.',
    coverHighlights: [],
    skipCover: true,
    editorNote: {
      title: 'LA COMPETENCIA REAL',
      author: 'Uriel Montero Seijas',
      role: 'Autor',
      text: 'El talento nunca fue saber rellenar plantillas sin equivocarse; fue saber qué hacer cuando la plantilla ya no sirve.',
      sealText: 'ANÁLISIS ESTRUCTURAL',
    },
    pages: [
      {
        id: 'mv-talento-p1',
        pageNumber: 1,
        chapterCode: 'ESCALONES · DE ABAJO ARRIBA',
        title: 'POR QUÉ DESAPARECE EL ESCALÓN DEL APRENDIZ MECÁNICO',
        subtitle: 'El reto de formarse cuando las tareas sencillas las resuelve una máquina en segundos',
        mediaType: 'animation',
        readTime: '2 min',
        dropCap: true,
        lead: 'Antes aprendías un oficio pasando cinco años limando piezas fáciles. Hoy tienes que aprender a juzgar la pieza terminada desde el primer día.',
        paragraphs: [
          'En la pirámide clásica de competencia, el 80% de los profesionales vivía cómodamente en la zona media-baja: traducir requisitos obvios en texto o código rutinario.',
          'Con ese tramo automatizado, el salto hacia la cúspide —donde viven el diseño de sistemas, la dramaturgia profunda y el pensamiento crítico— ya no es opcional: es la única zona habitable.',
        ],
        highlightBox: {
          label: 'CONCLUSIÓN PRÁCTICA',
          text: 'Entrena el ojo crítico y la cultura general técnica y literaria: son las únicas herramientas que te permiten detectar cuándo la máquina dice una estupidez brillante.',
        },
        animation: {
          kicker: 'ESTRATIGRAFÍA DEL TALENTO',
          title: 'VALOR POR CAPA DE COMPETENCIA',
          bars: [
            {
              label: 'Nivel 3 · Visión de autor, arquitectura y decisiones morales',
              value: 100,
              note: 'INSUSTITUIBLE',
              tone: 'gold',
            },
            {
              label: 'Nivel 2 · Dirección, edición quirúrgica e integración de sistemas',
              value: 92,
              note: 'ALTA DEMANDA',
              tone: 'cyan',
            },
            {
              label: 'Nivel 1 · Redacción o programación de rutina según plantilla',
              value: 8,
              note: 'COLAPSADO',
              tone: 'muted',
            },
          ],
          comparison: {
            leftTitle: 'PERFIL AMENAZADO',
            leftItems: [
              'Se limita a cumplir instrucciones literales sin entender el porqué',
              'Su único valor añadido era teclear más rápido que el cliente',
            ],
            rightTitle: 'PERFIL REFORZADO',
            rightItems: [
              'Entiende el problema de fondo y diseña la solución completa',
              'Usa la IA como multiplicador de fuerza bajo supervisión estricta',
            ],
          },
          stampText: 'PIRÁMIDE DEL TALENTO · CÚSPIDE ACTIVA',
        },
      },
    ],
  },

  'mv-cap-fama': {
    id: 'mv-cap-fama',
    issueNumber: 'PIRÁMIDES #02 · VISIBILIDAD',
    magazineHeader: 'MIL VUELTAS · LA PIRÁMIDE DE LA FAMA',
    dateLabel: 'PRESTIGIO · RUIDO · MERCADO',
    title: 'LA PIRÁMIDE DE LA FAMA',
    subtitle: 'Por qué no siempre quien más sabe está arriba, y cómo funciona la economía de la atención sin tragarse sus mentiras.',
    coverImage: '/images/autor-fama/oscar-spielberg.jpg',
    coverCaption: 'La Pirámide de la Fama: la diferencia entre tener prestigio por tu obra o tener seguidores por hacer el indio.',
    coverHighlights: [],
    skipCover: true,
    editorNote: {
      title: 'LA ILUSIÓN DEL ESCAPARATE',
      author: 'Uriel Montero Seijas',
      role: 'Autor',
      text: 'En el mercado actual hay genios anónimos en el sótano y vendedores de crecepelo en el ático. Entender cómo funciona esa segunda pirámide es básico para no volverse cínico ni ingenuo.',
      sealText: 'SOCIOLOGÍA DEL OFICIO',
    },
    pages: [
      {
        id: 'mv-fama-p1',
        pageNumber: 1,
        chapterCode: 'EL ESPEJISMO · VISIBILIDAD VS. VALOR',
        title: 'CUANDO EL ALGORITMO PREMIA AL QUE GRITA MÁS FUERTE',
        subtitle: 'Cómo construir una firma sólida sin convertirse en esclavo de la tendencia diaria',
        mediaType: 'image',
        readTime: '2 min',
        dropCap: true,
        lead: 'La fama rápida en internet es como el dinero de un atraco mal planificado: hace mucho bulto el primer día y te arruina la reputación al tercero.',
        paragraphs: [
          'En Mil Vueltas analizo cómo la pirámide del reconocimiento público suele ir desfasada respecto a la del talento real. Muchos creadores destruyen su voz intentando agradar al algoritmo de cada plataforma.',
          'La alternativa consiste en levantar una casa propia (como este portal y ShowReader), donde el lector entra buscando exactamente tu universo y no un vídeo de quince segundos que olvidará al deslizar el dedo.',
        ],
        highlightBox: {
          label: 'REGLA DE SUPERVIVENCIA',
          text: 'Prefiero mil lectores cómplices que entienden la ironía de una buena escena a cien mil turistas accidentales.',
        },
        gallery: [
          {
            src: '/images/autor-fama/oscar-spielberg.jpg',
            tag: 'SÁTIRA DE LA FAMA · HOLLYWOOD',
            caption: 'Reírse de los premios y las alfombras rojas es el primer paso para que no te compren con una medalla.',
          },
          {
            src: '/images/autor-fama/cemento-paseo-fama.jpg',
            tag: 'HUELLAS EN EL BARRO · PASEO DE LA FAMA',
            caption: 'La única inmortalidad que importa es la que queda escrita en las páginas cuando se apaga el circo.',
          },
        ],
      },
    ],
  },

  'mv-cap-cruce-ia': {
    id: 'mv-cap-cruce-ia',
    issueNumber: 'PIRÁMIDES #03 · EL CORTOCIRCUITO',
    magazineHeader: 'MIL VUELTAS · EL CRUCE CON LA IA',
    dateLabel: 'COLISIÓN DE MODELOS · NUEVO ORDEN',
    title: 'EL CRUCE CON LA IA',
    subtitle: 'Qué ocurre exactamente en el punto donde la pirámide del talento y la de la fama chocan contra la automatización.',
    coverImage: '/images/autor-fama/nobel-camisa-flores.jpg',
    coverCaption: 'El Cruce con la IA: cuando cualquiera puede fingir que sabe, demostrar oficio real vuelve a ser revolucionario.',
    coverHighlights: [],
    skipCover: true,
    editorNote: {
      title: 'LA GRAN INFLACIÓN DE APARIENCIAS',
      author: 'Uriel Montero Seijas',
      role: 'Autor',
      text: 'La IA permite que alguien sin oficio aparente tenerlo durante cinco minutos. Pero al minuto seis, cuando hay que sostener una obra compleja, se caen todas las caretas.',
      sealText: 'PUNTO DE IMPACTO',
    },
    pages: [
      {
        id: 'mv-cruce-p1',
        pageNumber: 1,
        chapterCode: 'EL IMPACTO · FUSIÓN DE PIRÁMIDES',
        title: 'EL FIN DEL POSTUREO TÉCNICO',
        subtitle: 'Por qué el nuevo filtro de selección es la coherencia de una obra completa',
        mediaType: 'animation',
        readTime: '2 min',
        dropCap: true,
        lead: 'Hacer un fragmento vistoso con ayuda de una máquina está al alcance de cualquiera; sostener una novela de trescientas páginas o una plataforma entera sin que se le vean las costuras exige más oficio que nunca.',
        paragraphs: [
          'Ese es el gran giro de «Las Dos Pirámides»: la tecnología que parecía que iba a igualarlo todo por abajo en realidad ha elevado la exigencia para quienes quieren destacar por arriba.',
        ],
        highlightBox: {
          label: 'EL NUEVO ESTÁNDAR',
          text: 'Ya no impresiona que algo funcione a medias; ahora tiene que tener alma, diseño impecable y voz reconocible.',
        },
        animation: {
          kicker: 'FILTRO POST-IA · QUÉ SOBREVIVE',
          title: 'PRUEBA DE RESISTENCIA DE UNA OBRA',
          bars: [
            {
              label: 'Coherencia de universo a largo plazo (Canon + Plataforma)',
              value: 100,
              note: 'INFALSIFICABLE',
              tone: 'gold',
            },
            {
              label: 'Estilo propio con aristas, humor y riesgo moral',
              value: 96,
              note: 'HUELLA HUMANA',
              tone: 'cyan',
            },
            {
              label: 'Demos de treinta segundos que se rompen al tocarlas',
              value: 10,
              note: 'HUMO DE FERIA',
              tone: 'muted',
            },
          ],
          comparison: {
            leftTitle: 'ILUSIÓN DE CORTO PLAZO',
            leftItems: [
              'Generar cien artículos o imágenes clónicas en una tarde',
              'Creer que cantidad equivale a autoridad',
            ],
            rightTitle: 'CONSTRUCCIÓN SÓLIDA',
            rightItems: [
              'Usar la potencia técnica para cuidar cada detalle del artefacto',
              'Dejar que la solidez del conjunto hable por ti',
            ],
          },
          stampText: 'CRUCE DE PIRÁMIDES · VEREDICTO',
        },
      },
    ],
  },

  'mv-cap-superviviente': {
    id: 'mv-cap-superviviente',
    issueNumber: 'PIRÁMIDES #04 · PERFIL HÍBRIDO',
    magazineHeader: 'MIL VUELTAS · QUIÉN SOBREVIVE AL CAMBIO',
    dateLabel: 'HOMBRE ORQUESTA · RENACIMIENTO DIGITAL',
    title: 'QUIÉN SOBREVIVE AL CAMBIO',
    subtitle: 'El retorno del autor renacentista: letras, código, dirección visual y pensamiento estratégico en una sola cabeza.',
    coverImage: '/images/boke-noir-hero.webp',
    coverCaption: 'Quién Sobrevive: el especialista de compartimento estanco cede el paso al creador integral.',
    coverHighlights: [],
    skipCover: true,
    editorNote: {
      title: 'CONTRA LA HIPER-ESPECIALIZACIÓN CIEGA',
      author: 'Uriel Montero Seijas',
      role: 'Autor',
      text: 'El siglo XX nos encerró en cajones diminutos: tú solo escribes texto, tú solo maquetas, tú solo programas el botón. El siglo XXI premia a quien derriba esos tabiques.',
      sealText: 'PERFIL INTEGRAL',
    },
    pages: [
      {
        id: 'mv-sup-p1',
        pageNumber: 1,
        chapterCode: 'EL NUEVO ARQUETIPO · AUTOR TOTAL',
        title: 'CONECTAR PUNTOS QUE OTROS VEN SEPARADOS',
        subtitle: 'Por qué saber de dramaturgia te hace mejor programador y saber de sistemas te hace mejor narrador',
        mediaType: 'image',
        readTime: '2 min',
        dropCap: true,
        lead: 'Quien comprende cómo piensa una máquina y cómo siente un lector tiene las llaves de los próximos veinte años.',
        paragraphs: [
          'No hace falta ser el número uno del mundo en diez disciplinas aisladas; basta con dominar los fundamentos de tres o cuatro y cruzarlas en un territorio donde nadie más está combinándolas.',
        ],
        highlightBox: {
          label: 'LA FÓRMULA PERSONAL',
          text: 'Novela negra + Guion audiovisual + Ingeniería de software + Dirección de IA = Un ecosistema que nadie puede clonar.',
        },
        gallery: [
          {
            src: '/images/autor-fama/midnight-mansion-cover.jpg',
            tag: 'ACTITUD · LIBERTAD DE CÁTEDRA',
            caption: 'Moverse entre géneros y formatos sin pedir carné de pertenencia a ningún gremio.',
          },
          {
            src: '/images/pequena-fenicia.webp',
            tag: 'OBRA · ARQUITECTURA COMPLETA',
            caption: 'Unir tradición narrativa milenaria con herramientas de vanguardia.',
          },
        ],
      },
    ],
  },

  // --- SECCIÓN 02: DIRIGIR A LA MÁQUINA ---
  'mv-cap-picar-dirigir': {
    id: 'mv-cap-picar-dirigir',
    issueNumber: 'MÁQUINA #01 · CAMBIO DE ROL',
    magazineHeader: 'MIL VUELTAS · DE PICAR A DIRIGIR',
    dateLabel: 'DEL TECLADO A LA BATUTA',
    title: 'DE PICAR CÓDIGO A DIRIGIR',
    subtitle: 'Cómo cambia la cabeza cuando pasas de poner cada ladrillo a mano a dirigir una cuadrilla incansable pero literal.',
    coverImage: '/images/reglas-noche-optimized.webp',
    coverCaption: 'De Picar a Dirigir: cuando dejas de pelear con el punto y coma para concentrarte en el diseño del edificio.',
    coverHighlights: [],
    skipCover: true,
    editorNote: {
      title: 'LA MENTALIDAD DE SHOWRUNNER TÉCNICO',
      author: 'Uriel Montero Seijas',
      role: 'Autor y desarrollador',
      text: 'Dirigir a un modelo de IA se parece muchísimo a dirigir una sala de guionistas o un equipo de rodaje: si tu briefing es vago, el resultado será mediocre; si tu visión es quirúrgica, volarás.',
      sealText: 'DIRECCIÓN DE SISTEMAS',
    },
    pages: [
      {
        id: 'mv-picar-p1',
        pageNumber: 1,
        chapterCode: 'EL SALTO MENTAL · ESPECIFICACIÓN',
        title: 'SABER PEDIR ES SABER DISEÑAR',
        subtitle: 'Por qué la precisión del lenguaje se ha convertido en el lenguaje de programación definitivo',
        mediaType: 'animation',
        readTime: '2 min',
        dropCap: true,
        lead: 'Curiosamente, en la era de los grandes modelos, saber escribir en español con precisión quirúrgica y estructura lógica vale tanto como saberse de memoria diez librerías técnicas.',
        paragraphs: [
          'Un escritor acostumbrado a desglosar escaletas, definir estados psicológicos y eliminar ambigüedades tiene una ventaja brutal a la hora de especificar sistemas complejos.',
        ],
        highlightBox: {
          label: 'LA VENTAJA DEL GUIONISTA',
          text: 'Un buen prompt técnico no es un conjuro mágico: es un guion de hierro con contexto, restricciones y criterios de aceptación.',
        },
        animation: {
          kicker: 'TRANSFORMACIÓN DEL TIEMPO DE TRABAJO',
          title: 'DÓNDE SE VA LA ENERGÍA AL CREAR UN SISTEMA',
          bars: [
            {
              label: 'Definición de arquitectura, estados y experiencia (Subió al 60%)',
              value: 96,
              note: 'DISEÑO PURO',
              tone: 'gold',
            },
            {
              label: 'Auditoría, pruebas, pulido visual y calibración (30%)',
              value: 90,
              note: 'BISTURÍ',
              tone: 'cyan',
            },
            {
              label: 'Teclear código repetitivo de fontanería (Bajó al 10%)',
              value: 15,
              note: 'DELEGADO',
              tone: 'muted',
            },
          ],
          comparison: {
            leftTitle: 'ANTES',
            leftItems: [
              '80% del tiempo peleando con la sintaxis y el boilerplate',
              '20% del tiempo restante para pensar en el diseño y el usuario',
            ],
            rightTitle: 'AHORA (CON DIRECCIÓN)',
            rightItems: [
              '80% del tiempo pensando la arquitectura, el ritmo y los detalles',
              'Ejecución acelerada bajo supervisión constante del autor',
            ],
          },
          stampText: 'SHOWRUNNER TÉCNICO · NUEVO FLUJO',
        },
      },
    ],
  },

  'mv-cap-deuda': {
    id: 'mv-cap-deuda',
    issueNumber: 'MÁQUINA #02 · EL PELIGRO OCULTO',
    magazineHeader: 'MIL VUELTAS · LA DEUDA TÉCNICA',
    dateLabel: 'LO QUE NO VES TE ROMPE EL PROYECTO',
    title: 'LA TRAMPA DE LA DEUDA TÉCNICA',
    subtitle: 'Qué pasa cuando dejas que la máquina apile soluciones rápidas sin limpiar los escombros entre sesión y sesión.',
    coverImage: '/images/sota-corazones.webp',
    coverCaption: 'La Deuda Técnica: igual que una mentira en una novela negra, un parche mal puesto siempre vuelve para cobrarse intereses.',
    coverHighlights: [],
    skipCover: true,
    editorNote: {
      title: 'EL SÍNDROME DEL PARCHE INFINITO',
      author: 'Uriel Montero Seijas',
      role: 'Autor',
      text: 'He visto proyectos enteros colapsar a la tercera semana porque su creador le pedía a la IA «arregla esto» sin mirar que para arreglar una ventana estaba tapiando la puerta principal.',
      sealText: 'HIGIENE DE CÓDIGO',
    },
    pages: [
      {
        id: 'mv-deuda-p1',
        pageNumber: 1,
        chapterCode: 'PREVENCIÓN · MANTENER LA CASA LIMPIA',
        title: 'POR QUÉ HAY QUE PARAR A REFACTORIZAR Y PODAR',
        subtitle: 'Tres reglas prácticas que aplico en mis desarrollos para que la complejidad no se trague el proyecto',
        mediaType: 'image',
        readTime: '2 min',
        dropCap: true,
        lead: 'La velocidad inicial no sirve de nada si al quinto día tardas cuatro horas en cambiar un botón porque todo está pegado con esparadrapo.',
        paragraphs: [
          '1. Separar siempre los datos (el contenido editorial) de la lógica visual (los componentes). 2. Obligar a que todo pase por un chequeo estricto de tipos. 3. Cortar de raíz el código muerto antes de abrir la siguiente pantalla.',
        ],
        highlightBox: {
          label: 'PARALELISMO LITERARIO',
          text: 'Refactorizar código a mitad de proyecto es exactamente igual que reescribir el segundo acto de una novela antes de atacar el clímax.',
        },
        gallery: [
          {
            src: '/images/sota-corazones.webp',
            tag: 'CASTILLO DE NAIPES · RIESGO ESTRUCTURAL',
            caption: 'Si la carta de abajo está torcida, toda la torre se viene abajo cuando sopla el viento.',
          },
          {
            src: '/images/reglas-noche-optimized.webp',
            tag: 'ORDEN EN LA SOMBRA · ARQUITECTURA LIMPIA',
            caption: 'Cada módulo en su sitio y cada ruta verificada antes de dar el paso siguiente.',
          },
        ],
      },
    ],
  },

  'mv-cap-estudio-total': {
    id: 'mv-cap-estudio-total',
    issueNumber: 'MÁQUINA #03 · AUTONOMÍA',
    magazineHeader: 'MIL VUELTAS · ESTUDIO DE UN SOLO HOMBRE',
    dateLabel: 'TEXTO · ARTE · SONIDO · SOFTWARE',
    title: 'EL AUTOR COMO ESTUDIO TOTAL',
    subtitle: 'Cómo coordinar departamentos virtuales de arte, edición, sonido y código desde una misma mesa de trabajo.',
    coverImage: '/images/autor-fama/avaratar-uriel-sheet.jpg',
    coverCaption: 'El Autor como Estudio Total: la mesa del escritor convertida en sala de control cinematográfica.',
    coverHighlights: [],
    skipCover: true,
    editorNote: {
      title: 'LA ORQUESTA EN UNA HABITACIÓN',
      author: 'Uriel Montero Seijas',
      role: 'Autor',
      text: 'No se trata de sustituir el talento humano ajeno cuando hay presupuesto de superproducción; se trata de poder levantar prototipos y obras completas que antes jamás habrían salido de un cajón.',
      sealText: 'PRODUCCIÓN INDEPENDIENTE',
    },
    pages: [
      {
        id: 'mv-estudio-p1',
        pageNumber: 1,
        chapterCode: 'FLUJO MULTIMEDIA · INTEGRACIÓN',
        title: 'CUATRO DEPARTAMENTOS BAJO UN MISMO CRITERIO',
        subtitle: 'La coherencia estética cuando una sola mente dirige todas las capas de la obra',
        mediaType: 'video',
        readTime: '2 min',
        dropCap: true,
        lead: 'En las grandes producciones el guionista escribe una cosa, el director rueda otra y marketing vende una tercera. Cuando eres un estudio de un solo hombre, la visión llega intacta de punta a punta.',
        paragraphs: [
          'Desde la paleta de colores negro-oro-cian de este portal hasta el ritmo de las transiciones del proyector y el sarcasmo de los pies de foto, todo responde a una única dirección creativa.',
        ],
        highlightBox: {
          label: 'RESULTADO',
          text: 'Cero teléfonos escacharrados entre departamentos y máxima fidelidad al tono original.',
        },
        video: {
          title: 'CADENA DE PRODUCCIÓN · ESTUDIO PROPIO',
          subtitle: 'Del guion al contenedor interactivo',
          durationLabel: '00:18 · FLUJO',
          frames: [
            {
              src: '/images/autor-fama/avaratar-uriel-sheet.jpg',
              tag: 'DEPTO. 01 · GUION Y DISEÑO DE PERSONAJES',
              timecode: '00:00:05:00',
              subtitle: '«Creación de la biblia narrativa y hojas de modelo con identidad visual cerrada.»',
            },
            {
              src: '/images/autor-fama/derbi-bokeron-betis.jpg',
              tag: 'DEPTO. 02 · SECUENCIAS Y PUESTA EN ESCENA',
              timecode: '00:00:11:00',
              subtitle: '«Generación y curaduría de planos clave para contar la historia en movimiento.»',
            },
            {
              src: '/images/boke-noir-hero.webp',
              tag: 'DEPTO. 03 · PLATAFORMA Y EDICIÓN FINAL',
              timecode: '00:00:16:00',
              subtitle: '«Integración en el visor interactivo con sonido, texto y navegación a medida.»',
            },
          ],
        },
      },
    ],
  },

  'mv-cap-casos-taller': {
    id: 'mv-cap-casos-taller',
    issueNumber: 'MÁQUINA #04 · BITÁCORA REAL',
    magazineHeader: 'MIL VUELTAS · CASOS REALES DE TALLER',
    dateLabel: 'ACIERTOS · CICATRICES · APRENDIZAJES',
    title: 'CASOS REALES DE TALLER',
    subtitle: 'Ejemplos concretos de cómo se han construido las piezas de este ecosistema: qué funcionó a la primera y qué hubo que tirar a la basura.',
    coverImage: '/images/autor-fama/cemento-paseo-fama.jpg',
    coverCaption: 'Casos Reales de Taller: meter las manos en el hormigón fresco hasta que el formato fragua.',
    coverHighlights: [],
    skipCover: true,
    editorNote: {
      title: 'LA VERDAD DEL PROCESO',
      author: 'Uriel Montero Seijas',
      role: 'Autor',
      text: 'Nadie acierta el diseño definitivo en el minuto uno. La clave está en iterar sobre el terreno viendo el resultado real en pantalla.',
      sealText: 'EMPIRISMO PURO',
    },
    pages: [
      {
        id: 'mv-casos-p1',
        pageNumber: 1,
        chapterCode: 'ITERACIÓN EN VIVO · EJEMPLOS',
        title: 'CALIBRAR HASTA QUE EL MECANISMO HAGA CLIC',
        subtitle: 'De ajustar la opacidad de una transición a simplificar una portada para dejar respirar la imagen',
        mediaType: 'image',
        readTime: '2 min',
        dropCap: true,
        lead: 'La diferencia entre un producto mediocre y uno que atrapa está en veinte ajustes milimétricos que solo descubres cuando lo usas de verdad.',
        paragraphs: [
          'Por ejemplo: comprobar que en un proyector de secuencias la opacidad tiene que entrar en 0,35 segundos para no comerse el tiempo de lectura del espectador, o que una portada potente necesita aire y un único botón de entrada antes de desplegar el índice.',
        ],
        highlightBox: {
          label: 'LECCIÓN DE TALLER',
          text: 'Menos diseñar sobre el vacío teórico y más probar el artefacto con ojos de lector implacable.',
        },
        gallery: [
          {
            src: '/images/autor-fama/midnight-mansion-cover.jpg',
            tag: 'CASO 01 · LA PORTADA LIMPIA',
            caption: 'Eliminar ruido informativo en la pantalla cero para que la imagen cumpla su función de gancho magnético.',
          },
          {
            src: '/images/autor-fama/derbi-bokeron-betis.jpg',
            tag: 'CASO 02 · CALIBRACIÓN DE PROYECTOR',
            caption: 'Desacoplar el fundido de entrada del zoom lento para que cada fotograma luzca desde el primer segundo.',
          },
        ],
      },
    ],
  },

  // --- SECCIÓN 03: CONTRA EL RUIDO CLÓNICO ---
  'mv-cap-muerte-blog': {
    id: 'mv-cap-muerte-blog',
    issueNumber: 'RUIDO #01 · FORMATOS CADUCADOS',
    magazineHeader: 'MIL VUELTAS · LA MUERTE DEL BLOG SEO',
    dateLabel: 'REQUIEM POR EL TEXTO DE RELLENO',
    title: 'LA MUERTE DEL BLOG SEO',
    subtitle: 'Por qué el artículo de dos mil palabras escrito para engañar a un buscador ha muerto a manos de su propio veneno.',
    coverImage: '/images/reglas-noche-optimized.webp',
    coverCaption: 'La Muerte del Blog SEO: cuando escribes para agradar a una araña informática, ningún humano quiere leerte.',
    coverHighlights: [],
    skipCover: true,
    editorNote: {
      title: 'POR QUÉ ODIO LA PALABRA «BLOG»',
      author: 'Uriel Montero Seijas',
      role: 'Autor',
      text: 'Durante quince años internet se llenó de recetas de cocina que antes de decirte cuántos huevos lleva la tortilla te contaban la historia de la gallina en cinco párrafos para meter palabras clave. Ese modelo está clínicamente muerto.',
      sealText: 'AUTOPSIA DIGITAL',
    },
    pages: [
      {
        id: 'mv-blog-p1',
        pageNumber: 1,
        chapterCode: 'FIN DE CICLO · EL COLAPSO DEL RELLENO',
        title: 'LA BASURA ESCRITA PARA ROBOTS YA LA LEEN SOLO LOS ROBOTS',
        subtitle: 'El regreso triunfal de los formatos con personalidad, diseño y voz directa',
        mediaType: 'animation',
        readTime: '2 min',
        dropCap: true,
        lead: 'Si tu texto parece escrito por un comité de posicionamiento web, una IA lo resumirá en tres líneas y nadie entrará jamás en tu página.',
        paragraphs: [
          'La única razón por la que alguien visita hoy la web de un autor es para vivir una experiencia estética, intelectual o narrativa que ningún resumen automático puede sustituir.',
        ],
        highlightBox: {
          label: 'EL NUEVO PACTO CON EL LECTOR',
          text: 'Respetar su tiempo: ir directo a la yugular del tema desde la primera frase y cuidar la puesta en escena visual.',
        },
        animation: {
          kicker: 'NECROLÓGICA DEL CONTENIDO GENÉRICO',
          title: 'BLOG SEO TRADICIONAL VS. CÁPSULA EDITORIAL',
          bars: [
            {
              label: 'Densidad de ideas reales por minuto de lectura',
              value: 98,
              note: 'CÁPSULA DE AUTOR',
              tone: 'gold',
            },
            {
              label: 'Experiencia visual, sonora e interactiva',
              value: 95,
              note: 'MULTICAPA',
              tone: 'cyan',
            },
            {
              label: 'Párrafos de paja repitiendo «¿Qué es X y por qué es importante?»',
              value: 0,
              note: 'ENTERRADO',
              tone: 'muted',
            },
          ],
          comparison: {
            leftTitle: 'EL VIEJO BLOG SEO',
            leftItems: [
              'Muro interminable de texto gris interrumpido por anuncios',
              'Tono impersonal de enciclopedia barata',
            ],
            rightTitle: 'EL FORMATO DE ESTE PORTAL',
            rightItems: [
              'Doble hoja limpia con índice vivo, multimedia y control tipográfico',
              'Voz de autor reconocible desde la primera línea',
            ],
          },
          stampText: 'POST-BLOG · EDICIÓN DE AUTOR',
        },
      },
    ],
  },

  'mv-cap-loros': {
    id: 'mv-cap-loros',
    issueNumber: 'RUIDO #02 · EPIDEMIA MEDIÁTICA',
    magazineHeader: 'MIL VUELTAS · LOROS DE NOTA DE PRENSA',
    dateLabel: 'CERO CRÍTICA · CERO PRUEBAS',
    title: 'LOROS DE NOTA DE PRENSA',
    subtitle: 'Cómo detectar en diez segundos al divulgador que te está recitando un folleto comercial disfrazado de análisis.',
    coverImage: '/images/autor-fama/nobel-academica.jpg',
    coverCaption: 'Loros de Nota de Prensa: mucha solemnidad en el escenario y cero horas de vuelo en el taller.',
    coverHighlights: [],
    skipCover: true,
    editorNote: {
      title: 'LA FÁBRICA DEL ENTUSIASMO FALSO',
      author: 'Uriel Montero Seijas',
      role: 'Autor',
      text: 'Cuando todo es «increíble», «histórico» y «definitivo» tres veces por semana, es que te están intentando vender una suscripción.',
      sealText: 'CRÍTICA DEL HYPE',
    },
    pages: [
      {
        id: 'mv-loros-p1',
        pageNumber: 1,
        chapterCode: 'DIAGNÓSTICO · EL ECO INFINITO',
        title: 'TRES PREGUNTAS PARA DESMONTAR A UN GURÚ DE MODA',
        subtitle: 'El detector de mentiras aplicado a la divulgación tecnológica y creativa',
        mediaType: 'image',
        readTime: '2 min',
        dropCap: true,
        lead: 'Pregunta 1: ¿Qué obra real o qué sistema en producción ha construido con eso que anuncia? Si la respuesta es «este vídeo explicando cómo te harás rico tú», cierra la pestaña.',
        paragraphs: [
          'En Mil Vueltas aplico el escepticismo propio de un detective de novela negra: cuando una empresa o un portavoz promete magia sin fricción, busco inmediatamente dónde está el truco contable o la limitación técnica que han escondido debajo de la alfombra.',
        ],
        highlightBox: {
          label: 'HIGIENE INFORMATIVA',
          text: 'Escucha a los que construyen cosas y desconfía de los que solo viven de comentar lo que construyen otros.',
        },
        gallery: [
          {
            src: '/images/autor-fama/nobel-academica.jpg',
            tag: 'EL COMITÉ DEL CONSENSO',
            caption: 'Asentir en grupo ante la última moda sin atreverse a preguntar si el emperador va desnudo.',
          },
          {
            src: '/images/autor-fama/nobel-camisa-flores.jpg',
            tag: 'EL DISIDENTE EN CAMISA DE FLORES',
            caption: 'Mantener el criterio propio aunque desentone con el protocolo de la sala.',
          },
        ],
      },
    ],
  },

  'mv-cap-manos-manchadas': {
    id: 'mv-cap-manos-manchadas',
    issueNumber: 'RUIDO #03 · ÉTICA DEL OFICIO',
    magazineHeader: 'MIL VUELTAS · MANOS MANCHADAS',
    dateLabel: 'TINTA · CÓDIGO · CEMENTO FRESCO',
    title: 'PENSAR CON LAS MANOS MANCHADAS',
    subtitle: 'Por qué las mejores ideas sobre literatura o tecnología solo aparecen cuando estás peleándote con un problema real a las dos de la mañana.',
    coverImage: '/images/autor-fama/cemento-paseo-fama.jpg',
    coverCaption: 'Pensar con las Manos Manchadas: no hay sustituto para meter los dedos en el cemento fresco de la obra.',
    coverHighlights: [],
    skipCover: true,
    editorNote: {
      title: 'EL CONOCIMIENTO DE TRINCHERA',
      author: 'Uriel Montero Seijas',
      role: 'Autor',
      text: 'Las teorías más brillantes sobre narrativa o sistemas que encontrarás en este portal nacieron todas de un atasco real escribiendo un capítulo o depurando un módulo.',
      sealText: 'OFICIO EMPÍRICO',
    },
    pages: [
      {
        id: 'mv-manos-p1',
        pageNumber: 1,
        chapterCode: 'EL MÉTODO · DE LA PRÁCTICA A LA IDEA',
        title: 'LA FRICCIÓN REAL COMO MOTOR DEL PENSAMIENTO',
        subtitle: 'Lo que aprendes cuando las cosas fallan y tienes que arreglarlas tú solo',
        mediaType: 'image',
        readTime: '2 min',
        dropCap: true,
        lead: 'Quien no se ha atascado nunca en la página cien de una novela no sabe nada de estructura dramática, por muchos manuales que haya subrayado.',
        paragraphs: [
          'Mancharse las manos te vacuna contra el dogmatismo. Descubres que hay reglas académicas que no sirven para nada en el barro y atajos de carpintero que salvan una escena entera.',
        ],
        highlightBox: {
          label: 'COMPROMISO DE ESTA CASA',
          text: 'Cada reflexión publicada aquí lleva detrás horas de taller real.',
        },
        gallery: [
          {
            src: '/images/autor-fama/cemento-paseo-fama.jpg',
            tag: 'OBRA EN CALLE · HORMIGÓN FRESCO',
            caption: 'Dejar la huella directamente sobre el material antes de que fragüe.',
          },
          {
            src: '/images/reglas-noche-optimized.webp',
            tag: 'LA TRINCHERA NOCTURNA · MANUSCRITO',
            caption: 'Donde las ideas se miden por si funcionan en la página, no por lo bonitas que suenan en abstracto.',
          },
        ],
      },
    ],
  },

  'mv-cap-formato-propio': {
    id: 'mv-cap-formato-propio',
    issueNumber: 'RUIDO #04 · ARQUITECTURA VISUAL',
    magazineHeader: 'MIL VUELTAS · EL FORMATO PROPIO',
    dateLabel: 'ESCENAS · ESQUEMAS · DOSSIER',
    title: 'EL FORMATO MIL VUELTAS',
    subtitle: 'Cómo está diseñada esta sección: combinar el impacto visual de una presentación viva con la profundidad de una revista de ensayo.',
    coverImage: '/images/pequena-fenicia.webp',
    coverCaption: 'El Formato Mil Vueltas: ni vídeo pasivo donde no puedes subrayar, ni ladrillo de texto sin pulso visual.',
    coverHighlights: [],
    skipCover: true,
    editorNote: {
      title: 'LO MEJOR DE DOS MUNDOS',
      author: 'Uriel Montero Seijas',
      role: 'Autor',
      text: 'En un vídeo no puedes detenerte a releer un párrafo a tu ritmo; en un artículo plano te pierdes la fuerza de ver cómo un esquema cobra vida. Así que uní ambos.',
      sealText: 'DISEÑO DE EXPERIENCIA',
    },
    pages: [
      {
        id: 'mv-formato-p1',
        pageNumber: 1,
        chapterCode: 'MECÁNICA · DOS VELOCIDADES',
        title: 'CHISPA VISUAL ARRIBA, ARTILLERÍA PROFUNDA ADENTRO',
        subtitle: 'Por qué cada tema de Mil Vueltas se despliega en capas según el apetito del lector',
        mediaType: 'animation',
        readTime: '2 min',
        dropCap: true,
        lead: 'Puedes captar la tesis central en treinta segundos desde la pantalla principal o abrir la revista asociada y las cuatro cápsulas para llegar hasta el hueso.',
        paragraphs: [
          'Esa arquitectura escalonada respeta tanto al visitante con prisa como al lector cómplice que quiere quedarse media hora desmenuzando los argumentos.',
        ],
        highlightBox: {
          label: 'ESTRUCTURA HOMOLOGADA',
          text: 'Gancho central + Ejemplar de Revista a la derecha + 4 Cápsulas de profundización abajo.',
        },
        animation: {
          kicker: 'ARQUITECTURA EN TRES NIVELES',
          title: 'PROFUNDIDAD A MEDIDA DEL LECTOR',
          bars: [
            {
              label: 'Nivel 1 · Pantalla Principal (El gancho y la tesis en 20 segundos)',
              value: 100,
              note: 'IMPACTO INMEDIATO',
              tone: 'gold',
            },
            {
              label: 'Nivel 2 · Las 4 Cajas Inferiores (Ángulos tácticos en doble hoja)',
              value: 94,
              note: 'EXPLORACIÓN ÁGIL',
              tone: 'cyan',
            },
            {
              label: 'Nivel 3 · La Revista Derecha (El expediente monográfico completo)',
              value: 98,
              note: 'INMERSIÓN TOTAL',
              tone: 'gold',
            },
          ],
          comparison: {
            leftTitle: 'WEB CONVENCIONAL',
            leftItems: [
              'Todo amontonado en un scroll vertical interminable',
              'El lector se cansa antes de llegar a la mitad de la página',
            ],
            rightTitle: 'ESCENARIO POR CAPAS',
            rightItems: [
              'Pantalla limpia sin scroll forzado y ventanas emergentes de alta precisión',
              'Tú eliges qué puerta abrir y hasta qué profundidad bajar',
            ],
          },
          stampText: 'FORMATO MIL VUELTAS · 3 CAPAS',
        },
      },
    ],
  },

  // --- SECCIÓN 04: NARRATIVA DEL FUTURO ---
  'mv-cap-multicapa': {
    id: 'mv-cap-multicapa',
    issueNumber: 'FUTURO #01 · SINESTESIA DIGITAL',
    magazineHeader: 'MIL VUELTAS · LECTURA MULTICAPA',
    dateLabel: 'PROSA + IMAGEN + AUDIO + ANIMACIÓN',
    title: 'LECTURA MULTICAPA',
    subtitle: 'Qué ocurre en el cerebro del lector cuando un capítulo combina la precisión de la prosa con el ritmo del cine y el sonido.',
    coverImage: '/images/boke-noir-hero.webp',
    coverCaption: 'Lectura Multicapa: cinco lenguajes trabajando al servicio de una misma historia.',
    coverHighlights: [],
    skipCover: true,
    editorNote: {
      title: 'LA ORQUESTACIÓN DE LOS SENTIDOS',
      author: 'Uriel Montero Seijas',
      role: 'Autor',
      text: 'No se trata de poner ruido alrededor del texto, sino de elegir para cada escena el soporte que multiplica su potencia.',
      sealText: 'NARRATIVA EXPANDIDA',
    },
    pages: [
      {
        id: 'mv-multi-p1',
        pageNumber: 1,
        chapterCode: 'REGLA DE ARMONÍA · CADA MEDIO EN SU SITIO',
        title: 'CUÁNDO USAR TEXTO, CUÁNDO IMAGEN Y CUÁNDO SONIDO',
        subtitle: 'La gramática del nuevo contenedor editorial',
        mediaType: 'animation',
        readTime: '2 min',
        dropCap: true,
        lead: 'El texto describe lo invisible (la culpa, la ironía, el cálculo); la imagen clava el espacio; el audio mete la voz en tu oído; la animación desnuda el mecanismo.',
        paragraphs: [
          'Cuando combinas esos cuatro elementos en un mismo visor de doble hoja, la lectura deja de ser un ejercicio solitario de decodificación y se convierte en una inmersión total.',
        ],
        highlightBox: {
          label: 'EL MOTOR',
          text: 'Esta gramática multicapa es la base sobre la que está construido ShowReader.',
        },
        animation: {
          kicker: 'REPARTO DE FUNCIONES NARRATIVAS',
          title: 'QUÉ APORTA CADA CAPA AL RELATO',
          bars: [
            {
              label: 'Prosa literaria (Psicología, voz, ironía y subtexto)',
              value: 100,
              note: 'COLUMNA VERTEBRAL',
              tone: 'gold',
            },
            {
              label: 'Secuencia visual y galería (Puesta en escena y pruebas)',
              value: 92,
              note: 'IMPACTO ÓPTICO',
              tone: 'cyan',
            },
            {
              label: 'Audio sincronizado (Atmósfera y grabaciones diegéticas)',
              value: 90,
              note: 'INTIMIDAD SONORA',
              tone: 'gold',
            },
          ],
          comparison: {
            leftTitle: 'MULTIMEDIA CAÓTICO',
            leftItems: [
              'Vídeos que saltan solos y distraen de lo que estás leyendo',
              'Efectos gratuitos que no aportan nada a la historia',
            ],
            rightTitle: 'LECTURA MULTICAPA CALIBRADA',
            rightItems: [
              'Columna izquierda de contexto/índice y columna derecha de escenario + prosa',
              'Equilibrio medido para que todo sume a la misma atmósfera',
            ],
          },
          stampText: 'LECTURA MULTICAPA · EQUILIBRIO PURO',
        },
      },
    ],
  },

  'mv-cap-microficcion': {
    id: 'mv-cap-microficcion',
    issueNumber: 'FUTURO #02 · PULSO VERTICAL',
    magazineHeader: 'MIL VUELTAS · MICROFICCIÓN SERIADA',
    dateLabel: '90 SEGUNDOS POR ENTREGA · ARCO DE 100',
    title: 'MICROFICCIÓN SERIADA',
    subtitle: 'Por qué el formato de microepisodios es el heredero directo del folletín clásico del siglo XIX que escribían Dumas o Dickens.',
    coverImage: '/images/autor-fama/derbi-bokeron-betis.jpg',
    coverCaption: 'Microficción Seriada: el arte centenario del «continuará mañana» adaptado a la velocidad contemporánea.',
    coverHighlights: [],
    skipCover: true,
    editorNote: {
      title: 'DE ALEJANDRO DUMAS AL MICRODRAMA',
      author: 'Uriel Montero Seijas',
      role: 'Autor y guionista',
      text: 'Los puristas se rasgan las vestiduras con los microepisodios verticales olvidando que «El Conde de Montecristo» o «Los Tres Mosqueteros» se publicaron por entregas breves en la parte baja de los periódicos, cobrando por línea y dejando un cliffhanger diario.',
      sealText: 'NUEVO FOLLETÍN',
    },
    pages: [
      {
        id: 'mv-micro-p1',
        pageNumber: 1,
        chapterCode: 'GENEALOGÍA · EL REGRESO DE LA ENTREGA CORTA',
        title: 'DIGNIFICAR EL FORMATO RÁPIDO CON GUIONES DE PRIMERA',
        subtitle: 'Qué ocurre cuando le metes sátira inteligente y mundo propio al consumo por píldoras',
        mediaType: 'image',
        readTime: '2 min',
        dropCap: true,
        lead: 'Un formato nunca es tonto por durar un minuto y medio; solo es tonto si lo escriben con desgana.',
        paragraphs: [
          'En «The Andasu’lian Chronicles» demuestro que puedes utilizar la estructura adictiva de los 100 microepisodios para construir una comedia de ciencia ficción llena de guiños culturales, personajes carismáticos y crítica social.',
        ],
        highlightBox: {
          label: 'LA REGLA DEL FOLLETÍN MODERNO',
          text: 'Cada píldora debe dar una recompensa inmediata (una risa, una revelación o un golpe visual) y abrir una pregunta mayor para la siguiente.',
        },
        gallery: [
          {
            src: '/images/autor-fama/avaratar-planeta-bokeron.jpg',
            tag: 'ROMANCE Y SÁTIRA · ANDA’SULÍA',
            caption: 'Cruzar épica espacial con comedia costumbrista en entregas de noventa segundos.',
          },
          {
            src: '/images/autor-fama/avaratar-malaga-cf.jpg',
            tag: 'ICONOGRAFÍA PROPIA · LOS NA’BO',
            caption: 'Personajes reconocibles al primer vistazo en cualquier pantalla.',
          },
        ],
      },
    ],
  },

  'mv-cap-mundos-persistentes': {
    id: 'mv-cap-mundos-persistentes',
    issueNumber: 'FUTURO #03 · ARQUITECTURA DE CANON',
    magazineHeader: 'MIL VUELTAS · MUNDOS PERSISTENTES',
    dateLabel: 'ECOSISTEMAS QUE NO SE APAGAN AL CERRAR EL LIBRO',
    title: 'MUNDOS PERSISTENTES',
    subtitle: 'Construir universos literarios donde las ciudades, las empresas y los personajes siguen respirando entre una novela y la siguiente.',
    coverImage: '/images/sota-corazones.webp',
    coverCaption: 'Mundos Persistentes: cuando terminas un libro pero decides quedarte a vivir en el barrio.',
    coverHighlights: [],
    skipCover: true,
    editorNote: {
      title: 'MÁS QUE LIBROS SUELTOS: HABITAR UN LUGAR',
      author: 'Uriel Montero Seijas',
      role: 'Autor',
      text: 'El cambio más profundo en la ficción actual es que el público ya no se enamora solo de una trama lineal: se enamora de un mundo con sus reglas, su jerga y su fauna.',
      sealText: 'WORLDBUILDING VIVO',
    },
    pages: [
      {
        id: 'mv-mundos-p1',
        pageNumber: 1,
        chapterCode: 'PERSISTENCIA · LA CIUDAD CONTINUA',
        title: 'POR QUÉ UN UNIVERSO CONECTADO MULTIPLICA CADA HISTORIA',
        subtitle: 'La memoria acumulada como activo narrativo',
        mediaType: 'image',
        readTime: '2 min',
        dropCap: true,
        lead: 'En un mundo persistente, cada escena nueva se apoya sobre los hombros de todas las escenas anteriores.',
        paragraphs: [
          'Cuando un lector entra en este portal, no encuentra un catálogo frío de ISBN inconexos: encuentra las puertas de entrada a territorios vivos como la Costa del Sol de Boke Noir o las montañas flotantes de Anda’sulía.',
        ],
        highlightBox: {
          label: 'EFECTO RED',
          text: 'Cada nuevo relato, personaje o expediente añadido al canon hace que todos los libros anteriores ganen una nueva lectura.',
        },
        gallery: [
          {
            src: '/images/sota-corazones.webp',
            tag: 'CONTINUIDAD CRIMINAL · BOKE NOIR',
            caption: 'Los crímenes de hoy alteran el equilibrio de poder de las novelas de mañana.',
          },
          {
            src: '/images/pequena-fenicia.webp',
            tag: 'MEMORIA PROFUNDA · LA PEQUEÑA FENICIA',
            caption: 'Rastrear las raíces del mismo territorio a través del tiempo.',
          },
        ],
      },
    ],
  },

  'mv-cap-lector-complice': {
    id: 'mv-cap-lector-complice',
    issueNumber: 'FUTURO #04 · EL NUEVO PACTO',
    magazineHeader: 'MIL VUELTAS · EL LECTOR CÓMPLICE',
    dateLabel: 'DE ESPECTADOR PASIVO A INVESTIGADOR',
    title: 'EL LECTOR CÓMPLICE',
    subtitle: 'Por qué trato a quien entra en esta web como a un socio inteligente y no como a un cliente al que hay que darle todo masticado.',
    coverImage: '/images/char-protagonist.jpg',
    coverCaption: 'El Lector Cómplice: alguien que disfruta atando cabos, descubriendo guiños y leyendo entre líneas.',
    coverHighlights: [],
    skipCover: true,
    editorNote: {
      title: 'CONTRA LA INFANTILIZACIÓN CULTURAL',
      author: 'Uriel Montero Seijas',
      role: 'Autor',
      text: 'Gran parte del entretenimiento actual trata al público como si tuviera la capacidad de atención de un pez de colores. Yo prefiero escribir y diseñar para lectores con colmillo.',
      sealText: 'PACTO DE COMPLICIDAD',
    },
    pages: [
      {
        id: 'mv-complice-p1',
        pageNumber: 1,
        chapterCode: 'COMPLICIDAD · LEER ENTRE LÍNEAS',
        title: 'EL PLACER DE DESCUBRIR LO QUE EL AUTOR NO SUBRAYA EN FLUORESCENTE',
        subtitle: 'Pistas cruzadas, humor seco y libertad para explorar el archivo',
        mediaType: 'image',
        readTime: '2 min',
        dropCap: true,
        lead: 'El mejor cumplido que puede hacerme un lector es decirme que en la página ochenta ató un cabo que yo había dejado suelto como quien no quiere la cosa en la página doce.',
        paragraphs: [
          'Todo este portal está construido bajo esa misma premisa de respeto intelectual: desde la ironía sin etiquetas de advertencia hasta la estructura de dossieres que te invita a curiosear por tu cuenta.',
        ],
        highlightBox: {
          label: 'BIENVENIDA AL CLUB',
          text: 'Si has llegado leyendo hasta aquí, ya eres oficialmente parte de la coartada.',
        },
        gallery: [
          {
            src: '/images/char-protagonist.jpg',
            tag: 'MIRADA DE SOSPECHA · EL INVESTIGADOR',
            caption: 'No quedarse nunca con la primera versión oficial de los hechos.',
          },
          {
            src: '/images/autor-fama/gintonic-yate.jpg',
            tag: 'BRINDIS ENTRE CÓMPLICES · ALTA MAR',
            caption: 'Compartir el código secreto de quienes saben disfrutar de una buena mentira bien contada.',
          },
        ],
      },
    ],
  },
};
