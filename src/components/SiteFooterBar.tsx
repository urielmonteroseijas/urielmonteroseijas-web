import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import SiteMapModal from './SiteMapModal';
import ManifestoModal from './ManifestoModal';
import FooterCenterHub from './FooterCenterHub';

export interface FooterSlideItem {
  id: number | string;
  title: string;
  subtitle?: string;
  kicker?: string;
  desc?: string;
  index?: string;
}

interface SiteFooterBarProps {
  currentPage?: number;
  totalSlides?: number;
  onSelectSlide?: (index: number) => void;
  onPrevSlide?: () => void;
  onNextSlide?: () => void;
  slideItems?: FooterSlideItem[];
  centerLabel?: string;
}

interface CanonicalSection {
  path: string;
  title: string;
  desc: string;
  index: string;
  tag: string;
}

const CANONICAL_SECTIONS: CanonicalSection[] = [
  {
    path: '/',
    title: 'INICIO',
    tag: 'PORTAL',
    desc: 'Portada editorial, lecturas de dos minutos y Club de Cómplices.',
    index: '01 / 05',
  },
  {
    path: '/novelas',
    title: 'NOVELAS',
    tag: 'CATÁLOGO',
    desc: 'Cinco novelas publicadas y en desarrollo con extractos gratuitos reales.',
    index: '02 / 05',
  },
  {
    path: '/universo',
    title: 'UNIVERSO E INÉDITOS',
    tag: 'CARTOGRAFÍA',
    desc: 'Costa del Sol, tono narrativo y material inédito de La Pequeña Fenicia.',
    index: '03 / 05',
  },
  {
    path: '/delirios',
    title: 'DELIRIOS Y ENSAYOS',
    tag: 'ENSAYOS',
    desc: 'Ensayos visuales, pensamiento crítico y cuaderno sin filtros.',
    index: '04 / 05',
  },
  {
    path: '/autor',
    title: 'EL AUTOR',
    tag: 'CREADOR',
    desc: 'Manifiesto, trayectoria, método y Biografía Apócrifa.',
    index: '05 / 05',
  },
];

export default function SiteFooterBar({
  currentPage,
  totalSlides,
  onPrevSlide,
  onNextSlide,
  slideItems = [],
  centerLabel,
}: SiteFooterBarProps) {
  const location = useLocation();
  const [siteMapOpen, setSiteMapOpen] = useState(false);
  const [manifestoOpen, setManifestoOpen] = useState(false);

  // Determinar sección activa para la navegación canónica si no hay diapositivas manuales
  const currentPath = location.pathname;
  const currentSectionIdx = CANONICAL_SECTIONS.findIndex((s) =>
    s.path === '/' ? currentPath === '/' : currentPath.startsWith(s.path)
  );
  const safeSectionIdx = currentSectionIdx >= 0 ? currentSectionIdx : 0;
  const currentSection = CANONICAL_SECTIONS[safeSectionIdx];

  const totalSections = CANONICAL_SECTIONS.length;
  const prevSectionIdx = (safeSectionIdx - 1 + totalSections) % totalSections;
  const nextSectionIdx = (safeSectionIdx + 1) % totalSections;

  const prevSection = CANONICAL_SECTIONS[prevSectionIdx];
  const nextSection = CANONICAL_SECTIONS[nextSectionIdx];

  // Si hay diapositivas pasadas explícitamente:
  const isCustomSlideMode = typeof onPrevSlide === 'function' && typeof onNextSlide === 'function';

  // Datos previos y siguientes para tooltip en modo diapositiva
  const slideCount = totalSlides || slideItems.length || 4;
  const currentSlideIdx = currentPage ?? 0;
  const prevSlideIdx = (currentSlideIdx - 1 + slideCount) % slideCount;
  const nextSlideIdx = (currentSlideIdx + 1) % slideCount;

  const prevSlideItem = slideItems[prevSlideIdx];
  const nextSlideItem = slideItems[nextSlideIdx];

  const prevData = {
    index: isCustomSlideMode
      ? prevSlideItem?.index || `0${prevSlideIdx + 1} / 0${slideCount}`
      : prevSection.index,
    title: isCustomSlideMode
      ? prevSlideItem?.title || `Parada 0${prevSlideIdx + 1}`
      : prevSection.title,
    desc: isCustomSlideMode
      ? prevSlideItem?.desc || prevSlideItem?.subtitle || 'Detalle de la parada anterior.'
      : prevSection.desc,
    tag: isCustomSlideMode ? 'PARADA PREVIA' : `SECCIÓN PREVIA (${prevSection.index})`,
  };

  const nextData = {
    index: isCustomSlideMode
      ? nextSlideItem?.index || `0${nextSlideIdx + 1} / 0${slideCount}`
      : nextSection.index,
    title: isCustomSlideMode
      ? nextSlideItem?.title || `Parada 0${nextSlideIdx + 1}`
      : nextSection.title,
    desc: isCustomSlideMode
      ? nextSlideItem?.desc || nextSlideItem?.subtitle || 'Detalle de la siguiente parada.'
      : nextSection.desc,
    tag: isCustomSlideMode ? 'SIGUIENTE PARADA' : `SIGUIENTE SECCIÓN (${nextSection.index})`,
  };

  const currentDisplayIndex =
    centerLabel ||
    (isCustomSlideMode
      ? `0${currentSlideIdx + 1} / 0${slideCount}`
      : currentSection.index);

  return (
    <>
      <footer className="fixed inset-x-0 bottom-0 z-40 bg-[#0a0a0c]/95 h-14 backdrop-blur-md border-t border-white/5 flex items-center justify-between px-4 sm:px-8 max-w-[1536px] mx-auto w-full">
        {/* =====================================================================
            Extremo izquierdo: Botón con flecha "‹ [PANTALLA ANTERIOR]" y tooltip preview
            ===================================================================== */}
        <div className="relative group/prev">
          {isCustomSlideMode ? (
            <button
              type="button"
              onClick={onPrevSlide}
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyan/40 bg-[#0a0a0c]/80 text-[#8b949e] hover:text-cyan hover:border-cyan hover:shadow-[0_0_16px_rgba(0,229,255,0.4)] transition-all"
              aria-label={`Pantalla anterior: ${prevData.title}`}
            >
              <ChevronLeft size={16} className="text-cyan transition-transform group-hover/prev:-translate-x-0.5" />
              <span className="font-mono text-xs uppercase tracking-wider font-bold">
                ‹ ANTERIOR
              </span>
            </button>
          ) : (
            <Link
              to={prevSection.path}
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyan/40 bg-[#0a0a0c]/80 text-[#8b949e] hover:text-cyan hover:border-cyan hover:shadow-[0_0_16px_rgba(0,229,255,0.4)] transition-all"
              aria-label={`Sección anterior: ${prevSection.title}`}
            >
              <ChevronLeft size={16} className="text-cyan transition-transform group-hover/prev:-translate-x-0.5" />
              <span className="font-mono text-xs uppercase tracking-wider font-bold">
                ‹ ANTERIOR
              </span>
            </Link>
          )}

          {/* Tooltip flotante emergente con glow cian en hover */}
          <div className="absolute bottom-full left-0 mb-3 pointer-events-none opacity-0 group-hover/prev:opacity-100 transition-all duration-200 transform translate-y-1 group-hover/prev:translate-y-0 z-50 w-64">
            <div className="relative rounded-xl border border-cyan/50 bg-[#0a0a0c] backdrop-blur-xl p-3 shadow-[0_0_30px_rgba(0,229,255,0.3)] text-left">
              <span className="font-mono text-[9px] uppercase tracking-widest text-gold font-semibold">
                {prevData.tag}
              </span>
              <p className="font-heading text-xs uppercase tracking-wide text-cyan font-bold mt-0.5 truncate">
                {prevData.title}
              </p>
              <p className="text-[11px] text-[#8b949e] line-clamp-2 mt-1 leading-snug">
                {prevData.desc}
              </p>

              {/* Rabillo integrado en el bocadillo apuntando hacia abajo */}
              <div className="absolute -bottom-[7px] left-6 w-3.5 h-3.5 rotate-45 bg-[#0a0a0c] border-b border-r border-cyan/50 z-10 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* =====================================================================
            Centro: Contador, contacto y enlaces (.footer-center-hub)
            ===================================================================== */}
        <FooterCenterHub counter={currentDisplayIndex} />

        {/* =====================================================================
            Extremo derecho: Botón con flecha "[PANTALLA SIGUIENTE] ›" y tooltip preview
            ===================================================================== */}
        <div className="relative group/next">
          {isCustomSlideMode ? (
            <button
              type="button"
              onClick={onNextSlide}
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyan/40 bg-[#0a0a0c]/80 text-[#8b949e] hover:text-cyan hover:border-cyan hover:shadow-[0_0_16px_rgba(0,229,255,0.4)] transition-all"
              aria-label={`Siguiente pantalla: ${nextData.title}`}
            >
              <span className="font-mono text-xs uppercase tracking-wider font-bold">
                SIGUIENTE ›
              </span>
              <ChevronRight size={16} className="text-cyan transition-transform group-hover/next:translate-x-0.5" />
            </button>
          ) : (
            <Link
              to={nextSection.path}
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyan/40 bg-[#0a0a0c]/80 text-[#8b949e] hover:text-cyan hover:border-cyan hover:shadow-[0_0_16px_rgba(0,229,255,0.4)] transition-all"
              aria-label={`Siguiente sección: ${nextSection.title}`}
            >
              <span className="font-mono text-xs uppercase tracking-wider font-bold">
                SIGUIENTE ›
              </span>
              <ChevronRight size={16} className="text-cyan transition-transform group-hover/next:translate-x-0.5" />
            </Link>
          )}

          {/* Tooltip flotante emergente con glow cian en hover */}
          <div className="absolute bottom-full right-0 mb-3 pointer-events-none opacity-0 group-hover/next:opacity-100 transition-all duration-200 transform translate-y-1 group-hover/next:translate-y-0 z-50 w-64">
            <div className="relative rounded-xl border border-cyan/50 bg-[#0a0a0c] backdrop-blur-xl p-3 shadow-[0_0_30px_rgba(0,229,255,0.3)] text-right">
              <span className="font-mono text-[9px] uppercase tracking-widest text-gold font-semibold">
                {nextData.tag}
              </span>
              <p className="font-heading text-xs uppercase tracking-wide text-cyan font-bold mt-0.5 truncate">
                {nextData.title}
              </p>
              <p className="text-[11px] text-[#8b949e] line-clamp-2 mt-1 leading-snug text-left">
                {nextData.desc}
              </p>

              {/* Rabillo integrado en el bocadillo apuntando hacia abajo */}
              <div className="absolute -bottom-[7px] right-6 w-3.5 h-3.5 rotate-45 bg-[#0a0a0c] border-b border-r border-cyan/50 z-10 pointer-events-none" />
            </div>
          </div>
        </div>
      </footer>

      {/* Modales de soporte mantenidos */}
      <SiteMapModal open={siteMapOpen} onClose={() => setSiteMapOpen(false)} />
      <ManifestoModal open={manifestoOpen} onClose={() => setManifestoOpen(false)} />
    </>
  );
}
