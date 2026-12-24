import type { TextReaderPayload } from '../../data/readerTypes';

export interface FlattenedTextPage {
  globalIndex: number;
  chapterIndex: number;
  chapterTitle: string;
  chapterSubtitle?: string;
  epigraph?: { quote: string; author?: string };
  isFirstOfChapter: boolean;
  pageInChapter: number;
  totalInChapter: number;
  body: string;
}

export function flattenTextPages(payload: TextReaderPayload): FlattenedTextPage[] {
  const pages: FlattenedTextPage[] = [];
  payload.chapters.forEach((ch, chIdx) => {
    const totalInChapter = ch.content.length;
    ch.content.forEach((rawText, pIdx) => {
      pages.push({
        globalIndex: pages.length,
        chapterIndex: chIdx,
        chapterTitle: ch.title,
        chapterSubtitle: ch.subtitle,
        epigraph: pIdx === 0 ? ch.epigraph : undefined,
        isFirstOfChapter: pIdx === 0,
        pageInChapter: pIdx + 1,
        totalInChapter,
        body: rawText,
      });
    });
  });
  return pages;
}
