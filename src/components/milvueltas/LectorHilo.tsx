import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { getPiezaHilo, hiloDePieza } from '../../data/hilos';
import { trackPortalEvent } from '../../lib/portalAnalytics';
import type { Lectura } from './lecturas';

const ondaX = (t: number) => 16 + Math.sin(t * Math.PI * 5) * 9;
const ONDA = Array.from({ length: 81 }, (_, i) => `${i ? 'L' : 'M'}${ondaX(i / 80).toFixed(1)} ${i * 10}`).join('');

/** Negritas y cursivas de los textos: `**así**` y `*así*`. */
function Texto({ children }: { children: string }) {
  return children.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/).map((t, i) => {
    if (t.startsWith('**')) return <strong key={i}>{t.slice(2, -2)}</strong>;
    if (t.startsWith('*')) return <em key={i}>{t.slice(1, -1)}</em>;
    return t;
  });
}

interface LectorHiloProps {
  lectura: Lectura;
  onAbrir: (pieza: string) => void;
}

/** Una sola lectura: el texto manda y la viñeta representa el párrafo que toca. */
export default function LectorHilo({ lectura, onAbrir }: LectorHiloProps) {
  const { Vineta, bloques } = lectura;
  const hilo = hiloDePieza(lectura.id)!;
  const pieza = getPiezaHilo(lectura.id)!;
  const siguiente = hilo.piezas[(hilo.piezas.indexOf(pieza) + 1) % hilo.piezas.length]!;
  const cruce = pieza.cruce && getPiezaHilo(pieza.cruce.pieza);
  const hiloCruce = pieza.cruce && hiloDePieza(pieza.cruce.pieza);

  const textoRef = useRef<HTMLDivElement>(null);
  const finalRef = useRef<HTMLElement>(null);
  const [paso, setPaso] = useState(0);
  const [progreso, setProgreso] = useState(0);
  const [seguido, setSeguido] = useState(false);
  const [respuesta, setRespuesta] = useState<string | null>(null);
  const elegida = lectura.respuestas.find((r) => r.id === respuesta);

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    trackPortalEvent('reader_open', { pieceId: lectura.id, meta: { mode: 'hilo' } });
    const fin = new IntersectionObserver(([e]) => {
      if (!e?.isIntersecting) return;
      fin.disconnect();
      trackPortalEvent('reader_complete', { pieceId: lectura.id, meta: { mode: 'hilo' } });
    }, { threshold: 0.3 });
    if (finalRef.current) fin.observe(finalRef.current);
    return () => fin.disconnect();
  }, [lectura.id]);

  useEffect(() => {
    let raf = 0;
    const medir = () => {
      raf = 0;
      const texto = textoRef.current;
      if (!texto) return;
      // En móvil la viñeta tapa la parte de arriba: la línea de lectura baja con ella.
      const linea = window.innerHeight * (window.matchMedia('(min-width: 1024px)').matches ? 0.58 : 0.74);
      const bloques = Array.from(texto.querySelectorAll<HTMLElement>('[data-paso]'));
      setPaso(Math.max(0, bloques.filter((b) => b.getBoundingClientRect().top <= linea).length - 1));
      const caja = texto.getBoundingClientRect();
      const recorrido = caja.height - window.innerHeight;
      setProgreso(Math.min(1, Math.max(0, recorrido > 0 ? (72 - caja.top) / (recorrido + 72) : 1)));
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
  }, [seguido]);

  return (
    <article className={`lector hilo-${hilo.id}${seguido ? ' lector-seguido' : ''}${lectura.largo ? ' lector-largo' : ''}`}>
      <div className="lector-cuerpo">
        <div className="lector-escena">
          <header>
            <div className="lector-barra">
              <Link to={`/delirios?hilo=${hilo.id}`}>← {hilo.nombre}</Link>
              <button type="button" aria-pressed={seguido} onClick={() => setSeguido(!seguido)}>
                {seguido ? 'Con viñeta' : 'Texto seguido'}
              </button>
            </div>
            <h1 className="hilo-voz">{lectura.titulo}</h1>
            <p>{lectura.entradilla}</p>
          </header>
          {!seguido && <Vineta paso={bloques[paso]?.escena ?? lectura.escenaFinal} respuesta={respuesta} />}
        </div>

        <div className="lector-hebra" aria-hidden="true">
          <svg viewBox="0 0 32 800" preserveAspectRatio="none">
            <path d={ONDA} />
            <path d={ONDA} className="lector-leido" style={{ clipPath: `inset(0 0 ${(1 - progreso) * 100}% 0)` }} />
          </svg>
          <i style={{ top: `${progreso * 100}%`, left: `${ondaX(progreso)}px` }} />
        </div>

        <div className="lector-texto" ref={textoRef}>
          {bloques.map((b, i) => (
            <div key={i} data-paso={i} className={i === paso ? 'leyendo' : undefined}>
              {b.titulo && <h2 className="hilo-voz">{b.titulo}</h2>}
              {b.texto && (b.cita ? <blockquote className="hilo-voz"><Texto>{b.texto}</Texto></blockquote> : <p><Texto>{b.texto}</Texto></p>)}
              {b.lista && <ul>{b.lista.map((l) => <li key={l}><Texto>{l}</Texto></li>)}</ul>}
            </div>
          ))}
          <div data-paso={bloques.length} className={`lector-pregunta${paso === bloques.length ? ' leyendo' : ''}`}>
            <h2 className="hilo-voz">{lectura.pregunta}</h2>
            <div>
              {lectura.respuestas.map((r) => (
                <button key={r.id} type="button" aria-pressed={r.id === respuesta} onClick={() => setRespuesta(r.id)}>
                  {r.texto}
                </button>
              ))}
            </div>
            <p aria-live="polite">{elegida?.replica}</p>
          </div>
        </div>
      </div>

      <section ref={finalRef} className="lector-final" aria-label="Seguir leyendo">
        <svg viewBox="0 0 930 640" preserveAspectRatio="none" aria-hidden="true">
          <path className={`hilo-${hilo.id}`} d="M0 270 C 200 220 330 390 480 310 C 620 240 520 160 470 220 C 420 290 600 360 760 220 S 900 190 930 190" />
          {hiloCruce && <path className={`hilo-${hiloCruce.id}`} d="M480 310 C 640 270 660 480 800 460 S 900 455 930 455" />}
        </svg>
        <p className="lector-remate hilo-voz">{pieza.remate}</p>
        <div className="lector-salidas">
          <button type="button" className={`hilo-${hilo.id}`} onClick={() => onAbrir(siguiente.id)}>
            <span>Sigue el hilo</span>
            <b className="hilo-voz">{siguiente.titulo}</b>
            <span>{siguiente.gancho}</span>
          </button>
          {cruce && hiloCruce && (
            <button type="button" className={`hilo-${hiloCruce.id}`} onClick={() => onAbrir(cruce.id)}>
              <span>O cambia de hilo</span>
              <b className="hilo-voz">{cruce.titulo}</b>
              <span>{pieza.cruce!.motivo}</span>
            </button>
          )}
        </div>
      </section>
    </article>
  );
}
