import type { ReactNode } from 'react';

/** Botón principal de la portada: una sota de corazones que se reparte al pasar por encima. */
export default function Carta({ onClick, children }: { onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" className="carta" onClick={onClick}>
      <span className="carta-cara">
        <span className="carta-indice" aria-hidden="true">
          J<br />♥
        </span>
        <span>{children}</span>
        <span className="carta-indice carta-vuelta" aria-hidden="true">
          J<br />♥
        </span>
      </span>
    </button>
  );
}
