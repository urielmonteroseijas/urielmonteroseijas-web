import { useEffect } from 'react';

/** Solo donde cada sección cabe entera: escritorio con alto suficiente. Debe coincidir con `.paginas` en index.css. */
const CABE_ENTERA = '(min-width: 1024px) and (min-height: 600px)';
const DURACION = 700;

/** Lleva a una sección respetando su margen bajo la barra fija. */
export function irASeccion(id: string, suave = true) {
  const el = document.getElementById(id);
  if (!el) return;
  const margen = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
  const sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({
    top: Math.max(0, window.scrollY + el.getBoundingClientRect().top - margen),
    behavior: suave && !sinMovimiento ? 'smooth' : 'instant',
  });
}

/**
 * Cada golpe de rueda pasa una página completa. El teclado, la barra y el táctil
 * usan el ajuste nativo de CSS (`scroll-snap`), y en móvil el scroll es el normal.
 * `ids` y `onActiva` deben ser estables entre renders.
 */
export function usePaginasCompletas(ids: string[], onActiva: (id: string) => void, pausado: boolean) {
  useEffect(() => {
    document.documentElement.classList.add('paginas');
    return () => document.documentElement.classList.remove('paginas');
  }, []);

  useEffect(() => {
    let raf = 0;
    const medir = () => {
      raf = 0;
      const centro = window.innerHeight / 2;
      const visible = ids.filter((id) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= centro).pop();
      onActiva(visible ?? ids[0]!);
    };
    const pedir = () => {
      if (!raf) raf = requestAnimationFrame(medir);
    };
    medir();
    window.addEventListener('scroll', pedir, { passive: true });
    window.addEventListener('resize', pedir, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', pedir);
      window.removeEventListener('resize', pedir);
    };
  }, [ids, onActiva]);

  useEffect(() => {
    if (pausado) return;
    const media = window.matchMedia(CABE_ENTERA);
    let inicio = -Infinity;
    let ultimo = -Infinity;
    let ultimoDelta = 0;

    const onWheel = (e: WheelEvent) => {
      if (!media.matches || e.ctrlKey || e.defaultPrevented || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      if ((e.target as Element | null)?.closest?.('[role="dialog"]')) return;

      const sentido = Math.sign(e.deltaY);
      const posiciones = ids.map((id) => {
        const el = document.getElementById(id)!;
        return window.scrollY + el.getBoundingClientRect().top - (parseFloat(getComputedStyle(el).scrollMarginTop) || 0);
      });
      const ahora = performance.now();
      const destino =
        sentido > 0
          ? posiciones.findIndex((y) => y > window.scrollY + 4)
          : posiciones.filter((y) => y < window.scrollY - 4).length - 1;

      // La inercia del trackpad sigue mandando eventos cada vez más débiles: no deben pasar otra página.
      const delta = Math.abs(e.deltaY);
      const enMarcha = ahora - inicio < DURACION;
      const inercia = ahora - ultimo < 120 && delta <= ultimoDelta && delta < 80;
      ultimo = ahora;
      ultimoDelta = delta;
      if (enMarcha || inercia) {
        e.preventDefault();
        return;
      }
      if (destino === -1) return; // Tras la última página queda el pie, con scroll normal.
      e.preventDefault();
      inicio = ahora;
      irASeccion(ids[destino]!);
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    return () => window.removeEventListener('wheel', onWheel);
  }, [ids, pausado]);
}
