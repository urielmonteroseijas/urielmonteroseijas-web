import { useRef, useState } from 'react';
import { Play } from 'lucide-react';
import type { ReaderEndCard as ReaderEndCardType, VideoReaderPayload } from '../../data/readerTypes';
import { trackPortalEvent } from '../../lib/portalAnalytics';
import ReaderEndCard from './ReaderEndCard';

interface ReaderVideoModeProps {
  pieceId?: string;
  title: string;
  payload: VideoReaderPayload;
  endCard?: ReaderEndCardType;
  onSelectPiece?: (pieceId: string) => void;
  onClose: () => void;
}

export default function ReaderVideoMode({
  pieceId,
  title,
  payload,
  endCard,
  onSelectPiece,
  onClose,
}: ReaderVideoModeProps) {
  const [embedActive, setEmbedActive] = useState(false);
  const trackedPlayRef = useRef(false);
  const isVertical = payload.aspectRatio === '9:16';

  const recordPlay = () => {
    if (trackedPlayRef.current) return;
    trackedPlayRef.current = true;
    trackPortalEvent('video_play', {
      pieceId,
      meta: { aspect: payload.aspectRatio },
    });
  };

  return (
    <div className="flex-1 overflow-y-auto bg-[#0b0d10] text-[#e7e5df] px-5 py-7 sm:px-8">
      <div className="mx-auto max-w-4xl">
        <div
          className={
            isVertical
              ? 'grid gap-6 md:grid-cols-[320px_1fr] items-start justify-center'
              : 'space-y-5'
          }
        >
          <div
            className={`relative overflow-hidden rounded-xl border border-white/10 bg-black ${
              isVertical ? 'aspect-[9/16] max-h-[72vh] mx-auto w-full max-w-[320px]' : 'aspect-video w-full'
            }`}
          >
            {payload.youtubeId ? (
              embedActive ? (
                <iframe
                  title={title}
                  src={`https://www.youtube-nocookie.com/embed/${payload.youtubeId}?rel=0&autoplay=1`}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    recordPlay();
                    setEmbedActive(true);
                  }}
                  className="group relative h-full w-full flex items-center justify-center bg-black"
                  aria-label={`Reproducir vídeo: ${title}`}
                >
                  {payload.poster && (
                    <img
                      src={payload.poster}
                      alt={title}
                      className="h-full w-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                    />
                  )}
                  <span className="absolute inline-flex h-16 w-16 items-center justify-center rounded-full border border-gold bg-black/80 text-gold shadow-[0_0_25px_rgba(212,175,55,0.4)] group-hover:scale-105 transition-transform">
                    <Play size={26} className="ml-0.5" />
                  </span>
                </button>
              )
            ) : payload.src ? (
              <video
                controls
                playsInline
                preload="metadata"
                poster={payload.poster}
                src={payload.src}
                onPlay={recordPlay}
                className="h-full w-full object-contain"
              >
                {payload.captionsSrc && (
                  <track kind="captions" srcLang="es" label="Español" src={payload.captionsSrc} />
                )}
              </video>
            ) : (
              <div className="flex h-full w-full items-center justify-center p-6 text-center text-sm text-zinc-400">
                Archivo de vídeo pendiente de publicación.
              </div>
            )}
          </div>

          {payload.contextNotes && payload.contextNotes.length > 0 && (
            <div className="space-y-3 rounded-xl border border-white/10 bg-white/[0.02] p-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan">
                Contexto de la pieza · {payload.durationLabel}
              </p>
              {payload.contextNotes.map((note, idx) => (
                <p key={idx} className="text-sm text-zinc-300 leading-relaxed">
                  {note}
                </p>
              ))}
            </div>
          )}
        </div>

        {endCard && (
          <ReaderEndCard
            endCard={endCard}
            theme="noir"
            onSelectPiece={onSelectPiece}
            onClose={onClose}
          />
        )}
      </div>
    </div>
  );
}
