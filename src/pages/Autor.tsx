import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Check,
  Copy,
  Eye,
  ExternalLink,
  Mail,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import {
  MANIFESTO_CLOSING,
  MANIFESTO_DECLARATIONS,
  MANIFESTO_INTRO,
} from '../data/manifestoData';
import { ACTIVE_SOCIAL_PROFILES, CONTACT_EMAIL } from '../data/siteConfig';
import { useReaderPieceParam } from '../hooks/useReaderPieceParam';
import { usePageMeta } from '../hooks/usePageMeta';
import AtmosphereBackdrop from '../components/AtmosphereBackdrop';
import ContentReaderModal from '../components/reader/ContentReaderModal';
import ContactModal from '../components/ContactModal';
import AuthorNotes from '../components/AuthorNotes';

type AuthorMode = 'real' | 'apocrifa';

const APOCRIFA_PLATES = [
  {
    src: '/images/autor-fama/midnight-mansion-cover.jpg',
    tag: 'Lámina 01 · La Mansión',
    title: 'Portada Midnight in the Mansion',
    caption: 'Bata granate sobre camisa hawaiana mientras Hugh Hefner evalúa el desahucio desde el fondo.',
  },
  {
    src: '/images/autor-fama/oscar-spielberg.jpg',
    tag: 'Lámina 02 · Hollywood',
    title: 'El incidente Spielberg',
    caption: 'Disputa técnica por la estatuilla de Mejor Director a medio metro del micrófono.',
  },
  {
    src: '/images/autor-fama/cemento-paseo-fama.jpg',
    tag: 'Lámina 03 · Obra civil',
    title: 'Cemento rápido sin permiso municipal',
    caption: 'Huellas estampadas en acera fresca antes de que termine el turno de tarde.',
  },
  {
    src: '/images/autor-fama/nobel-camisa-flores.jpg',
    tag: 'Lámina 04 · Estocolmo',
    title: 'El Nobel en camisa de flores',
    caption: 'Rueda de prensa internacional reivindicando que el crimen a 30 grados luce más sin frac.',
  },
  {
    src: '/images/autor-fama/nobel-academica.jpg',
    tag: 'Lámina 05 · Salón Dorado',
    title: 'Protocolo sueco bajo presión tropical',
    caption: 'Toda tragedia mejora cuando el coro lleva gafas de sol reglamentarias.',
  },
  {
    src: '/images/autor-fama/gintonic-yate.jpg',
    tag: 'Lámina 06 · Marbella',
    title: 'Auditoría frente a la bahía',
    caption: 'De vuelta al teclado real en Málaga para escribir ficción negra sin postureo.',
  },
];

const APOCRIFA_POLL_OPTIONS = [
  {
    id: 'spielberg',
    label: 'El forcejeo con Spielberg en el Dolby Theatre',
    revealNote:
      'Falso ante notario, aunque sigo defendiendo que el plano secuencia de Marbella tiene más mala leche que la mayoría de estrenos.',
  },
  {
    id: 'nobel',
    label: 'Estocolmo aceptando la camisa hawaiana en el Konserthuset',
    revealNote:
      'Nunca he pisado Estocolmo en camisa de flores, pero prefiero reventar la solemnidad antes que escribir una solapa aburrida.',
  },
  {
    id: 'playboy',
    label: 'Hugh Hefner leyendo Boke Noir antes de bajar a cenar',
    revealNote:
      'Tampoco. En realidad todo ese montaje es una broma visual contra la épica falsa de las biografías editoriales.',
  },
  {
    id: 'ninguna',
    label: 'Ninguna, pero casi todas las solapas literarias mienten peor',
    revealNote:
      'Premio al lector atento: al menos yo te aviso desde el primer clic de cuándo te estoy tomando el pelo.',
  },
];

export default function Autor() {
  usePageMeta(
    'El Autor · Uriel Montero Seijas',
    'Biografía real, Manifiesto Imprudente, contacto oficial en Instagram/YouTube y la Biografía Apócrifa de Uriel Montero Seijas.',
  );

  const [searchParams, setSearchParams] = useSearchParams();
  const { activePiece, openPiece, switchPiece, closePiece } = useReaderPieceParam();
  const [contactOpen, setContactOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const mode: AuthorMode = searchParams.get('modo') === 'apocrifa' ? 'apocrifa' : 'real';

  const setMode = (nextMode: AuthorMode) => {
    const next = new URLSearchParams(searchParams);
    next.set('modo', nextMode);
    setSearchParams(next, { replace: true });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <div className="relative min-h-screen lg:h-dvh lg:overflow-hidden bg-noir-deep text-text-main flex flex-col justify-between">
      <AtmosphereBackdrop
        imageSrc={
          mode === 'real'
            ? '/images/boke-noir-hero.webp'
            : '/images/autor-fama/nobel-camisa-flores.jpg'
        }
        imageKey={mode}
        opacity={0.22}
      />

      <div className="relative z-10 flex-1 pt-24 pb-8 px-5 sm:px-8 lg:pt-[104px] lg:pb-4 flex flex-col justify-between">
        <div className="mx-auto w-full max-w-6xl flex-1 flex flex-col justify-between">
          {/* Cabecera elevada + Interruptor bifásico alineado con el título */}
          <header className="flex flex-col lg:flex-row lg:items-start justify-between gap-5">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-cyan/40 bg-[#0a0a0c]/80 backdrop-blur-md px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-cyan shadow-[0_0_16px_rgba(0,229,255,0.14)]">
                Escenario bifásico · Dos caras de la misma firma
              </p>
              <h1 className="mt-3.5 font-display text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight text-white leading-[1.04] drop-shadow-[0_4px_20px_rgba(0,0,0,0.8)]">
                Uriel Montero <span className="text-gold">Seijas.</span>
              </h1>
              <div className="mt-3.5 h-[2px] w-44 max-w-[55vw] bg-gradient-to-r from-cyan via-cyan/60 to-transparent shadow-[0_0_14px_rgba(0,240,255,0.55)]" />
            </div>

            <div
              role="tablist"
              aria-label="Cambiar entre biografía real y biografía apócrifa"
              className="inline-flex rounded-xl border border-white/15 bg-[#0c0f15]/90 backdrop-blur-md p-1 self-start lg:mt-[42px]"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'real'}
                onClick={() => setMode('real')}
                className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-mono uppercase tracking-wider transition-colors ${
                  mode === 'real'
                    ? 'bg-gold text-black font-bold'
                    : 'text-zinc-300 hover:text-white'
                }`}
              >
                <UserCheck size={14} />
                Versión Real
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'apocrifa'}
                onClick={() => setMode('apocrifa')}
                className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-mono uppercase tracking-wider transition-colors ${
                  mode === 'apocrifa'
                    ? 'bg-cyan text-black font-bold'
                    : 'text-zinc-300 hover:text-white'
                }`}
              >
                <Sparkles size={14} />
                Versión Apócrifa
              </button>
            </div>
          </header>

          <div className="mt-6 lg:my-auto">

          {mode === 'real' ? (
            <div className="grid gap-6 lg:grid-cols-[1fr_1.05fr] items-stretch">
              {/* Columna izquierda: retrato real, bio honesta, redes reales y contacto */}
              <div className="flex flex-col justify-between gap-4">
                <div className="rounded-2xl border border-white/10 bg-[#0d1016] p-5 space-y-3.5 flex-1">
                  <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                    <img
                      src="/images/autor.webp"
                      alt="Retrato de Uriel Montero Seijas"
                      className="h-20 w-20 sm:h-24 sm:w-24 rounded-2xl bg-white object-cover object-top border border-gold/40 shrink-0"
                    />
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-cyan">
                        Málaga · Escritor, guionista y showrunner
                      </span>
                      <h2 className="mt-0.5 font-heading text-xl sm:text-2xl text-gold">
                        Cuatro novelas terminadas en pandemia — y diez pilotos peleándose por salir
                      </h2>
                      <p className="mt-1 text-xs text-zinc-400">
                        Novela negra, terror y otras formas de matar gente sin pisar la cárcel.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2.5 text-xs sm:text-sm text-zinc-300 leading-relaxed">
                    <p>
                      Siendo sinceros, me cuesta horrores terminar una novela salvo en pandemia: por eso mis cuatro libros publicados salieron cuando estaba prohibido salir a la calle. En libertad condicional se me cruzan demasiadas ideas a la vez como para encerrarme cuatro años con un único manuscrito.
                    </p>
                    <p>
                      De esa incapacidad para concentrarme en un solo proyecto nació mi oficio de <strong className="text-white">ShowRunner</strong> sobre el visor <strong className="text-white">ShowReader</strong>: publico el episodio piloto gratis en Internet (<strong className="text-white">La Pequeña Fenicia</strong>, <strong className="text-white">La Sangre del Lobo</strong>, <strong className="text-white">Justicieros</strong>) y, si gusta y me dan dinero, la termino… o no.{' '}
                      <button
                        type="button"
                        onClick={() => openPiece('el-metodo-showrunner')}
                        className="text-cyan underline underline-offset-4 hover:text-gold transition-colors"
                      >
                        Leer la confesión completa →
                      </button>
                    </p>
                  </div>

                  {/* Canales reales activos */}
                  <div className="pt-3 border-t border-white/10 space-y-2.5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400">
                      Canales oficiales y despacho directo
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {ACTIVE_SOCIAL_PROFILES.map((profile) => (
                        <a
                          key={profile.id}
                          href={profile.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-cyan/40 bg-cyan/10 px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-cyan hover:bg-cyan/20 transition-colors"
                        >
                          {profile.label}
                          <ExternalLink size={12} />
                        </a>
                      ))}
                      <button
                        type="button"
                        onClick={() => setContactOpen(true)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-gold px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-black hover:brightness-110 transition-all"
                      >
                        <Mail size={13} />
                        Escribir al autor
                      </button>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-2 text-xs text-zinc-300 hover:border-gold hover:text-gold transition-colors"
                      >
                        {copiedEmail ? <Check size={13} className="text-cyan" /> : <Copy size={13} />}
                        {copiedEmail ? 'Email copiado' : CONTACT_EMAIL}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Puente rápido hacia versión apócrifa */}
                <div className="rounded-xl border border-gold/25 bg-[#0b0e14] px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs sm:text-sm text-zinc-300">
                    ¿Prefieres la parodia de solapa con Spielberg y Estocolmo?
                  </p>
                  <button
                    type="button"
                    onClick={() => setMode('apocrifa')}
                    className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-cyan hover:text-gold transition-colors"
                  >
                    Cambiar a Versión Apócrifa
                    <ArrowRight size={13} />
                  </button>
                </div>
              </div>

              {/* Columna derecha: Manifiesto Imprudente integrado y visible */}
              <section
                aria-label="Manifiesto Imprudente"
                className="rounded-2xl border border-cyan/30 bg-gradient-to-br from-[#0e141c] via-[#0b0e14] to-[#080a0e] p-5 sm:p-6 flex flex-col justify-between space-y-3.5"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-3.5">
                    <img
                      src="/images/sello-ums.svg"
                      alt=""
                      className="h-10 w-10 shrink-0"
                    />
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-cyan">
                        Declaración de intenciones
                      </p>
                      <h2 className="font-display text-xl sm:text-2xl uppercase text-gold">
                        Manifiesto imprudente
                      </h2>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed">
                    {MANIFESTO_INTRO}
                  </p>

                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {MANIFESTO_DECLARATIONS.map((item, idx) => (
                      <article
                        key={item.title}
                        className="rounded-xl border border-gold/20 bg-black/40 p-3"
                      >
                        <span className="font-mono text-[9px] text-zinc-500">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <h3 className="mt-0.5 font-heading text-base text-gold leading-snug">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs text-zinc-400 leading-relaxed">
                          {item.text}
                        </p>
                      </article>
                    ))}
                  </div>

                  <blockquote className="border-l-2 border-cyan/60 pl-3 text-xs italic text-cyan/95">
                    {MANIFESTO_CLOSING}
                  </blockquote>
                </div>

                <div className="pt-1 flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => openPiece('las-reglas-de-la-noche')}
                    className="inline-flex items-center gap-2 rounded-lg bg-gold px-4 py-2 text-xs font-bold uppercase tracking-wider text-black hover:brightness-110 transition-all"
                  >
                    <BookOpen size={14} />
                    Leer 2 min de Las Reglas de la Noche
                  </button>
                  <Link
                    to="/novelas"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-4 py-2 text-xs font-medium text-zinc-200 hover:border-cyan hover:text-cyan transition-colors"
                  >
                    Ver todas las novelas →
                  </Link>
                </div>
              </section>
            </div>
          ) : (
            /* MODO APÓCRIFO: 2 columnas en una sola pantalla (Mural de 6 láminas + Reader CTA y Encuesta) */
            <div className="grid gap-5 lg:grid-cols-[1.35fr_0.95fr] items-center">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-cyan">
                      Falsificación total a plena luz del día
                    </span>
                    <h2 className="font-heading text-xl sm:text-2xl text-gold">
                      Mural de la Biografía Apócrifa
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => openPiece('biografia-apocrifa')}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-gold px-4 py-2 text-xs font-bold uppercase tracking-wider text-black hover:brightness-110 transition-all shrink-0"
                  >
                    <Eye size={14} />
                    Abrir recorrido (6 láminas)
                  </button>
                </div>

                <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                  {APOCRIFA_PLATES.map((plate) => (
                    <button
                      key={plate.src}
                      type="button"
                      onClick={() => openPiece('biografia-apocrifa')}
                      className="group overflow-hidden rounded-xl border border-white/10 bg-[#0d1016] text-left hover:border-gold/50 transition-all"
                    >
                      <div className="h-28 overflow-hidden bg-black">
                        <img
                          src={plate.src}
                          alt={plate.title}
                          loading="lazy"
                          className="h-full w-full object-cover object-[50%_20%] group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-2.5">
                        <p className="font-mono text-[9px] uppercase tracking-wider text-cyan truncate">
                          {plate.tag}
                        </p>
                        <h3 className="mt-0.5 font-heading text-sm text-gold group-hover:text-white transition-colors line-clamp-1">
                          {plate.title}
                        </h3>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <section className="rounded-2xl border border-white/10 bg-[#0d1016] p-5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-cyan block mb-2">
                    Dudas razonables
                  </span>
                  <AuthorNotes
                    question="¿Cuál de estas burradas crees que esconde un 1% de verdad?"
                    options={APOCRIFA_POLL_OPTIONS}
                    compact
                  />
                </section>

                <section className="rounded-2xl border border-gold/30 bg-[#12151d] p-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold">
                      Del chiste a la trama
                    </p>
                    <p className="text-xs sm:text-sm text-zinc-200 mt-0.5">
                      La biografía es broma; las novelas en Marbella no.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => openPiece('las-reglas-de-la-noche')}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-gold px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-black hover:brightness-110"
                    >
                      Leer Las Reglas
                    </button>
                    <button
                      type="button"
                      onClick={() => setMode('real')}
                      className="inline-flex items-center gap-1 rounded-lg border border-white/15 px-3 py-2 text-[11px] font-mono uppercase tracking-wider text-cyan hover:border-cyan"
                    >
                      Versión Real
                    </button>
                  </div>
                </section>
              </div>
            </div>
          )}
          </div>
        </div>
      </div>

      {/* Pie de página reducido horizontal en una sola línea */}
      <footer className="relative z-10 border-t border-white/10 bg-[#07090d]/85 backdrop-blur-md">
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 py-3 flex flex-col lg:flex-row lg:items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400">
            <span className="text-gold font-bold whitespace-nowrap">Uriel Montero Seijas</span>
            <span aria-hidden="true" className="hidden sm:inline text-zinc-600">·</span>
            <span className="text-zinc-300 whitespace-nowrap">
              Málaga · Costa del Sol · © 2026
            </span>
          </div>

          <div className="flex flex-wrap lg:flex-nowrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.14em] shrink-0">
            <Link
              to="/"
              className="group inline-flex items-center gap-1.5 rounded-full border border-cyan/35 bg-cyan/10 px-3 py-1 text-cyan hover:border-cyan hover:bg-cyan/20 transition-colors whitespace-nowrap"
            >
              <span>Volver al Inicio</span>
              <ArrowRight size={11} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link to="/novelas" className="text-zinc-400 hover:text-gold transition-colors whitespace-nowrap">
              Novelas
            </Link>
            <Link to="/universo" className="text-zinc-400 hover:text-gold transition-colors whitespace-nowrap">
              Universos
            </Link>
            <Link to="/delirios" className="text-zinc-400 hover:text-gold transition-colors whitespace-nowrap">
              Mil Vueltas
            </Link>
          </div>
        </div>
      </footer>

      <ContentReaderModal
        piece={activePiece}
        onClose={closePiece}
        onSelectPiece={switchPiece}
      />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}
