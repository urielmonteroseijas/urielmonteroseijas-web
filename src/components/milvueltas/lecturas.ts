import type { ComponentType } from 'react';
import { DELIRIO_VIDA_ISSUE } from '../../data/deliriosReaderData';
import { getPiezaHilo } from '../../data/hilos';
import VinetaBruselas from './VinetaBruselas';

export interface VinetaProps {
  /** Párrafo que se está leyendo. */
  paso: number;
  /** Respuesta elegida en la pregunta final, si ya la hay. */
  respuesta: string | null;
}

export interface Lectura {
  id: string;
  titulo: string;
  entradilla: string;
  parrafos: string[];
  pregunta: string;
  respuestas: Array<{ id: string; texto: string; replica: string }>;
  Vineta: ComponentType<VinetaProps>;
}

const bruselas = DELIRIO_VIDA_ISSUE.pages[0]!;

/** Piezas que ya usan el lector nuevo. Las demás siguen abriéndose en la ventana de siempre. */
export const LECTURAS: Record<string, Lectura> = {
  'delirio-bruselas': {
    id: 'delirio-bruselas',
    titulo: getPiezaHilo('delirio-bruselas')!.titulo,
    entradilla: '¿Dónde va Vicente? Donde va la gente.',
    parrafos: [bruselas.lead ?? '', ...(bruselas.paragraphs ?? [])],
    pregunta: '¿Y tú? ¿Cartel o gabardina?',
    respuestas: [
      { id: 'gabardina', texto: 'Sigo a la gabardina', replica: 'Ya somos cincuenta y uno en el cuarto de escobas.' },
      { id: 'cartel', texto: 'Miro el cartel', replica: 'Dos segundos de cuello y ya estás recogiendo la maleta.' },
    ],
    Vineta: VinetaBruselas,
  },
};
