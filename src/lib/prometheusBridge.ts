import { z } from 'zod';
import { SUPABASE_INTERACTIVITY_READY } from '../data/siteConfig';
import type { ReaderPiece } from '../data/readerTypes';
import { supabase } from './supabase';

const UNSAFE_PATH_RE = /([a-zA-Z]:[\\/]|file:\/\/|\.\.[/\\])/i;

const ChapterSchema = z.object({
  id: z.number().int().nonnegative(),
  title: z.string().min(1),
  subtitle: z.string().optional(),
  epigraph: z
    .object({
      quote: z.string().min(1),
      author: z.string().optional(),
    })
    .optional(),
  content: z.array(z.string().min(1)).min(1),
});

const SlideImageSchema = z.object({
  kind: z.literal('image'),
  id: z.string().min(1),
  title: z.string().min(1),
  kicker: z.string().optional(),
  caption: z.string().min(1),
  src: z.string().min(1),
  alt: z.string().min(1),
  footnote: z.string().optional(),
});

const SlideMilVueltasSchema = z.object({
  kind: z.literal('milvueltas-scene'),
  id: z.string().min(1),
  title: z.string().min(1),
  scene: z
    .object({
      kind: z.enum(['statement', 'pyramids', 'bars', 'steps', 'compare', 'quote']),
      label: z.string().min(1),
    })
    .passthrough(),
});

const SlideDedoSchema = z.object({
  kind: z.literal('dedo-scene'),
  id: z.string().min(1),
  title: z.string().min(1),
  kicker: z.string().min(1),
  headline: z.string().min(1),
  detail: z.string().min(1),
  visualVariant: z.union([
    z.literal(0),
    z.literal(1),
    z.literal(2),
    z.literal(3),
    z.literal(4),
  ]),
});

const EndCardSchema = z.discriminatedUnion('kind', [
  z.object({
    kind: z.literal('buy-book'),
    eyebrow: z.string().min(1),
    hook: z.string().min(1),
    ctaLabel: z.string().min(1),
    buyUrl: z.string().url(),
    detailPath: z.string().min(1),
    secondaryPieceId: z.string().optional(),
    secondaryLabel: z.string().optional(),
  }),
  z.object({
    kind: z.literal('fenicia-preview'),
    eyebrow: z.string().min(1),
    hook: z.string().min(1),
    pollId: z.string().min(1),
    pollQuestion: z.string().min(1),
    pollOptions: z
      .array(
        z.object({
          id: z.string().min(1),
          label: z.string().min(1),
          revealNote: z.string().optional(),
        }),
      )
      .min(2),
    bonusPieceId: z.string().min(1),
  }),
  z.object({
    kind: z.literal('next-piece'),
    eyebrow: z.string().min(1),
    title: z.string().min(1),
    description: z.string().min(1),
    targetPieceId: z.string().min(1),
    ctaLabel: z.string().min(1),
    secondaryPath: z.string().optional(),
    secondaryLabel: z.string().optional(),
  }),
]);

export const PrometheusAssetSchema = z.object({
  path: z.string().min(1),
  kind: z.enum(['image', 'video', 'audio', 'captions']),
  sha256: z.string().optional(),
});

export const PrometheusReaderPieceSchema = z.object({
  id: z.string().min(2).max(120),
  mode: z.enum(['text', 'visual-tour', 'video', 'audio']),
  title: z.string().min(1),
  subtitle: z.string().optional(),
  eyebrow: z.string().min(1),
  badge: z.string().min(1),
  durationLabel: z.string().min(1),
  text: z
    .object({
      chapters: z.array(ChapterSchema).min(1),
      audioCompanion: z
        .object({
          src: z.string().min(1),
          title: z.string().min(1),
          durationLabel: z.string().min(1),
        })
        .optional(),
    })
    .optional(),
  visualTour: z
    .object({
      slides: z
        .array(
          z.discriminatedUnion('kind', [
            SlideImageSchema,
            SlideMilVueltasSchema,
            SlideDedoSchema,
          ]),
        )
        .min(1),
      fullEssayTitle: z.string().optional(),
      fullEssayMarkdown: z.string().optional(),
      fullEssayChapters: z.array(ChapterSchema).optional(),
    })
    .optional(),
  video: z
    .object({
      aspectRatio: z.enum(['16:9', '9:16']),
      youtubeId: z.string().optional(),
      src: z.string().optional(),
      poster: z.string().optional(),
      captionsSrc: z.string().optional(),
      durationLabel: z.string().min(1),
      contextNotes: z.array(z.string()).optional(),
    })
    .optional(),
  audio: z
    .object({
      src: z.string().min(1),
      durationLabel: z.string().min(1),
      subtitle: z.string().optional(),
      transcript: z
        .array(
          z.object({
            time: z.string().min(1),
            speaker: z.string().optional(),
            line: z.string().min(1),
          }),
        )
        .optional(),
    })
    .optional(),
  endCard: EndCardSchema.optional(),
});

export const PrometheusPublishedPackageV1Schema = z.object({
  schemaVersion: z.literal('prometheus.reader.v1'),
  pieceId: z.string().min(2).max(120),
  revision: z.number().int().positive(),
  publishedAt: z.string().min(4),
  assets: z.array(PrometheusAssetSchema).default([]),
  piece: PrometheusReaderPieceSchema,
});

export type PrometheusAssetRef = z.infer<typeof PrometheusAssetSchema>;

export interface PrometheusPublishedPackageV1 {
  schemaVersion: 'prometheus.reader.v1';
  pieceId: string;
  revision: number;
  publishedAt: string;
  assets: PrometheusAssetRef[];
  piece: ReaderPiece;
}

function collectMediaPaths(
  pkg: PrometheusPublishedPackageV1,
): Array<{ location: string; path: string }> {
  const refs: Array<{ location: string; path: string }> = [];

  pkg.assets.forEach((asset, idx) => {
    refs.push({ location: `assets[${idx}].path`, path: asset.path });
  });

  if (pkg.piece.text?.audioCompanion?.src) {
    refs.push({
      location: 'piece.text.audioCompanion.src',
      path: pkg.piece.text.audioCompanion.src,
    });
  }

  pkg.piece.visualTour?.slides.forEach((slide, idx) => {
    if (slide.kind === 'image') {
      refs.push({ location: `piece.visualTour.slides[${idx}].src`, path: slide.src });
    }
  });

  if (pkg.piece.video?.src) {
    refs.push({ location: 'piece.video.src', path: pkg.piece.video.src });
  }
  if (pkg.piece.video?.poster) {
    refs.push({ location: 'piece.video.poster', path: pkg.piece.video.poster });
  }
  if (pkg.piece.video?.captionsSrc) {
    refs.push({
      location: 'piece.video.captionsSrc',
      path: pkg.piece.video.captionsSrc,
    });
  }
  if (pkg.piece.audio?.src) {
    refs.push({ location: 'piece.audio.src', path: pkg.piece.audio.src });
  }

  return refs;
}

export type PrometheusValidationResult =
  | { ok: true; data: PrometheusPublishedPackageV1; errors?: undefined }
  | { ok: false; data?: undefined; errors: string[] };

export function validatePrometheusPackage(
  raw: unknown,
): PrometheusValidationResult {
  const parsed = PrometheusPublishedPackageV1Schema.safeParse(raw);
  if (!parsed.success) {
    return {
      ok: false,
      errors: parsed.error.issues.map(
        (issue) =>
          `${issue.path.length > 0 ? issue.path.join('.') : 'raíz'}: ${issue.message}`,
      ),
    };
  }

  const pkg = parsed.data as PrometheusPublishedPackageV1;
  const errors: string[] = [];

  if (pkg.piece.id !== pkg.pieceId) {
    errors.push(
      `pieceId ("${pkg.pieceId}") no coincide con piece.id ("${pkg.piece.id}").`,
    );
  }

  if (pkg.piece.mode === 'text' && !pkg.piece.text) {
    errors.push('Modo "text" requiere el bloque piece.text con capítulos.');
  }
  if (pkg.piece.mode === 'visual-tour' && !pkg.piece.visualTour) {
    errors.push('Modo "visual-tour" requiere piece.visualTour.slides.');
  }
  if (pkg.piece.mode === 'video') {
    if (!pkg.piece.video) {
      errors.push('Modo "video" requiere el bloque piece.video.');
    } else if (!pkg.piece.video.youtubeId?.trim() && !pkg.piece.video.src?.trim()) {
      errors.push('Modo "video" requiere piece.video.youtubeId o piece.video.src.');
    }
  }
  if (pkg.piece.mode === 'audio' && !pkg.piece.audio) {
    errors.push('Modo "audio" requiere el bloque piece.audio.');
  }

  pkg.piece.visualTour?.slides.forEach((slide, idx) => {
    if (slide.kind === 'image' && !slide.src.trim()) {
      errors.push(`Lámina ${idx + 1} (${slide.id}): src de imagen vacío.`);
    }
  });

  for (const ref of collectMediaPaths(pkg)) {
    const trimmed = ref.path.trim();
    if (!trimmed) {
      errors.push(`${ref.location}: ruta vacía.`);
      continue;
    }
    if (UNSAFE_PATH_RE.test(trimmed)) {
      errors.push(
        `${ref.location}: ruta local o relativa no permitida ("${trimmed}"). Usa rutas públicas "/..." o URL HTTPS.`,
      );
    }
  }

  if (errors.length > 0) {
    return { ok: false, errors };
  }

  return { ok: true, data: pkg };
}

export function exportPieceToPrometheusPackage(
  piece: ReaderPiece,
  revision = 1,
): PrometheusPublishedPackageV1 {
  const seen = new Set<string>();
  const assets: PrometheusAssetRef[] = [];

  const pushAsset = (path: string | undefined, kind: PrometheusAssetRef['kind']) => {
    if (!path || !path.trim()) return;
    const key = `${kind}:${path}`;
    if (seen.has(key)) return;
    seen.add(key);
    assets.push({ path, kind });
  };

  if (piece.text?.audioCompanion?.src) {
    pushAsset(piece.text.audioCompanion.src, 'audio');
  }
  piece.visualTour?.slides.forEach((slide) => {
    if (slide.kind === 'image') {
      pushAsset(slide.src, 'image');
    }
  });
  if (piece.video?.src) pushAsset(piece.video.src, 'video');
  if (piece.video?.poster) pushAsset(piece.video.poster, 'image');
  if (piece.video?.captionsSrc) pushAsset(piece.video.captionsSrc, 'captions');
  if (piece.audio?.src) pushAsset(piece.audio.src, 'audio');

  return {
    schemaVersion: 'prometheus.reader.v1',
    pieceId: piece.id,
    revision,
    publishedAt: new Date().toISOString(),
    assets,
    piece,
  };
}

export async function fetchPublishedEditionRemote(
  pieceId: string,
): Promise<ReaderPiece | null> {
  if (!SUPABASE_INTERACTIVITY_READY || !pieceId.trim()) {
    return null;
  }

  try {
    const { data, error } = await supabase
      .from('published_reader_editions')
      .select('piece_id, revision, schema_version, payload, assets, published_at')
      .eq('piece_id', pieceId)
      .eq('status', 'published')
      .eq('is_active', true)
      .maybeSingle();

    if (error || !data) return null;

    const candidate = {
      schemaVersion: data.schema_version,
      pieceId: data.piece_id,
      revision: data.revision,
      publishedAt: data.published_at,
      assets: Array.isArray(data.assets) ? data.assets : [],
      piece: data.payload,
    };

    const validated = validatePrometheusPackage(candidate);
    if (!validated.ok) return null;
    return validated.data.piece;
  } catch {
    return null;
  }
}
