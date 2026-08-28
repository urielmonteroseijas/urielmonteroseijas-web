import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Calendar, ChevronDown, ChevronLeft, ChevronRight, ExternalLink, Landmark, X } from 'lucide-react';
import { novelasBokeNoir, novelasOtras, Novela } from '../data/novelas';
import EditorialHeader from '../components/EditorialHeader';
import PageIndicatorNav from '../components/PageIndicatorNav';

type WorkItem = Novela & {
  family: 'Boke Noir' | 'Independiente';
  detailPath: string;
  shortSynopsis: string;
};

const synopsisBySlug: Record<string, string> = {
  'siete-noches-en-el-castillo': 'Siete noches, un castillo y un grupo de invitados que pronto entiende que algunas paredes recuerdan demasiado.',
  'la-bestia': 'Una historia oscura sobre culpa, instinto y esa parte de nosotros que conviene no dejar sin vigilancia.',
  'las-reglas-de-la-noche': 'Un detective con precio sobre su cabeza descubre que sobrevivir exige romper las reglas antes de que lo hagan otros.',
  'la-sota-de-corazones': 'Un asesino deja una carta sobre la mesa y convierte la Costa del Sol en una partida demasiado personal.',
  'la-pequena-fenicia': 'El crimen organizado mira hacia sus origenes en una Costa del Sol donde el pasado nunca esta del todo enterrado.',
};

const familyBySlug: Record<string, WorkItem['family']> = {
  'siete-noches-en-el-castillo': 'Independiente',
  'la-bestia': 'Independiente',
  'las-reglas-de-la-noche': 'Boke Noir',
  'la-sota-de-corazones': 'Boke Noir',
  'la-pequena-fenicia': 'Boke Noir',
};

const detailPathBySlug: Record<string, string> = {
  'siete-noches-en-el-castillo': '/obras/otras/siete-noches-en-el-castillo',
  'la-bestia': '/obras/otras/la-bestia',
  'las-reglas-de-la-noche': '/obras/boke-noir/las-reglas-de-la-noche',
  'la-sota-de-corazones': '/obras/boke-noir/la-sota-de-corazones',
  'la-pequena-fenicia': '/obras/boke-noir/la-pequena-fenicia',
};

const shortTitleBySlug: Record<string, string> = {
  'siete-noches-en-el-castillo': 'Siete Noches',
  'la-bestia': 'La Bestia',
  'las-reglas-de-la-noche': 'Las reglas',
  'la-sota-de-corazones': 'La Sota',
  'la-pequena-fenicia': 'Fenicia',
};

const allNovels = [...novelasOtras, ...novelasBokeNoir];
const workOrder = [
  'siete-noches-en-el-castillo',
  'la-bestia',
  'las-reglas-de-la-noche',
  'la-sota-de-corazones',
  'la-pequena-fenicia',
];

const obras: WorkItem[] = workOrder
  .map((slug) => allNovels.find((novela) => novela.slug === slug))
  .filter((novela): novela is Novela => Boolean(novela))
  .map((novela) => ({
    ...novela,
    family: familyBySlug[novela.slug],
    detailPath: detailPathBySlug[novela.slug],
    shortSynopsis: synopsisBySlug[novela.slug],
  }));

const displayYear = (obra: WorkItem) => (
  obra.estado === 'desarrollo' ? `Previsto en ${obra.año}` : String(obra.año)
);

const renderWorkTitle = (title: string) => {
  const words = title.split(' ');
  return (
    <>
      <span className="text-gold">{words[0]}</span>{' '}
      <span className="text-white">{words.slice(1).join(' ')}</span>
    </>
  );
};

export default function ObrasBoke() {
  const [currentWork, setCurrentWork] = useState(0);
  const [selectedWork, setSelectedWork] = useState<WorkItem | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const obra = obras[currentWork];

  const goToWork = (index: number) => {
    if (index >= 0 && index < obras.length) {
      setCurrentWork(index);
      setMenuOpen(false);
    }
  };

  const nextWork = () => goToWork(currentWork + 1);
  const prevWork = () => goToWork(currentWork - 1);

  const indicatorItems = obras.map((item) => ({
    id: item.slug,
    title: item.titulo,
    subtitle: `${displayYear(item)} · ${item.family}`,
    preview: (
      <div className="h-screen w-screen bg-noir-deep relative flex items-center justify-center overflow-hidden px-12">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan/5 via-transparent to-transparent" />
        <div className="relative flex items-center gap-8">
          <img src={item.portada_url} alt="" className="h-72 w-48 rounded-lg object-cover shadow-2xl shadow-cyan/20" />
          <div className="max-w-xl">
            <EditorialHeader
              eyebrow={item.family}
              title={<span className="text-gold">{item.titulo}</span>}
              titleClassName="text-5xl"
            />
            <p className="mt-4 text-lg italic text-cyan">"{item.frase_gancho}"</p>
          </div>
        </div>
      </div>
    ),
  }));

  return (
    <div className="min-h-screen bg-noir-deep film-grain relative overflow-hidden">
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan/5 via-transparent to-transparent z-0" />

      {/* Imagen de fondo con opacidad y transición a negro dinámica por obra */}
      <AnimatePresence mode="wait">
        <motion.div 
          key={obra.slug + '-bg'}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.15 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5 }}
          className="fixed right-0 bottom-0 top-0 w-full md:w-[70%] z-0 pointer-events-none mix-blend-luminosity grayscale"
        >
          <img 
            src={obra.portada_url || ''} 
            alt="" 
            className="w-full h-full object-cover object-right md:object-right-bottom"
            style={{ maskImage: 'linear-gradient(to left, black 10%, transparent 80%)', WebkitMaskImage: 'linear-gradient(to left, black 10%, transparent 80%)' }}
          />
        </motion.div>
      </AnimatePresence>

      <div className="fixed top-24 left-8 md:left-12 z-50">
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          className="relative flex h-10 w-56 items-center gap-2 px-4 py-2 backdrop-blur-xl bg-noir-deep/80 border border-cyan/30 rounded-lg hover:border-cyan transition-all duration-300"
        >
          <span className="text-cyan"><BookOpen size={18} /></span>
          <span className="min-w-0 flex-1 truncate font-heading text-sm uppercase tracking-wide">
            <span className="text-gold">{shortTitleBySlug[obra.slug]}</span>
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
              <div className="backdrop-blur-xl bg-noir-deep/95 border border-cyan/20 rounded-xl p-3 shadow-2xl shadow-cyan/10 min-w-[220px]">
                <nav className="space-y-1">
                  {obras.map((item, idx) => (
                    <button
                      key={item.slug}
                      type="button"
                      onClick={() => goToWork(idx)}
                      className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg transition-all duration-300 text-left group ${
                        currentWork === idx ? 'bg-cyan/10 border border-cyan/30' : 'hover:bg-white/5'
                      }`}
                    >
                      <span className={`font-heading text-sm uppercase tracking-wide ${currentWork === idx ? 'text-cyan' : 'text-gold'}`}>
                        {shortTitleBySlug[item.slug]}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-text-muted">
                        {item.estado === 'desarrollo' ? '2026' : item.año}
                      </span>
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
          onClick={prevWork}
          disabled={currentWork === 0}
          className={`w-12 h-12 rounded-full border border-cyan/50 flex items-center justify-center transition-all duration-300 ${
            currentWork === 0
              ? 'opacity-30 cursor-not-allowed'
              : 'hover:bg-cyan/20 hover:border-cyan hover:shadow-[0_0_20px_rgba(0,212,255,0.3)]'
          }`}
        >
          <ChevronLeft className="text-cyan" size={24} />
        </button>
        {currentWork > 0 && (
          <div className="absolute left-14 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
            <div className="backdrop-blur-xl bg-noir-deep/95 border border-cyan/30 rounded-lg p-2 shadow-xl">
              <img src={obras[currentWork - 1].portada_url} alt="" className="w-16 h-24 object-cover rounded mb-2" />
              <p className="text-xs font-heading text-gold max-w-[110px] truncate">{obras[currentWork - 1].titulo}</p>
              <p className="text-gray-500 text-[10px]">{displayYear(obras[currentWork - 1])} · {obras[currentWork - 1].family}</p>
            </div>
          </div>
        )}
      </div>

      <div className="fixed right-4 md:right-8 top-1/2 -translate-y-1/2 z-40 hidden md:block group">
        <button
          onClick={nextWork}
          disabled={currentWork === obras.length - 1}
          className={`w-12 h-12 rounded-full border border-cyan/50 flex items-center justify-center transition-all duration-300 ${
            currentWork === obras.length - 1
              ? 'opacity-30 cursor-not-allowed'
              : 'hover:bg-cyan/20 hover:border-cyan hover:shadow-[0_0_20px_rgba(0,212,255,0.3)]'
          }`}
        >
          <ChevronRight className="text-cyan" size={24} />
        </button>
        {currentWork < obras.length - 1 && (
          <div className="absolute right-14 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
            <div className="backdrop-blur-xl bg-noir-deep/95 border border-cyan/30 rounded-lg p-2 shadow-xl">
              <img src={obras[currentWork + 1].portada_url} alt="" className="w-16 h-24 object-cover rounded mb-2" />
              <p className="text-xs font-heading text-gold max-w-[110px] truncate">{obras[currentWork + 1].titulo}</p>
              <p className="text-gray-500 text-[10px]">{displayYear(obras[currentWork + 1])} · {obras[currentWork + 1].family}</p>
            </div>
          </div>
        )}
      </div>

      <div className="min-h-screen flex items-center justify-center px-4 pt-44 pb-24 md:px-24 md:pt-40 md:pb-24 lg:px-40 xl:px-52 relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={obra.slug}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4 }}
            className="w-full max-w-4xl"
          >
            <div className={`flex flex-col gap-5 md:gap-10 items-center justify-center ${currentWork % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
              <div className="relative h-64 w-44 md:h-[22rem] md:w-60 rounded-lg overflow-hidden shadow-2xl shadow-cyan/20 transition-shadow duration-500 hover:shadow-cyan/40 shrink-0">
                <img
                  src={obra.portada_url}
                  alt={obra.titulo}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute top-2 left-2">
                  <span className="text-cyan text-[10px] font-bold uppercase tracking-wider bg-noir-deep/80 px-2 py-1 rounded">
                    {obra.family}
                  </span>
                </div>
                <div className="absolute bottom-2 right-2">
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded ${
                    obra.estado === 'publicada' ? 'text-cyan bg-cyan/20' : 'text-gold bg-gold/20'
                  }`}>
                    {obra.estado === 'publicada' ? 'Publicada' : 'En desarrollo'}
                  </span>
                </div>
              </div>

              <div className={`w-full md:w-auto md:max-w-lg text-center ${currentWork % 2 === 0 ? 'md:text-left' : 'md:text-right'}`}>
                <EditorialHeader
                  eyebrow={obra.family === 'Boke Noir' ? 'Universo Boke Noir' : 'Novela independiente'}
                  title={renderWorkTitle(obra.titulo)}
                  align={currentWork % 2 === 0 ? 'left' : 'right'}
                  eyebrowClassName="text-cyan"
                  titleClassName="text-3xl md:text-4xl lg:text-5xl"
                />
                <div className={`mt-4 flex items-center justify-center gap-2 text-gray-400 text-xs md:text-sm mb-3 ${currentWork % 2 === 0 ? 'md:justify-start' : 'md:justify-end'}`}>
                  <Calendar size={14} />
                  <span>{displayYear(obra)}</span>
                </div>
                <p className="text-cyan italic mb-3 text-sm md:text-base">
                  "{obra.frase_gancho}"
                </p>
                <p className="text-text-muted leading-relaxed mb-4 text-sm md:max-w-lg">
                  {obra.shortSynopsis}
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedWork(obra)}
                  className="inline-flex items-center gap-2 text-cyan text-sm font-medium transition-all border border-cyan/30 px-4 py-2 rounded-lg hover:gap-3 hover:bg-cyan/10"
                >
                  VER FICHA <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {selectedWork && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/75 px-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedWork(null)}
          >
            <motion.article
              role="dialog"
              aria-modal="true"
              aria-label={`Ficha de ${selectedWork.titulo}`}
              className="relative w-full max-w-3xl overflow-hidden rounded-lg border border-cyan/30 bg-noir-deep shadow-[0_0_40px_rgba(0,240,255,0.12)]"
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.98 }}
              transition={{ duration: 0.22 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedWork(null)}
                className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full border border-cyan/30 bg-noir-deep/80 text-cyan transition-colors hover:bg-cyan/10"
                aria-label="Cerrar ficha"
              >
                <X size={18} />
              </button>

              <div className="grid md:grid-cols-[220px_1fr]">
                <div className="hidden bg-noir-surface/70 p-5 md:block">
                  <img
                    src={selectedWork.portada_url}
                    alt={selectedWork.titulo}
                    className="h-80 w-full rounded-lg object-cover shadow-2xl shadow-cyan/10"
                  />
                </div>

                <div className="p-6 md:p-7">
                  <p className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-cyan">
                    {selectedWork.family} · {displayYear(selectedWork)}
                  </p>
                  <h2 className="font-display text-4xl uppercase tracking-wide text-gold md:text-5xl">
                    {selectedWork.titulo}
                  </h2>
                  <p className="mt-3 text-base italic text-cyan">
                    "{selectedWork.frase_gancho}"
                  </p>

                  <div className="my-5 h-px w-full bg-gradient-to-r from-cyan via-cyan/40 to-transparent" />

                  <p className="max-h-40 overflow-y-auto pr-2 text-sm leading-relaxed text-text-main md:max-h-52 md:text-base">
                    {selectedWork.sinopsis}
                  </p>

                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    <div className="border border-gold-border/80 p-4">
                      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-text-muted">Estado</p>
                      <p className="mt-2 font-heading text-lg text-gold">
                        {selectedWork.estado === 'publicada' ? 'Publicada' : 'En desarrollo'}
                      </p>
                    </div>
                    <div className="border border-gold-border/80 p-4">
                      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-text-muted">Compra</p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {selectedWork.enlaces_compra ? (
                          Object.entries(selectedWork.enlaces_compra).map(([store, url]) => (
                            <a
                              key={store}
                              href={url}
                              onClick={(event) => {
                                if (url === '#') event.preventDefault();
                              }}
                              target={url === '#' ? undefined : '_blank'}
                              rel={url === '#' ? undefined : 'noreferrer'}
                              className="inline-flex items-center gap-1 border border-cyan/30 px-3 py-1.5 text-xs uppercase tracking-wider text-cyan transition-colors hover:bg-cyan/10"
                            >
                              {store} <ExternalLink size={12} />
                            </a>
                          ))
                        ) : (
                          <span className="text-sm text-text-muted">Enlaces pendientes.</span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>

      <PageIndicatorNav items={indicatorItems} currentIndex={currentWork} onSelect={goToWork} />

      <div className="fixed bottom-8 right-8 hidden lg:flex items-center gap-2 text-text-muted text-xs font-mono uppercase tracking-wider">
        <Landmark size={14} className="text-gold" />
        {currentWork + 1} / {obras.length}
      </div>
    </div>
  );
}
