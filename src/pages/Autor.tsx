import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BookOpen,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Compass,
  PenLine,
  Target,
} from 'lucide-react';
import EditorialHeader from '../components/EditorialHeader';
import PageIndicatorNav from '../components/PageIndicatorNav';

interface BioSlide {
  id: string;
  icon: React.ReactNode;
  menuTitle: string;
  eyebrow: string;
  title: string;
  body: string;
  facts: string[];
  note: string;
  extras?: Array<[string, string]>;
}

const renderBicolorTitle = (title: string): React.ReactNode => {
  const [first, ...rest] = title.split(' ');
  return (
    <>
      <span className="text-gold">{first}</span>{' '}
      <span className="text-white">{rest.join(' ')}</span>
    </>
  );
};

const slides: BioSlide[] = [
  {
    id: 'autor',
    icon: <PenLine size={20} />,
    menuTitle: 'El Autor',
    eyebrow: 'Escritor y guionista',
    title: 'Uriel Montero Seijas',
    body: 'Autor de novelas negras, historias de misterio y proyectos narrativos con tendencia a complicarse la vida más de lo estrictamente razonable.',
    facts: ['Novela negra', 'Guion', 'Universos narrativos'],
    note: 'La bio breve para quien quiere saber quién firma antes de entrar en el callejón.',
    extras: [
      ['Obra', 'Boke Noir e independientes'],
      ['Formatos', 'Novela, guion y fichas'],
      ['Material', 'Bio, fotos y notas futuras'],
      ['Contacto', 'Desde la cabecera del sitio'],
    ],
  },
  {
    id: 'oficio',
    icon: <Target size={20} />,
    menuTitle: 'Oficio',
    eyebrow: 'Método y mala sombra',
    title: 'Escribir problemas',
    body: 'Personajes con pasado, decisiones incómodas, humor seco y tramas donde nadie sale completamente limpio. Ese es el territorio.',
    facts: ['Conflicto', 'Ritmo', 'Voz propia'],
    note: 'La historia empieza cuando alguien toma una mala decisión y cree que podrá esconderla.',
  },
  {
    id: 'boke',
    icon: <BookOpen size={20} />,
    menuTitle: 'Boke Noir',
    eyebrow: 'Crimen a sol y sombra',
    title: 'Noir mediterráneo',
    body: 'Boke Noir mira la Costa del Sol desde el lado menos turístico: corrupción, deseo, dinero, familias rotas y sonrisas demasiado caras.',
    facts: ['Costa del Sol', 'Crimen', 'Saga abierta'],
    note: 'Un universo para novelas, fichas, mapas, empresas ficticias y futuras piezas transmedia.',
  },
  {
    id: 'intereses',
    icon: <Compass size={20} />,
    menuTitle: 'Intereses',
    eyebrow: 'Lo que alimenta la máquina',
    title: 'Ficción expandida',
    body: 'Novelas, guion, lectura visual, IA aplicada a procesos creativos y formatos que permitan entrar en una historia por más de una puerta.',
    facts: ['IA narrativa', 'Worldbuilding', 'Lectores visuales'],
    note: 'No todo tiene que ser blog. Algunas ideas piden mapa, dossier, escena o archivo.',
  },
];

export default function Autor() {
  const [currentPage, setCurrentPage] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const slide = slides[currentPage];

  const indicatorItems = slides.map((item) => ({
    id: item.id,
    title: item.menuTitle,
    subtitle: item.eyebrow,
    preview: (
      <div className="h-screen w-screen bg-noir-deep relative flex items-center justify-center overflow-hidden px-16">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gold/5 via-transparent to-transparent" />
        <div className="relative max-w-3xl text-center">
          <EditorialHeader
            eyebrow={item.eyebrow}
            title={renderBicolorTitle(item.title)}
            eyebrowClassName="text-cyan"
            titleClassName="text-5xl"
          />
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-text-main">{item.body}</p>
        </div>
      </div>
    ),
  }));

  const goToPage = (index: number) => {
    if (index >= 0 && index < slides.length) {
      setCurrentPage(index);
      setMenuOpen(false);
    }
  };

  const nextPage = () => goToPage(currentPage + 1);
  const prevPage = () => goToPage(currentPage - 1);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="min-h-screen bg-noir-deep film-grain relative overflow-hidden">
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gold/5 via-transparent to-transparent z-0" />

      {/* Imagen de fondo con opacidad y transición a negro */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.25 }}
        transition={{ duration: 1.5 }}
        className="fixed left-0 bottom-0 top-0 w-full md:w-[60%] lg:w-[50%] z-0 pointer-events-none mix-blend-luminosity grayscale"
      >
        <img 
          src="/images/autor.png" 
          alt="" 
          className="w-full h-full object-contain object-left-bottom"
          style={{ maskImage: 'linear-gradient(to right, black 30%, transparent 90%)', WebkitMaskImage: 'linear-gradient(to right, black 30%, transparent 90%)' }}
        />
      </motion.div>

      <div className="fixed top-24 left-8 md:left-12 z-50" ref={menuRef}>
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="relative flex h-10 w-56 items-center gap-2 px-4 py-2 backdrop-blur-xl bg-noir-deep/80 border border-cyan/30 rounded-lg hover:border-cyan transition-all duration-300 group"
        >
          <span className="text-cyan">{slide.icon}</span>
          <span className="min-w-0 flex-1 truncate font-heading text-sm uppercase tracking-wide text-gold">
            {slide.menuTitle}
          </span>
          <ChevronDown
            size={16}
            className={`text-cyan transition-transform duration-300 ${menuOpen ? 'rotate-180' : ''}`}
          />
        </button>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="absolute top-full left-0 mt-3 z-50"
            >
              <div className="absolute -top-2 left-6 w-0 h-0 border-l-8 border-r-8 border-b-8 border-l-transparent border-r-transparent border-b-cyan/30" />
              <div className="absolute -top-[6px] left-[25px] w-0 h-0 border-l-[7px] border-r-[7px] border-b-[7px] border-l-transparent border-r-transparent border-b-noir-deep/95" />

              <div className="backdrop-blur-xl bg-noir-deep/95 border border-cyan/20 rounded-xl p-3 shadow-2xl shadow-cyan/10 min-w-[240px]">
                <nav className="space-y-1">
                  {slides.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => goToPage(idx)}
                      className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-300 text-left group ${
                        currentPage === idx ? 'bg-cyan/10 border border-cyan/30' : 'hover:bg-white/5'
                      }`}
                    >
                      <span className={`${currentPage === idx ? 'text-cyan' : 'text-gray-500 group-hover:text-cyan'}`}>
                        {item.icon}
                      </span>
                      <div className="flex-1">
                        <p className={`font-heading text-sm uppercase tracking-wide ${currentPage === idx ? 'text-cyan' : 'text-gold'}`}>
                          {item.menuTitle}
                        </p>
                        <p className="text-gray-500 text-xs">{item.eyebrow}</p>
                      </div>
                    </button>
                  ))}
                </nav>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="fixed left-4 md:left-8 top-1/2 -translate-y-1/2 z-40 hidden md:block group">
        <button
          type="button"
          onClick={prevPage}
          disabled={currentPage === 0}
          className={`w-12 h-12 rounded-full border border-cyan/50 flex items-center justify-center transition-all duration-300 ${
            currentPage === 0
              ? 'opacity-30 cursor-not-allowed'
              : 'hover:bg-cyan/20 hover:border-cyan hover:shadow-[0_0_20px_rgba(0,212,255,0.3)]'
          }`}
        >
          <ChevronLeft className="text-cyan" size={24} />
        </button>
        {currentPage > 0 && (
          <div className="absolute left-14 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
            <div className="backdrop-blur-xl bg-noir-deep/95 border border-cyan/30 rounded-lg p-3 shadow-xl min-w-[180px]">
              <div className="flex items-center gap-2">
                <span className="text-cyan">{slides[currentPage - 1].icon}</span>
                <div>
                  <p className="text-xs font-heading uppercase text-gold">{slides[currentPage - 1].menuTitle}</p>
                  <p className="text-gray-500 text-[10px]">{slides[currentPage - 1].eyebrow}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="fixed right-4 md:right-8 top-1/2 -translate-y-1/2 z-40 hidden md:block group">
        <button
          type="button"
          onClick={nextPage}
          disabled={currentPage === slides.length - 1}
          className={`w-12 h-12 rounded-full border border-cyan/50 flex items-center justify-center transition-all duration-300 ${
            currentPage === slides.length - 1
              ? 'opacity-30 cursor-not-allowed'
              : 'hover:bg-cyan/20 hover:border-cyan hover:shadow-[0_0_20px_rgba(0,212,255,0.3)]'
          }`}
        >
          <ChevronRight className="text-cyan" size={24} />
        </button>
        {currentPage < slides.length - 1 && (
          <div className="absolute right-14 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
            <div className="backdrop-blur-xl bg-noir-deep/95 border border-cyan/30 rounded-lg p-3 shadow-xl min-w-[180px]">
              <div className="flex items-center gap-2">
                <span className="text-cyan">{slides[currentPage + 1].icon}</span>
                <div>
                  <p className="text-xs font-heading uppercase text-gold">{slides[currentPage + 1].menuTitle}</p>
                  <p className="text-gray-500 text-[10px]">{slides[currentPage + 1].eyebrow}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="min-h-screen flex items-start justify-center lg:justify-end px-4 pt-36 pb-24 md:px-24 md:pt-32 md:pb-24 lg:pr-32 xl:pr-48 relative z-10">
        <AnimatePresence mode="wait">
          <motion.section
            key={slide.id}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4 }}
            className="w-full max-w-3xl"
          >
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center gap-4 md:justify-start md:gap-6">
                <div className="min-w-0 flex-1">
                  <EditorialHeader
                    eyebrow={slide.eyebrow}
                    title={renderBicolorTitle(slide.title)}
                    align="left"
                    eyebrowClassName="text-cyan"
                    titleClassName="text-2xl md:text-3xl lg:text-4xl"
                  />
                </div>
                <div className="relative shrink-0">
                  <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-gold/40 to-cyan/40 blur opacity-50" />
                  <img
                    src="/images/autor.png"
                    alt="Uriel Montero Seijas"
                    className="relative h-20 w-20 rounded-full object-cover object-[center_20%] grayscale md:h-28 md:w-28"
                  />
                </div>
              </div>

              <div>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-text-main">
                  {slide.body}
                </p>

                <div className="mt-4 flex flex-wrap justify-center gap-2 md:justify-start">
                  {slide.facts.map((fact) => (
                    <span
                      key={fact}
                      className="border border-cyan/30 px-2.5 py-1 text-[11px] uppercase tracking-wider text-cyan"
                    >
                      {fact}
                    </span>
                  ))}
                </div>

                <div className="mt-4 max-w-xl border border-gold-border/80 bg-noir-surface/40 p-3 text-left">
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-text-muted">Nota</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-text-muted md:text-sm">{slide.note}</p>
                </div>

                {slide.extras && (
                  <div className="mt-4 grid max-w-2xl gap-2 sm:grid-cols-2">
                    {slide.extras.map(([label, value]) => (
                      <div key={label} className="border border-cyan/20 bg-noir-deep/60 px-3 py-1.5 text-left">
                        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-text-muted">{label}</p>
                        <p className="mt-1 font-heading text-xs text-gold md:text-sm">{value}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.section>
        </AnimatePresence>
      </div>

      <PageIndicatorNav items={indicatorItems} currentIndex={currentPage} onSelect={goToPage} />
    </div>
  );
}
