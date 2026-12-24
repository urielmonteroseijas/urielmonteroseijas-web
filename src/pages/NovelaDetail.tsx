import { useEffect, useState } from 'react';
import { useParams, Link, Navigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, Calendar, Check, ChevronLeft, ChevronRight, ExternalLink, Film, Sparkles } from 'lucide-react';
import { allNovelas, getNovelaBySlug } from '../data/novelas';
import { getNovelVideoPieceId } from '../data/mediaShowcase';
import { getReaderPiece } from '../data/readerCatalog';
import { usePageMeta } from '../hooks/usePageMeta';
import { trackPortalEvent } from '../lib/portalAnalytics';
import ContentReaderModal from '../components/reader/ContentReaderModal';
import PortalFooter from '../components/PortalFooter';

export default function NovelaDetail() {
  const { slug } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();

  const currentIndex = allNovelas.findIndex((n) => n.slug === slug);
  const novela = getNovelaBySlug(slug);

  usePageMeta(
    novela ? `${novela.titulo} · Uriel Montero Seijas` : 'Novelas · Uriel Montero Seijas',
    novela?.sinopsis_corta,
  );

  const initialRequestedPiece = (() => {
    if (!novela) return null;
    const paramPiece = searchParams.get('ver');
    if (paramPiece && getReaderPiece(paramPiece)) return paramPiece;
    if (searchParams.get('leer') === '1' || window.location.hash === '#leer') {
      return novela.slug;
    }
    return null;
  })();

  const [readerPieceId, setReaderPieceId] = useState<string | null>(initialRequestedPiece);

  useEffect(() => {
    if (!slug) return;
    if (searchParams.get('ver') && getReaderPiece(searchParams.get('ver'))) {
      setReaderPieceId(searchParams.get('ver'));
    } else if (searchParams.get('leer') === '1' || window.location.hash === '#leer') {
      setReaderPieceId(slug);
    } else {
      setReaderPieceId(null);
    }
  }, [slug, searchParams]);

  if (!novela) {
    return <Navigate to="/novelas" replace />;
  }

  const prevNovela = currentIndex > 0 ? allNovelas[currentIndex - 1] : null;
  const nextNovela = currentIndex < allNovelas.length - 1 ? allNovelas[currentIndex + 1] : null;

  const activePiece = getReaderPiece(readerPieceId);
  const videoPieceId = getNovelVideoPieceId(novela.slug);
  const buyLinks = Object.entries(novela.enlaces_compra || {}).filter(([, url]) =>
    /^https?:\/\//i.test(url),
  );

  const openReader = (pieceId: string) => {
    setReaderPieceId(pieceId);
  };

  const closeReader = () => {
    setReaderPieceId(null);
    if (searchParams.has('leer') || searchParams.has('ver')) {
      const next = new URLSearchParams(searchParams);
      next.delete('leer');
      next.delete('ver');
      setSearchParams(next, { replace: true });
    }
  };

  return (
    <div className="min-h-screen bg-noir-deep flex flex-col">
      <div className="flex-1 pt-24 sm:pt-28 pb-16 px-5 sm:px-8">
        <div className="max-w-5xl mx-auto">
          {/* Breadcrumb */}
          <nav aria-label="Migas de pan" className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-zinc-400 mb-8">
            <Link to="/" className="hover:text-cyan transition-colors">
              Inicio
            </Link>
            <ChevronRight size={14} />
            <Link to="/novelas" className="hover:text-cyan transition-colors">
              Novelas
            </Link>
            <ChevronRight size={14} />
            <span className="text-gold">{novela.titulo}</span>
          </nav>

          <div className="grid lg:grid-cols-[360px_1fr] gap-8 lg:gap-12 items-start">
            {/* Portada */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative max-w-sm mx-auto w-full"
            >
              <div className="relative rounded-xl overflow-hidden border border-white/10 shadow-[0_0_45px_rgba(0,0,0,0.65)] bg-noir-surface">
                <img
                  src={novela.portada_url}
                  alt={`Portada de ${novela.titulo}`}
                  className="w-full h-auto object-cover"
                />
                <div className="absolute top-3 left-3">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-black/80 text-cyan border border-cyan/30">
                    {novela.saga === 'boke-noir' ? 'Boke Noir' : 'Independiente'}
                  </span>
                </div>
                <div className="absolute top-3 right-3">
                  <span
                    className={`font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-black/80 border ${
                      novela.estado === 'publicada'
                        ? 'text-cyan border-cyan/30'
                        : 'text-gold border-gold/40'
                    }`}
                  >
                    {novela.estado === 'publicada' ? 'Publicada' : 'En desarrollo'}
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Ficha */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 }}
            >
              <div className="flex flex-wrap items-center gap-3 text-xs font-mono uppercase tracking-[0.2em] text-cyan">
                <span>{novela.subtitulo || (novela.saga === 'boke-noir' ? 'Saga Boke Noir' : 'Obra independiente')}</span>
                <span className="text-zinc-600">·</span>
                <span className="text-gold">{novela.moodTag}</span>
              </div>

              <h1 className="font-heading text-4xl sm:text-5xl text-gold mt-3 mb-4 leading-tight">
                {novela.titulo}
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-zinc-400 text-xs sm:text-sm mb-6 font-mono">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar size={14} className="text-gold" />
                  {novela.estado === 'desarrollo' ? `Prevista en ${novela.año}` : novela.año}
                </span>
                <span>·</span>
                <span>{novela.readTimeLabel} de muestra</span>
                {novela.isbn && (
                  <>
                    <span>·</span>
                    <span>ISBN {novela.isbn}</span>
                  </>
                )}
              </div>

              <blockquote className="text-lg sm:text-xl text-cyan/95 italic border-l-2 border-cyan/60 pl-4 mb-6 leading-relaxed">
                «{novela.frase_gancho}»
              </blockquote>

              <p className="text-zinc-200 text-base sm:text-lg leading-relaxed mb-6">
                {novela.sinopsis}
              </p>

              <div className="rounded-xl border border-white/10 bg-[#0d1016] p-4 space-y-2.5 mb-8">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400">
                  Te gustará si disfrutas de:
                </p>
                <ul className="flex flex-wrap gap-2">
                  {novela.paraQuien.map((item) => (
                    <li
                      key={item}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.03] px-3 py-1 text-xs text-zinc-200"
                    >
                      <Check size={12} className="text-cyan shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-gold/90 pt-1">
                  Orden de lectura: <span className="text-zinc-300">{novela.ordenLectura}</span>
                </p>
              </div>

              {/* Acciones principales */}
              <div className="flex flex-wrap items-center gap-3">
                {novela.extracto && novela.extracto.length > 0 && (
                  <button
                    type="button"
                    onClick={() => openReader(novela.slug)}
                    className="inline-flex items-center gap-2 rounded-lg bg-gold px-6 py-3 text-xs sm:text-sm font-bold uppercase tracking-wider text-black hover:brightness-110 transition-all shadow-[0_0_24px_rgba(212,175,55,0.25)]"
                  >
                    <BookOpen size={17} />
                    {novela.estado === 'desarrollo' ? 'Leer avance inédito gratis' : 'Leer primeros capítulos'}
                  </button>
                )}

                {videoPieceId && (
                  <button
                    type="button"
                    onClick={() => openReader(videoPieceId)}
                    className="inline-flex items-center gap-2 rounded-lg border border-gold/50 bg-gold/10 px-5 py-3 text-xs sm:text-sm font-semibold uppercase tracking-wider text-gold hover:bg-gold/20 transition-colors"
                  >
                    <Film size={16} />
                    Ver booktrailer
                  </button>
                )}

                {buyLinks.map(([store, url]) => (
                  <a
                    key={store}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackPortalEvent('amazon_click', {
                        pieceId: novela.slug,
                        meta: { origin: 'novela-detail', store },
                      })
                    }
                    className="inline-flex items-center gap-2 rounded-lg border border-cyan/50 bg-cyan/10 px-5 py-3 text-xs sm:text-sm font-semibold uppercase tracking-wider text-cyan hover:bg-cyan/20 transition-colors"
                  >
                    Comprar en {store}
                    <ExternalLink size={15} />
                  </a>
                ))}

                {novela.slug === 'la-pequena-fenicia' && (
                  <button
                    type="button"
                    onClick={() => openReader('fenicia-expediente-1')}
                    className="inline-flex items-center gap-2 rounded-lg border border-cyan/40 bg-cyan/10 px-5 py-3 text-xs sm:text-sm font-semibold uppercase tracking-wider text-cyan hover:bg-cyan/20 transition-colors"
                  >
                    <Sparkles size={15} />
                    Leer Expediente I (1963–1971)
                  </button>
                )}
              </div>
            </motion.div>
          </div>

          {/* Navegación anterior / siguiente entre todas las novelas */}
          <div className="flex flex-wrap justify-between items-center gap-6 mt-16 pt-8 border-t border-white/10">
            {prevNovela ? (
              <Link
                to={`/novelas/${prevNovela.slug}`}
                className="group flex items-center gap-3 text-left"
              >
                <ChevronLeft size={22} className="text-cyan group-hover:-translate-x-1 transition-transform" />
                <div>
                  <p className="font-mono text-[11px] text-zinc-400 uppercase tracking-wider">Anterior</p>
                  <p className="text-gold font-heading text-lg group-hover:text-cyan transition-colors">
                    {prevNovela.titulo}
                  </p>
                </div>
              </Link>
            ) : (
              <div />
            )}

            <Link
              to="/novelas"
              className="font-mono text-xs uppercase tracking-wider text-zinc-400 hover:text-cyan transition-colors"
            >
              Ver todas las novelas
            </Link>

            {nextNovela ? (
              <Link
                to={`/novelas/${nextNovela.slug}`}
                className="group flex items-center gap-3 text-right"
              >
                <div>
                  <p className="font-mono text-[11px] text-zinc-400 uppercase tracking-wider">Siguiente</p>
                  <p className="text-gold font-heading text-lg group-hover:text-cyan transition-colors">
                    {nextNovela.titulo}
                  </p>
                </div>
                <ChevronRight size={22} className="text-cyan group-hover:translate-x-1 transition-transform" />
              </Link>
            ) : (
              <div />
            )}
          </div>
        </div>
      </div>

      <PortalFooter />

      <ContentReaderModal
        piece={activePiece}
        onClose={closeReader}
        onSelectPiece={(nextId) => openReader(nextId)}
      />
    </div>
  );
}
