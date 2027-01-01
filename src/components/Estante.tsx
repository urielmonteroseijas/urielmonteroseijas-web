import type { ReactNode } from 'react';
import { allNovelas } from '../data/novelas';
import '../pages/portada.css';

export const EMPIEZA_POR = 'la-sota-de-corazones';

/** Cada título habla con la voz de su novela. */
const VOZ_TITULO: Record<string, string> = {
  'la-pequena-fenicia': 'titulo-guion',
  'siete-noches-en-el-castillo': 'titulo-psico',
  'la-bestia': 'titulo-bestia',
};

const novelas = [...allNovelas].sort(
  (a, b) => Number(b.slug === EMPIEZA_POR) - Number(a.slug === EMPIEZA_POR),
);

interface EstanteProps {
  id: string;
  titulo?: 'h1' | 'h2';
  className?: string;
  onElegir: (slug: string) => void;
  onShowRunner: () => void;
  accion: ReactNode;
}

/** «Las novelas»: punto 05 de la portada y portada de la página Novelas. Va dentro de `.portada`. */
export default function Estante({ id, titulo: Titulo = 'h2', className = '', onElegir, onShowRunner, accion }: EstanteProps) {
  return (
    <section id={id} className={`estante ${className}`} aria-labelledby="estante-titulo">
      <Titulo id="estante-titulo">Las novelas</Titulo>
      <p className="estante-intro">Las primeras páginas de todas se leen gratis aquí mismo.</p>
      <ul>
        {novelas.map((novela) => (
          <li key={novela.slug} className={novela.slug === EMPIEZA_POR ? 'estante-primera' : undefined}>
            <button type="button" onClick={() => onElegir(novela.slug)}>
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
        <button type="button" onClick={onShowRunner}>
          ShowRunner
        </button>
        : lo publico gratis en Internet y, si gusta y me dan dinero, lo termino…{' '}
        <span className="voz-psico">o no.</span>
      </p>
      {accion}
    </section>
  );
}
