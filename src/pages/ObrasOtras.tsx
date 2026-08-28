import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, ChevronRight, ChevronLeft, ChevronDown, BookOpen, Library } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { novelasOtras } from '../data/novelas';

const menuItems = [
  { id: 'boke', title: 'Boke Noir', subtitle: 'La saga principal', icon: <BookOpen size={18} />, path: '/obras/boke-noir' },
  { id: 'otras', title: 'Otras Obras', subtitle: 'Más historias', icon: <Library size={18} />, path: '/obras/otras' },
];

export default function ObrasOtras() {
  const [currentNovel, setCurrentNovel] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const goToNovel = (index: number) => {
    if (index >= 0 && index < novelasOtras.length) {
      setCurrentNovel(index);
    }
  };

  const nextNovel = () => goToNovel(currentNovel + 1);
  const prevNovel = () => goToNovel(currentNovel - 1);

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
      {/* Background gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gold/5 via-transparent to-transparent" />

      {/* Dropdown Menu - Obras */}
      <div className="fixed top-24 left-8 md:left-12 z-50" ref={menuRef}>
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="relative flex items-center gap-2 px-4 py-2 backdrop-blur-xl bg-noir-deep/80 border border-cyan/30 rounded-lg hover:border-cyan transition-all duration-300 group"
        >
          <span className="text-cyan"><Library size={18} /></span>
          <span className="font-heading text-sm uppercase tracking-wide">
            <span className="text-gold">Otras</span> <span className="text-white">Obras</span>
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
              {/* Arrow/Rabillo */}
              <div className="absolute -top-2 left-6 w-0 h-0 border-l-8 border-r-8 border-b-8 border-l-transparent border-r-transparent border-b-cyan/30" />
              <div className="absolute -top-[6px] left-[25px] w-0 h-0 border-l-[7px] border-r-[7px] border-b-[7px] border-l-transparent border-r-transparent border-b-noir-deep/95" />
              
              <div className="backdrop-blur-xl bg-noir-deep/95 border border-cyan/20 rounded-xl p-3 shadow-2xl shadow-cyan/10 min-w-[220px]">
                <nav className="space-y-1">
                  {menuItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => { setMenuOpen(false); navigate(item.path); }}
                      className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-300 text-left group ${
                        item.id === 'otras' 
                          ? 'bg-cyan/10 border border-cyan/30' 
                          : 'hover:bg-white/5'
                      }`}
                    >
                      <span className={`${item.id === 'otras' ? 'text-cyan' : 'text-gray-500 group-hover:text-cyan'}`}>
                        {item.icon}
                      </span>
                      <div className="flex-1">
                        <p className={`font-heading text-sm uppercase tracking-wide ${item.id === 'otras' ? 'text-cyan' : ''}`}>
                          {item.id === 'otras' ? item.title : <><span className="text-gold">{item.title.split(' ')[0]}</span> <span className="text-white">{item.title.split(' ').slice(1).join(' ')}</span></>}
                        </p>
                        <p className="text-gray-500 text-xs">{item.subtitle}</p>
                      </div>
                      {item.id === 'otras' && (
                        <span className="w-2 h-2 rounded-full bg-cyan shadow-[0_0_8px_rgba(0,212,255,0.8)]" />
                      )}
                    </button>
                  ))}
                </nav>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Navigation Arrows with Novel Preview */}
      <div className="fixed left-4 md:left-8 top-1/2 -translate-y-1/2 z-40 hidden md:block group">
        <button
          onClick={prevNovel}
          disabled={currentNovel === 0}
          className={`w-12 h-12 rounded-full border border-cyan/50 flex items-center justify-center transition-all duration-300 ${
            currentNovel === 0 
              ? 'opacity-30 cursor-not-allowed' 
              : 'hover:bg-cyan/20 hover:border-cyan hover:shadow-[0_0_20px_rgba(0,212,255,0.3)]'
          }`}
        >
          <ChevronLeft className="text-cyan" size={24} />
        </button>
        {currentNovel > 0 && (
          <div className="absolute left-14 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
            <div className="backdrop-blur-xl bg-noir-deep/95 border border-cyan/30 rounded-lg p-2 shadow-xl">
              <img src={novelasOtras[currentNovel - 1].portada_url} alt="" className="w-16 h-24 object-cover rounded mb-2" />
              <p className="text-xs font-heading text-gold max-w-[80px] truncate">{novelasOtras[currentNovel - 1].titulo}</p>
            </div>
          </div>
        )}
      </div>

      <div className="fixed right-4 md:right-8 top-1/2 -translate-y-1/2 z-40 hidden md:block group">
        <button
          onClick={nextNovel}
          disabled={currentNovel === novelasOtras.length - 1}
          className={`w-12 h-12 rounded-full border border-cyan/50 flex items-center justify-center transition-all duration-300 ${
            currentNovel === novelasOtras.length - 1 
              ? 'opacity-30 cursor-not-allowed' 
              : 'hover:bg-cyan/20 hover:border-cyan hover:shadow-[0_0_20px_rgba(0,212,255,0.3)]'
          }`}
        >
          <ChevronRight className="text-cyan" size={24} />
        </button>
        {currentNovel < novelasOtras.length - 1 && (
          <div className="absolute right-14 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
            <div className="backdrop-blur-xl bg-noir-deep/95 border border-cyan/30 rounded-lg p-2 shadow-xl">
              <img src={novelasOtras[currentNovel + 1].portada_url} alt="" className="w-16 h-24 object-cover rounded mb-2" />
              <p className="text-xs font-heading text-gold max-w-[80px] truncate">{novelasOtras[currentNovel + 1].titulo}</p>
            </div>
          </div>
        )}
      </div>

      {/* Main Content - Current Novel */}
      <div className="min-h-screen flex items-center justify-center px-4 pt-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentNovel}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4 }}
            className="max-w-2xl"
          >
            <Link 
              to={`/obras/otras/${novelasOtras[currentNovel].slug}`}
              className="group block"
            >
              <div className="flex flex-col md:flex-row gap-6 items-center">
                {/* Cover */}
                <div className="relative w-48 h-72 rounded-lg overflow-hidden shadow-2xl shadow-gold/20 group-hover:shadow-gold/40 transition-shadow duration-500">
                  <img 
                    src={novelasOtras[currentNovel].portada_url} 
                    alt={novelasOtras[currentNovel].titulo}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-2 right-2">
                    <span className="text-cyan text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded bg-cyan/20">
                      Publicada
                    </span>
                  </div>
                </div>

                {/* Info */}
                <div className="text-center md:text-left flex-1">
                  <p className="uppercase tracking-[0.2em] text-cyan text-xs mb-2">Otras historias</p>
                  <h2 className="font-display text-3xl md:text-4xl text-gold mb-2">
                    {novelasOtras[currentNovel].titulo}
                  </h2>
                  <div className="flex items-center justify-center md:justify-start gap-2 text-gray-400 text-sm mb-4">
                    <Calendar size={14} />
                    <span>{novelasOtras[currentNovel].año}</span>
                  </div>
                  <p className="text-cyan italic mb-4">
                    "{novelasOtras[currentNovel].frase_gancho}"
                  </p>
                  <span className="inline-flex items-center gap-2 text-cyan text-sm font-medium group-hover:gap-3 transition-all border border-cyan/30 px-4 py-2 rounded-lg group-hover:bg-cyan/10">
                    VER DETALLES <ChevronRight size={16} />
                  </span>
                </div>
              </div>
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Page Indicators with Previews */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40 flex gap-3">
        {novelasOtras.map((novela, idx) => (
          <div key={idx} className="relative group">
            <button
              onClick={() => goToNovel(idx)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                currentNovel === idx 
                  ? 'bg-cyan w-10 shadow-[0_0_10px_rgba(0,212,255,0.5)]' 
                  : 'bg-gray-600 hover:bg-cyan/50'
              }`}
            />
            {/* Hover Preview */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
              <div className="backdrop-blur-xl bg-noir-deep/95 border border-cyan/30 rounded-lg p-2 shadow-xl">
                <img src={novela.portada_url} alt="" className="w-12 h-18 object-cover rounded mb-1" />
                <p className="text-[10px] font-heading text-gold max-w-[60px] truncate text-center">{novela.titulo}</p>
              </div>
              <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-cyan/30" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
