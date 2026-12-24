import { useEffect, useRef, useState } from 'react';

interface Subtitulo {
  desde: number;
  hasta: number;
  texto: string;
}

// Texto provisional: pendiente de que Uriel lo escriba con su voz.
const SUBTITULOS: Subtitulo[] = [
  { desde: 0.5, hasta: 4.4, texto: 'Llegué a las dos. Nadie me pidió el nombre en la puerta. Mala señal.' },
  { desde: 5, hasta: 8.8, texto: 'Tres hombres me miraron a la cara. El cuarto miró a la puerta.' },
  { desde: 13.7, hasta: 99, texto: 'Ella guardaba un taburete con el bolso.' },
];
const REMATE = 'No era para mí.';

type Estado = 'reproduciendo' | 'pausa' | 'final';

export default function EscenaApertura({ onLeer, onCables }: { onLeer: () => void; onCables: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [quieto] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [estado, setEstado] = useState<Estado>(quieto ? 'final' : 'pausa');
  const [texto, setTexto] = useState('');

  useEffect(() => {
    if (quieto) return;
    // Si el navegador bloquea la reproducción automática, queda el botón «Ver la escena».
    videoRef.current?.play().catch(() => setEstado('pausa'));
  }, [quieto]);

  const actualizar = () => {
    const t = videoRef.current?.currentTime ?? 0;
    setTexto(SUBTITULOS.find((s) => t >= s.desde && t < s.hasta)?.texto ?? '');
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
        <h1>
          Uriel <span>Montero Seijas</span>
        </h1>
        <p className="escena-oficio">Escritor y guionista</p>
      </div>

      <div className="escena-pie">
        <p className="escena-subtitulo">{final ? REMATE : texto}</p>
        <div className="escena-acciones">
          <button type="button" className="escena-leer" onClick={onLeer}>
            Empieza a leer
          </button>
          <button type="button" className="escena-enlace" onClick={pulsar}>
            {estado === 'reproduciendo' ? 'Pausa' : final ? (quieto ? 'Ver la escena' : 'Otra vez') : 'Ver la escena'}
          </button>
          <button type="button" className="escena-enlace" onClick={onCables}>
            Ver los cables
          </button>
          <p className="escena-aviso">Generado con IA. Por si no te habías dado cuenta.</p>
        </div>
      </div>
    </section>
  );
}
