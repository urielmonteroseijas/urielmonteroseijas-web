import { useEffect, useRef, useState } from 'react';
import Carta from './Carta';

interface Subtitulo {
  desde: number;
  hasta: number;
  texto: string;
  golpe: string;
}

// Texto provisional: pendiente de que Uriel lo escriba con su voz.
const SUBTITULOS: Subtitulo[] = [
  { desde: 0.5, hasta: 4.4, texto: 'Llegué a las dos. Nadie me pidió el nombre en la puerta.', golpe: 'Mala señal.' },
  { desde: 5, hasta: 8.8, texto: 'Tres hombres me miraron a la cara.', golpe: 'El cuarto miró a la puerta.' },
  { desde: 13.7, hasta: 99, texto: 'Ella guardaba un taburete', golpe: 'con el bolso.' },
];
const REMATE = 'No era para mí.';

type Estado = 'reproduciendo' | 'pausa' | 'final';

export default function EscenaApertura({ onLeer, onCables }: { onLeer: () => void; onCables: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [quieto] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [estado, setEstado] = useState<Estado>(quieto ? 'final' : 'pausa');
  const [linea, setLinea] = useState<Subtitulo | undefined>();

  useEffect(() => {
    if (quieto) return;
    // Si el navegador bloquea la reproducción automática, queda el botón «Ver la escena».
    videoRef.current?.play().catch(() => setEstado('pausa'));
  }, [quieto]);

  const actualizar = () => {
    const t = videoRef.current?.currentTime ?? 0;
    setLinea(SUBTITULOS.find((s) => t >= s.desde && t < s.hasta));
  };

  const pulsar = () => {
    const video = videoRef.current;
    if (!video) return;
    if (estado === 'reproduciendo') {
      video.pause();
      return;
    }
    if (estado === 'final') video.currentTime = 0;
    video.play().catch(() => setEstado('pausa'));
  };

  const final = estado === 'final';

  return (
    <section className="escena" aria-label="Presentación">
      <video
        ref={videoRef}
        className="escena-video"
        src="/videos/portada/la-isla.mp4"
        poster={quieto ? '/images/portada-final.webp' : '/images/portada-inicio.webp'}
        muted
        playsInline
        preload={quieto ? 'none' : 'auto'}
        onPlay={() => setEstado('reproduciendo')}
        onPause={() => setEstado((e) => (e === 'final' ? e : 'pausa'))}
        onEnded={() => setEstado('final')}
        onTimeUpdate={actualizar}
        aria-label="De noche, alguien entra en un club llamado La Isla, cruza la pista y llega a una barra donde una mujer está sentada junto a su bolso."
      />
      <div className="escena-sombra" aria-hidden="true" />

      <div className="escena-nombre">
        {/* Un nombre, tres voces: la canalla, la psicotrópica y la reflexiva. */}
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
        <h1>
          <span className="voz-canalla">Uriel</span> <span className="voz-psico">Montero</span>{' '}
          <span className="voz-reflexiva">Seijas</span>
        </h1>
        <p className="escena-oficio">
          Escritor <span>y</span> <b>guionista</b>
        </p>
      </div>

      <div className="escena-pie">
        <p className={`escena-subtitulo ${final ? 'escena-remate' : ''}`}>
          {final ? (
            <strong>{REMATE}</strong>
          ) : (
            linea && (
              <span key={linea.desde}>
                {linea.texto} <strong>{linea.golpe}</strong>
              </span>
            )
          )}
        </p>
        <div className="escena-acciones">
          <Carta onClick={onLeer}>Empieza a leer</Carta>
          <button
            type="button"
            className="enlace-ronda"
            onClick={pulsar}
            title={estado === 'reproduciendo' ? 'Pausar la escena' : 'Reproducir la escena'}
          >
            {estado === 'reproduciendo' ? 'Que nadie se mueva' : final && !quieto ? 'Otra ronda' : 'Entrar en La Isla'}
          </button>
          <button type="button" className="enlace-cable" onClick={onCables}>
            Ver los cables
            <svg viewBox="0 0 170 22" aria-hidden="true">
              <path d="M0 6c22 0 24 12 46 12S74 5 96 7s20 9 44 6" />
              <path className="enchufe" d="M140 7h9a6 6 0 0 1 0 12h-9zM155 10h9M155 16h9" />
            </svg>
          </button>
          <p className="escena-aviso">Generado con IA. Por si no te habías dado cuenta.</p>
        </div>
      </div>
    </section>
  );
}
