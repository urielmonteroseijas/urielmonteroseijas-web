import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Archive,
  Compass,
  FileText,
  Globe2,
  Lightbulb,
  PenLine,
} from 'lucide-react';
import EditorialHeader from '../components/EditorialHeader';
import SliderNavigationArrows, { SliderArrowItem } from '../components/SliderNavigationArrows';
import SiteFooterBar from '../components/SiteFooterBar';
import SectionDropdownMenu from '../components/SectionDropdownMenu';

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

const galleryImages: Record<string, string> = {
  territorio: '/images/char-boss.jpg',
  sitios: '/images/char-femme.jpg',
  obra: '/images/char-protagonist.jpg',
  laboratorio: '/images/char-informant.jpg',
  senales: '/images/char-cop.jpg',
};

export default function Archivo() {
  const [currentEntry, setCurrentEntry] = useState(0);
  const entry = entries[currentEntry];

  const goToEntry = (index: number) => {
    if (index >= 0 && index < entries.length) {
      setCurrentEntry(index);
    }
  };
  const prevEntry = () => goToEntry(currentEntry - 1);
  const nextEntry = () => goToEntry(currentEntry + 1);

  const prevEntryItem = currentEntry > 0 ? entries[currentEntry - 1] : null;
  const nextEntryItem = currentEntry < entries.length - 1 ? entries[currentEntry + 1] : null;

  const prevItem: SliderArrowItem | undefined = prevEntryItem ? {
    id: prevEntryItem.id,
    title: prevEntryItem.type,
    subtitle: prevEntryItem.eyebrow,
    kicker: prevEntryItem.eyebrow,
    heading: prevEntryItem.title,
    excerpt: prevEntryItem.body,
    image: galleryImages[prevEntryItem.id],
    icon: prevEntryItem.icon,
  } : undefined;

  const nextItem: SliderArrowItem | undefined = nextEntryItem ? {
    id: nextEntryItem.id,
    title: nextEntryItem.type,
    subtitle: nextEntryItem.eyebrow,
    kicker: nextEntryItem.eyebrow,
    heading: nextEntryItem.title,
    excerpt: nextEntryItem.body,
    image: galleryImages[nextEntryItem.id],
    icon: nextEntryItem.icon,
  } : undefined;

  return (
    <div className="min-h-screen bg-noir-deep film-grain relative overflow-hidden">
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan/5 via-transparent to-transparent z-0" />

      {/* Menú desplegable flotante con iconos y efecto hover */}
      <div className="fixed top-24 left-6 sm:left-8 md:left-12 z-50">
        <SectionDropdownMenu
          items={entries.map((e) => ({
            id: e.id,
            icon: e.icon,
            title: e.type,
            subtitle: e.eyebrow,
          }))}
          currentIndex={currentEntry}
          onSelect={goToEntry}
        />
      </div>

      {/* Flechas de navegación con miniaturas */}
      <SliderNavigationArrows
        prevItem={prevItem}
        nextItem={nextItem}
        onPrev={prevEntry}
        onNext={nextEntry}
        hasPrev={currentEntry > 0}
        hasNext={currentEntry < entries.length - 1}
        fallbackImage="/images/char-informant.jpg"
      />

      <main className="relative z-10 flex-1 min-h-screen flex items-center justify-center lg:justify-end px-4 pt-28 pb-32 md:px-20 md:pt-32 md:pb-36 lg:pr-32 xl:pr-48">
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
      </main>

      {/* Pie de página con drop-up y redes sociales */}
      <SiteFooterBar />
    </div>
  );
}
