import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Carta from '../components/Carta';
import EscenaApertura from '../components/EscenaApertura';
import SectionRailNav, { type RailSection } from '../components/SectionRailNav';
import ContactModal from '../components/ContactModal';
import ContentReaderModal from '../components/reader/ContentReaderModal';
import { allNovelas } from '../data/novelas';
import { ACTIVE_SOCIAL_PROFILES, CONTACT_EMAIL, SITE_NAME } from '../data/siteConfig';
import { usePageMeta } from '../hooks/usePageMeta';
import { useReaderPieceParam } from '../hooks/useReaderPieceParam';
import './portada.css';

const EMPIEZA_POR = 'la-sota-de-corazones';
/** Cada título habla con la voz de su novela. */
const VOZ_TITULO: Record<string, string> = {
  'la-pequena-fenicia': 'titulo-guion',
  'siete-noches-en-el-castillo': 'titulo-psico',
  'la-bestia': 'titulo-bestia',
};
const DIARIO = '—Me han seguido. Ordene regresar a las tropas, no saben el peligro al que se enfrentan. Están aquí.';

const PORTADA_SECTIONS: RailSection[] = [
  {
    id: 'portada-mesa',
    index: '01',
    label: 'La mesa del autor',
    subtitle: 'Desnudado 35mm → 3D → Papel',
    thumb: '/images/mesa-autor/mesa-35mm.webp',
  },
  {
    id: 'portada-canalla',
    index: '02',
    label: 'Boke Noir a pleno sol',
    subtitle: 'La Sota de Corazones',
    thumb: '/images/sota-corazones.webp',
  },
  {
    id: 'portada-castillo',
    index: '03',
    label: 'Terror en el frente',
    subtitle: 'Siete noches en el castillo',
    thumb: '/images/siete-noches.webp',
  },
  {
    id: 'portada-reflexivo',
    index: '04',
    label: 'Criterio propio',
    subtitle: 'Ensayo «¿Útil para quién?»',
  },
  {
    id: 'portada-novelas',
    index: '05',
    label: 'Las novelas',
    subtitle: '4 publicadas + piloto abierto',
    thumb: '/images/pequena-fenicia.webp',
  },
  {
    id: 'portada-firma',
    index: '06',
    label: 'Firma y contacto',
    subtitle: 'Novelas, guiones y coartadas',
    thumb: '/images/autor.webp',
  },
];

/** El texto se descompone palabra a palabra mientras está en pantalla. */
function DiarioMuller() {
  const ref = useRef<HTMLParagraphElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.6 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <p ref={ref} className={`diario ${visible ? 'diario-mal' : ''}`}>
      <span className="sr-only">{DIARIO}</span>
      <span aria-hidden="true">
        {DIARIO.split(' ').map((palabra, i) => (
          <span
            key={i}
            className="diario-palabra"
            style={
              {
                '--giro': `${((i * 37) % 19) - 9}deg`,
                '--caida': `${((i * 53) % 25) - 6}px`,
                '--retraso': `${1.6 + ((i * 29) % 17) * 0.18}s`,
              } as React.CSSProperties
            }
          >
            {palabra}{' '}
          </span>
        ))}
      </span>
    </p>
  );
}

/** Está apoyada ahí. Nadie la comenta. */
function Tabla() {
  return (
    <svg className="tabla" viewBox="0 0 90 330" aria-hidden="true">
      <path d="M45 3C70 40 84 105 84 175c0 66-13 118-24 148-9 5-21 5-30 0C19 293 6 241 6 175 6 105 20 40 45 3Z" fill="#b3261e" />
      <path d="M45 3v322" stroke="#7d1712" strokeWidth="2.5" />
      <path d="M9 135c22 9 50 9 72 0M8 152c23 9 51 9 74 0" stroke="#ead9c0" strokeWidth="5" fill="none" />
      <path d="M22 232l13 9-7 15M66 66l-9 13 10 9M60 283l-12 5" stroke="#d98a7f" strokeWidth="3" fill="none" />
      <ellipse cx="62" cy="215" rx="10" ry="17" fill="#c5493f" />
    </svg>
  );
}

export default function Portada() {
  usePageMeta(
    'Uriel Montero Seijas · Escritor, guionista y showrunner',
    'Novela negra, terror y otras formas de matar gente sin pisar la cárcel. Novelas, guiones y pilotos abiertos de Uriel Montero Seijas.',
  );
  const { activePiece, openPiece, switchPiece, closePiece } = useReaderPieceParam();
  const [contactOpen, setContactOpen] = useState(false);

  const novelas = [...allNovelas].sort(
    (a, b) => Number(b.slug === EMPIEZA_POR) - Number(a.slug === EMPIEZA_POR),
  );

  return (
    <div className="portada">
      <SectionRailNav sections={PORTADA_SECTIONS} />
      <EscenaApertura onLeer={() => openPiece(EMPIEZA_POR)} onAbrirPieza={openPiece} />

      <section id="portada-canalla" className="canalla" aria-labelledby="canalla-titulo">
        <div className="canalla-texto">
          <h2 id="canalla-titulo"><em>¿Me afeito?</em> Las fuerzas del orden no merecen tanta atención.</h2>
          <p>
            Son las cinco menos cuarto de la mañana, hay un cadáver en el acantilado y el comisario pide un detective.
            Le ha tocado este.
          </p>
          <Carta onClick={() => openPiece('la-sota-de-corazones')}>Leer La Sota de Corazones</Carta>
        </div>
        <img src="/images/sota-corazones.webp" alt="Portada de La Sota de Corazones" loading="lazy" width={1024} height={1536} />
      </section>

      <section id="portada-castillo" className="psico" aria-labelledby="psico-titulo">
        <DiarioMuller />
        <h2 id="psico-titulo">Huid de este lugar, las bestias llegarán pronto.</h2>
        <button type="button" onClick={() => openPiece('siete-noches-en-el-castillo')}>
          Abrir el diario de Siete noches en el castillo
        </button>
      </section>

      <section id="portada-reflexivo" className="reflexivo" aria-labelledby="reflexivo-titulo">
        <div>
          <h2 id="reflexivo-titulo">En las últimas elecciones no voté.</h2>
          <p>
            Alguien podría preguntarme si me daba igual quién ganara. Qué va. También yo tenía mis preferencias, y
            precisamente por eso me costó quedarme en casa.
          </p>
          <button type="button" onClick={() => openPiece('util-para-quien')}>
            Seguir leyendo «¿Útil para quién?»
          </button>
        </div>
      </section>

      <section id="portada-novelas" className="estante" aria-labelledby="estante-titulo">
        <h2 id="estante-titulo">Las novelas</h2>
        <p className="estante-intro">Las primeras páginas de todas se leen gratis aquí mismo.</p>
        <ul>
          {novelas.map((novela) => (
            <li key={novela.slug} className={novela.slug === EMPIEZA_POR ? 'estante-primera' : undefined}>
              <button type="button" onClick={() => openPiece(novela.slug)}>
                <img src={novela.portada_url} alt="" loading="lazy" />
                <span className={`estante-nombre ${VOZ_TITULO[novela.slug] ?? 'titulo-canalla'}`}>
                  <span>{novela.titulo}</span>
                </span>
                {novela.estado !== 'publicada' && <span className="estante-piloto">Piloto abierto</span>}
                <span className="estante-frase">
                  {novela.slug === EMPIEZA_POR
                    ? 'Empieza por esta. Se entiende sin haber leído ninguna otra.'
                    : novela.frase_gancho.charAt(0) + (novela.frase_gancho === novela.frase_gancho.toUpperCase()
                      ? novela.frase_gancho.slice(1).toLowerCase()
                      : novela.frase_gancho.slice(1))}
                </span>
              </button>
            </li>
          ))}
        </ul>
        <p className="estante-nota">
          <span className="voz-canalla">Cuatro novelas</span> terminadas porque nos encerraron en pandemia y un piloto
          lanzado en modo{' '}
          <button type="button" onClick={() => openPiece('el-metodo-showrunner')}>
            ShowRunner
          </button>
          : lo publico gratis en Internet y, si gusta y me dan dinero, lo termino…{' '}
          <span className="voz-psico">o no.</span>
        </p>
        <Link to="/novelas" className="estante-comprar">Ver sinopsis y dónde comprarlas</Link>
      </section>

      <section id="portada-firma" className="firma" aria-labelledby="firma-titulo">
        <img src="/images/autor.webp" alt="Retrato ilustrado de Uriel Montero Seijas con camisa de flores" loading="lazy" width={768} height={1344} />
        <div>
          <h2 id="firma-titulo">
            Escribo <span className="voz-reflexiva">novelas,</span> <span className="voz-guion">guiones</span> y{' '}
            <span className="voz-canalla">coartadas.</span>
          </h2>
          <p>Novela negra, terror y otras formas de matar gente sin pisar la cárcel.</p>
          <div className="firma-acciones">
            <button type="button" onClick={() => setContactOpen(true)}>
              Escríbeme
            </button>
            <Link to="/autor">Más sobre mí</Link>
          </div>
        </div>
        <Tabla />
      </section>

      <footer className="pie">
        <p>
          © {new Date().getFullYear()} {SITE_NAME} · {CONTACT_EMAIL}
        </p>
        {ACTIVE_SOCIAL_PROFILES.length > 0 && (
          <p className="pie-redes">
            {ACTIVE_SOCIAL_PROFILES.map((perfil) => (
              <a key={perfil.id} href={perfil.url} target="_blank" rel="noopener noreferrer">
                {perfil.label}
              </a>
            ))}
          </p>
        )}
        <p>
          El progreso de lectura se guarda solo en tu navegador. Las visitas se cuentan de forma anónima, sin cookies.
        </p>
      </footer>

      <ContentReaderModal piece={activePiece} onClose={closePiece} onSelectPiece={switchPiece} />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}
