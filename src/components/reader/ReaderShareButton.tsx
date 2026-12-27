import { useEffect, useRef, useState } from 'react';
import { Check, Share2 } from 'lucide-react';
import { trackPortalEvent } from '../../lib/portalAnalytics';

export function buildPieceShareUrl(pieceId: string): string {
  const url = new URL(window.location.href);
  url.hash = '';
  for (const key of Array.from(url.searchParams.keys())) {
    if (key.startsWith('utm_') || key === 'pieza' || key === 'leer') {
      url.searchParams.delete(key);
    }
  }
  url.searchParams.set('ver', pieceId);
  return url.toString();
}

async function copyTextToClipboard(text: string): Promise<boolean> {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', 'true');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

interface ReaderShareButtonProps {
  pieceId: string;
  pieceTitle: string;
  className: string;
  copiedClassName?: string;
  showLabelOnDesktop?: boolean;
}

export default function ReaderShareButton({
  pieceId,
  pieceTitle,
  className,
  copiedClassName,
  showLabelOnDesktop = true,
}: ReaderShareButtonProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleShare = async () => {
    const shareUrl = buildPieceShareUrl(pieceId);
    trackPortalEvent('social_click', {
      pieceId,
      meta: { action: 'share_piece' },
    });

    const prefersNativeSheet =
      typeof navigator.share === 'function' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(pointer: coarse)').matches;

    if (prefersNativeSheet) {
      try {
        await navigator.share({
          title: `${pieceTitle} · Uriel Montero Seijas`,
          url: shareUrl,
        });
        return;
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
      }
    }

    const ok = await copyTextToClipboard(shareUrl);
    if (ok) {
      setCopied(true);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        setCopied(false);
      }, 2200);
    }
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      aria-label={copied ? 'Enlace copiado al portapapeles' : 'Compartir enlace directo a esta pieza'}
      title={copied ? 'Enlace directo copiado' : 'Copiar o compartir enlace directo'}
      className={copied && copiedClassName ? copiedClassName : className}
    >
      {copied ? <Check size={14} className="shrink-0" /> : <Share2 size={14} className="shrink-0" />}
      {showLabelOnDesktop && (
        <span className="hidden sm:inline">{copied ? 'Copiado' : 'Compartir'}</span>
      )}
    </button>
  );
}
