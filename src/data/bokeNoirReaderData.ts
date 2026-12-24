import type { ReaderIssue } from './autorReaderData';

// =============================================================================
// MÓDULO 2: BOKE NOIR (/mapa) · 4 REVISTAS ASOCIADAS (CON PORTADA)
// =============================================================================

export const BOKE_ESTILO_ISSUE: ReaderIssue = {
  id: 'boke-revista-estilo',
  issueNumber: 'BOKE NOIR #01 · MANIFIESTO DE ESTILO',
  magazineHeader: 'BOKE NOIR · CRIMEN A SOL Y SOMBRA',
  dateLabel: 'COSTA DEL SOL · IRONÍA Y PLOMO',
  title: 'MANIFIESTO DEL NOIR MEDITERRÁNEO',
  subtitle:
    'Por qué cambiamos la lluvia escandinava y los inspectores deprimidos por el sol de las dos de la tarde, la camisa de lino y la mala sombra malagueña.',
  coverImage: '/images/boke-noir-hero.webp',
  coverCaption:
    'Ejemplar #01 («Manifiesto del Noir Mediterráneo»): el delito bajo una luz que ciega y donde nadie pierde la sonrisa hasta que suena el disparo.',
  coverHighlights: [
    'LUZ QUE CIEGA: El sol como mejor escondite para el dinero negro',
    'HUMOR Y SANGRE: La ironía canalla como arma de precisión',
    'LA TRASTIENDA DEL TURISMO: Lo que no sale en los folletos de Marbella',
    'DECÁLOGO BOKE NOIR: Las leyes no escritas del callejón costero',
  ],
  editorNote: {
    title: 'CONTRA LA NIEBLA IMPORTADA',
    author: 'Uriel Montero Seijas',
    role: 'Creador de Boke Noir',
    text: 'Durante años pareció obligatorio escribir novela negra como si viviéramos en un fiordo a quince bajo cero. Boke Noir nace para devolverle al crimen su hábitat más implacable: una terraza frente al mar donde todo el mundo se conoce y nadie pregunta de dónde sale el efectivo.',
    sealText: 'NOIR MEDITERRÁNEO · DENOMINACIÓN DE ORIGEN',
  },
  pages: [
    {
      id: 'boke-estilo-sol-sombra',
      pageNumber: 1,
      chapterCode: 'CAPÍTULO I · CLIMATOLOGÍA CRIMINAL',
      title: 'POR QUÉ EL SOL DEL SUR OCULTA MEJOR QUE LA NIEBLA',
      subtitle: 'La paradoja estética de la Costa del Sol: cuanto más luminoso es el escaparate, más oscura es la trastienda',
      mediaType: 'animation',
      readTime: '3 min',
      dropCap: true,
      lead: 'En Escandinavia la oscuridad te avisa de que algo malo va a pasar. En el Mediterráneo te están arruinando la vida mientras te sirven un espeto con vistas al mar.',
      paragraphs: [
        'Boke Noir parte de una premisa estética y moral: la luz excesiva produce las sombras más duras. De Málaga a Sotogrande conviven en el mismo kilómetro cuadrado el jubilado extranjero, el camarero que hace horas dobles, el abogado que constituye veinte sociedades pantalla por semana y el narcotraficante con carné del club de golf.',
        'Esa fricción constante convierte el territorio en un polvorín narrativo. Aquí el crimen no lleva gabardina gris ni se esconde en callejones victorianos: lleva polo de marca, conduce un todoterreno de renting y patrocina torneos benéficos.',
      ],
      highlightBox: {
        label: 'AXIOMA DE BOKE NOIR',
        text: '«En la Costa del Sol nadie es culpable hasta que se queda sin liquidez para pagar la fianza.»',
      },
      animation: {
        kicker: 'CONTRASTE TÉRMICO · NÓRDICO VS. MEDITERRÁNEO',
        title: 'ADN ESTÉTICO DE BOKE NOIR',
        bars: [
          {
            label: 'Luz cegadora, salitre y lujo de fachada',
            value: 100,
            note: 'ESCENARIO REAL',
            tone: 'gold',
          },
          {
            label: 'Sarcasmo callejero y réplicas con doble fondo',
            value: 96,
            note: 'VOZ PROPIA',
            tone: 'cyan',
          },
          {
            label: 'Corrupción de guante blanco cruzada con asfalto',
            value: 94,
            note: 'TRAMA CENTRAL',
            tone: 'gold',
          },
          {
            label: 'Detectives nórdicos llorando frente a un radiador',
            value: 0,
            note: 'IMPORTACIÓN CERO',
            tone: 'muted',
          },
        ],
        comparison: {
          leftTitle: 'NOIR CONTINENTAL CLÁSICO',
          leftItems: [
            'Lluvia perpetua, abrigos largos y solemnidad existencial',
            'El crimen como anomalía monstruosa en una sociedad ordenada',
            'Silencios eternos y gravedad litúrgica en cada diálogo',
          ],
          rightTitle: 'BOKE NOIR (COSTA DEL SOL)',
          rightItems: [
            'Treinta grados a la sombra, gafas de sol y camisas de lino',
            'El delito como motor económico integrado en el paisaje turístico',
            'Guasa sureña, ritmo eléctrico y traiciones firmadas ante notario',
          ],
        },
        stampText: 'BOKE NOIR · CRIMEN A PLENO SOL',
      },
    },
    {
      id: 'boke-estilo-galeria-tono',
      pageNumber: 2,
      chapterCode: 'CAPÍTULO II · ATMÓSFERA VISUAL',
      title: 'SONRISAS DEMASIADO CARAS PARA SER INOCENTES',
      subtitle: 'Tres postales del universo Boke Noir donde la postal turística se agrieta',
      mediaType: 'image',
      readTime: '2 min',
      dropCap: true,
      lead: 'Cada portada y cada escena del canon están diseñadas para capturar el instante en que el paraíso vacacional enseña los dientes.',
      paragraphs: [
        'El tono irreverente de Boke Noir no significa que la sangre sea de broma. Significa que hasta en el momento más peligroso los personajes conservan esa ironía defensiva tan propia del sur.',
      ],
      highlightBox: {
        label: 'REGLA DE TONO',
        text: 'La violencia es seca y real; el discurso con el que los culpables intentan justificarla es pura comedia involuntaria.',
      },
      gallery: [
        {
          src: '/images/reglas-noche-optimized.webp',
          tag: 'LAS REGLAS DE LA NOCHE · EL CALLEJÓN',
          caption: 'Cuando ponen precio a tu cabeza y descubres que tus antiguos aliados ya han pedido presupuesto.',
        },
        {
          src: '/images/sota-corazones.webp',
          tag: 'LA SOTA DE CORAZONES · EL PASEO MARÍTIMO',
          caption: 'Un cadáver al amanecer con un naipe sobre el pecho mientras abren las primeras cafeterías de la playa.',
        },
        {
          src: '/images/pequena-fenicia.webp',
          tag: 'LA PEQUEÑA FENICIA · LAS RAÍCES',
          caption: 'Tres mil años comerciando, pactando y engañando en la misma orilla del mar.',
        },
      ],
    },
    {
      id: 'boke-estilo-audio-frecuencia',
      pageNumber: 3,
      chapterCode: 'CAPÍTULO III · SONIDO DE LA COSTA',
      title: 'EL OÍDO DEL CALLEJÓN',
      subtitle: 'Escucha cómo suena una noche cualquiera cuando cierran las terrazas para turistas',
      mediaType: 'audio',
      readTime: '2 min',
      dropCap: true,
      lead: 'Hay dos ciudades superpuestas en la misma franja de asfalto: la que se acuesta a las doce y la que empieza a facturar a la una.',
      paragraphs: [
        'En la grabación de archivo a la izquierda puedes escuchar la introducción sonora al universo Boke Noir.',
      ],
      highlightBox: {
        label: 'CLAVE ACÚSTICA',
        text: 'Mezclar el murmullo de las olas y el tintineo de las copas caras con el chasquido de un cerrojo.',
      },
      audio: {
        title: 'ARCHIVO SONORO #01 · BIENVENIDA A BOKE NOIR',
        subtitle: 'Bitácora nocturna · Paseo Marítimo de poniente (03:10 AM)',
        durationLabel: '00:42',
        durationSeconds: 42,
        transcript: [
          {
            time: '00:00',
            speaker: 'NARRADOR (VOZ EN OFF)',
            line: '«Lo que ocurre en la Costa del Sol se queda en la Costa del Sol... hasta que alguien tiene la mala idea de escribir una novela.»',
          },
          {
            time: '00:12',
            speaker: 'NARRADOR (VOZ EN OFF)',
            line: '«Aquí nadie levanta la voz en público. Los problemas de seis cifras se arreglan en voz baja, con vistas al puerto deportivo y pagando la ronda.»',
          },
          {
            time: '00:26',
            speaker: 'NARRADOR (VOZ EN OFF)',
            line: '«Pero si rascas un milímetro el estuco blanco de las villas, aparece el hormigón húmedo de siempre. Bienvenido a Boke Noir.»',
          },
        ],
      },
    },
  ],
};

export const BOKE_CANON_ISSUE: ReaderIssue = {
  id: 'boke-revista-canon',
  issueNumber: 'BOKE NOIR #02 · CATÁLOGO CONECTADO',
  magazineHeader: 'BOKE NOIR · EL CANON OFICIAL',
  dateLabel: 'ORDEN DE LECTURA · CONEXIONES SECRETAS',
  title: 'GUÍA DEL CANON BOKE NOIR',
  subtitle:
    'Un solo universo narrativo donde cada novela es independiente pero todas comparten el mismo mapa de cicatrices, empresas fantasma y personajes recurrentes.',
  coverImage: '/images/sota-corazones.webp',
  coverCaption:
    'Ejemplar #02 («Guía del Canon Boke Noir»): de «Las Reglas de la Noche» y «La Sota de Corazones» hasta «La Pequeña Fenicia».',
  coverHighlights: [
    'PUERTA DE ENTRADA: Por qué puedes empezar por cualquier volumen sin perderte',
    'LAS REGLAS DE LA NOCHE: El origen de la cacería a cincuenta mil euros la cabeza',
    'LA SOTA DE CORAZONES: Crímenes rituales bajo el sol del paseo marítimo',
    'LA PEQUEÑA FENICIA: El eslabón histórico y el crimen organizado moderno',
  ],
  ctaLink: {
    label: 'Explorar Obras y Extractos →',
    to: '/obras',
  },
  editorNote: {
    title: 'ARQUITECTURA DE VASOS COMUNICANTES',
    author: 'Uriel Montero Seijas',
    role: 'Autor',
    text: 'Diseñé Boke Noir para que cada libro funcione como un disparo limpio de principio a fin, pero dejando pasadizos subterráneos entre ellos. El lector atento descubrirá que un apellido mencionado de pasada en una novela es la clave maestra de la siguiente.',
    sealText: 'CANON UNIFICADO · LECTURA LIBRE',
  },
  pages: [
    {
      id: 'canon-secuencia-obras',
      pageNumber: 1,
      chapterCode: 'CAPÍTULO I · TRILOGÍA TRONCAL',
      title: 'TRES GOLPES EN LA MISMA MESA',
      subtitle: 'Recorrido visual por las novelas que levantan la columna vertebral de Boke Noir',
      mediaType: 'video',
      readTime: '3 min',
      dropCap: true,
      lead: 'Desde la persecución nocturna de un hombre con precio a su cabeza hasta los orígenes fenicios del contrabando en el estrecho.',
      paragraphs: [
        '«Las Reglas de la Noche» abre el fuego con una premisa de hierro: cinco años después de enterrar un secreto, alguien ofrece cincuenta mil euros por tu cabeza y todos los cazarrecompensas de la costa quieren cobrar.',
        '«La Sota de Corazones» eleva la apuesta con un asesino que deja naipes sobre el pecho de sus víctimas al amanecer, obligando al viejo inspector Ruiz y a nuestro protagonista a cruzar de nuevo sus caminos. Y «La Pequeña Fenicia» expande la escala hacia las raíces profundas del poder y el crimen organizado en el litoral.',
      ],
      highlightBox: {
        label: 'ORDEN RECOMENDADO',
        text: '1º Las Reglas de la Noche · 2º La Sota de Corazones · 3º La Pequeña Fenicia (aunque cada caso cierra su propia trama principal).',
      },
      video: {
        title: 'PROYECTOR DEL CANON · TRES ÉPOCAS DEL DELITO',
        subtitle: 'Secuencia de cubiertas y atmósferas de la serie Boke Noir',
        durationLabel: '00:21 · CANON',
        frames: [
          {
            src: '/images/reglas-noche-optimized.webp',
            tag: 'VOLUMEN I · LAS REGLAS DE LA NOCHE',
            timecode: '00:00:05:00',
            subtitle: '«Si quieres permanecer con vida, tendrás que romper todas tus reglas.»',
          },
          {
            src: '/images/sota-corazones.webp',
            tag: 'VOLUMEN II · LA SOTA DE CORAZONES',
            timecode: '00:00:12:00',
            subtitle: '«Las leyendas urbanas no dejan cadáveres en el paseo marítimo; los profesionales sí.»',
          },
          {
            src: '/images/pequena-fenicia.webp',
            tag: 'VOLUMEN III · LA PEQUEÑA FENICIA',
            timecode: '00:00:18:00',
            subtitle: '«Cuando entiendes quién fundó los puertos hace siglos, entiendes quién manda hoy en los despachos.»',
          },
        ],
      },
    },
    {
      id: 'canon-vasos-comunicantes',
      pageNumber: 2,
      chapterCode: 'CAPÍTULO II · EL EFECTO DOMINÓ',
      title: 'CÓMO SE ENLAZAN LAS TRAMAS ENTRE LIBROS',
      subtitle: 'La mecánica secreta que convierte una colección de novelas en un ecosistema vivo',
      mediaType: 'animation',
      readTime: '2 min',
      dropCap: true,
      lead: 'En la vida real un crimen nunca termina cuando el juez firma la sentencia: deja viudas, deudas, ascensos policiales y rencores que estallan tres años más tarde.',
      paragraphs: [
        'Eso es exactamente lo que ocurre entre los libros de Boke Noir. El vacío de poder que deja un capo caído en una novela es ocupado por un secundario ambicioso en la siguiente.',
      ],
      highlightBox: {
        label: 'RECOMPENSA AL LECTOR FIEL',
        text: 'Cuantos más títulos del canon lees, más capas de ironía y más guiños ocultos descubres en cada diálogo.',
      },
      animation: {
        kicker: 'INGENIERÍA DE CONTINUIDAD · RED BOKE NOIR',
        title: 'NIVELES DE CONEXIÓN ENTRE NOVELAS',
        bars: [
          {
            label: 'Autonomía de cada caso (principio y final cerrados por libro)',
            value: 100,
            note: 'LECTURA INDEPENDIENTE',
            tone: 'gold',
          },
          {
            label: 'Rotación de protagonistas y secundarios que suben de escalafón',
            value: 95,
            note: 'REPARTO CORAL',
            tone: 'cyan',
          },
          {
            label: 'Localizaciones, bufetes y clubes que reaparecen desde otros ángulos',
            value: 92,
            note: 'CIUDAD VIVA',
            tone: 'gold',
          },
          {
            label: 'Relleno infinito para estirar chicles sin resolver nada',
            value: 0,
            note: 'PROHIBIDO',
            tone: 'muted',
          },
        ],
        comparison: {
          leftTitle: 'SAGA POLICÍACA REPETITIVA',
          leftItems: [
            'El mismo inspector resuelve veinte casos idénticos sin envejecer ni cambiar',
            'El entorno vuelve a la casilla de salida al empezar cada volumen',
            'Los secundarios son meros comparsas sin evolución',
          ],
          rightTitle: 'CANON CONECTADO BOKE NOIR',
          rightItems: [
            'Distintos puntos de vista y protagonistas según lo que exige la herida de la trama',
            'Cada terremoto criminal altera el mapa de poder de los libros siguientes',
            'Secundarios que pasan a primera línea cuando les toca cobrar o pagar',
          ],
        },
        stampText: 'CANON VIVO · CONTINUIDAD REAL',
      },
    },
  ],
};

export const BOKE_RED_ISSUE: ReaderIssue = {
  id: 'boke-revista-red',
  issueNumber: 'BOKE NOIR #03 · EXPEDIENTES DE PERSONAL',
  magazineHeader: 'BOKE NOIR · BRIGADA DE INFORMACIÓN',
  dateLabel: 'SOSPECHOSOS HABITUALES · FICHAS CRUZADAS',
  title: 'ARCHIVO POLICIAL DE PERSONAJES',
  subtitle:
    'Nadie es secundario para siempre. Desclasificamos las fichas de los investigadores, patrones, estrategas y confidentes que mueven los hilos de una novela a otra.',
  coverImage: '/images/char-protagonist.jpg',
  coverCaption:
    'Ejemplar #03 («Archivo Policial de Personajes»): retratos de vigilancia y conexiones entre las piezas del tablero.',
  coverHighlights: [
    'EL INVESTIGADOR: Sobrevivir cuando tu cara vale cincuenta mil euros',
    'EL INSPECTOR RUIZ: Treinta años de barro y un teléfono que nunca trae buenas noticias',
    'LA SOMBRA DETRÁS DEL HUMO: Aliadas que saben más de lo que declaran',
    'LOS PATRONES DEL LITORAL: Trajes de lino y contabilidad creativa',
  ],
  editorNote: {
    title: 'GENTE POCO RECOMENDABLE',
    author: 'Uriel Montero Seijas',
    role: 'Autor',
    text: 'Aquí casi nadie es limpio del todo. Algunos solo tienen mejor abogado, más puntería o una familia que prefiere no hacer preguntas durante la cena de Navidad.',
    sealText: 'EXPEDIENTES CONFIDENCIALES',
  },
  pages: [
    {
      id: 'red-galeria-sospechosos',
      pageNumber: 1,
      chapterCode: 'CAPÍTULO I · GALERÍA DE VIGILANCIA',
      title: 'SEIS ROSTROS EN EL RETROVISOR',
      subtitle: 'Fotografías de seguimiento de quienes habitan la frontera entre la ley y el delito',
      mediaType: 'image',
      readTime: '3 min',
      dropCap: true,
      lead: 'En Boke Noir no hay buenos de película ni malos con cicatriz de opereta: hay profesionales tratando de no ser el último en pagar la cuenta.',
      paragraphs: [
        'Cada personaje del canon está construido para que pueda sostener el foco como protagonista de un capítulo o cruzar el plano como una amenaza silenciosa en la historia de otro.',
        'Amplía la galería de la izquierda para examinar las fichas visuales del reparto principal.',
      ],
      highlightBox: {
        label: 'LEY DE REPARTO',
        text: 'Nunca subestimes al tipo que solo tiene dos líneas en el primer acto: probablemente sea quien tiene la llave de la caja fuerte en el tercero.',
      },
      gallery: [
        {
          src: '/images/char-protagonist.jpg',
          tag: 'EXPEDIENTE #01 · EL HOMBRE SIN REGLAS',
          caption: 'Creyó que podía retirarse del tablero costero hasta que pusieron cincuenta mil razones sobre la mesa.',
        },
        {
          src: '/images/char-femme.jpg',
          tag: 'EXPEDIENTE #02 · LA PUERTA 3B',
          caption: 'Café negro sin azúcar, cortinas echadas y toda la información sobre quién ha contratado a los cazadores.',
        },
        {
          src: '/images/char-cop.jpg',
          tag: 'EXPEDIENTE #03 · INSPECTOR RUIZ',
          caption: 'Treinta años viendo amanecer sobre cadáveres en el paseo marítimo dan derecho a saltarse el protocolo.',
        },
        {
          src: '/images/char-boss.jpg',
          tag: 'EXPEDIENTE #04 · EL SOCIO CAPITALISTA',
          caption: 'Jamás toca un arma: firma hipotecas, patrocina galas y decide qué edificios arden y cuáles se recalifican.',
        },
        {
          src: '/images/char-informant.jpg',
          tag: 'EXPEDIENTE #05 · EL OÍDO DEL PUERTO',
          caption: 'Sabe qué barco entra apagado a las cuatro de la mañana y cuánto cuesta mirar hacia otro lado.',
        },
        {
          src: '/images/char-thug.jpg',
          tag: 'EXPEDIENTE #06 · EL RECAUDADOR',
          caption: 'Llega cuando se acaban las prórrogas de los abogados y habla un idioma que todo el mundo entiende.',
        },
      ],
    },
    {
      id: 'red-interrogatorio-audio',
      pageNumber: 2,
      chapterCode: 'CAPÍTULO II · CINTA DE COMISARÍA',
      title: 'INTERROGATORIO EN LA SALA TRES',
      subtitle: 'Lo que queda registrado en la grabadora cuando se apaga la cortesía',
      mediaType: 'audio',
      readTime: '2 min',
      dropCap: true,
      lead: 'Una buena ficha de personaje no se mide por su fecha de nacimiento, sino por cómo miente cuando tiene un foco delante.',
      paragraphs: [
        'Reproduce la cinta en la columna izquierda para escuchar un fragmento de diálogo cruzado entre dos viejos conocidos del canon.',
      ],
      highlightBox: {
        label: 'NOTA POLICIAL',
        text: 'Declaración tomada sin presencia de letrado a petición expresa de ambas partes.',
      },
      audio: {
        title: 'CINTA POLICIAL #12-B · RUIZ & EL REGRESO',
        subtitle: 'Comisaría Provincial · Madrugada del tercer caso de La Sota',
        durationLabel: '00:40',
        durationSeconds: 40,
        transcript: [
          {
            time: '00:00',
            speaker: 'INSPECTOR RUIZ',
            line: '«Pensé que habías dejado el negocio y te habías ido lejos del mar, socio.»',
          },
          {
            time: '00:10',
            speaker: 'PROTAGONISTA',
            line: '«Y yo pensé que a tu edad ya estarías jubilado cuidando geranios, Ruiz. Parece que los dos seguimos mintiendo como bellacos.»',
          },
          {
            time: '00:23',
            speaker: 'INSPECTOR RUIZ',
            line: '«La Sota de Corazones ha dejado cuatro fiambres en seis semanas. Y el cuarto llevaba tu antiguo número de teléfono en el bolsillo.»',
          },
        ],
      },
    },
  ],
};

export const BOKE_TERRITORIO_ISSUE: ReaderIssue = {
  id: 'boke-revista-territorio',
  issueNumber: 'BOKE NOIR #04 · CARTOGRAFÍA CRIMINAL',
  magazineHeader: 'BOKE NOIR · GEOGRAFÍA DEL DELITO',
  dateLabel: 'DE MÁLAGA A SOTOGRANDE · KILÓMETRO A KILÓMETRO',
  title: 'ATLAS NEGRO DE LA COSTA DEL SOL',
  subtitle:
    'El territorio no es un telón de fondo pintado: es un cómplice necesario con puertos deportivos, urbanizaciones con barrera de seguridad y polígonos donde nunca pasa la patrulla.',
  coverImage: '/images/pequena-fenicia.webp',
  coverCaption:
    'Ejemplar #04 («Atlas Negro de la Costa del Sol»): radiografía de los escenarios reales y las empresas ficticias que vertebran el universo Boke Noir.',
  coverHighlights: [
    'LA SUPERFICIE Y EL SÓTANO: Dos mundos separados por una puerta de parking',
    'PUERTOS DEPORTIVOS: Donde atracan las fortunas sin bandera',
    'URBANIZACIONES BLINDADAS: Búnkeres con piscina infinita y cámaras privadas',
    'SOCIEDADES DEL CANON: Las empresas ficticias que reaparecen en las novelas',
  ],
  editorNote: {
    title: 'UN MAPA QUE NO SALE EN LAS GUÍAS DE VIAJE',
    author: 'Uriel Montero Seijas',
    role: 'Autor',
    text: 'Boke Noir no cuenta historias sobre la Costa del Sol; revela la historia que la Costa del Sol preferiría no contar cuando vienen las cámaras de televisión en agosto.',
    sealText: 'CARTOGRAFÍA DESCLASIFICADA',
  },
  pages: [
    {
      id: 'territorio-secuencia-zonas',
      pageNumber: 1,
      chapterCode: 'CAPÍTULO I · TRES FRONTERAS URBANAS',
      title: 'LA CIUDAD DE LAS TRES CAPAS',
      subtitle: 'El asfalto portuario, la milla de oro y la nave industrial a las afueras',
      mediaType: 'video',
      readTime: '3 min',
      dropCap: true,
      lead: 'En media hora de autopista de peaje puedes pasar de un callejón con olor a humedad a una mansión de doce millones de euros vigilada por exmilitares.',
      paragraphs: [
        'Esa compresión geográfica es un regalo para la novela negra. Mis personajes se mueven constantemente entre esas tres capas: investigan en el barro de los barrios antiguos, negocian en reservados frente a los yates y se juegan el pellejo en carreteras secundarias que suben hacia la sierra.',
      ],
      highlightBox: {
        label: 'COORDENADAS CLAVE',
        text: 'Málaga capital · Torremolinos · Benalmádena · Marbella · Puerto Banús · Estepona · El Estrecho.',
      },
      video: {
        title: 'RECORRIDO DE RECONOCIMIENTO · COSTA DEL SOL',
        subtitle: 'Tres atmósferas del mapa Boke Noir',
        durationLabel: '00:19 · MAPA',
        frames: [
          {
            src: '/images/boke-noir-hero.webp',
            tag: 'ZONA 01 · EL PUERTO Y LA BAHÍA NOCTURNA',
            timecode: '00:00:05:00',
            subtitle: '«Donde las luces de neón se reflejan en el agua sucia junto a los amarres de lujo.»',
          },
          {
            src: '/images/autor-fama/gintonic-yate.jpg',
            tag: 'ZONA 02 · AGUAS JURISDICCIONALES Y RESERVADOS',
            timecode: '00:00:11:00',
            subtitle: '«Acuerdos cerrados a tres millas de la orilla donde no llegan los micrófonos judiciales.»',
          },
          {
            src: '/images/reglas-noche-optimized.webp',
            tag: 'ZONA 03 · EL CASCO VIEJO Y LOS CALLEJONES',
            timecode: '00:00:17:00',
            subtitle: '«Edificios de ladrillo húmedo y escaleras que crujen cuando suben a cobrarte una deuda antigua.»',
          },
        ],
      },
    },
    {
      id: 'territorio-anatomia-economica',
      pageNumber: 2,
      chapterCode: 'CAPÍTULO II · ECOSISTEMA CRIMINAL',
      title: 'CÓMO FUNCIONA LA ECONOMÍA DE LA SOMBRA',
      subtitle: 'De la promotora inmobiliaria pantalla al club nocturno que siempre da pérdidas en el papel',
      mediaType: 'animation',
      readTime: '2 min',
      dropCap: true,
      lead: 'Detrás de cada tiroteo callejero siempre hay una gestoría con aire acondicionado y una carpeta de facturas impecables.',
      paragraphs: [
        'Para que el universo de Boke Noir resulte verosímil, he tejido una red de empresas ficticias, bufetes, clubes y fundaciones que aparecen de forma recurrente de una novela a otra.',
      ],
      highlightBox: {
        label: 'AVISO LEGAL DE FICCIÓN',
        text: 'Cualquier parecido con sociedades reales del Registro Mercantil es pura coincidencia... salvo alguna cosilla que igual sí ha pasado.',
      },
      animation: {
        kicker: 'RADIOGRAFÍA DEL TERRITORIO · CAPAS DE PODER',
        title: 'LA INFRAESTRUCTURA DEL DELITO COSTERO',
        bars: [
          {
            label: 'Sociedades pantalla, testaferros y ladrillo de lujo',
            value: 98,
            note: 'EL CEREBRO',
            tone: 'gold',
          },
          {
            label: 'Logística marítima y fronteras porosas en el Estrecho',
            value: 94,
            note: 'EL MÚSCULO',
            tone: 'cyan',
          },
          {
            label: 'Silencios comprados en despachos y fiestas privadas',
            value: 92,
            note: 'EL ESCUDO',
            tone: 'gold',
          },
          {
            label: 'Delincuentes románticos que roban por amor al arte',
            value: 0,
            note: 'MITO URBANO',
            tone: 'muted',
          },
        ],
        comparison: {
          leftTitle: 'LA POSTAL DEL FOLLETO TURÍSTICO',
          leftItems: [
            'Trescientos veinte días de sol al año y campos de golf inmaculados',
            'Inversores extranjeros encantadores que pagan al contado',
            'Fiestas benéficas con champán y crónica rosa en papel cuché',
          ],
          rightTitle: 'LA RADIOGRAFÍA BOKE NOIR',
          rightItems: [
            'Capitales de cinco continentes buscando lavadora con vistas al mar',
            'Ajustes de cuentas silenciosos que se archivan como accidentes de tráfico',
            'Una ciudad fascinante donde nadie pregunta qué hacías hace diez años',
          ],
        },
        stampText: 'TERRITORIO BOKE NOIR · ZONA CALIENTE',
      },
    },
  ],
};

export const BOKE_SECTION_MAGAZINES: Record<string, ReaderIssue> = {
  estilo: BOKE_ESTILO_ISSUE,
  canon: BOKE_CANON_ISSUE,
  red: BOKE_RED_ISSUE,
  territorio: BOKE_TERRITORIO_ISSUE,
};

// =============================================================================
// 16 CÁPSULAS DE LLAMADA A LA ACCIÓN DE BOKE NOIR (DOBLE HOJA DIRECTO)
// =============================================================================

export const CAPSULE_ISSUES_BOKE: Record<string, ReaderIssue> = {
  // --- SECCIÓN 01: EL ESTILO ---
  'boke-cap-luz': {
    id: 'boke-cap-luz',
    issueNumber: 'ESTILO #01 · ESTÉTICA SOLAR',
    magazineHeader: 'BOKE NOIR · LUZ CEGADORA',
    dateLabel: 'SOL DE JUSTICIA · SOMBRA DURA',
    title: 'LUZ CEGADORA',
    subtitle: 'Por qué el crimen bajo el sol del mediodía resulta mucho más inquietante que en un callejón oscuro.',
    coverImage: '/images/boke-noir-hero.webp',
    coverCaption: 'Luz Cegadora: el contraste violento entre el azul del mar y el negro del asfalto.',
    coverHighlights: [],
    skipCover: true,
    editorNote: {
      title: 'LA CEGUERA DEL MEDIODÍA',
      author: 'Uriel Montero Seijas',
      role: 'Autor',
      text: 'Cuando sales de un local oscuro a las dos de la tarde en julio, el sol te deja ciego durante tres segundos. En esos tres segundos ocurre todo Boke Noir.',
      sealText: 'ESTÉTICA MEDITERRÁNEA',
    },
    pages: [
      {
        id: 'boke-luz-p1',
        pageNumber: 1,
        chapterCode: 'FOTOGRAFÍA NARRATIVA · ALTO CONTRASTE',
        title: 'EL SOL COMO COARTADA PERFECTA',
        subtitle: 'Cómo iluminar una escena negra sin apagar las luces',
        mediaType: 'image',
        readTime: '2 min',
        dropCap: true,
        lead: 'Nadie sospecha de una terraza llena de gente tomando aperitivos frente a la playa. Por eso es el lugar más seguro para firmar una sentencia.',
        paragraphs: [
          'En Boke Noir utilizo el clima luminoso del sur como un elemento de engaño visual: mientras la superficie brilla con colores saturados, las motivaciones de los personajes pertenecen a la penumbra más espesa.',
          'Ese choque entre escenario luminoso y trama turbia genera una electricidad única que distingue al noir mediterráneo de cualquier otra escuela del género.',
        ],
        highlightBox: {
          label: 'REGLA DE ILUMINACIÓN',
          text: 'Cuanto más caro es el solárium donde se reúnen los personajes, más sucio es el negocio que están cerrando.',
        },
        gallery: [
          {
            src: '/images/autor-fama/gintonic-yate.jpg',
            tag: 'MEDITERRÁNEO · PRIMERA LÍNEA',
            caption: 'Brillo de postal por fuera; contabilidad sumergida y silencios comprados por dentro.',
          },
          {
            src: '/images/sota-corazones.webp',
            tag: 'AMANECER EN EL PASEO · LA SOTA',
            caption: 'El instante exacto en que la noche entrega sus cadáveres al turno de mañana.',
          },
        ],
      },
      {
        id: 'boke-luz-p2',
        pageNumber: 2,
        chapterCode: 'BALANCE VISUAL · SOL Y NOCHE',
        title: 'LAS DOS CARAS DEL RELOJ COSTERO',
        subtitle: 'Del despacho climatizado de las doce al callejón húmedo de las cuatro de la madrugada',
        mediaType: 'animation',
        readTime: '2 min',
        dropCap: true,
        lead: 'El delito se planifica con gafas de sol y se ejecuta cuando se apagan las farolas del puerto.',
        paragraphs: [
          'La estructura de mis capítulos alterna deliberadamente esos dos registros térmicos para que el lector sienta el vértigo de vivir en una ciudad con doble personalidad.',
        ],
        highlightBox: {
          label: 'PULSO DIURNO / NOCTURNO',
          text: 'De día mandan los abogados y los testaferros; de noche cobran los que no figuran en ninguna nómina.',
        },
        animation: {
          kicker: 'CICLO DE 24 HORAS EN BOKE NOIR',
          title: 'REPARTO DEL CRIMEN POR FRANJA HORARIA',
          bars: [
            {
              label: '12:00h · Comidas de negocios, recalificaciones y sobornos con mantel de hilo',
              value: 96,
              note: 'GUANTE BLANCO',
              tone: 'gold',
            },
            {
              label: '20:00h · Coartadas en clubes privados y fiestas frente al mar',
              value: 92,
              note: 'RELACIONES PÚBLICAS',
              tone: 'cyan',
            },
            {
              label: '03:30h · Ajustes de cuentas, entregas en el puerto y huidas por la A-7',
              value: 100,
              note: 'PLOMO Y ASFALTO',
              tone: 'gold',
            },
          ],
          comparison: {
            leftTitle: 'TURNO DE DÍA (LA FACHADA)',
            leftItems: [
              'Sonrisas profesionales, notarios de confianza y fundaciones benéficas',
              'Amenazas envueltas en consejos financieros',
            ],
            rightTitle: 'TURNO DE NOCHE (EL PRECIO)',
            rightItems: [
              'Puertas traseras, matrículas dobladas y teléfonos de prepago',
              'Facturas que se cobran al contado y sin recibo',
            ],
          },
          stampText: 'LUZ Y SOMBRA · 24 HORAS EN LA COSTA',
        },
      },
    ],
  },

  'boke-cap-humor': {
    id: 'boke-cap-humor',
    issueNumber: 'ESTILO #02 · TONO IRREVERENTE',
    magazineHeader: 'BOKE NOIR · HUMOR Y PLOMO',
    dateLabel: 'SARCASMO DE CALIBRE 9MM',
    title: 'HUMOR Y PLOMO',
    subtitle: 'Lenguaje canalla, dobles intenciones y la costumbre sureña de responder con guasa en el peor momento posible.',
    coverImage: '/images/char-protagonist.jpg',
    coverCaption: 'Humor y Plomo: no tener brújula moral, pero conservar intacta la rapidez de respuesta.',
    coverHighlights: [],
    skipCover: true,
    editorNote: {
      title: 'SONREÍR EN LA ESCENA DEL CRIMEN',
      author: 'Uriel Montero Seijas',
      role: 'Autor',
      text: 'Boke Noir respeta las leyes del thriller —el peligro, la culpa, la investigación—, pero les quita toda la solemnidad impostada cuando los personajes empiezan a creerse demasiado importantes.',
      sealText: 'TONO CANALLA',
    },
    pages: [
      {
        id: 'boke-humor-p1',
        pageNumber: 1,
        chapterCode: 'ARMAMENTO DIALÉCTICO · LA GUASA',
        title: 'RESPONDER MAL CUANDO TE APUNTAN BIEN',
        subtitle: 'Por qué el sarcasmo es la única defensa digna cuando tienes todas las cartas en contra',
        mediaType: 'animation',
        readTime: '2 min',
        dropCap: true,
        lead: 'Un detective que recita poesía triste mientras le pegan una paliza da pereza; uno que suelta una impertinencia mientras calcula por qué ventana saltar se gana tu complicidad al instante.',
        paragraphs: [
          'El humor en Boke Noir nunca es una parodia tonta que rompa la tensión: es humor negro, seco y callejero nacido de la desesperación o del cinismo de quien ya ha visto demasiadas cloacas.',
          'Sirve además para retratar el absurdo del crimen real: porque hasta en el atraco más milimétrico siempre hay un idiota que se equivoca de coche o un jefe mafioso obsesionado con el colesterol.',
        ],
        highlightBox: {
          label: 'ADN VERBAL',
          text: '«¿Por qué me pasan siempre estas cosas?» — Frase de cabecera en La Sota de Corazones.',
        },
        animation: {
          kicker: 'CALIBRACIÓN DE DIÁLOGO · BOKE NOIR',
          title: 'COMPONENTES DE UNA RÉPLICA CANALLA',
          bars: [
            {
              label: 'Ironía defensiva cuando el agua llega al cuello',
              value: 98,
              note: 'SUPERVIVENCIA',
              tone: 'gold',
            },
            {
              label: 'Burla despiadada hacia los poderosos y los solemnes',
              value: 95,
              note: 'IRREVERENCIA',
              tone: 'cyan',
            },
            {
              label: 'Tensión letal debajo de cada broma aparente',
              value: 100,
              note: 'PELIGRO REAL',
              tone: 'gold',
            },
          ],
          comparison: {
            leftTitle: 'HÉROE DE ACCIÓN ACARTONADO',
            leftItems: [
              'Frases lapidarias de mármol que nadie diría en un bar real',
              'Cero vulnerabilidad, cero tropiezos y cero sentido del ridículo',
            ],
            rightTitle: 'PROTAGONISTA BOKE NOIR',
            rightItems: [
              'Resaca, deudas pendientes y una lengua más rápida que su prudencia',
              'Capaz de salir vivo del embrollo, pero siempre con la camisa rota',
            ],
          },
          stampText: 'HUMOR Y PLOMO · SELLO IRREVERENTE',
        },
      },
    ],
  },

  'boke-cap-trastienda': {
    id: 'boke-cap-trastienda',
    issueNumber: 'ESTILO #03 · REALISMO SUCIO',
    magazineHeader: 'BOKE NOIR · LA TRASTIENDA',
    dateLabel: 'LO QUE NO SALE EN EL FOLLETO',
    title: 'LA TRASTIENDA DEL TURISMO',
    subtitle: 'Favores sin recibo, silencios pactados y la maquinaria oculta que mantiene encendidas las luces de la fiesta.',
    coverImage: '/images/pequena-fenicia.webp',
    coverCaption: 'La Trastienda: detrás de cada inauguracion con alfombra roja hay una excavadora y un maletín.',
    coverHighlights: [],
    skipCover: true,
    editorNote: {
      title: 'LA HISTORIA NO OFICIAL',
      author: 'Uriel Montero Seijas',
      role: 'Autor',
      text: 'Si solo miras el paseo marítimo, ves vacaciones. Si miras quién es el dueño del local, quién provee la seguridad privada y quién compró el solar en una subasta desierta, ves una novela de Boke Noir.',
      sealText: 'REALISMO COSTERO',
    },
    pages: [
      {
        id: 'boke-trastienda-p1',
        pageNumber: 1,
        chapterCode: 'INSPECCIÓN OCULAR · EL DECORADO',
        title: 'QUIÉN PAGA REALMENTE LA FIESTA',
        subtitle: 'De las comisiones municipales al blanqueo de guante blanco',
        mediaType: 'image',
        readTime: '2 min',
        dropCap: true,
        lead: 'El crimen más rentable nunca sale en la página de sucesos del periódico: sale en el suplemento de economía y sociedad.',
        paragraphs: [
          'Boke Noir explora esa zona gris donde la delincuencia callejera se cruza con los despachos inmaculados. El matón que rompe una cerradura a medianoche es solo el último eslabón de una cadena que empieza en una junta de accionistas a las once de la mañana.',
        ],
        highlightBox: {
          label: 'REGLA DEL DINERO',
          text: 'En toda investigación de Boke Noir, si sigues las manchas de sangre llegas al sicario; si sigues las facturas llegas al verdadero culpable.',
        },
        gallery: [
          {
            src: '/images/char-boss.jpg',
            tag: 'EL DESPACHO · ALTA DIRECCIÓN',
            caption: 'Donde los problemas penales se rebautizan como «reestructuraciones de activos».',
          },
          {
            src: '/images/char-thug.jpg',
            tag: 'LA CALLE · DEPARTAMENTO DE COBROS',
            caption: 'La mano de obra que ejecuta en la sombra lo que se decide en el ático.',
          },
        ],
      },
    ],
  },

  'boke-cap-reglas': {
    id: 'boke-cap-reglas',
    issueNumber: 'ESTILO #04 · CÓDIGO INTERNO',
    magazineHeader: 'BOKE NOIR · LEYES DEL CALLEJÓN',
    dateLabel: 'MANUAL DE SUPERVIVENCIA',
    title: 'REGLAS DEL CALLEJÓN',
    subtitle: 'Las tres leyes que todo habitante de Boke Noir aprende por las malas antes de llegar al capítulo cinco.',
    coverImage: '/images/reglas-noche-optimized.webp',
    coverCaption: 'Reglas del Callejón: nunca confíes del todo, ten siempre una salida de emergencia y decide si huyes o cazas.',
    coverHighlights: [],
    skipCover: true,
    editorNote: {
      title: 'EL CÓDIGO NO ESCRITO',
      author: 'Uriel Montero Seijas',
      role: 'Autor',
      text: 'En mis novelas los personajes que intentan jugar limpio según el manual escolar duran exactamente dos capítulos. Para llegar vivo al epílogo hay que conocer las reglas reales de la noche.',
      sealText: 'CÓDIGO BOKE NOIR',
    },
    pages: [
      {
        id: 'boke-reglas-p1',
        pageNumber: 1,
        chapterCode: 'DECÁLOGO DE SUPERVIVENCIA',
        title: 'HUIR O CAZAR: NO HAY TERCERA VÍA',
        subtitle: 'El código fundacional formulado en «Las Reglas de la Noche»',
        mediaType: 'video',
        readTime: '2 min',
        dropCap: true,
        lead: '«La primera: nunca confíes en nadie completamente. La segunda: siempre ten una salida de emergencia. La tercera: cuando ponen precio a tu cabeza, o huyes o cazas.»',
        paragraphs: [
          'Ese triple mandamiento inaugura el canon de Boke Noir y marca la actitud de todos sus protagonistas: gente acorralada que, en lugar de esperar pasivamente el golpe, decide darse la vuelta y morder primero.',
        ],
        highlightBox: {
          label: 'CITA CANÓNICA',
          text: '«Yo nunca he sido bueno huyendo.» — Las Reglas de la Noche (Cap. 3).',
        },
        video: {
          title: 'LAS TRES REGLAS EN IMÁGENES',
          subtitle: 'Secuencia visual del código de supervivencia',
          durationLabel: '00:18 · CÓDIGO',
          frames: [
            {
              src: '/images/char-femme.jpg',
              tag: 'REGLA 01 · DESCONFIANZA PREVENTIVA',
              timecode: '00:00:05:00',
              subtitle: '«Hasta quien te sirve el café caliente puede tener motivos para vender tu ubicación.»',
            },
            {
              src: '/images/reglas-noche-optimized.webp',
              tag: 'REGLA 02 · SALIDA DE EMERGENCIA',
              timecode: '00:00:11:00',
              subtitle: '«Nunca entres en un cuarto sin haber contado antes las ventanas y los escalones que crujen.»',
            },
            {
              src: '/images/char-protagonist.jpg',
              tag: 'REGLA 03 · PASAR A LA OFENSIVA',
              timecode: '00:00:16:00',
              subtitle: '«Cuando cincuenta mil euros apuntan a tu nuca, la única defensa es encontrar a quien puso el dinero.»',
            },
          ],
        },
      },
    ],
  },

  // --- SECCIÓN 02: EL CANON (LAS NOVELAS) ---
  'boke-cap-reglas-noche': {
    id: 'boke-cap-reglas-noche',
    issueNumber: 'CANON #01 · NOVELA FUNDACIONAL',
    magazineHeader: 'BOKE NOIR · LAS REGLAS DE LA NOCHE',
    dateLabel: 'PUBLICADA · 50.000 EUROS POR TU CABEZA',
    title: 'LAS REGLAS DE LA NOCHE',
    subtitle: 'Si quieres permanecer con vida, tendrás que romper todas tus reglas. La novela que abrió el fuego del universo Boke Noir.',
    coverImage: '/images/reglas-noche-optimized.webp',
    coverCaption: 'Las Reglas de la Noche: cinco años enterrando el pasado no bastan cuando alguien pone precio a tu nombre.',
    coverHighlights: [],
    skipCover: true,
    ctaLink: {
      label: 'Leer primeros capítulos en la ficha →',
      to: '/obras/boke-noir/las-reglas-de-la-noche',
    },
    editorNote: {
      title: 'EL DISPARO DE SALIDA',
      author: 'Uriel Montero Seijas',
      role: 'Autor',
      text: 'Quería empezar la serie con una cuenta atrás pura: un protagonista que cree haberse retirado y que descubre en diez minutos que toda la costa ha recibido el encargo de darle caza.',
      sealText: 'VOLUMEN I · BOKE NOIR',
    },
    pages: [
      {
        id: 'reglas-noche-sinopsis',
        pageNumber: 1,
        chapterCode: 'EXPEDIENTE DEL CASO · SINOPSIS & GANCHO',
        title: 'CINCUENTA MIL RAZONES PARA NO DORMIR',
        subtitle: 'Cazarrecompensas, viejos aliados que mienten y un secreto enterrado hace cinco años',
        mediaType: 'image',
        readTime: '3 min',
        dropCap: true,
        lead: '«—No esperaba verte tan pronto —dijo ella—. Pensé que te habías retirado. —Y yo pensé que tú estabas muerta. Parece que los dos nos equivocamos.»',
        paragraphs: [
          'En las calles húmedas de una ciudad costera donde nadie regala nada, un detective retirado recibe el aviso de que han puesto precio a su cabeza: cincuenta mil euros. Suficiente para que primero vengan los aficionados y detrás lleguen los profesionales que no cometen errores.',
          'Para sobrevivir a la noche tendrá que reabrir la herida de lo que ocurrió cinco años atrás y averiguar quién de sus antiguos cómplices ha decidido limpiar el tablero.',
        ],
        highlightBox: {
          label: 'LECTURA DIRECTA',
          text: 'Puedes leer los tres primeros capítulos íntegros pulsando el enlace de la columna izquierda.',
        },
        gallery: [
          {
            src: '/images/reglas-noche-optimized.webp',
            tag: 'PORTADA OFICIAL · LAS REGLAS DE LA NOCHE',
            caption: 'Primera entrega del canon Boke Noir: traición, asfalto mojado y cuenta atrás.',
          },
          {
            src: '/images/char-femme.jpg',
            tag: 'PUERTA 3B · EL REENCUENTRO',
            caption: 'Café amargo, cortinas gruesas y la primera pista sobre quién ha pagado el contrato.',
          },
        ],
      },
    ],
  },

  'boke-cap-sota-corazones': {
    id: 'boke-cap-sota-corazones',
    issueNumber: 'CANON #02 · SEGUNDA ENTREGA',
    magazineHeader: 'BOKE NOIR · LA SOTA DE CORAZONES',
    dateLabel: 'PUBLICADA · PARTIDA MORTAL EN LA COSTA',
    title: 'LA SOTA DE CORAZONES',
    subtitle: '«¿Por qué me pasan siempre estas cosas?» Cuatro cadáveres en seis semanas y un naipe colocado con precisión quirúrgica.',
    coverImage: '/images/sota-corazones.webp',
    coverCaption: 'La Sota de Corazones: cuando las leyendas urbanas empiezan a dejar cuerpos reales en el paseo marítimo.',
    coverHighlights: [],
    skipCover: true,
    ctaLink: {
      label: 'Leer prólogo y capítulo 1 en la ficha →',
      to: '/obras/boke-noir/la-sota-de-corazones',
    },
    editorNote: {
      title: 'LA BARAJA MARCADA',
      author: 'Uriel Montero Seijas',
      role: 'Autor',
      text: 'En esta segunda entrega quise cruzar dos casos aparentemente inconexos con el regreso del fantasma que obligó al protagonista a marcharse de la Costa del Sol dos años atrás.',
      sealText: 'VOLUMEN II · BOKE NOIR',
    },
    pages: [
      {
        id: 'sota-corazones-sinopsis',
        pageNumber: 1,
        chapterCode: 'EXPEDIENTE DEL CASO · EL NAIPE EN EL PECHO',
        title: 'LAS LEYENDAS NO DEJAN CADÁVERES, INSPECTOR',
        subtitle: 'El regreso forzado al territorio cuando el pasado vuelve a repartir cartas',
        mediaType: 'image',
        readTime: '3 min',
        dropCap: true,
        lead: 'Encontraron el cuerpo al amanecer en el paseo marítimo. Sobre su pecho, colocada al milímetro, había una carta: la Sota de Corazones.',
        paragraphs: [
          'El veterano inspector Ruiz sabe que la brigada oficial no basta para atrapar a un asesino que conoce todos los ángulos muertos de la ciudad. Así que descuelga el teléfono y llama al único hombre que juró no volver a pisar la costa.',
          'Con un ritmo eléctrico y el mejor humor negro de la casa, «La Sota de Corazones» despliega una partida de póquer criminal donde cada sospechoso guarda un comodín en la manga.',
        ],
        highlightBox: {
          label: 'CONEXIÓN DEL CANON',
          text: 'Recupera al protagonista de Las Reglas de la Noche dos años después y presenta al inspector Ruiz en todo su esplendor.',
        },
        gallery: [
          {
            src: '/images/sota-corazones.webp',
            tag: 'PORTADA OFICIAL · LA SOTA DE CORAZONES',
            caption: 'Segunda novela del universo Boke Noir: misterio, ironía y crímenes con firma.',
          },
          {
            src: '/images/char-cop.jpg',
            tag: 'INSPECTOR RUIZ · TREINTA AÑOS EN EL CUERPO',
            caption: 'El hombre que te llama a un bar de Málaga cuando la policía necesita salirse del guion.',
          },
        ],
      },
    ],
  },

  'boke-cap-pequena-fenicia': {
    id: 'boke-cap-pequena-fenicia',
    issueNumber: 'CANON #03 · ORÍGENES & AMBICIÓN',
    magazineHeader: 'BOKE NOIR · LA PEQUEÑA FENICIA',
    dateLabel: 'EN DESARROLLO · LA GRAN RED DEL SUR',
    title: 'LA PEQUEÑA FENICIA',
    subtitle: 'Una nueva forma de entender el crimen: las raíces históricas y contemporáneas del poder en la Costa del Sol.',
    coverImage: '/images/pequena-fenicia.webp',
    coverCaption: 'La Pequeña Fenicia: pasado y presente unidos por las mismas rutas marítimas y las mismas ambiciones.',
    coverHighlights: [],
    skipCover: true,
    ctaLink: {
      label: 'Ver ficha de La Pequeña Fenicia →',
      to: '/obras/boke-noir/la-pequena-fenicia',
    },
    editorNote: {
      title: 'EL ESLABÓN PROFUNDO DEL CANON',
      author: 'Uriel Montero Seijas',
      role: 'Autor',
      text: 'Para entender por qué esta costa funciona con sus propias leyes había que excavar hasta los cimientos: cómo se fundaron las grandes fortunas, los clanes familiares y los pactos de silencio que hoy siguen vigentes.',
      sealText: 'VOLUMEN III · BOKE NOIR',
    },
    pages: [
      {
        id: 'pequena-fenicia-sinopsis',
        pageNumber: 1,
        chapterCode: 'EXPEDIENTE DEL CASO · PASADO Y PRESENTE',
        title: 'QUIÉN MANDABA AYER, QUIÉN MANDA HOY',
        subtitle: 'La novela más ambiciosa del mapa Boke Noir',
        mediaType: 'image',
        readTime: '2 min',
        dropCap: true,
        lead: 'Los barcos han cambiado los remos por motores fueraborda de mil caballos, pero las rutas de la noche siguen siendo exactamente las mismas.',
        paragraphs: [
          '«La Pequeña Fenicia» conecta dos líneas temporales y desvela el origen de varias de las sociedades y dinastías que operan en la sombra durante «Las Reglas de la Noche» y «La Sota de Corazones».',
        ],
        highlightBox: {
          label: 'CLAVE DEL UNIVERSO',
          text: 'La pieza que une la arqueología del delito mediterráneo con la mafia de diseño del siglo XXI.',
        },
        gallery: [
          {
            src: '/images/pequena-fenicia.webp',
            tag: 'PORTADA CONCEPTO · LA PEQUEÑA FENICIA',
            caption: 'Tercera entrega de Boke Noir: memoria, contrabando y linajes intocables.',
          },
          {
            src: '/images/boke-noir-hero.webp',
            tag: 'LA BAHÍA · TRES MILENIOS DE COMERCIO',
            caption: 'El mar como autopista de entrada y salida para quienes escriben sus propias leyes.',
          },
        ],
      },
    ],
  },

  'boke-cap-proximos': {
    id: 'boke-cap-proximos',
    issueNumber: 'CANON #04 · EXPANSIÓN TRANSMEDIA',
    magazineHeader: 'BOKE NOIR · PRÓXIMOS EXPEDIENTES',
    dateLabel: 'SPIN-OFFS · CASOS CORTOS · SHOWREADER',
    title: 'PRÓXIMOS EXPEDIENTES',
    subtitle: 'Hacia dónde crece el universo Boke Noir: nuevas novelas, relatos de secundarios y ediciones interactivas en ShowReader.',
    coverImage: '/images/boke-noir-hero.webp',
    coverCaption: 'Próximos Expedientes: el callejón nunca duerme y la lista de cuentas pendientes sigue creciendo.',
    coverHighlights: [],
    skipCover: true,
    editorNote: {
      title: 'UN UNIVERSO EN EXPANSIÓN CONTINUA',
      author: 'Uriel Montero Seijas',
      role: 'Autor',
      text: 'Cada vez que termino una novela de Boke Noir me quedan sobre la mesa tres personajes secundarios pidiendo a gritos que cuente qué hicieron ellos mientras ocurría el capítulo diez.',
      sealText: 'HOJA DE RUTA',
    },
    pages: [
      {
        id: 'boke-proximos-p1',
        pageNumber: 1,
        chapterCode: 'HORIZONTE EDITORIAL · NUEVAS TRAMAS',
        title: 'CUANDO EL SECUNDARIO RECLAMA EL ARMA',
        subtitle: 'Nuevas entregas protagonizadas por caras conocidas del archivo policial',
        mediaType: 'animation',
        readTime: '2 min',
        dropCap: true,
        lead: 'La gran ventaja de haber construido un canon único es que el escenario ya está vivo: basta con girar la cámara treinta grados para encontrar otra historia explosiva.',
        paragraphs: [
          'Además de las próximas novelas troncales, el universo Boke Noir se expande hacia expedientes interactivos y piezas concebidas nativamente para ShowReader, donde el lector podrá cruzar las declaraciones de los sospechosos con el mapa de la costa.',
        ],
        highlightBox: {
          label: 'FILOSOFÍA DE SERIE',
          text: 'Cero entregas de relleno: cada nuevo título abre un rincón inédito de la geografía y la corrupción costera.',
        },
        animation: {
          kicker: 'LABORATORIO DE TRAMAS · EN PRODUCCIÓN',
          title: 'LÍNEAS DE EXPANSIÓN DE BOKE NOIR',
          bars: [
            {
              label: 'Nuevas novelas del canon con cruce de protagonistas',
              value: 100,
              note: 'LÍNEA PRINCIPAL',
              tone: 'gold',
            },
            {
              label: 'Ediciones enriquecidas con audio y pruebas en ShowReader',
              value: 94,
              note: 'EXPERIENCIA VIVA',
              tone: 'cyan',
            },
            {
              label: 'Dossieres de empresas ficticias y hemeroteca del delito',
              value: 90,
              note: 'WORLDBUILDING',
              tone: 'gold',
            },
          ],
          comparison: {
            leftTitle: 'LO YA PUBLICADO',
            leftItems: [
              'Las Reglas de la Noche (El regreso y la cacería)',
              'La Sota de Corazones (El asesino del naipe y el inspector Ruiz)',
            ],
            rightTitle: 'EN MESA DE TRABAJO',
            rightItems: [
              'La Pequeña Fenicia (Los orígenes del poder en la costa)',
              'Nuevos casos cruzados con secundarios ascendidos a primera línea',
            ],
          },
          stampText: 'BOKE NOIR · EN EXPANSIÓN',
        },
      },
    ],
  },

  // --- SECCIÓN 03: LA RED (PERSONAJES CRUZADOS) ---
  'boke-cap-investigadores': {
    id: 'boke-cap-investigadores',
    issueNumber: 'LA RED #01 · PRIMERA LÍNEA',
    magazineHeader: 'BOKE NOIR · LOS INVESTIGADORES',
    dateLabel: 'DETECTIVES SIN PLACA · POLICÍAS QUEMADOS',
    title: 'LOS INVESTIGADORES',
    subtitle: 'Quienes hacen las preguntas incómodas en una ciudad donde preguntar demasiado acorta la esperanza de vida.',
    coverImage: '/images/char-protagonist.jpg',
    coverCaption: 'Los Investigadores: alianzas precarias entre quien trabaja fuera del reglamento y quien lleva treinta años dentro de la comisaría.',
    coverHighlights: [],
    skipCover: true,
    editorNote: {
      title: 'NI HÉROES NI SANTOS',
      author: 'Uriel Montero Seijas',
      role: 'Autor',
      text: 'Mis investigadores no buscan restaurar la armonía universal. Buscan saldar una deuda personal, evitar que les carguen un muerto ajeno o simplemente averiguar la verdad por puro orgullo profesional.',
      sealText: 'FICHAS DE CAMPO',
    },
    pages: [
      {
        id: 'boke-inv-p1',
        pageNumber: 1,
        chapterCode: 'DUPLA CENTRAL · LEY Y MARGEN',
        title: 'EL QUE SE FUE Y EL QUE SE QUEDÓ EN COMISARÍA',
        subtitle: 'La fricción eléctrica entre el investigador privado a la fuerza y el inspector Ruiz',
        mediaType: 'image',
        readTime: '2 min',
        dropCap: true,
        lead: 'Se necesitan porque ninguno de los dos puede resolver el caso por su cuenta: uno tiene acceso a los archivos oficiales; el otro puede entrar donde la policía necesita una orden judicial.',
        paragraphs: [
          'Sus conversaciones en bares de mala muerte son el corazón emocional e irónico de las primeras novelas del canon: dos tipos que se conocen las trampas de memoria y que aun así se cubren la espalda cuando empieza el tiroteo.',
        ],
        highlightBox: {
          label: 'DINÁMICA DE PAREJA',
          text: 'Desconfianza mutua al 80%, lealtad de último recurso al 100%.',
        },
        gallery: [
          {
            src: '/images/char-protagonist.jpg',
            tag: 'EL HOMBRE EN EL PUNTO DE MIRA',
            caption: 'Especialista en meterse en avisperos ajenos y salir con información que quema.',
          },
          {
            src: '/images/char-cop.jpg',
            tag: 'INSPECTOR RUIZ · BRIGADA DE HOMICIDIOS',
            caption: 'Sabe qué jueces firman rápido, qué comisarios miran a otro lado y cuándo toca llamar a un amigo.',
          },
        ],
      },
    ],
  },

  'boke-cap-patrones': {
    id: 'boke-cap-patrones',
    issueNumber: 'LA RED #02 · LAS ALTURAS',
    magazineHeader: 'BOKE NOIR · LOS INTOCABLES',
    dateLabel: 'CUELLO BLANCO · ÁTICOS CON VISTAS',
    title: 'LOS INTOCABLES (PATRONES)',
    subtitle: 'Hombres de negocios que jamás pisan un calabozo porque cenan los viernes con quienes redactan los informes.',
    coverImage: '/images/char-boss.jpg',
    coverCaption: 'Los Intocables: el verdadero poder en la Costa del Sol nunca lleva tatuajes amenazantes; lleva reloj suizo y abogado fiscalista.',
    coverHighlights: [],
    skipCover: true,
    editorNote: {
      title: 'LA ANATOMÍA DEL PATRÓN',
      author: 'Uriel Montero Seijas',
      role: 'Autor',
      text: 'Cuanto más alto subes en la pirámide criminal de Boke Noir, más silenciosas son las habitaciones y más educados los modales.',
      sealText: 'ALTA FINANZA CRIMINAL',
    },
    pages: [
      {
        id: 'boke-patrones-p1',
        pageNumber: 1,
        chapterCode: 'CÚPULA · GUANTE DE SEDA',
        title: 'FIRMAR SENTENCIAS CON PLUMA ESTILOGRÁFICA',
        subtitle: 'Cómo operan los dueños de las sociedades pantalla que enlazan unas novelas con otras',
        mediaType: 'image',
        readTime: '2 min',
        dropCap: true,
        lead: 'Un buen antagonista en Boke Noir nunca pierde los nervios: te ofrece una copa, escucha tu amenaza y te explica con calma cuánto cuesta tu hipoteca.',
        paragraphs: [
          'Estos personajes reaparecen en distintas novelas como accionistas en la sombra, promotores urbanísticos o filántropos locales cuya caída en un libro provoca una guerra de sucesión en el siguiente.',
        ],
        highlightBox: {
          label: 'SEÑA DE IDENTIDAD',
          text: 'Cero antecedentes penales en España y tres carpetas cerradas bajo siete llaves en Suiza o Gibraltar.',
        },
        gallery: [
          {
            src: '/images/char-boss.jpg',
            tag: 'EL PATRÓN · RESERVADO DE LUJO',
            caption: 'El hombre que compra deudas ajenas a mitad de precio para cobrar favores políticos al doble.',
          },
          {
            src: '/images/autor-fama/gintonic-yate.jpg',
            tag: 'REUNIÓN DE CONSEJO · ALTA MAR',
            caption: 'Donde se reparten los solares y las rutas lejos de cualquier micrófono.',
          },
        ],
      },
    ],
  },

  'boke-cap-estrategas': {
    id: 'boke-cap-estrategas',
    issueNumber: 'LA RED #03 · AJEDREZ EN SOMBRA',
    magazineHeader: 'BOKE NOIR · LAS ESTRATEGAS',
    dateLabel: 'DOBLE JUEGO · INTELIGENCIA LETAL',
    title: 'LAS ESTRATEGAS',
    subtitle: 'Personajes femeninos que dinamitan el viejo cliché de la «femme fatale» porque ellas son quienes han diseñado el tablero entero.',
    coverImage: '/images/char-femme.jpg',
    coverCaption: 'Las Estrategas: mientras los hombres del cartel miden quién dispara más fuerte, ellas ya han vaciado las cuentas.',
    coverHighlights: [],
    skipCover: true,
    editorNote: {
      title: 'TRES JUGADAS POR DELANTE',
      author: 'Uriel Montero Seijas',
      role: 'Autor',
      text: 'En Boke Noir los personajes más lúcidos y peligrosos suelen ser quienes saben exactamente cómo utilizar la vanidad masculina en su contra.',
      sealText: 'INTELIGENCIA TÁCTICA',
    },
    pages: [
      {
        id: 'boke-estrategas-p1',
        pageNumber: 1,
        chapterCode: 'FACTOR DECISIVO · MENTE FRÍA',
        title: 'NUNCA CREAS QUE ELLA ES LA VÍCTIMA DEL CAPÍTULO',
        subtitle: 'De la misteriosa aliada de la Puerta 3B a las abogadas y detectives que cambian de bando el guion',
        mediaType: 'image',
        readTime: '2 min',
        dropCap: true,
        lead: 'Cuando todos corren buscando el arma humeante, ellas ya tienen el pasaporte limpio y la combinación de la caja.',
        paragraphs: [
          'En mis novelas estas figuras no son el trofeo del detective ni la damisela en apuros: son jugadoras autónomas con sus propios muertos en el armario, capaces de salvarle la vida al protagonista en el capítulo cuatro y venderlo al mejor postor en el nueve si los números lo exigen.',
        ],
        highlightBox: {
          label: 'REGLA DE JUEGO',
          text: 'Si te dice que te ha contado toda la verdad tomando un café sin azúcar, busca inmediatamente qué te acaba de robar del bolsillo.',
        },
        gallery: [
          {
            src: '/images/char-femme.jpg',
            tag: 'LA CONFIDENTE DE LA PUERTA 3B',
            caption: 'Dada por muerta durante años y reaparecida justo cuando el precio por tu cabeza sube a cincuenta mil.',
          },
          {
            src: '/images/sota-corazones.webp',
            tag: 'LA JUGADORA OCULTA · LA SOTA',
            caption: 'En una partida donde todos miran al rey, la carta que mata siempre es otra.',
          },
        ],
      },
    ],
  },

  'boke-cap-confidentes': {
    id: 'boke-cap-confidentes',
    issueNumber: 'LA RED #04 · EL SUBSUELO',
    magazineHeader: 'BOKE NOIR · CONFIDENTES Y EJECUTORES',
    dateLabel: 'BARRAS DE BAR · TURNO DE MADRUGADA',
    title: 'CONFIDENTES Y EJECUTORES',
    subtitle: 'La infantería del canon: soplones de puerto, falsificadores y profesionales del trabajo sucio que conectan los bajos fondos.',
    coverImage: '/images/char-informant.jpg',
    coverCaption: 'Confidentes y Ejecutores: los que saben quién entró anoche en la ciudad y los que cobran por sacarlo en un maletero.',
    coverHighlights: [],
    skipCover: true,
    editorNote: {
      title: 'LA SANGRE DEL ECOSISTEMA',
      author: 'Uriel Montero Seijas',
      role: 'Autor',
      text: 'Sin ellos no habría novela negra: son los que ponen el oído en los clubes nocturnos y los que hacen que el peligro físico se sienta en cada esquina.',
      sealText: 'INFANTERÍA NOIR',
    },
    pages: [
      {
        id: 'boke-conf-p1',
        pageNumber: 1,
        chapterCode: 'OFICIOS NOCTURNOS · INFORMACIÓN Y FUERZA',
        title: 'EL PRECIO DE UN RUMOR Y LA TARIFA DE UN ENCARGO',
        subtitle: 'Secundarios recurrentes que sirven de termómetro callejero en cada entrega',
        mediaType: 'image',
        readTime: '2 min',
        dropCap: true,
        lead: 'Si quieres saber qué pasa de verdad en la Costa del Sol, no leas el boletín oficial: pregúntale al tipo que aparca los coches a las tres de la mañana.',
        paragraphs: [
          'Los confidentes y ejecutores son el pegamento entre novelas: un falsificador que ayuda al protagonista en un libro puede aparecer trabajando para el bando contrario en el siguiente, porque en la calle la única ideología es llegar a fin de mes.',
        ],
        highlightBox: {
          label: 'TARIFA VIGENTE',
          text: 'Un rumor barato cuesta cincuenta euros; uno que te salva la vida cuesta deber un favor sin fecha de caducidad.',
        },
        gallery: [
          {
            src: '/images/char-informant.jpg',
            tag: 'EL SOPLÓN · OÍDO EN ESTÉREO',
            caption: 'Vende la misma información a la policía y a los ladrones con veinte minutos de diferencia.',
          },
          {
            src: '/images/char-thug.jpg',
            tag: 'EL PROFESIONAL · CERO PREGUNTAS',
            caption: 'No le importa quién seas ni qué hayas hecho: solo la dirección y el ingreso a cuenta.',
          },
        ],
      },
    ],
  },

  // --- SECCIÓN 04: EL TERRITORIO (MAPA CRIMINAL) ---
  'boke-cap-puertos': {
    id: 'boke-cap-puertos',
    issueNumber: 'TERRITORIO #01 · FRONTERA LÍQUIDA',
    magazineHeader: 'BOKE NOIR · PUERTOS Y ALTA MAR',
    dateLabel: 'MARINAS DE LUJO · MUELLES DE CARGA',
    title: 'PUERTOS Y ALTA MAR',
    subtitle: 'De los amarres millonarios de Puerto Banús a las calas sin vigilancia donde las lanchas entran con las luces apagadas.',
    coverImage: '/images/autor-fama/gintonic-yate.jpg',
    coverCaption: 'Puertos y Alta Mar: el mar como coartada, frontera y cementerio sin cruces.',
    coverHighlights: [],
    skipCover: true,
    editorNote: {
      title: 'LA FRONTERA DEL AGUA',
      author: 'Uriel Montero Seijas',
      role: 'Autor',
      text: 'En la Costa del Sol el mar nunca es solo paisaje: es la puerta de atrás por donde entra y sale todo lo que no puede pasar por un escáner de aeropuerto.',
      sealText: 'SECTOR MARÍTIMO',
    },
    pages: [
      {
        id: 'boke-puertos-p1',
        pageNumber: 1,
        chapterCode: 'GEOGRAFÍA 01 · EL LITORAL',
        title: 'DONDE ATRACAN LOS BARCOS CON BANDERA DE CONVENIENCIA',
        subtitle: 'El escenario marítimo de «La Sota de Corazones» y «La Pequeña Fenicia»',
        mediaType: 'image',
        readTime: '2 min',
        dropCap: true,
        lead: 'Un yate de cuarenta metros fondeado frente a la costa es el lugar más hermético del mundo para celebrar una reunión que nunca existió.',
        paragraphs: [
          'Los puertos deportivos de la costa son el punto de encuentro natural entre el viejo contrabando mediterráneo y la nueva delincuencia transnacional. En el canon de Boke Noir, muchos de los giros decisivos ocurren sobre cubiertas de teca o en almacenes portuarios.',
        ],
        highlightBox: {
          label: 'PUNTO CALIENTE',
          text: 'A doce millas náuticas de la playa terminan las preguntas incómodas y empiezan las negociaciones definitivas.',
        },
        gallery: [
          {
            src: '/images/autor-fama/gintonic-yate.jpg',
            tag: 'CUBIERTA DE POPA · REUNIÓN EN ALTA MAR',
            caption: 'Gintonic frío, teléfonos apagados y vistas a la sierra malagueña.',
          },
          {
            src: '/images/pequena-fenicia.webp',
            tag: 'RUTAS HISTÓRICAS · EL ESTRECHO',
            caption: 'La autopista líquida más vigilada y a la vez más transitada del sur de Europa.',
          },
        ],
      },
    ],
  },

  'boke-cap-urbanizaciones': {
    id: 'boke-cap-urbanizaciones',
    issueNumber: 'TERRITORIO #02 · COLINAS PRIVADAS',
    magazineHeader: 'BOKE NOIR · URBANIZACIONES BLINDADAS',
    dateLabel: 'GARITAS DE SEGURIDAD · MUROS ALTOS',
    title: 'URBANIZACIONES BLINDADAS',
    subtitle: 'Paraísos fiscales de hormigón blanco donde los vecinos no se conocen el nombre real pero comparten el mismo servicio de escoltas.',
    coverImage: '/images/sota-corazones.webp',
    coverCaption: 'Urbanizaciones Blindadas: cuanto más alta es la valla perimetral, más interesante es lo que se esconde junto a la piscina.',
    coverHighlights: [],
    skipCover: true,
    editorNote: {
      title: 'LOS CASTILLOS FEUDALES DEL SIGLO XXI',
      author: 'Uriel Montero Seijas',
      role: 'Autor',
      text: 'Las colinas que suben desde la costa están llenas de fortalezas modernas con cámaras térmicas y barreras automáticas. Son el equivalente exacto a los castillos góticos, pero con césped artificial y coches deportivos en el garaje.',
      sealText: 'SECTOR COLINAS',
    },
    pages: [
      {
        id: 'boke-urb-p1',
        pageNumber: 1,
        chapterCode: 'GEOGRAFÍA 02 · LAS COLINAS',
        title: 'DETRÁS DE LA BARRERA DE CONTROL',
        subtitle: 'El hábitat natural de los intocables y de las fiestas donde nadie hace fotos con el móvil',
        mediaType: 'image',
        readTime: '2 min',
        dropCap: true,
        lead: 'Para entrar en ciertas calles de la costa no te piden el DNI: te piden estar en la lista de un anfitrión cuyo apellido no figura en el timbre.',
        paragraphs: [
          'En el universo Boke Noir, infiltrarse en una de estas urbanizaciones equivale a entrar en territorio enemigo: si algo sale mal dentro de la parcela, los guardias privados llegan veinte minutos antes que la policía nacional.',
        ],
        highlightBox: {
          label: 'ARQUITECTURA DEL SECRETO',
          text: 'Cristales tintados, sótanos insonorizados y jardines diseñados para que ningún dron vea quién está en la tumbona.',
        },
        gallery: [
          {
            src: '/images/autor-fama/midnight-mansion-cover.jpg',
            tag: 'FIESTA PRIVADA · LA MANSIÓN',
            caption: 'Cuando la noche se alarga en las colinas, las alianzas políticas y criminales brindan en la misma copa.',
          },
          {
            src: '/images/char-boss.jpg',
            tag: 'EL ANFITRIÓN · COLINAS DEL SOL',
            caption: 'Recibir visitas en casa solo cuando el asunto supera el millón de euros.',
          },
        ],
      },
    ],
  },

  'boke-cap-barrios': {
    id: 'boke-cap-barrios',
    issueNumber: 'TERRITORIO #03 · ASFALTO REAL',
    magazineHeader: 'BOKE NOIR · BARRIOS Y ASFALTO',
    dateLabel: 'EDIFICIOS DE LADRILLO · CAFETERÍAS DE ESQUINA',
    title: 'BARRIOS Y ASFALTO',
    subtitle: 'La costa donde vive la gente que madruga: calles estrechas, persianas bajadas, talleres mecánicos y bares donde el café sabe a trinchera.',
    coverImage: '/images/reglas-noche-optimized.webp',
    coverCaption: 'Barrios y Asfalto: el corazón callejero donde se refugian los protagonistas cuando las cosas se ponen feas.',
    coverHighlights: [],
    skipCover: true,
    editorNote: {
      title: 'LA CIUDAD QUE TRABAJA',
      author: 'Uriel Montero Seijas',
      role: 'Autor',
      text: 'Frente al lujo impostado de las marinas, los barrios tradicionales y los polígonos industriales aportan la verdad áspera y cotidiana de Boke Noir.',
      sealText: 'SECTOR URBANO',
    },
    pages: [
      {
        id: 'boke-barrios-p1',
        pageNumber: 1,
        chapterCode: 'GEOGRAFÍA 03 · LA CALLE',
        title: 'TERCERA PLANTA, PUERTA 3B, TIMBRE ROTO',
        subtitle: 'Los escenarios donde el peligro huele a lluvia sobre alquitrán caliente',
        mediaType: 'image',
        readTime: '2 min',
        dropCap: true,
        lead: '«Me detuve frente al edificio de ladrillo rojo, un vestigio de tiempos mejores... Ahora solo quedaban fantasmas de negocios cerrados y gente que vivía allí porque no tenía otro lugar adonde ir.»',
        paragraphs: [
          'Es en estos barrios donde nuestros investigadores tienen sus pisos francos, sus mecánicos de confianza y sus bares de cabecera. Aquí nadie se impresiona por un traje caro y todo el mundo detecta un coche policial camuflado a doscientos metros.',
        ],
        highlightBox: {
          label: 'ESCENARIO FUNDACIONAL',
          text: 'El apartamento de la puerta 3B en Las Reglas de la Noche: sofá desvencijado, cortinas gruesas y una salida por el patio interior.',
        },
        gallery: [
          {
            src: '/images/reglas-noche-optimized.webp',
            tag: 'CALLEJÓN HÚMEDO · MEDIANOCHE',
            caption: 'Farolas parpadeantes y asfalto mojado donde empieza la persecución.',
          },
          {
            src: '/images/char-protagonist.jpg',
            tag: 'VIGILANCIA EN ESQUINA · BARRIO ANTIGUO',
            caption: 'Esperar dentro del coche con el motor apagado a que baje el contacto.',
          },
        ],
      },
    ],
  },

  'boke-cap-empresas': {
    id: 'boke-cap-empresas',
    issueNumber: 'TERRITORIO #04 · REGISTRO MERCANTIL',
    magazineHeader: 'BOKE NOIR · EMPRESAS PANTALLA',
    dateLabel: 'SOCIEDADES FICTICIAS · HILOS INVISIBLES',
    title: 'EMPRESAS PANTALLA DEL CANON',
    subtitle: 'Promotoras, navieras, clubes nocturnos y despachos de abogados ficticios que conectan en secreto las tramas de todas las novelas.',
    coverImage: '/images/boke-noir-hero.webp',
    coverCaption: 'Empresas Pantalla: en Boke Noir los villanos cambian de cara, pero la sociedad matriz siempre es la misma.',
    coverHighlights: [],
    skipCover: true,
    editorNote: {
      title: 'LA RED CORPORATIVA DEL CRIMEN',
      author: 'Uriel Montero Seijas',
      role: 'Autor',
      text: 'Uno de los juegos más divertidos al construir el universo Boke Noir ha sido crear corporaciones, bufetes y locales ficticios que el lector ve aparecer en el letrero luminoso de un libro y descubre por dentro dos novelas después.',
      sealText: 'ARCHIVO MERCANTIL NOIR',
    },
    pages: [
      {
        id: 'boke-empresas-p1',
        pageNumber: 1,
        chapterCode: 'ENTIDADES DEL CANON · LA TELARAÑA',
        title: 'SEGUIR EL RASTRO DEL PAPEL TIMBRADO',
        subtitle: 'Cómo una misma firma de inversión conecta un asesinato en el paseo marítimo con una operación en el puerto',
        mediaType: 'animation',
        readTime: '2 min',
        dropCap: true,
        lead: 'Los pistoleros van a la cárcel o al cementerio; las sociedades limitadas simplemente cambian de administrador único y siguen facturando.',
        paragraphs: [
          'En el mapa de Boke Noir estas empresas ficticias funcionan como nodos permanentes del mundo narrativo. Permiten que tramas protagonizadas por personajes distintos acaben chocando contra el mismo muro de intereses.',
        ],
        highlightBox: {
          label: 'PISTA PARA LECTORES',
          text: 'Fíjate siempre en el nombre de la promotora inmobiliaria o de la empresa de seguridad privada que aparece en las escenas secundarias.',
        },
        animation: {
          kicker: 'ENTRAMADO SOCIETARIO · UNIVERSO BOKE NOIR',
          title: 'TIPOLOGÍA DE TAPADERAS EN EL CANON',
          bars: [
            {
              label: 'Promotoras urbanísticas y fondos de inversión costeros',
              value: 98,
              note: 'NIVEL 1 · LADRILLO',
              tone: 'gold',
            },
            {
              label: 'Clubes nocturnos, beach clubs y locales de ocio en efectivo',
              value: 94,
              note: 'NIVEL 2 · CAJA DIARIA',
              tone: 'cyan',
            },
            {
              label: 'Importadoras marítimas y almacenes logísticos en polígonos',
              value: 92,
              note: 'NIVEL 3 · TRANSPORTE',
              tone: 'gold',
            },
          ],
          comparison: {
            leftTitle: 'OBJETO SOCIAL DECLARADO',
            leftItems: [
              '«Consultoría internacional de inversiones turísticas y hostelería»',
              '«Servicios integrales de logística marítima del Mediterráneo»',
            ],
            rightTitle: 'ACTIVIDAD REAL EN LAS NOVELAS',
            rightItems: [
              'Blanqueo de capitales, compra de voluntades y recalificación exprés',
              'Cobertura legal para mercancías y personas que entran de madrugada',
            ],
          },
          stampText: 'RED MERCANTIL · CANON CONECTADO',
        },
      },
    ],
  },
};
