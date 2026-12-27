import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Carta from './Carta';

interface EscenaAperturaProps {
  onLeer: () => void;
  onAbrirPieza: (pieceId: string) => void;
}

type HitoId = 'inicio' | 'infusion' | 'portatil' | 'reloj-sol' | 'camisa' | 'papel';

interface HitoMesa {
  id: Exclude<HitoId, 'inicio' | 'papel'>;
  etiqueta: string;
  scrollTarget: number;
  xPct: number;
  yPct: number;
  acento: 'sol' | 'cian' | 'coral';
  frase: string;
  contexto: string;
  accionTexto: string;
  accionTipo: 'pieza' | 'ruta';
  destino: string;
  alineacionTarjeta: 'izquierda' | 'derecha';
}

const HITOS_OBJETOS: HitoMesa[] = [
  {
    id: 'infusion',
    etiqueta: 'La infusión',
    scrollTarget: 0.23,
    xPct: 19.94,
    yPct: 76.89,
    acento: 'sol',
    frase: '«Las heridas bañadas en alcohol nunca sanan.»',
    contexto:
      'En mis novelas algún personaje clave siempre prefiere una infusión al whisky. Sin cicatrices cuesta escribir algo que importe, pero si no las curas —y aprendes a reírte de tus desgracias— solo entras en un bucle de tristeza.',
    accionTexto: 'Leer «Las heridas y el alcohol»',
    accionTipo: 'pieza',
    destino: 'las-heridas-y-el-alcohol',
    alineacionTarjeta: 'izquierda',
  },
  {
    id: 'portatil',
    etiqueta: 'El portátil',
    scrollTarget: 0.42,
    xPct: 42.62,
    yPct: 55.38,
    acento: 'cian',
    frase: '«Usar IA no es pulsar "Escribe una novela" y desentenderte.»',
    contexto:
      'Estás viendo cómo se desnuda esta misma escena: primero construyo la mesa, la luz y la cámara en 3D; después la IA revela la textura de 35mm. Ayuda de mil formas, pero la mirada y el mérito siguen siendo oficio humano.',
    accionTexto: 'Entrar en Mil Vueltas',
    accionTipo: 'ruta',
    destino: '/delirios?col=mil-vueltas',
    alineacionTarjeta: 'izquierda',
  },
  {
    id: 'reloj-sol',
    etiqueta: 'Oro y pleno sol',
    scrollTarget: 0.61,
    xPct: 33.68,
    yPct: 80.55,
    acento: 'sol',
    frase:
      '«En Hollywood los detectives no cobran horas extras; en Boke Noir, si te descuidas se quedan con el reloj de oro de tu abuelo.»',
    contexto:
      'Boke Noir: crimen a plena luz del día acompañado de un comentario sarcástico. Donde el noir clásico usa callejones oscuros, aquí el sol refleja la impunidad; si esto no es noir de autor, no sé qué lo será.',
    accionTexto: 'Leer Las Reglas de la Noche',
    accionTipo: 'pieza',
    destino: 'las-reglas-de-la-noche',
    alineacionTarjeta: 'izquierda',
  },
  {
    id: 'camisa',
    etiqueta: 'La hawaiana',
    scrollTarget: 0.78,
    xPct: 82.8,
    yPct: 64.5,
    acento: 'coral',
    frase: '«Vestir de colores vivos cuando lo fácil sería vestirse de luto.»',
    contexto:
      'Un médico advirtió a un conocido de mi padre que vestir de negro tras perder a un hijo lo estaba enfermando. Cuando falleció mi madre, mi padre recordó aquella historia y llenó el armario de camisas hawaianas.',
    accionTexto: 'Conocer al autor',
    accionTipo: 'ruta',
    destino: '/autor',
    alineacionTarjeta: 'izquierda',
  },
];

const PARADAS_RIEL: Array<{ id: HitoId; label: string; target: number }> = [
  { id: 'inicio', label: 'Mesa 35mm', target: 0 },
  { id: 'infusion', label: 'La infusión', target: 0.23 },
  { id: 'portatil', label: 'El portátil', target: 0.42 },
  { id: 'reloj-sol', label: 'Oro y pleno sol', target: 0.61 },
  { id: 'camisa', label: 'La hawaiana', target: 0.78 },
  { id: 'papel', label: 'El papel', target: 0.94 },
];

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function rangeProgress(p: number, start: number, end: number): number {
  if (end <= start) return p >= end ? 1 : 0;
  return clamp01((p - start) / (end - start));
}

function resolveActiveHito(p: number): HitoId {
  if (p < 0.13) return 'inicio';
  if (p < 0.33) return 'infusion';
  if (p < 0.51) return 'portatil';
  if (p < 0.69) return 'reloj-sol';
  if (p < 0.86) return 'camisa';
  return 'papel';
}

export default function EscenaApertura({ onLeer, onAbrirPieza }: EscenaAperturaProps) {
  const trackRef = useRef<HTMLElement>(null);
  const [quieto] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [progress, setProgress] = useState(0);
  const [manualStop, setManualStop] = useState<HitoId>('inicio');

  useEffect(() => {
    if (quieto) return;
    let rafId = 0;

    const measure = () => {
      rafId = 0;
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const next = clamp01(-rect.top / scrollable);
      setProgress((prev) => (Math.abs(prev - next) > 0.0008 ? next : prev));
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('scroll', onScroll, { capture: true, passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('scroll', onScroll, true);
      window.removeEventListener('resize', onScroll);
    };
  }, [quieto]);

  const effectiveProgress = quieto
    ? (PARADAS_RIEL.find((s) => s.id === manualStop)?.target ?? 0)
    : progress;

  const hitoActivo = resolveActiveHito(effectiveProgress);
  const objetoActivo = HITOS_OBJETOS.find((h) => h.id === hitoActivo);

  const irAParada = (target: number, id?: HitoId) => {
    if (quieto && id) {
      setManualStop(id);
      return;
    }
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pageTop = (window.scrollY || document.documentElement.scrollTop || 0) + rect.top;
    const scrollable = Math.max(1, rect.height - window.innerHeight);
    window.scrollTo({
      top: pageTop + scrollable * target,
      behavior: 'smooth',
    });
  };

  // Cortinilla 1: Pela la fotografía 35mm (de izquierda a derecha) entre p=0.11 y p=0.49 dejando ver Maqueta 3D
  const peel35 = rangeProgress(effectiveProgress, 0.11, 0.49);
  const cut35Top = -8 + peel35 * 116;
  const cut35Bottom = cut35Top - 10;
  const clip35mm =
    peel35 <= 0.001
      ? 'none'
      : peel35 >= 0.999
        ? 'polygon(100% 0%, 100% 0%, 100% 100%, 100% 100%)'
        : `polygon(${cut35Top.toFixed(2)}% 0%, 100% 0%, 100% 100%, ${cut35Bottom.toFixed(2)}% 100%)`;

  // Cortinilla 2: Pela la Maqueta 3D de arcilla entre p=0.46 y p=0.77 dejando ver el Esqueleto Wireframe
  const peelClay = rangeProgress(effectiveProgress, 0.46, 0.77);
  const cutClayTop = -8 + peelClay * 116;
  const cutClayBottom = cutClayTop - 10;
  const clipClay =
    peelClay <= 0.001
      ? 'none'
      : peelClay >= 0.999
        ? 'polygon(100% 0%, 100% 0%, 100% 100%, 100% 100%)'
        : `polygon(${cutClayTop.toFixed(2)}% 0%, 100% 0%, 100% 100%, ${cutClayBottom.toFixed(2)}% 100%)`;

  // En el hito de la camisa hawaiana (0.69–0.86), un halo cálido devuelve el color vivo a las flores dentro del wireframe
  const shirtBloom =
    hitoActivo === 'camisa'
      ? Math.min(
          rangeProgress(effectiveProgress, 0.68, 0.73),
          1 - rangeProgress(effectiveProgress, 0.83, 0.87),
        )
      : 0;

  // En el tramo final (0.86–1.00), todo el andamiaje técnico se apaga para dejar únicamente el papel y la historia
  const paperFocus = rangeProgress(effectiveProgress, 0.85, 0.93);
  const highlightSweep = rangeProgress(effectiveProgress, 0.88, 0.97);

  // Opacidad del gran titular del autor al iniciar el desnudado
  const heroTitleOpacity = 1 - rangeProgress(effectiveProgress, 0.08, 0.17);

  // Desplazamiento horizontal suave en pantallas estrechas (móvil vertical) para centrar el objeto activo sin bordes vacíos
  const mobileFocusPct =
    hitoActivo === 'infusion'
      ? 20
      : hitoActivo === 'portatil'
        ? 43
        : hitoActivo === 'reloj-sol'
          ? 42
          : hitoActivo === 'camisa'
            ? 83
            : 50;

  const estadoCapaTexto =
    effectiveProgress < 0.13
      ? 'Cine 35mm'
      : effectiveProgress < 0.49
        ? '35mm → Maqueta 3D'
        : effectiveProgress < 0.77
          ? 'Maqueta 3D → Malla wireframe'
          : effectiveProgress < 0.86
            ? 'Esqueleto 3D'
            : 'El papel desnudo';

  return (
    <section
      id="portada-mesa"
      ref={trackRef}
      data-portada-hero="true"
      className={`mesa-recorrido ${quieto ? 'mesa-recorrido-quieto' : ''}`}
      aria-label="La mesa de Uriel Montero Seijas"
    >
      <div className="mesa-sticky">
        {/* Lienzo 16:9 bloqueado al píxel donde conviven las 3 capas de Blender/35mm y los trazos SVG */}
        <div
          className="mesa-lienzo-wrap"
          style={{ '--foco-pct': mobileFocusPct } as React.CSSProperties}
        >
          <div
            className="mesa-lienzo"
            style={{
              opacity: 1 - paperFocus * 0.74,
              transform: `scale(${(1 + effectiveProgress * 0.035).toFixed(4)})`,
            }}
          >
            {/* Capa 3 (Fondo): Esqueleto Wireframe 3D de Blender */}
            <img
              src="/images/mesa-autor/mesa-3d-wire.webp"
              alt=""
              aria-hidden="true"
              className="mesa-capa"
              decoding="async"
            />

            {/* Capa 2 (Intermedia): Maqueta 3D de arcilla con iluminación volumétrica de Blender */}
            <img
              src="/images/mesa-autor/mesa-3d-clay.webp"
              alt=""
              aria-hidden="true"
              className="mesa-capa"
              style={{ clipPath: clipClay }}
              decoding="async"
            />

            {/* Capa 1 (Superior): Fotografía cinematográfica revelada en 35mm */}
            <img
              src="/images/mesa-autor/mesa-35mm.webp"
              alt="Escritorio nocturno de Uriel Montero Seijas: una taza de infusión humeante, un reloj de oro, un ordenador portátil abierto, gafas de sol y el naipe J de corazones sobre un manuscrito corregido en rojo, y una camisa hawaiana en el respaldo de la silla."
              className="mesa-capa"
              style={{ clipPath: clip35mm }}
            />

            {/* Ventana emocional en color 35mm sobre la camisa hawaiana cuando el resto de la mesa está en wireframe */}
            {shirtBloom > 0.01 && (
              <img
                src="/images/mesa-autor/mesa-35mm.webp"
                alt=""
                aria-hidden="true"
                className="mesa-capa"
                style={{
                  opacity: shirtBloom,
                  clipPath: 'circle(20.5% at 83% 68.5%)',
                }}
              />
            )}

            {/* Superposición vectorial 1920x1080 alineada exactamente con la cámara de Blender */}
            <svg
              className="mesa-svg"
              viewBox="0 0 1920 1080"
              aria-hidden="true"
            >
              {/* Vapor vivo subiendo de la taza de infusión mientras se ve la capa 35mm */}
              {peel35 < 0.35 && !quieto && (
                <g
                  className="mesa-vapor"
                  style={{ opacity: (1 - peel35 * 2.8) * 0.62 }}
                >
                  <path d="M370 774c-10-26 12-48-2-76s14-46 4-72" />
                  <path d="M394 780c10-24-10-44 4-70s-8-44 6-68" />
                </g>
              )}

              {/* Cotas técnicas de dirección (cono de luz de la lámpara) visibles durante la fase de Maqueta 3D */}
              {peel35 > 0.08 && paperFocus < 0.5 && (
                <g
                  className="mesa-cotas-luz"
                  style={{
                    opacity:
                      Math.min(rangeProgress(effectiveProgress, 0.12, 0.25), 1 - paperFocus) * 0.55,
                  }}
                >
                  <line x1="592" y1="526" x2="383" y2="830" />
                  <line x1="612" y1="532" x2="955" y2="870" />
                  <circle cx="572" cy="517" r="14" />
                  <text x="530" y="476">
                    FOCO CLAVE · CÁMARA 35MM BLOQUEADA EN 3D
                  </text>
                </g>
              )}

              {/* Línea divisoria luminosa de la cortinilla 1 (35mm -> Maqueta 3D) */}
              {peel35 > 0.015 && peel35 < 0.985 && (
                <g className="mesa-costura mesa-costura-sol">
                  <line
                    x1={(cut35Top / 100) * 1920}
                    y1={0}
                    x2={(cut35Bottom / 100) * 1920}
                    y2={1080}
                  />
                </g>
              )}

              {/* Línea divisoria luminosa de la cortinilla 2 (Maqueta 3D -> Wireframe) */}
              {peelClay > 0.015 && peelClay < 0.985 && (
                <g className="mesa-costura mesa-costura-cian">
                  <line
                    x1={(cutClayTop / 100) * 1920}
                    y1={0}
                    x2={(cutClayBottom / 100) * 1920}
                    y2={1080}
                  />
                </g>
              )}

              {/* Trazos a mano rodeando el objeto protagonista de cada tramo del scroll */}
              {hitoActivo === 'infusion' && (
                <g key="svg-infusion" className="mesa-trazo mesa-trazo-sol">
                  <ellipse cx="383" cy="832" rx="96" ry="84" pathLength={1} />
                  <path d="M383 744 C 382 650, 404 565, 435 495" pathLength={1} />
                </g>
              )}

              {hitoActivo === 'portatil' && (
                <g key="svg-portatil" className="mesa-trazo mesa-trazo-cian">
                  <rect
                    x="635"
                    y="445"
                    width="366"
                    height="302"
                    rx="18"
                    transform="rotate(-3 818 596)"
                    pathLength={1}
                  />
                  <path d="M635 535 C 568 504, 512 478, 470 455" pathLength={1} />
                </g>
              )}

              {hitoActivo === 'reloj-sol' && (
                <g key="svg-reloj-sol" className="mesa-trazo mesa-trazo-sol">
                  <ellipse cx="647" cy="870" rx="74" ry="86" pathLength={1} />
                  <ellipse cx="955" cy="872" rx="174" ry="122" pathLength={1} />
                  <path d="M721 856 C 745 836, 762 836, 782 856" pathLength={1} />
                  <path d="M647 782 C 618 680, 560 575, 505 495" pathLength={1} />
                </g>
              )}

              {hitoActivo === 'camisa' && (
                <g key="svg-camisa" className="mesa-trazo mesa-trazo-coral">
                  <ellipse cx="1592" cy="735" rx="255" ry="285" pathLength={1} />
                  <path d="M1338 665 C 1185 595, 1020 530, 865 480" pathLength={1} />
                </g>
              )}
            </svg>

            {/* Puntos interactivos sobre los objetos reales de la mesa para saltar a cualquiera con un clic */}
            {paperFocus < 0.45 && (
              <div className="mesa-hotspots">
                {HITOS_OBJETOS.map((item) => {
                  const activo = hitoActivo === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => irAParada(item.scrollTarget, item.id)}
                      className={`mesa-pin mesa-pin-${item.acento} ${activo ? 'mesa-pin-activo' : ''}`}
                      style={{ left: `${item.xPct}%`, top: `${item.yPct}%` }}
                      aria-label={`Inspeccionar ${item.etiqueta}`}
                    >
                      <span className="mesa-pin-punto" />
                      <span className="mesa-pin-texto">{item.etiqueta}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        <div className="escena-sombra mesa-sombra" aria-hidden="true" />

        {/* Filtro SVG de distorsión orgánica para la palabra Montero */}
        <svg width="0" height="0" className="absolute" aria-hidden="true">
          <filter id="mal-viaje" x="-5%" y="-15%" width="110%" height="130%">
            <feTurbulence type="fractalNoise" baseFrequency=".014 .034" numOctaves="1" seed="7" />
            <feDisplacementMap in="SourceGraphic" scale="15" xChannelSelector="R" yChannelSelector="G">
              {!quieto && (
                <animate
                  attributeName="scale"
                  values="0;0;38;8;46;12;26;15"
                  keyTimes="0;.3;.42;.5;.6;.74;.86;1"
                  dur="7s"
                  repeatCount="1"
                />
              )}
            </feDisplacementMap>
          </filter>
        </svg>

        {/* Estado 0 (0% scroll): Titular monumental del autor sobre el tercio superior despejado */}
        <div
          className="escena-nombre mesa-titular"
          style={{
            opacity: heroTitleOpacity,
            transform: `translateY(${(-rangeProgress(effectiveProgress, 0.06, 0.18) * 26).toFixed(1)}px)`,
            pointerEvents: heroTitleOpacity < 0.15 ? 'none' : 'auto',
          }}
        >
          <h1>
            <span className="voz-canalla">Uriel</span> <span className="voz-psico">Montero</span>{' '}
            <span className="voz-reflexiva">Seijas</span>
          </h1>
          <div className="mesa-subcabecera">
            <p className="escena-oficio">
              Escritor, <b>guionista</b> <span>y</span>{' '}
              <button
                type="button"
                onClick={() => onAbrirPieza('el-metodo-showrunner')}
                className="oficio-showrunner"
                title="Por qué llamo a esto modo ShowRunner"
              >
                showrunner
              </button>
            </p>
            <button
              type="button"
              onClick={() => irAParada(0.23, 'infusion')}
              className="mesa-tirar-cable"
            >
              <span>Desliza para desnudar la mesa ↓</span>
            </button>
          </div>
        </div>

        {/* Hitos 1 a 4: Ficha narrativa contextual de cada objeto mientras la mesa se desnuda */}
        {objetoActivo && (
          <article
            key={objetoActivo.id}
            className={`mesa-ficha mesa-ficha-${objetoActivo.acento} mesa-ficha-${objetoActivo.alineacionTarjeta}`}
            aria-live="polite"
          >
            <p className="mesa-ficha-capa">
              {objetoActivo.etiqueta} · <span>{estadoCapaTexto}</span>
            </p>
            <h2 className="mesa-ficha-frase">{objetoActivo.frase}</h2>
            <p className="mesa-ficha-contexto">{objetoActivo.contexto}</p>
            <div className="mesa-ficha-accion">
              {objetoActivo.accionTipo === 'pieza' ? (
                <button
                  type="button"
                  onClick={() => onAbrirPieza(objetoActivo.destino)}
                  className="mesa-cta"
                >
                  <span>{objetoActivo.accionTexto}</span>
                  <span aria-hidden="true">→</span>
                </button>
              ) : (
                <Link to={objetoActivo.destino} className="mesa-cta">
                  <span>{objetoActivo.accionTexto}</span>
                  <span aria-hidden="true">→</span>
                </Link>
              )}
            </div>
          </article>
        )}

        {/* Hito 5 (Tramo final 86%–100%): Desaparece toda la técnica y queda solo el papel con la frase */}
        {hitoActivo === 'papel' && (
          <div
            className="mesa-papel-final"
            style={{
              opacity: rangeProgress(effectiveProgress, 0.86, 0.92),
              transform: `translateY(${((1 - rangeProgress(effectiveProgress, 0.86, 0.92)) * 18).toFixed(1)}px)`,
            }}
          >
            <div className="mesa-folio">
              <p className="mesa-folio-frase">
                Antes de la cámara, del 3D y de los algoritmos siempre hay lo mismo:{' '}
                <mark
                  style={{
                    backgroundSize: `${(highlightSweep * 100).toFixed(1)}% 42%`,
                  }}
                >
                  una buena historia escrita a pulso.
                </mark>
              </p>
              <p className="mesa-folio-sub">
                Todo lo demás es ferretería. Debajo tienes las cinco novelas abiertas por su primera página.
              </p>
              <div className="mesa-folio-acciones">
                <Carta onClick={onLeer}>Empieza a leer</Carta>
              </div>
            </div>
          </div>
        )}

        {/* Franja inferior: Riel limpio de progreso por los objetos */}
        <div className="mesa-pie">
          {/* Acompaña a la imagen y se retira en el papel, que es lo único escrito a pulso */}
          <p className="mesa-aviso" style={{ visibility: hitoActivo === 'papel' ? 'hidden' : 'visible' }}>
            Generado con IA. Por si no te habías dado cuenta.
          </p>
          <div className="mesa-riel" role="tablist" aria-label="Recorrido por la mesa del autor">
            <div className="mesa-riel-barra" aria-hidden="true">
              <span style={{ transform: `scaleX(${effectiveProgress.toFixed(4)})` }} />
            </div>
            <div className="mesa-riel-paradas">
              {PARADAS_RIEL.map((parada) => {
                const activa = hitoActivo === parada.id;
                return (
                  <button
                    key={parada.id}
                    type="button"
                    role="tab"
                    aria-selected={activa}
                    onClick={() => irAParada(parada.target, parada.id)}
                    className={`mesa-riel-item ${activa ? 'mesa-riel-item-activo' : ''}`}
                  >
                    {parada.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
