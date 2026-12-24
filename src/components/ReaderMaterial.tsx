import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { ReaderAudioClip, ReaderGalleryItem, ReaderSpreadPage } from '../data/autorReaderData';

function Gallery({ items }: { items: ReaderGalleryItem[] }) {
  const [index, select] = useState(0);
  const item = items[index];
  if (!item) return null;
  return (
    <div
      className="er-gallery"
      onKeyDown={(event) => {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
        event.preventDefault();
        event.stopPropagation();
        select((index + (event.key === 'ArrowRight' ? 1 : -1) + items.length) % items.length);
      }}
    >
      <figure>
        <img src={item.src} alt={item.tag} loading="lazy" />
        <figcaption>
          <strong>{item.tag}</strong>
          {item.caption}
          {item.exif && <small>{item.exif}</small>}
        </figcaption>
      </figure>
      {items.length > 1 && (
        <div className="er-gallerynav">
          <button
            type="button"
            aria-label="Imagen anterior"
            onClick={() => select((index - 1 + items.length) % items.length)}
          >
            <ArrowLeft size={18} />
          </button>
          <span aria-live="polite">
            {index + 1} / {items.length}
          </span>
          <button
            type="button"
            aria-label="Imagen siguiente"
            onClick={() => select((index + 1) % items.length)}
          >
            <ArrowRight size={18} />
          </button>
        </div>
      )}
    </div>
  );
}

function SoundArchive({ clip }: { clip: ReaderAudioClip }) {
  const [seconds, setSeconds] = useState(0);

  function timestamp(value: string) {
    return value.split(':').reduce((total, part) => total * 60 + Number(part), 0);
  }

  return (
    <>
      <h3>{clip.title}</h3>
      <p>{clip.subtitle}</p>
      {clip.src ? (
        <audio
          controls
          preload="metadata"
          src={clip.src}
          onTimeUpdate={(e) => setSeconds(e.currentTarget.currentTime)}
        />
      ) : (
        <p role="status" className="text-xs text-zinc-400">
          Grabación real en preparación ({clip.durationLabel}). Transcripción íntegra disponible a continuación.
        </p>
      )}
      <h4>Transcripción</h4>
      {clip.transcript.map((entry, i) => (
        <div
          className="er-transcript"
          key={i}
          data-active={
            seconds > 0 &&
            seconds >= timestamp(entry.time) &&
            (!clip.transcript[i + 1] || seconds < timestamp(clip.transcript[i + 1].time))
          }
        >
          <small>
            {entry.time} · {entry.speaker}
          </small>
          <p>{entry.line}</p>
        </div>
      ))}
    </>
  );
}

export function ReaderMaterial({ page }: { page: ReaderSpreadPage }) {
  const { animation, audio, video } = page;
  const items = page.gallery?.length ? page.gallery : page.primaryImage ? [page.primaryImage] : [];
  return (
    <div className="er-material">
      {page.mediaType === 'animation' && animation && (
        <>
          <p className="er-kicker">{animation.kicker}</p>
          <h3>{animation.title}</h3>
          <dl className="er-bars">
            {animation.bars.map((bar) => (
              <div key={bar.label}>
                <dt>{bar.label}</dt>
                <dd>
                  {bar.note} · {bar.value}%
                </dd>
                <div className="er-track" aria-hidden="true">
                  <i style={{ width: bar.value + '%' }} />
                </div>
              </div>
            ))}
          </dl>
          <div className="er-compare">
            {[
              { title: animation.comparison.leftTitle, lines: animation.comparison.leftItems },
              { title: animation.comparison.rightTitle, lines: animation.comparison.rightItems },
            ].map(({ title, lines }) => (
              <section key={title}>
                <h4>{title}</h4>
                <ul>
                  {lines.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
          {animation.stampText && <p className="er-signature">{animation.stampText}</p>}
        </>
      )}
      {page.mediaType === 'audio' && audio && <SoundArchive clip={audio} />}
      {page.mediaType === 'video' && video && (
        <>
          <h3>{video.title}</h3>
          <p>{video.subtitle}</p>
          {video.videoUrl ? (
            <video controls playsInline preload="metadata" src={video.videoUrl} />
          ) : (
            <p className="text-xs text-zinc-400">
              Secuencia visual ({video.durationLabel}) · Las láminas fijas del archivo:
            </p>
          )}
          {!!video.frames.length && (
            <Gallery
              items={video.frames.map((frame) => ({
                ...frame,
                caption: frame.subtitle,
                exif: frame.timecode,
              }))}
            />
          )}
        </>
      )}
      {!!items.length && <Gallery items={items} />}
    </div>
  );
}
