export type ReaderMediaType = 'text' | 'image' | 'video' | 'audio' | 'animation';

export interface ReaderGalleryItem {
  src: string;
  tag: string;
  caption: string;
  exif?: string;
}

export interface ReaderAudioClip {
  title: string;
  subtitle: string;
  durationLabel: string;
  durationSeconds: number;
  src?: string; // Opcional si hay archivo mp3/wav externo
  transcript: Array<{
    time: string;
    speaker: string;
    line: string;
  }>;
}

export interface ReaderVideoClip {
  title: string;
  subtitle: string;
  durationLabel: string;
  videoUrl?: string; // Si se proporciona un mp4 real se usa <video>, si no se ejecuta el proyector cinematográfico animado
  frames: Array<{
    src: string;
    tag: string;
    timecode: string;
    subtitle: string;
  }>;
}

export interface ReaderAnimationSpec {
  kicker: string;
  title: string;
  bars: Array<{
    label: string;
    value: number;
    note: string;
    tone: 'cyan' | 'gold' | 'muted';
  }>;
  comparison: {
    leftTitle: string;
    leftItems: string[];
    rightTitle: string;
    rightItems: string[];
  };
  stampText: string;
}

export interface ReaderSpreadPage {
  id: string;
  pageNumber: number;
  chapterCode: string;
  title: string;
  subtitle: string;
  mediaType: ReaderMediaType;
  readTime: string;
  lead: string;
  dropCap?: boolean;
  paragraphs: string[];
  highlightBox?: {
    label: string;
    text: string;
  };
  // Soportes multimedia para la página izquierda del spread
  primaryImage?: ReaderGalleryItem;
  gallery?: ReaderGalleryItem[];
  audio?: ReaderAudioClip;
  video?: ReaderVideoClip;
  animation?: ReaderAnimationSpec;
}

export interface ReaderIssue {
  id: string;
  issueNumber: string;
  magazineHeader: string;
  dateLabel: string;
  title: string;
  subtitle: string;
  coverImage: string;
  coverCaption: string;
  coverHighlights: string[];
  skipCover?: boolean; // Si es true, abre directamente en la vista de doble hoja (Índice/Resumen a la izquierda + Contenido a la derecha)
  ctaLink?: {
    label: string;
    to: string;
  };
  editorNote: {
    title: string;
    author: string;
    role: string;
    text: string;
    sealText: string;
  };
  pages: ReaderSpreadPage[];
}

export const BIOGRAFIA_APOCRIFA_ISSUE: ReaderIssue = {
  id: 'ejemplar-biografia-apocrifa',
  issueNumber: 'EJEMPLAR #01 · EDICIÓN ESPECIAL',
  magazineHeader: 'BOKE NOIR MAGAZINE · ARCHIVO DESCLASIFICADO',
  dateLabel: 'MÁLAGA / COSTA DEL SOL · REGISTRO ANTE NOTARIO DE CONVENIENCIA',
  title: 'BIOGRAFÍA APÓCRIFA',
  subtitle:
    'Fíjate si soy buen escritor que me he inventado mi propia biografía. En portada de Playboy, con bata de terciopelo sobre camisa hawaiana, bien escoltado y con Hugh Hefner mirando cabreado desde el fondo porque le han levantado la mansión.',
  coverImage: '/images/autor-fama/midnight-mansion-cover.jpg',
  coverCaption:
    'Portada oficial de la Biografía Apócrifa («Midnight in the Mansion · 1970s Bad Taste Awards»): pipa, vaso de whisky, camisa hawaiana bajo el batín y Hugh Hefner cruzado de brazos en segundo plano rumiando el desahucio.',
  coverHighlights: [
    'PORTADA EN LA MANSIÓN: Hugh Hefner desplazado en su propio salón',
    'EL INCIDENTE SPIELBERG: Forcejeo técnico por el Oscar en Hollywood',
    'ESTOCOLMO SIN FRAC: El Nobel recibido en camisa de flores',
    'AVARATAR CHRONICLES: 100 microepisodios y el derbi cuántico de Anda’sulía',
  ],
  editorNote: {
    title: 'NOTA DEL AUTOR ANTE EL TRIBUNAL DE LA SOLAPA',
    author: 'Uriel Montero Seijas',
    role: 'Escritor, guionista e impostor documentado',
    text: 'Hay gente que se inventa cosas porque su vida es insustancial. Yo lo hago porque nadie creería la verdad si escribiera mis memorias. Lejos de las biografías acartonadas que juran que el autor fue leñador en Alaska o contrabandista en Tánger, este ejemplar reúne las únicas mentiras verificadas mediante inteligencia artificial y mala sombra mediterránea.',
    sealText: 'AUTENTICIDAD CERTIFICADA · 0% POSTUREO EDITORIAL',
  },
  pages: [
    {
      id: 'manifiesto-impostor',
      pageNumber: 2,
      chapterCode: 'CAPÍTULO I · TEXTO & RETRATO',
      title: 'LA VERDAD ESTÁ SOBREVALORADA EN LAS SOLAPAS',
      subtitle: 'Por qué un escritor de novela negra tiene el deber moral de adulterar su propio expediente',
      mediaType: 'text',
      readTime: '2 min',
      dropCap: true,
      lead: 'Si te fías de un novelista cuando te cuenta su propia vida en tercera persona, mereces que te vendan un piso turístico sin licencia en primera línea de playa.',
      paragraphs: [
        'Abre cualquier libro contemporáneo y lee la solapa. Descubrirás con asombro que todos los escritores han ejercido diecisiete oficios exóticos antes de publicar su primera página: buzos de aguas profundas, crupieres en barcos fluviales, recolectores de trufa o asesores de ministros caídos en desgracia. Nadie confiesa jamás que se pasó diez años frente a un monitor peleándose con las subordinadas y el dolor de cervicales.',
        'Como autor de ficción criminal, decidí llevar esa tradición al único extremo honesto posible: la falsificación total a plena luz del día. Si vamos a inventar un pasado legendario para impresionar al lector antes del primer capítulo, hagámoslo a lo grande y con pruebas gráficas irrefutables.',
        'Las páginas de esta revista recogen mi biografía oficial apócrifa: un recorrido por galas de premios que nunca me invitaron, academias escandinavas al borde del síncope, aceras municipales recién hormigonadas y superproducciones interplanetarias en Anda’sulía.',
      ],
      highlightBox: {
        label: 'PRINCIPIO DE INCERTIDUMBRE NOIR',
        text: '«En la Costa del Sol, quien te asegura mirándote a los ojos que dice toda la verdad te está preparando el presupuesto de la estafa. Quien te avisa de que miente, al menos te respeta como cómplice.»',
      },
      primaryImage: {
        src: '/images/autor-fama/gintonic-yate.jpg',
        tag: 'RETRATO DE CAMPO · COSTA DEL SOL',
        caption:
          'El autor auditando personalmente la temperatura de la tónica y la opacidad de las sociedades pantalla frente a la bahía de Marbella.',
        exif: ' ARCHIVO #01-A · LENTE 50MM · LUZ MEDITERRÁNEA',
      },
    },
    {
      id: 'incidente-spielberg',
      pageNumber: 3,
      chapterCode: 'CAPÍTULO II · EVIDENCIA FOTOGRÁFICA IA',
      title: 'EL INCIDENTE SPIELBERG',
      subtitle: 'Tensión diplomática, camisa hawaiana y un Oscar a Mejor Director que nadie quiso soltar',
      mediaType: 'image',
      readTime: '3 min',
      dropCap: true,
      lead: 'Steven no quería soltar la estatuilla dorada, pero el plano secuencia de la Costa del Sol no admitía discusión técnica en el Dolby Theatre.',
      paragraphs: [
        'El cineasta de Cincinnati defendía su candidatura convencional con esmoquin de gala y cuatro décadas de prestigio institucional en Hollywood. Sin embargo, cuando la Academia comprendió la trascendencia del noir mediterráneo, el desenlace en el escenario fue tan inevitable como tenso.',
        'La instantánea oficial inmortalizó el instante exacto en que la diplomacia de Los Ángeles cedió el paso a la biomecánica ibérica: un forcejeo cuerpo a cuerpo a medio metro del micrófono donde Spielberg apretó las mandíbulas al comprobar que nadie le discute un encuadre ni una estatuilla a un autor malagueño con camisa de flores recién planchada.',
        'Según mi versión de los hechos —la única admitida en este portal—, el codiciado Oscar reposa hoy en una estantería de pladur escoltado por dos latas de refresco y una copia en VHS de Tiburón dedicada a regañadientes.',
      ],
      highlightBox: {
        label: 'ACTA DE LA ACADEMIA (EXTRACTO)',
        text: 'Incidente archivado sin cargos tras verificarse que el guion tenía más giros por minuto que tres películas de sobremesa juntas.',
      },
      gallery: [
        {
          src: '/images/autor-fama/oscar-spielberg.jpg',
          tag: 'DOLBY THEATRE · LOS ÁNGELES',
          caption:
            'Prueba pericial #01: Forcejeo limpio por la estatuilla ante el desconcierto de la primera fila de Hollywood.',
          exif: 'GENERACIÓN SINTÉTICA · ISO 1600 · F/2.8 · HOLLYWOOD ARCHIVE',
        },
        {
          src: '/images/autor-fama/cemento-paseo-fama.jpg',
          tag: 'PASEO DE LA FAMA · OBRA CIVIL',
          caption:
            'Prueba pericial #02: Inmortalizando las huellas en cemento fresco mientras la cuadrilla municipal celebra la interrupción con entusiasmo descriptivo.',
          exif: 'HORMIGÓN ARMADO · SOL DE JUSTICIA · MÁLAGA D.F.',
        },
      ],
    },
    {
      id: 'estocolmo-nobel',
      pageNumber: 4,
      chapterCode: 'CAPÍTULO III · GALERÍA COMPARADA',
      title: 'ESTOCOLMO EN CAMISA DE FLORES',
      subtitle: 'Cómo dinamitar tres siglos de protocolo escandinavo sin perder la compostura literaria',
      mediaType: 'image',
      readTime: '3 min',
      dropCap: true,
      lead: 'La Academia Sueca exigía frac negro y corbata de piqué blanco. Se negoció una solución intermedia: la medalla de Alfred Nobel en una mano y estampado tropical en el pecho.',
      paragraphs: [
        'Nunca ha sido fácil explicar en Escandinavia que el crimen más oscuro no necesita niebla báltica ni inspectores deprimidos a diez grados bajo cero. En el sur, los delitos más graves se firman a las dos de la tarde bajo un sol que derrite el asfalto y con una sonrisa encantadora.',
        'Durante la ceremonia en el Konserthuset de Estocolmo, el secretario permanente leyó el fallo destacando «la implacable disección moral de una costa donde todo tiene precio». Mientras tanto, los barones nórdicos de la segunda fila trataban de asimilar el impacto cromático de una camisa hawaiana bajo las arañas de cristal.',
        'En la posterior rueda de prensa, ante la pregunta sobre las influencias existencialistas de mi obra, respondí con rigor filológico que toda tragedia griega mejora considerablemente si el coro lleva gafas de sol.',
      ],
      highlightBox: {
        label: 'FALLO DEL JURADO DE ESTOCOLMO',
        text: '«Por demostrar que el suspense mediterráneo ciega más que la nieve sueca y cuesta bastante más caro en abogados.»',
      },
      gallery: [
        {
          src: '/images/autor-fama/nobel-camisa-flores.jpg',
          tag: 'RUEDA DE PRENSA · ESTOCOLMO',
          caption:
            'Comparecencia ante los medios internacionales tras la lectura del fallo: medalla de oro y camisa de flores reglamentaria.',
          exif: 'KONSERTHUSET · 10 DICIEMBRE · ARCHIVO NÓRDICO',
        },
        {
          src: '/images/autor-fama/nobel-academica.jpg',
          tag: 'AUDIENCIA REAL · GALA NOBEL',
          caption:
            'Entrega solemne de la distinción mientras la nobleza escandinava procesa el nuevo canon de etiqueta literaria.',
          exif: 'SALÓN DORADO · PROTOCOLO ROTO · F/1.8',
        },
      ],
    },
    {
      id: 'jetset-audio-confesion',
      pageNumber: 5,
      chapterCode: 'CAPÍTULO IV · AUDIO & CRÓNICA JET SET',
      title: 'MANSIONES, ASFALTO Y ALTA MAR',
      subtitle: 'El duro sacrificio del trabajo de campo en reservados, portadas internacionales y aguas jurisdiccionales',
      mediaType: 'audio',
      readTime: '4 min',
      dropCap: true,
      lead: 'Documentar el blanqueo de capitales y los excesos de la alta sociedad exige sacrificios de vestuario que ningún manual de escritura creativa te advierte.',
      paragraphs: [
        'Un escritor de novela negra no puede hablar de oído. Si un capítulo transcurre en una fiesta privada de las colinas de Marbella o en la cubierta de una motora a doce millas de Puerto Banús, el rigor documental obliga a infiltrarse de paisano con bata de terciopelo o gintonic reglamentario.',
        'Así nació el reportaje especial «Midnight in the Mansion», donde hube de adoptar la tapadera de magnate nocturno con pipa de espuma de mar para estudiar de cerca la psicología de quienes jamás pagan una ronda con dinero declarado.',
        'En la página izquierda puedes reproducir la cinta magnetofónica desclasificada grabada durante la travesía nocturna, acompañada de las evidencias visuales del archivo.',
      ],
      highlightBox: {
        label: 'NOTA DE GASTOS RECHAZADA',
        text: 'Hacienda sigue sin admitir la ginebra premium ni las batas de seda granate como material fungible de investigación literaria.',
      },
      audio: {
        title: 'CINTA #04: BITÁCORA EN AGUAS INTERNACIONALES',
        subtitle: 'Grabación magnetofónica de archivo · Puerto Banús (02:14 AM)',
        durationLabel: '00:48',
        durationSeconds: 48,
        transcript: [
          {
            time: '00:00',
            speaker: 'URIEL (VOZ EN OFF)',
            line: 'Probando, uno, dos... Si alguien encuentra esta grabadora flotando cerca de Cabopino, que sepa que todo era estrictamente por documentación literaria.',
          },
          {
            time: '00:12',
            speaker: 'URIEL (VOZ EN OFF)',
            line: 'Me dijeron que para retratar a los villanos de La Sota de Corazones tenía que pensar como ellos. Así que pedí otra tónica y miré hacia la costa.',
          },
          {
            time: '00:26',
            speaker: 'URIEL (VOZ EN OFF)',
            line: 'Desde el mar, las luces de las urbanizaciones parecen limpias. Hace falta acercarse con lupa para ver las hipotecas morales debajo del mármol.',
          },
          {
            time: '00:38',
            speaker: 'URIEL (VOZ EN OFF)',
            line: 'Fin de la nota de campo. Mañana a las ocho toca escribir tres mil palabras sin excusas.',
          },
        ],
      },
      gallery: [
        {
          src: '/images/autor-fama/midnight-mansion-cover.jpg',
          tag: 'PORTADA PLAYBOY · HUGH HEFNER DESPLAZADO',
          caption: '«Midnight in the Mansion»: En portada rodeado de conejitas, con pipa y batín sobre camisa hawaiana mientras Hugh Hefner mira cabreado desde el fondo.',
        },
        {
          src: '/images/autor-fama/cemento-paseo-fama.jpg',
          tag: 'PASEO DE LA FAMA · MÁLAGA',
          caption: 'Huellas en cemento fresco ante la mirada atónita de la cuadrilla municipal de obras.',
        },
        {
          src: '/images/autor-fama/gintonic-yate.jpg',
          tag: 'AGUAS INTERNACIONALES · PUERTO BANÚS',
          caption: 'Verificación de coordenadas marítimas al atardecer con tónica fría.',
        },
      ],
    },
    {
      id: 'avaratar-chronicles-video',
      pageNumber: 6,
      chapterCode: 'CAPÍTULO V · PROYECTOR CINE & MICRODRAMA',
      title: "THE ANDASU'LIAN CHRONICLES",
      subtitle: 'El Planeta de los Simios, Oliver y Benji y el Gran Derbi intergaláctico en 100 microepisodios',
      mediaType: 'video',
      readTime: '4 min',
      dropCap: true,
      lead: 'Dos humanos desubicados en cuerpos alienígenas que dinamitan el régimen de segregación de Anda’sulía a golpe de fuga carcelaria, beso terrestre y fútbol acrobático.',
      paragraphs: [
        'PRÓLOGO EN LA TIERRA (LAS PRUEBAS INVERTIDAS): Como el operador humano debe pasar semanas inmóvil en una cabina sensorial mientras su avatar actúa a años luz, la agencia espacial descartó a los marines de élite por hiperactivos y buscó al individuo más apático y capaz de hacer ghosting de la Tierra. Fui seleccionado con matrícula de honor tras permanecer 72 horas en el sofá sin pestañear.',
        'FUGA Y CHOQUE CULTURAL: En Avaratar, Anda’sulía vive dividida en colores: Boke’rone morados, Mi’Harmas verdes, Pi’chas amarillos y Malafo’llás rojos. Cazado con redes al cruzar la frontera («¡Quítame tus verdes zarpas de encima, mi’harma asqueroso!»), soy liberado por la periodista infiltrada E’va. En la huida, un beso terrestre en los labios escandaliza a los nativos Na’bo —cuya fisiología sin pantalones concentra todo el afecto en la cola—, hasta que la juventud local empieza a imitar la «cochinada terrestre» en los callejones.',
        'LA GRAN FINAL A LO OLIVER Y BENJI: El campeonato enfrenta a Boke’ron Sity contra Mi’Harma Sity con campos interminables y chilenas de quince metros de altura. En el minuto noventa, Uri’el y E’va entrelazan sus colas en el círculo central, derogan el apartheid cromático y rompen con la Tierra para quedarse en Avaratar.',
      ],
      highlightBox: {
        label: 'ARQUITECTURA DEL PROYECTO',
        text: '5 macroactos cinematográficos estructurados en 100 microepisodios verticales de 75 segundos (con 3 microactos por episodio).',
      },
      video: {
        title: 'PROYECTOR WĒTĀ FX · REEL DE ESCENAS DE AVARATAR',
        subtitle: 'Secuencia cinematográfica de arte conceptual y rodaje en Anda’sulía (6 láminas)',
        durationLabel: '00:36 · LOOP 24 FPS',
        frames: [
          {
            src: '/images/autor-fama/avaratar-planeta-bokeron.jpg',
            tag: 'ESCENA 01 · CARTEL OFICIAL DE TAQUILLA',
            timecode: '00:00:04:12',
            subtitle: '«En un planeta dividido por colores, dos impostores humanos cometieron el único delito impensable: enamorarse sin permiso de la metrópoli.»',
          },
          {
            src: '/images/autor-fama/eva-periodista-infiltrada.jpg',
            tag: 'ESCENA 02 · E’VA EN MI’HARMA SITY',
            timecode: '00:00:10:08',
            subtitle: '«E’va calibrando sus tres registros de infiltración: Escéptica, Exclusiva Interplanetaria e Infectada por el acento local.»',
          },
          {
            src: '/images/autor-fama/avaratar-infiltrado-picha.jpg',
            tag: 'ESCENA 03 · URI’EL INFILTRADO',
            timecode: '00:00:16:19',
            subtitle: '«72 horas seguidas en el sofá terrestre me prepararon para todo, menos para correr delante de una patrulla verde sin pantalones.»',
          },
          {
            src: '/images/autor-fama/derbi-bokeron-betis.jpg',
            tag: 'ESCENA 04 · EL GRAN DERBI CUÁNTICO',
            timecode: '00:00:22:03',
            subtitle: '«La Rosaleda flotante: Los Boke’rone blanquiazules contra Los Musho Beti’eh a balón cuántico y saltos de quince metros.»',
          },
          {
            src: '/images/autor-fama/avaratar-malaga-cf.jpg',
            tag: 'ESCENA 05 · FISIOLOGÍA NA’BO',
            timecode: '00:00:28:15',
            subtitle: '«Elástica blanquiazul reglamentaria y anatomía autóctona de Los Na’bo: cero pantalones y cola polivalente.»',
          },
          {
            src: '/images/autor-fama/avaratar-uriel-sheet.jpg',
            tag: 'ESCENA 06 · WĒTĀ FX MODEL SHEET',
            timecode: '00:00:34:00',
            subtitle: '«Ficha técnica de captura de movimiento en los bosques bioluminiscentes de Anda’sulía.»',
          },
        ],
      },
    },
    {
      id: 'anatomia-mentira-animacion',
      pageNumber: 7,
      chapterCode: 'CAPÍTULO VI · ANIMACIÓN & DIAGNÓSTICO',
      title: 'ANATOMÍA DE UN AUTOR SIN FILTRO',
      subtitle: 'Radiografía interactiva entre el mito sintético y el oficio real de picar piedra y código',
      mediaType: 'animation',
      readTime: '2 min',
      dropCap: true,
      lead: 'Detrás del humor canalla y los montajes imposibles queda lo único que no se puede falsificar: miles de horas frente al cursor construyendo historias y sistemas propios.',
      paragraphs: [
        'Reírse de la pompa literaria es la mejor vacuna contra el síndrome del escritor solemne. Ni he forcejeado con Spielberg ni la Academia Sueca me ha dejado entrar todavía en camisa de flores, pero la ambición de levantar un universo narrativo propio va completamente en serio.',
        'Cada novela de Boke Noir, cada ensayo visual de Mil Vueltas y cada línea de código del motor ShowReader nacen de la misma convicción: el lector actual merece experiencias vivas, afiladas y libres de relleno corporativo.',
        'Ahora que ya conoces mis mentiras favoritas, estás invitado a explorar las obras reales. Te aseguro que en mis novelas la gente miente todavía mejor que en esta revista.',
      ],
      highlightBox: {
        label: 'VEREDICTO FINAL DEL EJEMPLAR #01',
        text: 'Biografía 100% inventada. Oficio, novelas y código 100% reales. Cierra el ejemplar o pasa a las siguientes secciones para entrar en materia.',
      },
      animation: {
        kicker: 'ESCÁNER TELEMÉTRICO · AUDITORÍA DE AUTOR',
        title: 'COMPOSICIÓN QUÍMICA DEL EXPEDIENTE',
        bars: [
          {
            label: 'Rigor narrativo y arquitectura de tramas',
            value: 98,
            note: 'OBSESIVO',
            tone: 'cyan',
          },
          {
            label: 'Ironía mediterránea y mala sombra',
            value: 94,
            note: 'DENOMINACIÓN DE ORIGEN',
            tone: 'gold',
          },
          {
            label: 'Independencia técnica (Código + Obra propia)',
            value: 90,
            note: 'SIN INTERMEDIARIOS',
            tone: 'cyan',
          },
          {
            label: 'Respeto por el postureo literario de salón',
            value: 4,
            note: 'MARGEN DE ERROR',
            tone: 'muted',
          },
        ],
        comparison: {
          leftTitle: 'SOLAPA EDITORIAL CLÁSICA',
          leftItems: [
            'Foto en blanco y negro mirando al infinito con jersey de cuello vuelto',
            'Citas laudatorias de suplementos que nadie ha leído enteros',
            'Solemnidad impostada y miedo reverencial al qué dirán',
          ],
          rightTitle: 'UNIVERSO URIEL MONTERO',
          rightItems: [
            'Novela negra a sol y sombra donde nadie sale completamente limpio',
            'Experimentación real con IA, diseño interactivo y software propio',
            'Humor seco como escudo antes de que la trama se vuelva irreversible',
          ],
        },
        stampText: 'EXPEDIENTE VERIFICADO · BOKE NOIR LABS',
      },
    },
  ],
};

/* ============================================================================
   LAS 4 CÁPSULAS MULTIMEDIA DE LA PANTALLA "EL AUTOR"
   1. BOKE NOIR (Noir mediterráneo irreverente + Universo narrativo conectado)
   2. SHOWREADER (Plataforma alternativa: leer, ver y escuchar)
   3. MIL VUELTAS (Ni blog ni canal divulgativo clónico: expresión propia)
   4. DELIRIOS CON MÉTODO (Mis «locas ideas» sobre literatura, cine o política)
   ============================================================================ */

export const CAPSULE_ISSUES_AUTOR: Record<string, ReaderIssue> = {
  'capsule-boke-noir': {
    id: 'capsule-boke-noir',
    issueNumber: 'CÁPSULA #01 · UNIVERSO LITERARIO',
    magazineHeader: 'BOKE NOIR · CANON & ESTILO',
    dateLabel: 'COSTA DEL SOL · CRIMEN A SOL Y SOMBRA',
    title: 'BOKE NOIR',
    subtitle:
      'Noir mediterráneo irreverente y un universo narrativo compartido donde los personajes cruzan de una novela a otra.',
    coverImage: '/images/pequena-fenicia.webp',
    coverCaption: 'Territorio Boke Noir: crimen a treinta grados a la sombra.',
    coverHighlights: [],
    skipCover: true,
    ctaLink: {
      label: 'Explorar Universo Boke Noir →',
      to: '/mapa',
    },
    editorNote: {
      title: 'CRIMEN CON GAFAS DE SOL',
      author: 'Uriel Montero Seijas',
      role: 'Creador de Boke Noir',
      text: 'Dos pilares sostienen Boke Noir: un tono irreverente que se ríe de la solemnidad nórdica y un único universo narrativo donde las tramas se entrelazan.',
      sealText: 'CANON UNIFICADO · COSTA DEL SOL',
    },
    pages: [
      {
        id: 'boke-noir-estilo',
        pageNumber: 1,
        chapterCode: 'EJE 01 · ESTILO Y TONO',
        title: 'NOIR MEDITERRÁNEO IRREVERENTE',
        subtitle: 'Menos niebla escandinava depresiva y más sol cegador, sarcasmo y corrupción en camisa de lino',
        mediaType: 'animation',
        readTime: '2 min',
        dropCap: true,
        lead: 'En la Costa del Sol los peores delitos no se cometen en callejones oscuros a diez bajo cero; se firman a las dos de la tarde en una terraza con vistas al puerto.',
        paragraphs: [
          'El género negro clásico nos acostumbró a detectives alcohólicos mirando la lluvia tras una persiana veneciana y a inspectores nórdicos traumatizados por el frío. Boke Noir parte de la premisa opuesta: la luz cegadora del Mediterráneo es mucho más cruel porque no deja rincón donde esconder la basura debajo de la alfombra.',
          'Aquí el tono es irreverente, ágil y con mala sombra. El humor canalla no rebaja la tensión criminal; funciona como el único escudo posible cuando estás rodeado de testaferros, promotores sin escrúpulos y sonrisas que cuestan millones.',
        ],
        highlightBox: {
          label: 'SEÑA DE IDENTIDAD',
          text: 'Ritmo cinematográfico, diálogos afilados con ironía sureña y tramas donde absolutamente nadie sale con las manos limpias.',
        },
        animation: {
          kicker: 'CALIBRACIÓN DE TONO · ADN LITERARIO',
          title: 'RADIACIÓN SOLAR VS. SOLEMNIDAD',
          bars: [
            {
              label: 'Irreverencia, humor negro y réplicas con filo',
              value: 95,
              note: 'SELLO PROPIO',
              tone: 'gold',
            },
            {
              label: 'Corrupción de sol y sombra (yates, urbanismo y despachos)',
              value: 92,
              note: 'ESCENARIO REAL',
              tone: 'cyan',
            },
            {
              label: 'Ritmo de thriller sin paja descriptiva',
              value: 96,
              note: 'PULSO DIRECTO',
              tone: 'cyan',
            },
            {
              label: 'Inspectores melancólicos tomando sopa en Estocolmo',
              value: 0,
              note: 'DESCARTADO',
              tone: 'muted',
            },
          ],
          comparison: {
            leftTitle: 'TÓPICO NOIR CONVENCIONAL',
            leftItems: [
              'Lluvia perpetua, gabardinas mojadas y solemnidad de funeral',
              'Monólogos existenciales de cuatro páginas antes de sacar una pista',
              'Héroes inmaculados frente a villanos de caricatura',
            ],
            rightTitle: 'NOIR MEDITERRÁNEO (BOKE NOIR)',
            rightItems: [
              'Treinta grados a la sombra, lujo ostentoso y trastienda turbia',
              'Sarcasmo como arma defensiva cuando la situación se vuelve letal',
              'Grises morales: todos tienen algo que ocultar a Hacienda o al juez',
            ],
          },
          stampText: 'DENOMINACIÓN DE ORIGEN: BOKE NOIR',
        },
      },
      {
        id: 'boke-noir-universo',
        pageNumber: 2,
        chapterCode: 'EJE 02 · ARQUITECTURA DEL CANON',
        title: 'UN UNIVERSO, MÚLTIPLES PROTAGONISTAS',
        subtitle: 'Novelas independientes que comparten territorio, memoria y personajes que saltan de una trama a otra',
        mediaType: 'image',
        readTime: '3 min',
        dropCap: true,
        lead: 'Cada libro se puede leer por libre, pero juntos forman una telaraña donde el secundario de hoy es el culpable o la víctima de mañana.',
        paragraphs: [
          'En lugar de repetir la misma fórmula con un único detective durante veinte entregas idénticas, Boke Noir funciona como un ecosistema coral. Cada novela cambia el foco y elige a un protagonista diferente —un investigador contra las cuerdas, un recién llegado que pisa el charco equivocado, alguien que intenta tapar un error antiguo—.',
          'La clave está en las costuras del universo: los comisarios, los abogados de moral elástica, los clubes nocturnos, las empresas pantalla y los supervivientes de una novela reaparecen en las siguientes desde otro ángulo. Quien lee todo el canon descubre cómo las piezas encajan en un mapa criminal único.',
        ],
        highlightBox: {
          label: 'REGLA DEL CANON COMPARTIDO',
          text: 'Las consecuencias de una novela no se borran al cerrar el libro: dejan cicatrices en la ciudad que condicionan la siguiente historia.',
        },
        gallery: [
          {
            src: '/images/pequena-fenicia.webp',
            tag: 'LA PEQUEÑA FENICIA · ORIGEN DEL CANON',
            caption:
              'Cimientos corruptos e intriga costera: la novela que abre las primeras grietas y presenta a las familias de poder del litoral.',
            exif: 'CANON BOKE NOIR · CONEXIÓN DE TRAMAS #01',
          },
          {
            src: '/images/sota-corazones.webp',
            tag: 'LA SOTA DE CORAZONES · COSTA DEL SOL',
            caption:
              'Cartas marcadas y extorsiones en las colinas de Marbella: personajes del trasfondo toman aquí el centro del tablero.',
            exif: 'CANON BOKE NOIR · CONEXIÓN DE TRAMAS #02',
          },
          {
            src: '/images/reglas-noche-optimized.webp',
            tag: 'LAS REGLAS DE LA NOCHE · SUPERVIVENCIA',
            caption:
              'Cuando ponen precio a tu cabeza en un territorio donde viejos aliados de entregas anteriores guardan sus propios secretos.',
            exif: 'CANON BOKE NOIR · CONEXIÓN DE TRAMAS #03',
          },
          {
            src: '/images/char-protagonist.jpg',
            tag: 'RED DE PERSONAJES · HILOS CRUZADOS',
            caption:
              'Protagonistas distintos en cada entrega, unidos por secundarios recurrentes, confidentes y deudas pendientes.',
            exif: 'ARCHIVO DE PERSONAJES · ECOSISTEMA VIVO',
          },
        ],
      },
      {
        id: 'boke-noir-secuencia',
        pageNumber: 3,
        chapterCode: 'EJE 03 · RECORRIDO VISUAL',
        title: 'LA TRAMA EN MOVIMIENTO',
        subtitle: 'De las novelas de misterio cerrado al gran mapa criminal de la costa',
        mediaType: 'video',
        readTime: '2 min',
        dropCap: true,
        lead: 'Un vistazo en secuencia a las atmósferas, cubiertas y rostros que habitan el catálogo narrativo.',
        paragraphs: [
          'El universo literario se apoya además en obras de atmósfera cerrada y tensión psicológica como Siete noches en el castillo o La bestia, que dialogan en pulso y oficio con la línea central de Boke Noir.',
          'Puedes recorrer la secuencia de fotogramas arriba o ampliar toda la galería para inspeccionar cada pieza del catálogo antes de saltar al mapa interactivo.',
        ],
        highlightBox: {
          label: 'ACCESO DIRECTO',
          text: 'Usa el botón de la columna izquierda para entrar en la sección completa de Boke Noir y explorar el mapa y las obras.',
        },
        video: {
          title: 'REEL DEL UNIVERSO BOKE NOIR',
          subtitle: 'Secuencia de cubiertas, ambientes y personajes interconectados',
          durationLabel: '00:24 · SECUENCIA',
          frames: [
            {
              src: '/images/boke-noir-hero.webp',
              tag: 'ESCENARIO 01 · LA COSTA DE NOCHE',
              timecode: '00:00:04:00',
              subtitle: '«Donde el brillo de los puertos deportivos oculta la contabilidad real de la noche.»',
            },
            {
              src: '/images/sota-corazones.webp',
              tag: 'ESCENARIO 02 · LA SOTA DE CORAZONES',
              timecode: '00:00:10:00',
              subtitle: '«Nadie se sienta a la mesa en Marbella sin saber qué carta lleva escondida el de enfrente.»',
            },
            {
              src: '/images/pequena-fenicia.webp',
              tag: 'ESCENARIO 03 · LA PEQUEÑA FENICIA',
              timecode: '00:00:16:00',
              subtitle: '«El pasado arqueológico y el dinero nuevo chocan en la misma orilla.»',
            },
            {
              src: '/images/char-femme.jpg',
              tag: 'ESCENARIO 04 · PERSONAJES ENLACE',
              timecode: '00:00:22:00',
              subtitle: '«Rostros que aparecen en un capítulo secundario y regresan para cobrar su deuda dos libros después.»',
            },
          ],
        },
      },
    ],
  },

  'capsule-showreader': {
    id: 'capsule-showreader',
    issueNumber: 'CÁPSULA #02 · PLATAFORMA PROPIA',
    magazineHeader: 'SHOWREADER · VISOR MULTISENSORIAL',
    dateLabel: 'INGENIERÍA NARRATIVA · LEER, VER Y ESCUCHAR',
    title: 'SHOWREADER',
    subtitle:
      'Una plataforma alternativa donde no solo puedes leer: también ver y escuchar cómo la historia reacciona ante ti.',
    coverImage: '/images/la-bestia.webp',
    coverCaption: 'ShowReader: la fusión entre lectura literaria, escena visual y atmósfera sonora.',
    coverHighlights: [],
    skipCover: true,
    editorNote: {
      title: 'MÁS ALLÁ DEL PAPEL Y DEL VÍDEO PASIVO',
      author: 'Uriel Montero Seijas',
      role: 'Arquitecto de ShowReader',
      text: 'El ebook tradicional es papel fotocopiado en un cristal. ShowReader nace para que leer siga siendo leer, pero acompañado de imagen viva y sonido adaptativo.',
      sealText: 'MOTOR PROPIETARIO EN DESARROLLO',
    },
    pages: [
      {
        id: 'showreader-trilogia-sensorial',
        pageNumber: 1,
        chapterCode: 'CAPA 01 · EL CONCEPTO',
        title: 'LEER, VER Y ESCUCHAR A LA VEZ',
        subtitle: 'Por qué conformarse con texto plano cuando la pantalla puede sostener una atmósfera completa',
        mediaType: 'animation',
        readTime: '2 min',
        dropCap: true,
        lead: 'ShowReader no te quita el placer de imaginar al leer: envuelve cada escena con luz, arte visual en movimiento y sonido que entra en el instante exacto.',
        paragraphs: [
          'Cuando lees un libro convencional en pantalla, el dispositivo está muerto: da igual que el protagonista esté cruzando un pasillo a oscuras o en mitad de una tormenta, la página permanece igual de plana. Cuando ves una serie, en cambio, pierdes la voz interior y la profundidad de la prosa.',
          'ShowReader es mi apuesta por una plataforma alternativa que une los tres verbos sin que ninguno devore al otro: lees el texto con tipografía cuidada al milímetro, ves cómo la atmósfera visual y las ilustraciones acompañan la escena, y escuchas la banda sonora o los efectos ambientales sincronizados con tu avance.',
        ],
        highlightBox: {
          label: 'REGLA DE ORO DEL VISOR',
          text: 'La tecnología nunca interrumpe la lectura con botones absurdos: acompaña el ritmo de tus ojos de forma natural.',
        },
        animation: {
          kicker: 'ARQUITECTURA MULTISENSORIAL · 3 DIMENSIONES',
          title: 'SINCRONÍA DEL MOTOR SHOWREADER',
          bars: [
            {
              label: '1. LEER: Prosa literaria con ritmo y cadencia tipográfica',
              value: 100,
              note: 'NÚCLEO NARRATIVO',
              tone: 'gold',
            },
            {
              label: '2. VER: Escenografía en paralaje, luz ambiental y secuencias',
              value: 92,
              note: 'INMERSIÓN VISUAL',
              tone: 'cyan',
            },
            {
              label: '3. ESCUCHAR: Audio adaptativo y pulsos sonoros por escena',
              value: 90,
              note: 'ATMÓSFERA VIVA',
              tone: 'cyan',
            },
          ],
          comparison: {
            leftTitle: 'LECTURA DIGITAL TRADICIONAL (PDF / EPUB)',
            leftItems: [
              'Texto estático y mudo idéntico a una fotocopia de hace treinta años',
              'Cero respuesta visual cuando la trama alcanza el clímax',
              'Desconexión total entre imagen, música y palabra escrita',
            ],
            rightTitle: 'EXPERIENCIA SHOWREADER',
            rightItems: [
              'Lees a tu propio ritmo mientras el escenario visual respira contigo',
              'Capas gráficas e ilustraciones integradas en el flujo dramático',
              'Banda sonora y paisajes acústicos que se modulan según el capítulo',
            ],
          },
          stampText: 'SHOWREADER ENGINE · LEER + VER + ESCUCHAR',
        },
      },
      {
        id: 'showreader-audio-demo',
        pageNumber: 2,
        chapterCode: 'CAPA 02 · PULSO SONORO Y VISUAL',
        title: 'CUANDO LA PÁGINA SUENA Y SE ILUMINA',
        subtitle: 'Demostración de cómo el audio y la imagen refuerzan la tensión narrativa',
        mediaType: 'audio',
        readTime: '3 min',
        dropCap: true,
        lead: 'Pulsa el reproductor superior para comprobar cómo una frecuencia ambiental transforma la percepción de las líneas que estás leyendo.',
        paragraphs: [
          'En ShowReader cada capítulo cuenta con una partitura de eventos: al entrar en una escena de suspense, la iluminación del visor se atenúa sutilmente y entra una capa sonora envolvente. Si te detienes a releer un párrafo, la atmósfera te espera sin atropellarte.',
          'Además, el lector tiene siempre el mando: puedes disfrutar de la experiencia completa con imagen y sonido, o modular cada capa según el momento del día.',
        ],
        highlightBox: {
          label: 'PROYECTOS NATIVOS EN MARCHA',
          text: 'Obras como «La Escalera de Uriel» y «Heavenscapers» se están escribiendo y componiendo directamente para estrenarse en ShowReader.',
        },
        audio: {
          title: 'DEMO DE PULSO: LA ESCALERA DE URIEL',
          subtitle: 'Sincronía de texto, frecuencia grave y transición lumínica',
          durationLabel: '00:40',
          durationSeconds: 40,
          transcript: [
            {
              time: 'CAPA 01',
              speaker: 'TEXTO',
              line: 'El primer peldaño no cruje bajo el zapato; cede un milímetro como si midiera el peso de tu culpa antes de dejarte subir.',
            },
            {
              time: 'CAPA 02',
              speaker: 'IMAGEN',
              line: 'La niebla del fondo se desplaza en paralaje lento mientras la luz fría recorta la silueta de la barandilla.',
            },
            {
              time: 'CAPA 03',
              speaker: 'AUDIO',
              line: 'Entra el pulso subgrave a 65 Hz acompañado del eco metálico de una puerta que se cierra tres pisos más abajo.',
            },
          ],
        },
        gallery: [
          {
            src: '/images/siete-noches.webp',
            tag: 'ATMÓSFERA CERRADA · TENSIÓN GÓTICA',
            caption: 'Capas de iluminación nocturna y sonido ambiental para relatos de claustrofobia y misterio.',
          },
          {
            src: '/images/la-bestia.webp',
            tag: 'THRILLER PSICOLÓGICO · PULSO ACELERADO',
            caption: 'Transiciones visuales cortantes sincronizadas con momentos de revelación.',
          },
          {
            src: '/images/boke-noir-hero.webp',
            tag: 'UNIVERSOS FUTUROS · HEAVENSCAPERS',
            caption: 'Escenarios verticales y documentos interactivos integrados en la lectura.',
          },
        ],
      },
    ],
  },

  'capsule-mil-vueltas': {
    id: 'capsule-mil-vueltas',
    issueNumber: 'CÁPSULA #03 · FORMATO INDEPENDIENTE',
    magazineHeader: 'MIL VUELTAS A LA CABEZA · EXPRESIÓN PROPIA',
    dateLabel: 'CERO BLOGS · CERO LOROS DE REPETICIÓN',
    title: 'MIL VUELTAS',
    subtitle:
      'No es un blog (odio ese concepto) ni un canal divulgativo donde todos repiten lo mismo. Es una forma diferente de expresarme.',
    coverImage: '/images/sota-corazones.webp',
    coverCaption: 'Mil Vueltas: darle vueltas a las cosas hasta desarmar el juguete.',
    coverHighlights: [],
    skipCover: true,
    ctaLink: {
      label: 'Entrar a Mil Vueltas →',
      to: '/timeline',
    },
    editorNote: {
      title: 'POR QUÉ NO TENGO UN BLOG',
      author: 'Uriel Montero Seijas',
      role: 'Autor',
      text: 'Si vienes buscando el típico artículo de blog relleno de palabras clave o el vídeo clónico explicando la última moda tecnológica con cara de susto, estás en el sitio equivocado.',
      sealText: 'FORMATO VISUAL DE AUTOR',
    },
    pages: [
      {
        id: 'mil-vueltas-antimanifiesto',
        pageNumber: 1,
        chapterCode: 'DECLARACIÓN DE PRINCIPIOS',
        title: 'NI BLOG NI CANAL DIVULGATIVO CLÓNICO',
        subtitle: 'Por qué necesitaba inventar un formato propio para contar cómo veo el oficio, la técnica y el mundo',
        mediaType: 'animation',
        readTime: '2 min',
        dropCap: true,
        lead: 'Odio el concepto de «blog» casi tanto como los canales divulgativos donde cien personas publican el mismo resumen el mismo martes con la misma sonrisa.',
        paragraphs: [
          'Los blogs nacieron como cuadernos personales y acabaron convertidos en granjas de texto infinito diseñadas para complacer a un algoritmo de búsqueda. Por su parte, la llamada «divulgación» actual suele consistir en repetir como loros la nota de prensa de turno sin haberse manchado las manos jamás.',
          'Mil Vueltas a la Cabeza es mi respuesta a ese hastío. No es un diario ni pretende darle clases magistrales a nadie: es un espacio visual, interactivo y directo donde cojo una idea que me ronda la cabeza, la desmonto pieza por pieza con esquemas animados y digo exactamente lo que pienso tras haberlo probado por mi cuenta.',
        ],
        highlightBox: {
          label: 'LA DIFERENCIA REAL',
          text: 'Aquí cada pieza se diseña como una experiencia visual paso a paso (diapositivas vivas + dossier a fondo), no como un rollo de texto interminable.',
        },
        animation: {
          kicker: 'FILTRO DE RUIDO · IDENTIDAD DE FORMATO',
          title: 'QUÉ ES Y QUÉ NO ES MIL VUELTAS',
          bars: [
            {
              label: 'Expresión personal con formatos visuales propios',
              value: 100,
              note: 'ADN MIL VUELTAS',
              tone: 'gold',
            },
            {
              label: 'Experiencia real trasteando antes de hablar',
              value: 96,
              note: 'EMPÍRICO',
              tone: 'cyan',
            },
            {
              label: 'Artículos de blog de relleno para posicionar en Google',
              value: 0,
              note: 'ERRADICADO',
              tone: 'muted',
            },
            {
              label: 'Divulgación clónica repitiendo lo que dicen todos',
              value: 0,
              note: 'TOLERANCIA CERO',
              tone: 'muted',
            },
          ],
          comparison: {
            leftTitle: 'LO QUE ABUNDA EN INTERNET',
            leftItems: [
              'Blogs eternos que dan veinte rodeos antes de ir al grano',
              'Canales divulgativos que copian el mismo tema de moda cada semana',
              'Tono neutro, prefabricado y con miedo a incomodar',
            ],
            rightTitle: 'LO QUE PASA EN MIL VUELTAS',
            rightItems: [
              'Piezas visuales e interactivas que vas recorriendo escena a escena',
              'Reflexiones nacidas de crear novelas y programar sistemas reales',
              'Voz propia, directa, con ironía y sin pedir permiso al gremio',
            ],
          },
          stampText: 'MIL VUELTAS · FORMATO NO HOMOLOGADO',
        },
      },
      {
        id: 'mil-vueltas-muestras',
        pageNumber: 2,
        chapterCode: 'EN LA PRÁCTICA · EXPEDIENTES',
        title: 'CÓMO FUNCIONA UNA VUELTA DE TUERCA',
        subtitle: 'De las dos pirámides del talento a dirigir máquinas sin perder el norte',
        mediaType: 'video',
        readTime: '2 min',
        dropCap: true,
        lead: 'Cada entrega combina una secuencia visual interactiva para captar la tesis al vuelo y un expediente de lectura profunda para quien quiere toda la artillería.',
        paragraphs: [
          'En lugar de soltar un sermón teórico, cada entrega de Mil Vueltas arranca con una chispa visual: pirámides que se invierten cuando producir texto o código deja de costar esfuerzo mecánico, o radiografías de qué pasa cuando delegas tu criterio en una máquina.',
          'Puedes saltar directamente a la sección Mil Vueltas desde el botón inferior izquierdo para recorrer los expedientes interactivos en vivo.',
        ],
        highlightBox: {
          label: 'EXPEDIENTES DESTACADOS',
          text: '#01 Las Dos Pirámides (Talento, fama y dominio de IA) · #02 Vibe Coding con Cabeza.',
        },
        video: {
          title: 'MUESTRARIO VISUAL · MIL VUELTAS',
          subtitle: 'Secuencia de temas y atmósferas que alimentan la sección',
          durationLabel: '00:18 · SECUENCIA',
          frames: [
            {
              src: '/images/autor-fama/nobel-camisa-flores.jpg',
              tag: 'VUELTA #01 · CRITERIO PROPIO',
              timecode: '00:00:05:00',
              subtitle: '«Cuando todo el mundo viste el mismo uniforme de opinión, llevar camisa de flores es un acto de higiene mental.»',
            },
            {
              src: '/images/autor-fama/oscar-spielberg.jpg',
              tag: 'VUELTA #02 · OFICIO FRENTE A HUMO',
              timecode: '00:00:11:00',
              subtitle: '«Las herramientas cambian cada seis meses; saber construir una estructura que no se caiga sigue siendo cosa de pocos.»',
            },
            {
              src: '/images/autor-fama/gintonic-yate.jpg',
              tag: 'VUELTA #03 · MIRADA CON DISTANCIA',
              timecode: '00:00:17:00',
              subtitle: '«Pensar despacio mientras el resto corre detrás de la última urgencia artificial.»',
            },
          ],
        },
      },
    ],
  },

  'capsule-delirios-metodo': {
    id: 'capsule-delirios-metodo',
    issueNumber: 'CÁPSULA #04 · LOCAS IDEAS',
    magazineHeader: 'DELIRIOS CON MÉTODO · TRIBUNA LIBRE',
    dateLabel: 'LITERATURA · CINE · Y ALGÚN CHARCO POLÍTICO',
    title: 'DELIRIOS CON MÉTODO',
    subtitle:
      'Mis «locas ideas» sobre la literatura, el cine o la política (cuando decido meterme en el barro sin salvavidas).',
    coverImage: '/images/autor-fama/midnight-mansion-cover.jpg',
    coverCaption: 'Delirios con Método: teorías improbables defendidas con rigor absoluto.',
    coverHighlights: [],
    skipCover: true,
    ctaLink: {
      label: 'Ir al Archivo de Textos →',
      to: '/ensayos',
    },
    editorNote: {
      title: 'POR QUÉ LLAMARLO «DELIRIOS CON MÉTODO»',
      author: 'Uriel Montero Seijas',
      role: 'Autor',
      text: 'Llamarlo «Ensayos» sonaba a busto de mármol aburrido. Lo que hay aquí son mis locas ideas sobre libros, películas y el circo político cuando no me queda más remedio que entrar al trapo.',
      sealText: 'OPINIÓN LIBRE · SIN PARACAÍDAS',
    },
    pages: [
      {
        id: 'delirios-literatura-cine',
        pageNumber: 1,
        chapterCode: 'FRENTE 01 · FICCIÓN Y PANTALLA',
        title: 'LOCAS IDEAS SOBRE LITERATURA Y CINE',
        subtitle: 'Teorías heréticas sobre por qué funcionan las historias, qué mata a una película y los tabúes del oficio',
        mediaType: 'image',
        readTime: '3 min',
        dropCap: true,
        lead: 'Me gusta destripar novelas y películas buscando los cables pelados que la crítica oficial prefiere ignorar por educación.',
        paragraphs: [
          'En literatura y en cine hay demasiadas vacas sagradas a las que nadie se atreve a toser. Aquí caben mis «locas ideas» sobre el oficio de contar historias: desde por qué un guion de serie B bien armado le da mil vueltas a un drama solemne de tres horas, hasta cómo la cobardía moral está convirtiendo muchas ficciones actuales en prospectos farmacéuticos.',
          'No son reseñas académicas ni críticas de suplemento cultural; son autopsias hechas por alguien que escribe ficción todos los días y que disfruta llevando las hipótesis narrativas hasta sus últimas consecuencias, aunque parezcan un delirio a primera vista.',
        ],
        highlightBox: {
          label: 'ESPÍRITU DE LA SECCIÓN',
          text: 'Toda idea aparentemente descabellada sobre un libro o una película esconde una verdad incómoda sobre cómo funciona la mente del espectador.',
        },
        gallery: [
          {
            src: '/images/autor-fama/oscar-spielberg.jpg',
            tag: 'CINE SIN REVERENCIAS · HOLLYWOOD',
            caption:
              'Discutiendo el encuadre cara a cara con los tótems del cine: menos veneración pasiva y más análisis de qué hace vibrar una escena.',
            exif: 'ARCHIVO CINE · DISPUTA TÉCNICA',
          },
          {
            src: '/images/autor-fama/nobel-academica.jpg',
            tag: 'LITERATURA SIN CORBATA · EL CANON',
            caption:
              'Por qué la literatura que sobrevive al tiempo suele ser la que en su época parecía demasiado irreverente para los salones oficiales.',
            exif: 'ARCHIVO LITERATURA · HEREJÍAS',
          },
          {
            src: '/images/autor-fama/derbi-bokeron-betis.jpg',
            tag: 'IMAGINACIÓN DESATADA · CULTURA POP',
            caption:
              'Cruzar alta tragedia con cultura popular, ciencia ficción y humor sureño sin pedir disculpas a los puristas.',
            exif: 'ARCHIVO CULTURA · CRUCE DE GÉNEROS',
          },
        ],
      },
      {
        id: 'delirios-barro-politico',
        pageNumber: 2,
        chapterCode: 'FRENTE 02 · EL CHARCO POLÍTICO Y SOCIAL',
        title: 'SI ME METO EN POLÍTICA, QUE SEA SIN BOZAL',
        subtitle: 'Crónicas de un escéptico observando cómo los guionistas del poder escriben tramas peores que las mías',
        mediaType: 'animation',
        readTime: '2 min',
        dropCap: true,
        lead: 'Para un escritor de novela negra, la política contemporánea no es un debate ideológico: es competencia desleal en el arte del engaño.',
        paragraphs: [
          'Normalmente prefiero inventar mis propios crímenes de ficción, pero hay semanas en que la realidad política y social supera cualquier delirio que uno pueda teclear. Cuando decido meterme en ese charco, lo hago con la misma lente con la que escribo Boke Noir: desconfiando de las consignas de rebaño y mirando siempre qué hay detrás del decorado.',
          'No esperes sermones de partido ni equidistancia tibia para quedar bien con todo el mundo. Son ideas libres, a veces provocadoras y siempre escritas desde la independencia de quien no debe favores ni subvenciones a ninguna parroquia.',
        ],
        highlightBox: {
          label: 'AVISO PARA NAVEGANTES',
          text: 'Si buscas que te den la razón al 100% en todo, este no es tu rincón. Si disfrutas viendo cómo se pinchan globos hinchados a izquierda y derecha, pasa hasta el fondo.',
        },
        animation: {
          kicker: 'TERMÓMETRO DE MATERIAS INFLAMABLES',
          title: 'INGREDIENTES DE «DELIRIOS CON MÉTODO»',
          bars: [
            {
              label: 'Literatura y anatomía de las buenas historias',
              value: 95,
              note: 'PASIÓN CENTRAL',
              tone: 'gold',
            },
            {
              label: 'Cine, guion y demolición de vacas sagradas',
              value: 92,
              note: 'BISTURÍ EN MANO',
              tone: 'cyan',
            },
            {
              label: 'Política y poder vistos con lente de novela negra',
              value: 84,
              note: 'SI ME METO, ME METO',
              tone: 'gold',
            },
            {
              label: 'Discursos prefabricados para agradar a la galería',
              value: 0,
              note: 'CERO ABSOLUTO',
              tone: 'muted',
            },
          ],
          comparison: {
            leftTitle: 'ENSAYO O COLUMNA CONVENCIONAL',
            leftItems: [
              'Lenguaje solemne diseñado para parecer muy profundo sin mojarse',
              'Repetir el argumentario de la tribu cultural o política de turno',
              'Miedo pánico a salirse una coma del consenso',
            ],
            rightTitle: 'DELIRIOS CON MÉTODO (LOCAS IDEAS)',
            rightItems: [
              'Tesis arriesgadas sobre libros y cine que te obligan a mirar dos veces',
              'Análisis del poder como si fuera una trama criminal a plena luz del día',
              'Sentido del humor, filo dialéctico y libertad total de cátedra',
            ],
          },
          stampText: 'DELIRIOS CON MÉTODO · ZONA LIBRE DE DOGMAS',
        },
      },
    ],
  },

  // =========================================================================
  // SECCIÓN 02 (EL OFICIO) · 4 CÁPSULAS DE LLAMADA A LA ACCIÓN
  // =========================================================================
  'capsule-oficio-decisiones': {
    id: 'capsule-oficio-decisiones',
    issueNumber: 'OFICIO #01 · CONFLICTO MORAL',
    magazineHeader: 'EL OFICIO · CARPINTERÍA CRIMINAL',
    dateLabel: 'LA FÍSICA DE LA CULPA · MINUTO CERO',
    title: 'DECISIONES LÍMITE',
    subtitle:
      'Cómo diseñar el minuto exacto en que una persona aparentemente decente cruza la línea roja y ya necesita un abogado penalista.',
    coverImage: '/images/reglas-noche-optimized.webp',
    coverCaption: 'Decisiones Límite: la trampa perfecta siempre la cierra el propio protagonista desde dentro.',
    coverHighlights: [],
    skipCover: true,
    editorNote: {
      title: 'LA TRAMPA DEL CIUDADANO EJEMPLAR',
      author: 'Uriel Montero Seijas',
      role: 'Autor',
      text: 'Los psicópatas de catálogo aburren a la tercera página. Lo que de verdad quita el sueño es ver cómo alguien con hipoteca, perro y reputación intachable decide esconder un cadáver o firmar un documento falso porque cree que nadie mirará debajo de la alfombra.',
      sealText: 'MECÁNICA DEL CONFLICTO',
    },
    pages: [
      {
        id: 'decisiones-minuto-exacto',
        pageNumber: 1,
        chapterCode: 'EJE 01 · LA LÍNEA ROJA',
        title: 'EL MINUTO EXACTO EN QUE TE ARRUINAS LA VIDA',
        subtitle: 'Por qué toda buena novela negra arranca con un cálculo egoísta que sale mal',
        mediaType: 'animation',
        readTime: '2 min',
        dropCap: true,
        lead: 'Nadie se levanta un martes pensando en convertirse en un criminal. Se llega ahí por un atajo de cinco minutos que parecía gratis.',
        paragraphs: [
          'En mi taller narrativo hay una regla de hierro: el conflicto no puede caer del cielo como un meteorito; tiene que ser fabricado por las propias manos del protagonista. Cuando un personaje toma una mala decisión por codicia, cobardía o deseo, firma un contrato con el diablo cuya letra pequeña es el resto de la novela.',
          'A partir de ese segundo, la trama funciona como un torno mecánico. Cada intento de tapar el primer error exige cometer un delito mayor antes de la medianoche.',
        ],
        highlightBox: {
          label: 'LEY DE GRAVEDAD NOIR',
          text: '«El suspense no consiste en preguntarse quién apretó el gatillo, sino cuánto tardará el suelo en abrirse bajo los pies de quien esconde el arma.»',
        },
        animation: {
          kicker: 'ESCALADA PENAL · ANATOMÍA DEL DESASTRE',
          title: 'LA REACCIÓN EN CADENA DE UN ERROR',
          bars: [
            {
              label: 'Ocultar el primer tropiezo (la coartada improvisada)',
              value: 100,
              note: 'DETONANTE',
              tone: 'gold',
            },
            {
              label: 'Comprar el silencio de un testigo incómodo',
              value: 92,
              note: 'CHANTAJE ACTIVO',
              tone: 'cyan',
            },
            {
              label: 'Destruir pruebas que incriminan a terceros',
              value: 88,
              note: 'PUNTO DE NO RETORNO',
              tone: 'gold',
            },
            {
              label: 'Salir indemne al final del último capítulo',
              value: 0,
              note: 'IMPOSIBLE EN ESTE CANON',
              tone: 'muted',
            },
          ],
          comparison: {
            leftTitle: 'THRILLER DE CARTÓN PIEDRA',
            leftItems: [
              'Héroes inmaculados perseguidos por villanos caricaturescos',
              'Problemas que se resuelven por casualidad en el último minuto',
              'Cero consecuencias psicológicas o penales tras la tormenta',
            ],
            rightTitle: 'EL MÉTODO DE MALA SOMBRA',
            rightItems: [
              'Gente común acorralada por su propia ambición o cobardía',
              'Cada solución improvisada empeora el panorama legal',
              'Finales donde hasta ganar tiene sabor a ceniza',
            ],
          },
          stampText: 'CARPINTERÍA DEL DELITO · SIN SALVAVIDAS',
        },
      },
      {
        id: 'decisiones-galeria-culpa',
        pageNumber: 2,
        chapterCode: 'EJE 02 · RETRATOS EN EL ABISMO',
        title: 'CUANDO EL ESPEJO DEVUELVE LA MIRADA',
        subtitle: 'Arquetipos que creen controlar el tablero hasta que les cambian las reglas',
        mediaType: 'image',
        readTime: '2 min',
        dropCap: true,
        lead: 'El verdadero escenario del crimen nunca es el callejón ni el despacho: es la conciencia del tipo que intenta dormir después de haber cobrado.',
        paragraphs: [
          'Construyo a mis personajes buscando siempre su grieta de fábrica: qué es aquello que jamás confesarían en voz alta y cuánto dinero o cuánta presión hace falta para que traicionen sus propios principios.',
          'En la galería de la izquierda puedes explorar las miradas de quienes habitan esa frontera difusa entre la ley, la supervivencia y el delito.',
        ],
        highlightBox: {
          label: 'APUNTE DE PERSONAJE',
          text: 'Un personaje solo empieza a estar vivo cuando hace algo que el lector reprueba moralmente pero entiende a la perfección.',
        },
        gallery: [
          {
            src: '/images/char-protagonist.jpg',
            tag: 'EL QUE CRUZA LA LÍNEA · INSOMNIO',
            caption: 'Cuando la primera mentira del día te obliga a vigilar el retrovisor toda la noche.',
          },
          {
            src: '/images/char-boss.jpg',
            tag: 'EL QUE PONE EL PRECIO · RESERVADO',
            caption: 'Los hombres más peligrosos de la costa nunca alzan la voz: te invitan a cenar y te recuerdan lo que debes.',
          },
          {
            src: '/images/char-femme.jpg',
            tag: 'LA QUE MUEVE LOS HILOS · CÁLCULO FRÍO',
            caption: 'Saber quién miente en la mesa antes siquiera de que sirvan la primera copa.',
          },
        ],
      },
    ],
  },

  'capsule-oficio-ritmo': {
    id: 'capsule-oficio-ritmo',
    issueNumber: 'OFICIO #02 · INGENIERÍA DEL PULSO',
    magazineHeader: 'EL OFICIO · MONTAJE LITERARIO',
    dateLabel: 'CORTAR GRASA · PROSA CON FILO',
    title: 'BISTURÍ Y RITMO',
    subtitle:
      'Montaje cinematográfico aplicado al párrafo: cortar adjetivos ociosos, entrar tarde a la escena y salir antes de que se enfríe el plomo.',
    coverImage: '/images/sota-corazones.webp',
    coverCaption: 'Bisturí y Ritmo: si una frase no empuja la trama o clava un puñal, sobra.',
    coverHighlights: [],
    skipCover: true,
    editorNote: {
      title: 'LA REGLA DEL MONTADOR DE CINE',
      author: 'Uriel Montero Seijas',
      role: 'Escritor y guionista',
      text: 'El lector contemporáneo tiene mil estímulos compitiendo por su atención. Si te pasas tres páginas describiendo el color de las cortinas para demostrar que tienes vocabulario, mereces que cierren el libro.',
      sealText: 'EDICIÓN QUIRÚRGICA',
    },
    pages: [
      {
        id: 'ritmo-montaje-seco',
        pageNumber: 1,
        chapterCode: 'TÉCNICA 01 · ENTRAR TARDE, SALIR PRONTO',
        title: 'ESCRIBIR CON TIJERAS DE SALA DE MONTAJE',
        subtitle: 'Cómo aplicar la gramática del cine al compás acústico de la novela negra',
        mediaType: 'video',
        readTime: '2 min',
        dropCap: true,
        lead: 'Una escena literaria funciona igual que un plano secuencia: el secreto está en dónde colocas el corte.',
        paragraphs: [
          'Mi formación como guionista me vacunó contra la prosa decorativa. En mis borradores aplico el principio clásico del mejor cine negro: entra en la escena lo más tarde posible —cuando el conflicto ya está ardiendo— y corta al capítulo siguiente un segundo antes de que el polvo termine de posarse.',
          'Alterno frases largas que envuelven al lector en la atmósfera turbia del local con oraciones de cuatro palabras que funcionan como un golpe seco en la mesa.',
        ],
        highlightBox: {
          label: 'MÁXIMA DE ESTILO',
          text: '«Menos adjetivos solemnes y más verbos con consecuencias en el código penal.»',
        },
        video: {
          title: 'PULSO VISUAL · CORTE A CORTE',
          subtitle: 'Tres tiempos del ritmo narrativo: atmósfera, detonación y eco',
          durationLabel: '00:18 · MONTAJE',
          frames: [
            {
              src: '/images/reglas-noche-optimized.webp',
              tag: 'TIEMPO 1 · TENSIÓN CONTENIDA',
              timecode: '00:00:04:12',
              subtitle: '«Oraciones cadenciosas que preparan la emboscada mientras todo parece tranquilo en la superficie.»',
            },
            {
              src: '/images/sota-corazones.webp',
              tag: 'TIEMPO 2 · CORTE SECO',
              timecode: '00:00:10:08',
              subtitle: '«Cuando estalla la violencia o la traición, la sintaxis se encoge: sujeto, verbo y cicatriz.»',
            },
            {
              src: '/images/pequena-fenicia.webp',
              tag: 'TIEMPO 3 · GANCHO DE CIERRE',
              timecode: '00:00:16:00',
              subtitle: '«Terminar el capítulo dejando una puerta entreabierta que obligue a pasar la página a las tres de la mañana.»',
            },
          ],
        },
      },
      {
        id: 'ritmo-poda-estilistica',
        pageNumber: 2,
        chapterCode: 'TÉCNICA 02 · AUDITORÍA DE PÁRRAFO',
        title: 'LO QUE SOBRA EN EL BORRADOR CERO',
        subtitle: 'Radiografía de cómo limpio una página hasta dejar solo el hueso dramático',
        mediaType: 'animation',
        readTime: '2 min',
        dropCap: true,
        lead: 'Escribir es engordar una historia con instinto; reescribir es pasarle el bisturí sin piedad filológica.',
        paragraphs: [
          'Por cada mil palabras que llegan a la versión definitiva de una novela mía, hay quinientas que se quedaron en la papelera de reciclaje por ralentizar el pulso.',
          'Si una descripción del paisaje no refleja el estado mental del tipo que huye o no esconde una pista crucial para el desenlace, se amputa sin anestesia.',
        ],
        highlightBox: {
          label: 'PRUEBA DEL ALGODÓN',
          text: 'Lee el diálogo en voz alta. Si te falta el aire o suena a discurso escrito por un académico, bórralo y empieza de nuevo.',
        },
        animation: {
          kicker: 'MESA DE REESCRITURA · FILTRO DE DENSIDAD',
          title: 'COMPOSICIÓN DE UN CAPÍTULO DEFINITIVO',
          bars: [
            {
              label: 'Acción dramática y fricción entre personajes',
              value: 95,
              note: 'MOTOR PURO',
              tone: 'gold',
            },
            {
              label: 'Atmósfera sensorial con carga narrativa',
              value: 86,
              note: 'TEXTURA NOIR',
              tone: 'cyan',
            },
            {
              label: 'Explicaciones redundantes para lectores distraídos',
              value: 0,
              note: 'AMPUTADO',
              tone: 'muted',
            },
            {
              label: 'Metáforas decorativas para lucir pluma',
              value: 0,
              note: 'CERO VANIDAD',
              tone: 'muted',
            },
          ],
          comparison: {
            leftTitle: 'PROSA INFLADA Y SOLEMNE',
            leftItems: [
              'Tres párrafos sobre la melancolía del crepúsculo antes de abrir una puerta',
              'Adjetivos dobles o triples que anestesian el nervio de la frase',
              'Explicar al lector qué debe sentir en cada momento',
            ],
            rightTitle: 'PROSA CON BISTURÍ',
            rightItems: [
              'Detalles concretos y afilados: el ruido del hielo en el vaso antes de mentir',
              'Ritmo acústico medido al milímetro entre frases cortas y medias',
              'Confiar en la inteligencia del lector para atar los cabos',
            ],
          },
          stampText: 'BISTURÍ NARRATIVO · CERO GRASA',
        },
      },
    ],
  },

  'capsule-oficio-dialogos': {
    id: 'capsule-oficio-dialogos',
    issueNumber: 'OFICIO #03 · DUELO VERBAL',
    magazineHeader: 'EL OFICIO · ARQUITECTURA DEL SUBTEXTO',
    dateLabel: 'LO QUE SE CALLA · LO QUE SE DISPARA',
    title: 'DIÁLOGOS CON SUBTEXTO',
    subtitle:
      'Por qué en la vida real nadie dice exactamente lo que piensa, y en una novela negra quien habla claro suele estar mintiendo.',
    coverImage: '/images/char-femme.jpg',
    coverCaption: 'Diálogos con Subtexto: una conversación es un combate de boxeo donde los guantes van por debajo de la mesa.',
    coverHighlights: [],
    skipCover: true,
    editorNote: {
      title: 'CONTRA LOS PERSONAJES QUE HABLAN COMO LIBROS',
      author: 'Uriel Montero Seijas',
      role: 'Autor',
      text: 'El peor pecado de un escritor o guionista es usar a dos personajes para explicarle la trama al público («Como bien sabes, hermano, hace cinco años heredamos la empresa...»). En mi universo la gente habla para defenderse, seducir, engañar o ganar tiempo.',
      sealText: 'SUBTEXTO TRIDIMENSIONAL',
    },
    pages: [
      {
        id: 'dialogos-combate-mesa',
        pageNumber: 1,
        chapterCode: 'REGLA 01 · LA AGENDA OCULTA',
        title: 'HABLAR DEL TIEMPO MIENTRAS SE NEGOCIA UNA TRAICIÓN',
        subtitle: 'Cómo lograr que la tensión esté en lo que los personajes evitan mencionar',
        mediaType: 'audio',
        readTime: '3 min',
        dropCap: true,
        lead: 'Si dos tipos sentados en un chiringuito hablan de dinero, el diálogo es aburrido. Si hablan de cómo preparar un espeto mientras uno tiene la mano en la culata, tienes una escena.',
        paragraphs: [
          'Un buen diálogo funciona en dos pisos simultáneos: en la planta de arriba está lo que se dice literalmente (el texto); en el sótano está lo que realmente se están jugando (el subtexto). Cuanto mayor es la distancia entre ambos pisos, más electricidad respira la página.',
          'En el reproductor de la izquierda puedes escuchar y leer una muestra comentada de cómo se construye una réplica oblicua donde cada cortesía esconde una amenaza.',
        ],
        highlightBox: {
          label: 'CLAVE DE DRAMATURGIA',
          text: 'Nunca respondas a una pregunta directa con una respuesta directa: haz que el personaje cambie de tema, mienta con una sonrisa o conteste con otra pregunta.',
        },
        audio: {
          title: 'ENSAYO DE ESCENA · EL RESERVADO DE MARBELLA',
          subtitle: 'Lectura de subtexto · Lo que dicen vs. lo que ocurre debajo de la mesa',
          durationLabel: '00:42',
          durationSeconds: 42,
          transcript: [
            {
              time: '00:00',
              speaker: 'COMISARIO (TEXTO)',
              line: '«Te han puesto poco hielo en esa tónica, socio. En este local ya no cuidan a los amigos de toda la vida.»',
            },
            {
              time: '00:11',
              speaker: 'TRADUCCIÓN DE SUBTEXTO',
              line: '[Sé perfectamente que anoche te reuniste con el fiscal y que tu protección en la costa se está derritiendo.]',
            },
            {
              time: '00:22',
              speaker: 'EMPRESARIO (TEXTO)',
              line: '«Prefiero la bebida tibia que deberle el frío al camarero. Además, los médicos dicen que el hielo daña la garganta.»',
            },
            {
              time: '00:33',
              speaker: 'TRADUCCIÓN DE SUBTEXTO',
              line: '[No pienso pagarte un euro más de mordida, y el que tiene una grabación tuya guardada en una caja fuerte soy yo.]',
            },
          ],
        },
      },
      {
        id: 'dialogos-oido-calle',
        pageNumber: 2,
        chapterCode: 'REGLA 02 · FONÉTICA DEL SUR',
        title: 'CADA GARGANTA TIENE SU PROPIO CONTRABANDO',
        subtitle: 'Por qué un abogado fiscalista, un confidente de puerto y un policía quemado no pueden usar las mismas palabras',
        mediaType: 'image',
        readTime: '2 min',
        dropCap: true,
        lead: 'Si tapas el nombre de los personajes en un diálogo y no sabes quién está hablando en cada línea, el diálogo ha fracasado.',
        paragraphs: [
          'Trabajo el oído callejero para que cada estrato social de la Costa del Sol tenga su cadencia exacta: desde el eufemismo financiero de quien blanquea millones con vocabulario de escuela de negocios, hasta el recorte afilado de la calle malagueña.',
          'No se trata de transcribir conversaciones reales (la realidad está llena de muletillas soporíferas), sino de destilar una música verbal que suene más auténtica que la propia calle.',
        ],
        highlightBox: {
          label: 'REGLA DEL SILENCIO',
          text: 'Cuando un personaje tiene la sartén por el mango, utiliza la mitad de palabras que el que está suplicando.',
        },
        gallery: [
          {
            src: '/images/char-informant.jpg',
            tag: 'EL CONFIDENTE · JERGA DE PUERTO',
            caption: 'Frases a medias, miradas a la puerta y verdades vendidas al peso en la barra de un bar.',
          },
          {
            src: '/images/char-cop.jpg',
            tag: 'EL POLICÍA · CINISMO REGLAMENTARIO',
            caption: 'Veinte años escuchando excusas convierten cualquier interrogatorio en una partida de póquer con las cartas marcadas.',
          },
        ],
      },
    ],
  },

  'capsule-oficio-humor': {
    id: 'capsule-oficio-humor',
    issueNumber: 'OFICIO #04 · MALA SOMBRA',
    magazineHeader: 'EL OFICIO · IRONÍA MEDITERRÁNEA',
    dateLabel: 'SARCASMO DE SUPERVIVENCIA · SOL Y PLOMO',
    title: 'HUMOR COMO COARTADA',
    subtitle:
      'Por qué la ironía canalla no rebaja la tensión del thriller, sino que hace que el golpe posterior duela el doble.',
    coverImage: '/images/autor-fama/gintonic-yate.jpg',
    coverCaption: 'Humor como Coartada: reírse de la solemnidad un segundo antes de que suene la sirena.',
    coverHighlights: [],
    skipCover: true,
    editorNote: {
      title: 'LA SONRISA ANTES DEL DISPARO',
      author: 'Uriel Montero Seijas',
      role: 'Autor',
      text: 'Desconfío profundamente de las novelas negras donde todo el mundo está permanentemente solemne, nublado y recitando aforismos trágicos bajo la lluvia. En el sur nos reímos hasta en los velatorios, y precisamente por eso la tragedia golpea sin avisar.',
      sealText: 'MALA SOMBRA CERTIFICADA',
    },
    pages: [
      {
        id: 'humor-contraste-dramatico',
        pageNumber: 1,
        chapterCode: 'EFECTO 01 · EL CONTRASTE DE LUZ',
        title: 'CUANDO EL SOL CIEGA MÁS QUE LA NIEBLA',
        subtitle: 'El humor negro como amplificador de la crueldad y vacuna contra el melodrama',
        mediaType: 'animation',
        readTime: '2 min',
        dropCap: true,
        lead: 'En mis historias el humor no es un chiste para aliviar la trama; es el destello de la navaja cuando le da el sol de las dos de la tarde.',
        paragraphs: [
          'Los grandes maestros del género —desde Billy Wilder o los hermanos Coen hasta el mejor noir mediterráneo— entendieron hace décadas que la estupidez humana es el motor principal del delito. Cuando retratas la codicia, la vanidad y las chapuzas de quienes se creen intocables, el sarcasmo aparece solo.',
          'Si logras que el lector sonría con la ironía de un personaje en la línea cuatro, tendrá la guardia completamente bajada cuando en la línea diez le cambies el destino de cuajo.',
        ],
        highlightBox: {
          label: 'FÓRMULA DE IMPACTO',
          text: 'Sarcasmo afilado + guardia baja del lector = impacto dramático multiplicado por dos.',
        },
        animation: {
          kicker: 'TERMÓMETRO TONAL · EQUILIBRIO DE COMBUSTIÓN',
          title: 'LA RECETA DE LA MALA SOMBRA',
          bars: [
            {
              label: 'Ironía seca frente al poder y el dinero sucio',
              value: 96,
              note: 'SELLO DE LA CASA',
              tone: 'gold',
            },
            {
              label: 'Contraste entre lujo turístico y miseria moral',
              value: 94,
              note: 'COSTA DEL SOL',
              tone: 'cyan',
            },
            {
              label: 'Peligro real y consecuencias irreversibles',
              value: 100,
              note: 'TENSIÓN INTACTA',
              tone: 'gold',
            },
            {
              label: 'Melodrama llorón de telenovela nórdica',
              value: 0,
              note: 'PROHIBIDO',
              tone: 'muted',
            },
          ],
          comparison: {
            leftTitle: 'NOIR SOLEMNE DE MANUAL',
            leftItems: [
              'Personajes que se toman a sí mismos con una gravedad insoportable',
              'Cero sentido del ridículo ante los clichés del género',
              'Monocromía emocional desde la página uno hasta el epílogo',
            ],
            rightTitle: 'NOIR CON MALA SOMBRA',
            rightItems: [
              'Réplicas con veneno que desnudan la hipocresía de los villanos',
              'Reconocer que hasta en el crimen más serio hay chapuzas humanas',
              'Usar la risa torcida como antesala del golpe más oscuro',
            ],
          },
          stampText: 'IRONÍA ARMADA · CALIBRE MEDITERRÁNEO',
        },
      },
      {
        id: 'humor-estampas-canallas',
        pageNumber: 2,
        chapterCode: 'EFECTO 02 · SÁTIRA VISUAL',
        title: 'NO TOMARSE EN SERIO NI EL PROPIO PEDESTAL',
        subtitle: 'Del callejón criminal a la autoparodia sin perder la puntería',
        mediaType: 'image',
        readTime: '2 min',
        dropCap: true,
        lead: 'El escritor que se cree un profeta acaba escribiendo homilías; el que sabe que es un impostor con oficio se divierte el doble y entretiene el triple.',
        paragraphs: [
          'Esa misma filosofía es la que alimenta tanto las novelas de Boke Noir como los experimentos satíricos de este portal.',
          'Reírse de la pompa editorial, de las alfombras rojas y de los egos inflados es la mejor manera de mantener el pulso limpio cuando llega la hora de sentarse a escribir una escena de verdad.',
        ],
        highlightBox: {
          label: 'REGLA DE ORO',
          text: 'Tómate muy en serio la estructura de la obra y absolutamente a broma tu propia estatua.',
        },
        gallery: [
          {
            src: '/images/autor-fama/midnight-mansion-cover.jpg',
            tag: 'AUTOPARODIA · LA MANSIÓN',
            caption: 'Dinamitar la solemnidad del retrato de autor clásico con bata de seda y Hugh Hefner cabreado al fondo.',
          },
          {
            src: '/images/autor-fama/nobel-camisa-flores.jpg',
            tag: 'CONTRA EL PROTOCOLO · ESTOCOLMO',
            caption: 'Llevar el sol y la guasa del sur a los salones donde todo el mundo viste de pingüino.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // SECCIÓN 03 (UNIVERSOS & GUION) · 4 CÁPSULAS DE LLAMADA A LA ACCIÓN
  // =========================================================================
  'capsule-guion-independientes': {
    id: 'capsule-guion-independientes',
    issueNumber: 'UNIVERSOS #01 · FUERA DEL CALLEJÓN',
    magazineHeader: 'OBRA INDEPENDIENTE · SUSPENSE & GÓTICO',
    dateLabel: 'SIETE NOCHES EN EL CASTILLO · LA BESTIA',
    title: 'NOVELAS INDEPENDIENTES',
    subtitle:
      'Más allá de la Costa del Sol: suspense psicológico, atmósferas góticas de habitación cerrada y monstruos que habitan dentro de casa.',
    coverImage: '/images/siete-noches.webp',
    coverCaption: 'Novelas Independientes: cuando el misterio exige niebla, muros de piedra y claustrofobia.',
    coverHighlights: [],
    skipCover: true,
    ctaLink: {
      label: 'Ver catálogo de Obras →',
      to: '/obras',
    },
    editorNote: {
      title: 'POR QUÉ ESCRIBO FUERA DE BOKE NOIR',
      author: 'Uriel Montero Seijas',
      role: 'Autor',
      text: 'Aunque Boke Noir sea mi territorio criminal de cabecera, hay historias que piden otras coordenadas mentales: un castillo aislado durante siete noches de tormenta o la cacería psicológica de una bestia que no deja huellas en el barro.',
      sealText: 'FICCIÓN AUTOCONCLUSIVA',
    },
    pages: [
      {
        id: 'independientes-catalogo-dual',
        pageNumber: 1,
        chapterCode: 'OBRAS CLAVE · TENSIÓN CERRADA',
        title: 'DE LA CLAUSTROFOBIA GÓTICA AL THRILLER FEROCÍSIMO',
        subtitle: '«Siete noches en el castillo» y «La bestia»: dos maneras de encerrar al lector sin salida de emergencia',
        mediaType: 'image',
        readTime: '3 min',
        dropCap: true,
        lead: 'Cambiar de escenario me permite llevar el suspense a su estado más puro: pocos personajes, un espacio opresivo y una cuenta atrás implacable.',
        paragraphs: [
          'En «Siete noches en el castillo» recupero el placer clásico del misterio gótico y el encierro: un grupo de personas aisladas donde cada noche cae una máscara social y los secretos familiares pesan tanto como los muros de piedra.',
          'En «La bestia», el pulso vira hacia el thriller psicológico más crudo y visceral: una inmersión en el instinto depredador humano cuando desaparecen las barnices de la civilización.',
        ],
        highlightBox: {
          label: 'LECTURA INDEPENDIENTE',
          text: 'Ambas novelas son obras autoconclusivas: puedes entrar en ellas directamente sin haber leído una sola página de la saga Boke Noir.',
        },
        gallery: [
          {
            src: '/images/siete-noches.webp',
            tag: 'SIETE NOCHES EN EL CASTILLO · MISTERIO GÓTICO',
            caption: 'Siete noches de encierro, viejas culpas y una arquitectura donde cada pasillo guarda una coartada rota.',
          },
          {
            src: '/images/la-bestia.webp',
            tag: 'LA BESTIA · THRILLER PSICOLÓGICO',
            caption: 'Cuando el monstruo que buscas en la espesura lleva tu mismo apellido y conoce tus miedos.',
          },
        ],
      },
      {
        id: 'independientes-comparativa-registro',
        pageNumber: 2,
        chapterCode: 'REGISTROS NARRATIVOS · VERSATILIDAD',
        title: 'CAMBIAR DE CLIMA SIN PERDER EL PULSO',
        subtitle: 'Qué cambia y qué permanece intacto cuando salgo del Mediterráneo criminal',
        mediaType: 'animation',
        readTime: '2 min',
        dropCap: true,
        lead: 'Cambia la luz del escenario, pero la pregunta de fondo sigue siendo la misma: ¿de qué es capaz alguien cuando nadie lo está mirando?',
        paragraphs: [
          'Alternar entre una serie conectada como Boke Noir y novelas independientes me permite experimentar con estructuras temporales, narradores poco fiables y atmósferas opuestas.',
          'A la izquierda puedes ver cómo se reparten los ingredientes dramáticos en esta línea de ficción independiente.',
        ],
        highlightBox: {
          label: 'SELLO COMÚN',
          text: 'Ya sea bajo el sol de Málaga o entre los muros de una fortaleza aislada, aquí nadie regala finales complacientes.',
        },
        animation: {
          kicker: 'MAPA DE REGISTROS · FICCIÓN INDEPENDIENTE',
          title: 'COORDENADAS DE LA LÍNEA AUTOCONCLUSIVA',
          bars: [
            {
              label: 'Claustrofobia y tensión psicológica de cámara',
              value: 98,
              note: 'MÁXIMA PRESIÓN',
              tone: 'gold',
            },
            {
              label: 'Giros de estructura y narradores con doble fondo',
              value: 94,
              note: 'ARQUITECTURA DE RELOJERÍA',
              tone: 'cyan',
            },
            {
              label: 'Atmósfera gótica e inquietud sensorial',
              value: 90,
              note: 'SOMBRA PURA',
              tone: 'gold',
            },
            {
              label: 'Dependencia de tramas o entregas anteriores',
              value: 0,
              note: '100% AUTOCONCLUSIVAS',
              tone: 'muted',
            },
          ],
          comparison: {
            leftTitle: 'LÍNEA BOKE NOIR',
            leftItems: [
              'Luz mediterránea cegadora, asfalto, puerto y urbanizaciones de lujo',
              'Canon interconectado donde los personajes reaparecen entre libros',
              'Sátira social, corrupción costera y humor canalla',
            ],
            rightTitle: 'LÍNEA INDEPENDIENTE',
            rightItems: [
              'Espacios cerrados, naturaleza hostil y aislamiento psicológico',
              'Historias únicas que nacen y mueren en su propio volumen',
              'Tono más sombrío, hipnótico y de suspense clásico',
            ],
          },
          stampText: 'CANON INDEPENDIENTE · PUERTA ABIERTA',
        },
      },
    ],
  },

  'capsule-guion-microdramas': {
    id: 'capsule-guion-microdramas',
    issueNumber: 'UNIVERSOS #02 · PANTALLA & VERTICAL',
    magazineHeader: 'GUION AUDIOVISUAL · NUEVAS NARRATIVAS',
    dateLabel: 'CINE · SERIES · 100 MICROEPISODIOS',
    title: 'GUION & MICRODRAMAS',
    subtitle:
      'Escritura para pantalla, desarrollo de biblias audiovisuales y microdramas seriados diseñados con ritmo de alto voltaje.',
    coverImage: '/images/autor-fama/derbi-bokeron-betis.jpg',
    coverCaption: 'Guion y Microdramas: contar una epopeya entera en píldoras de noventa segundos sin perder un gramo de mordiente.',
    coverHighlights: [],
    skipCover: true,
    editorNote: {
      title: 'LA ESCALETA DE NOVENTA SEGUNDOS',
      author: 'Uriel Montero Seijas',
      role: 'Guionista y creador',
      text: 'Escribir un largometraje exige sostener un arco de dos horas; escribir una serie de cien microepisodios verticales exige colocar un gancho mortal cada cincuenta segundos sin que la historia principal pierda coherencia.',
      sealText: 'DESARROLLO AUDIOVISUAL',
    },
    pages: [
      {
        id: 'guion-andasulia-produccion',
        pageNumber: 1,
        chapterCode: 'CASO PRÁCTICO · FORMATO VERTICAL',
        title: 'CÓMO ESCALETAR 100 MICROEPISODIOS SIN TREGUA',
        subtitle: 'De las películas clásicas a la ingeniería adictiva de «The Andasu’lian Chronicles»',
        mediaType: 'video',
        readTime: '3 min',
        dropCap: true,
        lead: 'El microdrama seriado no es cine recortado con tijeras: es una bomba de relojería narrativa donde cada minuto tiene planteamiento, giro y precipicio.',
        paragraphs: [
          'En proyectos como «The Andasu’lian Chronicles» aplico las herramientas del guion de hierro a la ficción más irreverente: una temporada estructurada en 10 bloques de 10 microepisodios donde cada entrega termina en un cliffhanger que obliga a reproducir la siguiente.',
          'Lejos de tratar el formato corto como un producto menor, lo utilizo para cruzar ciencia ficción épica, sátira política y comedia de acción con una biblia de mundo tan detallada como la de una superproducción.',
        ],
        highlightBox: {
          label: 'ESTRUCTURA EN 10x10',
          text: '100 capítulos de impacto inmediato agrupados en 10 arcos dramáticos: desde el despertar en el planeta hasta la chilena cuántica final.',
        },
        video: {
          title: 'STORYBOARD DE TEMPORADA · ANDA’SULÍA',
          subtitle: 'Secuencia de diseño visual y escaleta de microepisodios',
          durationLabel: '00:24 · PRODUCCIÓN',
          frames: [
            {
              src: '/images/autor-fama/avaratar-uriel-sheet.jpg',
              tag: 'FASE 1 · DISEÑO DE BIBLIA Y MODEL SHEETS',
              timecode: '00:00:05:00',
              subtitle: '«Definición anatómica y dramática del protagonista antes de rodar el primer plano.»',
            },
            {
              src: '/images/autor-fama/eva-periodista-infiltrada.jpg',
              tag: 'FASE 2 · DINÁMICA DE PAREJA PROTAGONISTA',
              timecode: '00:00:12:00',
              subtitle: '«Choque de caracteres, química y conflicto político en diálogos de menos de sesenta segundos.»',
            },
            {
              src: '/images/autor-fama/derbi-bokeron-betis.jpg',
              tag: 'FASE 3 · CLÍMAX DE TEMPORADA',
              timecode: '00:00:19:00',
              subtitle: '«Todo el arco político y sentimental converge en un gran espectáculo visual en el estadio flotante.»',
            },
          ],
        },
      },
      {
        id: 'guion-mentalidad-visual',
        pageNumber: 2,
        chapterCode: 'OFICIO DE GUIONISTA · MOSTRAR, NO EXPLICAR',
        title: 'PENSAR EN IMÁGENES ANTES DE TECLEAR LA RÉPLICA',
        subtitle: 'Por qué escribir para la pantalla transforma también la manera de escribir novelas',
        mediaType: 'animation',
        readTime: '2 min',
        dropCap: true,
        lead: 'En un guion no puedes escribir tres páginas sobre lo que recuerda un personaje mirando por la ventana: o lo traduces en una acción visible o no existe.',
        paragraphs: [
          'Esa disciplina visual impregna todo lo que hago. Cuando desarrollo un guion original o adapto una de mis tramas al formato audiovisual, priorizo la economía de gestos, los objetos cargados de significado y las escenas que se entienden incluso con el volumen bajado.',
        ],
        highlightBox: {
          label: 'FORMATOS QUE TRABAJO',
          text: 'Largometraje de género (thriller / noir), miniseries de 6-8 capítulos y ficción seriada vertical (microdramas de 60-90s).',
        },
        animation: {
          kicker: 'ARQUITECTURA DE GUION · LEYES DE PANTALLA',
          title: 'ANATOMÍA DE UN PROYECTO AUDIOVISUAL',
          bars: [
            {
              label: 'Narrativa visual (contar con acciones y encuadres)',
              value: 98,
              note: 'CINE PURO',
              tone: 'gold',
            },
            {
              label: 'Ganchos de final de acto / final de microepisodio',
              value: 96,
              note: 'RETENCIÓN TOTAL',
              tone: 'cyan',
            },
            {
              label: 'Diálogos afilados listos para ser interpretados por actores',
              value: 95,
              note: 'RITMO ORAL',
              tone: 'gold',
            },
            {
              label: 'Voz en off perezosa explicando lo que ya se ve en pantalla',
              value: 0,
              note: 'PROHIBIDO',
              tone: 'muted',
            },
          ],
          comparison: {
            leftTitle: 'GUION BUROCRÁTICO DE DESPACHO',
            leftItems: [
              'Escenas diseñadas por comité para no molestar a ningún algoritmo',
              'Personajes planos que explican sus traumas en el minuto cinco',
              'Veinte minutos de relleno entre cada punto de giro real',
            ],
            rightTitle: 'GUION CON NERVIO DE AUTOR',
            rightItems: [
              'Premisas potentes con identidad visual y tonal desde la página uno',
              'Protagonistas contradictorios que el actor desea defender en pantalla',
              'Escaleta sin tiempos muertos donde cada secuencia mueve la aguja',
            ],
          },
          stampText: 'GUION ORIGINAL · RITMO DE PANTALLA',
        },
      },
    ],
  },

  'capsule-guion-personajes': {
    id: 'capsule-guion-personajes',
    issueNumber: 'UNIVERSOS #03 · EXPEDIENTES VIVOS',
    magazineHeader: 'ARQUITECTURA DE PERSONAJES · PSICOLOGÍA & DISEÑO',
    dateLabel: 'PASADOS OCULTOS · SECUNDARIOS QUE ROBAN LA ESCENA',
    title: 'ARQUITECTURA DE PERSONAJES',
    subtitle:
      'Cómo construir fichas vivas, contradicciones morales y secundarios con tanta entidad que podrían protagonizar su propia novela.',
    coverImage: '/images/char-cop.jpg',
    coverCaption: 'Arquitectura de Personajes: nadie es completamente inocente cuando se encienden las luces del interrogatorio.',
    coverHighlights: [],
    skipCover: true,
    editorNote: {
      title: 'EL ARCHIVO POLICIAL DE CADA CRIATURA',
      author: 'Uriel Montero Seijas',
      role: 'Autor',
      text: 'Antes de que un personaje pronuncie su primera frase en un capítulo, ya sé cuánto dinero lleva en la cartera, a quién traicionó hace diez años y qué mentira se cuenta a sí mismo para poder mirarse al espejo por las mañanas.',
      sealText: 'EXPEDIENTES DE PERSONAJE',
    },
    pages: [
      {
        id: 'personajes-galeria-elenco',
        pageNumber: 1,
        chapterCode: 'ELENCO · FICHAS DE INTERROGATORIO',
        title: 'SECUNDARIOS QUE SE NIEGAN A SER DECORADO',
        subtitle: 'En un universo conectado no existen los figurantes: todo el mundo tiene su propia agenda',
        mediaType: 'image',
        readTime: '3 min',
        dropCap: true,
        lead: 'La diferencia entre una novela que se olvida el lunes y un universo al que quieres volver está en el camarero, el abogado corrupto o el matón de tercera fila.',
        paragraphs: [
          'Odio los personajes secundarios que solo existen para entregarle una pista al detective y desaparecer. En mi método de trabajo, hasta el tipo que abre la puerta de un club nocturno en Torremolinos tiene una biografía sumergida, una ambición propia y una factura pendiente.',
          'Por eso muchos secundarios de una novela acaban reclamando el protagonismo dos libros después: porque ya tenían músculo, pasado y voz propia desde su primera aparición.',
        ],
        highlightBox: {
          label: 'EL ICEBERG BIOGRÁFICO',
          text: 'En la página solo asoma el 10% de la historia de un personaje; el 90% restante que escribo en sus fichas privadas es lo que le da peso real a cada gesto.',
        },
        gallery: [
          {
            src: '/images/char-protagonist.jpg',
            tag: 'EL INVESTIGADOR · EQUILIBRIO EN EL ALAMBRE',
            caption: 'Demasiado lúcido para tragarse el discurso oficial y demasiado manchado para dar lecciones de moral.',
          },
          {
            src: '/images/char-femme.jpg',
            tag: 'LA ESTRATEGA · TRES PASOS POR DELANTE',
            caption: 'Convertir las subestimaciones ajenas en la mejor ventaja táctica del tablero.',
          },
          {
            src: '/images/char-thug.jpg',
            tag: 'EL EJECUTOR · OFICIO NOCTURNO',
            caption: 'Para quien hace el trabajo sucio, la violencia no es un arrebato: es horario laboral.',
          },
          {
            src: '/images/char-boss.jpg',
            tag: 'EL PATRÓN · GUANTE DE SEDA',
            caption: 'Cuanto más limpia es la camisa de lino, más turbio es el origen de la sociedad limitada.',
          },
        ],
      },
      {
        id: 'personajes-contradiccion-interna',
        pageNumber: 2,
        chapterCode: 'PSICOLOGÍA · LA GRIETA INTERNA',
        title: 'DARLE AL VILLANO UNA RAZÓN QUE TENGA SENTIDO',
        subtitle: 'Por qué el antagonista siempre cree que él es el héroe pragmático de la historia',
        mediaType: 'animation',
        readTime: '2 min',
        dropCap: true,
        lead: 'Un villano que hace el mal porque le gusta ser malvado es un dibujo animado. Un villano que destruye a otro para proteger a su familia o salvar su obra es aterrador.',
        paragraphs: [
          'Diseño a cada personaje a partir de una paradoja interna: policías que necesitan quebrantar la ley para hacer justicia, delincuentes con un código de honor suicida o ciudadanos respetables capaces de la peor bajeza por mantener su estatus.',
        ],
        highlightBox: {
          label: 'TEST DE EMPATÍA INCÓMODA',
          text: 'El personaje está listo cuando el lector comprende sus motivos tan bien que teme haber hecho lo mismo en su lugar.',
        },
        animation: {
          kicker: 'MATRIZ DE PERSONAJE · ANATOMÍA HUMANA',
          title: 'LAS CUATRO CAPAS DE UNA FICHA VIVA',
          bars: [
            {
              label: 'Deseo consciente (lo que el personaje persigue a plena luz)',
              value: 100,
              note: 'MOTOR EXTERNO',
              tone: 'gold',
            },
            {
              label: 'Herida o culpa oculta (lo que esconde bajo llave)',
              value: 95,
              note: 'PUNTO CIEGO',
              tone: 'cyan',
            },
            {
              label: 'Máscara social (cómo finge ante los demás en la costa)',
              value: 90,
              note: 'APARIENCIA',
              tone: 'gold',
            },
            {
              label: 'Perfección moral sin contradicciones ni manchas',
              value: 0,
              note: 'INEXISTENTE',
              tone: 'muted',
            },
          ],
          comparison: {
            leftTitle: 'PERSONAJE PLANO DE FÓRMULA',
            leftItems: [
              'Se define por un único rasgo repetido hasta la saciedad',
              'Habla y reacciona igual que todos los demás del reparto',
              'Sus decisiones dependen de lo que le conviene al guionista',
            ],
            rightTitle: 'PERSONAJE TRIDIMENSIONAL',
            rightItems: [
              'Lleva consigo contradicciones que lo hacen impredecible y humano',
              'Posee vocabulario, ritmo, silencios y tics inconfundibles',
              'Es él quien empuja la trama con sus propias decisiones',
            ],
          },
          stampText: 'FICHAS VIVAS · PSICOLOGÍA REAL',
        },
      },
    ],
  },

  'capsule-guion-derechos': {
    id: 'capsule-guion-derechos',
    issueNumber: 'UNIVERSOS #04 · DESPACHO PROFESIONAL',
    magazineHeader: 'DERECHOS & ADAPTACIONES · ALIANZAS',
    dateLabel: 'EDITORIAL · AUDIOVISUAL · TRANSMEDIA',
    title: 'DERECHOS & ADAPTACIONES',
    subtitle:
      'Dossier directo para productoras, editores y alianzas creativas que buscan propiedad intelectual con universo propio y potencial de pantalla.',
    coverImage: '/images/pequena-fenicia.webp',
    coverCaption: 'Derechos y Adaptaciones: historias construidas desde el primer día con arquitectura de serie o película.',
    coverHighlights: [],
    skipCover: true,
    editorNote: {
      title: 'PROPIEDAD INTELECTUAL LISTA PARA RODAR',
      author: 'Uriel Montero Seijas',
      role: 'Autor y creador de IP',
      text: 'Cada obra de este catálogo nace acompañada de su propia biblia de personajes, mapas de tramas, cronología y potencial de adaptación. Si buscas historias que no se parezcan a la fotocopia de la temporada pasada, hablemos sin intermediarios.',
      sealText: 'CONTACTO DIRECTO · IP ORIGINAL',
    },
    pages: [
      {
        id: 'derechos-ip-transmedia',
        pageNumber: 1,
        chapterCode: 'CATÁLOGO IP · POTENCIAL DE PANTALLA',
        title: 'POR QUÉ ESTAS HISTORIAS ESTÁN LISTAS PARA EL SALTO',
        subtitle: 'Universos escalables, localizaciones de alto contraste y personajes con recorrido de varias temporadas',
        mediaType: 'image',
        readTime: '2 min',
        dropCap: true,
        lead: 'Un productor o un editor no busca solo un buen argumento: busca un mundo al que el público quiera regresar.',
        paragraphs: [
          'Tanto la saga Boke Noir (con su red de novelas conectadas en la Costa del Sol) como los thrillers independientes («Siete noches en el castillo», «La bestia») y las biblias de microdramas («The Andasu’lian Chronicles») han sido diseñados con mentalidad audiovisual desde sus cimientos.',
          'Al trabajar simultáneamente como novelista y guionista, entrego proyectos donde la estructura dramática, los arcos de personaje y la viabilidad de adaptación vienen resueltos de fábrica.',
        ],
        highlightBox: {
          label: 'VÍA DIRECTA DE DESPACHO',
          text: 'Para solicitar dossieres de venta (pitch decks), disponibilidad de derechos o encargos de guion: contacto@urielmonteroseijas.com',
        },
        gallery: [
          {
            src: '/images/sota-corazones.webp',
            tag: 'SAGA BOKE NOIR · SERIE CRIMINAL EN LA COSTA DEL SOL',
            caption: 'Un universo interconectado ideal para franquicia televisiva: sol, corrupción internacional y protagonistas rotatorios.',
          },
          {
            src: '/images/siete-noches.webp',
            tag: 'SIETE NOCHES EN EL CASTILLO · LARGOMETRAJE / MINISERIE',
            caption: 'Alto concepto en localización contenida: siete noches, un reparto coral y misterio de relojería.',
          },
          {
            src: '/images/autor-fama/avaratar-planeta-bokeron.jpg',
            tag: 'THE ANDASU’LIAN CHRONICLES · FORMATO VERTICAL / ANIMACIÓN',
            caption: 'IP satírica de 100 microepisodios con diseño de personajes y biblia de temporada completa.',
          },
        ],
      },
      {
        id: 'derechos-modalidades-alianza',
        pageNumber: 2,
        chapterCode: 'COLABORACIONES · SIN BUROCRACIA',
        title: 'QUÉ BUSCO Y QUÉ OFREZCO EN UNA ALIANZA',
        subtitle: 'Cero humo corporativo, rigor en los plazos y ambición creativa',
        mediaType: 'animation',
        readTime: '2 min',
        dropCap: true,
        lead: 'Respondo personalmente a propuestas claras: me interesan los equipos que quieren levantar obras con colmillo y personalidad.',
        paragraphs: [
          'Ya sea para la opción de derechos audiovisuales de una novela, el desarrollo de una biblia original para plataformas o colaboraciones tecnológicas en torno a ShowReader, prefiero el trato directo entre creadores y decisores.',
        ],
        highlightBox: {
          label: 'COMPROMISO DE OFICIO',
          text: 'Si un proyecto me apasiona, me implico desde la primera línea de escaleta hasta el montaje final.',
        },
        animation: {
          kicker: 'DOSSIER EJECUTIVO · LÍNEAS DE COLABORACIÓN',
          title: 'ACTIVOS DISPONIBLES EN EL ECOSISTEMA',
          bars: [
            {
              label: 'Derechos de adaptación audiovisual (Novelas Boke Noir e Independientes)',
              value: 100,
              note: 'IP PROPIA',
              tone: 'gold',
            },
            {
              label: 'Desarrollo de guion original, biblias de serie y microdramas',
              value: 96,
              note: 'ESCRITURA A MEDIDA',
              tone: 'cyan',
            },
            {
              label: 'Formatos inmersivos y edición enriquecida en ShowReader',
              value: 92,
              note: 'TECNOLOGÍA PROPIA',
              tone: 'gold',
            },
            {
              label: 'Reuniones eternas para no decidir absolutamente nada',
              value: 0,
              note: 'AHORRémonos EL CAFÉ',
              tone: 'muted',
            },
          ],
          comparison: {
            leftTitle: 'LO QUE NO ME INTERESA',
            leftItems: [
              'Proyectos clónicos que buscan imitar el éxito ajeno de hace tres años',
              'Intermediarios que marean la perdiz sin capacidad real de decisión',
              'Rebajar el filo moral o la ironía de una obra para hacerla anodina',
            ],
            rightTitle: 'LO QUE CONSTRUIMOS JUNTOS',
            rightItems: [
              'Ficción con sello propio, personajes memorables y vocación de público',
              'Comunicación directa, ágil y con dossieres trabajados al milímetro',
              'Obras que funcionan en papel, en pantalla tradicional y en nuevos formatos',
            ],
          },
          stampText: 'DESPACHO ABIERTO · ALIANZAS CON PULSO',
        },
      },
    ],
  },

  // =========================================================================
  // SECCIÓN 04 (EL LABORATORIO) · 4 CÁPSULAS DE LLAMADA A LA ACCIÓN
  // =========================================================================
  'capsule-lab-ia': {
    id: 'capsule-lab-ia',
    issueNumber: 'LABORATORIO #01 · EXOESQUELETO CREATIVO',
    magazineHeader: 'EL LABORATORIO · IA SIN DOMESTICAR',
    dateLabel: 'CRITERIO AUTORAL · DIRECCIÓN DE MODELOS',
    title: 'IA SIN DOMESTICAR',
    subtitle:
      'Cómo utilizar modelos generativos para acelerar la arquitectura visual, sonora y técnica sin que una sola frase huela a robot.',
    coverImage: '/images/autor-fama/avaratar-infiltrado-picha.jpg',
    coverCaption: 'IA sin Domesticar: la máquina pone la fuerza bruta de cálculo; la mala sombra la pone el autor.',
    coverHighlights: [],
    skipCover: true,
    editorNote: {
      title: 'LA MÁQUINA COMO EQUIPO DE RODAJE, NO COMO SUSTITUTO',
      author: 'Uriel Montero Seijas',
      role: 'Escritor y desarrollador',
      text: 'Pedirle a una IA que te escriba una novela entera es como pedirle a un sintetizador que sienta resaca: el resultado es plástico muerto. Pero usarla como departamento de arte conceptual, laboratorio de voces y banco de pruebas estructurales te convierte en un estudio de cine de un solo hombre.',
      sealText: '100% VOZ HUMANA · POTENCIA SINTÉTICA',
    },
    pages: [
      {
        id: 'lab-ia-protocolo',
        pageNumber: 1,
        chapterCode: 'MÉTODO · DÓNDE MANDA EL HUMANO',
        title: 'POR QUÉ LOS TEXTOS GENERADOS EN AUTOMÁTICO ABURREN A LAS PIEDRAS',
        subtitle: 'La diferencia entre pulsar un botón por pereza y dirigir un sistema con bisturí de autor',
        mediaType: 'animation',
        readTime: '3 min',
        dropCap: true,
        lead: 'Los modelos estadísticos tienden por naturaleza al promedio, a la cortesía y al cliché. Un escritor de verdad busca exactamente lo contrario: la anomalía, el filo y el riesgo.',
        paragraphs: [
          'En mi laboratorio he desarrollado flujos propios para domar la inteligencia artificial sin dejar que contamine mi estilo literario. La prosa, el subtexto, la estructura dramática y el humor nacen de mi cabeza y de mi teclado.',
          '¿Dónde entra entonces la máquina? En darme la capacidad de prototipar mundos visuales completos (como las fichas de producción de Anda’sulía o la hemeroteca apócrifa), auditar la cadencia acústica de los párrafos, generar paisajes sonoros a medida y programar herramientas que antes exigían un equipo de veinte ingenieros.',
        ],
        highlightBox: {
          label: 'REGLA DE FUEGO DEL LABORATORIO',
          text: '«La IA nunca decide qué ocurre en la escena ni cómo habla un personaje; la IA construye el decorado que yo le ordeno en el guion.»',
        },
        animation: {
          kicker: 'REPARTO DE TAREAS · HUMANO VS. SILICIO',
          title: 'QUIÉN HACE QUÉ EN ESTE LABORATORIO',
          bars: [
            {
              label: 'Voz literaria, subtexto, ironía y decisiones dramáticas (Humano)',
              value: 100,
              note: 'INDELEGABLE',
              tone: 'gold',
            },
            {
              label: 'Arte conceptual, storyboards y dirección visual asistida',
              value: 94,
              note: 'ESTUDIO PROPIO',
              tone: 'cyan',
            },
            {
              label: 'Desarrollo de software y motores interactivos (ShowReader)',
              value: 96,
              note: 'ACELERACIÓN 10X',
              tone: 'gold',
            },
            {
              label: 'Prosa genérica con acento de robot («en conclusión, es importante...»)',
              value: 0,
              note: 'EXTERMINADO',
              tone: 'muted',
            },
          ],
          comparison: {
            leftTitle: 'USO PEREZOSO (AI SLOP)',
            leftItems: [
              'Delegar la escritura en el modelo y publicar el primer resultado',
              'Imágenes genéricas sin dirección artística ni continuidad de personaje',
              'Perder por completo la voz propia en favor de una media estadística',
            ],
            rightTitle: 'USO DE AUTOR (EXOESQUELETO)',
            rightItems: [
              'Escritura artesanal auditada con filtros estrictos de ritmo y estilo',
              'Control de hojas de modelo (model sheets), semillas y narrativa visual',
              'Multiplicar la ambición de los formatos manteniendo el alma intacta',
            ],
          },
          stampText: 'DIRECCIÓN HUMANA · MÚSCULO DE SILICIO',
        },
      },
      {
        id: 'lab-ia-arte-conceptual',
        pageNumber: 2,
        chapterCode: 'EVIDENCIAS · DIRECCIÓN DE ARTE SINTÉTICA',
        title: 'LEVANTAR UN ESTUDIO VISUAL DESDE EL ESCRITORIO',
        subtitle: 'De las fichas anatómicas de Wētā FX a la sátira fotográfica hiperrealista',
        mediaType: 'image',
        readTime: '2 min',
        dropCap: true,
        lead: 'Antes, si un escritor imaginaba un derbi intergaláctico en montañas flotantes, tenía que esperar diez años a que un estudio de Hollywood le hiciera caso. Hoy lo rueda antes del desayuno.',
        paragraphs: [
          'En la galería de la izquierda puedes ver el nivel de consistencia visual, control de expresiones y puesta en escena que aplico a mis proyectos visuales.',
          'Cada imagen responde a un desglose previo de guion, iluminación y psicología de personaje.',
        ],
        highlightBox: {
          label: 'EL FUTURO DEL CREADOR TOTAL',
          text: 'Estamos entrando en la era donde un solo autor con criterio narrativo y dominio técnico puede levantar universos transmedia completos.',
        },
        gallery: [
          {
            src: '/images/autor-fama/avaratar-infiltrado-picha.jpg',
            tag: 'CALIBRACIÓN DE EXPRESIONES · MODEL SHEET',
            caption: 'Control de acting facial y vestuario para mantener la identidad del personaje en cualquier plano.',
          },
          {
            src: '/images/autor-fama/eva-periodista-infiltrada.jpg',
            tag: 'DISEÑO DE PROPS Y VESTUARIO · SCI-FI',
            caption: 'Ficha de producción de E’va con desglose de cámara réflex, credencial de prensa y expresiones.',
          },
          {
            src: '/images/autor-fama/oscar-spielberg.jpg',
            tag: 'FOTOGRAFÍA APÓCRIFA · COMPOSICIÓN',
            caption: 'Puesta en escena de comedia física e iluminación de gala cinematográfica.',
          },
        ],
      },
    ],
  },

  'capsule-lab-libro': {
    id: 'capsule-lab-libro',
    issueNumber: 'LABORATORIO #02 · INSURGENCIA EDITORIAL',
    magazineHeader: 'EL LABORATORIO · EL FUTURO DE LA LECTURA',
    dateLabel: 'CONTRA EL PDF CON TAPAS · FICCIÓN VIVA',
    title: 'EL LIBRO HA MUERTO (VIVA EL LIBRO)',
    subtitle:
      'Por qué el libro en papel es un artefacto perfecto, pero el ebook tradicional es la estafa más perezosa de la historia digital.',
    coverImage: '/images/boke-noir-hero.webp',
    coverCaption: 'El Libro ha Muerto: respetar el papel significa negarse a que lo digital sea solo una fotocopia gris.',
    coverHighlights: [],
    skipCover: true,
    editorNote: {
      title: 'LA GRAN PEREZA DEL EBOOK CONVENCIONAL',
      author: 'Uriel Montero Seijas',
      role: 'Autor y creador de ShowReader',
      text: 'Cuando el cine nació, los primeros directores se limitaban a poner una cámara fija delante de un escenario de teatro hasta que alguien descubrió el montaje y el primer plano. El sector editorial digital sigue atascado en esa cámara fija: llama «libro electrónico» a un archivo de texto plano de 1995.',
      sealText: 'MANIFIESTO POST-EBOOK',
    },
    pages: [
      {
        id: 'lab-libro-autopsia-ebook',
        pageNumber: 1,
        chapterCode: 'TESIS 01 · PAPEL VS. PANTALLA VIVA',
        title: 'AL PAPEL LO QUE ES DEL PAPEL, Y AL CÓDIGO LO QUE ES DEL CÓDIGO',
        subtitle: 'Por qué imitar una hoja de celulosa en una pantalla retroiluminada desperdicia el 99% del medio',
        mediaType: 'animation',
        readTime: '2 min',
        dropCap: true,
        lead: 'Amo los libros impresos: el tacto, el peso y el silencio del papel son insustituibles. Lo que detesto es que en una pantalla capaz de reproducir luz, sonido y movimiento nos conformemos con pasar páginas de Word.',
        paragraphs: [
          'Si abres una historia en un dispositivo digital, la pantalla tiene la obligación de ofrecerte algo que la imprenta no puede hacer. No hablo de poner fuegos artificiales que distraigan de la lectura, sino de poner la tecnología al servicio de la inmersión literaria.',
          'Una tipografía que respira con la tensión de la escena, una banda sonora sutil que entra cuando el protagonista cruza la puerta de un club nocturno, o un expediente policial que puedes abrir al margen sin perder el hilo del párrafo: eso es honrar la literatura en el siglo XXI.',
        ],
        highlightBox: {
          label: 'EL VERDADERO RESPETO AL LECTOR',
          text: 'La palabra escrita sigue siendo la reina absoluta del tablero; la imagen, el sonido y la interfaz son su guardia pretoriana.',
        },
        animation: {
          kicker: 'EVOLUCIÓN DEL SOPORTE · DE GUTENBERG A SHOWREADER',
          title: 'CAPACIDAD DE INMERSIÓN POR FORMATO',
          bars: [
            {
              label: 'Libro impreso tradicional (objeto físico y fetichismo táctil)',
              value: 95,
              note: 'CLÁSICO ETERNO',
              tone: 'gold',
            },
            {
              label: 'Libro Vivo en ShowReader (prosa + cine + paisaje sonoro + archivo)',
              value: 100,
              note: 'NUEVO CANON DIGITAL',
              tone: 'cyan',
            },
            {
              label: 'Audiolibro lineal sin apoyo visual ni control de texto',
              value: 60,
              note: 'INCOMPLETO',
              tone: 'gold',
            },
            {
              label: 'Ebook / EPUB estático que imita un documento de oficina',
              value: 15,
              note: 'FÓSIL DIGITAL',
              tone: 'muted',
            },
          ],
          comparison: {
            leftTitle: 'EL EBOOK DE SIEMPRE',
            leftItems: [
              'Texto corrido monótono sin diseño editorial ni atmósfera',
              'Cero integración con la música, la voz o el universo visual de la obra',
              'La misma experiencia fría para leer una novela negra que el BOE',
            ],
            rightTitle: 'EL LIBRO VIVO (SHOWREADER)',
            rightItems: [
              'Doble hoja editorial con puesta en escena cuidada al milímetro',
              'Transición fluida entre leer en silencio, escuchar y explorar galerías',
              'Un artefacto diseñado específicamente para cada universo narrativo',
            ],
          },
          stampText: 'POST-EBOOK · LITERATURA EXPANDIDA',
        },
      },
      {
        id: 'lab-libro-experiencia-real',
        pageNumber: 2,
        chapterCode: 'TESIS 02 · DEMOSTRACIÓN EN VIVO',
        title: 'ESTE MISMO READER ES LA PRUEBA DE FUEGO',
        subtitle: 'No te estoy contando una teoría para dentro de diez años: la estás usando ahora mismo',
        mediaType: 'video',
        readTime: '2 min',
        dropCap: true,
        lead: 'La mejor manera de demostrar que otro formato de lectura es posible consiste en construirlo y ponerlo en tus manos.',
        paragraphs: [
          'La ventana emergente por la que estás navegando ahora mismo —con su índice vivo a la izquierda, su resumen contextual y su escenario capaz de alternar prosa, secuencias de vídeo, audio sincronizado y galerías ampliables— es un anticipo directo de esa filosofía.',
          'El objetivo final no es destruir el hábito de leer, sino rescatarlo del aburrimiento burocrático y devolverle la electricidad de cuando abrías un libro ilustrado por primera vez.',
        ],
        highlightBox: {
          label: 'FILOSOFÍA PRÁCTICA',
          text: 'Menos mesas redondas sobre «la crisis de la lectura» y más crear formatos que den ganas de quedarse hasta las tantas.',
        },
        video: {
          title: 'CAPAS DE INMERSIÓN · ARQUITECTURA DE LECTURA',
          subtitle: 'Cómo se combinan los lenguajes dentro de un ejemplar vivo',
          durationLabel: '00:18 · DEMO',
          frames: [
            {
              src: '/images/boke-noir-hero.webp',
              tag: 'CAPA 01 · ATMÓSFERA Y PUESTA EN ESCENA',
              timecode: '00:00:04:00',
              subtitle: '«El lector entra en un espacio con luz, textura y tono propios antes de leer la primera línea.»',
            },
            {
              src: '/images/sota-corazones.webp',
              tag: 'CAPA 02 · PROSA Y TIPOGRAFÍA DE PRECISIÓN',
              timecode: '00:00:10:00',
              subtitle: '«Capitulares, citas destacadas, control de cuerpo de letra y ritmo visual pensado para no cansar la vista.»',
            },
            {
              src: '/images/pequena-fenicia.webp',
              tag: 'CAPA 03 · EXPEDIENTES Y MULTIMEDIA AL MARGEN',
              timecode: '00:00:16:00',
              subtitle: '«Imagen, sonido y pruebas del caso integrados orgánicamente sin romper la concentración.»',
            },
          ],
        },
      },
    ],
  },

  'capsule-lab-ingenieria': {
    id: 'capsule-lab-ingenieria',
    issueNumber: 'LABORATORIO #03 · CÓDIGO & PROSA',
    magazineHeader: 'EL LABORATORIO · ARQUITECTURA MENTAL',
    dateLabel: 'SINTAXIS · LÓGICA · SUSPENSE',
    title: 'INGENIERÍA NARRATIVA',
    subtitle:
      'Cuando programar el código de un sistema y escaletar una trama criminal resultan ser exactamente el mismo oficio.',
    coverImage: '/images/pequena-fenicia.webp',
    coverCaption: 'Ingeniería Narrativa: un agujero de guion en el capítulo ocho es exactamente igual que un bug en producción.',
    coverHighlights: [],
    skipCover: true,
    editorNote: {
      title: 'LOS DOS LADOS DEL MISMO CEREBRO',
      author: 'Uriel Montero Seijas',
      role: 'Escritor y programador',
      text: 'Durante años nos hicieron creer que la gente de letras y la gente de código pertenecían a especies incompatibles. En realidad, escribir una novela de intriga sin cabos sueltos y diseñar la arquitectura de un software complejo exigen la misma obsesión por la causa, el efecto y la elegancia estructural.',
      sealText: 'ARQUITECTURA DUAL',
    },
    pages: [
      {
        id: 'lab-ingenieria-paralelismo',
        pageNumber: 1,
        chapterCode: 'PARALELISMO · SINTAXIS Y ESTADO',
        title: 'DEPURAR UNA TRAMA COMO QUIEN DEPURA UN SISTEMA',
        subtitle: 'Variables ocultas, gestión de memoria del lector y prohibición de parches de última hora',
        mediaType: 'animation',
        readTime: '2 min',
        dropCap: true,
        lead: 'Una novela negra es una máquina de estados: cada escena modifica lo que sabe el lector, lo que teme el protagonista y lo que oculta el sospechoso.',
        paragraphs: [
          'Cuando programo una aplicación o un motor como ShowReader, pienso como un narrador: ¿qué siente el usuario al abrir esta puerta?, ¿dónde está la fricción innecesaria?, ¿cómo hago que la transición sea invisible?',
          'Y cuando escaleto una novela, pienso como un ingeniero de sistemas: rastreo las dependencias entre capítulos, verifico que ninguna pista aparezca por arte de magia (*deus ex machina*) y me aseguro de que cada pieza sembrada en el acto uno tenga su retorno exacto en el clímax.',
        ],
        highlightBox: {
          label: 'EQUIVALENCIA TÉCNICA',
          text: 'Un «deus ex machina» en literatura es el equivalente exacto a meter un parche chapucero en el código cinco minutos antes de salir a producción.',
        },
        animation: {
          kicker: 'DOBLE OFICIO · LA MISMA LÓGICA',
          title: 'CÓDIGO DE SOFTWARE VS. ESCALETA CRIMINAL',
          bars: [
            {
              label: 'Arquitectura modular (componentes / tramas que encajan sin fisuras)',
              value: 98,
              note: 'ESTRUCTURA PURA',
              tone: 'gold',
            },
            {
              label: 'Gestión de información (qué datos son públicos y cuáles privados)',
              value: 96,
              note: 'SUSPENSE / ENCAPSULACIÓN',
              tone: 'cyan',
            },
            {
              label: 'Obsesión por el rendimiento (cero líneas muertas que ralenticen)',
              value: 94,
              note: 'OPTIMIZACIÓN',
              tone: 'gold',
            },
            {
              label: 'Frontera artificial entre «ciencias» y «letras»',
              value: 0,
              note: 'ABOLIDA',
              tone: 'muted',
            },
          ],
          comparison: {
            leftTitle: 'EN EL CÓDIGO DE UN SISTEMA',
            leftItems: [
              'Si una variable global queda suelta, el programa revienta en el momento más inesperado',
              'Refactorizar consiste en decir lo mismo con la mitad de líneas y el doble de claridad',
              'La mejor interfaz es la que se entiende sin leer un manual de instrucciones',
            ],
            rightTitle: 'EN EL MANUSCRITO DE UN THRILLER',
            rightItems: [
              'Si una motivación psicológica no está sembrada antes, el giro final no se lo cree nadie',
              'Reescribir consiste en podar tres párrafos tibios para dejar una sola frase letal',
              'La mejor exposición es la que el lector absorbe en plena acción sin notar que le explican nada',
            ],
          },
          stampText: 'INGENIERÍA NARRATIVA · PRECISIÓN QUIRÚRGICA',
        },
      },
      {
        id: 'lab-ingenieria-independencia',
        pageNumber: 2,
        chapterCode: 'AUTONOMÍA · SOBERANÍA TÉCNICA',
        title: 'POR QUÉ PROGRAMO MIS PROPIAS PLATAFORMAS',
        subtitle: 'No depender de plantillas ajenas para construir el escenario donde viven mis libros',
        mediaType: 'image',
        readTime: '2 min',
        dropCap: true,
        lead: 'El escritor que domina también la herramienta tecnológica deja de pedir permiso para que sus ideas existan.',
        paragraphs: [
          'Este portal web, el mapa interactivo de Boke Noir, las líneas de tiempo de Mil Vueltas y el propio visor ShowReader no son plantillas compradas en un escaparate: son desarrollos diseñados a medida para que continente y contenido hablen el mismo idioma estético.',
        ],
        highlightBox: {
          label: 'VENTAJA COMPETITIVA',
          text: 'Cuando se me ocurre una nueva forma de contar una historia a las diez de la mañana, a las seis de la tarde ya está programada y funcionando en pantalla.',
        },
        gallery: [
          {
            src: '/images/pequena-fenicia.webp',
            tag: 'MAPAS DE TRAMA · ARQUITECTURA DE DATOS',
            caption: 'Cruzar geografías reales, árboles de relaciones y cronologías criminales en una misma interfaz.',
          },
          {
            src: '/images/boke-noir-hero.webp',
            tag: 'DISEÑO DE EXPERIENCIA · NOIR INTERACTIVO',
            caption: 'Cada píxel, sombra y transición del portal responde al tono de las novelas.',
          },
        ],
      },
    ],
  },

  'capsule-lab-experimentos': {
    id: 'capsule-lab-experimentos',
    issueNumber: 'LABORATORIO #04 · PROTOTIPOS VIVOS',
    magazineHeader: 'EL LABORATORIO · MESA DE PRUEBAS',
    dateLabel: 'AUDIO GENERATIVO · MUNDOS EN DESARROLLO',
    title: 'EXPERIMENTOS EN CURSO',
    subtitle:
      'Lo que se está cociendo ahora mismo en la trastienda: bandas sonoras reactivas, expedientes interactivos y nuevos universos en fase de prueba.',
    coverImage: '/images/autor-fama/avaratar-planeta-bokeron.jpg',
    coverCaption: 'Experimentos en Curso: prototipos que hoy parecen una locura y mañana serán el formato estándar de la casa.',
    coverHighlights: [],
    skipCover: true,
    editorNote: {
      title: 'LA PUERTA DEL TALLER ENTREABIERTA',
      author: 'Uriel Montero Seijas',
      role: 'Autor',
      text: 'Un laboratorio de verdad siempre tiene cables por el suelo y prototipos echando chispas en la mesa del fondo. Aquí reúno las líneas de experimentación que van alimentando las próximas entregas del portal y de ShowReader.',
      sealText: 'I+D NARRATIVO · EN VIVO',
    },
    pages: [
      {
        id: 'lab-experimentos-audio-reactivo',
        pageNumber: 1,
        chapterCode: 'PROTOTIPO 01 · SONIDO & LECTURA',
        title: 'PAISAJES SONOROS Y VOCES DE ARCHIVO',
        subtitle: 'Cómo suena una novela cuando cada capítulo tiene su propia frecuencia nocturna',
        mediaType: 'audio',
        readTime: '3 min',
        dropCap: true,
        lead: 'El cine descubrió hace casi un siglo que el 50% de la emoción de una escena entra por el oído. La literatura digital estaba tardando demasiado en enterarse.',
        paragraphs: [
          'Uno de los experimentos centrales del laboratorio consiste en acompañar los textos con piezas sonoras diegéticas: grabaciones de interrogatorios, notas de voz de los propios personajes, ambientes de puerto nocturno o temas musicales compuestos específicamente para el ritmo de un capítulo.',
          'Puedes probar el reproductor de frecuencia en la columna izquierda para ver cómo el texto transcrito se ilumina en sincronía con la línea de tiempo.',
        ],
        highlightBox: {
          label: 'CONTROL SIEMPRE DEL LECTOR',
          text: 'El sonido en mis formatos nunca es intrusivo: se activa cuando tú quieres abrir el canal y se apaga con un clic si prefieres el silencio absoluto.',
        },
        audio: {
          title: 'FRECUENCIA EXPERIMENTAL #09 · LABORATORio NOCTURNO',
          subtitle: 'Prueba de sincronía entre bitácora hablada y lectura en pantalla',
          durationLabel: '00:45',
          durationSeconds: 45,
          transcript: [
            {
              time: '00:00',
              speaker: 'SISTEMA · REGISTRO DE PRUEBA',
              line: 'Iniciando secuencia de sincronía texto-audio. Canal limpio. Frecuencia modulada para lectura nocturna.',
            },
            {
              time: '00:11',
              speaker: 'URIEL (BITÁCORA DE TALLER)',
              line: '«La idea es sencilla: que puedas estar leyendo un capítulo en el tren, pulsar un icono y escuchar exactamente la cinta que el detective acaba de meter en el reproductor del coche.»',
            },
            {
              time: '00:25',
              speaker: 'URIEL (BITÁCORA DE TALLER)',
              line: '«O cambiar al modo voz en cualquier párrafo sin perder el punto exacto de la página donde llevabas la vista.»',
            },
            {
              time: '00:36',
              speaker: 'SISTEMA · CIERRE',
              line: 'Prototipo verificado e integrado en el motor ShowReader v1.0.',
            },
          ],
        },
      },
      {
        id: 'lab-experimentos-proximos-mundos',
        pageNumber: 2,
        chapterCode: 'PROTOTIPO 02 · HORIZONTE TRANSMEDIA',
        title: 'DE HEAVENSCAPERS A LOS DOSSIERES FORENSES',
        subtitle: 'Nuevas fronteras donde la ciencia ficción, el noir y el documento interactivo se dan la mano',
        mediaType: 'video',
        readTime: '2 min',
        dropCap: true,
        lead: 'Cada proyecto nuevo me sirve como banco de pruebas para forzar un poco más las costuras del formato.',
        paragraphs: [
          'Desde la ciencia ficción de rascacielos infinitos de «Heavenscapers» hasta los expedientes policiales navegables del universo Boke Noir y las crónicas de «Anda’sulía», el laboratorio nunca cierra por vacaciones.',
        ],
        highlightBox: {
          label: 'PRÓXIMOS LANZAMIENTOS',
          text: 'Nuevos ejemplares interactivos e integración progresiva del catálogo completo en ShowReader.',
        },
        video: {
          title: 'BANCO DE PRUEBAS · PRÓXIMAS FRONTERAS',
          subtitle: 'Secuencia de prototipos visuales y universos en expansión',
          durationLabel: '00:20 · LAB',
          frames: [
            {
              src: '/images/boke-noir-hero.webp',
              tag: 'EXPEDIENTES INTERACTIVOS · BOKE NOIR',
              timecode: '00:00:05:00',
              subtitle: '«Cruzar la lectura de las novelas con el mapa vivo de lugares, empresas ficticias y pistas en la Costa del Sol.»',
            },
            {
              src: '/images/autor-fama/avaratar-planeta-bokeron.jpg',
              tag: 'MICROFICCIÓN MULTIMEDIA · ANDA’SULÍA',
              timecode: '00:00:12:00',
              subtitle: '«Series de bolsillo donde el guion, el diseño de criaturas y la sátira avanzan al mismo compás.»',
            },
            {
              src: '/images/pequena-fenicia.webp',
              tag: 'MOTOR SHOWREADER · EVOLUCIÓN CONTINUA',
              timecode: '00:00:18:00',
              subtitle: '«Nuevas capas de lectura inmersiva para demostrar que la literatura apenas está empezando su segunda vida.»',
            },
          ],
        },
      },
    ],
  },
};

// =============================================================================
// REVISTAS ASOCIADAS DE LAS SECCIONES 02, 03 Y 04 (CAJA DERECHA CON PORTADA)
// =============================================================================

export const MANUAL_MALA_SOMBRA_ISSUE: ReaderIssue = {
  id: 'ejemplar-manual-mala-sombra',
  issueNumber: 'EJEMPLAR #02 · CUADERNO DE TALLER',
  magazineHeader: 'BOKE NOIR MAGAZINE · EL OFICIO POR DENTRO',
  dateLabel: 'MESA DE AUTOPSIA LITERARIA · MÉTODO Y MALA SOMBRA',
  title: 'MANUAL DE MALA SOMBRA',
  subtitle:
    'La literatura no es terapia; es emboscada. Cuatro lecciones de carpintería criminal sobre cómo meter a gente decente en líos irresolubles, podar adjetivos y afilar diálogos.',
  coverImage: '/images/reglas-noche-optimized.webp',
  coverCaption:
    'Ejemplar #02 («Manual de Mala Sombra»): cuaderno de taller sobre la física de la mentira, el montaje en seco y la ironía antes del disparo.',
  coverHighlights: [
    'LA FÍSICA DE LA MENTIRA: Por qué un error a las tres exige tres delitos antes de cenar',
    'ANATOMÍA DEL SUBTEXTO: Cómo lograr que nadie diga nunca lo que realmente piensa',
    'SANGRE Y HUMOR NEGRO: Por qué la risa canalla multiplica el golpe dramático',
    'MATAR EL ABURRIMIENTO: Reglas de montaje para arrancar el capítulo uno en frío',
  ],
  editorNote: {
    title: 'ADVERTENCIA DEL TALLER DE CARPINTERÍA',
    author: 'Uriel Montero Seijas',
    role: 'Escritor y guionista',
    text: 'No creo en las musas ni en esperar a que baje la inspiración mirando el mar con una taza de té. Escribir ficción criminal es un oficio de precisión mecánica y mala intención calculada.',
    sealText: 'MÉTODO DE TALLER · SIN ANESTESIA',
  },
  pages: [
    {
      id: 'manual-fisica-mentira',
      pageNumber: 1,
      chapterCode: 'CAPÍTULO I · MECÁNICA DEL CONFLICTO',
      title: 'LA FÍSICA DE LA MENTIRA',
      subtitle: 'Cómo una mala decisión a las tres de la tarde exige tres delitos más antes de la medianoche',
      mediaType: 'animation',
      readTime: '3 min',
      dropCap: true,
      lead: 'La historia nunca empieza cuando aparece el cadáver; empieza cuando alguien intenta esconder la primera mancha en la alfombra.',
      paragraphs: [
        'En los manuales académicos te hablan del «viaje del héroe». En la novela negra mediterránea lo que funciona es el «deslizamiento del culpable»: el proceso implacable por el que una persona normal toma un atajo ilegal creyendo que controla las variables.',
        'Una vez que el personaje cruza esa frontera, aplico una ley física sencilla: toda mentira necesita energía externa para mantenerse en pie. Al final del primer acto el protagonista miente para ganar dinero; al final del segundo miente para no ir a la cárcel; en el tercero miente simplemente para seguir respirando.',
      ],
      highlightBox: {
        label: 'REGLA DE CARPINTERÍA #01',
        text: '«Nunca rescues a un personaje con una casualidad afortunada; si se ha metido en el barro, haz que el rescate le cueste el doble que la deuda original.»',
      },
      animation: {
        kicker: 'TERMÓMETRO DE PRESIÓN · ESCALADA DEL DELITO',
        title: 'LA CURVA DE COMBUSTIÓN DE UNA TRAMA',
        bars: [
          {
            label: 'Tentación inicial (el atajo que parecía limpio y rápido)',
            value: 100,
            note: 'ACTO I',
            tone: 'gold',
          },
          {
            label: 'Multiplicación de testigos y cabos sueltos',
            value: 94,
            note: 'ACTO II · PRESIÓN',
            tone: 'cyan',
          },
          {
            label: 'Traición interna cuando el barco empieza a hundirse',
            value: 96,
            note: 'CLÍMAX',
            tone: 'gold',
          },
          {
            label: 'Moralejas edificantes de libro de autoayuda',
            value: 0,
            note: 'ERRADICADO',
            tone: 'muted',
          },
        ],
        comparison: {
          leftTitle: 'TRAMA DE MISTERIO CLÁSICA',
          leftItems: [
            'Un detective externo reconstruye fríamente un puzle del pasado',
            'El orden moral se restaura por completo al descubrir al culpable',
            'Los inocentes duermen tranquilos cuando se cierra el expediente',
          ],
          rightTitle: 'TRAMA DE MALA SOMBRA',
          rightItems: [
            'Vivimos el delito en tiempo real desde dentro del incendio',
            'Nadie tiene las manos completamente limpias cuando llega la policía',
            'La verdad oficial que se publica en prensa siempre es otra mentira pactada',
          ],
        },
        stampText: 'FÍSICA DEL DELITO · TORNO MECÁNICO',
      },
    },
    {
      id: 'manual-anatomia-dialogo',
      pageNumber: 2,
      chapterCode: 'CAPÍTULO II · DISECCIÓN DEL DIÁLOGO',
      title: 'ANATOMÍA DE UN DIÁLOGO CON VENENO',
      subtitle: 'Por qué las mejores réplicas son las que contestan a una amenaza hablando del clima',
      mediaType: 'image',
      readTime: '3 min',
      dropCap: true,
      lead: 'Cuando dos personas que se odian o se temen se sientan a la misma mesa, el diálogo real ocurre en los silencios y en los objetos que tocan.',
      paragraphs: [
        'Huyo como de la peste de los diálogos informativos donde los personajes parecen leer Wikipedia en voz alta para que el lector no se pierda. En mis páginas, hablar es una continuación de la pelea por otros medios.',
        'La técnica consiste en apoyar la escena en una acción física trivial —encender un cigarrillo que no prende, limpiar unas gafas de sol, discutir la cuenta de un restaurante— mientras por debajo se decide quién va a traicionar a quién.',
      ],
      highlightBox: {
        label: 'REGLA DE CARPINTERÍA #02',
        text: 'Si el diálogo funciona quitándole todos los adverbios («dijo furiosamente», «respondió con tristeza»), entonces la réplica tiene músculo propio.',
      },
      gallery: [
        {
          src: '/images/char-femme.jpg',
          tag: 'SUBTEXTO ACTIVO · LA MIRADA',
          caption: 'Decir «me alegro mucho por ti» de tal manera que el interlocutor revise los frenos de su coche antes de arrancar.',
        },
        {
          src: '/images/char-boss.jpg',
          tag: 'CORTESÍA LETAL · EL ANFITRIÓN',
          caption: 'En las altas esferas de la costa, cuanto más educado es el tono de voz, más definitiva es la sentencia.',
        },
        {
          src: '/images/char-informant.jpg',
          tag: 'ECONOMÍA VERBAL · LA BARRA',
          caption: 'Medir las sílabas porque cada palabra de más tiene un recargo en efectivo.',
        },
      ],
    },
    {
      id: 'manual-humor-sangre',
      pageNumber: 3,
      chapterCode: 'CAPÍTULO III · AUDIO DE TALLER',
      title: 'POR QUÉ EL HUMOR NEGRO HACE QUE LA SANGRE PAREZCA MÁS ROJA',
      subtitle: 'La ironía mediterránea como anestesia engañosa antes del mazazo dramático',
      mediaType: 'audio',
      readTime: '3 min',
      dropCap: true,
      lead: 'Si todo es oscuro durante trescientas páginas, el ojo se acostumbra a la penumbra y deja de sentir miedo. Hace falta un fogonazo de risa para que la sombra posterior ciegue.',
      paragraphs: [
        'La mala sombra malagueña y mediterránea es un instrumento de precisión narrativa. Nos permite reírnos de la pomposidad de los corruptos, de las excusas patéticas de los criminales de medio pelo y del absurdo cotidiano.',
        'Escucha la nota de taller en el reproductor izquierdo sobre cómo calibrar ese cambio de temperatura en mitad de un capítulo.',
      ],
      highlightBox: {
        label: 'REGLA DE CARPINTERÍA #03',
        text: 'Nunca hagas un chiste que destruya la verosimilitud del peligro; haz que el humor nazca del propio pánico o del cinismo del personaje.',
      },
      audio: {
        title: 'NOTA DE TALLER #02 · EL CAMBIO DE TEMPERATURA',
        subtitle: 'Grabación de escritorio · Cómo alternar sarcasmo y violencia seca',
        durationLabel: '00:44',
        durationSeconds: 44,
        transcript: [
          {
            time: '00:00',
            speaker: 'URIEL (APUNTE DE VOZ)',
            line: '«Piensa en las mejores escenas de Tarantino o de los hermanos Coen: primero te hacen reír con una discusión absurda sobre propinas o hamburguesas...»',
          },
          {
            time: '00:12',
            speaker: 'URIEL (APUNTE DE VOZ)',
            line: '«...y tres segundos después, cuando el espectador aún tiene la sonrisa en la cara, estalla la tragedia sin música de violines que te avise.»',
          },
          {
            time: '00:25',
            speaker: 'URIEL (APUNTE DE VOZ)',
            line: '«Eso es exactamente lo que busco en la prosa: que el lector pase de la carcajada torcida al nudo en el estómago en el mismo párrafo.»',
          },
          {
            time: '00:37',
            speaker: 'URIEL (APUNTE DE VOZ)',
            line: '«En la Costa del Sol el crimen lleva gafas de marca y camisa de lino; sería absurdo contarlo con cara de funeral vikingo.»',
          },
        ],
      },
    },
    {
      id: 'manual-capitulo-uno',
      pageNumber: 4,
      chapterCode: 'CAPÍTULO IV · SECUENCIA DE ARRANQUE',
      title: 'CÓMO MATAR EL ABURRIMIENTO EN EL CAPÍTULO UNO',
      subtitle: 'Prohibido empezar con el despertador sonando o describiendo las nubes durante cuatro páginas',
      mediaType: 'video',
      readTime: '3 min',
      dropCap: true,
      lead: 'La primera página de una novela no es un calentamiento articular para el autor: es una promesa de sangre o misterio que debes cumplir de inmediato.',
      paragraphs: [
        'Cuando abro un manuscrito propio para revisarlo, la primera pregunta que me hago es si la historia podría empezar tres páginas más tarde. Nueve de cada diez veces, la respuesta es sí: fuera preámbulos tibios, fuera árbol genealógico y directo a la anomalía.',
      ],
      highlightBox: {
        label: 'REGLA DE CARPINTERÍA #04',
        text: 'En las primeras veinte líneas el lector ya tiene que saber quién tiene un problema, qué huele a podrido en la habitación y cuál es la voz que se lo está contando.',
      },
      video: {
        title: 'SECUENCIA DE APERTURA · TRES GOLPES DE ARRANQUE',
        subtitle: 'Cómo se clava el anzuelo en los primeros compases de un relato',
        durationLabel: '00:20 · TALLER',
        frames: [
          {
            src: '/images/reglas-noche-optimized.webp',
            tag: 'GOLPE 1 · LA ANOMALÍA INMEDIATA',
            timecode: '00:00:05:00',
            subtitle: '«Colocar al personaje en mitad de una situación que rompe su rutina antes del tercer párrafo.»',
          },
          {
            src: '/images/sota-corazones.webp',
            tag: 'GOLPE 2 · EL DETALLE SENSORIAL EXACTO',
            timecode: '00:00:11:00',
            subtitle: '«No describas toda la ciudad: elige el olor a salitre mezclado con gasoil y el brillo de un reloj falso.»',
          },
          {
            src: '/images/pequena-fenicia.webp',
            tag: 'GOLPE 3 · LA PREGUNTA INCÓMODA',
            timecode: '00:00:17:00',
            subtitle: '«Cerrar la primera escena con una deuda o un secreto que obligue al lector a cancelar sus planes de esa noche.»',
          },
        ],
      },
    },
  ],
};

export const ARCHIVO_RODAJE_ISSUE: ReaderIssue = {
  id: 'ejemplar-archivo-rodaje',
  issueNumber: 'EJEMPLAR #03 · BIBLIAS & DESARROLLO',
  magazineHeader: 'BOKE NOIR MAGAZINE · UNIVERSOS Y PANTALLA',
  dateLabel: 'NOVELA · CINE · MICRODRAMA SERIADO',
  title: 'EL ARCHIVO DE RODAJE',
  subtitle:
    'Si una historia cabe en un solo contenedor estático, es que le falta ambición. Dossier de novelas independientes, biblias de producción y desgloses audiovisuales.',
  coverImage: '/images/autor-fama/avaratar-uriel-sheet.jpg',
  coverCaption:
    'Ejemplar #03 («El Archivo de Rodaje»): de las fortalezas góticas de «Siete noches en el castillo» a los model sheets de Wētā FX para los 100 microepisodios de Anda’sulía.',
  coverHighlights: [
    'CANON INDEPENDIENTE: «Siete noches en el castillo» y «La bestia»',
    'BIBLIA DE PRODUCCIÓN: Cómo se diseña una serie de 100 microepisodios',
    'DE LA PÁGINA AL PLANO: Mutación de una escena literaria en guion técnico',
    'SALA DE LECTURA: Dirección de ritmo, silencios y réplicas para actores',
  ],
  editorNote: {
    title: 'HISTORIAS DISEÑADAS PARA MUTAR',
    author: 'Uriel Montero Seijas',
    role: 'Escritor y guionista',
    text: 'Para mí no existe un muro fronterizo entre escribir una novela y diseñar una serie o una película. Son distintas cámaras apuntando a la misma obsesión: atrapar al espectador y no soltarlo hasta los títulos de crédito.',
    sealText: 'FACTORÍA NARRATIVA · MULTIFORMATO',
  },
  pages: [
    {
      id: 'rodaje-canon-independiente',
      pageNumber: 1,
      chapterCode: 'CAPÍTULO I · NOVELAS FUERA DE SERIE',
      title: 'CASTILLOS CERRADOS Y BESTIAS INTERIORES',
      subtitle: '«Siete noches en el castillo» y «La bestia»: cuando el suspense pide alejarse de la costa',
      mediaType: 'image',
      readTime: '3 min',
      dropCap: true,
      lead: 'Hay historias que necesitan el sol corrupto de Marbella y otras que exigen tormenta, piedra fría y puertas cerradas con llave por dentro.',
      paragraphs: [
        'Mi catálogo de novelas independientes nace del placer de explorar otros subgéneros del suspense sin ataduras de continuidad. En «Siete noches en el castillo» propongo un juego de tensión gótica y psicológica donde cada velada desnuda una traición oculta entre los invitados.',
        'Por su parte, «La bestia» se adentra en el terreno del thriller más feroz y primitivo, explorando hasta dónde resiste la máscara civilizada cuando el miedo llama a la puerta.',
      ],
      highlightBox: {
        label: 'VOCACIÓN CINEMATOGRÁFICA',
        text: 'Ambas obras están construidas con unidad de espacio y tensión creciente, listas tanto para el lector voraz como para su adaptación a pantalla.',
      },
      gallery: [
        {
          src: '/images/siete-noches.webp',
          tag: 'SIETE NOCHES EN EL CASTILLO · SUSPENSE GÓTICO',
          caption: 'Siete veladas de aislamiento, secretos inconfesables y una atmósfera donde nadie es quien dice ser.',
        },
        {
          src: '/images/la-bestia.webp',
          tag: 'LA BESTIA · THRILLER PSICOLÓGICO',
          caption: 'Una cacería a contrarreloj donde la frontera entre el cazador y la presa se borra en la oscuridad.',
        },
      ],
    },
    {
      id: 'rodaje-biblia-andasulia',
      pageNumber: 2,
      chapterCode: 'CAPÍTULO II · PRODUCCIÓN MICRODRAMA',
      title: "THE ANDASU'LIAN CHRONICLES: LA BIBLIA POR DENTRO",
      subtitle: 'Ingeniería de una sátira sci-fi de 100 capítulos verticales: fichas anatómicas, vestuario y folclore intergaláctico',
      mediaType: 'video',
      readTime: '4 min',
      dropCap: true,
      lead: 'Cruzar «Avatar», «El Planeta de los Simios» y «Oliver y Benji» con la idiosincrasia andaluza exigía una biblia visual tan rigurosa como delirante.',
      paragraphs: [
        'Para que una parodia funcione a pleno rendimiento, el mundo que la sostiene tiene que tomarse su propio diseño muy en serio. Por eso desarrollé hojas de modelo (*model sheets*) completas para cada personaje: desde la anatomía bioluminiscente de Uri’el con camisa hawaiana táctica y cola bífida, hasta el equipamiento de periodista infiltrada de E’va y la peculiar fisiología sin pantalones de Los Na’bo.',
        'En el proyector izquierdo puedes recorrer las fichas de producción y el arco del Gran Derbi entre Los Boke’rone y Los Musho Beti’eh.',
      ],
      highlightBox: {
        label: 'FORMATO 100 MICROEPISODIOS',
        text: '10 bloques de 10 capítulos diseñados para consumo vertical con giros cada 60 segundos.',
      },
      video: {
        title: 'DOSSIER DE PRODUCCIÓN · WĒTĀ FX & ANDA’SULÍA',
        subtitle: 'Model sheets y escenas clave de la temporada 1',
        durationLabel: '00:26 · BIBLIA',
        frames: [
          {
            src: '/images/autor-fama/avaratar-uriel-sheet.jpg',
            tag: 'FICHA #01 · URI’EL (PROTAGONISTA)',
            timecode: '00:00:05:00',
            subtitle: '«Humano desubicado en cuerpo alienígena de tres metros: porte heroico y cero ganas de trabajar.»',
          },
          {
            src: '/images/autor-fama/eva-periodista-infiltrada.jpg',
            tag: 'FICHA #02 · E’VA (REPORTERA EN MI’HARMA SITY)',
            timecode: '00:00:11:00',
            subtitle: '«Periodista terrestre infiltrada que descubre al único habitante del planeta que no habla por proverbios.»',
          },
          {
            src: '/images/autor-fama/avaratar-malaga-cf.jpg',
            tag: 'FICHA #03 · LOS NA’BO (FISIOLOGÍA AUTÓCTONA)',
            timecode: '00:00:17:00',
            subtitle: '«Alérgicos a los pantalones por prescripción evolutiva y devotos del balón cuántico.»',
          },
          {
            src: '/images/autor-fama/derbi-bokeron-betis.jpg',
            tag: 'FICHA #04 · EL GRAN DERBI DE LA ROSALEDA FLOTANTE',
            timecode: '00:00:23:00',
            subtitle: '«Cien capítulos convergiendo en el partido definitivo por la paz interplanetaria.»',
          },
        ],
      },
    },
    {
      id: 'rodaje-novela-a-guion',
      pageNumber: 3,
      chapterCode: 'CAPÍTULO III · MUTACIÓN TÉCNICA',
      title: 'DE LA ESCENA LITERARIA AL GUION TÉCNICO',
      subtitle: 'Qué se conserva, qué se transforma y qué se sacrifica cuando una historia salta del libro a la cámara',
      mediaType: 'animation',
      readTime: '3 min',
      dropCap: true,
      lead: 'La novela tiene el monopolio del pensamiento interior; el cine tiene el monopolio del tiempo presente y del impacto simultáneo.',
      paragraphs: [
        'Cuando adapto una escena propia al formato de guion, no copio y pego los diálogos sobre un fondo bonito. Traduzco la psicología interna del párrafo en decisiones de puesta en escena: qué objeto mira el personaje antes de mentir, a qué distancia está de la puerta y qué sonido ambiente contradice sus palabras.',
      ],
      highlightBox: {
        label: 'LEY DE ADAPTACIÓN',
        text: 'Fidelidad al espíritu y a la tensión de la obra; libertad total para reinventar la mecánica visual de la secuencia.',
      },
      animation: {
        kicker: 'MESA DE ADAPTACIÓN · DOBLE LENGUAJE',
        title: 'TRADUCCIÓN DE PROSA A PANTALLA',
        bars: [
          {
            label: 'Tensión dramática y conflicto moral del personaje',
            value: 100,
            note: 'INTACTO EN AMBOS',
            tone: 'gold',
          },
          {
            label: 'Sustitución de monólogo interior por acción física visible',
            value: 96,
            note: 'REGLA DE CÁMARA',
            tone: 'cyan',
          },
          {
            label: 'Compresión temporal y ritmo de montaje entre escenas',
            value: 94,
            note: 'PULSO AUDIOVISUAL',
            tone: 'gold',
          },
          {
            label: 'Párrafos explicativos leídos por un narrador omnisciente aburrido',
            value: 0,
            note: 'ELIMINADO',
            tone: 'muted',
          },
        ],
        comparison: {
          leftTitle: 'EN LA PÁGINA DE LA NOVELA',
          leftItems: [
            'Podemos habitar la memoria y la paranoia interna del protagonista',
            'El ritmo lo marca la cadencia de la frase y la respiración del lector',
            'Una metáfora afilada puede resumir diez años de rencor en dos líneas',
          ],
          rightTitle: 'EN EL GUION DE RODAJE',
          rightItems: [
            'Todo lo que no sucede delante de la lente o en el sonido no existe',
            'El subtexto se apoya en la mirada del actor y en el silencio entre réplicas',
            'El espacio físico se convierte en un antagonista visual inmediato',
          ],
        },
        stampText: 'DOBLE OFICIO · LITERATURA Y CINE',
      },
    },
    {
      id: 'rodaje-sala-lectura',
      pageNumber: 4,
      chapterCode: 'CAPÍTULO IV · AUDIO DE DIRECCIÓN',
      title: 'LA PRUEBA DE LA MESA DE LECTURA',
      subtitle: 'Por qué ningún guion ni capítulo está terminado hasta que resiste ser dicho en voz alta',
      mediaType: 'audio',
      readTime: '2 min',
      dropCap: true,
      lead: 'El papel lo aguanta casi todo, pero la garganta de un actor detecta una frase falsa en medio segundo.',
      paragraphs: [
        'Someto tanto mis guiones como los diálogos de mis novelas a la misma prueba de fuego de las mesas de lectura (*table reads*): interpretarlos en voz alta midiendo las pausas, los cortes y las entradas a destiempo.',
      ],
      highlightBox: {
        label: 'APUNTE DE DIRECCIÓN',
        text: 'Si una réplica de tres líneas puede resolverse con una mirada y media frase, tacha las otras dos líneas y media.',
      },
      audio: {
        title: 'CINTA DE SALA #03 · NOTAS DE RITMO Y PAUSA',
        subtitle: 'Apunte sobre dirección de diálogo y tensión en escena',
        durationLabel: '00:40',
        durationSeconds: 40,
        transcript: [
          {
            time: '00:00',
            speaker: 'URIEL (DIRECCIÓN DE GUION)',
            line: '«Cuando escribes para actores o para un lector exigente, el enemigo número uno es la simetría: pregunta, respuesta, pregunta, respuesta.»',
          },
          {
            time: '00:12',
            speaker: 'URIEL (DIRECCIÓN DE GUION)',
            line: '«En la vida real la gente se pisa las frases, deja oraciones colgadas en el aire o tarda cinco segundos eternos en contestar porque está calculando el precio de la mentira.»',
          },
          {
            time: '00:26',
            speaker: 'URIEL (DIRECCIÓN DE GUION)',
            line: '«Ahí, en ese segundo de duda antes de abrir la boca, es donde entra la cámara y donde se gana la escena.»',
          },
        ],
      },
    },
  ],
};

export const FUSION_PIRAMIDES_ISSUE: ReaderIssue = {
  id: 'ejemplar-fusion-piramides',
  issueNumber: 'EJEMPLAR #04 · MANIFIESTO TÉCNICO',
  magazineHeader: 'BOKE NOIR MAGAZINE · EL LABORATORIO',
  dateLabel: 'CÓDIGO · INTELIGENCIA ARTIFICIAL · FICCIÓN VIVA',
  title: 'LA FUSIÓN DE LAS DOS PIRÁMIDES',
  subtitle:
    'Uso inteligencia artificial porque la estupidez natural ya está saturada. Cuando producir texto o código deja de costar esfuerzo mecánico, lo único que separa el oro de la chatarra es el criterio del autor.',
  coverImage: '/images/pequena-fenicia.webp',
  coverCaption:
    'Ejemplar #04 («La Fusión de las Dos Pirámides»): literatura negra y arquitectura de software unidas para dinamitar cincuenta años de pereza editorial.',
  coverHighlights: [
    'LA PIRÁMIDE INVERTIDA: El colapso del esfuerzo mecánico como mérito',
    'IA COMO EXOESQUELETO: Cómo dirigir máquinas sin perder un gramo de voz propia',
    'MOTOR SHOWREADER: Anatomía técnica de un libro que respira, se ve y se escucha',
    'RESISTENCIA ANALÓGICA: Programar desde el abismo digital sin pedir permiso',
  ],
  editorNote: {
    title: 'BIENVENIDO A LA TRINCHERA TECNOLÓGICA',
    author: 'Uriel Montero Seijas',
    role: 'Escritor y creador de ShowReader',
    text: 'Escribo novela negra bajo el sol de la Costa del Sol y programo sistemas para dinamitar el formato del libro electrónico tradicional. No son dos oficios distintos; son el mismo empeño por entender los mecanismos del engaño y la atención humana.',
    sealText: 'LABORATORIO I+D · FICCIÓN REACTIVA',
  },
  pages: [
    {
      id: 'piramides-inversion-talento',
      pageNumber: 1,
      chapterCode: 'CAPÍTULO I · LA TESIS CENTRAL',
      title: 'LA PIRÁMIDE INVERTIDA DEL TALENTO',
      subtitle: 'Por qué el terremoto de la IA no destruye al autor de verdad, sino al burócrata de la tecla',
      mediaType: 'animation',
      readTime: '3 min',
      dropCap: true,
      lead: 'Durante décadas confundimos la dificultad técnica de picar código o rellenar trescientas páginas con el talento creativo. Esa ilusión ha saltado por los aires.',
      paragraphs: [
        'Durante mucho tiempo, la literatura y el software vivieron en parcelas aisladas: el escritor fingía no saber nada de matemáticas y el programador creía que la sintaxis de una narración no tenía rigor algorítmico. Ambos estaban equivocados.',
        'Cuando una inteligencia artificial procesa millones de líneas en segundos, lo que colapsa no es el arte de contar historias, sino la mediocridad de quien solo aportaba horas de silla. La pirámide se ha invertido: hoy la ejecución bruta es barata; lo que vale oro es la mirada, el criterio moral y la arquitectura.',
      ],
      highlightBox: {
        label: 'LA PREGUNTA DECISIVA',
        text: '«La cuestión ya no es si una máquina puede generar prosa correcta; la cuestión es quién tiene algo que contar y quién se hace responsable de la sangre en el suelo.»',
      },
      animation: {
        kicker: 'INVERSIÓN DEL VALOR · ERA POST-MECÁNICA',
        title: 'QUÉ SUBE Y QUÉ SE HUNDE CON LA IA',
        bars: [
          {
            label: 'Criterio autoral, visión de conjunto y voz inconfundible',
            value: 100,
            note: 'VALOR SUPREMO',
            tone: 'gold',
          },
          {
            label: 'Capacidad de orquestar texto, imagen, código y sonido a la vez',
            value: 96,
            note: 'EL AUTOR TOTAL',
            tone: 'cyan',
          },
          {
            label: 'Rellenar páginas genéricas o picar código repetitivo sin alma',
            value: 5,
            note: 'COMMODITY',
            tone: 'muted',
          },
          {
            label: 'Llorar en tertulias esperando que prohíban las calculadoras',
            value: 0,
            note: 'INÚTIL',
            tone: 'muted',
          },
        ],
        comparison: {
          leftTitle: 'ANTES DE LA INVERSIÓN',
          leftItems: [
            'Barrera de entrada basada en la fuerza bruta y el tiempo mecánico',
            'El escritor dependía de diez intermediarios para ver su obra en otros formatos',
            'Separación estanca entre quien imagina la historia y quien programa el soporte',
          ],
          rightTitle: 'LA FUSIÓN DE LAS DOS PIRÁMIDES',
          rightItems: [
            'El valor reside al 100% en la audacia de la idea, el estilo y la dirección',
            'Un solo creador con criterio puede levantar novela, arte, audio y plataforma',
            'El código y la literatura se funden en un único artefacto narrativo',
          ],
        },
        stampText: 'PIRÁMIDE INVERTIDA · CRITERIO PURO',
      },
    },
    {
      id: 'piramides-exoesqueleto',
      pageNumber: 2,
      chapterCode: 'CAPÍTULO II · DIRECCIÓN DE ARTE Y FLUJO',
      title: 'IA COMO EXOESQUELETO, NO COMO NEGRO LITERARIO',
      subtitle: 'Cómo mantener el 100% de la escritura artesanal mientras multiplicas por diez la potencia visual y técnica',
      mediaType: 'image',
      readTime: '3 min',
      dropCap: true,
      lead: 'Usar inteligencia artificial para que escriba por ti es abdicar de lo más divertido del oficio; usarla para construir el teatro donde ocurre tu obra es pura soberanía.',
      paragraphs: [
        'En mi flujo de trabajo hay una frontera sagrada: cada frase, cada giro de guion y cada sarcasmo pasan por mi filtro humano y mis reglas de prosodia y subtexto. Jamás publico prosa automática.',
        'En cambio, utilizo los modelos generativos y de código como un exoesqueleto industrial: me permiten generar bancos de pruebas visuales, mantener la continuidad de personajes en *storyboards* complejos y programar interfaces interactivas a la velocidad del pensamiento.',
      ],
      highlightBox: {
        label: 'EL PROTOCOLO ANTI-SLOP',
        text: 'Cero clichés estadísticos, cero simetrías robóticas y dirección férrea en cada eslabón de la cadena.',
      },
      gallery: [
        {
          src: '/images/autor-fama/avaratar-uriel-sheet.jpg',
          tag: 'CONSISTENCIA VISUAL · HOJAS DE PERSONAJE',
          caption: 'Diseño técnico de personajes con control anatómico y de vestuario listo para narrativa secuencial.',
        },
        {
          src: '/images/autor-fama/midnight-mansion-cover.jpg',
          tag: 'DIRECCIÓN EDITORIAL · PORTADAS CONCEPTO',
          caption: 'Composición fotográfica satírica donde cada elemento del encuadre cuenta una historia.',
        },
      ],
    },
    {
      id: 'piramides-anatomia-showreader',
      pageNumber: 3,
      chapterCode: 'CAPÍTULO III · MOTOR SHOWREADER',
      title: 'ANATOMÍA DE UN LIBRO VIVO',
      subtitle: 'Por qué creé ShowReader para demostrar que una historia puede reaccionar a la respiración del lector',
      mediaType: 'video',
      readTime: '3 min',
      dropCap: true,
      lead: 'ShowReader nació como un experimento insurgente: comprobar qué ocurre cuando un libro deja de ser un bloque de cemento estático y se convierte en un escenario vivo.',
      paragraphs: [
        'La ficción interactiva adulta no consiste en elegir caminos infantiles («si abres la puerta roja ve a la página 40»). Consiste en modular la tensión dramática combinando la lectura profunda con capas de cine, sonido diegético y archivos desclasificados.',
        'En este mismo portal estás viendo los primeros módulos de ese motor en acción.',
      ],
      highlightBox: {
        label: 'ARQUITECTURA SHOWREADER',
        text: 'Doble hoja reactiva + sincronía texto/voz + proyector de secuencias + galería de pruebas.',
      },
      video: {
        title: 'ARQUITECTURA EN CAPAS · SHOWREADER ENGINE',
        subtitle: 'Tres pilares del contenedor narrativo de nueva generación',
        durationLabel: '00:21 · ENGINE',
        frames: [
          {
            src: '/images/boke-noir-hero.webp',
            tag: 'PILAR 1 · LECTURA EDITORIAL DE ALTA PRECISIÓN',
            timecode: '00:00:05:00',
            subtitle: '«Tipografía cuidada, control de escala y estructura de doble página con índice y resumen siempre visibles.»',
          },
          {
            src: '/images/reglas-noche-optimized.webp',
            tag: 'PILAR 2 · CINE Y SECUENCIA INTEGRADA',
            timecode: '00:00:12:00',
            subtitle: '«Transiciones calibradas y planos que acompañan el clímax del capítulo sin sacarte de la lectura.»',
          },
          {
            src: '/images/sota-corazones.webp',
            tag: 'PILAR 3 · SONIDO Y EXPEDIENTE INTERACTIVO',
            timecode: '00:00:18:00',
            subtitle: '«Cintas de audio con transcripción viva y documentos ampliables a pantalla completa.»',
          },
        ],
      },
    },
    {
      id: 'piramides-resistencia-analogica',
      pageNumber: 4,
      chapterCode: 'CAPÍTULO IV · BITÁCORA FINAL',
      title: 'RESISTENCIA ANALÓGICA DESDE EL ABISMO DIGITAL',
      subtitle: 'Apunte nocturno sobre por qué seguimos contando historias a pesar de todo',
      mediaType: 'audio',
      readTime: '2 min',
      dropCap: true,
      lead: 'Por muchas máquinas que inventemos, seguimos necesitando exactamente lo mismo que hace tres mil años alrededor de una hoguera: que alguien nos cuente una mentira tan bien armada que nos revele una verdad.',
      paragraphs: [
        'La tecnología es solo el amplificador; el latido sigue siendo humano, imperfecto y mortal. Lee despacio: aquí nadie regala finales felices, pero el viaje merece cada página.',
      ],
      highlightBox: {
        label: 'SELLO DE CIERRE',
        text: 'Bienvenido a la resistencia analógica programada desde el abismo digital.',
      },
      audio: {
        title: 'TRANSMISIÓN DE CIERRE · LABORATORIO CENTRAL',
        subtitle: 'Manifiesto sonoro · Uriel Montero Seijas',
        durationLabel: '00:38',
        durationSeconds: 38,
        transcript: [
          {
            time: '00:00',
            speaker: 'URIEL (VOZ EN OFF)',
            line: '«Al final del día, cuando apagas los monitores y cierras el editor de código, solo queda una pregunta encima de la mesa...»',
          },
          {
            time: '00:12',
            speaker: 'URIEL (VOZ EN OFF)',
            line: '«¿La historia que acabas de construir tiene pulso, tiene peligro y tiene alma, o es solo ruido bien empaquetado?»',
          },
          {
            time: '00:25',
            speaker: 'URIEL (VOZ EN OFF)',
            line: '«Mientras nos quede mala sombra para hacer esa pregunta, el oficio está a salvo. Pasa y lee.»',
          },
        ],
      },
    },
  ],
};

// Mapa maestro de Revistas Asociadas (Caja Derecha -> Reader con Portada) por id de sección
export const SECTION_READER_ISSUES: Record<string, ReaderIssue> = {
  autor: BIOGRAFIA_APOCRIFA_ISSUE,
  oficio: MANUAL_MALA_SOMBRA_ISSUE,
  universos: ARCHIVO_RODAJE_ISSUE,
  laboratorio: FUSION_PIRAMIDES_ISSUE,
};



