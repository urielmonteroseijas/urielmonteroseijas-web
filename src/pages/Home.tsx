import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronRight,
  X,
  ArrowRight,
  PenLine,
  Library,
  Newspaper,
  Cpu,
} from 'lucide-react';
import EditorialHeader from '../components/EditorialHeader';
import SectionDropdownMenu, { DropdownMenuItem } from '../components/SectionDropdownMenu';

export interface ModalDetail {
  title: string;
  badge: string;
  eyebrow: string;
  lead: string;
  paragraphs: string[];
}

export interface HomeCardItem {
  tag: string;
  title: string;
  desc: string;
  modalId: string;
}

export interface HomeSlideDef {
  id: string;
  index: string;
  navLabel: string;
  navSubtitle: string;
  eyebrow: string;
  title: string;
  desc: string;
  note: string;
  bgImage?: string;
  teaserImage?: string;
  layout: 'four-cols' | 'three-cols' | 'two-cols';
  cards: HomeCardItem[];
}

export const MODAL_DATA_HOME: Record<string, ModalDetail> = {
  // Parada 01: EL AUTOR
  'modal-dualidad-1': {
    title: 'ESCRITOR / EMPRENDEDOR',
    badge: '01. ENFOQUE',
    eyebrow: 'Dualidades de Autor',
    lead: 'Historias y plataformas propias sin intermediarios ni concesiones al conformismo editorial.',
    paragraphs: [
      'Escribir novela negra y desarrollar arquitecturas independientes de software son dos caras de la misma moneda. Ambos oficios requieren desarmar los mecanismos del engaño y entender cómo las estructuras humanas colapsan ante la presión.',
      'El paradigma del autor que espera pasivamente a que una corporación decida su destino ha muerto. Construir plataformas propias permite que la literatura no sea un artefacto decorativo, sino una experiencia directa con el lector.',
      'No hay intermediarios entre la visión del autor y la pantalla. La independencia técnica es la única garantía de autenticidad artística.',
    ],
  },
  'modal-dualidad-2': {
    title: 'EXPERIMENTADOR / DIVULGADOR',
    badge: '02. MÉTODO',
    eyebrow: 'Laboratorio Crítico',
    lead: 'Trastear en el código antes de teorizar, lejos de los loros de repetición del hype tecnológico.',
    paragraphs: [
      'La inteligencia artificial y los entornos de ejecución modernos están plagados de charlatanes que venden humo sin haber picado una línea de código en su vida.',
      'Mi compromiso es empírico: someter a estrés cada nuevo modelo, explorar interfaces generativas y diseccionar sus limitaciones éticas y funcionales antes de emitir cualquier dictamen.',
      'La divulgación lúcida no busca la complacencia del algoritmo ni el aplauso fácil; busca rescatar el criterio humano en un ecosistema saturado de respuestas automatizadas.',
    ],
  },
  'modal-dualidad-3': {
    title: 'SOÑADOR / REALISTA',
    badge: '03. CRITERIO',
    eyebrow: 'Perspectiva & Anclaje',
    lead: 'Prospección dura con los pies en la tierra: la ambición creativa exige disciplina implacable.',
    paragraphs: [
      'Crear universos de ficción como Boke Noir exige soñar con una libertad sin límites, pero llevarlos a término requiere un rigor casi militar.',
      'Las buenas ideas no valen nada si no van acompañadas de miles de horas frente al cursor, depurando diálogos, calibrando ritmos y verificando la arquitectura de cada escena.',
      'El realismo no cercena la poesía; le otorga filo para cortar la niebla del tópico y anclarse en la memoria del lector.',
    ],
  },

  // Parada 02: EL ANTI-HYPE TECNOLÓGICO
  'modal-ensayo-piramides': {
    title: 'LAS DOS PIRÁMIDES',
    badge: 'EXPEDIENTE #01',
    eyebrow: 'Mil Vueltas · Ensayo Visual',
    lead: 'Talento, fama y dominio de IA en la selva laboral contemporánea.',
    paragraphs: [
      'Durante generaciones, la pirámide de la técnica y la pirámide del mérito compartían una base amplia de esfuerzo repetitivo.',
      'La automatización mediante IA generativa ha demolido esa base: producir texto o código competente ya tiene coste marginal nulo.',
      'Este ensayo desmenuza por qué el valor se desplaza radicalmente a la responsabilidad moral, el criterio personal y la firma auténtica de quien se hace cargo del resultado.',
    ],
  },
  'modal-ensayo-vibecoding': {
    title: 'VIBE CODING CON CABEZA',
    badge: 'EXPEDIENTE #02',
    eyebrow: 'Mil Vueltas · Ensayo Visual',
    lead: 'Cómo levantar sistemas propios dirigiendo a la máquina sin sucumbir a la deuda técnica invisible.',
    paragraphs: [
      'Programar al ritmo del "vibe" es una experiencia seductora que promete resultados inmediatos sin necesidad de dominar los fundamentos.',
      'Sin embargo, cuando el primer servicio colapsa en producción, el "vibe" se desvanece dejando al descubierto una maraña incomprensible.',
      'Uriel Montero propone un protocolo riguroso: emplear los agentes de IA como aceleradores de titanio, manteniendo siempre el control absoluto de la arquitectura y la integridad estructural del software.',
    ],
  },
  'modal-ensayo-archivo': {
    title: 'ARCHIVO COMPLETO',
    badge: 'BIBLIOTECA DE EXPEDIENTES',
    eyebrow: 'Mil Vueltas · Pensamiento Crítico',
    lead: 'El repositorio íntegro de ensayos visuales, cuadernos de código e investigaciones sin censura.',
    paragraphs: [
      'El archivo de Mil Vueltas a la Cabeza recoge todas las piezas producidas sobre la intersección entre narrativa, programación y modelos frontera.',
      'Cada expediente incluye desglose interactivo, esquemas de arquitectura y acceso a cuadernos reproducibles paso a paso.',
      'Diseñado como un antídoto al consumo voraz de píldoras en redes sociales: contenido denso, verificado y concebido para perdurar.',
    ],
  },

  // Parada 03: CRIMEN A SOL Y SOMBRA
  'modal-libro-fenicia': {
    title: 'LA PEQUEÑA FENICIA',
    badge: 'NOVELA NOIR',
    eyebrow: 'Canon Boke Noir',
    lead: 'El origen de las sombras: una investigación que desentierra los cimientos corruptos de la costa.',
    paragraphs: [
      'Entre los restos arqueológicos olvidados y las promociones inmobiliarias de lujo, una desaparición destapa una red de intereses inconfesables en el litoral mediterráneo.',
      'La Pequeña Fenicia consolida el canon con personajes al filo del abismo, donde el calor asfixiante y la salitre actúan como un personaje más.',
      'Una trama sin concesiones que disecciona las heridas del territorio y la imposibilidad de escapar del propio pasado.',
    ],
  },
  'modal-libro-sota': {
    title: 'LA SOTA DE CORAZONES',
    badge: 'NOVELA NOIR',
    eyebrow: 'Canon Boke Noir',
    lead: 'Crimen a sol y sombra: la Costa del Sol como escenario de extorsiones de alta alcurnia y cartas marcadas.',
    paragraphs: [
      'Segunda novela del ciclo y pieza fundamental en la homologación del universo Boke Noir.',
      'Una partida clandestina en las colinas de Marbella desencadena un ajuste de cuentas entre testaferros suizos, yates fondeados en Puerto Banús y crímenes jamás esclarecidos.',
      'La confirmación de un territorio literario donde la luz del sol resulta infinitamente más amenazante que cualquier callejón en penumbra.',
    ],
  },
  'modal-libro-mapa': {
    title: 'MAPA DEL CRIMEN',
    badge: 'CARTOGRAFÍA',
    eyebrow: 'Geografía Narrativa',
    lead: 'Las coordenadas exactas del canon: desde los puertos deportivos hasta las sierras interiores.',
    paragraphs: [
      'Boke Noir no ocurre en un no-lugar: cada escena está geolocalizada con precisión quirúrgica en el mapa de Málaga, Marbella y el litoral andaluz.',
      'Esta cartografía interactiva permite al lector rastrear las rutas de escape, los enclaves de blanqueo de capitales y los puntos clave de cada investigación.',
      'El territorio real contaminado por la ficción criminal más descarnada.',
    ],
  },

  // Parada 04: QUANTUM CORE
  'modal-sr-escalera': {
    title: 'LA ESCALERA DE URIEL',
    badge: 'PROYECTO TRANSMEDIA',
    eyebrow: 'Sistemas Narrativos Nativos',
    lead: 'La ascensión por peldaños de tensión: un relato fractal donde cada decisión altera el ritmo perceptivo.',
    paragraphs: [
      'La Escalera de Uriel es la primera experiencia de ficción viva construida expresamente para el motor ShowReader.',
      'No se trata de un simple hipertexto, sino de un flujo sincronizado de lectura dinámica donde la tipografía reacciona al pulso y la atmósfera visual cambia con la cadencia lectora.',
      'Una exploración en vertical de los laberintos morales que definen la condición humana.',
    ],
  },
  'modal-sr-heavens': {
    title: 'HEAVENSCPAPERS',
    badge: 'UNIVERSO DISTÓPICO',
    eyebrow: 'Sistemas Narrativos Nativos',
    lead: 'Arquitectura vertical, exclusión atmosférica y la privatización total del horizonte.',
    paragraphs: [
      'En un futuro no tan lejano, la superficie ha sido declarada inhabitable y la élite se atrinchera en agujas kilométricas sobre el estrato de nubes contaminadas.',
      'Heavenscapers explora la lucha de clases desde la estratosfera: quienes respiran oxígeno puro contra quienes sobreviven en las raíces de los rascacielos.',
      'Narrado mediante documentos clasificados, transmisiones interceptadas y fragmentos de código del sistema central.',
    ],
  },
  'modal-sr-motor': {
    title: 'MOTOR SHOWREADER',
    badge: 'INGENIERÍA PROPIETARIA',
    eyebrow: 'Sistemas Narrativos Nativos',
    lead: 'La tecnología nativa detrás de la muerte del reproductor pasivo y de la celulosa estática.',
    paragraphs: [
      'ShowReader es un motor desacoplado escrito en TypeScript moderno y WebGL que fusiona la pureza tipográfica con el dinamismo cinematográfico.',
      'Incorpora capas de paralaje 2.5D, micro-frecuencias lumínicas calibradas para el suspense y audio adaptativo en tiempo real.',
      'Una plataforma abierta en versión preliminar que redefine qué significa leer en pantallas en el siglo XXI.',
    ],
  },
  // Nuevos modales (ajuste anti-duplicidad Inicio / Autor)
  'modal-libro-castillo': {
    title: 'SIETE NOCHES EN EL CASTILLO',
    badge: 'NOVELA · 2019',
    eyebrow: 'Misterio y suspense',
    lead: 'El terror tiene nombre y vive entre estas paredes.',
    paragraphs: [
      'Un grupo de desconocidos es invitado a pasar una semana en una fortaleza medieval. Ninguno imagina que está a punto de enfrentarse a sus peores pesadillas.',
      'El castillo guarda secretos centenarios y sus paredes han sido testigos de crímenes que claman venganza desde el más allá.',
    ],
  },
  'modal-libro-bestia': {
    title: 'LA BESTIA',
    badge: 'NOVELA · 2020',
    eyebrow: 'Thriller psicológico',
    lead: 'Todos llevamos un monstruo dentro.',
    paragraphs: [
      'Una novela oscura que explora los límites de la naturaleza humana cuando se enfrenta a sus propios demonios.',
      '¿Qué sucede cuando la línea entre el bien y el mal se difumina? ¿Cuánto estamos dispuestos a sacrificar para proteger lo que amamos?',
    ],
  },
  'modal-libro-reglas': {
    title: 'LAS REGLAS DE LA NOCHE',
    badge: 'NOVELA NOIR · 2021',
    eyebrow: 'Canon Boke Noir',
    lead: 'Si quieres permanecer con vida, tendrás que romper todas tus reglas.',
    paragraphs: [
      'Un detective se enfrenta al caso más importante de su vida: descubrir quién ha puesto precio a su cabeza.',
      'Cuando el pasado regresa con fuerza, deberá enfrentarse a viejos enemigos y aliados que no son lo que parecen. Traiciones, secretos y redención.',
    ],
  },
  'modal-ensayo-manifiesto': {
    title: 'EL MANIFIESTO ANTI-HYPE',
    badge: 'MANIFIESTO',
    eyebrow: 'Mil Vueltas · Pensamiento Crítico',
    lead: 'Cero clickbait, cero tablas de benchmarks y 100% aplicación práctica.',
    paragraphs: [
      'Frente al ruido de los loros de repetición, este manifiesto defiende la experimentación directa y el criterio propio antes de emitir cualquier dictamen sobre una tecnología.',
      'Menos postureo digital y más obra: construir, probar, equivocarse y documentarlo.',
    ],
  },
  'modal-sr-concepto': {
    title: 'CONCEPTO Y ARQUITECTURA',
    badge: 'SHOWREADER',
    eyebrow: 'Ingeniería narrativa propietaria',
    lead: 'La respuesta al reproductor pasivo y a la celulosa estática.',
    paragraphs: [
      'ShowReader es una plataforma en desarrollo que fusiona lectura, capas en paralaje y banda sonora adaptativa en un único visor vivo.',
      'Su arquitectura desacoplada permite que cada historia defina su propio ritmo visual y sonoro.',
    ],
  },
  'modal-sr-mecanicas': {
    title: 'MECÁNICAS DE PULSO Y AUDIO',
    badge: 'SHOWREADER',
    eyebrow: 'Ingeniería narrativa propietaria',
    lead: 'La lectura responde al pulso de la historia.',
    paragraphs: [
      'La tipografía y la atmósfera visual reaccionan a la cadencia lectora y a los momentos de tensión del relato.',
      'El audio adaptativo acompaña cada escena sin imponerse a la lectura.',
    ],
  },
  'modal-sr-roadmap': {
    title: 'HOJA DE RUTA (VERSIÓN 1.0)',
    badge: 'SHOWREADER',
    eyebrow: 'Estado del proyecto',
    lead: 'Versión preliminar en marcha rumbo al estreno oficial.',
    paragraphs: [
      'El motor se encuentra en fase de prototipado avanzado y homologación.',
      'La versión 1.0 consolidará el visor, las mecánicas de pulso y audio, y las primeras historias nativas.',
    ],
  },
};

export const HOME_SLIDES: HomeSlideDef[] = [
  {
    id: 'manifiesto',
    index: '01 / 04',
    navLabel: 'EL MANIFIESTO',
    navSubtitle: 'Propósito y 3 dualidades',
    eyebrow: 'PROPÓSITO & VISIÓN CREATIVA',
    title: 'MÁS OBRA Y MENOS RUIDO',
    desc: 'Un laboratorio independiente donde la novela negra, el guion y el desarrollo de software propio sustituyen al postureo digital y a los loros de repetición.',
    note: 'Novela negra mediterránea, futuros interactivos y una tendencia razonable a desconfiar de las modas digitales.',
    bgImage: '/images/boke-noir-hero.png',
    teaserImage: '/images/siete-noches.jpg',
    layout: 'three-cols',
    cards: [
      {
        tag: '01. ENFOQUE',
        title: 'ESCRITOR / EMPRENDEDOR',
        desc: 'Historias y plataformas propias, sin intermediarios.',
        modalId: 'modal-dualidad-1',
      },
      {
        tag: '02. MÉTODO',
        title: 'EXPERIMENTADOR / DIVULGADOR',
        desc: 'Trastear en el código antes de teorizar.',
        modalId: 'modal-dualidad-2',
      },
      {
        tag: '03. CRITERIO',
        title: 'SOÑADOR / REALISTA',
        desc: 'Ambición creativa con disciplina implacable.',
        modalId: 'modal-dualidad-3',
      },
    ],
  },
  {
    id: 'obras',
    index: '02 / 04',
    navLabel: 'OBRAS PUBLICADAS',
    navSubtitle: '4 novelas: 2019-2021',
    eyebrow: 'CATÁLOGO LITERARIO & CANON',
    title: 'OBRAS PUBLICADAS',
    desc: 'Ficción criminal, suspense psicológico y atmósferas cerradas. Cuatro novelas publicadas entre 2019 y 2021, actualmente en proceso de homologación del canon.',
    note: 'Cuatro novelas, un territorio y la sensación de que nadie sale limpio.',
    bgImage: '/images/reglas-noche.jpg',
    teaserImage: '/images/char-femme.jpg',
    layout: 'four-cols',
    cards: [
      {
        tag: '01. 2019',
        title: 'SIETE NOCHES EN EL CASTILLO',
        desc: 'Siete noches, una fortaleza medieval y secretos centenarios.',
        modalId: 'modal-libro-castillo',
      },
      {
        tag: '02. 2020',
        title: 'LA BESTIA',
        desc: 'Todos llevamos un monstruo dentro.',
        modalId: 'modal-libro-bestia',
      },
      {
        tag: '03. 2021',
        title: 'LAS REGLAS DE LA NOCHE',
        desc: 'Alguien ha puesto precio a la cabeza del detective.',
        modalId: 'modal-libro-reglas',
      },
      {
        tag: '04. 2021',
        title: 'LA SOTA DE CORAZONES',
        desc: 'Un asesino misterioso en la Costa del Sol.',
        modalId: 'modal-libro-sota',
      },
    ],
  },
  {
    id: 'milvueltas',
    index: '03 / 04',
    navLabel: 'MIL VUELTAS',
    navSubtitle: 'Anti-hype & Ensayos visuales',
    eyebrow: 'ENSAYOS VISUALES & CRÍTICA',
    title: 'MIL VUELTAS A LA CABEZA',
    desc: 'Ensayos interactivos y pensamiento crítico lejos de los loros de repetición. Cero clickbait, cero tablas de benchmarks y 100% aplicación práctica.',
    note: 'Pensamiento crítico sobre tecnología, sin clickbait ni humo.',
    bgImage: '/images/sota-corazones.jpg',
    teaserImage: '/images/pequena-fenicia.jpg',
    layout: 'three-cols',
    cards: [
      {
        tag: '01. EXPEDIENTE #01',
        title: 'LAS DOS PIRÁMIDES',
        desc: 'Talento, fama y dominio de IA.',
        modalId: 'modal-ensayo-piramides',
      },
      {
        tag: '02. EXPEDIENTE #02',
        title: 'VIBE CODING CON CABEZA',
        desc: 'Dirigir a la máquina sin deuda técnica invisible.',
        modalId: 'modal-ensayo-vibecoding',
      },
      {
        tag: '03. MANIFIESTO',
        title: 'EL MANIFIESTO ANTI-HYPE',
        desc: 'Criterio humano frente al ruido tecnológico.',
        modalId: 'modal-ensayo-manifiesto',
      },
    ],
  },
  {
    id: 'showreader',
    index: '04 / 04',
    navLabel: 'SHOWREADER',
    navSubtitle: 'Motor interactivo en marcha',
    eyebrow: 'INGENIERÍA NARRATIVA PROPIETARIA',
    title: 'SHOWREADER: EL VISOR VIVO',
    desc: 'La respuesta al reproductor de vídeo pasivo y a la celulosa estática. Una plataforma en desarrollo diseñada para fusionar lectura, capas en paralaje y banda sonora adaptativa.',
    note: 'Una plataforma para que la lectura responda al pulso de la historia.',
    bgImage: '/images/la-bestia.jpg',
    teaserImage: '/images/autor.png',
    layout: 'three-cols',
    cards: [
      {
        tag: '01. CONCEPTO',
        title: 'CONCEPTO Y ARQUITECTURA',
        desc: 'Qué es ShowReader y cómo está construido.',
        modalId: 'modal-sr-concepto',
      },
      {
        tag: '02. MECÁNICAS',
        title: 'MECÁNICAS DE PULSO Y AUDIO',
        desc: 'Ritmo de lectura, paralaje y banda sonora adaptativa.',
        modalId: 'modal-sr-mecanicas',
      },
      {
        tag: '03. ROADMAP',
        title: 'HOJA DE RUTA (VERSIÓN 1.0)',
        desc: 'Hitos hasta el estreno oficial.',
        modalId: 'modal-sr-roadmap',
      },
    ],
  },
];

const HOME_DROPDOWN_ITEMS: DropdownMenuItem[] = [
  { id: 'manifiesto', icon: <PenLine size={18} />, title: 'EL MANIFIESTO', subtitle: 'Propósito y 3 dualidades' },
  { id: 'obras', icon: <Library size={18} />, title: 'OBRAS PUBLICADAS', subtitle: '4 novelas: 2019-2021' },
  { id: 'milvueltas', icon: <Newspaper size={18} />, title: 'MIL VUELTAS', subtitle: 'Anti-hype & Ensayos visuales' },
  { id: 'showreader', icon: <Cpu size={18} />, title: 'SHOWREADER', subtitle: 'Motor interactivo en marcha' },
];

const renderBicolorHeadline = (title: string): React.ReactNode => {
  const customMap: Record<string, [string, string]> = {
    'URIEL MONTERO SEIJAS': ['URIEL', 'MONTERO SEIJAS'],
    'OBRAS PUBLICADAS': ['OBRAS', 'PUBLICADAS'],
    'MIL VUELTAS: ANTI-HYPE': ['MIL VUELTAS:', 'ANTI-HYPE'],
    'SHOWREADER: MOTOR VIVO': ['SHOWREADER:', 'MOTOR VIVO'],
    'MÁS OBRA Y MENOS RUIDO': ['MÁS OBRA', 'Y MENOS RUIDO'],
    'MIL VUELTAS A LA CABEZA': ['MIL VUELTAS', 'A LA CABEZA'],
    'SHOWREADER: EL VISOR VIVO': ['SHOWREADER:', 'EL VISOR VIVO'],
  };
  if (customMap[title]) {
    const [goldPart, whitePart] = customMap[title];
    return (
      <>
        <span className="text-gold">{goldPart}</span>{' '}
        <span className="text-white">{whitePart}</span>
      </>
    );
  }
  const [first, ...rest] = title.split(' ');
  return (
    <>
      <span className="text-gold">{first}</span>{' '}
      <span className="text-white">{rest.join(' ')}</span>
    </>
  );
};

export default function Home() {
  const [currentPage, setCurrentPage] = useState(0);
  const [activeModalKey, setActiveModalKey] = useState<string | null>(null);
  const [isAtmosphereOn, setIsAtmosphereOn] = useState(false);

  const total = HOME_SLIDES.length;

  const goToPage = (idx: number) => {
    if (idx >= 0 && idx < total) {
      setCurrentPage(idx);
    }
  };

  const nextPage = () => goToPage((currentPage + 1) % total);
  const prevPage = () => goToPage((currentPage - 1 + total) % total);

  const currentData = HOME_SLIDES[currentPage];

  const prevSlideData = HOME_SLIDES[(currentPage - 1 + total) % total];
  const nextSlideData = HOME_SLIDES[(currentPage + 1) % total];

  // Navegación por teclado accesible
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeModalKey) {
        if (e.key === 'Escape') setActiveModalKey(null);
        return;
      }
      if (e.key === 'ArrowRight') nextPage();
      if (e.key === 'ArrowLeft') prevPage();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeModalKey, currentPage]);

  const activeModalData = activeModalKey ? MODAL_DATA_HOME[activeModalKey] : null;

  return (
    <div className="h-screen w-full bg-[#0a0a0c] text-[#e6edf3] overflow-hidden flex flex-col justify-between relative selection:bg-cyan selection:text-black pt-16 sm:pt-[72px]">
      {/* Atmósfera Noir: radial glow y grano sutil */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_25%_25%,_rgba(0,229,255,0.06)_0%,_transparent_55%)] z-0 pointer-events-none" />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_75%_75%,_rgba(212,175,55,0.05)_0%,_transparent_50%)] z-0 pointer-events-none" />
      <div className="fixed inset-0 film-grain opacity-25 z-0 pointer-events-none" />

      {/* Fondo cinematográfico de la diapositiva actual con fundido suave y máscara lateral */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentData.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.35 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 w-full h-full z-0 pointer-events-none"
        >
          <img
            src={currentData.bgImage || '/images/boke-noir-hero.png'}
            alt=""
            className="w-full h-full object-cover object-right md:object-[80%_center]"
            style={{
              maskImage: 'linear-gradient(to left, black 25%, transparent 85%)',
              WebkitMaskImage: 'linear-gradient(to left, black 25%, transparent 85%)',
            }}
          />
        </motion.div>
      </AnimatePresence>

      {/* BARRA SEPARADORA ENTRE CABECERA Y ÁREA DE CONTENIDO */}
      <div className="w-full border-b border-white/5 bg-[#0a0a0c]/90 backdrop-blur-md z-40 relative shrink-0 shadow-[0_4px_15px_rgba(0,0,0,0.4)]">
        <div className="w-full max-w-[1536px] mx-auto px-4 sm:px-8 lg:px-10 h-9 sm:h-10 flex items-center gap-4 sm:gap-6">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gold/40 to-gold" />
          <span className="font-display text-[11px] sm:text-xs font-bold tracking-[0.28em] text-gold uppercase whitespace-nowrap leading-normal py-0.5">
            {currentData.eyebrow}
          </span>
          <div className="flex-1 h-px bg-gradient-to-r from-gold via-gold/40 to-transparent" />
        </div>
      </div>

      {/* CONTENEDOR PRINCIPAL EN 3 FRANJAS: left-rail (240px) | center-stage (1fr) | right-rail (240px) */}
      <main className="relative z-10 flex-1 w-full max-w-[1536px] mx-auto px-4 sm:px-8 lg:px-10 pt-4 sm:pt-5 pb-16 flex flex-col justify-between min-h-0">
        <div className="w-full flex-1 grid grid-cols-1 lg:grid-cols-[240px_1fr_240px] items-stretch gap-6 xl:gap-8 min-h-0">

          {/* 1. FRANJA IZQUIERDA: Menú desplegable */}
          <aside className="left-rail w-full max-w-[240px] flex flex-col items-start z-50">
            <SectionDropdownMenu
              items={HOME_DROPDOWN_ITEMS}
              currentIndex={currentPage}
              onSelect={goToPage}
              className="w-full"
            />
          </aside>

          {/* 2. ZONA CENTRAL: texto arriba y llamadas a la acción fijas abajo */}
          <section className="center-stage flex flex-col justify-between z-20 text-center min-w-0 h-full flex-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentPage}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.32, ease: 'easeOut' }}
                className="flex flex-col justify-between h-full w-full max-w-3xl mx-auto"
              >
                <div className="space-y-3 sm:space-y-4">
                  <EditorialHeader
                    title={renderBicolorHeadline(currentData.title)}
                    align="center"
                    className="mb-1"
                  />

                  <p className="text-sm sm:text-base text-[#e6edf3]/90 leading-relaxed font-body max-w-xl mx-auto">
                    {currentData.desc}
                  </p>
                </div>

                <div className="mt-auto pt-6 pb-2 w-full">
                  <div
                    className={`stage-cards-grid w-full ${
                      currentData.layout === 'four-cols'
                        ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-2.5'
                        : currentData.layout === 'three-cols'
                          ? 'grid grid-cols-1 sm:grid-cols-3 gap-3'
                          : 'grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl mx-auto'
                    }`}
                  >
                    {currentData.cards.map((card, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setActiveModalKey(card.modalId)}
                        className="group relative rounded-xl border border-cyan/35 bg-[#0a0a0c]/85 backdrop-blur-md p-3.5 text-left hover:border-cyan hover:shadow-[0_0_20px_rgba(0,229,255,0.35)] transition-all transform hover:-translate-y-0.5 flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-gold font-bold">
                              {card.tag}
                            </span>
                            <span className="w-1.5 h-1.5 rounded-full bg-cyan/40 group-hover:bg-cyan group-hover:shadow-[0_0_6px_#00e5ff] transition-all" />
                          </div>
                          <h4 className="font-heading text-xs sm:text-sm uppercase tracking-wide text-white group-hover:text-cyan font-bold transition-colors line-clamp-1">
                            {card.title}
                          </h4>
                          <p className="font-body text-[11px] sm:text-xs text-[#8b949e] group-hover:text-[#e6edf3]/90 mt-1 line-clamp-2 leading-snug transition-colors">
                            {card.desc}
                          </p>
                        </div>
                        <div className="mt-2.5 pt-2 border-t border-white/5 flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-cyan/70 group-hover:text-cyan">
                          <span>Abrir ficha</span>
                          <span className="transition-transform group-hover:translate-x-1">→</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </section>

          {/* -----------------------------------------------------------------
              3. PANEL LATERAL DERECHO: Previsualización de la siguiente sección (Canon Universo)
              ----------------------------------------------------------------- */}
          <aside className="right-rail w-full max-w-[240px] flex flex-col justify-start z-20 ml-auto">
            <AnimatePresence mode="wait">
              <motion.button
                key={nextSlideData.id}
                type="button"
                onClick={nextPage}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                aria-label={`Ir a la siguiente sección: ${nextSlideData.navLabel}`}
                className="group w-full text-left rounded-xl border border-cyan/35 bg-[#0a0a0c]/85 backdrop-blur-xl p-3 shadow-[0_0_30px_rgba(0,229,255,0.1)] hover:border-cyan hover:shadow-[0_0_20px_rgba(0,229,255,0.35)] transition-all transform hover:-translate-y-0.5"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-gold font-bold">
                    SIGUIENTE · {nextSlideData.index}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan/40 group-hover:bg-cyan group-hover:shadow-[0_0_6px_#00e5ff] transition-all" />
                </div>
                <div className="relative w-full h-[110px] overflow-hidden rounded-lg border border-cyan/25 bg-black">
                  <img
                    src={nextSlideData.teaserImage || nextSlideData.bgImage || '/images/boke-noir-hero.png'}
                    alt=""
                    className="w-full h-full object-cover opacity-60 brightness-90 contrast-125 transition-opacity group-hover:opacity-80"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c]/95 via-[#0a0a0c]/30 to-transparent" />
                </div>
                <h4 className="font-heading text-sm uppercase tracking-wide text-white group-hover:text-cyan font-bold mt-2.5 transition-colors">
                  {nextSlideData.navLabel}
                </h4>
                <p className="font-mono text-[10px] uppercase tracking-wider text-cyan/80 mt-0.5">
                  {nextSlideData.navSubtitle}
                </p>
                <p className="font-body text-[11px] text-[#8b949e] group-hover:text-[#e6edf3]/90 mt-1.5 line-clamp-3 leading-snug transition-colors">
                  {nextSlideData.desc}
                </p>
                <div className="mt-2.5 pt-2 border-t border-white/5 flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-cyan/70 group-hover:text-cyan">
                  <span>Ir a {nextSlideData.navLabel}</span>
                  <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
                </div>
              </motion.button>
            </AnimatePresence>
          </aside>

        </div>
      </main>

      {/* NAVEGACIÓN SECUENCIAL: BARRA INFERIOR FIJA TIPO TRANSPORTE */}
      <footer className="fixed inset-x-0 bottom-0 z-40 bg-[#0a0a0c]/95 h-14 backdrop-blur-md border-t border-white/5 flex items-center justify-between px-4 sm:px-8 max-w-[1536px] mx-auto w-full">
        <div className="relative group/prev">
          <button
            type="button"
            onClick={prevPage}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyan/40 bg-[#0a0a0c]/80 text-[#8b949e] hover:text-cyan hover:border-cyan hover:shadow-[0_0_16px_rgba(0,229,255,0.4)] transition-all"
            aria-label={`Sección previa: ${prevSlideData.title}`}
          >
            <span className="font-mono text-xs uppercase tracking-wider font-bold">
              ANTERIOR
            </span>
          </button>

          <div className="absolute bottom-full left-0 mb-3 pointer-events-none opacity-0 group-hover/prev:opacity-100 transition-all duration-200 transform translate-y-1 group-hover/prev:translate-y-0 z-50 w-64">
            <div className="relative rounded-xl border border-cyan/50 bg-[#0a0a0c] backdrop-blur-xl p-3 shadow-[0_0_30px_rgba(0,229,255,0.3)] text-left">
              <span className="font-mono text-[9px] uppercase tracking-widest text-gold font-semibold">
                SECCIÓN PREVIA ({prevSlideData.index})
              </span>
              <p className="font-heading text-xs uppercase tracking-wide text-cyan font-bold mt-0.5 truncate">
                {prevSlideData.title}
              </p>
              <p className="font-body text-[11px] text-[#8b949e] line-clamp-2 mt-1 leading-snug">
                {prevSlideData.desc}
              </p>
              <div className="absolute -bottom-[7px] left-6 w-3.5 h-3.5 rotate-45 bg-[#0a0a0c] border-b border-r border-cyan/50 z-10 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Centro: Consola de Atmósfera y Redes */}
        <div className="footer-center-hub hidden sm:flex items-center gap-3 sm:gap-4 px-4 py-1.5 rounded-full border border-white/5 bg-[#0a0a0c]/85 backdrop-blur-md shadow-[0_0_20px_rgba(0,0,0,0.5)]">
          <span className="hub-counter font-mono text-xs text-gold font-bold tracking-widest whitespace-nowrap">
            {currentData.index}
          </span>

          <span className="hub-divider h-4 w-px bg-white/10" aria-hidden="true" />

          <button
            type="button"
            onClick={() => setIsAtmosphereOn((prev) => !prev)}
            className={`btn-atmosphere px-3 py-1 rounded-full text-[11px] font-mono font-bold tracking-wider transition-all inline-flex items-center gap-1.5 border ${
              isAtmosphereOn
                ? 'border-cyan bg-cyan/15 text-cyan shadow-[0_0_16px_rgba(0,229,255,0.45)]'
                : 'border-white/10 bg-white/[0.03] text-[#8b949e] hover:border-white/20 hover:text-white'
            }`}
            aria-label={`Conmutador atmósfera sonora: ${isAtmosphereOn ? 'Activada' : 'Desactivada'}`}
          >
            <span className="text-xs">{isAtmosphereOn ? '🔊' : '🔇'}</span>
            <span>ATMÓSFERA: {isAtmosphereOn ? 'ON' : 'OFF'}</span>
          </button>

          <span className="hub-divider h-4 w-px bg-white/10" aria-hidden="true" />

          <div className="hub-socials flex items-center gap-2">
            <a
              href="mailto:contacto@urielmonteroseijas.com"
              className="btn-hub-social w-[30px] h-[30px] rounded-full border border-[#D4AF37]/50 bg-[#0a0a0c]/80 text-[#D4AF37] hover:border-cyan hover:text-cyan hover:shadow-[0_0_12px_rgba(0,229,255,0.5)] transition-all flex items-center justify-center text-xs font-mono font-bold leading-none"
              title="Contacto Directo / Email"
              aria-label="Contacto por Email"
            >
              ✉
            </a>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-hub-social w-[30px] h-[30px] rounded-full border border-[#D4AF37]/50 bg-[#0a0a0c]/80 text-[#D4AF37] hover:border-cyan hover:text-cyan hover:shadow-[0_0_12px_rgba(0,229,255,0.5)] transition-all flex items-center justify-center text-[10px] font-mono font-bold leading-none tracking-tighter"
              title="Instagram Oficial"
              aria-label="Instagram"
            >
              IG
            </a>
            <a
              href="https://x.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-hub-social w-[30px] h-[30px] rounded-full border border-[#D4AF37]/50 bg-[#0a0a0c]/80 text-[#D4AF37] hover:border-cyan hover:text-cyan hover:shadow-[0_0_12px_rgba(0,229,255,0.5)] transition-all flex items-center justify-center text-xs font-mono font-bold leading-none"
              title="Perfil en 𝕏 / Twitter"
              aria-label="Perfil en X"
            >
              𝕏
            </a>
            <a
              href="https://www.youtube.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-hub-social w-[30px] h-[30px] rounded-full border border-[#D4AF37]/50 bg-[#0a0a0c]/80 text-[#D4AF37] hover:border-cyan hover:text-cyan hover:shadow-[0_0_12px_rgba(0,229,255,0.5)] transition-all flex items-center justify-center text-xs font-mono font-bold leading-none"
              title="Canal Audiovisual"
              aria-label="YouTube / Vídeo"
            >
              ▶
            </a>
          </div>
        </div>

        <div className="relative group/next">
          <button
            type="button"
            onClick={nextPage}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyan/40 bg-[#0a0a0c]/80 text-[#8b949e] hover:text-cyan hover:border-cyan hover:shadow-[0_0_16px_rgba(0,229,255,0.4)] transition-all"
            aria-label={`Siguiente sección: ${nextSlideData.title}`}
          >
            <span className="font-mono text-xs uppercase tracking-wider font-bold">
              SIGUIENTE
            </span>
            <ChevronRight size={16} className="text-cyan transition-transform group-hover/next:translate-x-0.5" />
          </button>

          <div className="absolute bottom-full right-0 mb-3 pointer-events-none opacity-0 group-hover/next:opacity-100 transition-all duration-200 transform translate-y-1 group-hover/next:translate-y-0 z-50 w-64">
            <div className="relative rounded-xl border border-cyan/50 bg-[#0a0a0c] backdrop-blur-xl p-3 shadow-[0_0_30px_rgba(0,229,255,0.3)] text-right">
              <span className="font-mono text-[9px] uppercase tracking-widest text-gold font-semibold">
                SIGUIENTE SECCIÓN ({nextSlideData.index})
              </span>
              <p className="font-heading text-xs uppercase tracking-wide text-cyan font-bold mt-0.5 truncate">
                {nextSlideData.title}
              </p>
              <p className="font-body text-[11px] text-[#8b949e] line-clamp-2 mt-1 leading-snug text-left">
                {nextSlideData.desc}
              </p>
              <div className="absolute -bottom-[7px] right-6 w-3.5 h-3.5 rotate-45 bg-[#0a0a0c] border-b border-r border-cyan/50 z-10 pointer-events-none" />
            </div>
          </div>
        </div>
      </footer>

      {/* CONTENEDOR GLOBAL DE VENTANAS EMERGENTES (MODALES) */}
      <AnimatePresence>
        {activeModalData && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActiveModalKey(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 10 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl max-h-[85vh] rounded-2xl border border-cyan/60 bg-[#0a0a0c] p-6 sm:p-8 shadow-[0_0_50px_rgba(0,229,255,0.25)] flex flex-col text-left overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setActiveModalKey(null)}
                aria-label="Cerrar ventana modal"
                className="absolute top-5 right-5 w-8 h-8 rounded-full border border-cyan/40 bg-white/5 hover:bg-cyan/20 hover:border-cyan text-cyan flex items-center justify-center transition-all focus:outline-none focus:ring-1 focus:ring-cyan"
              >
                <X size={16} />
              </button>

              <div className="pr-10 border-b border-white/10 pb-4">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-gold font-bold border border-gold/40 px-2 py-0.5 rounded">
                    {activeModalData.badge}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-cyan font-semibold">
                    // {activeModalData.eyebrow}
                  </span>
                </div>
                <h3 className="font-display text-xl sm:text-2xl text-white uppercase tracking-wider font-bold">
                  {activeModalData.title}
                </h3>
              </div>

              <div className="mt-5 space-y-4 overflow-y-auto pr-3 font-body text-sm sm:text-base leading-relaxed text-[#e6edf3]/90 selection:bg-cyan selection:text-black">
                <blockquote className="border-l-2 border-cyan pl-4 py-1 text-base sm:text-lg italic font-serif text-white/95 bg-cyan/[0.03] rounded-r">
                  “{activeModalData.lead}”
                </blockquote>
                {activeModalData.paragraphs.map((para, idx) => (
                  <p key={idx} className="text-justify leading-relaxed">
                    {para}
                  </p>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-[#8b949e]">
                <span>ESC o clic exterior para cerrar</span>
                <button
                  type="button"
                  onClick={() => setActiveModalKey(null)}
                  className="px-4 py-1.5 rounded-lg border border-cyan/50 text-cyan hover:bg-cyan/15 font-heading uppercase tracking-wider font-semibold transition-all"
                >
                  Entendido
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
