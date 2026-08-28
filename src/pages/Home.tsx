import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, BookOpen, PenLine, Archive, Compass, ChevronDown } from 'lucide-react';
import EditorialHeader from '../components/EditorialHeader';
import PageIndicatorNav from '../components/PageIndicatorNav';

interface PageData {
  id: number;
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  content: {
    heading: string;
    description: string;
    highlights?: string[];
  };
}

const renderBicolorTitle = (title: string): React.ReactNode => {
  const bicolorMap: Record<string, [string, string]> = {
    'Uriel Montero Seijas': ['Uriel', 'Montero Seijas'],
    'El Autor': ['El', 'Autor'],
    'La Obra': ['La', 'Obra'],
    'El Mapa': ['El', 'Mapa'],
    'Archivo': ['Archi', 'vo'],
  };
  const parts = bicolorMap[title];
  if (parts) {
    return <><span className="text-gold">{parts[0]}</span> <span className="text-white">{parts[1]}</span></>;
  }
  return <span className="text-gold">{title}</span>;
};

const renderBicolorHeading = (heading: string): React.ReactNode => {
  const bicolorMap: Record<string, [string, string]> = {
    'URIEL MONTERO SEIJAS': ['URIEL', 'MONTERO SEIJAS'],
    'NOVELA Y GUION': ['NOVELA Y', 'GUION'],
    'OBRAS PUBLICADAS': ['OBRAS', 'PUBLICADAS'],
    'MAPA DE SITIOS': ['MAPA DE', 'SITIOS'],
    'ARCHIVO VIVO': ['ARCHIVO', 'VIVO'],
  };
  const parts = bicolorMap[heading];
  if (parts) {
    return <><span className="text-gold">{parts[0]}</span> <span className="text-white">{parts[1]}</span></>;
  }
  return <span className="text-gold">{heading}</span>;
};

const renderHighlightedText = (text: string): React.ReactNode => {
  const goldKeywords = ['Boke', 'crimen', 'Costa del Sol', 'Málaga', 'mediterráneo', 'novelas', 'autor', 'guionista', 'universo', 'ficción', 'personajes', 'historias', 'archivo', 'mapa', 'obra'];
  const whiteKeywords = ['Noir', 'Uriel', 'Montero', 'Seijas'];
  const allKeywords = [...goldKeywords, ...whiteKeywords];
  const pattern = new RegExp(`(${allKeywords.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi');
  const parts = text.split(pattern);

  return parts.map((part, i) => {
    const lowerPart = part.toLowerCase();
    if (goldKeywords.some((k) => k.toLowerCase() === lowerPart)) {
      return <strong key={i} className="text-gold font-semibold">{part}</strong>;
    }
    if (whiteKeywords.some((k) => k.toLowerCase() === lowerPart)) {
      return <strong key={i} className="text-white font-semibold">{part}</strong>;
    }
    return <span key={i}>{part}</span>;
  });
};

const pages: PageData[] = [
  {
    id: 1,
    icon: <PenLine size={20} />,
    title: 'El Autor',
    subtitle: 'Escritor y Guionista',
    content: {
      heading: 'URIEL MONTERO SEIJAS',
      description: 'Escritor y guionista. Novela negra, misterio, proyectos narrativos y una tendencia razonable a desconfiar de la gente que sonríe demasiado en una terraza cara.',
      highlights: ['Autor', 'Novela', 'Guion'],
    },
  },
  {
    id: 2,
    icon: <BookOpen size={20} />,
    title: 'La Obra',
    subtitle: 'Novelas y proyectos',
    content: {
      heading: 'OBRAS PUBLICADAS',
      description: 'Tres novelas del universo Boke Noir y dos independientes. Cada una con su propia puerta, su propia mala sombra y sus futuros enlaces de lectura o compra.',
      highlights: ['Boke Noir', 'Independientes', 'Fichas'],
    },
  },
  {
    id: 3,
    icon: <Compass size={20} />,
    title: 'El Mapa',
    subtitle: 'Webs y proyectos',
    content: {
      heading: 'MAPA DE SITIOS',
      description: 'La web personal como centro. Boke Noir como universo narrativo. Otros sitios, microsites y experimentos cuando cada proyecto pida su propio territorio.',
      highlights: ['Mapa', 'Proyectos', 'Microsites'],
    },
  },
  {
    id: 4,
    icon: <Archive size={20} />,
    title: 'Archivo',
    subtitle: 'Información sin blog',
    content: {
      heading: 'ARCHIVO VIVO',
      description: 'Avisos, notas, materiales, rarezas y piezas que no necesitan vestirse de blog. Información útil, breve y con sitio para crecer.',
      highlights: ['Avisos', 'Notas', 'Materiales'],
    },
  },
];

export default function Home() {
  const [currentPage, setCurrentPage] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const indicatorItems = pages.map((page) => ({
    id: page.id,
    title: page.title,
    subtitle: page.subtitle,
    preview: (
      <div className="h-screen w-screen bg-noir-deep film-grain relative flex items-center justify-center overflow-hidden px-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan/5 via-transparent to-transparent" />
        <div className="relative max-w-3xl text-center">
          <EditorialHeader
            eyebrow={page.subtitle}
            title={renderBicolorHeading(page.content.heading)}
            titleClassName="text-7xl"
          />
          <p className="mx-auto mt-6 max-w-2xl text-xl leading-relaxed text-text-main">
            {page.content.description}
          </p>
        </div>
      </div>
    ),
  }));

  const goToPage = (index: number) => {
    if (index >= 0 && index < pages.length) {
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
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan/5 via-transparent to-transparent z-0" />
      
      {/* Imagen de prueba del autor en el fondo */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.45 }}
        transition={{ duration: 1.5 }}
        className="fixed left-0 bottom-0 top-0 w-full md:w-[70%] z-0 pointer-events-none mix-blend-luminosity grayscale"
      >
        <img 
          src="/images/autor.png" 
          alt="" 
          className="w-full h-full object-contain object-left-bottom"
          style={{ maskImage: 'linear-gradient(to right, black 10%, transparent 80%)', WebkitMaskImage: 'linear-gradient(to right, black 10%, transparent 80%)' }}
        />
      </motion.div>

      <div className="fixed top-24 left-8 md:left-12 z-50" ref={menuRef}>
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="relative flex h-10 w-56 items-center gap-2 px-4 py-2 backdrop-blur-xl bg-noir-deep/80 border border-cyan/30 rounded-lg hover:border-cyan transition-all duration-300 group"
        >
          <span className="text-cyan">{pages[currentPage].icon}</span>
          <span className="font-heading text-sm uppercase tracking-wide">
            {renderBicolorTitle(pages[currentPage].title)}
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
              <div className="backdrop-blur-xl bg-noir-deep/95 border border-cyan/20 rounded-xl p-3 shadow-2xl shadow-cyan/10 min-w-[280px]">
                <nav className="space-y-1">
                  {pages.map((page, idx) => (
                    <button
                      key={page.id}
                      onClick={() => goToPage(idx)}
                      className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-300 text-left group ${
                        currentPage === idx ? 'bg-cyan/10 border border-cyan/30' : 'hover:bg-white/5'
                      }`}
                    >
                      <span className={`${currentPage === idx ? 'text-cyan' : 'text-gray-500 group-hover:text-cyan'}`}>
                        {page.icon}
                      </span>
                      <div className="flex-1">
                        <p className={`font-heading text-sm uppercase tracking-wide ${currentPage === idx ? 'text-cyan' : ''}`}>
                          {currentPage === idx ? page.title : renderBicolorTitle(page.title)}
                        </p>
                        <p className="text-gray-500 text-xs">{page.subtitle}</p>
                      </div>
                      {currentPage === idx && (
                        <span className="w-2 h-2 rounded-full bg-cyan shadow-[0_0_8px_rgba(0,212,255,0.8)]" />
                      )}
                    </button>
                  ))}
                </nav>
                <div className="mt-3 pt-3 border-t border-cyan/20 text-center">
                  <p className="text-gray-500 text-xs">{pages.length} páginas · web de autor</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="fixed left-4 md:left-8 top-1/2 -translate-y-1/2 z-40 hidden md:block group">
        <button
          onClick={prevPage}
          disabled={currentPage === 0}
          className={`w-12 h-12 rounded-full border border-cyan/50 flex items-center justify-center transition-all duration-300 ${
            currentPage === 0 ? 'opacity-30 cursor-not-allowed' : 'hover:bg-cyan/20 hover:border-cyan hover:shadow-[0_0_20px_rgba(0,212,255,0.3)]'
          }`}
        >
          <ChevronLeft className="text-cyan" size={24} />
        </button>
        {currentPage > 0 && (
          <div className="absolute left-14 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
            <div className="backdrop-blur-xl bg-noir-deep/95 border border-cyan/30 rounded-lg p-3 shadow-xl min-w-[180px]">
              <div className="flex items-center gap-2">
                <span className="text-cyan">{pages[currentPage - 1].icon}</span>
                <div>
                  <p className="text-xs font-heading uppercase text-gold">{pages[currentPage - 1].title}</p>
                  <p className="text-gray-500 text-[10px]">{pages[currentPage - 1].subtitle}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="fixed right-4 md:right-8 top-1/2 -translate-y-1/2 z-40 hidden md:block group">
        <button
          onClick={nextPage}
          disabled={currentPage === pages.length - 1}
          className={`w-12 h-12 rounded-full border border-cyan/50 flex items-center justify-center transition-all duration-300 ${
            currentPage === pages.length - 1 ? 'opacity-30 cursor-not-allowed' : 'hover:bg-cyan/20 hover:border-cyan hover:shadow-[0_0_20px_rgba(0,212,255,0.3)]'
          }`}
        >
          <ChevronRight className="text-cyan" size={24} />
        </button>
        {currentPage < pages.length - 1 && (
          <div className="absolute right-14 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
            <div className="backdrop-blur-xl bg-noir-deep/95 border border-cyan/30 rounded-lg p-3 shadow-xl min-w-[180px]">
              <div className="flex items-center gap-2">
                <span className="text-cyan">{pages[currentPage + 1].icon}</span>
                <div>
                  <p className="text-xs font-heading uppercase text-gold">{pages[currentPage + 1].title}</p>
                  <p className="text-gray-500 text-[10px]">{pages[currentPage + 1].subtitle}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="min-h-screen flex items-center justify-center lg:justify-end px-4 pt-16 pb-20 md:pb-24 lg:pr-32 xl:pr-48 relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4 }}
            className="max-w-2xl lg:max-w-3xl text-center lg:text-right"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <EditorialHeader
                eyebrow={pages[currentPage].subtitle}
                title={renderBicolorHeading(pages[currentPage].content.heading)}
                titleClassName="md:text-6xl lg:text-7xl xl:text-8xl whitespace-nowrap"
              />
            </motion.div>

            <motion.p
              className="mt-8 text-text-main text-lg md:text-xl max-w-2xl mx-auto mb-8 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              {renderHighlightedText(pages[currentPage].content.description)}
            </motion.p>

            {pages[currentPage].content.highlights && (
              <motion.div
                className="flex flex-wrap justify-center gap-3"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                {pages[currentPage].content.highlights.map((tag, i) => (
                  <span
                    key={i}
                    className="px-4 py-2 border border-cyan/30 text-cyan text-sm uppercase tracking-wider hover:bg-cyan/10 transition-colors"
                  >
                    {tag}
                  </span>
                ))}
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <PageIndicatorNav items={indicatorItems} currentIndex={currentPage} onSelect={goToPage} />
    </div>
  );
}
