import { useRef, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { ArrowLeft, ArrowRight, BookOpen, List, X } from 'lucide-react';
import type { Chapter } from '../data/novelas';
import { ToolDialog } from './EditorialReaderModal';

interface ReaderModalProps {
  isOpen: boolean;
  onClose: () => void;
  bookTitle: string;
  chapters: Chapter[];
}

export default function ReaderModal({ isOpen, chapters, ...props }: ReaderModalProps) {
  const available = chapters.filter(chapter => chapter.content.length);
  return isOpen && available.length ? <ReadingSession key={props.bookTitle} chapters={available} {...props} /> : null;
}

function ReadingSession({ bookTitle, chapters, onClose }: Omit<ReaderModalProps, 'isOpen'>) {
  const [position, setPosition] = useState(0);
  const [size, setSize] = useState(20);
  const opener = useRef(document.activeElement instanceof HTMLElement ? document.activeElement : null);
  const pages = chapters.flatMap((chapter, index) => chapter.content.map((body, page) => ({ body, chapter, index, page })));
  const current = pages[position];
  const last = position === pages.length - 1;
  function turn(step: number) {
    setPosition(value => Math.max(0, Math.min(pages.length - 1, value + step)));
  }

  return <Dialog.Root open onOpenChange={open => { if (!open) onClose(); }}>
    <Dialog.Portal>
      <Dialog.Overlay className="er-shade" />
      <Dialog.Content className="er-reader novel-reader" aria-describedby={undefined}
        onCloseAutoFocus={event => { event.preventDefault(); opener.current?.focus({ preventScroll: true }); }}
        onKeyDown={event => {
          if (!event.currentTarget.contains(event.target as Node) || event.altKey || event.ctrlKey || event.metaKey) return;
          if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault();
            event.stopPropagation();
            turn(event.key === 'ArrowLeft' ? -1 : 1);
          }
        }}>
        <header className="er-mast">
          <Dialog.Title className="er-running"><BookOpen size={18} /><span>{bookTitle}</span></Dialog.Title>
          <div className="er-actions">
            <ToolDialog label="Índice" trigger={<List size={19} />}>
              <nav className="er-index" aria-label="Capítulos">{chapters.map((chapter, index) =>
                <Dialog.Close key={chapter.id} aria-current={index === current.index ? 'page' : undefined}
                  onClick={() => setPosition(pages.findIndex(item => item.index === index))}>{chapter.title}</Dialog.Close>)}</nav>
            </ToolDialog>
            <ToolDialog label="Tamaño de letra" trigger="Aa">
              <div className="er-sizing">
                <button aria-label="Reducir letra" disabled={size <= 16} onClick={() => setSize(size - 2)}>A−</button>
                <output aria-live="polite">{size} px</output>
                <button aria-label="Aumentar letra" disabled={size >= 30} onClick={() => setSize(size + 2)}>A+</button>
              </div>
            </ToolDialog>
            <Dialog.Close className="er-tool" aria-label="Cerrar lectura"><X size={20} /></Dialog.Close>
          </div>
        </header>
        <div className="er-scroll" key={position} tabIndex={0} aria-label="Texto de la novela">
          <article className="novel-page" style={{ fontSize: size }}>
            {current.page === 0 ? <h2>{current.chapter.title}</h2> : <p className="novel-running">{current.chapter.title}</p>}
            <div className="er-prose">{current.body.split(/\n\s*\n/).map((paragraph, i) => <p key={i}>{paragraph}</p>)}</div>
          </article>
        </div>
        <footer className="er-turns">
          <button disabled={!position} onClick={() => turn(-1)}><ArrowLeft size={17} />Anterior</button>
          <span aria-live="polite">Página {position + 1} de {pages.length}</span>
          {last ? <Dialog.Close>Terminar <X size={16} /></Dialog.Close> : <button onClick={() => turn(1)}>Siguiente <ArrowRight size={17} /></button>}
        </footer>
      </Dialog.Content>
    </Dialog.Portal>
  </Dialog.Root>;
}
