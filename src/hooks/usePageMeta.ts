import { useEffect } from 'react';

const DEFAULT_TITLE = 'Uriel Montero Seijas · Novela Negra Boke Noir y Ficción Criminal';
const DEFAULT_DESCRIPTION =
  'Portal oficial de Uriel Montero Seijas: saga Boke Noir en la Costa del Sol, thrillers independientes, avances inéditos de La Pequeña Fenicia y piezas visuales para leer gratis en dos minutos.';

export function usePageMeta(title: string, description?: string) {
  useEffect(() => {
    document.title = title || DEFAULT_TITLE;
    const meta = document.querySelector('meta[name="description"]');
    if (meta && description) {
      meta.setAttribute('content', description);
    }
    return () => {
      document.title = DEFAULT_TITLE;
      if (meta) {
        meta.setAttribute('content', DEFAULT_DESCRIPTION);
      }
    };
  }, [title, description]);
}
