import type { Chapter } from './novelas';
import type { Scene } from './milVueltas';
import type { DossierMotionPayload } from '../components/reader/DossierMotionStage';
import type { GagId } from '../components/milvueltas/GagVisualStage';

export type ReaderMode = 'text' | 'visual-tour' | 'video' | 'audio' | 'cinematic';

export interface CinematicMediaItem {
  kind: 'image' | 'video';
  src: string;
  poster?: string;
  alt?: string;
  caption?: string;
  loop?: boolean;
}

export interface CinematicScriptNotes {
  slugline: string;
  action: string;
  sections: Array<{
    label: string;
    body: string | string[];
  }>;
}

export interface CinematicScene {
  id: string;
  location: string;
  title: string;
  chapterLabel: string;
  media: CinematicMediaItem[];
  dossierMotion?: DossierMotionPayload;
  situation: string[];
  thoughts?: {
    heading: string;
    lead?: string;
    paragraphs: string[];
  };
  scriptNotes?: CinematicScriptNotes;
}

export interface CinematicReaderPayload {
  authorLine: string;
  editorialTag: string;
  scenes: CinematicScene[];
}

export type ReaderEndCard =
  | {
      kind: 'buy-book';
      eyebrow: string;
      hook: string;
      ctaLabel: string;
      buyUrl: string;
      detailPath: string;
      secondaryPieceId?: string;
      secondaryLabel?: string;
    }
  | {
      kind: 'fenicia-preview';
      eyebrow: string;
      hook: string;
      notesQuestion: string;
      notesOptions: Array<{ id: string; label: string; revealNote?: string }>;
      bonusPieceId: string;
    }
  | {
      kind: 'next-piece';
      eyebrow: string;
      title: string;
      description: string;
      targetPieceId: string;
      ctaLabel: string;
      secondaryPath?: string;
      secondaryLabel?: string;
    };

export interface TextReaderPayload {
  chapters: Chapter[];
  audioCompanion?: {
    src: string;
    title: string;
    durationLabel: string;
  };
}

export type VisualTourSlide =
  | {
      kind: 'editorial';
      id: string;
      title: string;
      headline: string;
      question: string;
    }
  | {
      kind: 'image';
      id: string;
      title: string;
      kicker?: string;
      caption: string;
      src: string;
      alt: string;
      footnote?: string;
    }
  | {
      kind: 'milvueltas-scene';
      id: string;
      title: string;
      scene: Scene;
    }
  | {
      kind: 'dedo-scene';
      id: string;
      title: string;
      kicker: string;
      headline: string;
      detail: string;
      visualVariant: 0 | 1 | 2 | 3 | 4;
    }
  | {
      kind: 'gag-stage';
      id: string;
      title: string;
      headline: string;
      caption: string;
      gagId: GagId;
    }
  | {
      kind: 'video-showcase';
      id: string;
      title: string;
      kicker: string;
      headline: string;
      caption: string;
      pipelineBadge?: string;
      tracks: Array<{
        id: string;
        label: string;
        src: string;
        poster: string;
        note: string;
      }>;
    }
  | {
      kind: 'before-after-gallery';
      id: string;
      title: string;
      kicker: string;
      headline: string;
      caption: string;
      beforeLabel: string;
      afterLabel: string;
      items: Array<{
        id: string;
        label: string;
        frameTag: string;
        beforeSrc: string;
        afterSrc: string;
        note: string;
      }>;
    };

export interface VideoReaderPayload {
  aspectRatio: '16:9' | '9:16';
  youtubeId?: string;
  src?: string;
  poster?: string;
  captionsSrc?: string;
  durationLabel: string;
  contextNotes?: string[];
}

export interface AudioReaderPayload {
  src: string;
  durationLabel: string;
  subtitle?: string;
  transcript?: Array<{
    time: string;
    speaker?: string;
    line: string;
  }>;
}

export interface ReaderPiece {
  id: string;
  mode: ReaderMode;
  title: string;
  subtitle?: string;
  eyebrow: string;
  badge: string;
  durationLabel: string;
  text?: TextReaderPayload;
  visualTour?: {
    slides: VisualTourSlide[];
    fullEssayTitle?: string;
    fullEssayMarkdown?: string;
    fullEssayChapters?: Chapter[];
  };
  video?: VideoReaderPayload;
  audio?: AudioReaderPayload;
  cinematic?: CinematicReaderPayload;
  endCard?: ReaderEndCard;
}
