import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, ExternalLink, Eye, Globe, LockOpen, Mail, Sparkles } from 'lucide-react';
import { allNovelas } from '../data/novelas';
import { ACTIVE_SOCIAL_PROFILES } from '../data/siteConfig';
import { useReaderPieceParam } from '../hooks/useReaderPieceParam';
import { usePageMeta } from '../hooks/usePageMeta';
import { isCompliceUnlocked, joinClubComplicesRemote } from '../lib/communityStore';
import { trackPortalEvent } from '../lib/portalAnalytics';
import ContentReaderModal from '../components/reader/ContentReaderModal';
import ContactModal from '../components/ContactModal';

const PUBLISHED_NOVELS = allNovelas.filter((n) => n.estado === 'publicada');

export default function Enlaces() {
  usePageMeta(
    'Enlaces · Uriel Montero Seijas',
    'Accesos directos desde Instagram y YouTube: avance inédito de La Pequeña Fenicia, lecturas gratis de Boke Noir y novelas en Amazon.',
  );
  const { activePiece, openPiece, switchPiece, closePiece } = useReaderPieceParam();
  const [contactOpen, setContactOpen] = useState(false);
  const [clubFormOpen, setClubFormOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [clubMsg, setClubMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [unlocked, setUnlocked] = useState(() => isCompliceUnlocked());

  const handleJoin = async (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitting(true);
    const res = await joinClubComplicesRemote(email, consent, 'enlaces-hub');
    setSubmitting(false);
    setClubMsg(res.message);
    if (res.ok) {
      setUnlocked(true);
      setClubFormOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-noir-deep text-text-main pt-24 pb-16 px-4 sm:px-6">
      <div className="mx-auto max-w-lg space-y-6">
        {/* Cabecera de perfil */}
        <header className="text-center space-y-3">
          <div className="mx-auto h-20 w-20 overflow-hidden rounded-full border-2 border-gold/60 shadow-[0_0_24px_rgba(212,175,55,0.25)]">
            <img
              src="/images/autor.webp"
              alt="Uriel Montero Seijas"
              className="h-full w-full bg-white object-cover object-top"
            />
          </div>
          <div>
            <h1 className="font-display text-2xl sm:text-3xl tracking-wider text-gold uppercase">
              Uriel Montero Seijas
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-zinc-400">
              Novela negra mediterránea (Boke Noir) · Costa del Sol
            </p>
          </div>
        </header>

        {/* Tarjeta destacada superior */}
        <button
          type="button"
          onClick={() => openPiece('la-pequena-fenicia')}
          className="w-full text-left rounded-2xl border border-gold/50 bg-gradient-to-br from-[#19150b] via-[#111318] to-[#0a0c10] p-5 shadow-[0_0_30px_rgba(212,175,55,0.16)] hover:border-gold transition-all group"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-gold font-bold">
              <Sparkles size={13} />
              Destacado ahora · Inédito
            </span>
            <span className="rounded-full bg-gold/15 border border-gold/40 px-2.5 py-0.5 font-mono text-[10px] text-gold">
              8 min gratis
            </span>
          </div>
          <p className="mt-2 font-heading text-xl sm:text-2xl text-white group-hover:text-gold transition-colors">
            La Pequeña Fenicia — Prólogo (Málaga, 1962)
          </p>
          <p className="mt-1.5 text-xs sm:text-sm text-zinc-300 leading-relaxed">
            El pacto secreto en los bajos del Gobierno Civil que levantó el negocio en la Costa del Sol. Léelo directo aquí.
          </p>
        </button>

        {/* Accesos directos al Reader */}
        <section aria-label="Experiencias rápidas" className="space-y-3">
          <button
            type="button"
            onClick={() => openPiece('las-reglas-de-la-noche')}
            className="w-full flex items-center justify-between gap-3 rounded-xl border border-white/15 bg-[#0e1117] px-4 py-3.5 text-left hover:border-cyan/60 transition-colors"
          >
            <div className="flex items-center gap-3 min-w-0">
              <BookOpen size={18} className="text-gold shrink-0" />
              <div className="min-w-0">
                <p className="text-sm font-semibold text-white truncate">
                  Empieza Boke Noir: Las Reglas de la Noche
                </p>
                <p className="text-xs text-zinc-400">Lectura gratuita en 2 minutos</p>
              </div>
            </div>
            <ArrowRight size={16} className="text-cyan shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => openPiece('biografia-apocrifa')}
            className="w-full flex items-center justify-between gap-3 rounded-xl border border-white/15 bg-[#0e1117] px-4 py-3.5 text-left hover:border-cyan/60 transition-colors"
          >
            <div className="flex items-center gap-3 min-w-0">
              <Eye size={18} className="text-cyan shrink-0" />
              <div className="min-w-0">
                <p className="text-sm font-semibold text-white truncate">
                  Biografía Apócrifa en 6 láminas
                </p>
                <p className="text-xs text-zinc-400">Spielberg, Playboy y el Nobel en camisa de flores</p>
              </div>
            </div>
            <ArrowRight size={16} className="text-cyan shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => openPiece('el-dedo-acusador')}
            className="w-full flex items-center justify-between gap-3 rounded-xl border border-white/15 bg-[#0e1117] px-4 py-3.5 text-left hover:border-cyan/60 transition-colors"
          >
            <div className="flex items-center gap-3 min-w-0">
              <Sparkles size={18} className="text-cyan shrink-0" />
              <div className="min-w-0">
                <p className="text-sm font-semibold text-white truncate">
                  El dedo acusador · Delirio visual
                </p>
                <p className="text-xs text-zinc-400">90 segundos · Por qué quien incumple pone las reglas</p>
              </div>
            </div>
            <ArrowRight size={16} className="text-cyan shrink-0" />
          </button>

          {/* Club de Cómplices / Expediente I */}
          <div className="rounded-xl border border-cyan/30 bg-[#0d1219] p-4 space-y-3">
            {unlocked ? (
              <button
                type="button"
                onClick={() => openPiece('fenicia-expediente-1')}
                className="w-full flex items-center justify-between gap-3 text-left"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <LockOpen size={18} className="text-cyan shrink-0" />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-white">
                      Abrir Expediente I: «La Isla de la Libertad»
                    </p>
                    <p className="text-xs text-cyan">Desbloqueado · Dossier 1963–1971</p>
                  </div>
                </div>
                <ArrowRight size={16} className="text-gold shrink-0" />
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => setClubFormOpen((o) => !o)}
                  className="w-full flex items-center justify-between gap-3 text-left"
                >
                  <div>
                    <p className="text-sm font-semibold text-gold">
                      Club de Cómplices · Desbloquear Expediente I
                    </p>
                    <p className="text-xs text-zinc-400">
                      Recibe adelantos inéditos y abre el archivo de 1963–1971
                    </p>
                  </div>
                  <ArrowRight size={16} className="text-gold shrink-0" />
                </button>
                {clubFormOpen && (
                  <form onSubmit={handleJoin} className="pt-2 border-t border-white/10 space-y-2.5">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="tu@correo.com"
                      className="w-full rounded-lg border border-white/15 bg-black/50 px-3 py-2 text-sm text-white placeholder:text-zinc-500"
                    />
                    <label className="flex items-start gap-2 text-xs text-zinc-400 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={consent}
                        onChange={(e) => setConsent(e.target.checked)}
                        className="mt-0.5 accent-[#D4AF37]"
                      />
                      <span>Acepto recibir adelantos inéditos de La Pequeña Fenicia.</span>
                    </label>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full rounded-lg bg-gold py-2 text-xs font-bold uppercase tracking-wider text-black disabled:opacity-50"
                    >
                      {submitting ? 'Guardando...' : 'Desbloquear ahora'}
                    </button>
                    {clubMsg && <p className="text-xs text-red-400">{clubMsg}</p>}
                  </form>
                )}
              </>
            )}
          </div>
        </section>

        {/* Bloque de novelas publicadas */}
        <section aria-label="Novelas en Amazon" className="rounded-xl border border-white/10 bg-[#0d1016] p-4 space-y-3">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-400">
            Novelas publicadas en Amazon
          </p>
          <div className="space-y-2">
            {PUBLISHED_NOVELS.map((novela) => (
              <div
                key={novela.slug}
                className="flex items-center justify-between gap-3 rounded-lg border border-white/5 bg-black/30 px-3 py-2.5"
              >
                <div className="min-w-0">
                  <Link
                    to={`/novelas/${novela.slug}`}
                    className="text-sm font-medium text-gold hover:text-white transition-colors truncate block"
                  >
                    {novela.titulo}
                  </Link>
                  <p className="text-[11px] text-zinc-500 truncate">{novela.moodTag}</p>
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
                    className="inline-flex items-center gap-1 rounded border border-cyan/35 px-2.5 py-1 text-[11px] font-mono text-cyan hover:bg-cyan/10 shrink-0"
                  >
                    Amazon <ExternalLink size={11} />
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Acciones finales */}
        <div className="space-y-3 pt-2">
          <Link
            to="/"
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-gold/40 bg-gold/10 py-3 text-xs font-bold uppercase tracking-wider text-gold hover:bg-gold/20 transition-colors"
          >
            <Globe size={15} />
            Entrar al portal completo
          </Link>

          <div className="flex flex-wrap items-center justify-center gap-3 text-xs">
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
