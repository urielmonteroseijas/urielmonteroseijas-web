import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Cpu,
  ExternalLink,
  Eye,
  Film,
  Flame,
  Globe,
  Mail,
  Sparkles,
} from 'lucide-react';
import { allNovelas } from '../data/novelas';
import { ACTIVE_SOCIAL_PROFILES } from '../data/siteConfig';
import { useReaderPieceParam } from '../hooks/useReaderPieceParam';
import { usePageMeta } from '../hooks/usePageMeta';
import { trackPortalEvent } from '../lib/portalAnalytics';
import ContentReaderModal from '../components/reader/ContentReaderModal';
import ContactModal from '../components/ContactModal';

const PUBLISHED_NOVELS = allNovelas.filter((n) => n.estado === 'publicada');

const DIRECT_READER_HOOKS = [
  {
    pieceId: 'las-heridas-y-el-alcohol',
    title: 'Las heridas bañadas en alcohol nunca sanan',
    subtitle: 'Las camisas hawaianas de mi padre, la infusión y crear sin autodestruirse · 3 min',
    icon: Flame,
    accent: 'text-gold',
  },
  {
    pieceId: 'el-metodo-showrunner',
    title: 'El método ShowRunner (y mi pereza con Stripe)',
    subtitle: 'Por qué solo terminé 4 novelas en pandemia y cómo funcionan mis pilotos · 2 min',
    icon: Sparkles,
    accent: 'text-cyan',
  },
  {
    pieceId: 'delirio-terminator',
    title: 'Terminator (1984): «Ahí quería yo llegar»',
    subtitle: 'Crítica a contrapelo · La milonga de 2029 contada sin sintetizadores · 2 min',
    icon: Film,
    accent: 'text-gold',
  },
  {
    pieceId: 'delirio-bruselas',
    title: 'Aeropuerto de Bruselas: ¿Dónde va Vicente?',
    subtitle: 'Mi vida · Doscientos pasajeros camino del cuarto de escobas · 2 min',
    icon: Sparkles,
    accent: 'text-cyan',
  },
  {
    pieceId: 'delirio-tres-favores',
    title: 'La teoría de los 3 favores',
    subtitle: 'Mi vida · Reverencia, gracias secas y reclamación sindical · 2 min',
    icon: Sparkles,
    accent: 'text-cyan',
  },
  {
    pieceId: 'delirio-quantum-core',
    title: 'Órbita Quantum Core: conciencia y silicio',
    subtitle: 'Sci-Fi, mente e IA · El examen que ningún humano aprobaría un lunes · 3 min',
    icon: Cpu,
    accent: 'text-cyan',
  },
  {
    pieceId: 'las-reglas-de-la-noche',
    title: 'Empieza Boke Noir: Las Reglas de la Noche',
    subtitle: 'Crimen a plena luz del día en Marbella · Prólogo y Cap. 1 gratis',
    icon: BookOpen,
    accent: 'text-gold',
  },
  {
    pieceId: 'biografia-apocrifa',
    title: 'Biografía Apócrifa en 6 láminas',
    subtitle: 'Spielberg, Playboy y el Nobel en camisa de flores · 90 s',
    icon: Eye,
    accent: 'text-cyan',
  },
] as const;

export default function Enlaces() {
  usePageMeta(
    'Enlaces · Uriel Montero Seijas',
    'Accesos directos desde Instagram y YouTube: piloto abierto de La Pequeña Fenicia, Mil vueltas, Boke Noir y novelas en Amazon.',
  );
  const { activePiece, openPiece, switchPiece, closePiece } = useReaderPieceParam();
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <div className="min-h-screen bg-noir-deep text-text-main pt-24 pb-16 px-4 sm:px-6">
      <div className="mx-auto max-w-lg space-y-6">
        {/* Cabecera de autor */}
        <header className="text-center space-y-3">
          <div className="mx-auto h-20 w-20 overflow-hidden rounded-full border-2 border-gold/60 shadow-[0_0_24px_rgba(212,175,55,0.22)]">
            <img
              src="/images/autor.webp"
              alt="Uriel Montero Seijas"
              className="h-full w-full bg-white object-cover object-top"
            />
          </div>
          <div className="space-y-1">
            <h1 className="font-display text-2xl sm:text-3xl tracking-wider text-gold uppercase">
              Uriel Montero Seijas
            </h1>
            <p className="text-xs sm:text-sm font-semibold text-zinc-200">
              Escritor, guionista y showrunner
            </p>
            <p className="text-xs sm:text-sm text-zinc-400 max-w-md mx-auto leading-relaxed">
              «Novela negra, terror y otras formas de matar gente sin pisar la cárcel.»
            </p>
          </div>
        </header>

        {/* Piloto principal en abierto */}
        <button
          type="button"
          onClick={() => openPiece('la-pequena-fenicia')}
          className="w-full text-left rounded-2xl border border-gold/50 bg-gradient-to-br from-[#19150b] via-[#111318] to-[#0a0c10] p-5 shadow-[0_0_30px_rgba(212,175,55,0.16)] hover:border-gold transition-colors group"
        >
          <div className="flex items-center justify-between gap-2 text-xs text-gold font-semibold">
            <span className="inline-flex items-center gap-1.5">
              <Sparkles size={14} />
              Piloto ShowRunner en abierto
            </span>
            <span className="text-zinc-300 font-normal">8 min gratis</span>
          </div>
          <h2 className="mt-2 font-heading text-xl sm:text-2xl text-white group-hover:text-gold transition-colors">
            La Pequeña Fenicia (Málaga, 1962 · Marbella, 1995)
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm text-zinc-300 leading-relaxed">
            El pacto clandestino en los sótanos del Gobierno Civil que levantó el negocio en la Costa del Sol. Léelo en ShowReader con notas de guion.
          </p>
        </button>

        {/* Accesos directos a las piezas de redes */}
        <section aria-label="Piezas destacadas de redes" className="space-y-2.5">
          {DIRECT_READER_HOOKS.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.pieceId}
                type="button"
                onClick={() => openPiece(item.pieceId)}
                className="w-full flex items-center justify-between gap-3 rounded-xl border border-white/15 bg-[#0e1117] px-4 py-3.5 text-left hover:border-cyan/60 transition-colors group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Icon size={18} className={`${item.accent} shrink-0`} />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-white group-hover:text-gold transition-colors leading-snug">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-xs text-zinc-400 leading-snug">{item.subtitle}</p>
                  </div>
                </div>
                <ArrowRight size={16} className="text-cyan shrink-0" />
              </button>
            );
          })}
        </section>

        {/* Novelas publicadas en Amazon (sin cajas anidadas) */}
        <section aria-label="Novelas en Amazon" className="rounded-xl border border-white/12 bg-[#0d1016] px-4 py-4">
          <h2 className="text-xs font-semibold text-zinc-300 pb-2.5 border-b border-white/10">
            Las 4 novelas publicadas en pandemia (Amazon)
          </h2>
          <div className="divide-y divide-white/8">
            {PUBLISHED_NOVELS.map((novela) => (
              <div
                key={novela.slug}
                className="flex items-center justify-between gap-3 py-2.5 first:pt-3 last:pb-0.5"
              >
                <div className="min-w-0">
                  <Link
                    to={`/novelas/${novela.slug}`}
                    className="text-sm font-medium text-gold hover:text-white transition-colors truncate block"
                  >
                    {novela.titulo}
                  </Link>
                  <p className="text-xs text-zinc-400 truncate">{novela.moodTag}</p>
                </div>
                {novela.enlaces_compra?.Amazon && (
                  <a
                    href={novela.enlaces_compra.Amazon}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackPortalEvent('amazon_click', {
                        pieceId: novela.slug,
                        meta: { origin: 'enlaces-hub' },
                      })
                    }
                    className="inline-flex items-center gap-1 rounded-lg border border-cyan/35 px-2.5 py-1 text-xs font-medium text-cyan hover:bg-cyan/10 transition-colors shrink-0"
                  >
                    Amazon <ExternalLink size={12} />
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Navegación al portal completo y redes */}
        <div className="space-y-3 pt-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-gold/45 bg-gold/10 px-4 py-3 text-xs font-semibold text-gold hover:bg-gold/20 transition-colors"
            >
              <Globe size={15} />
              La Mesa del Autor (Inicio)
            </Link>
            <Link
              to="/delirios"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#0e1117] px-4 py-3 text-xs font-semibold text-zinc-200 hover:border-cyan/60 hover:text-cyan transition-colors"
            >
              <Sparkles size={15} />
              Ver las 17 piezas de Mil vueltas
            </Link>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-1 text-xs">
            <button
              type="button"
              onClick={() => setContactOpen(true)}
              className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-cyan transition-colors"
            >
              <Mail size={14} />
              Contacto directo
            </button>

            {ACTIVE_SOCIAL_PROFILES.map((profile) => (
              <a
                key={profile.id}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackPortalEvent('social_click', {
                    meta: { network: profile.id, origin: 'enlaces-hub' },
                  })
                }
                className="text-zinc-400 hover:text-gold transition-colors"
              >
                {profile.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <ContentReaderModal
        piece={activePiece}
        onClose={closePiece}
        onSelectPiece={switchPiece}
      />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}
