import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronRight,
  ArrowRight,
  Triangle,
  Cpu,
  Radio,
  Sparkles,
} from 'lucide-react';
import EditorialHeader from '../components/EditorialHeader';
import SectionDropdownMenu, { DropdownMenuItem } from '../components/SectionDropdownMenu';
import EditorialReaderModal from '../components/EditorialReaderModal';
import FooterCenterHub from '../components/FooterCenterHub';
import type { ReaderIssue } from '../data/autorReaderData';
import {
  MV_PIRAMIDES_ISSUE,
  MV_SECTION_MAGAZINES,
  CAPSULE_ISSUES_MV,
} from '../data/milVueltasReaderData';
import { useCmsModule } from '../data/cmsStore';

interface MvCardItem {
  tag: string;
  title: string;
  desc: string;
  capsuleId: string;
}

interface MvRightRail {
  eyebrow: string;
  image: string;
  imageAlt: string;
  title: string;
  subtitle: string;
  desc: string;
  ctaLabel: string;
}

interface MvSlideDef {
  id: string;
  index: string;
  menuTitle: string;
  navSubtitle: string;
  separatorLabel: string;
  title: string;
  subtitle: string;
  desc: string;
  bgImage: string;
  rightRail: MvRightRail;
  cards: MvCardItem[];
}

export const MV_SLIDES: MvSlideDef[] = [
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

const MV_DROPDOWN_ITEMS: DropdownMenuItem[] = [
  {
    id: 'piramides',
    icon: <Triangle size={18} />,
    title: 'LAS DOS PIRÁMIDES',
    subtitle: 'Talento, fama e IA',
  },
  {
    id: 'maquina',
    icon: <Cpu size={18} />,
    title: 'DIRIGIR A LA MÁQUINA',
    subtitle: 'Vibe coding con cabeza',
  },
  {
    id: 'ruido',
    icon: <Radio size={18} />,
    title: 'CONTRA EL RUIDO',
    subtitle: 'Autopsia del hype en red',
  },
  {
    id: 'futuro',
    icon: <Sparkles size={18} />,
    title: 'NARRATIVA FUTURA',
    subtitle: 'Hacia dónde van las historias',
  },
];

const renderBicolorHeadline = (title: string): React.ReactNode => {
  const customMap: Record<string, [string, string]> = {
    'EL FIN DEL ESFUERZO MECÁNICO': ['EL FIN DEL', 'ESFUERZO MECÁNICO'],
    'PROGRAMAR SIN PERMISO': ['PROGRAMAR', 'SIN PERMISO'],
    'POR QUÉ SUENAN IGUAL': ['POR QUÉ', 'SUENAN IGUAL'],
    'LA PRÓXIMA FRONTERA': ['LA PRÓXIMA', 'FRONTERA'],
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

export default function Timeline() {
  const cmsModule = useCmsModule('milvueltas');
  const slides = cmsModule.slides;
  const magazines = cmsModule.magazines;
  const capsules = cmsModule.capsules;

  const [currentPage, setCurrentPage] = useState(0);
  const [activeReaderIssue, setActiveReaderIssue] = useState<ReaderIssue | null>(null);
  const [readerInitialSpread, setReaderInitialSpread] = useState(0);

  const total = slides.length;
  const safePage = currentPage >= total ? 0 : currentPage;
  const currentData = slides[safePage] || slides[0];
  const prevIdx = (safePage - 1 + total) % total;
  const nextIdx = (safePage + 1) % total;
  const prevSlideData = slides[prevIdx] || slides[0];
  const nextSlideData = slides[nextIdx] || slides[0];

  const isReaderOpen = Boolean(activeReaderIssue);

  const goToPage = (idx: number) => {
    if (idx >= 0 && idx < total) {
      setCurrentPage(idx);
    }
  };

  const nextPage = () => goToPage(nextIdx);
  const prevPage = () => goToPage(prevIdx);

  const openSectionMagazine = (sectionId: string) => {
    const issue = magazines[sectionId] || MV_SECTION_MAGAZINES[sectionId] || MV_PIRAMIDES_ISSUE;
    setReaderInitialSpread(0);
    setActiveReaderIssue(issue);
  };

  const openCapsule = (capsuleId: string) => {
    const issue = capsules[capsuleId] || CAPSULE_ISSUES_MV[capsuleId];
    if (issue) {
      setReaderInitialSpread(1);
      setActiveReaderIssue(issue);
    }
  };

  const iconList = [<Triangle size={18} />, <Cpu size={18} />, <Radio size={18} />, <Sparkles size={18} />];
  const dropdownItems: DropdownMenuItem[] = slides.map((s, idx) => ({
    id: s.id,
    icon: iconList[idx % iconList.length],
    title: s.menuTitle,
    subtitle: s.navSubtitle,
  }));

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isReaderOpen) return;
      if (e.key === 'ArrowRight') nextPage();
      if (e.key === 'ArrowLeft') prevPage();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isReaderOpen, currentPage]);

  return (
    <div className="h-screen w-full bg-[#0a0a0c] text-[#e6edf3] overflow-hidden flex flex-col justify-between relative selection:bg-cyan selection:text-black pt-16 sm:pt-[72px]">
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_25%_25%,_rgba(0,229,255,0.06)_0%,_transparent_55%)] z-0 pointer-events-none" />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_75%_75%,_rgba(212,175,55,0.05)_0%,_transparent_50%)] z-0 pointer-events-none" />
      <div className="fixed inset-0 film-grain opacity-25 z-0 pointer-events-none" />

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
            src={currentData.bgImage}
            alt=""
            className="w-full h-full object-cover object-right md:object-[80%_center]"
            style={{
              maskImage: 'linear-gradient(to left, black 25%, transparent 85%)',
              WebkitMaskImage: 'linear-gradient(to left, black 25%, transparent 85%)',
            }}
          />
        </motion.div>
      </AnimatePresence>

      {/* Barra separadora superior */}
      <div className="w-full border-b border-white/5 bg-[#0a0a0c]/90 backdrop-blur-md z-40 relative shrink-0 shadow-[0_4px_15px_rgba(0,0,0,0.4)]">
        <div className="w-full max-w-[1536px] mx-auto px-4 sm:px-8 lg:px-10 h-9 sm:h-10 flex items-center gap-4 sm:gap-6">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gold/40 to-gold" />
          <span className="font-display text-[11px] sm:text-xs font-bold tracking-[0.28em] text-gold uppercase whitespace-nowrap leading-normal py-0.5">
            {currentData.separatorLabel}
          </span>
          <div className="flex-1 h-px bg-gradient-to-r from-gold via-gold/40 to-transparent" />
        </div>
      </div>

      {/* Escenario en 3 franjas */}
      <main className="relative z-10 flex-1 w-full max-w-[1536px] mx-auto px-4 sm:px-8 lg:px-10 pt-4 sm:pt-5 pb-16 flex flex-col justify-between min-h-0">
        <div className="w-full flex-1 grid grid-cols-1 lg:grid-cols-[240px_1fr_240px] items-stretch gap-6 xl:gap-8 min-h-0">
          {/* 1. Menú izquierdo */}
          <aside className="left-rail w-full max-w-[240px] flex flex-col items-start z-50">
            <SectionDropdownMenu
              items={dropdownItems}
              currentIndex={safePage}
              onSelect={goToPage}
              className="w-full"
            />
          </aside>

          {/* 2. Zona central */}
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

                  <p className="text-lg sm:text-xl text-gold font-body font-medium leading-relaxed max-w-xl mx-auto">
                    {currentData.subtitle}
                  </p>

                  <p className="text-sm sm:text-base text-[#e6edf3]/90 leading-relaxed font-body max-w-xl mx-auto">
                    {currentData.desc}
                  </p>
                </div>

                {/* 4 cajas inferiores */}
                <div className="mt-auto pt-6 pb-2 w-full">
                  <div className="stage-cards-grid w-full grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-2.5">
                    {currentData.cards.map((card, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => openCapsule(card.capsuleId)}
                        className="group relative rounded-xl border border-cyan/35 bg-[#0a0a0c]/85 backdrop-blur-md p-3.5 text-left hover:border-cyan hover:shadow-[0_0_20px_rgba(0,229,255,0.35)] transition-all transform hover:-translate-y-0.5 flex flex-col justify-between cursor-pointer"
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

          {/* 3. Caja derecha: Revista Asociada */}
          <aside className="right-rail w-full max-w-[240px] flex flex-col justify-start z-20 ml-auto">
            <AnimatePresence mode="wait">
              <motion.button
                key={`mv-revista-${currentData.id}`}
                type="button"
                onClick={() => openSectionMagazine(currentData.id)}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                aria-label={`Abrir Revista Asociada: ${currentData.rightRail.title}`}
                className="group w-full text-left rounded-xl border border-cyan/35 bg-[#0a0a0c]/85 backdrop-blur-xl p-3 shadow-[0_0_30px_rgba(0,229,255,0.1)] hover:border-cyan hover:shadow-[0_0_20px_rgba(0,229,255,0.35)] transition-all transform hover:-translate-y-0.5 cursor-pointer"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-gold font-bold">
                    {currentData.rightRail.eyebrow}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan/40 group-hover:bg-cyan group-hover:shadow-[0_0_6px_#00e5ff] transition-all" />
                </div>
                <div className="relative w-full aspect-[4/3] overflow-hidden rounded-lg border border-cyan/25 bg-black">
                  <img
                    src={currentData.rightRail.image}
                    alt={currentData.rightRail.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <h4 className="font-heading text-sm uppercase tracking-wide text-white group-hover:text-cyan font-bold mt-2.5 transition-colors">
                  {currentData.rightRail.title}
                </h4>
                <p className="font-mono text-[10px] uppercase tracking-wider text-cyan/80 mt-0.5">
                  {currentData.rightRail.subtitle}
                </p>
                <p className="font-body text-[11px] text-[#8b949e] group-hover:text-[#e6edf3]/90 mt-1.5 line-clamp-3 leading-snug transition-colors">
                  {currentData.rightRail.desc}
                </p>
                <div className="mt-2.5 pt-2 border-t border-white/5 flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-cyan/70 group-hover:text-cyan">
                  <span>{currentData.rightRail.ctaLabel}</span>
                  <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
                </div>
              </motion.button>
            </AnimatePresence>
          </aside>
        </div>
      </main>

      {/* Pie de navegación */}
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

        <FooterCenterHub counter={currentData.index} />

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

      <EditorialReaderModal
        issue={activeReaderIssue}
        isOpen={isReaderOpen}
        initialSpread={readerInitialSpread}
        onClose={() => setActiveReaderIssue(null)}
      />
    </div>
  );
}
