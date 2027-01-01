export type HiloId = 'los-demas' | 'cabeza-y-maquina' | 'el-oficio' | 'la-ficcion';

export interface PiezaHilo {
  id: string;
  titulo: string;
  gancho: string;
  /** Remate del autor para cerrar la lectura. */
  remate: string;
  /** Salida hacia otro hilo al terminar la pieza. */
  cruce?: { pieza: string; motivo: string };
}

export interface Hilo {
  id: HiloId;
  nombre: string;
  resumen: string;
  pregunta: string;
  piezas: PiezaHilo[];
}

export const HILOS: Hilo[] = [
  {
    id: 'los-demas',
    nombre: 'Los demás',
    resumen: 'Aeropuertos, patinetes, favores y siglas.',
    pregunta: '¿Por qué hacemos en grupo lo que a solas nos daría vergüenza?',
    piezas: [
      {
        id: 'delirio-bruselas',
        titulo: 'El aeropuerto de Bruselas',
        gancho: 'Cincuenta pasajeros, una gabardina y un cuarto de escobas.',
        remate: 'Equivocarse acompañado da menos vergüenza.',
        cruce: { pieza: 'delirio-cerebro-trilero', motivo: 'Seguir la nuca de delante también ahorra glucosa.' },
      },
      {
        id: 'delirio-patinete',
        titulo: 'El hombre del patinete',
        gancho: 'Se saltó el semáforo. La culpa, del que cruzaba.',
        remate: 'Nuestros errores siempre tienen contexto atenuante; los del vecino merecen prisión permanente.',
      },
      {
        id: 'delirio-tres-favores',
        titulo: 'La teoría de los 3 favores',
        gancho: 'El tercero ya te lo exigen con prisas.',
        remate: 'Haz el primero con gusto, mide el segundo y escapa antes del tercero.',
      },
      {
        id: 'el-dedo-acusador',
        titulo: 'El dedo acusador',
        gancho: 'Quien menos hace vigila tu descanso.',
        remate: 'En cuanto el grupo acepta esa vara torcida, todo el mundo deja de crear para dedicarse a cubrirse.',
      },
      {
        id: 'util-para-quien',
        titulo: '¿Útil para quién?',
        gancho: 'Cambia las siglas del titular y vuelve a leerlo.',
        remate: 'Si he descubierto un defecto, más me vale recordar que ya estaba ahí cuando las llaves las tenían los míos.',
      },
    ],
  },
  {
    id: 'cabeza-y-maquina',
    nombre: 'La cabeza y la máquina',
    resumen: 'Coartadas, glucosa y chips educados.',
    pregunta: '¿Quién engaña antes, el cerebro o el chip?',
    piezas: [
      {
        id: 'delirio-cerebro-trilero',
        titulo: 'El cerebro como trilero',
        gancho: 'No busca la verdad: fabrica coartadas baratas.',
        remate: 'Cambiar de idea consume energía; inventar una coartada brillante en dos décimas sale gratis.',
      },
      {
        id: 'delirio-quantum-core',
        titulo: 'Quantum Core',
        gancho: '¿Sufre la máquina o solo dice «por favor»?',
        remate: 'Proyectamos alma en cualquier pantalla que nos hable con educación.',
      },
      {
        id: 'delirio-sociedad-algoritmo',
        titulo: 'Sociedades en caja negra',
        gancho: 'Cuando discrepar empieza a tratarse como una avería.',
        remate: 'En una sociedad gobernada por promedios estadísticos, el pensamiento crítico siempre parecerá un error de compilación.',
      },
    ],
  },
  {
    id: 'el-oficio',
    nombre: 'El oficio',
    resumen: 'Escribir, acabar cosas y firmarlas.',
    pregunta: '¿Qué queda de un autor cuando producir no cuesta nada?',
    piezas: [
      {
        id: 'el-momento-lumiere',
        titulo: 'El Momento Lumière',
        gancho: 'Dejar de aplaudir el truco y rodar la película.',
        remate: 'La tecnología desaparece; lo que importa es la película.',
      },
      {
        id: 'las-dos-piramides',
        titulo: 'Las Dos Pirámides',
        gancho: 'Lo que un modelo no tiene: cuello para responder por su firma.',
        remate: 'Cuando producir cuesta cero, lo único valioso es quién da la cara cuando el puente se cae.',
      },
      {
        id: 'vibe-coding-con-cabeza',
        titulo: 'Vibe coding con cabeza',
        gancho: 'Una maravilla, hasta que revienta un domingo de madrugada.',
        remate: 'El agente es un acelerador de titanio. El volante sigue siendo tuyo.',
      },
      {
        id: 'manifiesto-anti-hype',
        titulo: 'Manifiesto anti‑hype',
        gancho: 'Menos loros cada martes y más horas de prueba.',
        remate: 'Más obra y menos ruido.',
      },
      {
        id: 'el-metodo-showrunner',
        titulo: 'El método ShowRunner',
        gancho: 'Solo acabé novelas en pandemia.',
        remate: 'Ruedas el episodio piloto, lo sacas en abierto y miras quién se queda sentado en la butaca.',
      },
      {
        id: 'las-heridas-y-el-alcohol',
        titulo: 'Las heridas bañadas en alcohol nunca sanan',
        gancho: 'Por qué mis personajes piden infusión.',
        remate: 'Sin heridas es difícil contar algo que valga la pena, pero tienes que curarlas.',
      },
    ],
  },
  {
    id: 'la-ficcion',
    nombre: 'La ficción me miente',
    resumen: 'Terminator, detectives y tés con cadáver.',
    pregunta: '¿Qué nos cuentan de verdad cuando apagas la banda sonora?',
    piezas: [
      {
        id: 'delirio-terminator',
        titulo: 'Terminator',
        gancho: 'El indigente que inventó una guerra para ligar.',
        remate: 'Kyle Reese merece una cátedra de picardía.',
      },
      {
        id: 'delirio-detective',
        titulo: 'El detective alcohólico inmortal',
        gancho: 'Lo suspenden de sueldo y gana superpoderes.',
        remate: 'En un juzgado real no pasa del torno de entrada de la comisaría a las cuatro de la tarde.',
        cruce: { pieza: 'las-heridas-y-el-alcohol', motivo: 'Los míos piden infusión.' },
      },
      {
        id: 'delirio-christie',
        titulo: 'Un forense en el salón de Agatha Christie',
        gancho: 'Doce sospechosos tomando té y ni una huella.',
        remate: 'Con un hisopo de laboratorio y la antena del móvil se nos quedaba Agatha Christie en folleto.',
      },
    ],
  },
];

export const TOTAL_PIEZAS = HILOS.reduce((n, h) => n + h.piezas.length, 0);

export function hiloDePieza(pieza: string | null | undefined): Hilo | undefined {
  return HILOS.find((h) => h.piezas.some((p) => p.id === pieza));
}

export function getPiezaHilo(pieza: string): PiezaHilo | undefined {
  return hiloDePieza(pieza)?.piezas.find((p) => p.id === pieza);
}

/** Los enlaces antiguos (`?col=`) llevan al hilo que heredó esas piezas. */
const COLECCIONES: Record<string, HiloId> = {
  'mi-vida': 'los-demas',
  scifi: 'cabeza-y-maquina',
  'mil-vueltas': 'cabeza-y-maquina',
  quantum: 'cabeza-y-maquina',
  criticas: 'la-ficcion',
  autopsias: 'la-ficcion',
  cine: 'la-ficcion',
  ficcion: 'la-ficcion',
};

export function hiloDeParametros(params: URLSearchParams): HiloId | undefined {
  const hilo = HILOS.find((h) => h.id === params.get('hilo'))?.id;
  return hilo ?? hiloDePieza(params.get('ver') ?? params.get('pieza'))?.id ?? COLECCIONES[params.get('col')?.toLowerCase() ?? ''];
}
