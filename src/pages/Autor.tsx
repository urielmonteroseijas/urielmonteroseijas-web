import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  X,
  ArrowRight,
  PenLine,
  Target,
  BookOpen,
  Compass,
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

export interface StageCardItem {
  tag: string;
  title: string;
  desc: string;
  modalId: string;
}

export interface AutorSlideDef {
  id: string;
  index: string;
  menuTitle: string;
  navSubtitle: string;
  separatorLabel: string;
  title: string;
  desc: string;
  note: string;
  layout: 'four-cols' | 'three-cols' | 'two-cols';
  cards: StageCardItem[];
}

export const MODAL_DATA_AUTOR: Record<string, ModalDetail> = {
  // Parada 01: El Autor
  'modal-autor-obra': {
    title: 'BOKE NOIR & INDEPENDIENTES',
    badge: '01. CATÁLOGO',
    eyebrow: 'Línea Editorial',
    lead: 'Ficción criminal, suspense y canon en desarrollo ambientado en el Mediterráneo.',
    paragraphs: [
      'Mi trayectoria se divide entre el universo cerrado de Boke Noir y novelas independientes de corte clásico como "Siete noches en el castillo" o "La bestia".',
      'Cada título explora una faceta distinta de la tensión psicológica: desde la atmósfera gótica y cerrada hasta la vibración contemporánea de la mafia costera.',
      'El objetivo no es acumular títulos en un escaparate, sino construir un cuerpo narrativo con pulso cinematográfico e identidad propia.',
    ],
  },
  'modal-autor-formatos': {
    title: 'NOVELA, GUION Y FICHAS',
    badge: '02. MULTIDISCIPLINAR',
    eyebrow: 'Arquitectura Narrativa',
    lead: 'La narración contemporánea no cabe en un solo contenedor estático.',
    paragraphs: [
      'Escribo historias diseñadas para mutar. Lo que arranca como una escena de novela negra puede evolucionar hacia un guion audiovisual o desglosarse en expedientes interactivos.',
      'Trabajo con estructuras modulares donde cada personaje posee una ficha viva, un pasado verosímil y un papel preciso en la mecánica de la intriga.',
      'Romper la frontera entre el libro tradicional y la pantalla es la razón de ser de este laboratorio.',
    ],
  },
  'modal-autor-material': {
    title: 'BIO, FOTOS Y NOTAS DE TALLER',
    badge: '03. REGISTRO',
    eyebrow: 'Dossier de Autor',
    lead: 'Documentación gráfica, cuaderno de bitácora y la trastienda del oficio literario.',
    paragraphs: [
      'Lejos de las biografías acartonadas de solapa, aquí se documenta el proceso creativo real: descartes, localizaciones en la Costa del Sol y notas de investigación policial.',
      'El archivo visual de mis novelas recoge la estética noir mediterránea: luz cegadora, asfalto recalentado y contrastes lumínicos duros.',
      'Un dossier en continua ampliación para lectores curiosos y profesionales de la industria.',
    ],
  },
  'modal-autor-contacto': {
    title: 'DESPACHO Y COLABORACIONES',
    badge: '04. ALIANZAS',
    eyebrow: 'Vía Directa',
    lead: 'Canal profesional para asuntos editoriales, derechos de adaptación y proyectos técnicos.',
    paragraphs: [
      'Para consultas sobre derechos audiovisuales, proyectos transmedia o invitaciones a festivales de género, puedes contactar a través del despacho oficial.',
      'Privilegio las colaboraciones rigurosas y las propuestas que busquen dinamitar los formatos estáticos habituales.',
      'Respondo directamente a propuestas claras y sin rodeos corporativos.',
    ],
  },

  // Parada 02: Oficio
  'modal-oficio-conflicto': {
    title: 'DECISIONES LÍMITE & CULPA',
    badge: '01. MÉTODO',
    eyebrow: 'Dinámica de Conflicto',
    lead: 'La historia empieza cuando alguien toma una mala decisión y cree ingenuamente que podrá esconderla.',
    paragraphs: [
      'En el género negro no me interesan los detectives infalibles ni los psicópatas de postal. Me interesa la gente común que empujada por la ambición o el pánico cruza una línea roja.',
      'Una vez que se rompe la norma, la física del relato se vuelve implacable: cada mentira exige tres mentiras más para sostenerse.',
      'El suspense no surge de la sorpresa gratuita, sino de ver cómo la trampa se cierra despacio sobre quien creía tener el control.',
    ],
  },
  'modal-oficio-ritmo': {
    title: 'SUSPENSE SIN TREGUA',
    badge: '02. PULSO',
    eyebrow: 'Ingeniería del Ritmo',
    lead: 'Tensión dosificada mediante pulsos visuales y cortes secos de ritmo cinematográfico.',
    paragraphs: [
      'El lector del siglo XXI no tiene paciencia para la retórica ornamental. La prosa debe tener filo: oraciones cortas, respiración controlada y transiciones ágiles.',
      'Aplico técnicas de escaleta y montaje cinematográfico a cada capítulo para que la página siguiente sea inevitable.',
      'Menos adjetivos solemnes y más acciones con consecuencias legales y morales.',
    ],
  },
  'modal-oficio-humor': {
    title: 'HUMOR CANALLA & SARCASMO',
    badge: '03. TONO',
    eyebrow: 'Identidad de Voz',
    lead: 'Ironía mediterránea antes de que la situación se vuelva penalmente irreversible.',
    paragraphs: [
      'El humor en mis novelas no es un chiste; es un escudo de supervivencia. En la Costa del Sol nadie se toma demasiado en serio, ni siquiera cuando le están apuntando.',
      'El sarcasmo desarma la solemnidad burguesa del crimen y expone la mezquindad de quienes sonríen demasiado en una terraza cara.',
      'Una sonrisa afilada antes de que el disparo silencie la conversación.',
    ],
  },

  // Parada 03: Boke Noir
  'modal-boke-territorio': {
    title: 'LA COSTA DEL SOL OCULTA',
    badge: '01. ESCENARIO',
    eyebrow: 'Geografía Criminal',
    lead: 'No aparece como postal turística; aparece como escenario, coartada y trastienda.',
    paragraphs: [
      'De Torremolinos a Sotogrande, la Costa del Sol es un microcosmos perfecto: dinero internacional, lujo ostentoso y una sospechosa cantidad de sociedades pantalla.',
      'Boke Noir retrata esa dualidad: el sol radiante sobre el paseo marítimo y las sombras espesas de las urbanizaciones blindadas.',
      'El territorio es un personaje más, con sus silencios pactados y sus favores sin recibo.',
    ],
  },
  'modal-boke-realismo': {
    title: 'SOMBRAS REALES & BLANQUEO',
    badge: '02. INVESTIGACIÓN',
    eyebrow: 'Realismo Sucio',
    lead: 'El crimen organizado contemporáneo no viste gabardina; viste traje de lino y preside fundaciones.',
    paragraphs: [
      'Investigar la realidad policial de la zona permite escribir con precisión quirúrgica sobre cómo se mueve el dinero en el estrecho.',
      'Los villanos más peligrosos no aprietan el gatillo: firman contratos y compran silencios en reservados de restaurantes de estrella Michelin.',
      'Ese es el pulso de Boke Noir: veracidad dura sin concesiones folclóricas.',
    ],
  },
  'modal-boke-canon': {
    title: 'SAGA EN EXPANSIÓN & EXPEDIENTES',
    badge: '03. CANON',
    eyebrow: 'Universo Interconectado',
    lead: 'Una cronología viva donde las novelas, mapas y personajes dialogan entre sí.',
    paragraphs: [
      'Las novelas de Boke Noir comparten un mismo ecosistema. Un inspector que aparece de refilón en un título puede ser el protagonista del siguiente.',
      'El universo se expande hacia plataformas digitales interactivas donde el lector puede consultar dossieres clasificados y rutas geolocalizadas.',
      'Un canon riguroso que premia la atención del lector recurrente.',
    ],
  },

  // Parada 04: Intereses
  'modal-intereses-ia': {
    title: 'IA NARRATIVA SIN COMPLEJOS',
    badge: '01. EXPERIMENTACIÓN',
    eyebrow: 'Laboratorio de Código',
    lead: 'Usar modelos agentic como un martillo de titanio sin olvidar jamás cómo funciona la física del clavo.',
    paragraphs: [
      'No le temo a la inteligencia artificial; la utilizo como un colaborador incansable para idear variantes de tramas y probar arquitecturas de software.',
      'El valor de la obra no reside en el esfuerzo mecánico de redactar, sino en la mirada intransferible de quien ha vivido lo que cuenta.',
      'Frente a los loros de repetición del hype tecnológico, defiendo la experimentación directa desde la terminal.',
    ],
  },
  'modal-intereses-showreader': {
    title: 'SHOWREADER: MOTOR REACTIVO',
    badge: '02. PLATAFORMA',
    eyebrow: 'Ficción Viva',
    lead: 'Una interfaz diseñada para que la lectura responda a pulsos de ritmo y tensión visual.',
    paragraphs: [
      'El formato libro tradicional en PDF o EPUB está agotado. ShowReader propone una experiencia inmersiva con sincronía tipográfica y modulación luminosa.',
      'La literatura debe competir por la atención del lector con la misma intensidad que el cine o los videojuegos narrativos.',
      'En fase de prototipado avanzado y homologación para su estreno oficial.',
    ],
  },
  'modal-intereses-worldbuilding': {
    title: 'WORLDBUILDING TOTAL',
    badge: '03. TRANSMEDIA',
    eyebrow: 'Narrativa Expandida',
    lead: 'Historias que desbordan el libro físico para poblar webs, mapas y experiencias interactivas.',
    paragraphs: [
      'Crear un universo literario significa diseñar empresas ficticias con webs operativas, mapas interactivos con geolocalización y audios filtrados.',
      'El lector actual exige ser detective: no solo lee la historia, sino que investiga las pruebas diseminadas por el ecosistema digital.',
      'La ficción expandida es la frontera natural de la literatura de suspense.',
    ],
  },
};

export const AUTOR_SLIDES: AutorSlideDef[] = [
  {
    id: 'autor',
    index: '01 / 04',
    menuTitle: 'EL AUTOR',
    navSubtitle: 'Escritor y guionista',
    separatorLabel: 'ESCRITOR Y GUIONISTA',
    title: 'URIEL MONTERO SEIJAS',
    desc: 'Autor de novelas negras, historias de misterio y proyectos narrativos con tendencia a complicarse la vida más de lo estrictamente razonable.',
    note: 'La bio breve para quien quiere saber quién firma antes de entrar en el callejón.',
    layout: 'four-cols',
    cards: [
      {
        tag: '01. OBRA',
        title: 'BOKE NOIR & INDEPENDIENTES',
        desc: 'Ficción criminal, suspense y canon en desarrollo.',
        modalId: 'modal-autor-obra',
      },
      {
        tag: '02. FORMATOS',
        title: 'NOVELA, GUION Y FICHAS',
        desc: 'Proyectos narrativos para papel y pantallas.',
        modalId: 'modal-autor-formatos',
      },
      {
        tag: '03. MATERIAL',
        title: 'BIO, FOTOS Y NOTAS',
        desc: 'Documentación de autor y cuaderno de bitácora.',
        modalId: 'modal-autor-material',
      },
      {
        tag: '04. CONTACTO',
        title: 'DESPACHO Y ALIANZAS',
        desc: 'Canal editorial y colaboraciones técnicas directas.',
        modalId: 'modal-autor-contacto',
      },
    ],
  },
  {
    id: 'oficio',
    index: '02 / 04',
    menuTitle: 'OFICIO',
    navSubtitle: 'Método y mala sombra',
    separatorLabel: 'MÉTODO Y MALA SOMBRA',
    title: 'ESCRIBIR PROBLEMAS',
    desc: 'Personajes con pasado, decisiones incómodas, humor seco y tramas donde nadie sale completamente limpio. Ese es el territorio.',
    note: 'La historia empieza cuando alguien toma una mala decisión y cree que podrá esconderla.',
    layout: 'three-cols',
    cards: [
      {
        tag: '01. CONFLICTO',
        title: 'DECISIONES LÍMITE',
        desc: 'La trama arranca cuando alguien comete un error irreparable.',
        modalId: 'modal-oficio-conflicto',
      },
      {
        tag: '02. RITMO',
        title: 'SUSPENSE SIN TREGUA',
        desc: 'Tensión dosificada con pulsos visuales de ritmo cinematográfico.',
        modalId: 'modal-oficio-ritmo',
      },
      {
        tag: '03. TONO',
        title: 'HUMOR CANALLA',
        desc: 'Ironía mediterránea antes de que la situación se vuelva letal.',
        modalId: 'modal-oficio-humor',
      },
    ],
  },
  {
    id: 'boke',
    index: '03 / 04',
    menuTitle: 'BOKE NOIR',
    navSubtitle: 'Crimen a sol y sombra',
    separatorLabel: 'CRIMEN A SOL Y SOMBRA',
    title: 'NOIR MEDITERRÁNEO',
    desc: 'Boke Noir mira la Costa del Sol desde el lado menos turístico: corrupción, deseo, dinero, familias rotas y sonrisas demasiado caras.',
    note: 'Un universo para novelas, fichas, mapas, empresas ficticias y futuras piezas transmedia.',
    layout: 'three-cols',
    cards: [
      {
        tag: '01. TERRITORIO',
        title: 'COSTA DEL SOL',
        desc: 'Luz cegadora sobre negocios turbios y terrazas caras.',
        modalId: 'modal-boke-territorio',
      },
      {
        tag: '02. REALISMO',
        title: 'SOMBRAS REALES',
        desc: 'Crimen contemporáneo sin disfraces ni complacencias.',
        modalId: 'modal-boke-realismo',
      },
      {
        tag: '03. CANON',
        title: 'SAGA EN EXPANSIÓN',
        desc: 'Universo interconectado de novelas, mapas y expedientes.',
        modalId: 'modal-boke-canon',
      },
    ],
  },
  {
    id: 'intereses',
    index: '04 / 04',
    menuTitle: 'INTERESES',
    navSubtitle: 'Lo que alimenta la máquina',
    separatorLabel: 'LO QUE ALIMENTA LA MÁQUINA',
    title: 'FICCIÓN EXPANDIDA',
    desc: 'Novelas, guion, lectura visual, IA aplicada a procesos creativos y formatos que permitan entrar en una historia por más de una puerta.',
    note: 'No todo tiene que ser blog. Algunas ideas piden mapa, dossier, escena o archivo.',
    layout: 'three-cols',
    cards: [
      {
        tag: '01. EXPLORACIÓN',
        title: 'IA NARRATIVA',
        desc: 'Uso de modelos para acelerar arquitectura y diseño sin perder la voz.',
        modalId: 'modal-intereses-ia',
      },
      {
        tag: '02. MOTOR',
        title: 'SHOWREADER VIVO',
        desc: 'Plataforma reactiva para transformar la experiencia de lectura.',
        modalId: 'modal-intereses-showreader',
      },
      {
        tag: '03. FORMATOS',
        title: 'WORLDBUILDING',
        desc: 'Historias ramificadas en documentos, mapas e interfaces web.',
        modalId: 'modal-intereses-worldbuilding',
      },
    ],
  },
];

const AUTOR_DROPDOWN_ITEMS: DropdownMenuItem[] = [
  {
    id: 'autor',
    icon: <PenLine size={18} />,
    title: 'EL AUTOR',
    subtitle: 'Escritor y guionista',
  },
  {
    id: 'oficio',
    icon: <Target size={18} />,
    title: 'OFICIO',
    subtitle: 'Método y mala sombra',
  },
  {
    id: 'boke',
    icon: <BookOpen size={18} />,
    title: 'BOKE NOIR',
    subtitle: 'Crimen a sol y sombra',
  },
  {
    id: 'intereses',
    icon: <Compass size={18} />,
    title: 'INTERESES',
    subtitle: 'Lo que alimenta la máquina',
  },
];

const renderBicolorHeadline = (title: string): React.ReactNode => {
  const customMap: Record<string, [string, string]> = {
    'URIEL MONTERO SEIJAS': ['URIEL', 'MONTERO SEIJAS'],
    'ESCRIBIR PROBLEMAS': ['ESCRIBIR', 'PROBLEMAS'],
    'NOIR MEDITERRÁNEO': ['NOIR', 'MEDITERRÁNEO'],
    'FICCIÓN EXPANDIDA': ['FICCIÓN', 'EXPANDIDA'],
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

export default function Autor() {
  const [currentPage, setCurrentPage] = useState(0);
  const [activeModalKey, setActiveModalKey] = useState<string | null>(null);
  const [isAtmosphereOn, setIsAtmosphereOn] = useState(false);

  const total = AUTOR_SLIDES.length;

  const goToPage = (idx: number) => {
    if (idx >= 0 && idx < total) {
      setCurrentPage(idx);
    }
  };

  const nextPage = () => goToPage((currentPage + 1) % total);
  const prevPage = () => goToPage((currentPage - 1 + total) % total);

  const currentData = AUTOR_SLIDES[currentPage];

  const prevIdx = (currentPage - 1 + total) % total;
  const nextIdx = (currentPage + 1) % total;
  const prevSlideData = AUTOR_SLIDES[prevIdx];
  const nextSlideData = AUTOR_SLIDES[nextIdx];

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

  const activeModalData = activeModalKey ? MODAL_DATA_AUTOR[activeModalKey] : null;

  return (
    <div className="h-screen w-full bg-[#0a0a0c] text-[#e6edf3] overflow-hidden flex flex-col justify-between relative selection:bg-cyan selection:text-black pt-16 sm:pt-[72px]">
      {/* Atmósfera Noir: radial glow y grano sutil */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_25%_25%,_rgba(0,229,255,0.06)_0%,_transparent_55%)] z-0 pointer-events-none" />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_75%_75%,_rgba(212,175,55,0.05)_0%,_transparent_50%)] z-0 pointer-events-none" />
      <div className="fixed inset-0 film-grain opacity-25 z-0 pointer-events-none" />

      {/* =====================================================================
          BARRA SEPARADORA ENTRE CABECERA Y ÁREA DE CONTENIDO
          ===================================================================== */}
      <div className="w-full border-b border-white/5 bg-[#0a0a0c]/90 backdrop-blur-md z-40 relative shrink-0 shadow-[0_4px_15px_rgba(0,0,0,0.4)]">
        <div className="w-full max-w-[1536px] mx-auto px-4 sm:px-8 lg:px-10 h-9 sm:h-10 flex items-center gap-4 sm:gap-6">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gold/40 to-gold" />
          <span className="font-display text-[11px] sm:text-xs font-bold tracking-[0.28em] text-gold uppercase whitespace-nowrap leading-normal py-0.5">
            {currentData.separatorLabel}
          </span>
          <div className="flex-1 h-px bg-gradient-to-r from-gold via-gold/40 to-transparent" />
        </div>
      </div>

      {/* =====================================================================
          CONTENEDOR PRINCIPAL EN 3 FRANJAS (100VH SIN SCROLL FORZADO)
          .left-rail (240px) | .center-stage (1fr) | .right-rail (240px)
          ===================================================================== */}
      <main className="relative z-10 flex-1 w-full max-w-[1536px] mx-auto px-4 sm:px-8 lg:px-10 pt-4 sm:pt-5 pb-16 flex flex-col justify-between min-h-0">
        <div className="w-full flex-1 grid grid-cols-1 lg:grid-cols-[240px_1fr_240px] items-stretch gap-6 xl:gap-8 min-h-0">

          {/* -----------------------------------------------------------------
              1. FRANJA IZQUIERDA: Menú desplegable alineado a la altura del autor
              ----------------------------------------------------------------- */}
          <aside className="left-rail w-full max-w-[240px] flex flex-col items-start z-50">
            <SectionDropdownMenu
              items={AUTOR_DROPDOWN_ITEMS}
              currentIndex={currentPage}
              onSelect={goToPage}
              className="w-full"
            />
          </aside>

          {/* -----------------------------------------------------------------
              2. ZONA CENTRAL HOMOLOGADA (.center-stage - 1fr)
              Escenario dinámico: texto arriba y llamadas a la acción fijas abajo
              ----------------------------------------------------------------- */}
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
                {/* Zona superior: Título monumental y descripción de autor */}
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

                {/* Zona inferior fija: Llamadas a la acción / Cajas interactivas por encima del pie */}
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
              3. CÁPSULA DE IDENTIDAD FIJA: FRANJA DERECHA (.right-rail - 240px)
              Avatar circular (80px), nombre, extracto y botón [VER BOKE NOIR →]
              ----------------------------------------------------------------- */}
          <aside className="right-rail w-full max-w-[240px] flex flex-col justify-start z-20 ml-auto">
            <article className="group rounded-xl border border-cyan/35 bg-[#0a0a0c]/85 backdrop-blur-xl p-4 shadow-[0_0_30px_rgba(0,229,255,0.1)] hover:border-cyan hover:shadow-[0_0_20px_rgba(0,229,255,0.35)] transition-all transform hover:-translate-y-0.5 relative text-center flex flex-col items-center">
              <div className="relative mb-3">
                <div className="w-20 h-20 rounded-full border-2 border-cyan shadow-[0_0_18px_rgba(0,229,255,0.5)] group-hover:shadow-[0_0_24px_rgba(0,229,255,0.8)] overflow-hidden bg-black/80 p-0.5 transition-shadow">
                  <img
                    src="/images/autor.png"
                    alt="Uriel Montero Seijas"
                    className="w-full h-full object-cover object-top filter grayscale contrast-125"
                  />
                </div>
                <span className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-cyan border-2 border-[#0a0a0c] shadow-[0_0_8px_rgba(0,229,255,1)] group-hover:shadow-[0_0_12px_rgba(0,229,255,1)] transition-shadow" />
              </div>

              <h2 className="font-display text-sm uppercase tracking-widest text-gold font-bold">
                URIEL MONTERO SEIJAS
              </h2>
              <p className="font-mono text-[9px] uppercase tracking-[0.25em] text-cyan/90 mt-0.5 font-semibold">
                ESCRITOR & GUIONISTA
              </p>

              <p className="text-xs text-[#8b949e] leading-relaxed mt-2.5 font-serif italic text-center">
                “{currentData.note}”
              </p>

              <Link
                to="/mapa"
                className="mt-3.5 w-full py-2 px-3 rounded border border-gold/40 bg-gold/5 text-gold hover:border-gold hover:bg-gold/15 hover:shadow-[0_0_15px_rgba(212,175,55,0.35)] font-heading text-[11px] uppercase tracking-wider font-semibold transition-all inline-flex items-center justify-center gap-1.5 group"
              >
                <span>VER BOKE NOIR</span>
                <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </article>
          </aside>

        </div>
      </main>

      {/* =====================================================================
          NAVEGACIÓN SECUENCIAL: BARRA INFERIOR FIJA TIPO TRANSPORTE (.bottom-nav-bar)
          Extremo izquierdo: ‹ ANTERIOR con tooltip preview y rabillo
          Centro: INDICADOR ESTÁTICO (01 / 04 — URIEL MONTERO SEIJAS)
          Extremo derecho: SIGUIENTE › con tooltip preview y rabillo
          ===================================================================== */}
      <footer className="fixed inset-x-0 bottom-0 z-40 bg-[#0a0a0c]/95 h-14 backdrop-blur-md border-t border-white/5 flex items-center justify-between px-4 sm:px-8 max-w-[1536px] mx-auto w-full">
        {/* Extremo izquierdo: Botón con flecha "‹ [PANTALLA ANTERIOR]" y tooltip preview */}
        <div className="relative group/prev">
          <button
            type="button"
            onClick={prevPage}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyan/40 bg-[#0a0a0c]/80 text-[#8b949e] hover:text-cyan hover:border-cyan hover:shadow-[0_0_16px_rgba(0,229,255,0.4)] transition-all"
            aria-label={`Sección previa: ${prevSlideData.title}`}
          >
            <ChevronLeft size={16} className="text-cyan transition-transform group-hover/prev:-translate-x-0.5" />
            <span className="font-mono text-xs uppercase tracking-wider font-bold">
              ‹ ANTERIOR
            </span>
          </button>

          {/* Tooltip flotante con miniatura hacia arriba y rabillo apuntando al botón */}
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

              {/* Rabillo integrado en el bocadillo apuntando hacia abajo */}
              <div className="absolute -bottom-[7px] left-6 w-3.5 h-3.5 rotate-45 bg-[#0a0a0c] border-b border-r border-cyan/50 z-10 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Centro: Consola de Atmósfera y Redes (.footer-center-hub) */}
        <div className="footer-center-hub hidden sm:flex items-center gap-3 sm:gap-4 px-4 py-1.5 rounded-full border border-white/5 bg-[#0a0a0c]/85 backdrop-blur-md shadow-[0_0_20px_rgba(0,0,0,0.5)]">
          {/* 1. Contador numérico limpio en dorado */}
          <span className="hub-counter font-mono text-xs text-gold font-bold tracking-widest whitespace-nowrap">
            {currentData.index}
          </span>

          <span className="hub-divider h-4 w-px bg-white/10" aria-hidden="true" />

          {/* 2. Botón conmutador interactivo de audio ambiental */}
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

          {/* 3. Fila de 4 botones circulares (30x30px) con borde en oro viejo e iluminación cian */}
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

        {/* Extremo derecho: Botón con flecha "[PANTALLA SIGUIENTE] ›" y tooltip preview */}
        <div className="relative group/next">
          <button
            type="button"
            onClick={nextPage}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyan/40 bg-[#0a0a0c]/80 text-[#8b949e] hover:text-cyan hover:border-cyan hover:shadow-[0_0_16px_rgba(0,229,255,0.4)] transition-all"
            aria-label={`Siguiente sección: ${nextSlideData.title}`}
          >
            <span className="font-mono text-xs uppercase tracking-wider font-bold">
              SIGUIENTE ›
            </span>
            <ChevronRight size={16} className="text-cyan transition-transform group-hover/next:translate-x-0.5" />
          </button>

          {/* Tooltip flotante con miniatura hacia arriba y rabillo apuntando al botón */}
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

              {/* Rabillo integrado en el bocadillo apuntando hacia abajo */}
              <div className="absolute -bottom-[7px] right-6 w-3.5 h-3.5 rotate-45 bg-[#0a0a0c] border-b border-r border-cyan/50 z-10 pointer-events-none" />
            </div>
          </div>
        </div>
      </footer>

      {/* =====================================================================
          CONTENEDOR GLOBAL DE VENTANAS EMERGENTES (MODALES)
          Backdrop-filter blur 8px, borde fino cian glow, scroll independiente
          ===================================================================== */}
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
              {/* Botón de cierre accesible */}
              <button
                type="button"
                onClick={() => setActiveModalKey(null)}
                aria-label="Cerrar ventana modal"
                className="absolute top-5 right-5 w-8 h-8 rounded-full border border-cyan/40 bg-white/5 hover:bg-cyan/20 hover:border-cyan text-cyan flex items-center justify-center transition-all focus:outline-none focus:ring-1 focus:ring-cyan"
              >
                <X size={16} />
              </button>

              {/* Cabecera del modal */}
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

              {/* Cuerpo con scroll independiente */}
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

              {/* Pie del modal */}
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