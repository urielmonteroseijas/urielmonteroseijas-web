import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Archive,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Compass,
  FileText,
  Globe2,
  Lightbulb,
  PenLine,
} from 'lucide-react';
import EditorialHeader from '../components/EditorialHeader';
import PageIndicatorNav from '../components/PageIndicatorNav';

interface MapSlide {
  id: string;
  type: string;
  icon: React.ReactNode;
  title: string;
  eyebrow: string;
  body: string;
  note: string;
}

const entries: MapSlide[] = [
  {
    id: 'territorio',
    type: 'Territorio',
    icon: <Compass size={20} />,
    title: 'Mapa del territorio',
    eyebrow: 'La casa y sus puertas',
    body: 'Esta web es el centro de autor: obra, bio, Boke Noir y accesos a los proyectos que necesiten su propio espacio.',
    note: 'urielmonteroseijas.com como centro, Boke Noir como universo narrativo y otros proyectos como puertas laterales cuando pidan territorio propio.',
  },
  {
    id: 'sitios',
    type: 'Sitios',
    icon: <Globe2 size={20} />,
    title: 'Sitios y puertas',
    eyebrow: 'Dominios y habitaciones',
    body: 'Algunos proyectos pueden vivir aquí. Otros necesitan una web propia, sobre todo cuando la ficción empieza a hacerse pasar por realidad.',
    note: 'bokenoir.com para ordenar el universo, posibles microsites para libros que pidan más aire y formatos visuales cuando la narración no quepa en una ficha.',
  },
  {
    id: 'obra',
    type: 'Obra',
    icon: <PenLine size={20} />,
    title: 'Obra completa',
    eyebrow: 'Libros y líneas narrativas',
    body: 'La obra se divide entre novelas Boke Noir y novelas independientes. El mapa ayuda a moverse sin meterlo todo en el mismo callejón.',
    note: 'Las novelas van en Novelas. Aquí va el mapa mental: Boke Noir, independientes, futuras obras y materiales conectados.',
  },
  {
    id: 'laboratorio',
    type: 'Laboratorio',
    icon: <Lightbulb size={20} />,
    title: 'Laboratorio narrativo',
    eyebrow: 'Formatos y experimentos',
    body: 'No todo tiene que terminar en novela. Algunas piezas piden ficha, mapa, escena, lector visual o una web sospechosamente real.',
    note: 'Empresas ficticias, dossiers, líneas temporales, IA aplicada al proceso y experimentos que todavía no deberían salir solos a la calle.',
  },
  {
    id: 'senales',
    type: 'Señales',
    icon: <FileText size={20} />,
    title: 'Señales',
    eyebrow: 'Información sin blog',
    body: 'Avisos, notas, recursos y rarezas. Información útil, breve y flexible, sin calendario obligatorio ni pose de blog.',
    note: 'Lanzamientos, materiales de prensa, notas del autor y piezas sueltas cuando haya algo que decir de verdad.',
  },
];

const renderSplitTitle = (title: string) => (
  <>
    <span className="text-gold">{title.split(' ')[0]}</span>{' '}
    <span className="text-white">{title.split(' ').slice(1).join(' ')}</span>
  </>
);

export default function Archivo() {
  const [currentEntry, setCurrentEntry] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const entry = entries[currentEntry];
  const indicatorItems = entries.map((item) => ({
    id: item.id,
    title: item.type,
    subtitle: item.eyebrow,
    preview: (
      <div className="h-screen w-screen bg-noir-deep relative flex items-center justify-center overflow-hidden px-16">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan/5 via-transparent to-transparent" />
        <div className="relative max-w-3xl text-center">
          <div className="mx-auto mb-7 grid h-16 w-16 place-items-center border border-gold-border bg-noir-surface/70 shadow-glow-gold">
            <Archive className="text-gold" size={28} />
          </div>
          <EditorialHeader
            eyebrow={item.eyebrow}
            title={renderSplitTitle(item.title)}
            titleClassName="text-7xl"
          />
          <p className="mx-auto mt-6 max-w-2xl text-xl leading-relaxed text-text-main">{item.body}</p>
        </div>
      </div>
    ),
  }));

  const goToEntry = (index: number) => {
    if (index >= 0 && index < entries.length) {
      setCurrentEntry(index);
      setMenuOpen(false);
    }
  };
  const prevEntry = () => goToEntry(currentEntry - 1);
  const nextEntry = () => goToEntry(currentEntry + 1);

  return (
    <div className="min-h-screen bg-noir-deep film-grain relative overflow-hidden">
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan/5 via-transparent to-transparent z-0" />

      {/* Imagen de fondo con opacidad y transición a negro */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.2 }}
        transition={{ duration: 1.5 }}
        className="fixed left-0 bottom-0 top-0 w-full md:w-[60%] lg:w-[50%] z-0 pointer-events-none mix-blend-luminosity grayscale"
      >
        <img 
          src="/images/char-informant.jpg" 
          alt="" 
          className="w-full h-full object-cover object-left md:object-left-bottom"
          style={{ maskImage: 'linear-gradient(to right, black 30%, transparent 90%)', WebkitMaskImage: 'linear-gradient(to right, black 30%, transparent 90%)' }}
        />
      </motion.div>

      <div className="fixed top-24 left-8 md:left-12 z-50">
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="relative flex h-10 w-56 items-center gap-2 px-4 py-2 backdrop-blur-xl bg-noir-deep/80 border border-cyan/30 rounded-lg hover:border-cyan transition-all duration-300 group"
        >
          <span className="text-cyan">{entry.icon}</span>
          <span className="min-w-0 flex-1 truncate font-heading text-sm uppercase tracking-wide text-gold">
            {entry.type}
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

              <div className="backdrop-blur-xl bg-noir-deep/95 border border-cyan/20 rounded-xl p-3 shadow-2xl shadow-cyan/10 min-w-[260px]">
                <nav className="space-y-1">
                  {entries.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => goToEntry(idx)}
                      className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-300 text-left group ${
                        currentEntry === idx ? 'bg-cyan/10 border border-cyan/30' : 'hover:bg-white/5'
                      }`}
                    >
                      <span className={`${currentEntry === idx ? 'text-cyan' : 'text-gray-500 group-hover:text-cyan'}`}>
                        {item.icon}
                      </span>
                      <div className="flex-1">
                        <p className={`font-heading text-sm uppercase tracking-wide ${currentEntry === idx ? 'text-cyan' : 'text-gold'}`}>
                          {item.type}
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
          onClick={prevEntry}
          disabled={currentEntry === 0}
          className={`w-12 h-12 rounded-full border border-cyan/50 flex items-center justify-center transition-all duration-300 ${
            currentEntry === 0
              ? 'opacity-30 cursor-not-allowed'
              : 'hover:bg-cyan/20 hover:border-cyan hover:shadow-[0_0_20px_rgba(0,212,255,0.3)]'
          }`}
        >
          <ChevronLeft className="text-cyan" size={24} />
        </button>
        {currentEntry > 0 && (
          <div className="absolute left-14 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
            <div className="backdrop-blur-xl bg-noir-deep/95 border border-cyan/30 rounded-lg p-3 shadow-xl min-w-[180px]">
              <div className="flex items-center gap-2">
                <span className="text-cyan">{entries[currentEntry - 1].icon}</span>
                <div>
                  <p className="text-xs font-heading uppercase text-gold">{entries[currentEntry - 1].type}</p>
                  <p className="text-gray-500 text-[10px]">{entries[currentEntry - 1].eyebrow}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="fixed right-4 md:right-8 top-1/2 -translate-y-1/2 z-40 hidden md:block group">
        <button
          type="button"
          onClick={nextEntry}
          disabled={currentEntry === entries.length - 1}
          className={`w-12 h-12 rounded-full border border-cyan/50 flex items-center justify-center transition-all duration-300 ${
            currentEntry === entries.length - 1
              ? 'opacity-30 cursor-not-allowed'
              : 'hover:bg-cyan/20 hover:border-cyan hover:shadow-[0_0_20px_rgba(0,212,255,0.3)]'
          }`}
        >
          <ChevronRight className="text-cyan" size={24} />
        </button>
        {currentEntry < entries.length - 1 && (
          <div className="absolute right-14 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
            <div className="backdrop-blur-xl bg-noir-deep/95 border border-cyan/30 rounded-lg p-3 shadow-xl min-w-[180px]">
              <div className="flex items-center gap-2">
                <span className="text-cyan">{entries[currentEntry + 1].icon}</span>
                <div>
                  <p className="text-xs font-heading uppercase text-gold">{entries[currentEntry + 1].type}</p>
                  <p className="text-gray-500 text-[10px]">{entries[currentEntry + 1].eyebrow}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="min-h-screen flex items-center justify-center lg:justify-end px-4 pt-24 pb-24 lg:pr-32 xl:pr-48 relative z-10">
        <AnimatePresence mode="wait">
          <motion.section
            key={entry.id}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4 }}
            className="max-w-3xl text-center"
          >
            <EditorialHeader
              eyebrow={entry.eyebrow}
              title={renderSplitTitle(entry.title)}
            />
            <p className="mt-8 text-text-main text-lg md:text-xl leading-relaxed mb-8">
              {entry.body}
            </p>
            <div className="glass p-5 text-left">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-text-muted mb-2">
                Nota de mapa
              </p>
              <p className="text-text-muted leading-relaxed">
                {entry.note}
              </p>
            </div>
          </motion.section>
        </AnimatePresence>
      </div>

      <PageIndicatorNav items={indicatorItems} currentIndex={currentEntry} onSelect={goToEntry} />
    </div>
  );
}
