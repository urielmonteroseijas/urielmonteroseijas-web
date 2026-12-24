import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent, ReactNode } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpen, List, X } from 'lucide-react';
import type { ReaderIssue, ReaderSpreadPage } from '../data/autorReaderData';
import { ReaderMaterial } from './ReaderMaterial';
import './editorial-reader.css';

interface EditorialReaderModalProps {
  issue: ReaderIssue | null;
  isOpen: boolean;
  initialSpread?: number;
  onClose: () => void;
}

function materialLabel(page: ReaderSpreadPage) {
  if (page.mediaType === 'animation' && page.animation) return 'Explorar el contraste';
  if (page.mediaType === 'video' && page.video) return 'Ver la secuencia';
  if (page.mediaType === 'audio' && page.audio) return page.audio.src ? 'Escuchar el archivo' : 'Abrir el archivo sonoro';
  if (page.gallery?.length) return page.gallery.length > 1 ? 'Abrir la galería' : 'Ver la imagen';
  return page.primaryImage ? 'Ver la imagen' : null;
}

export function ToolDialog({ label, trigger, children }: { label: string; trigger: ReactNode; children: ReactNode }) {
  return (
    <Dialog.Root>
      <Dialog.Trigger className="er-tool" aria-label={label}>{trigger}</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="er-tool-shade" />
        <Dialog.Content className="er-toolsheet" aria-describedby={undefined}>
          <div className="er-toolhead"><Dialog.Title>{label}</Dialog.Title><Dialog.Close aria-label="Cerrar panel"><X /></Dialog.Close></div>
          {children}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function IssueReader({ issue, initialSpread, onClose }: { issue: ReaderIssue; initialSpread: number; onClose: () => void }) {
  const count = issue.pages.length;
  const first = issue.skipCover && count ? 1 : 0;
  const [spread, go] = useState(() => Math.min(count, Math.max(first, initialSpread)));
  const [size, setSize] = useState(19);
  const opener = useRef(document.activeElement instanceof HTMLElement ? document.activeElement : null);
  const scroll = useRef<HTMLDivElement>(null);
  const page = issue.pages[spread - 1];
  const plate = page?.primaryImage || page?.gallery?.[0];
  const plateSrc = plate?.src || page?.video?.frames[0]?.src || issue.coverImage;
  const label = page && materialLabel(page);
  const readerTitle = page?.title || issue.title;
  useEffect(() => { scroll.current?.scrollTo(0, 0); }, [spread]);
  function turn(event: KeyboardEvent) {
    if (!event.currentTarget.contains(event.target as Node) || event.ctrlKey || event.altKey || event.metaKey) return;
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      event.stopPropagation();
      go(value => Math.max(first, Math.min(count, value + (event.key === 'ArrowRight' ? 1 : -1))));
    }
  }

  return (
    <Dialog.Root open onOpenChange={open => { if (!open) onClose(); }}>
      <Dialog.Portal>
        <Dialog.Overlay className="er-shade" />
        <Dialog.Content className="er-reader" onKeyDown={turn} aria-describedby={undefined}
          onCloseAutoFocus={event => { event.preventDefault(); opener.current?.focus(); }}>
          <header className="er-mast">
            <div className="er-running"><BookOpen size={19} aria-hidden="true" /><span>{issue.title}</span></div>
            <div className="er-actions">
              {count > 0 && <ToolDialog label="Índice" trigger={<><List size={18} /><span>Índice</span></>}>
                <nav aria-label="Contenido del ejemplar" className="er-index">
                  {!first && <Dialog.Close onClick={() => go(0)} aria-current={!spread ? 'page' : undefined}>Portada</Dialog.Close>}
                  {issue.pages.map((p, i) => <Dialog.Close key={p.id} onClick={() => go(i + 1)} aria-current={spread === i + 1 ? 'page' : undefined}>
                    <small>{String(i + 1).padStart(2, '0')}</small>
                    <span>{p.title}{p.subtitle && <span className="er-index-sub">{p.subtitle}</span>}</span>
                  </Dialog.Close>)}
                </nav>
              </ToolDialog>}
              {page && <ToolDialog label="Tamaño de letra" trigger={<span aria-hidden="true">Aa</span>}>
                <div className="er-sizing">
                  <button disabled={size <= 16} onClick={() => setSize(s => s - 1)} aria-label="Reducir letra">A−</button>
                  <output aria-live="polite">{size} px</output>
                  <button disabled={size >= 26} onClick={() => setSize(s => s + 1)} aria-label="Aumentar letra">A+</button>
                </div>
              </ToolDialog>}
              <Dialog.Close className="er-tool" aria-label="Cerrar visor"><X size={20} /></Dialog.Close>
            </div>
          </header>
          <div className="er-scroll" ref={scroll}>
            <div className="er-spread" key={page?.id || 'cover'}>
              <figure className={'er-plate' + (!page ? ' er-cover' : '')}>
                <img src={plateSrc} alt={plate?.tag || (page ? '' : issue.title)} />
                <figcaption>
                  <span>{plate?.tag || issue.magazineHeader}</span>
                  {label && page && <ToolDialog label={label} trigger={<>{label}<ArrowRight size={17} /></>}>
                    <ReaderMaterial page={page} />
                  </ToolDialog>}
                </figcaption>
              </figure>
              <article className="er-paper">
                <div className="er-kicker">{page?.chapterCode || issue.issueNumber}{page?.readTime && <span className="er-time">{page.readTime}</span>}</div>
                <Dialog.Title className="er-title">{readerTitle}</Dialog.Title>
                {page ? <>
                  <p className="er-lead">{page.lead || page.subtitle}</p>
                  <div className="er-prose" style={{fontSize: size}}>
                    {page.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
                  </div>
                  {page.highlightBox && <aside className="er-note"><small>{page.highlightBox.label}</small><p>{page.highlightBox.text}</p></aside>}
                  {issue.ctaLink && <Link className="er-link" onClick={onClose} to={issue.ctaLink.to}>{issue.ctaLink.label} →</Link>}
                </> : <>
                  <p className="er-lead">{issue.subtitle}</p>
                  {count > 0 && <button className="er-enter" onClick={() => go(1)}>Empezar a leer <ArrowRight size={19} /></button>}
                </>}
              </article>
            </div>
          </div>
          {page && <div className="er-turns">
            <button aria-label="Página anterior" disabled={spread <= first} onClick={() => go(spread - 1)}><ArrowLeft size={17} /><span>Anterior</span></button>
            <span aria-live="polite" aria-atomic="true">{spread} / {count}<span className="sr-only"> · {readerTitle}</span></span>
            {spread < count ? <button onClick={() => go(spread + 1)}>Siguiente <ArrowRight size={17} /></button> : <Dialog.Close>Terminar <X size={16} /></Dialog.Close>}
          </div>}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export default function EditorialReaderModal({ isOpen, issue, initialSpread = 0, onClose }: EditorialReaderModalProps) {
  return isOpen && issue ? <IssueReader key={issue.id + ':' + initialSpread} issue={issue} initialSpread={initialSpread} onClose={onClose} /> : null;
}
