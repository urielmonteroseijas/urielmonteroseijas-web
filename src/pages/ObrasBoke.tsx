import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, BookOpen, Check, ChevronRight, ExternalLink, Film, Sparkles } from 'lucide-react';
import { allNovelas, novelasBokeNoir, novelasOtras, type Novela } from '../data/novelas';
import { getNovelVideoPieceId } from '../data/mediaShowcase';
import { getReaderPiece } from '../data/readerCatalog';
import { usePageMeta } from '../hooks/usePageMeta';
import { trackPortalEvent } from '../lib/portalAnalytics';
import AtmosphereBackdrop from '../components/AtmosphereBackdrop';
import ContentReaderModal from '../components/reader/ContentReaderModal';

function renderShelfGroup(
  heading: string,
  novels: Novela[],
  selectedSlug: string,
  onSelect: (slug: string) => void,
) {
  return (
    <div>
      <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-cyan mb-2 px-1">
        {heading}
      </p>
      <div className="space-y-1.5">
        {novels.map((novela) => {
          const active = novela.slug === selectedSlug;
          return (
            <button
              key={novela.slug}
              type="button"
              onClick={() => onSelect(novela.slug)}
              aria-current={active ? 'true' : undefined}
              className={`w-full flex items-center gap-2.5 rounded-xl border p-2 text-left transition-all backdrop-blur-md ${
                active
                  ? 'border-gold/70 bg-gold/15 shadow-[0_0_22px_rgba(212,175,55,0.18)]'
                  : 'border-white/10 bg-[#0d1016]/85 hover:border-cyan/40 hover:bg-[#12161f]/90'
              }`}
            >
              <img
                src={novela.portada_url}
                alt=""
                className="h-11 w-8 rounded object-cover shrink-0 border border-white/10"
              />
              <div className="min-w-0 flex-1">
                <p
                  className={`font-heading text-sm leading-snug truncate ${
                    active ? 'text-gold' : 'text-zinc-200'
                  }`}
                >
                  {novela.titulo}
                </p>
                <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400 mt-0.5 truncate">
                  {novela.estado === 'desarrollo'
                    ? `Prevista ${novela.año} · Avance Inédito`
                    : `${novela.año} · ${
                        novela.moodFilter === 'noir-sol'
                          ? 'Boke Noir'
                          : novela.moodFilter === 'belico-terror'
                            ? 'Terror Psicotrópico'
                            : 'Thriller Delirante'
                      }`}
                </p>
              </div>
              {active ? (
                <span className="h-2 w-2 rounded-full bg-cyan shadow-[0_0_8px_#00e5ff] shrink-0" />
              ) : (
                <ChevronRight size={14} className="text-zinc-600 shrink-0" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function ObrasBoke() {
  usePageMeta(
    'Novelas y Extractos · Uriel Montero Seijas',
    'Catálogo completo de novelas Boke Noir e independientes con capítulos iniciales reales para leer gratis en línea.',
  );

  const [searchParams, setSearchParams] = useSearchParams();
  const initialSlug = searchParams.get('libro');
  const [selectedSlug, setSelectedSlug] = useState<string>(() =>
    allNovelas.some((n) => n.slug === initialSlug)
      ? (initialSlug as string)
      : allNovelas[0].slug,
  );
  const [readerPieceId, setReaderPieceId] = useState<string | null>(() => {
    const ver = searchParams.get('ver');
    return ver && getReaderPiece(ver) ? ver : null;
  });

  useEffect(() => {
    const libroParam = searchParams.get('libro');
    if (libroParam && allNovelas.some((n) => n.slug === libroParam)) {
      setSelectedSlug(libroParam);
    }
    const verParam = searchParams.get('ver');
    if (verParam && getReaderPiece(verParam)) {
      setReaderPieceId(verParam);
    }
  }, [searchParams]);

  const selectedNovel =
    allNovelas.find((n) => n.slug === selectedSlug) ?? allNovelas[0];
  const amazonUrl = selectedNovel.enlaces_compra?.Amazon;
  const videoPieceId = getNovelVideoPieceId(selectedNovel.slug);
  const activePiece = getReaderPiece(readerPieceId);

  const handleSelectNovel = (slug: string) => {
    setSelectedSlug(slug);
    const next = new URLSearchParams(searchParams);
    next.set('libro', slug);
    setSearchParams(next, { replace: true });
  };

  const openReader = (pieceId: string) => {
    setReaderPieceId(pieceId);
    const next = new URLSearchParams(searchParams);
    next.set('ver', pieceId);
    setSearchParams(next, { replace: false });
  };

  const closeReader = () => {
    setReaderPieceId(null);
    if (searchParams.has('ver')) {
      const next = new URLSearchParams(searchParams);
      next.delete('ver');
      setSearchParams(next, { replace: true });
    }
  };

  return (
    <div className="relative min-h-screen bg-noir-deep text-text-main flex flex-col justify-between">
      <AtmosphereBackdrop
        imageSrc={selectedNovel.portada_url}
        imageKey={selectedNovel.slug}
        opacity={0.22}
      />

      <div className="relative z-10 flex-1 pt-24 pb-8 px-5 sm:px-8 lg:pt-[104px] lg:pb-4 flex flex-col justify-start">
        <div className="mx-auto w-full max-w-[1220px]">
          <div className="grid gap-6 lg:gap-10 xl:gap-14 grid-cols-[minmax(0,1fr)] lg:grid-cols-[305px_minmax(0,1fr)] items-stretch">
            {/* Columna izquierda: Cabecera + Estantería de novelas */}
            <div className="min-w-0 flex flex-col justify-between gap-6">
              <header>
                <p className="inline-flex items-center gap-2 rounded-full border border-cyan/40 bg-[#0a0a0c]/80 backdrop-blur-md px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-cyan shadow-[0_0_16px_rgba(0,229,255,0.14)]">
                  Librería escenográfica · 5 títulos
                </p>
                <h1 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[38px] uppercase tracking-tight text-white leading-[1.03] drop-shadow-[0_4px_20px_rgba(0,0,0,0.8)]">
                  Novelas y <span className="text-gold">extractos gratis.</span>
                </h1>
                <div className="mt-3 h-[2px] w-36 bg-gradient-to-r from-cyan via-cyan/60 to-transparent shadow-[0_0_12px_rgba(0,240,255,0.55)]" />
              </header>

              {/* Selector rápido horizontal en móvil */}
              <div className="lg:hidden flex gap-2 overflow-x-auto pb-2" aria-label="Selector rápido de novelas">
                {allNovelas.map((novela) => {
                  const active = novela.slug === selectedNovel.slug;
                  return (
                    <button
                      key={novela.slug}
                      type="button"
                      onClick={() => handleSelectNovel(novela.slug)}
                      className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                        active
                          ? 'border-gold bg-gold text-black font-bold'
                          : 'border-white/15 bg-[#0d1016] text-zinc-300'
                      }`}
                    >
                      {novela.titulo}
                    </button>
                  );
                })}
              </div>

              {/* Estantería lateral izquierda en escritorio */}
              <aside aria-label="Estantería de novelas" className="hidden lg:block space-y-4">
                {renderShelfGroup('Saga Boke Noir', novelasBokeNoir, selectedNovel.slug, handleSelectNovel)}
                {renderShelfGroup('Independientes', novelasOtras, selectedNovel.slug, handleSelectNovel)}
              </aside>
            </div>

            {/* Columna derecha: Mesa de exhibición alineada con el título y separada a la derecha */}
            <section
              aria-label={`Ficha destacada de ${selectedNovel.titulo}`}
              className="relative overflow-hidden rounded-2xl border border-cyan/30 bg-gradient-to-br from-[#121620]/90 via-[#0c0f15]/90 to-[#080a0e]/90 backdrop-blur-md p-6 sm:p-7 shadow-[0_0_50px_rgba(0,0,0,0.7),0_0_24px_rgba(0,229,255,0.08)] lg:mt-[38px] lg:min-h-[542px] flex flex-col justify-between"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedNovel.slug}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                  className="grid gap-7 grid-cols-[minmax(0,1fr)] md:grid-cols-[220px_minmax(0,1fr)] items-stretch flex-1"
                >
                  {/* Portada con proporción fija y mayor presencia editorial */}
                  <div className="mx-auto w-44 sm:w-48 md:w-full max-w-[220px] flex flex-col justify-start">
                    <div className="aspect-[2/3] relative overflow-hidden rounded-xl border border-white/15 bg-black shadow-2xl">
                      <img
                        src={selectedNovel.portada_url}
                        alt={`Portada de ${selectedNovel.titulo}`}
                        className="w-full h-full object-cover"
                      />
                      <span
                        className={`absolute top-2.5 right-2.5 rounded px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider border bg-black/85 ${
                          selectedNovel.estado === 'desarrollo'
                            ? 'border-gold/50 text-gold'
                            : 'border-cyan/40 text-cyan'
                        }`}
                      >
                        {selectedNovel.estado === 'desarrollo' ? 'Inédita 2026' : 'Publicada'}
                      </span>
                    </div>
                  </div>

                  {/* Detalles + acciones anclados arriba y botonera abajo (0 px de salto) */}
                  <div className="min-w-0 flex flex-col h-full space-y-3.5">
                    <div>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[10px] uppercase tracking-[0.18em] min-h-[1.25rem]">
                        <span className="text-cyan">
                          {selectedNovel.subtitulo ||
                            (selectedNovel.saga === 'boke-noir' ? 'Saga Boke Noir' : 'Independiente')}
                        </span>
                        <span className="text-zinc-600 shrink-0">·</span>
                        <span className="text-gold shrink-0">{selectedNovel.readTimeLabel}</span>
                        {selectedNovel.isbn ? (
                          <>
                            <span className="text-zinc-600 shrink-0">·</span>
                            <span className="text-zinc-400 shrink-0">ISBN {selectedNovel.isbn}</span>
                          </>
                        ) : null}
                      </div>

                      <h2 className="mt-1.5 font-heading text-2xl sm:text-3xl text-gold leading-tight">
                        {selectedNovel.titulo}
                      </h2>
                    </div>

                    <blockquote className="border-l-2 border-cyan/60 pl-3.5 text-xs sm:text-sm italic text-cyan/95 leading-snug line-clamp-2 md:min-h-[2.75rem] flex items-center">
                      «{selectedNovel.frase_gancho}»
                    </blockquote>

                    <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed line-clamp-6 md:min-h-[7.5rem]">
                      {selectedNovel.sinopsis}
                    </p>

                    {/* Para quién y orden de lectura */}
                    <div className="rounded-xl border border-white/10 bg-black/35 p-3.5 space-y-2">
                      <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-400">
                        Te gustará si buscas:
                      </p>
                      <ul className="flex flex-wrap gap-1.5 md:min-h-[3.25rem] content-start">
                        {selectedNovel.paraQuien.map((item) => (
                          <li
                            key={item}
                            className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.03] px-2.5 py-0.5 text-[11px] text-zinc-200"
                          >
                            <Check size={11} className="text-cyan shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="text-[11px] text-gold/90 pt-0.5 line-clamp-1">
                        Orden de lectura: <span className="text-zinc-300">{selectedNovel.ordenLectura}</span>
                      </p>
                    </div>

                    {/* Botones de acción anclados en el borde inferior */}
                    <div className="flex flex-wrap items-center gap-2.5 pt-2 mt-auto">
                      {selectedNovel.extracto && selectedNovel.extracto.length > 0 && (
                        <button
                          type="button"
                          onClick={() => openReader(selectedNovel.slug)}
                          className="inline-flex items-center gap-2 rounded-lg bg-gold px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-black hover:brightness-110 transition-all shadow-[0_0_24px_rgba(212,175,55,0.22)]"
                        >
                          <BookOpen size={15} />
                          {selectedNovel.estado === 'desarrollo'
                            ? 'Leer avance inédito gratis'
                            : 'Leer extracto gratis'}
                        </button>
                      )}

                      {videoPieceId && (
                        <button
                          type="button"
                          onClick={() => openReader(videoPieceId)}
                          className="inline-flex items-center gap-2 rounded-lg border border-gold/45 bg-gold/10 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-gold hover:bg-gold/20 transition-colors"
                        >
                          <Film size={14} />
                          Ver booktrailer
                        </button>
                      )}

                      {amazonUrl ? (
                        <a
                          href={amazonUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() =>
                            trackPortalEvent('amazon_click', {
                              pieceId: selectedNovel.slug,
                              meta: { origin: 'novelas-showcase' },
                            })
                          }
                          className="inline-flex items-center gap-2 rounded-lg border border-cyan/45 bg-cyan/10 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-cyan hover:bg-cyan/20 transition-colors"
                        >
                          Comprar en Amazon
                          <ExternalLink size={13} />
                        </a>
                      ) : (
                        <Link
                          to="/universo"
                          className="inline-flex items-center gap-2 rounded-lg border border-cyan/45 bg-cyan/10 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-cyan hover:bg-cyan/20 transition-colors"
                        >
                          <Sparkles size={13} />
                          Ver avances en Universo
                        </Link>
                      )}

                      <Link
                        to={`/novelas/${selectedNovel.slug}`}
                        className="inline-flex items-center gap-1 text-xs text-zinc-300 underline underline-offset-4 hover:text-gold"
                      >
                        Ver ficha completa →
                      </Link>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </section>
          </div>
        </div>
      </div>

      {/* Pie de página reducido — barra horizontal informativa en una sola línea */}
      <footer className="relative z-10 border-t border-white/10 bg-[#07090d]/85 backdrop-blur-md">
        <div className="mx-auto w-full max-w-[1220px] px-5 sm:px-8 py-3 flex flex-col lg:flex-row lg:items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400">
            <span className="text-gold font-bold whitespace-nowrap">4 publicadas · 1 inédita (2026)</span>
            <span aria-hidden="true" className="hidden sm:inline text-zinc-600">·</span>
            <span className="text-zinc-300 sm:whitespace-nowrap">
              Orden Boke Noir:{' '}
              <span className="text-cyan">Reglas → Sota → Fenicia (precuela)</span>
            </span>
          </div>

          <div className="flex flex-wrap lg:flex-nowrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.14em] shrink-0">
            <Link
              to="/universo"
              className="group inline-flex items-center gap-1.5 rounded-full border border-cyan/35 bg-cyan/10 px-3 py-1 text-cyan hover:border-cyan hover:bg-cyan/20 transition-colors whitespace-nowrap"
            >
              <span>Siguiente: Universos</span>
              <ArrowRight size={11} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link to="/delirios" className="text-zinc-400 hover:text-gold transition-colors whitespace-nowrap">
              Mil Vueltas
            </Link>
            <Link to="/autor" className="text-zinc-400 hover:text-gold transition-colors whitespace-nowrap">
              El Autor
            </Link>
            <span className="hidden 2xl:inline text-zinc-600 whitespace-nowrap">© 2026</span>
          </div>
        </div>
      </footer>

      <ContentReaderModal
        piece={activePiece}
        onClose={closeReader}
        onSelectPiece={(nextId) => openReader(nextId)}
      />
    </div>
  );
}
