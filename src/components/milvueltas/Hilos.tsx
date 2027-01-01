import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { HILOS, TOTAL_PIEZAS, hiloDeParametros, type Hilo, type HiloId } from '../../data/hilos';
import { irASeccion, usePaginasCompletas } from '../../hooks/usePaginasCompletas';
import Ovillo from './Ovillo';

const PORTADA_ID = 'mil-vueltas';
const idDe = (id: HiloId) => `hilo-${id}`;
const PAGINAS = [PORTADA_ID, ...HILOS.map((h) => idDe(h.id))];

const ALTO_NUDO = 100;
const nudoX = (i: number) => (i % 2 ? 78 : 34);

/** La hebra entra por arriba y sale por abajo en el mismo punto, para seguir en el hilo siguiente. */
function recorrido(n: number) {
  let d = `M56 0 C 20 20 ${nudoX(0) - 30} 30 ${nudoX(0)} ${ALTO_NUDO / 2}`;
  for (let i = 1; i < n; i++) {
    const y = ALTO_NUDO * (i + 0.5);
    d += ` C ${nudoX(i - 1) + 46} ${y - 52} ${nudoX(i) - 72} ${y - 50} ${nudoX(i)} ${y}`;
  }
  const y = ALTO_NUDO * (n - 0.5);
  return `${d} C ${nudoX(n - 1) + 8} ${y + 20} 56 ${y + 30} 56 ${y + 50}`;
}

function PaginaHilo({ hilo, onAbrir }: { hilo: Hilo; onAbrir: (pieza: string) => void }) {
  const n = hilo.piezas.length;
  return (
    <section id={idDe(hilo.id)} className={`pagina hilo hilo-${hilo.id}`} aria-labelledby={`${idDe(hilo.id)}-nombre`}>
      <header>
        <h2 id={`${idDe(hilo.id)}-nombre`} className="hilo-voz">{hilo.nombre}</h2>
        <p>{hilo.pregunta}</p>
      </header>
      <div className="hilo-recorrido">
        <svg viewBox={`0 0 112 ${n * ALTO_NUDO}`} preserveAspectRatio="none" aria-hidden="true">
          <path d={recorrido(n)} />
        </svg>
        <ol>
          {hilo.piezas.map((pieza, i) => (
            <li key={pieza.id} style={{ '--nudo': `${nudoX(i)}px` } as React.CSSProperties}>
              <button type="button" onClick={() => onAbrir(pieza.id)}>
                <span className="hilo-voz">{pieza.titulo}</span>
                <span className="hilo-gancho">{pieza.gancho}</span>
                {i === 0 && <span className="hilo-empieza">Empieza por aquí</span>}
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

interface HilosProps {
  onAbrir: (pieza: string) => void;
  pausado: boolean;
}

/** Portada del ovillo y una página por hilo, con el índice fijo a la izquierda. */
export default function Hilos({ onAbrir, pausado }: HilosProps) {
  const [searchParams] = useSearchParams();
  const [paginaId, setPaginaId] = useState(PORTADA_ID);
  const [activo, setActivo] = useState<HiloId | null>(null);
  const [tirando, setTirando] = useState<HiloId | null>(null);
  const temporizador = useRef(0);
  const hiloActivo = HILOS.find((h) => idDe(h.id) === paginaId);

  const onActiva = useCallback((id: string) => setPaginaId(id), []);
  usePaginasCompletas(PAGINAS, onActiva, pausado);

  // Un enlace a un hilo o a una pieza abre la página de su hilo.
  const destino = hiloDeParametros(searchParams);
  useLayoutEffect(() => {
    // Un fotograma después, para ir detrás de ScrollToTop.
    const raf = requestAnimationFrame(() => (destino ? irASeccion(idDe(destino), false) : undefined));
    return () => cancelAnimationFrame(raf);
  }, [destino]);

  // La dirección acompaña a la página visible sin pasar por el router, para no contar visitas de más.
  useEffect(() => {
    if (pausado) return;
    const t = window.setTimeout(() => {
      const url = new URL(window.location.href);
      url.searchParams.delete('col');
      if (hiloActivo) url.searchParams.set('hilo', hiloActivo.id);
      else url.searchParams.delete('hilo');
      if (url.href !== window.location.href) window.history.replaceState(window.history.state, '', url);
    }, 400);
    return () => window.clearTimeout(t);
  }, [hiloActivo, pausado]);

  useEffect(() => () => window.clearTimeout(temporizador.current), []);

  const tirarDe = (id: HiloId) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      irASeccion(idDe(id));
      return;
    }
    setTirando(id);
    window.clearTimeout(temporizador.current);
    temporizador.current = window.setTimeout(() => {
      irASeccion(idDe(id));
      temporizador.current = window.setTimeout(() => setTirando(null), 900);
    }, 420);
  };

  return (
    <>
      <section id={PORTADA_ID} className="pagina madeja" aria-labelledby="mil-vueltas-titulo">
        <div className="madeja-texto">
          <h1 id="mil-vueltas-titulo">
            Mil <span>vueltas</span>
          </h1>
          <p className="madeja-no-blog">Esto no es un blog.</p>
          <p className="madeja-que-es">
            Aquí no hay fechas ni novedades. Hay {TOTAL_PIEZAS === 17 ? 'diecisiete' : TOTAL_PIEZAS} asuntos a los que
            llevo años dando vueltas, enredados en cuatro hilos.
          </p>
          <p className="madeja-tira">Tira del que quieras.</p>
        </div>
        <Ovillo activo={activo} tirando={tirando} />
        <ul className="madeja-cabos">
          {HILOS.map((h, i) => (
            <li key={h.id} className={`hilo-${h.id}`}>
              <svg viewBox="0 0 340 100" preserveAspectRatio="none" aria-hidden="true">
                {HILOS.slice(i).map((otro, j) => {
                  const x = 48 - (i + j) * 12;
                  return (
                    <path
                      key={otro.id}
                      className={`hilo-${otro.id}`}
                      d={j === 0 ? `M${x} 0 C ${x} 40 ${x} 50 66 50` : `M${x} 0 V100`}
                    />
                  );
                })}
              </svg>
              <button
                type="button"
                onClick={() => tirarDe(h.id)}
                onMouseEnter={() => setActivo(h.id)}
                onMouseLeave={() => setActivo(null)}
                onFocus={() => setActivo(h.id)}
                onBlur={() => setActivo(null)}
              >
                <span className="hilo-voz">{h.nombre}</span>
                <span className="madeja-resumen">{h.resumen}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <div className="hilos">
        <nav className="hilos-indice" aria-label="Índice de Mil vueltas">
          <button type="button" className="hilos-ovillo" onClick={() => irASeccion(PORTADA_ID)}>
            Mil <span>vueltas</span>
          </button>
          {HILOS.map((h) => {
            const abierto = h.id === hiloActivo?.id;
            return (
              <div key={h.id} className={`hilo-${h.id}${abierto ? ' abierto' : ''}`}>
                <button
                  type="button"
                  className="hilo-voz"
                  aria-current={abierto ? 'true' : undefined}
                  onClick={() => irASeccion(idDe(h.id))}
                >
                  {h.nombre}
                </button>
                {abierto && (
                  <ul>
                    {h.piezas.map((p) => (
                      <li key={p.id}>
                        <button type="button" onClick={() => onAbrir(p.id)}>{p.titulo}</button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </nav>
        <div>
          {HILOS.map((h) => (
            <PaginaHilo key={h.id} hilo={h} onAbrir={onAbrir} />
          ))}
        </div>
      </div>

      <footer className="pagina-pie madeja-pie">
        <span>Se acabó el hilo. Las manías siguen en mis personajes.</span>
        <nav aria-label="Otras secciones">
          <Link to="/novelas">Novelas</Link>
          <Link to="/universo">Universos</Link>
          <Link to="/autor">El autor</Link>
        </nav>
      </footer>
    </>
  );
}
