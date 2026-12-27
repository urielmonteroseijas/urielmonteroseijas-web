import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowDown, ArrowRight, ArrowUp } from 'lucide-react';
import { getReaderPiece } from '../data/readerCatalog';
import { usePageMeta } from '../hooks/usePageMeta';
import GagVisualStage, { type GagId } from '../components/milvueltas/GagVisualStage';
import SectionRailNav, { type RailSection } from '../components/SectionRailNav';
import ContentReaderModal from '../components/reader/ContentReaderModal';
import AuthorNotes from '../components/AuthorNotes';

const MILVUELTAS_SECTIONS: RailSection[] = [
  {
    id: 'milvueltas-escenario',
    index: '01',
    label: 'Viñetas interactivas',
    subtitle: 'Mi vida, Sci-Fi y Críticas',
  },
  {
    id: 'milvueltas-termometro',
    index: '02',
    label: 'Termómetro de calle',
    subtitle: 'Encuesta rápida y puente a novelas',
  },
];

type CollectionId = 'mi-vida' | 'scifi' | 'criticas';

interface InteractiveEntry {
  pieceId: string;
  collection: CollectionId;
  gagId: GagId;
  shortTitle: string;
  hook: string;
  duration: string;
}

interface CollectionConfig {
  id: CollectionId;
  label: string;
  summary: string;
  bridgeHeading: string;
  bridgeText: string;
  bridgeCtaLabel: string;
  bridgeTo: string;
  pollQuestion: string;
  pollOptions: Array<{ id: string; label: string; revealNote: string }>;
}

function resolveCollectionParam(raw: string | null): CollectionId {
  if (!raw) return 'mi-vida';
  const clean = raw.toLowerCase();
  if (clean === 'scifi' || clean === 'mil-vueltas' || clean === 'quantum') return 'scifi';
  if (clean === 'criticas' || clean === 'autopsias' || clean === 'cine' || clean === 'ficcion') {
    return 'criticas';
  }
  return 'mi-vida';
}

const COLLECTIONS: CollectionConfig[] = [
  {
    id: 'mi-vida',
    label: 'Mi vida',
    summary:
      'Anécdotas reales y leyes caseras sacadas de aeropuertos, discusiones absurdas en redes, favores mal cobrados y años mirando cómo nos buscamos excusas.',
    bridgeHeading: 'De la acera a las novelas',
    bridgeText:
      'Todas estas manías acaban en boca de mis personajes: detectives que desconfían de quien camina muy deprisa, clientes con brújula moral elástica y gente que prefiere una infusión caliente al bourbon.',
    bridgeCtaLabel: 'Explorar las novelas',
    bridgeTo: '/novelas',
    pollQuestion: '¿Cuál de estas escenas te has cruzado más veces en la vida real?',
    pollOptions: [
      {
        id: 'bruselas',
        label: 'Efecto Bruselas: seguir la nuca de delante sin levantar la vista al cartel',
        revealNote:
          'Pasa en aeropuertos, en reuniones de empresa y en burbujas enteras: equivocarse acompañado da menos vergüenza.',
      },
      {
        id: 'patinete',
        label: 'Moral de Facebook: saltarse el semáforo y llamar sinvergüenza al que cruza en verde',
        revealNote:
          'Nuestros errores siempre tienen contexto atenuante; los del vecino merecen prisión permanente.',
      },
      {
        id: 'favores',
        label: 'Teoría de los 3 favores: de las reverencias del primero a la bronca del tercero',
        revealNote:
          'Regla de supervivencia: haz el primero con gusto, mide el segundo y escapa antes del tercero.',
      },
      {
        id: 'dedo',
        label: 'El dedo acusador: quien menos produce vigila los cinco minutos de descanso ajeno',
        revealNote:
          'En cuanto el grupo acepta esa vara torcida, todo el mundo deja de crear para dedicarse a cubrirse.',
      },
    ],
  },
  {
    id: 'scifi',
    label: 'Sci-Fi, mente e IA',
    summary:
      'Ensayos nacidos alrededor de la novela Quantum Core, los atajos del cerebro humano para ahorrar energía y el oficio real con inteligencia artificial lejos del humo.',
    bridgeHeading: 'Conectado con el universo Quantum Core',
    bridgeText:
      'La ciencia ficción que me interesa no va de lucecitas en el espacio: pregunta qué pasa cuando una máquina imita la cortesía humana a coste cero y el cerebro prefiere obedecer para no gastar glucosa.',
    bridgeCtaLabel: 'Ver los universos y pilotos abiertos',
    bridgeTo: '/universo',
    pollQuestion: '¿Dónde ves hoy la trampa más peligrosa entre mente y silicio?',
    pollOptions: [
      {
        id: 'empatia-falsa',
        label: 'Confundir buena sintaxis y modales estadísticos con conciencia real',
        revealNote:
          'Ese es el corazón de Quantum Core: proyectamos alma en cualquier pantalla que nos hable con educación.',
      },
      {
        id: 'ahorro-glucosa',
        label: 'El cerebro trilero: usar datos solo para blindar lo que ya habíamos decidido',
        revealNote:
          'Cambiar de idea consume energía; inventar una coartada brillante en dos décimas sale gratis.',
      },
      {
        id: 'coste-cero',
        label: 'Inundar Internet de texto y código que nadie ha revisado ni quiere firmar',
        revealNote:
          'Cuando producir cuesta cero, lo único valioso es quién da la cara cuando el puente se cae.',
      },
    ],
  },
  {
    id: 'criticas',
    label: 'Críticas a contrapelo',
    summary:
      'Mis particulares autopsias de películas y novelas cuando apagas la banda sonora solemne y miras qué te están contando de verdad.',
    bridgeHeading: 'Por qué nació Boke Noir',
    bridgeText:
      'Después de desmontar detectives con inmunidad mágica y salones donde nadie toma una huella dactilar, tocaba escribir crimen a pleno sol en la Costa del Sol donde cada chapuza deja factura.',
    bridgeCtaLabel: 'Ir al universo Boke Noir',
    bridgeTo: '/universo',
    pollQuestion: '¿Qué licencia de guion te saca antes de una película o novela?',
    pollOptions: [
      {
        id: 'terminator-milonga',
        label: 'Viajes temporales épicos que en frío son la mayor milonga de ligoteo del siglo',
        revealNote:
          '«Yo no tengo ningún hijo» / «Ahí quería yo llegar». Kyle Reese merece una cátedra de picardía.',
      },
      {
        id: 'placa-magica',
        label: 'El policía suspendido de empleo y sueldo que sigue teniendo helicóptero y arsenal',
        revealNote:
          'En un juzgado real no pasa del torno de entrada de la comisaría a las cuatro de la tarde.',
      },
      {
        id: 'salon-sin-forense',
        label: 'Doce herederos tomando té todo el fin de semana junto al candelabro con huellas',
        revealNote:
          'Con un hisopo de laboratorio y la antena del móvil se nos quedaba Agatha Christie en folleto.',
      },
    ],
  },
];

const ENTRIES: InteractiveEntry[] = [
  // 1. MI VIDA
  {
    pieceId: 'delirio-bruselas',
    collection: 'mi-vida',
    gagId: 'bruselas',
    shortTitle: 'El aeropuerto de Bruselas («¿Dónde va Vicente?»)',
    hook: 'Cincuenta pasajeros caminando en fila india detrás de un señor con gabardina hasta estamparse contra un cuarto de limpieza, con el cartel gigante de Salida brillando al lado.',
    duration: '2 min',
  },
  {
    pieceId: 'delirio-patinete',
    collection: 'mi-vida',
    gagId: 'patinete',
    shortTitle: 'El hombre del patinete y el semáforo en Facebook',
    hook: 'Aseguraba indignado que los de los patinetes no tienen vergüenza porque un día él se saltó un semáforo «sin darse cuenta» y casi atropella a uno. Se lo expliqué y se enfadó.',
    duration: '2 min',
  },
  {
    pieceId: 'delirio-tres-favores',
    collection: 'mi-vida',
    gagId: 'tres-favores',
    shortTitle: 'La teoría de los 3 favores',
    hook: 'En el primer favor te hacen reverencias; en el segundo te dan las gracias sin entusiasmo; el tercero te lo exigen con prisas como si tuvieras obligación contractual.',
    duration: '2 min',
  },
  {
    pieceId: 'el-dedo-acusador',
    collection: 'mi-vida',
    gagId: 'dedo-acusador',
    shortTitle: 'El dedo acusador',
    hook: 'Cómo quien saca una sola tarea adelante consigue que toda la oficina vigile los cinco minutos de pausa de quien ha entregado las otras noventa y nueve.',
    duration: '3 min',
  },
  {
    pieceId: 'util-para-quien',
    collection: 'mi-vida',
    gagId: 'util-para-quien',
    shortTitle: '¿Útil para quién?',
    hook: 'La prueba del cambio de siglas: antes de aplaudir que tu partido concentre un poder nuevo, pon en el mismo titular el nombre del partido que más detestas.',
    duration: '3 min',
  },
  {
    pieceId: 'las-heridas-y-el-alcohol',
    collection: 'mi-vida',
    gagId: 'heridas-alcohol',
    shortTitle: 'Las heridas bañadas en alcohol nunca sanan',
    hook: 'Por qué mis personajes piden infusión, por qué hace falta curar las cicatrices para no caer en un bucle triste y por qué mi padre llenó el armario de camisas hawaianas.',
    duration: '2 min',
  },
  {
    pieceId: 'el-metodo-showrunner',
    collection: 'mi-vida',
    gagId: 'metodo-showrunner',
    shortTitle: 'El método ShowRunner (solo acabé novelas en pandemia)',
    hook: 'En libertad me cuesta horrores atarme a un solo libro: por eso publico pilotos gratis en Internet y, si gustan y entra dinero, los termino… o no.',
    duration: '2 min',
  },

  // 2. SCI-FI, MENTE E IA (Órbita Quantum Core)
  {
    pieceId: 'delirio-quantum-core',
    collection: 'scifi',
    gagId: 'quantum-core',
    shortTitle: 'Quantum Core: ¿sufre la máquina o solo dice «por favor»?',
    hook: 'Nacido al escribir la novela Quantum Core: basta que un procesador encadene tres frases educadas sobre el dolor para que medio planeta quiera darle carné de identidad.',
    duration: '3 min',
  },
  {
    pieceId: 'delirio-cerebro-trilero',
    collection: 'scifi',
    gagId: 'cerebro-trilero',
    shortTitle: 'El cerebro como trilero',
    hook: 'Tu mente consume el veinte por ciento de la energía del cuerpo y no está diseñada para buscar la verdad: está diseñada para fabricar coartadas baratas que ahorren glucosa.',
    duration: '3 min',
  },
  {
    pieceId: 'delirio-sociedad-algoritmo',
    collection: 'scifi',
    gagId: 'sociedad-algoritmo',
    shortTitle: 'Sociedades en caja negra',
    hook: 'Qué ocurre con una sociedad cuando millones de personas delegan el criterio en el mismo resumen estadístico y discrepar empieza a tratarse como una avería.',
    duration: '2 min',
  },
  {
    pieceId: 'el-momento-lumiere',
    collection: 'scifi',
    gagId: 'momento-lumiere',
    shortTitle: 'El Momento Lumière (con el Piloto #01 en vídeo 50/50)',
    hook: 'Dejar de aplaudir el truco técnico de la semana para rodar la película: del escenario 3D en Blender al plano secuencia en 35mm de la discoteca La Isla.',
    duration: '3 min',
  },
  {
    pieceId: 'las-dos-piramides',
    collection: 'scifi',
    gagId: 'dos-piramides',
    shortTitle: 'Las Dos Pirámides',
    hook: 'Cuando producir texto o código correcto pasa a costar cero euros, el valor se desplaza entero hacia lo único que un modelo no tiene: cuello para responder por su firma.',
    duration: '6 min',
  },
  {
    pieceId: 'vibe-coding-con-cabeza',
    collection: 'scifi',
    gagId: 'vibe-coding',
    shortTitle: 'Vibe coding con cabeza',
    hook: 'Programar charlando con agentes es una maravilla hasta que aceptas cuatrocientos archivos a ciegas y la base de datos revienta un domingo de madrugada.',
    duration: '6 min',
  },
  {
    pieceId: 'manifiesto-anti-hype',
    collection: 'scifi',
    gagId: 'anti-hype',
    shortTitle: 'Manifiesto anti-hype',
    hook: 'Menos tablas promocionales repetidas como loros cada martes y más horas reales probando dónde se rompe la herramienta al construir una obra.',
    duration: '2 min',
  },

  // 3. CRÍTICAS A CONTRAPELO (Películas y novelas)
  {
    pieceId: 'delirio-terminator',
    collection: 'criticas',
    gagId: 'terminator',
    shortTitle: 'Terminator: el indigente que inventó una guerra para ligar',
    hook: 'Un tipo sin pantalones le cuenta a una rubia que viene de 2029 y que su hijo salvará el mundo. Cuando ella dice «yo no tengo ningún hijo», él remata: «Ahí quería yo llegar».',
    duration: '2 min',
  },
  {
    pieceId: 'delirio-detective',
    collection: 'criticas',
    gagId: 'detective-alcoholico',
    shortTitle: 'El detective alcohólico inmortal',
    hook: 'En Hollywood tiras la placa sobre la mesa del comisario oliendo a whisky y sales con superpoderes diplomáticos; en la calle sales sin sueldo y con un juzgado encima.',
    duration: '3 min',
  },
  {
    pieceId: 'delirio-christie',
    collection: 'criticas',
    gagId: 'christie-forense',
    shortTitle: 'Tres minutos de forense en el salón de Agatha Christie',
    hook: 'Doce sospechosos tomando té junto al cadáver para que el detective luzca bigote en el capítulo final, cuando un hisopo con ADN habría cerrado el libro en la página cuatro.',
    duration: '2 min',
  },
];

export default function Ensayos() {
  usePageMeta(
    'Mil vueltas · Mi vida, Sci-Fi y críticas a contrapelo | Uriel Montero Seijas',
    'Anécdotas vitales animadas, ensayos de ciencia ficción y mente vinculados a Quantum Core y críticas irreverentes de cine y novela sin formato blog.',
  );

  const [searchParams, setSearchParams] = useSearchParams();
  const activeCollection = resolveCollectionParam(searchParams.get('col'));

  const collectionMeta =
    COLLECTIONS.find((col) => col.id === activeCollection) ?? COLLECTIONS[0];

  const collectionEntries = useMemo(
    () => ENTRIES.filter((entry) => entry.collection === activeCollection),
    [activeCollection],
  );

  const [selectedByCol, setSelectedByCol] = useState<Record<CollectionId, string>>({
    'mi-vida': 'delirio-bruselas',
    scifi: 'delirio-quantum-core',
    criticas: 'delirio-terminator',
  });

  const activePieceSelection = selectedByCol[activeCollection];
  const activeEntry =
    collectionEntries.find((entry) => entry.pieceId === activePieceSelection) ??
    collectionEntries[0];

  const [readerPieceId, setReaderPieceId] = useState<string | null>(() => {
    const param = searchParams.get('ver') || searchParams.get('pieza');
    return param && getReaderPiece(param) ? param : null;
  });

  useEffect(() => {
    const param = searchParams.get('ver') || searchParams.get('pieza');
    if (param && getReaderPiece(param)) {
      setReaderPieceId(param);
    }
  }, [searchParams]);

  const readerPiece = getReaderPiece(readerPieceId);

  const handleSelectCollection = (colId: CollectionId) => {
    const next = new URLSearchParams(searchParams);
    next.set('col', colId);
    setSearchParams(next, { replace: true });
  };

  const handleSelectEntry = (pieceId: string) => {
    setSelectedByCol((prev) => ({ ...prev, [activeCollection]: pieceId }));
  };

  const openInReader = (pieceId: string) => {
    setReaderPieceId(pieceId);
    const next = new URLSearchParams(searchParams);
    next.set('ver', pieceId);
    setSearchParams(next, { replace: false });
  };

  const closeReader = () => {
    setReaderPieceId(null);
    if (searchParams.has('ver') || searchParams.has('pieza')) {
      const next = new URLSearchParams(searchParams);
      next.delete('ver');
      next.delete('pieza');
      setSearchParams(next, { replace: true });
    }
  };

  const scrollToBlock = (id: string) => {
    if (id === 'milvueltas-escenario') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-noir-deep text-text-main flex flex-col pt-20 sm:pt-[88px]">
      <SectionRailNav sections={MILVUELTAS_SECTIONS} />

      {/* ESCENARIO PRINCIPAL DIRECTO SOBRE EL PLIEGUE (Cero banner de blog) */}
      <section
        id="milvueltas-escenario"
        aria-labelledby="milvueltas-titulo"
        className="mx-auto w-full max-w-6xl px-5 sm:px-8 md:pr-20 pb-10"
      >
        {/* Cabecera limpia + selector conectado de los 3 mundos */}
        <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-white/10">
          <div className="max-w-2xl">
            <h1
              id="milvueltas-titulo"
              className="font-display text-3xl sm:text-5xl text-white tracking-tight leading-none"
            >
              Mil <span className="text-gold">vueltas</span>
            </h1>
            <p className="mt-2 text-base text-zinc-300 leading-snug max-w-[60ch]">
              {collectionMeta.summary}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Mundos de Mil vueltas"
            className="inline-flex flex-wrap rounded-xl border border-white/15 bg-[#10141d] p-1 gap-1 self-start lg:self-end shrink-0"
          >
            {COLLECTIONS.map((col) => {
              const active = col.id === activeCollection;
              const count = ENTRIES.filter((e) => e.collection === col.id).length;
              return (
                <button
                  key={col.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelectCollection(col.id)}
                  className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-150 flex items-center gap-2 ${
                    active
                      ? 'bg-gold text-black font-semibold'
                      : 'text-zinc-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <span>{col.label}</span>
                  <span
                    className={`text-sm tabular-nums ${
                      active ? 'text-black/70' : 'text-zinc-500'
                    }`}
                  >
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>
        </header>

        {/* Teatro interactivo: Índice tipográfico a la izquierda + Viñeta animada jugable a la derecha */}
        <div className="mt-5 grid gap-7 lg:grid-cols-[330px_minmax(0,1fr)] items-start">
          {/* Lista de piezas separada por líneas finas (sin jaulas de tarjetas anidadas) */}
          <nav
            aria-label={`Piezas de ${collectionMeta.label}`}
            className="divide-y divide-white/10 border-y border-white/10"
          >
            {collectionEntries.map((entry) => {
              const active = entry.pieceId === activeEntry.pieceId;
              return (
                <button
                  key={entry.pieceId}
                  type="button"
                  onClick={() => handleSelectEntry(entry.pieceId)}
                  className={`w-full py-2.5 px-3 text-left transition-colors duration-150 flex items-start justify-between gap-3 ${
                    active
                      ? 'bg-white/[0.06] text-gold'
                      : 'text-zinc-200 hover:bg-white/[0.03] hover:text-white'
                  }`}
                >
                  <span className="text-base font-medium leading-snug">{entry.shortTitle}</span>
                  <span className="text-sm text-zinc-400 tabular-nums shrink-0 pt-0.5">
                    {entry.duration}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Escenario animado en vivo de la pieza seleccionada */}
          {activeEntry && (
            <article
              key={activeEntry.pieceId}
              aria-live="polite"
              className="rounded-2xl border border-white/12 bg-[#10141c] p-5 sm:p-6 space-y-4"
            >
              <GagVisualStage gagId={activeEntry.gagId} />

              <div className="space-y-2.5 pt-3 border-t border-white/10">
                <h2 className="font-heading text-2xl sm:text-3xl text-white leading-tight">
                  {activeEntry.shortTitle}
                </h2>
                <p className="text-base text-zinc-300 leading-relaxed max-w-[62ch]">
                  {activeEntry.hook}
                </p>
                <div className="pt-1 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => openInReader(activeEntry.pieceId)}
                    className="inline-flex items-center gap-2 rounded-lg bg-gold px-5 py-2.5 text-sm font-semibold text-black hover:brightness-110 transition-[filter] duration-150"
                  >
                    <span>Abrir recorrido y texto completo</span>
                    <ArrowRight size={16} />
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollToBlock('milvueltas-termometro')}
                    className="inline-flex items-center gap-1.5 text-sm text-zinc-400 hover:text-cyan transition-colors duration-150"
                  >
                    <span>Termómetro de calle</span>
                    <ArrowDown size={15} />
                  </button>
                </div>
              </div>
            </article>
          )}
        </div>
      </section>

      {/* SECCIÓN 02: Termómetro interactivo de la colección + puente narrativo a las obras */}
      <section
        id="milvueltas-termometro"
        aria-label="Termómetro de calle y conexión con las novelas"
        className="mx-auto w-full max-w-6xl px-5 sm:px-8 md:pr-20 pb-14 sm:pb-16 flex-1 scroll-mt-20"
      >
        <div className="pt-10 border-t border-white/10 grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] items-start">
          <div>
            <h2 className="font-heading text-2xl sm:text-3xl text-white mb-4">
              Termómetro de calle
            </h2>
            <AuthorNotes
              key={collectionMeta.id}
              question={collectionMeta.pollQuestion}
              options={collectionMeta.pollOptions}
            />
          </div>

          <div className="lg:border-l lg:border-white/10 lg:pl-10 space-y-4">
            <h2 className="font-heading text-2xl sm:text-3xl text-gold">
              {collectionMeta.bridgeHeading}
            </h2>
            <p className="text-base text-zinc-300 leading-relaxed max-w-[56ch]">
              {collectionMeta.bridgeText}
            </p>
            <div className="pt-1 flex flex-wrap items-center gap-4">
              <Link
                to={collectionMeta.bridgeTo}
                className="inline-flex items-center gap-2 rounded-lg border border-cyan/45 bg-cyan/10 px-4 py-2.5 text-sm font-medium text-cyan hover:bg-cyan/20 transition-colors duration-150"
              >
                <span>{collectionMeta.bridgeCtaLabel}</span>
                <ArrowRight size={15} />
              </Link>
              <button
                type="button"
                onClick={() => scrollToBlock('milvueltas-escenario')}
                className="inline-flex items-center gap-1.5 text-sm text-zinc-400 hover:text-white transition-colors duration-150"
              >
                <ArrowUp size={15} />
                <span>Subir a las viñetas</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Pie limpio */}
      <footer className="border-t border-white/10 bg-[#07090d]">
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-4 text-sm text-zinc-400">
          <span>
            Mil vueltas · <span className="tabular-nums">{ENTRIES.length}</span> piezas interactivas sin calendario de blog
          </span>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/" className="hover:text-white transition-colors">
              Inicio
            </Link>
            <Link to="/novelas" className="hover:text-white transition-colors">
              Novelas
            </Link>
            <Link to="/universo" className="hover:text-white transition-colors">
              Universos
            </Link>
            <Link to="/autor" className="hover:text-white transition-colors">
              El autor
            </Link>
          </div>
        </div>
      </footer>

      <ContentReaderModal
        piece={readerPiece}
        onClose={closeReader}
        onSelectPiece={(nextId) => openInReader(nextId)}
      />
    </div>
  );
}
