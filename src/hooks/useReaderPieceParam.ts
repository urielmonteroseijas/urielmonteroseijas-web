import { useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getReaderPiece } from '../data/readerCatalog';

/**
 * Sincroniza la pieza abierta en el Reader unificado con ?ver=<pieceId> (o ?pieza=<pieceId>)
 * para que cualquier extracto o tour visual sea directamente compartible desde redes o /enlaces.
 */
export function useReaderPieceParam() {
  const [searchParams, setSearchParams] = useSearchParams();

  const rawId = searchParams.get('ver') || searchParams.get('pieza');
  const activePiece = getReaderPiece(rawId);

  const openPiece = useCallback(
    (pieceId: string) => {
      const piece = getReaderPiece(pieceId);
      if (!piece) return;
      const next = new URLSearchParams(searchParams);
      next.delete('pieza');
      next.set('ver', piece.id);
      setSearchParams(next, { replace: false });
    },
    [searchParams, setSearchParams],
  );

  const switchPiece = useCallback(
    (pieceId: string) => {
      const piece = getReaderPiece(pieceId);
      if (!piece) return;
      const next = new URLSearchParams(searchParams);
      next.delete('pieza');
      next.set('ver', piece.id);
      setSearchParams(next, { replace: true });
    },
    [searchParams, setSearchParams],
  );

  const closePiece = useCallback(() => {
    if (!searchParams.has('ver') && !searchParams.has('pieza')) return;
    const next = new URLSearchParams(searchParams);
    next.delete('ver');
    next.delete('pieza');
    setSearchParams(next, { replace: true });
  }, [searchParams, setSearchParams]);

  return {
    activePiece,
    openPiece,
    switchPiece,
    closePiece,
  };
}
