import { useState, useEffect } from 'react';
import {
  SECTION_READER_ISSUES,
  CAPSULE_ISSUES_AUTOR,
  type ReaderIssue,
} from './autorReaderData';
import {
  BOKE_SECTION_MAGAZINES,
  CAPSULE_ISSUES_BOKE,
} from './bokeNoirReaderData';
import {
  MV_SECTION_MAGAZINES,
  CAPSULE_ISSUES_MV,
} from './milVueltasReaderData';
import {
  DELIRIOS_SECTION_MAGAZINES,
  CAPSULE_ISSUES_DELIRIOS,
} from './deliriosReaderData';
import cmsOverridesRaw from './cmsOverrides.json';

export type CmsModuleId = 'autor' | 'boke' | 'milvueltas' | 'delirios';

export interface CmsCardItem {
  tag: string;
  title: string;
  desc: string;
  capsuleId: string;
}

export interface CmsRightRail {
  eyebrow: string;
  image: string;
  imageAlt: string;
  title: string;
  subtitle: string;
  desc: string;
  ctaLabel: string;
}

export interface CmsSlideDef {
  id: string;
  index: string;
  menuTitle: string;
  navSubtitle: string;
  separatorLabel: string;
  title: string;
  subtitle: string;
  desc: string;
  note?: string;
  bgImage: string;
  rightRail: CmsRightRail;
  cards: CmsCardItem[];
}

export interface CmsModuleData {
  id: CmsModuleId;
  label: string;
  route: string;
  description: string;
  slides: CmsSlideDef[];
  magazines: Record<string, ReaderIssue>;
  capsules: Record<string, ReaderIssue>;
}

export interface CmsState {
  updatedAt: string | null;
  modules: Record<CmsModuleId, CmsModuleData>;
}

const DEFAULT_AUTOR_SLIDES: CmsSlideDef[] = [
  {
    id: 'autor',
    index: '01 / 04',
    menuTitle: 'EL AUTOR',
    navSubtitle: 'Escritor y guionista',
    separatorLabel: 'ESCRITOR Y GUIONISTA · EL IMPOSTOR Y SU PRONTUARIO',
    title: 'URIEL MONTERO SEIJAS',
    subtitle: 'Escritor. [Lo de Spielberg fue un malentendido.]',
    desc: 'Fíjate si soy buen escritor que me he inventado mi propia biografía. Hay gente que se inventa cosas porque su vida es insustancial. Yo lo hago porque nadie creería la verdad si escribiera mis memorias.',
    note: 'La bio breve para quien quiere saber quién firma antes de entrar en el callejón.',
    bgImage: '/images/boke-noir-hero.webp',
    rightRail: {
      eyebrow: 'MI VERSIÓN DE LOS HECHOS',
      image: '/images/autor-fama/oscar-spielberg.jpg',
      imageAlt: 'Montaje de la biografía apócrifa: Uriel le arrebata el Oscar a Steven Spielberg',
      title: 'EL INCIDENTE SPIELBERG',
      subtitle: 'Biografía Apócrifa · Ejemplar #01',
      desc: 'Steven no quería soltarlo. Yo tampoco. En portada de Playboy con Hugh Hefner cabreado al fondo.',
      ctaLabel: 'Abrir Biografía Apócrifa',
    },
    cards: [
      {
        tag: '01. UNIVERSO NARRATIVO',
        title: 'BOKE NOIR',
        desc: 'Noir mediterráneo irreverente y un canon único donde los personajes enlazan unas tramas con otras.',
        capsuleId: 'capsule-boke-noir',
      },
      {
        tag: '02. PLATAFORMA PROPIA',
        title: 'SHOWREADER',
        desc: 'Una plataforma alternativa donde no solo puedes leer: también ver y escuchar.',
        capsuleId: 'capsule-showreader',
      },
      {
        tag: '03. EXPRESIÓN PROPIA',
        title: 'MIL VUELTAS',
        desc: 'Ni es un blog ni otro canal divulgativo clónico. Es una forma diferente de expresarme.',
        capsuleId: 'capsule-mil-vueltas',
      },
      {
        tag: '04. LOCAS IDEAS',
        title: 'DELIRIOS CON MÉTODO',
        desc: 'Mis «locas ideas» sobre la literatura, el cine o la política (si decido meterme).',
        capsuleId: 'capsule-delirios-metodo',
      },
    ],
  },
  {
    id: 'oficio',
    index: '02 / 04',
    menuTitle: 'EL OFICIO',
    navSubtitle: 'Método y mala sombra',
    separatorLabel: 'MÉTODO, TALLER Y MALA SOMBRA',
    title: 'ESCRIBIR PROBLEMAS',
    subtitle: 'La literatura no es terapia; es emboscada.',
    desc: 'No escribo para salvar el alma de nadie ni para ganar premios de otoño en salones enmoquetados. Escribo sobre gente normal que toma una mala decisión a las tres de la tarde y a las nueve de la noche ya necesita un abogado penalista.',
    note: 'La historia empieza cuando alguien toma una mala decisión y cree que podrá esconderla.',
    bgImage: '/images/reglas-noche-optimized.webp',
    rightRail: {
      eyebrow: 'CUADERNO DE TALLER',
      image: '/images/reglas-noche-optimized.webp',
      imageAlt: 'Manual de Mala Sombra: cuaderno de taller y carpintería criminal',
      title: 'MANUAL DE MALA SOMBRA',
      subtitle: 'Autopsia del Oficio · Ejemplar #02',
      desc: 'La física de la mentira, anatomía de un diálogo con veneno y cómo matar el aburrimiento en el capítulo uno.',
      ctaLabel: 'Abrir Manual de Taller',
    },
    cards: [
      {
        tag: '01. CONFLICTO MORAL',
        title: 'DECISIONES LÍMITE',
        desc: 'Cómo diseñar el minuto exacto en que alguien decente se arruina la vida por un atajo.',
        capsuleId: 'capsule-oficio-decisiones',
      },
      {
        tag: '02. SALA DE MONTAJE',
        title: 'BISTURÍ Y RITMO',
        desc: 'Montaje cinematográfico aplicado al párrafo: cortar grasa, adjetivos y solemnidad.',
        capsuleId: 'capsule-oficio-ritmo',
      },
      {
        tag: '03. DUELO VERBAL',
        title: 'DIÁLOGOS CON SUBTEXTO',
        desc: 'Por qué en la vida real nadie dice lo que piensa (y en mis novelas tampoco).',
        capsuleId: 'capsule-oficio-dialogos',
      },
      {
        tag: '04. IRONÍA ARMADA',
        title: 'HUMOR COMO COARTADA',
        desc: 'El sarcasmo mediterráneo como anestesia engañosa un segundo antes del disparo.',
        capsuleId: 'capsule-oficio-humor',
      },
    ],
  },
  {
    id: 'universos',
    index: '03 / 04',
    menuTitle: 'UNIVERSOS & GUION',
    navSubtitle: 'De la página a la pantalla',
    separatorLabel: 'DE LA NOVELA AL FORMATO AUDIOVISUAL',
    title: 'HISTORIAS MUTANTES',
    subtitle: 'Si cabe en un solo formato, es que le falta ambición.',
    desc: 'Una buena historia no pide permiso para elegir soporte: empieza como novela gótica en un castillo cerrado, muta en thriller costero o termina convertida en una serie de cien microepisodios con alienígenas andaluces.',
    note: 'Biblias de producción, novelas independientes y guiones diseñados con pulso visual.',
    bgImage: '/images/sota-corazones.webp',
    rightRail: {
      eyebrow: 'BIBLIAS & PANTALLA',
      image: '/images/autor-fama/avaratar-uriel-sheet.jpg',
      imageAlt: 'El Archivo de Rodaje: biblias de producción, novelas independientes y desgloses de guion',
      title: 'EL ARCHIVO DE RODAJE',
      subtitle: 'Dossier de Producción · Ejemplar #03',
      desc: 'De «Siete noches en el castillo» y «La bestia» a las fichas Wētā FX para 100 microepisodios.',
      ctaLabel: 'Abrir Archivo de Rodaje',
    },
    cards: [
      {
        tag: '01. FUERA DEL CALLEJÓN',
        title: 'NOVELAS INDEPENDIENTES',
        desc: '«Siete noches en el castillo», «La bestia» y el suspense lejos de la Costa del Sol.',
        capsuleId: 'capsule-guion-independientes',
      },
      {
        tag: '02. PANTALLA & VERTICAL',
        title: 'GUION & MICRODRAMAS',
        desc: 'Escritura para cine, series y narrativa episódica vertical de noventa segundos.',
        capsuleId: 'capsule-guion-microdramas',
      },
      {
        tag: '03. EXPEDIENTES VIVOS',
        title: 'ARQUITECTURA DE PERSONAJES',
        desc: 'Fichas vivas, pasados ocultos y secundarios que reclaman su propia novela.',
        capsuleId: 'capsule-guion-personajes',
      },
      {
        tag: '04. DESPACHO IP',
        title: 'DERECHOS & ADAPTACIONES',
        desc: 'Dossier ejecutivo para productoras, editores y alianzas audiovisuales sin rodeos.',
        capsuleId: 'capsule-guion-derechos',
      },
    ],
  },
  {
    id: 'laboratorio',
    index: '04 / 04',
    menuTitle: 'EL LABORATORIO',
    navSubtitle: 'Código, IA y ficción viva',
    separatorLabel: 'CÓDIGO, IA E INSURGENCIA EDITORIAL',
    title: 'LA MÁQUINA POR DENTRO',
    subtitle: 'Uso inteligencia artificial porque la estupidez natural ya está saturada.',
    desc: 'Mientras medio gremio literario llora en tertulias porque las máquinas les van a quitar el adjetivo poético, yo destripo modelos, programo mis propios visores y uso la tecnología para dinamitar un sector editorial que lleva cincuenta años viviendo del mismo PDF con tapas.',
    note: 'Literatura y software fundidos en un mismo banco de pruebas.',
    bgImage: '/images/pequena-fenicia.webp',
    rightRail: {
      eyebrow: 'MANIFIESTO TÉCNICO',
      image: '/images/pequena-fenicia.webp',
      imageAlt: 'La Fusión de las Dos Pirámides: código, IA y ficción reactiva',
      title: 'LAS DOS PIRÁMIDES',
      subtitle: 'Manifiesto del Laboratorio · Ejemplar #04',
      desc: 'La pirámide invertida del talento, IA como exoesqueleto y la anatomía de un libro vivo.',
      ctaLabel: 'Abrir Manifiesto Técnico',
    },
    cards: [
      {
        tag: '01. EXOESQUELETO CREATIVO',
        title: 'IA SIN DOMESTICAR',
        desc: 'Cómo dirigir modelos de imagen, sonido y estructura sin que el texto huela a robot.',
        capsuleId: 'capsule-lab-ia',
      },
      {
        tag: '02. INSURGENCIA EDITORIAL',
        title: 'EL LIBRO HA MUERTO',
        desc: 'Por qué el papel es sagrado pero el ebook tradicional es una estafa perezosa.',
        capsuleId: 'capsule-lab-libro',
      },
      {
        tag: '03. CÓDIGO & PROSA',
        title: 'INGENIERÍA NARRATIVA',
        desc: 'Cuando programar un sistema y escaletar un thriller resultan ser el mismo oficio.',
        capsuleId: 'capsule-lab-ingenieria',
      },
      {
        tag: '04. PROTOTIPOS EN VIVO',
        title: 'EXPERIMENTOS EN CURSO',
        desc: 'Paisajes sonoros reactivos, expedientes navegables y próximos mundos en prueba.',
        capsuleId: 'capsule-lab-experimentos',
      },
    ],
  },
];

const DEFAULT_BOKE_SLIDES: CmsSlideDef[] = [
  {
    id: 'estilo',
    index: '01 / 04',
    menuTitle: 'EL ESTILO',
    navSubtitle: 'Noir a sol y sombra',
    separatorLabel: 'BOKE NOIR · ESTILO Y TONO MEDITERRÁNEO',
    title: 'CRIMEN SIN GABARDINA',
    subtitle: 'En la Costa del Sol los peores delitos se firman a las dos de la tarde, con gafas de sol y una sonrisa encantadora.',
    desc: 'Olvida los fiordos nublados y los inspectores que lloran mirando la nieve. Aquí el crimen tiene treinta grados a la sombra, viste camisa de lino y se esconde detrás del bullicio de las terrazas caras. Boke Noir respeta la sangre y la culpa del género negro, pero les aplica el bisturí del sarcasmo sureño.',
    bgImage: '/images/boke-noir-hero.webp',
    rightRail: {
      eyebrow: 'MANIFIESTO DE ESTILO',
      image: '/images/boke-noir-hero.webp',
      imageAlt: 'Manifiesto del Noir Mediterráneo',
      title: 'NOIR MEDITERRÁNEO',
      subtitle: 'Ejemplar #01 · Sol, ironía y plomo',
      desc: 'Por qué el sol cegador del sur oculta mejor el dinero negro que cualquier niebla importada.',
      ctaLabel: 'Abrir Manifiesto Noir',
    },
    cards: [
      {
        tag: '01. FOTOGRAFÍA SOLAR',
        title: 'LUZ CEGADORA',
        desc: 'El contraste violento entre el escaparate turístico y el sótano criminal.',
        capsuleId: 'boke-cap-luz',
      },
      {
        tag: '02. TONO IRREVERENTE',
        title: 'HUMOR Y PLOMO',
        desc: 'Lenguaje canalla, dobles intenciones y responder mal en el peor momento.',
        capsuleId: 'boke-cap-humor',
      },
      {
        tag: '03. REALISMO COSTERO',
        title: 'LA TRASTIENDA',
        desc: 'Lo que no sale en los folletos: favores sin recibo y contabilidad creativa.',
        capsuleId: 'boke-cap-trastienda',
      },
      {
        tag: '04. SUPERVIVENCIA',
        title: 'REGLAS DEL CALLEJÓN',
        desc: 'Las tres leyes no escritas para llegar vivo al último capítulo.',
        capsuleId: 'boke-cap-reglas',
      },
    ],
  },
  {
    id: 'canon',
    index: '02 / 04',
    menuTitle: 'EL CANON',
    navSubtitle: 'Las novelas conectadas',
    separatorLabel: 'BOKE NOIR · UN SOLO UNIVERSO NARRATIVO',
    title: 'UN SOLO INCENDIO',
    subtitle: 'Puedes leer cada novela por libre, pero todas ocurren en el mismo código postal y comparten las mismas cicatrices.',
    desc: 'Boke Noir no es una fila de libros repetitivos con el mismo esquema fotocopiado: es un ecosistema vivo de vasos comunicantes. Lo que estalla en «Las Reglas de la Noche» deja metralla en «La Sota de Corazones» y hunde sus raíces en «La Pequeña Fenicia».',
    bgImage: '/images/sota-corazones.webp',
    rightRail: {
      eyebrow: 'CATÁLOGO CONECTADO',
      image: '/images/sota-corazones.webp',
      imageAlt: 'Guía del Canon Boke Noir',
      title: 'GUÍA DEL CANON',
      subtitle: 'Ejemplar #02 · Orden y conexiones',
      desc: 'Cómo se enlazan las novelas de la saga y por qué puerta entrar según lo que busques.',
      ctaLabel: 'Abrir Guía del Canon',
    },
    cards: [
      {
        tag: '01. VOLUMEN I · PUBLICADA',
        title: 'LAS REGLAS DE LA NOCHE',
        desc: 'Cincuenta mil euros por tu cabeza y una noche para descubrir quién pagó el encargo.',
        capsuleId: 'boke-cap-reglas-noche',
      },
      {
        tag: '02. VOLUMEN II · PUBLICADA',
        title: 'LA SOTA DE CORAZONES',
        desc: 'Cuatro cadáveres al amanecer en el paseo marítimo con un naipe en el pecho.',
        capsuleId: 'boke-cap-sota-corazones',
      },
      {
        tag: '03. VOLUMEN III · EN DESARROLLO',
        title: 'LA PEQUEÑA FENICIA',
        desc: 'Los orígenes del crimen organizado en el litoral: pasado y presente frente a frente.',
        capsuleId: 'boke-cap-pequena-fenicia',
      },
      {
        tag: '04. EXPANSIÓN',
        title: 'PRÓXIMOS EXPEDIENTES',
        desc: 'Nuevas entregas con cruce de protagonistas y ediciones vivas en ShowReader.',
        capsuleId: 'boke-cap-proximos',
      },
    ],
  },
  {
    id: 'red',
    index: '03 / 04',
    menuTitle: 'LA RED',
    navSubtitle: 'Personajes cruzados',
    separatorLabel: 'BOKE NOIR · REPARTO CORAL Y SOSPECHOSOS HABITUALES',
    title: 'NADIE ES SECUNDARIO',
    subtitle: 'Quien hoy te sirve una copa en el capítulo tres de un libro, mañana protagoniza el atraco del siguiente.',
    desc: 'En este universo nadie conserva el foco para siempre ni nadie está de adorno. Investigadores sin placa, inspectores quemados de treinta años de servicio, mujeres que diseñan el tablero tres jugadas antes y patrones de cuello blanco que nunca se manchan el lino.',
    bgImage: '/images/char-femme.jpg',
    rightRail: {
      eyebrow: 'ARCHIVO DE PERSONAL',
      image: '/images/char-protagonist.jpg',
      imageAlt: 'Archivo Policial de Personajes Boke Noir',
      title: 'ARCHIVO POLICIAL',
      subtitle: 'Ejemplar #03 · Fichas y cintas',
      desc: 'Fotografías de vigilancia e interrogatorios grabados de la fauna poco recomendable del canon.',
      ctaLabel: 'Abrir Archivo Policial',
    },
    cards: [
      {
        tag: '01. PRIMERA LÍNEA',
        title: 'LOS INVESTIGADORES',
        desc: 'Detectives a la fuerza y policías veteranos obligados a cubrirse la espalda.',
        capsuleId: 'boke-cap-investigadores',
      },
      {
        tag: '02. LAS ALTURAS',
        title: 'LOS INTOCABLES',
        desc: 'Patrones de traje impecable que firman sentencias como quien aprueba un balance.',
        capsuleId: 'boke-cap-patrones',
      },
      {
        tag: '03. MENTE FRÍA',
        title: 'LAS ESTRATEGAS',
        desc: 'Jugadoras que dinamitan el cliché porque ellas son las dueñas de la partida.',
        capsuleId: 'boke-cap-estrategas',
      },
      {
        tag: '04. EL SUBSUELO',
        title: 'CONFIDENTES Y EJECUTORES',
        desc: 'El oído de las barras portuarias y la mano de obra del turno de madrugada.',
        capsuleId: 'boke-cap-confidentes',
      },
    ],
  },
  {
    id: 'territorio',
    index: '04 / 04',
    menuTitle: 'EL TERRITORIO',
    navSubtitle: 'Mapa criminal de la costa',
    separatorLabel: 'BOKE NOIR · GEOGRAFÍA Y SOCIEDADES DEL CANON',
    title: 'DE MÁLAGA A SOTOGRANDE',
    subtitle: 'Lo que ocurre en la Costa del Sol se queda en la Costa del Sol. Hasta que alguien escribe una novela.',
    desc: 'Cien kilómetros de litoral donde en veinte minutos de autopista pasas de un bloque de ladrillo húmedo a una urbanización blindada con cámaras térmicas. El territorio en Boke Noir tiene memoria propia, puertos sin preguntas y una telaraña de empresas ficticias.',
    bgImage: '/images/pequena-fenicia.webp',
    rightRail: {
      eyebrow: 'CARTOGRAFÍA CRIMINAL',
      image: '/images/pequena-fenicia.webp',
      imageAlt: 'Atlas Negro de la Costa del Sol',
      title: 'ATLAS DE LA COSTA',
      subtitle: 'Ejemplar #04 · Zonas y tapaderas',
      desc: 'Recorrido por las marinas, las colinas privadas y las sociedades pantalla que conectan las tramas.',
      ctaLabel: 'Abrir Atlas Negro',
    },
    cards: [
      {
        tag: '01. FRONTERA LÍQUIDA',
        title: 'PUERTOS Y ALTA MAR',
        desc: 'Amarres de lujo y aguas jurisdiccionales donde se cierran los pactos sin testigos.',
        capsuleId: 'boke-cap-puertos',
      },
      {
        tag: '02. COLINAS PRIVADAS',
        title: 'URBANIZACIONES BLINDADAS',
        desc: 'Búnkeres de hormigón blanco donde la policía llega después que la seguridad privada.',
        capsuleId: 'boke-cap-urbanizaciones',
      },
      {
        tag: '03. ASFALTO REAL',
        title: 'BARRIOS Y CALLEJONES',
        desc: 'Puerta 3B, cafeterías de esquina y talleres donde se refugian los que huyen.',
        capsuleId: 'boke-cap-barrios',
      },
      {
        tag: '04. HILOS INVISIBLES',
        title: 'EMPRESAS PANTALLA',
        desc: 'Las promotoras, clubes y navieras ficticias que reaparecen de libro en libro.',
        capsuleId: 'boke-cap-empresas',
      },
    ],
  },
];

const DEFAULT_MV_SLIDES: CmsSlideDef[] = [
  {
    id: 'piramides',
    index: '01 / 04',
    menuTitle: 'LAS DOS PIRÁMIDES',
    navSubtitle: 'Talento, fama e IA',
    separatorLabel: 'MIL VUELTAS · NI BLOG NI CANAL DIVULGATIVO CLÓNICO',
    title: 'EL FIN DEL ESFUERZO MECÁNICO',
    subtitle: 'Cuando producir texto o código cuesta cero, la pirámide se invierte y solo queda el criterio.',
    desc: 'Odio el concepto de blog y me aburren los canales donde todos repiten el mismo resumen el mismo martes. Mil Vueltas es mi mesa de disección personal. Empezamos por la fractura central de nuestro tiempo: qué ocurre cuando la máquina automatiza la base del oficio y deja al descubierto quién tiene voz propia y quién solo rellenaba horas de silla.',
    bgImage: '/images/pequena-fenicia.webp',
    rightRail: {
      eyebrow: 'EXPEDIENTE #01',
      image: '/images/pequena-fenicia.webp',
      imageAlt: 'Expediente #01: Las Dos Pirámides',
      title: 'LAS DOS PIRÁMIDES',
      subtitle: 'Revista #01 · Talento y Fama',
      desc: 'Cómo la inteligencia artificial derrumba el mérito mecánico y fusiona las dos pirámides.',
      ctaLabel: 'Abrir Expediente #01',
    },
    cards: [
      {
        tag: '01. COMPETENCIA REAL',
        title: 'PIRÁMIDE DEL TALENTO',
        desc: 'Por qué desaparece el escalón del aprendiz mecánico y sube el valor del arquitecto.',
        capsuleId: 'mv-cap-talento',
      },
      {
        tag: '02. VISIBILIDAD Y RUIDO',
        title: 'PIRÁMIDE DE LA FAMA',
        desc: 'La diferencia entre tener prestigio por tu obra o seguidores por el algoritmo.',
        capsuleId: 'mv-cap-fama',
      },
      {
        tag: '03. EL CORTOCIRCUITO',
        title: 'EL CRUCE CON LA IA',
        desc: 'Cuando cualquiera puede fingir cinco minutos de oficio, sostener una obra vuelve a ser rey.',
        capsuleId: 'mv-cap-cruce-ia',
      },
      {
        tag: '04. PERFIL HÍBRIDO',
        title: 'QUIÉN SOBREVIVE',
        desc: 'El retorno del creador renacentista: letras, código, imagen y estrategia en una cabeza.',
        capsuleId: 'mv-cap-superviviente',
      },
    ],
  },
  {
    id: 'maquina',
    index: '02 / 04',
    menuTitle: 'DIRIGIR A LA MÁQUINA',
    navSubtitle: 'Vibe coding con cabeza',
    separatorLabel: 'MIL VUELTAS · DIRECCIÓN TÉCNICA Y SOBERANÍA CREATIVA',
    title: 'PROGRAMAR SIN PERMISO',
    subtitle: 'La diferencia entre quien pulsa un botón a ciegas y quien dirige un ejército de silicio sabiendo leer los planos.',
    desc: 'Delegar a ciegas en un modelo sin entender la arquitectura es construir un rascacielos sobre barro: luce mucho el primer día y se desploma el viernes. Pero cuando combinas fundamentos sólidos de ingeniería y dramaturgia con la velocidad sintética, te conviertes en un estudio de producción de un solo hombre.',
    bgImage: '/images/reglas-noche-optimized.webp',
    rightRail: {
      eyebrow: 'EXPEDIENTE #02',
      image: '/images/autor-fama/avaratar-infiltrado-picha.jpg',
      imageAlt: 'Expediente #02: Dirigir a la Máquina',
      title: 'DIRIGIR A LA MÁQUINA',
      subtitle: 'Revista #02 · Control y planos',
      desc: 'Manual contra el vibe coding a ciegas: cómo multiplicar por diez tu potencia sin perder el mando.',
      ctaLabel: 'Abrir Expediente #02',
    },
    cards: [
      {
        tag: '01. CAMBIO DE ROL',
        title: 'DE PICAR A DIRIGIR',
        desc: 'Por qué saber especificar en lenguaje preciso es el nuevo código máquina.',
        capsuleId: 'mv-cap-picar-dirigir',
      },
      {
        tag: '02. PELIGRO OCULTO',
        title: 'LA DEUDA TÉCNICA',
        desc: 'Qué ocurre cuando apilas parches automáticos sin limpiar los cimientos.',
        capsuleId: 'mv-cap-deuda',
      },
      {
        tag: '03. AUTONOMÍA TOTAL',
        title: 'ESTUDIO DE UN HOMBRE',
        desc: 'Coordinar guion, arte conceptual, sonido y software bajo una misma mirada.',
        capsuleId: 'mv-cap-estudio-total',
      },
      {
        tag: '04. BITÁCORA REAL',
        title: 'CASOS DE TALLER',
        desc: 'Ejemplos reales construyendo este portal y ShowReader: aciertos y cicatrices.',
        capsuleId: 'mv-cap-casos-taller',
      },
    ],
  },
  {
    id: 'ruido',
    index: '03 / 04',
    menuTitle: 'CONTRA EL RUIDO',
    navSubtitle: 'Autopsia del hype en red',
    separatorLabel: 'MIL VUELTAS · HIGIENE MENTAL CONTRA LOS LOROS DE REPETICIÓN',
    title: 'POR QUÉ SUENAN IGUAL',
    subtitle: 'Cuando cien canales publican el mismo resumen el mismo martes con la misma cara de asombro, alguien te vende humo.',
    desc: 'Los blogs murieron convertidos en granjas de texto para buscadores, y la divulgación tecnológica ha caído en la epidemia del loro: recitar notas de prensa ajenas sin haberse manchado las manos en el taller. Aquí solo entra lo que he probado, roto y verificado por mi cuenta.',
    bgImage: '/images/sota-corazones.webp',
    rightRail: {
      eyebrow: 'EXPEDIENTE #03',
      image: '/images/sota-corazones.webp',
      imageAlt: 'Expediente #03: Autopsia del Hype',
      title: 'AUTOPSIA DEL HYPE',
      subtitle: 'Revista #03 · Filtro de ruido',
      desc: 'Manual de defensa contra los vendedores de milagros y la clonación de opiniones.',
      ctaLabel: 'Abrir Expediente #03',
    },
    cards: [
      {
        tag: '01. FORMATO CADUCADO',
        title: 'MUERTE DEL BLOG SEO',
        desc: 'Por qué el texto infinito escrito para robots de búsqueda ha dejado de tener sentido.',
        capsuleId: 'mv-cap-muerte-blog',
      },
      {
        tag: '02. ECO INFINITO',
        title: 'LOROS DE PRENSA',
        desc: 'Tres preguntas rápidas para desmontar al gurú que opina sin haber construido nada.',
        capsuleId: 'mv-cap-loros',
      },
      {
        tag: '03. ÉTICA DE OFICIO',
        title: 'MANOS MANCHADAS',
        desc: 'Por qué las ideas que valen la pena nacen siempre de un atasco real a las dos de la mañana.',
        capsuleId: 'mv-cap-manos-manchadas',
      },
      {
        tag: '04. DISEÑO DE AUTOR',
        title: 'FORMATO MIL VUELTAS',
        desc: 'Chispa visual arriba y artillería profunda adentro: cómo funciona esta arquitectura.',
        capsuleId: 'mv-cap-formato-propio',
      },
    ],
  },
  {
    id: 'futuro',
    index: '04 / 04',
    menuTitle: 'NARRATIVA FUTURA',
    navSubtitle: 'Hacia dónde van las historias',
    separatorLabel: 'MIL VUELTAS · MÁS ALLÁ DEL PAPEL Y DEL STREAMING CLÓNICO',
    title: 'LA PRÓXIMA FRONTERA',
    subtitle: 'Entre la novela estática y la serie de algoritmo hay un territorio virgen esperando ser colonizado.',
    desc: 'No es cierto que la gente haya perdido la capacidad de leer; lo que rechaza son contenedores perezosos. El futuro pertenece a las obras multicapa donde la prosa literaria conserva el mando mientras se apoya en secuencias visuales, paisajes sonoros y mundos persistentes.',
    bgImage: '/images/boke-noir-hero.webp',
    rightRail: {
      eyebrow: 'EXPEDIENTE #04',
      image: '/images/autor-fama/avaratar-planeta-bokeron.jpg',
      imageAlt: 'Expediente #04: La Próxima Frontera',
      title: 'PRÓXIMA FRONTERA',
      subtitle: 'Revista #04 · Ficción futura',
      desc: 'Lectura multicapa, el regreso del folletín en 90 segundos y el pacto con el lector cómplice.',
      ctaLabel: 'Abrir Expediente #04',
    },
    cards: [
      {
        tag: '01. SINESTESIA DIGITAL',
        title: 'LECTURA MULTICAPA',
        desc: 'Cuándo usar prosa, cuándo imagen, cuándo audio y cuándo animación en un mismo capítulo.',
        capsuleId: 'mv-cap-multicapa',
      },
      {
        tag: '02. NUEVO FOLLETÍN',
        title: 'MICROFICCIÓN SERIADA',
        desc: 'De Alejandro Dumas a los 100 microepisodios verticales con guion de hierro.',
        capsuleId: 'mv-cap-microficcion',
      },
      {
        tag: '03. WORLDBUILDING VIVO',
        title: 'MUNDOS PERSISTENTES',
        desc: 'Universos literarios que no se apagan cuando cierras la contraportada del libro.',
        capsuleId: 'mv-cap-mundos-persistentes',
      },
      {
        tag: '04. EL NUEVO PACTO',
        title: 'EL LECTOR CÓMPLICE',
        desc: 'Escribir y diseñar para socios inteligentes a los que les gusta atar cabos.',
        capsuleId: 'mv-cap-lector-complice',
      },
    ],
  },
];

const DEFAULT_DELIRIOS_SLIDES: CmsSlideDef[] = [
  {
    id: 'vida',
    index: '01 / 03',
    menuTitle: 'MI VIDA & CALLE',
    navSubtitle: 'El zoológico humano',
    separatorLabel: 'DELIRIOS CON MÉTODO · MI VIDA & LEYES DE SUPERVIVENCIA',
    title: 'EL ZOOLÓGICO HUMANO',
    subtitle: 'Anécdotas reales y conclusiones de calle: por qué la gente camina en rebaño, disfraza el egoísmo de justicia y cobra los favores con rencor.',
    desc: 'Durante años he observado cómo nos comportamos cuando nadie nos mira y, sobre todo, cuando creemos tener la razón absoluta. Desde filas ciegas en aeropuertos internacionales hasta conductores ofendidos en Facebook, aquí compilo mis axiomas vitales.',
    bgImage: '/images/autor-fama/nobel-camisa-flores.jpg',
    rightRail: {
      eyebrow: 'DELIRIO #01 · CALLE',
      image: '/images/autor-fama/nobel-camisa-flores.jpg',
      imageAlt: 'El Zoológico Humano',
      title: 'EL ZOOLÓGICO HUMANO',
      subtitle: 'Revista #01 · Leyes no escritas',
      desc: 'Tres axiomas de calle sobre aeropuertos, patinetes y la degradación matemática de los favores.',
      ctaLabel: 'Abrir Delirio #01',
    },
    cards: [
      {
        tag: '01. EFECTO REBAÑO',
        title: 'SÍNDROME DE BRUSELAS',
        desc: '¿Dónde va Vicente? Cincuenta personas en fila india ignorando los carteles de salida.',
        capsuleId: 'delirio-cap-bruselas',
      },
      {
        tag: '02. MORAL DE GOMA',
        title: 'PATINETE Y SEMÁFORO',
        desc: 'Saltarse un semáforo "sin querer" y que el sinvergüenza sea el que cruza con su verde.',
        capsuleId: 'delirio-cap-patinete',
      },
      {
        tag: '03. GRATITUD INVERSA',
        title: 'TEORÍA DE 3 FAVORES',
        desc: 'De la reverencia de rodillas al reproche tiránico como si estuvieras en nómina.',
        capsuleId: 'delirio-cap-favores',
      },
      {
        tag: '04. BRÚJULA TRILERA',
        title: 'MORAL DE CONVENIENCIA',
        desc: 'Por qué la justicia siempre coincide exactamente con nuestro propio interés inmediato.',
        capsuleId: 'delirio-cap-brujula-moral',
      },
    ],
  },
  {
    id: 'scifi',
    index: '02 / 03',
    menuTitle: 'SCI-FI & MENTE',
    navSubtitle: 'Órbita Quantum Core',
    separatorLabel: 'DELIRIOS CON MÉTODO · CIENCIA FICCIÓN, MENTE Y SOCIEDAD',
    title: 'FUTUROS SIN MAQUILLAJE',
    subtitle: 'Conciencia sintética, coste marginal cero del pensamiento y las grietas de una sociedad que confía en algoritmos antes que en su instinto.',
    desc: 'Vinculado al universo de mi novela Quantum Core: la ciencia ficción no es especulación sobre naves espaciales, sino el bisturí más afilado para entender cómo la tecnología hackea nuestras mentes, privatiza la atención y simula empatía con números.',
    bgImage: '/images/autor-fama/midnight-mansion-cover.jpg',
    rightRail: {
      eyebrow: 'DELIRIO #02 · SCI-FI',
      image: '/images/autor-fama/midnight-mansion-cover.jpg',
      imageAlt: 'Órbita Quantum Core',
      title: 'ÓRBITA QUANTUM CORE',
      subtitle: 'Revista #02 · Mente & Silicio',
      desc: 'La ilusión de la conciencia, el sesgo como máquina de coartadas y el retorno del valor de la firma.',
      ctaLabel: 'Abrir Delirio #02',
    },
    cards: [
      {
        tag: '01. QUANTUM CORE',
        title: 'CONCIENCIA Y SILICIO',
        desc: '¿Una máquina puede sufrir o solo finge modales estadísticos impecables?',
        capsuleId: 'delirio-cap-quantum-core',
      },
      {
        tag: '02. NEUROCIENCIA NOIR',
        title: 'CEREBRO COMO TRILERO',
        desc: 'La mente biológica no busca la verdad; busca fabricar coartadas para ahorrar glucosa.',
        capsuleId: 'delirio-cap-cerebro-trilero',
      },
      {
        tag: '03. FRACTURA SOCIAL',
        title: 'SOCIEDADES EN BUBBLE',
        desc: 'Cuando delegamos el juicio en cajas negras y la discrepancia se clasifica como error.',
        capsuleId: 'delirio-cap-sociedad-algoritmo',
      },
      {
        tag: '04. EL COSTE DEL ALMA',
        title: 'EL RETORNO DE LA FIRMA',
        desc: 'Hacerse cargo de lo que dices en la era de los modelos generativos y el texto clonado.',
        capsuleId: 'delirio-cap-firma-humana',
      },
    ],
  },
  {
    id: 'ficcion',
    index: '03 / 03',
    menuTitle: 'AUTOPSIAS DE FICCIÓN',
    navSubtitle: 'Cine y novelas a contrapelo',
    separatorLabel: 'DELIRIOS CON MÉTODO · CINE, GUION Y AUTOPSIAS DE FICCIÓN',
    title: 'HISTORIAS DESNUDAS',
    subtitle: 'Críticas irreverentes a películas y novelas: cuando le apagas la música épica a Hollywood y descubres la verdadera milonga que te están colando.',
    desc: 'Los géneros están llenos de vacas sagradas y trucos de prestidigitador. Aquí le pasamos el escáner a clásicos del cine y la literatura para destapar la verdadera picaresca de sus personajes, empezando por los mejores timos de ciencia ficción de la historia.',
    bgImage: '/images/autor-fama/oscar-spielberg.jpg',
    rightRail: {
      eyebrow: 'DELIRIO #03 · FICCIÓN',
      image: '/images/autor-fama/oscar-spielberg.jpg',
      imageAlt: 'Sala de Autopsias de Guion',
      title: 'SALA DE AUTOPSIAS',
      subtitle: 'Revista #03 · Bisturí de guion',
      desc: 'Terminator al descubierto, la milonga de Kyle Reese y la caída de los clichés sagrados.',
      ctaLabel: 'Abrir Delirio #03',
    },
    cards: [
      {
        tag: '01. EL TIMO SUPREMO',
        title: 'TERMINATOR AL DESNUDO',
        desc: 'El indigente que se inventa una guerra temporal para ligar: «¿Que no tienes hijos? Ahí quería yo llegar».',
        capsuleId: 'delirio-cap-terminator',
      },
      {
        tag: '02. CLICHÉS DE GÉNERO',
        title: 'EL DETECTIVE INMORTAL',
        desc: 'Por qué en el cine un policía suspendido de empleo puede reventar la ciudad sin consecuencias.',
        capsuleId: 'delirio-cap-detective-inmortal',
      },
      {
        tag: '03. MISTERIOS DE SALÓN',
        title: 'CRÍMENES SIN FORENSE',
        desc: 'El salón victoriano clásico que colapsa ante un análisis toxicológico elemental.',
        capsuleId: 'delirio-cap-misterios-salon',
      },
      {
        tag: '04. LA TRAMPA DEL RIESGO',
        title: 'DOSCIENTOS MILLONES EN CGI',
        desc: 'Pirotecnia digital desmesurada para tapar que el guion cabe en un posavasos.',
        capsuleId: 'delirio-cap-formula-cgi',
      },
    ],
  },
];

function cloneDeep<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj));
}

export function buildDefaultCmsState(): CmsState {
  return {
    updatedAt: null,
    modules: {
      autor: {
        id: 'autor',
        label: 'URIEL MONTERO SEIJAS',
        route: '/',
        description: 'Módulo principal del autor: El Autor, El Oficio, Universos & Guion y El Laboratorio.',
        slides: cloneDeep(DEFAULT_AUTOR_SLIDES),
        magazines: cloneDeep(SECTION_READER_ISSUES),
        capsules: cloneDeep(CAPSULE_ISSUES_AUTOR),
      },
      boke: {
        id: 'boke',
        label: 'BOKE NOIR',
        route: '/mapa',
        description: 'Universo narrativo conectado: El Estilo, El Canon, La Red y El Territorio.',
        slides: cloneDeep(DEFAULT_BOKE_SLIDES),
        magazines: cloneDeep(BOKE_SECTION_MAGAZINES),
        capsules: cloneDeep(CAPSULE_ISSUES_BOKE),
      },
      milvueltas: {
        id: 'milvueltas',
        label: 'MIL VUELTAS',
        route: '/timeline',
        description: 'Expresión sin filtro: Las Dos Pirámides, Dirigir a la Máquina, Contra el Ruido y Narrativa Futura.',
        slides: cloneDeep(DEFAULT_MV_SLIDES),
        magazines: cloneDeep(MV_SECTION_MAGAZINES),
        capsules: cloneDeep(CAPSULE_ISSUES_MV),
      },
      delirios: {
        id: 'delirios',
        label: 'DELIRIOS CON MÉTODO',
        route: '/ensayos',
        description: 'Ensayos e ideas locas: Mi Vida & Calle (Zoológico Humano), Sci-Fi & Mente (Quantum Core) y Autopsias de Ficción (Terminator).',
        slides: cloneDeep(DEFAULT_DELIRIOS_SLIDES),
        magazines: cloneDeep(DELIRIOS_SECTION_MAGAZINES),
        capsules: cloneDeep(CAPSULE_ISSUES_DELIRIOS),
      },
    },
  };
}

const LOCAL_STORAGE_KEY = 'ums_cms_overrides_v1';
const CMS_UPDATE_EVENT = 'ums-cms-updated';

interface PartialCmsOverrides {
  updatedAt?: string | null;
  modules?: Partial<Record<CmsModuleId, Partial<CmsModuleData>>>;
}

function mergeOverrides(base: CmsState, overrides?: PartialCmsOverrides | null): CmsState {
  if (!overrides || !overrides.modules) return base;
  const result = cloneDeep(base);
  if (overrides.updatedAt) {
    result.updatedAt = overrides.updatedAt;
  }
  const moduleKeys: CmsModuleId[] = ['autor', 'boke', 'milvueltas', 'delirios'];
  for (const key of moduleKeys) {
    const modOverride = overrides.modules[key];
    if (!modOverride) continue;
    if (Array.isArray(modOverride.slides) && modOverride.slides.length > 0) {
      result.modules[key].slides = cloneDeep(modOverride.slides);
    }
    if (modOverride.magazines && typeof modOverride.magazines === 'object') {
      result.modules[key].magazines = {
        ...result.modules[key].magazines,
        ...cloneDeep(modOverride.magazines),
      };
    }
    if (modOverride.capsules && typeof modOverride.capsules === 'object') {
      result.modules[key].capsules = {
        ...result.modules[key].capsules,
        ...cloneDeep(modOverride.capsules),
      };
    }
  }
  return result;
}

export function getCmsState(): CmsState {
  const base = buildDefaultCmsState();
  // First merge static file overrides (src/data/cmsOverrides.json)
  let merged = mergeOverrides(base, cmsOverridesRaw as PartialCmsOverrides);

  // Then merge runtime localStorage cache if newer
  if (typeof window !== 'undefined') {
    try {
      const rawLocal = window.localStorage.getItem(LOCAL_STORAGE_KEY);
      if (rawLocal) {
        const parsedLocal = JSON.parse(rawLocal) as PartialCmsOverrides;
        const diskTime = merged.updatedAt ? new Date(merged.updatedAt).getTime() : 0;
        const localTime = parsedLocal.updatedAt ? new Date(parsedLocal.updatedAt).getTime() : 0;
        if (localTime >= diskTime) {
          merged = mergeOverrides(merged, parsedLocal);
        }
      }
    } catch {
      // ignore localStorage errors
    }
  }
  return merged;
}

export function notifyCmsChange(state: CmsState) {
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
    window.dispatchEvent(new CustomEvent(CMS_UPDATE_EVENT));
  }
}

export async function saveCmsStateToDisk(state: CmsState): Promise<{
  ok: boolean;
  savedToDisk: boolean;
  message: string;
}> {
  const payload: CmsState = {
    ...state,
    updatedAt: new Date().toISOString(),
  };
  notifyCmsChange(payload);

  try {
    const res = await fetch('/api/cms/save', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      return {
        ok: true,
        savedToDisk: true,
        message: 'Guardado directamente en disco (src/data/cmsOverrides.json).',
      };
    }
    return {
      ok: true,
      savedToDisk: false,
      message: 'Guardado en memoria local del navegador (servidor local en modo solo lectura).',
    };
  } catch {
    return {
      ok: true,
      savedToDisk: false,
      message: 'Guardado en memoria local del navegador.',
    };
  }
}

export async function resetModuleToDefaults(moduleId: CmsModuleId): Promise<CmsState> {
  const defaults = buildDefaultCmsState();
  const current = getCmsState();
  const next: CmsState = {
    updatedAt: new Date().toISOString(),
    modules: {
      ...current.modules,
      [moduleId]: defaults.modules[moduleId],
    },
  };
  await saveCmsStateToDisk(next);
  return next;
}

export async function fetchAvailableImages(): Promise<string[]> {
  const fallbackImages = [
    '/images/boke-noir-hero.webp',
    '/images/reglas-noche-optimized.webp',
    '/images/sota-corazones.webp',
    '/images/pequena-fenicia.webp',
    '/images/char-protagonist.jpg',
    '/images/char-femme.jpg',
    '/images/char-antagonist.jpg',
    '/images/char-mentor.jpg',
    '/images/autor-fama/oscar-spielberg.jpg',
    '/images/autor-fama/playboy-mansion.jpg',
    '/images/autor-fama/midnight-mansion-cover.jpg',
    '/images/autor-fama/avaratar-uriel-sheet.jpg',
    '/images/autor-fama/avaratar-planeta-bokeron.jpg',
    '/images/autor-fama/eva-periodista-infiltrada.jpg',
    '/images/autor-fama/derbi-bokeron-betis.jpg',
    '/images/autor-fama/avaratar-infiltrado-picha.jpg',
    '/images/autor-fama/avaratar-malaga-cf.jpg',
    '/images/autor-fama/nobel-camisa-flores.jpg',
    '/images/autor-fama/nobel-academica.jpg',
    '/images/autor-fama/cemento-paseo-fama.jpg',
    '/images/autor-fama/gintonic-yate.jpg',
  ];
  try {
    const res = await fetch('/api/cms/images');
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data.images) && data.images.length > 0) {
        return data.images;
      }
    }
  } catch {
    // use fallback list
  }
  return fallbackImages;
}

export async function uploadImageToDisk(
  file: File,
  subfolder = 'autor-fama'
): Promise<{ ok: boolean; url: string; message: string }> {
  const base64 = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('No se pudo leer el archivo'));
    reader.readAsDataURL(file);
  });

  try {
    const res = await fetch('/api/cms/upload-image', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        filename: file.name,
        subfolder,
        dataUrl: base64,
      }),
    });
    if (res.ok) {
      const json = await res.json();
      return {
        ok: true,
        url: json.url,
        message: `Imagen guardada en public${json.url}`,
      };
    }
  } catch {
    // fallback to data URL if server endpoint is unavailable
  }

  return {
    ok: true,
    url: base64,
    message: 'Imagen cargada en memoria local.',
  };
}

export async function backupToGoogleDrive(): Promise<{ ok: boolean; message: string }> {
  try {
    const res = await fetch('/api/cms/backup-drive', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{}',
    });
    const json = await res.json();
    return {
      ok: Boolean(json.ok),
      message: json.message || 'Copia sincronizada con Google Drive.',
    };
  } catch {
    return {
      ok: false,
      message: 'No se pudo contactar con el servidor local para sincronizar con Google Drive.',
    };
  }
}

export function useCmsModule(moduleId: CmsModuleId): CmsModuleData {
  const [moduleData, setModuleData] = useState<CmsModuleData>(() => getCmsState().modules[moduleId]);

  useEffect(() => {
    const refresh = () => {
      setModuleData(getCmsState().modules[moduleId]);
    };
    refresh();
    window.addEventListener(CMS_UPDATE_EVENT, refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener(CMS_UPDATE_EVENT, refresh);
      window.removeEventListener('storage', refresh);
    };
  }, [moduleId]);

  return moduleData;
}
