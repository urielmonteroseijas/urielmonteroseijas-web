import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Compass,
  Drama,
  Landmark,
  MessagesSquare,
  VenetianMask,
} from 'lucide-react';
import EditorialHeader from '../components/EditorialHeader';
import PageIndicatorNav from '../components/PageIndicatorNav';

interface BokeSection {
  id: string;
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  heading: string;
  body: string;
  items: Array<{
    title: string;
    meta: string;
    desc: string;
    status: 'activo' | 'futuro' | 'idea';
  }>;
}

const statusClass = {
  activo: 'border-cyan/50 text-cyan',
  futuro: 'border-gold/50 text-gold',
  idea: 'border-text-muted/40 text-text-muted',
};

const renderBicolorHeading = (heading: string) => {
  const [first, ...rest] = heading.split(' ');
  return (
    <>
      <span className="text-gold">{first}</span>{' '}
      <span className="text-white">{rest.join(' ')}</span>
    </>
  );
};

const sections: BokeSection[] = [
  {
    id: 'genero',
    icon: <Compass size={20} />,
    title: 'Género',
    subtitle: 'Noir mediterráneo',
    heading: 'Boke Noir',
    body: 'Noir mediterráneo ambientado en la Costa del Sol: crimen, luz, sarcasmo y una sospechosa cantidad de gente convencida de que mentir bien equivale a ser inocente.',
    items: [
      {
        title: 'Costa del Sol',
        meta: 'Territorio',
        desc: 'No aparece como postal. Aparece como escenario, coartada, escaparate y trastienda de demasiadas cosas que conviene no mirar de frente.',
        status: 'activo',
      },
      {
        title: 'Género negro',
        meta: 'Raíz',
        desc: 'Respeta el crimen, la culpa, la investigación y la mentira. Solo les quita solemnidad cuando empiezan a creerse demasiado importantes.',
        status: 'activo',
      },
      {
        title: 'Humor canalla',
        meta: 'Tono',
        desc: 'Ironía, sarcasmo y dobles intenciones. Lenguaje que puede hacerte sonreír mientras alguien toma una decisión penalmente discutible.',
        status: 'activo',
      },
    ],
  },
  {
    id: 'costa',
    icon: <Landmark size={20} />,
    title: 'Costa',
    subtitle: 'Lo que se queda',
    heading: 'Costa del Sol',
    body: 'Lo que ocurre en la Costa del Sol se queda en la Costa del Sol. Hasta que alguien escribe una novela.',
    items: [
      {
        title: 'La superficie',
        meta: 'Luz',
        desc: 'Terrazas, urbanizaciones, mar, dinero, promesas y sonrisas demasiado caras para ser inocentes.',
        status: 'activo',
      },
      {
        title: 'La trastienda',
        meta: 'Sombra',
        desc: 'La parte que no sale en los folletos: favores, silencios, negocios raros y gente que siempre conoce a alguien.',
        status: 'activo',
      },
      {
        title: 'La memoria',
        meta: 'Historia',
        desc: 'Boke Noir no cuenta historias de la Costa del Sol. Revela la historia que la Costa del Sol preferiría no contar.',
        status: 'activo',
      },
    ],
  },
  {
    id: 'personajes',
    icon: <VenetianMask size={20} />,
    title: 'Personajes',
    subtitle: 'Gente poco recomendable',
    heading: 'Personajes cruzados',
    body: 'Las novelas Boke Noir se mueven en un universo común. No siempre en forma de saga: a veces quien parecía protagonista acaba decorando el desastre de otro.',
    items: [
      {
        title: 'Protagonistas relativos',
        meta: 'Reparto',
        desc: 'Nadie conserva siempre el foco. Un personaje principal puede ser secundario, testigo, problema o mala influencia en otra novela.',
        status: 'activo',
      },
      {
        title: 'Frases reales',
        meta: 'Voz',
        desc: 'Cada personaje debería presentarse con una frase propia. La ficha explica menos que una buena contradicción dicha en voz alta.',
        status: 'activo',
      },
      {
        title: 'Moral flexible',
        meta: 'Conducta',
        desc: 'Aquí casi nadie es limpio. Algunos solo tienen mejor abogado, más práctica o una familia que prefiere no preguntar.',
        status: 'activo',
      },
    ],
  },
  {
    id: 'lenguaje',
    icon: <MessagesSquare size={20} />,
    title: 'Lenguaje',
    subtitle: 'Sonreír en la escena del crimen',
    heading: 'Lenguaje canalla',
    body: 'Boke Noir no teme el sarcasmo ni la frase con doble fondo. La violencia puede ser seria; quienes la explican, no siempre.',
    items: [
      {
        title: 'Ironía',
        meta: 'Ritmo',
        desc: 'No se usa para quitar gravedad al crimen, sino para revelar a quien intenta venderlo como un malentendido administrativo.',
        status: 'activo',
      },
      {
        title: 'Sarcasmo',
        meta: 'Defensa',
        desc: 'Algunos personajes no tienen brújula moral, pero poseen una excelente capacidad para responder mal en el peor momento.',
        status: 'activo',
      },
      {
        title: 'Dobles sentidos',
        meta: 'Coartada',
        desc: 'La verdad rara vez se dice completa. Normalmente viene disfrazada de chiste, amenaza o favor entre conocidos.',
        status: 'activo',
      },
    ],
  },
  {
    id: 'ficcion',
    icon: <Drama size={20} />,
    title: 'Ficción',
    subtitle: 'Casualidades peligrosas',
    heading: 'Ficción sospechosa',
    body: 'Boke Noir es ficción. Cualquier parecido con la realidad es pura casualidad, salvo alguna cosilla que puede que sea cierta.',
    items: [
      {
        title: 'Realidad filtrada',
        meta: 'Origen',
        desc: 'Hay cosas de esta zona que no se conocen, otras que se conocen demasiado y algunas que sería prudente fingir que no existen.',
        status: 'activo',
      },
      {
        title: 'Distancia legal',
        meta: 'Aviso',
        desc: 'Si alguien se reconoce en un personaje y se ha cruzado conmigo, quizá no sea paranoia.',
        status: 'activo',
      },
      {
        title: 'La otra web',
        meta: 'Puerta',
        desc: 'La web específica de Boke Noir ordenará novelas, personajes y territorio. Aquí solo se dejan las huellas suficientes.',
        status: 'futuro',
      },
    ],
  },
];

export default function Universo() {
  const [currentSection, setCurrentSection] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const section = sections[currentSection];

  const indicatorItems = sections.map((item) => ({
    id: item.id,
    title: item.title,
    subtitle: item.subtitle,
    preview: (
      <div className="h-screen w-screen bg-noir-deep relative flex items-center justify-center overflow-hidden px-16">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gold/5 via-transparent to-transparent" />
        <div className="relative max-w-4xl text-center">
          <EditorialHeader
            eyebrow={item.subtitle}
            title={renderBicolorHeading(item.heading)}
            eyebrowClassName="text-cyan"
            titleClassName="text-5xl"
          />
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-text-main">{item.body}</p>
        </div>
      </div>
    ),
  }));

  const goToSection = (index: number) => {
    if (index >= 0 && index < sections.length) {
      setCurrentSection(index);
      setMenuOpen(false);
    }
  };

  const prevSection = () => goToSection(currentSection - 1);
  const nextSection = () => goToSection(currentSection + 1);

  return (
    <div className="min-h-screen bg-noir-deep film-grain relative overflow-hidden">
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gold/5 via-transparent to-transparent z-0" />

      {/* Imagen de fondo con opacidad y transición a negro lateral */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.8 }}
        transition={{ duration: 1.5 }}
        className="fixed inset-0 w-full h-full z-0 pointer-events-none"
      >
        <img 
          src="/images/boke-noir-hero.png" 
          alt="" 
          className="w-full h-full object-cover object-right md:object-[80%_center]"
          style={{ maskImage: 'linear-gradient(to left, black 40%, transparent 90%)', WebkitMaskImage: 'linear-gradient(to left, black 40%, transparent 90%)' }}
        />
      </motion.div>

      <div className="fixed top-24 left-8 md:left-12 z-50">
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="relative flex h-10 w-56 items-center gap-2 px-4 py-2 backdrop-blur-xl bg-noir-deep/80 border border-cyan/30 rounded-lg hover:border-cyan transition-all duration-300 group"
        >
          <span className="text-cyan">{section.icon}</span>
          <span className="min-w-0 flex-1 truncate font-heading text-sm uppercase tracking-wide text-gold">
            {section.title}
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
                  {sections.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => goToSection(idx)}
                      className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-300 text-left group ${
                        currentSection === idx ? 'bg-cyan/10 border border-cyan/30' : 'hover:bg-white/5'
                      }`}
                    >
                      <span className={`${currentSection === idx ? 'text-cyan' : 'text-gray-500 group-hover:text-cyan'}`}>
                        {item.icon}
                      </span>
                      <div className="flex-1">
                        <p className={`font-heading text-sm uppercase tracking-wide ${currentSection === idx ? 'text-cyan' : 'text-gold'}`}>
                          {item.title}
                        </p>
                        <p className="text-gray-500 text-xs">{item.subtitle}</p>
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
          onClick={prevSection}
          disabled={currentSection === 0}
          className={`w-12 h-12 rounded-full border border-cyan/50 flex items-center justify-center transition-all duration-300 ${
            currentSection === 0
              ? 'opacity-30 cursor-not-allowed'
              : 'hover:bg-cyan/20 hover:border-cyan hover:shadow-[0_0_20px_rgba(0,212,255,0.3)]'
          }`}
        >
          <ChevronLeft className="text-cyan" size={24} />
        </button>
        {currentSection > 0 && (
          <div className="absolute left-14 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
            <div className="backdrop-blur-xl bg-noir-deep/95 border border-cyan/30 rounded-lg p-3 shadow-xl min-w-[180px]">
              <div className="flex items-center gap-2">
                <span className="text-cyan">{sections[currentSection - 1].icon}</span>
                <div>
                  <p className="text-xs font-heading uppercase text-gold">{sections[currentSection - 1].title}</p>
                  <p className="text-gray-500 text-[10px]">{sections[currentSection - 1].subtitle}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="fixed right-4 md:right-8 top-1/2 -translate-y-1/2 z-40 hidden md:block group">
        <button
          type="button"
          onClick={nextSection}
          disabled={currentSection === sections.length - 1}
          className={`w-12 h-12 rounded-full border border-cyan/50 flex items-center justify-center transition-all duration-300 ${
            currentSection === sections.length - 1
              ? 'opacity-30 cursor-not-allowed'
              : 'hover:bg-cyan/20 hover:border-cyan hover:shadow-[0_0_20px_rgba(0,212,255,0.3)]'
          }`}
        >
          <ChevronRight className="text-cyan" size={24} />
        </button>
        {currentSection < sections.length - 1 && (
          <div className="absolute right-14 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
            <div className="backdrop-blur-xl bg-noir-deep/95 border border-cyan/30 rounded-lg p-3 shadow-xl min-w-[180px]">
              <div className="flex items-center gap-2">
                <span className="text-cyan">{sections[currentSection + 1].icon}</span>
                <div>
                  <p className="text-xs font-heading uppercase text-gold">{sections[currentSection + 1].title}</p>
                  <p className="text-gray-500 text-[10px]">{sections[currentSection + 1].subtitle}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="min-h-screen flex items-center justify-center lg:justify-start px-4 pt-36 pb-24 md:px-24 md:pt-20 md:pb-24 lg:pl-[320px] xl:pl-[400px] relative z-10">
        <AnimatePresence mode="wait">
          <motion.section
            key={section.id}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4 }}
            className="w-full max-w-5xl"
          >
            <div className="mx-auto mb-8 max-w-xl ml-0 text-left">
              <div className="mb-6">
                <h1 className="text-5xl md:text-7xl lg:text-[6rem] font-black tracking-tighter uppercase mb-2 leading-none" 
                    style={{ 
                      background: 'linear-gradient(to bottom, #fff 20%, #00d4ff 100%)', 
                      WebkitBackgroundClip: 'text', 
                      WebkitTextFillColor: 'transparent',
                      filter: 'drop-shadow(0 0 25px rgba(0,212,255,0.5))'
                    }}>
                  {(() => {
                    const [first, ...rest] = section.heading.split(' ');
                    const restStr = rest.join(' ');
                    return (
                      <>
                        {first}
                        {restStr && (
                          <>
                            <br />
                            <span className="text-gold" style={{ WebkitTextFillColor: 'initial', filter: 'drop-shadow(0 0 25px rgba(212,175,55,0.4))' }}>
                              {restStr}
                            </span>
                          </>
                        )}
                      </>
                    );
                  })()}
                </h1>
                
                {currentSection === 0 ? (
                  <>
                    <p className="text-xl md:text-2xl lg:text-3xl font-heading text-gray-200 tracking-wide mt-4 drop-shadow-lg">
                      Modern Crime Drama<br />
                      <span className="text-cyan">Mystery & Intrigue</span><br />
                      <span className="text-gold">The New Noir</span>
                    </p>
                    <p className="mt-8 max-w-xl text-lg leading-relaxed text-gray-300">
                      {section.body}
                    </p>
                    <div className="mt-10">
                      <button className="px-10 py-4 bg-noir-deep/50 backdrop-blur-sm border-2 border-cyan text-cyan rounded-lg hover:bg-cyan/10 hover:shadow-[0_0_30px_rgba(0,212,255,0.6)] transition-all font-heading uppercase tracking-widest text-lg font-bold">
                        Pre-Order Now
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <p className="text-xl md:text-2xl font-heading text-cyan tracking-wide mt-4 drop-shadow-[0_0_15px_rgba(0,212,255,0.3)] uppercase">
                      {section.subtitle}
                    </p>
                    <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-300">
                      {section.body}
                    </p>
                  </>
                )}
              </div>
            </div>

            {currentSection !== 0 && (
              <div className="flex flex-col gap-4 max-w-xl">
                {section.items.map((item, idx) => (
                  <motion.article
                    key={item.title}
                    className="border border-cyan/20 bg-noir-deep/80 backdrop-blur-md p-4 rounded-lg transition-colors hover:border-cyan hover:shadow-[0_0_15px_rgba(0,212,255,0.2)]"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <div className="mb-2 flex items-center justify-between gap-3">
                      <h2 className="font-heading text-lg text-gold">{item.title}</h2>
                      <span className={`font-mono text-[10px] uppercase tracking-wider border px-2 py-1 rounded ${statusClass[item.status]}`}>
                        {item.status}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-gray-400">{item.desc}</p>
                  </motion.article>
                ))}
              </div>
            )}
          </motion.section>
        </AnimatePresence>
      </div>

      <PageIndicatorNav items={indicatorItems} currentIndex={currentSection} onSelect={goToSection} />
    </div>
  );
}
