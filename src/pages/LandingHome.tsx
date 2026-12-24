import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  ExternalLink,
  LockOpen,
  Sparkles,
} from 'lucide-react';
import { allNovelas } from '../data/novelas';
import { useReaderPieceParam } from '../hooks/useReaderPieceParam';
import { usePageMeta } from '../hooks/usePageMeta';
import { isCompliceUnlocked, joinClubComplicesRemote } from '../lib/communityStore';
import AtmosphereBackdrop from '../components/AtmosphereBackdrop';
import SectionRailNav, { type RailSection } from '../components/SectionRailNav';
import ContentReaderModal from '../components/reader/ContentReaderModal';
import ManifestoModal from '../components/ManifestoModal';
import ContactModal from '../components/ContactModal';
import PortalFooter from '../components/PortalFooter';

const HOME_SECTIONS: RailSection[] = [
  {
    id: 'inicio-hero',
    index: '01',
    label: 'Portada',
    subtitle: 'Boke Noir y ficción sin filtros',
    thumb: '/images/boke-noir-hero.webp',
  },
  {
    id: 'inicio-prueba',
    index: '02',
    label: 'En 2 min',
    subtitle: '4 cajas directas al Reader',
    thumb: '/images/sota-corazones.webp',
  },
  {
    id: 'inicio-novelas',
    index: '03',
    label: 'Catálogo',
    subtitle: '4 publicadas + Fenicia 2026',
    thumb: '/images/reglas-noche-optimized.webp',
  },
  {
    id: 'inicio-autor',
    index: '04',
    label: 'El Autor',
    subtitle: 'Real, Manifiesto y Apócrifa',
    thumb: '/images/autor.webp',
    thumbClass: 'bg-white object-top',
  },
  {
    id: 'inicio-club',
    index: '05',
    label: 'Club',
    subtitle: 'Expediente I desclasificado',
    thumb: '/images/pequena-fenicia.webp',
  },
];

const HOME_SECTION_BG: Record<string, string> = {
  'inicio-hero': '/images/boke-noir-hero.webp',
  'inicio-prueba': '/images/sota-corazones.webp',
  'inicio-novelas': '/images/reglas-noche-optimized.webp',
  'inicio-autor': '/images/autor-fama/nobel-camisa-flores.jpg',
  'inicio-club': '/images/pequena-fenicia.webp',
};

type PublishedFilterId = 'todas' | 'noir-sol' | 'belico-terror' | 'psicologico';

type MoodOption = {
  id: PublishedFilterId;
  label: string;
};

const MOOD_FILTERS: MoodOption[] = [
  { id: 'todas', label: 'Todas (4)' },
  { id: 'noir-sol', label: 'Boke Noir' },
  { id: 'belico-terror', label: 'Terror Psicotrópico' },
  { id: 'psicologico', label: 'Thriller Delirante' },
];

const PUBLISHED_NOVELS = allNovelas.filter((novela) => novela.estado === 'publicada');
const UPCOMING_NOVEL = allNovelas.find((novela) => novela.estado === 'desarrollo');

const QUICK_TESTS = [
  {
    pieceId: 'el-momento-lumiere',
    badge: 'Tesis · 90 s',
    eyebrow: 'CAJA 01 · MOMENTO LUMIÈRE',
    title: 'El Momento Lumière',
    desc: 'Por qué dejamos de abrir la boca con cada modelo de IA para centrarnos en crear la película.',
    thumb: '/images/boke-noir-hero.webp',
    thumbClass: 'object-cover',
    cta: 'Ver tesis visual',
  },
  {
    pieceId: 'la-pequena-fenicia',
    badge: 'ShowReader · 8 min',
    eyebrow: 'CAJA 02 · OBRA + PROCESO',
    title: 'La Pequeña Fenicia',
    desc: 'Prólogo de 1962, notas de guion y el Expediente I animado en máquina de escribir Olivetti.',
    thumb: '/images/pequena-fenicia.webp',
    thumbClass: 'object-cover',
    cta: 'Abrir ShowReader',
  },
  {
    pieceId: 'el-dedo-acusador',
    badge: 'Visual · 90 s',
    eyebrow: 'CAJA 03 · ZOOLÓGICO',
    title: 'El dedo acusador',
    desc: 'Por qué quien incumple acaba imponiendo la vara moral de todo el grupo.',
    thumb: '/images/autor-fama/oscar-spielberg.jpg',
    thumbClass: 'object-cover object-[50%_20%]',
    cta: 'Ver en 90 segundos',
  },
  {
    pieceId: 'las-dos-piramides',
    badge: 'Animado · 2 min',
    eyebrow: 'CAJA 04 · MIL VUELTAS',
    title: 'Las Dos Pirámides',
    desc: 'Qué sigue teniendo valor cuando producir texto o código cuesta cero.',
    thumb: '/images/sota-corazones.webp',
    thumbClass: 'object-cover',
    cta: 'Ver expediente',
  },
];

export default function LandingHome() {
  usePageMeta(
    'Uriel Montero Seijas · Creador de Contenido, Universos y Novela Negra',
    'Creador de contenido —y novelista cuando la paciencia colabora—. El Momento Lumière: menos demos de IA y más historias, formatos y proceso real.',
  );
  const { activePiece, openPiece, switchPiece, closePiece } = useReaderPieceParam();
  const [activeSectionId, setActiveSectionId] = useState<string>('inicio-hero');
  const [mood, setMood] = useState<PublishedFilterId>('todas');
  const [manifestoOpen, setManifestoOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [clubMessage, setClubMessage] = useState<string | null>(null);
  const [clubError, setClubError] = useState(false);
  const [submittingClub, setSubmittingClub] = useState(false);
  const [unlocked, setUnlocked] = useState(() => isCompliceUnlocked());

  useEffect(() => {
    document.documentElement.classList.add('home-hide-scrollbar');
    return () => {
      document.documentElement.classList.remove('home-hide-scrollbar');
    };
  }, []);

  const filteredNovels =
    mood === 'todas'
      ? PUBLISHED_NOVELS
      : PUBLISHED_NOVELS.filter((novela) => novela.moodFilter === mood);

  const handleJoinClub = async (event: React.FormEvent) => {
    event.preventDefault();
    setSubmittingClub(true);
    const res = await joinClubComplicesRemote(email, consent, 'landing-home');
    setSubmittingClub(false);
    setClubMessage(res.message);
    setClubError(!res.ok);
    if (res.ok) {
      setUnlocked(true);
    }
  };

  return (
    <div className="relative min-h-screen bg-noir-deep text-text-main flex flex-col">
      <AtmosphereBackdrop
        imageSrc={HOME_SECTION_BG[activeSectionId] || '/images/boke-noir-hero.webp'}
        imageKey={activeSectionId}
        opacity={0.22}
      />
      <SectionRailNav sections={HOME_SECTIONS} onActiveChange={setActiveSectionId} />

      {/* 1. HERO EDITORIAL — Resumen escenográfico 75/25 a pantalla completa: cabecera arriba, 4 cajas abajo y caja derecha cuadrada */}
      <section
        id="inicio-hero"
        className="relative z-10 overflow-hidden border-b border-white/10 pt-24 pb-12 lg:pt-[104px] lg:pb-9 lg:h-dvh lg:flex lg:flex-col"
      >
        <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8 flex-1 grid gap-6 lg:gap-8 xl:gap-10 lg:grid-cols-[1fr_270px] items-stretch">
          {/* Área principal (75%): cabecera y doble párrafo arriba + 4 cajas pequeñas ancladas abajo */}
          <div className="flex flex-col justify-between gap-8 h-full">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-[#0a0a0c]/80 backdrop-blur-md px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-gold shadow-[0_0_16px_rgba(212,175,55,0.16)]">
                Uriel Montero Seijas · El Momento Lumière
              </p>

              <h1 className="mt-3.5 font-display text-4xl sm:text-5xl lg:text-[54px] uppercase tracking-tight text-white leading-[1.03] drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)]">
                Creador de contenido{' '}
                <span className="text-gold">— y novelista cuando la paciencia colabora.</span>
              </h1>

              <div className="mt-4 h-[2px] w-48 max-w-[60vw] bg-gradient-to-r from-cyan via-cyan/60 to-transparent shadow-[0_0_16px_rgba(0,240,255,0.6)]" />

              <div className="mt-5 max-w-2xl space-y-3.5 text-base sm:text-[17px] text-zinc-300 leading-relaxed">
                <p>
                  En 1895 el público aplaudía <em className="text-zinc-100 not-italic font-medium">Obreros saliendo de la fábrica</em> porque le fascinaba el aparato, no la película. Hoy pasa lo mismo con la IA: mientras casi todos hacen vídeos sobre el modelo de la semana, aquí{' '}
                  <strong className="text-white font-medium">hacemos contenido y enseñamos cómo se construye</strong>.
                </p>
                <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                  Novelas, universos narrativos (<strong className="text-zinc-200 font-medium">Boke Noir</strong>, <strong className="text-zinc-200 font-medium">La Sangre del Lobo</strong>, <strong className="text-zinc-200 font-medium">Justicieros</strong>), formatos interactivos y sátiras visuales: dejamos de abrir la boca con la herramienta para centrarnos en la calidad de la historia.
                </p>
              </div>
            </div>

            {/* 4 cajas pequeñas de resumen ancladas en la franja inferior */}
            <div className="mt-auto grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
              <Link
                to="/novelas"
                className="group rounded-xl border border-cyan/35 bg-[#0a0a0c]/85 backdrop-blur-md p-3.5 text-left hover:border-cyan hover:shadow-[0_0_20px_rgba(0,229,255,0.28)] transition-all hover:-translate-y-0.5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-gold font-bold">
                      01. NOVELAS
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan/45 group-hover:bg-cyan group-hover:shadow-[0_0_6px_#00e5ff]" />
                  </div>
                  <h2 className="font-heading text-[13px] uppercase tracking-wide text-white group-hover:text-cyan font-bold truncate">
                    Catálogo Noir
                  </h2>
                  <p className="mt-1 text-xs text-zinc-400 leading-snug line-clamp-2">
                    Cuatro novelas con extractos gratis.
                  </p>
                </div>
                <span className="mt-3 pt-2 border-t border-white/10 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-cyan/80 group-hover:text-cyan">
                  <span>Ver catálogo</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </span>
              </Link>

              <Link
                to="/universo"
                className="group rounded-xl border border-cyan/35 bg-[#0a0a0c]/85 backdrop-blur-md p-3.5 text-left hover:border-cyan hover:shadow-[0_0_20px_rgba(0,229,255,0.28)] transition-all hover:-translate-y-0.5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-gold font-bold">
                      02. INÉDITO 2026
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan/45 group-hover:bg-cyan group-hover:shadow-[0_0_6px_#00e5ff]" />
                  </div>
                  <h2 className="font-heading text-[13px] uppercase tracking-wide text-white group-hover:text-cyan font-bold truncate">
                    La Pequeña Fenicia
                  </h2>
                  <p className="mt-1 text-xs text-zinc-400 leading-snug line-clamp-2">
                    Primeros capítulos gratis y claves de la trama.
                  </p>
                </div>
                <span className="mt-3 pt-2 border-t border-white/10 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-cyan/80 group-hover:text-cyan">
                  <span>Explorar universo</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </span>
              </Link>

              <Link
                to="/delirios"
                className="group rounded-xl border border-cyan/35 bg-[#0a0a0c]/85 backdrop-blur-md p-3.5 text-left hover:border-cyan hover:shadow-[0_0_20px_rgba(0,229,255,0.28)] transition-all hover:-translate-y-0.5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-gold font-bold">
                      03. MIL VUELTAS
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan/45 group-hover:bg-cyan group-hover:shadow-[0_0_6px_#00e5ff]" />
                  </div>
                  <h2 className="font-heading text-[13px] uppercase tracking-wide text-white group-hover:text-cyan font-bold truncate">
                    Mente Inquieta
                  </h2>
                  <p className="mt-1 text-xs text-zinc-400 leading-snug line-clamp-2">
                    Zoológico humano, cine y ensayos anti-hype.
                  </p>
                </div>
                <span className="mt-3 pt-2 border-t border-white/10 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-cyan/80 group-hover:text-cyan">
                  <span>Entrar a la sala</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </span>
              </Link>

              <Link
                to="/autor"
                className="group rounded-xl border border-cyan/35 bg-[#0a0a0c]/85 backdrop-blur-md p-3.5 text-left hover:border-cyan hover:shadow-[0_0_20px_rgba(0,229,255,0.28)] transition-all hover:-translate-y-0.5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-gold font-bold">
                      04. EL AUTOR
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan/45 group-hover:bg-cyan group-hover:shadow-[0_0_6px_#00e5ff]" />
                  </div>
                  <h2 className="font-heading text-[13px] uppercase tracking-wide text-white group-hover:text-cyan font-bold truncate">
                    Real y Apócrifa
                  </h2>
                  <p className="mt-1 text-xs text-zinc-400 leading-snug line-clamp-2">
                    Biografía real, manifiesto y mural de 6 láminas.
                  </p>
                </div>
                <span className="mt-3 pt-2 border-t border-white/10 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-cyan/80 group-hover:text-cyan">
                  <span>Conocer al autor</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </span>
              </Link>
            </div>
          </div>

          {/* Panel derecho (25%): caja compacta estilo original Home.tsx hacia El Momento Lumière */}
          <aside className="self-start w-full lg:mt-[42px] flex lg:justify-end">
            <button
              type="button"
              onClick={() => openPiece('el-momento-lumiere')}
              className="group w-full max-w-[236px] text-left rounded-xl border border-cyan/35 bg-[#0a0a0c]/85 backdrop-blur-xl p-3 shadow-[0_0_30px_rgba(0,229,255,0.1)] hover:border-cyan hover:shadow-[0_0_20px_rgba(0,229,255,0.35)] transition-all transform hover:-translate-y-0.5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-gold font-bold">
                    PILOTO #01 · VÍDEO 50/50
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan shadow-[0_0_6px_#00e5ff]" />
                </div>

                <div className="relative w-full aspect-square overflow-hidden rounded-lg border border-cyan/25 bg-black">
                  <img
                    src="/images/piloto-lumiere/photo-01-coche.webp"
                    alt="El Momento Lumière — Piloto #01 Discoteca La Isla"
                    className="w-full h-full object-cover opacity-85 brightness-95 contrast-110 transition-all duration-500 group-hover:opacity-100 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c]/90 via-[#0a0a0c]/20 to-transparent" />
                </div>

                <h2 className="font-heading text-sm uppercase tracking-wide text-white group-hover:text-cyan font-bold mt-2.5 transition-colors">
                  El Momento Lumière
                </h2>
                <p className="font-mono text-[10px] uppercase tracking-wider text-cyan/80 mt-0.5">
                  Blender 3D → 35mm · La Isla
                </p>
                <p className="font-body text-[11px] text-[#8b949e] group-hover:text-[#e6edf3]/90 mt-1.5 line-clamp-2 leading-snug transition-colors">
                  Dejar de mirar la cámara para volver a importar la película.
                </p>
              </div>

              <div className="mt-2.5 pt-2 border-t border-white/5 flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-cyan/75 group-hover:text-cyan">
                <span>Ver manifiesto</span>
                <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
              </div>
            </button>
          </aside>
        </div>
      </section>

      {/* 2. FRANJA «PRUEBA ALGO EN 2 MINUTOS» — Cabecera elevada + 4 Cajas Grandes con Miniatura */}
      <section
        id="inicio-prueba"
        className="relative z-10 mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 lg:pt-[104px] lg:pb-10 lg:h-dvh lg:flex lg:flex-col lg:justify-between border-b border-white/10"
      >
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-cyan/40 bg-[#0a0a0c]/80 backdrop-blur-md px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-cyan shadow-[0_0_16px_rgba(0,229,255,0.14)]">
              Obra + Proceso · Acceso directo sin registro
            </p>
            <h2 className="mt-3.5 font-display text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight text-white leading-[1.04] drop-shadow-[0_4px_20px_rgba(0,0,0,0.8)]">
              Del proceso a la pantalla <span className="text-gold">en dos minutos.</span>
            </h2>
            <div className="mt-3.5 h-[2px] w-44 max-w-[55vw] bg-gradient-to-r from-cyan via-cyan/60 to-transparent shadow-[0_0_14px_rgba(0,240,255,0.55)]" />
            <p className="mt-4 max-w-2xl text-sm sm:text-base text-zinc-300 leading-relaxed">
              Cuatro muestras reales de contenido y oficio: la tesis del Momento Lumière, el ShowReader con Motion Graphics de La Pequeña Fenicia, una sátira visual y un ensayo anti-hype.
            </p>
          </div>

          <Link
            to="/delirios"
            className="group inline-flex items-center gap-2.5 rounded-xl border border-cyan/40 bg-[#0a0a0c]/85 backdrop-blur-md px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-cyan hover:border-cyan hover:bg-cyan/10 hover:shadow-[0_0_20px_rgba(0,229,255,0.28)] transition-all self-start lg:mt-[42px] shrink-0"
          >
            <Compass size={15} className="text-gold" />
            <span>Sala completa · Mil Vueltas</span>
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-8 lg:mt-auto grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {QUICK_TESTS.map((item, idx) => (
            <motion.button
              key={item.pieceId}
              type="button"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.06, ease: 'easeOut' }}
              onClick={() => openPiece(item.pieceId)}
              className="group flex flex-col justify-between rounded-xl border border-cyan/35 bg-[#0a0a0c]/85 backdrop-blur-md p-4 text-left transition-all hover:-translate-y-1 hover:border-cyan hover:shadow-[0_0_26px_rgba(0,229,255,0.28)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-gold font-bold truncate">
                    {item.eyebrow}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan/50 group-hover:bg-cyan group-hover:shadow-[0_0_6px_#00e5ff] shrink-0" />
                </div>

                <div className="relative h-36 w-full overflow-hidden rounded-lg border border-white/10 bg-black">
                  <img
                    src={item.thumb}
                    alt={item.title}
                    loading="lazy"
                    className={`h-full w-full ${item.thumbClass} transition-transform duration-500 group-hover:scale-105 opacity-85 group-hover:opacity-100`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <span className="absolute bottom-2 left-2 rounded bg-black/80 border border-gold/40 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-gold">
                    {item.badge}
                  </span>
                </div>

                <h3 className="mt-3.5 font-heading text-lg sm:text-xl text-white group-hover:text-cyan transition-colors leading-snug">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400 line-clamp-3">
                  {item.desc}
                </p>
              </div>

              <span className="mt-4 pt-2.5 border-t border-white/10 inline-flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-gold group-hover:text-cyan transition-colors">
                <span>{item.cta}</span>
                <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </motion.button>
          ))}
        </div>
      </section>

      {/* 3. ESCAPARATE DE NOVELAS PUBLICADAS + PRÓXIMO LANZAMIENTO APARTE */}
      <section
        id="inicio-novelas"
        className="relative z-10 mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 lg:pt-[104px] lg:pb-9 lg:h-dvh lg:flex lg:flex-col lg:justify-between border-b border-white/10"
      >
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-cyan/40 bg-[#0a0a0c]/80 backdrop-blur-md px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-cyan shadow-[0_0_16px_rgba(0,229,255,0.14)]">
              Catálogo literario · Cuatro títulos
            </p>
            <h2 className="mt-3.5 font-display text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight text-white leading-[1.04] drop-shadow-[0_4px_20px_rgba(0,0,0,0.8)]">
              Novelas <span className="text-gold">publicadas.</span>
            </h2>
            <div className="mt-3.5 h-[2px] w-44 max-w-[55vw] bg-gradient-to-r from-cyan via-cyan/60 to-transparent shadow-[0_0_14px_rgba(0,240,255,0.55)]" />
          </div>

          <div
            className="flex flex-wrap gap-2 lg:mt-[42px]"
            role="tablist"
            aria-label="Filtrar novelas por género"
          >
            {MOOD_FILTERS.map((opt) => {
              const active = mood === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setMood(opt.id)}
                  className={`rounded-full border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-all ${
                    active
                      ? 'border-cyan bg-cyan/15 text-cyan shadow-[0_0_16px_rgba(0,229,255,0.24)] font-bold'
                      : 'border-white/15 bg-[#0a0a0c]/80 text-zinc-300 hover:border-cyan/50 hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Bloque de 4 novelas centrado verticalmente entre cabecera y franja inferior (0 px de salto al filtrar) */}
        <div className="mt-8 lg:my-auto grid gap-4 sm:grid-cols-2 lg:grid-cols-4 items-start lg:min-h-[300px]">
          {filteredNovels.map((novela) => {
            const amazonUrl = novela.enlaces_compra?.Amazon;
            return (
              <article
                key={novela.slug}
                className="group flex flex-col rounded-xl border border-cyan/35 bg-[#0a0a0c]/85 backdrop-blur-md overflow-hidden p-4 justify-between gap-3 h-full lg:min-h-[296px] hover:border-cyan hover:shadow-[0_0_24px_rgba(0,229,255,0.22)] transition-all"
              >
                <div>
                  <div className="flex gap-3.5 items-start">
                    <Link to={`/novelas/${novela.slug}`} className="shrink-0 w-20">
                      <div className="aspect-[2/3] overflow-hidden rounded-lg border border-white/15 bg-black">
                        <img
                          src={novela.portada_url}
                          alt={novela.titulo}
                          loading="lazy"
                          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    </Link>
                    <div className="min-w-0 flex-1">
                      <span className="inline-block rounded px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider border border-cyan/35 bg-cyan/10 text-cyan">
                        {novela.moodFilter === 'noir-sol'
                          ? 'Boke Noir'
                          : novela.moodFilter === 'belico-terror'
                            ? 'Terror Psicotrópico'
                            : 'Thriller Delirante'}
                      </span>
                      <h3 className="mt-2 font-heading text-base sm:text-[17px] text-gold leading-snug line-clamp-2">
                        <Link to={`/novelas/${novela.slug}`} className="hover:text-white transition-colors">
                          {novela.titulo}
                        </Link>
                      </h3>
                      <p className="mt-1 font-mono text-[10px] text-zinc-400">
                        {novela.año} · {novela.readTimeLabel}
                      </p>
                    </div>
                  </div>

                  <p className="mt-3.5 text-xs text-zinc-300 leading-relaxed line-clamp-4 min-h-[4.8rem]">
                    {novela.sinopsis_corta}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/10 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => openPiece(novela.slug)}
                    className="inline-flex items-center gap-1 rounded-lg bg-gold px-2.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-black hover:brightness-110 transition-all"
                  >
                    <BookOpen size={12} />
                    Leer
                  </button>
                  <Link
                    to={`/novelas/${novela.slug}`}
                    className="inline-flex items-center rounded-lg border border-white/15 px-2.5 py-1.5 text-[11px] font-medium text-zinc-200 hover:border-cyan hover:text-cyan transition-colors"
                  >
                    Ficha
                  </Link>
                  {amazonUrl && (
                    <a
                      href={amazonUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-auto inline-flex items-center gap-0.5 text-[11px] font-mono text-cyan hover:underline underline-offset-4"
                    >
                      Amazon <ExternalLink size={10} />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Franja separada: Próximo lanzamiento (2026) anclada abajo */}
        {UPCOMING_NOVEL && (
          <div className="mt-6 lg:mt-0 rounded-xl border border-gold/40 bg-gradient-to-r from-[#16130b]/90 via-[#0d1016]/90 to-[#0a0c12]/90 backdrop-blur-md p-3.5 sm:p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-[0_0_24px_rgba(212,175,55,0.12)]">
            <div className="flex items-center gap-3.5 min-w-0">
              <img
                src={UPCOMING_NOVEL.portada_url}
                alt={UPCOMING_NOVEL.titulo}
                loading="lazy"
                className="h-16 w-12 rounded-lg object-cover border border-gold/40 shrink-0"
              />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.2em] text-gold font-bold">
                    <Sparkles size={11} />
                    Próximo lanzamiento · {UPCOMING_NOVEL.año}
                  </span>
                  <span className="rounded-full border border-cyan/40 bg-cyan/10 px-2 py-0.5 font-mono text-[9px] uppercase text-cyan">
                    Borrador al 85%
                  </span>
                </div>
                <p className="mt-0.5 font-heading text-lg sm:text-xl text-white truncate">
                  {UPCOMING_NOVEL.titulo}
                </p>
                <p className="text-xs text-zinc-400 line-clamp-1">
                  {UPCOMING_NOVEL.sinopsis_corta}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => openPiece(UPCOMING_NOVEL.slug)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-gold px-4 py-2 text-xs font-bold uppercase tracking-wider text-black hover:brightness-110 transition-all"
              >
                <BookOpen size={13} />
                Leer avance gratis
              </button>
              <Link
                to="/universo"
                className="inline-flex items-center gap-1.5 rounded-lg border border-cyan/45 bg-cyan/10 px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-cyan hover:bg-cyan/20 transition-colors"
              >
                Ir a Universo
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        )}
      </section>

      {/* 4. EL AUTOR — Plantilla 75/25 unificada con Pantalla 01: cabecera arriba, 4 cajas abajo y tarjeta compacta cuadrada */}
      <section
        id="inicio-autor"
        className="relative z-10 overflow-hidden border-b border-white/10 pt-24 pb-12 lg:pt-[104px] lg:pb-9 lg:h-dvh lg:flex lg:flex-col"
      >
        <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8 flex-1 grid gap-6 lg:gap-8 xl:gap-10 lg:grid-cols-[1fr_270px] items-stretch">
          {/* Área principal (75%): cabecera y doble párrafo arriba + 4 cajas pequeñas ancladas abajo */}
          <div className="flex flex-col justify-between gap-8 h-full">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-cyan/40 bg-[#0a0a0c]/80 backdrop-blur-md px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-cyan shadow-[0_0_16px_rgba(0,229,255,0.14)]">
                Detrás de la firma · Dos caras
              </p>

              <h2 className="mt-3.5 font-display text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight text-white leading-[1.04] drop-shadow-[0_4px_20px_rgba(0,0,0,0.8)]">
                El autor real y su <span className="text-gold">Biografía Apócrifa.</span>
              </h2>

              <div className="mt-3.5 h-[2px] w-44 max-w-[55vw] bg-gradient-to-r from-cyan via-cyan/60 to-transparent shadow-[0_0_14px_rgba(0,240,255,0.55)]" />

              <div className="mt-5 max-w-2xl space-y-3.5 text-base sm:text-[17px] text-zinc-300 leading-relaxed">
                <p>
                  Escribo novela negra bajo el sol de Málaga y programo mis propias herramientas para que leer en pantalla no sea un trámite aburrido.
                </p>
                <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                  Como casi todas las solapas inventan diecisiete oficios exóticos, aquí tienes la{' '}
                  <strong className="text-zinc-200 font-medium">versión real</strong> sin postureo… y la{' '}
                  <strong className="text-zinc-200 font-medium">versión apócrifa</strong> llevada al absurdo con pruebas gráficas.
                </p>
              </div>
            </div>

            {/* 4 cajas escenográficas inferiores ancladas abajo */}
            <div className="mt-auto grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
              <Link
                to="/autor"
                className="group rounded-xl border border-cyan/35 bg-[#0a0a0c]/85 backdrop-blur-md p-3.5 text-left hover:border-cyan hover:shadow-[0_0_20px_rgba(0,229,255,0.28)] transition-all hover:-translate-y-0.5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-gold font-bold">
                      01. REAL
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan/45 group-hover:bg-cyan group-hover:shadow-[0_0_6px_#00e5ff]" />
                  </div>
                  <h3 className="font-heading text-[13px] uppercase tracking-wide text-white group-hover:text-cyan font-bold truncate">
                    Versión Real
                  </h3>
                  <p className="mt-1 text-xs text-zinc-400 leading-snug line-clamp-2">
                    Málaga, cuatro novelas y desarrollo propio.
                  </p>
                </div>
                <span className="mt-3 pt-2 border-t border-white/10 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-cyan/80 group-hover:text-cyan">
                  <span>Abrir ficha</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </span>
              </Link>

              <button
                type="button"
                onClick={() => setManifestoOpen(true)}
                className="group rounded-xl border border-cyan/35 bg-[#0a0a0c]/85 backdrop-blur-md p-3.5 text-left hover:border-cyan hover:shadow-[0_0_20px_rgba(0,229,255,0.28)] transition-all hover:-translate-y-0.5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-gold font-bold">
                      02. MANIFIESTO
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan/45 group-hover:bg-cyan group-hover:shadow-[0_0_6px_#00e5ff]" />
                  </div>
                  <h3 className="font-heading text-[13px] uppercase tracking-wide text-white group-hover:text-cyan font-bold truncate">
                    Imprudente
                  </h3>
                  <p className="mt-1 text-xs text-zinc-400 leading-snug line-clamp-2">
                    Novela negra sin héroes ni villanos de cartón.
                  </p>
                </div>
                <span className="mt-3 pt-2 border-t border-white/10 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-cyan/80 group-hover:text-cyan">
                  <span>Leer manifiesto</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => openPiece('biografia-apocrifa')}
                className="group rounded-xl border border-cyan/35 bg-[#0a0a0c]/85 backdrop-blur-md p-3.5 text-left hover:border-cyan hover:shadow-[0_0_20px_rgba(0,229,255,0.28)] transition-all hover:-translate-y-0.5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-gold font-bold">
                      03. APÓCRIFA
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan/45 group-hover:bg-cyan group-hover:shadow-[0_0_6px_#00e5ff]" />
                  </div>
                  <h3 className="font-heading text-[13px] uppercase tracking-wide text-white group-hover:text-cyan font-bold truncate">
                    6 Láminas
                  </h3>
                  <p className="mt-1 text-xs text-zinc-400 leading-snug line-clamp-2">
                    Spielberg, Playboy y el Nobel en camisa.
                  </p>
                </div>
                <span className="mt-3 pt-2 border-t border-white/10 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-cyan/80 group-hover:text-cyan">
                  <span>Abrir recorrido</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => setContactOpen(true)}
                className="group rounded-xl border border-cyan/35 bg-[#0a0a0c]/85 backdrop-blur-md p-3.5 text-left hover:border-cyan hover:shadow-[0_0_20px_rgba(0,229,255,0.28)] transition-all hover:-translate-y-0.5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-gold font-bold">
                      04. DESPACHO
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan/45 group-hover:bg-cyan group-hover:shadow-[0_0_6px_#00e5ff]" />
                  </div>
                  <h3 className="font-heading text-[13px] uppercase tracking-wide text-white group-hover:text-cyan font-bold truncate">
                    Contacto
                  </h3>
                  <p className="mt-1 text-xs text-zinc-400 leading-snug line-clamp-2">
                    Prensa, derechos o mensaje directo al autor.
                  </p>
                </div>
                <span className="mt-3 pt-2 border-t border-white/10 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-cyan/80 group-hover:text-cyan">
                  <span>Escribir ahora</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </span>
              </button>
            </div>
          </div>

          {/* Panel derecho (25%): caja compacta estilo original Home.tsx con imagen cuadrada, alineada a la derecha y con el título */}
          <aside className="self-start w-full lg:mt-[42px] flex lg:justify-end">
            <Link
              to="/autor"
              className="group w-full max-w-[236px] text-left rounded-xl border border-cyan/35 bg-[#0a0a0c]/85 backdrop-blur-xl p-3 shadow-[0_0_30px_rgba(0,229,255,0.1)] hover:border-cyan hover:shadow-[0_0_20px_rgba(0,229,255,0.35)] transition-all transform hover:-translate-y-0.5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-gold font-bold">
                    MÓDULO 04 · EL AUTOR
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan/50 group-hover:bg-cyan group-hover:shadow-[0_0_6px_#00e5ff] transition-all" />
                </div>

                <div className="relative w-full aspect-square overflow-hidden rounded-lg border border-cyan/25 bg-white">
                  <img
                    src="/images/autor.webp"
                    alt="Uriel Montero Seijas"
                    loading="lazy"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c]/75 via-transparent to-transparent" />
                </div>

                <h3 className="font-heading text-sm uppercase tracking-wide text-white group-hover:text-cyan font-bold mt-2.5 transition-colors">
                  Entrar a El Autor
                </h3>
                <p className="font-mono text-[10px] uppercase tracking-wider text-cyan/80 mt-0.5">
                  Real · Manifiesto · Apócrifa
                </p>
                <p className="font-body text-[11px] text-[#8b949e] group-hover:text-[#e6edf3]/90 mt-1.5 line-clamp-2 leading-snug transition-colors">
                  Biografía real, manifiesto y mural interactivo de 6 láminas.
                </p>
              </div>

              <div className="mt-2.5 pt-2 border-t border-white/5 flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-cyan/75 group-hover:text-cyan">
                <span>Ir al módulo</span>
                <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          </aside>
        </div>
      </section>

      {/* 5. CLUB DE CÓMPLICES + FOOTER — Pantalla final completa (100dvh sin cortes) */}
      <section
        id="inicio-club"
        className="relative z-10 pt-20 lg:pt-[96px] lg:min-h-dvh flex flex-col justify-between"
      >
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 py-10 lg:py-6 flex-1 flex flex-col justify-center">
          <div className="rounded-2xl border border-gold/40 bg-gradient-to-br from-[#12161f]/90 via-[#0d1016]/90 to-[#0a0c10]/90 backdrop-blur-md p-6 sm:p-9 shadow-[0_0_45px_rgba(212,175,55,0.12)]">
            <div className="grid gap-8 lg:grid-cols-[1.25fr_1fr] lg:items-center">
              <div>
                <p className="inline-flex items-center gap-2 rounded-full border border-cyan/40 bg-[#0a0a0c]/80 backdrop-blur-md px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-cyan shadow-[0_0_16px_rgba(0,229,255,0.14)]">
                  <Sparkles size={13} className="text-gold" />
                  Club de Cómplices · Archivo desclasificado
                </p>
                <h2 className="mt-3.5 font-display text-3xl sm:text-4xl lg:text-[42px] uppercase tracking-tight text-white leading-[1.06] drop-shadow-[0_4px_20px_rgba(0,0,0,0.8)]">
                  Llévate ahora el Expediente I{' '}
                  <span className="text-gold">de La Pequeña Fenicia.</span>
                </h2>
                <div className="mt-3.5 h-[2px] w-40 bg-gradient-to-r from-cyan via-cyan/60 to-transparent shadow-[0_0_14px_rgba(0,240,255,0.55)]" />
                <p className="mt-4 text-sm sm:text-base text-zinc-300 leading-relaxed">
                  Sin boletines semanales vacíos. Solo te escribo cuando haya un nuevo capítulo inédito de{' '}
                  <strong className="text-white font-medium">La Pequeña Fenicia</strong> o un lanzamiento real. Al unirte desbloqueas al instante el dossier{' '}
                  <em className="text-gold not-italic">«La Isla de la Libertad» (Costa del Sol, 1963–1971)</em>.
                </p>
              </div>

              <div>
                {unlocked ? (
                  <div className="rounded-xl border border-cyan/40 bg-cyan/10 p-5 space-y-3">
                    <div className="flex items-start gap-2.5 text-cyan">
                      <LockOpen size={20} className="shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold text-white text-sm">
                          Expediente I desbloqueado
                        </p>
                        <p className="text-xs text-zinc-300 mt-1">
                          {clubMessage || 'Tu acceso al dossier inédito de 1963–1971 está activo en este navegador.'}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => openPiece('fenicia-expediente-1')}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-gold px-5 py-3 text-xs font-bold uppercase tracking-wider text-black hover:brightness-110 transition-all"
                    >
                      Abrir Expediente I en el Reader
                      <ArrowRight size={15} />
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleJoinClub} className="space-y-3">
                    <label htmlFor="club-email-input" className="sr-only">
                      Correo electrónico
                    </label>
                    <input
                      id="club-email-input"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="tu@correo.com"
                      className="w-full rounded-lg border border-white/15 bg-black/55 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-cyan focus:outline-none focus:ring-2 focus:ring-cyan/40"
                    />

                    <label className="flex items-start gap-2.5 text-xs text-zinc-400 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={consent}
                        onChange={(e) => setConsent(e.target.checked)}
                        className="mt-0.5 accent-[#D4AF37]"
                      />
                      <span>
                        Acepto recibir adelantos inéditos y avisos editoriales de Uriel Montero Seijas (puedes darte de baja en un clic).
                      </span>
                    </label>

                    <button
                      type="submit"
                      disabled={submittingClub}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-gold px-5 py-3 text-xs sm:text-sm font-bold uppercase tracking-wider text-black hover:brightness-110 transition-all disabled:opacity-50"
                    >
                      {submittingClub ? 'Registrando...' : 'Unirme y desbloquear Expediente I'}
                      <ArrowRight size={15} />
                    </button>

                    {clubMessage && (
                      <p
                        role="status"
                        className={`text-xs flex items-center gap-1.5 ${
                          clubError ? 'text-red-400' : 'text-cyan'
                        }`}
                      >
                        <CheckCircle2 size={14} />
                        {clubMessage}
                      </p>
                    )}
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>

        <PortalFooter />
      </section>

      <ContentReaderModal
        piece={activePiece}
        onClose={closePiece}
        onSelectPiece={switchPiece}
      />
      <ManifestoModal open={manifestoOpen} onClose={() => setManifestoOpen(false)} />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}
