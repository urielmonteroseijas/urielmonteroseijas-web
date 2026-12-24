import type { ReaderPiece } from './readerTypes';

export interface NovelVideoConfig {
  novelSlug: string;
  pieceId: string;
  title: string;
  subtitle: string;
  aspectRatio: '16:9' | '9:16';
  youtubeId?: string;
  src?: string;
  poster: string;
  durationLabel: string;
  contextNotes: string[];
}

/**
 * Regla de honestidad editorial:
 * Solo se publican como modo "video" las piezas con un youtubeId real o archivo MP4/WebM real.
 * Mientras el booktrailer esté en rodaje o montaje, este registro permanece vacío y el Reader
 * muestra únicamente lectura y recorridos visuales honestos.
 *
 * Para activar el booktrailer 16:9 de "Las Reglas de la Noche" en la Semana 2 del piloto:
 * añade la entrada:
 *   'las-reglas-de-la-noche': {
 *     novelSlug: 'las-reglas-de-la-noche',
 *     pieceId: 'trailer-las-reglas-de-la-noche',
 *     title: 'Booktrailer · Las Reglas de la Noche',
 *     subtitle: 'Marbella a pleno sol: Distrito 9, Abigaíl y la vuelta de Laslo',
 *     aspectRatio: '16:9',
 *     youtubeId: 'TU_ID_DE_YOUTUBE',
 *     poster: '/images/reglas-noche-optimized.webp',
 *     durationLabel: '50 s',
 *     contextNotes: [
 *       'Teaser oficial de Boke Noir Entrega I.',
 *       'Tras verlo puedes saltar en un clic al arranque real del capítulo 1.',
 *     ],
 *   }
 */
export const NOVEL_VIDEO_TEASERS: Record<string, NovelVideoConfig> = {};

export function getNovelVideoConfig(novelSlug: string): NovelVideoConfig | null {
  const cfg = NOVEL_VIDEO_TEASERS[novelSlug];
  if (!cfg) return null;
  const hasRealMedia = Boolean(cfg.youtubeId?.trim() || cfg.src?.trim());
  return hasRealMedia ? cfg : null;
}

export function getNovelVideoPieceId(novelSlug: string): string | null {
  return getNovelVideoConfig(novelSlug)?.pieceId ?? null;
}

export function buildVideoReaderPieces(): ReaderPiece[] {
  return Object.values(NOVEL_VIDEO_TEASERS)
    .filter((cfg) => Boolean(cfg.youtubeId?.trim() || cfg.src?.trim()))
    .map((cfg) => ({
      id: cfg.pieceId,
      mode: 'video',
      title: cfg.title,
      subtitle: cfg.subtitle,
      eyebrow: 'Booktrailer oficial · Boke Noir',
      badge: `Vídeo ${cfg.aspectRatio} · ${cfg.durationLabel}`,
      durationLabel: cfg.durationLabel,
      video: {
        aspectRatio: cfg.aspectRatio,
        youtubeId: cfg.youtubeId?.trim() || undefined,
        src: cfg.src?.trim() || undefined,
        poster: cfg.poster,
        durationLabel: cfg.durationLabel,
        contextNotes: cfg.contextNotes,
      },
      endCard: {
        kind: 'next-piece',
        eyebrow: 'Del vídeo al texto real',
        title: '¿Quieres leer cómo empieza esta escena en la novela?',
        description:
          'Abre el prólogo y los capítulos iniciales sin registro dentro del mismo visor.',
        targetPieceId: cfg.novelSlug,
        ctaLabel: 'Leer extracto gratis ahora',
        secondaryPath: `/novelas/${cfg.novelSlug}`,
        secondaryLabel: 'Ir a la ficha de la novela',
      },
    }));
}
