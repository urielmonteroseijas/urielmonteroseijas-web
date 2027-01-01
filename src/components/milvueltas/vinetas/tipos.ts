import type { ComponentType } from 'react';

export interface VinetaProps {
  /** Escena que toca según el párrafo que se está leyendo. */
  paso: number;
  /** Respuesta elegida en la pregunta final, si ya la hay. */
  respuesta: string | null;
}

export type Vineta = ComponentType<VinetaProps>;
