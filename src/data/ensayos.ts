export interface EnsayoLargo {
  id: string;
  slug: string;
  num: string;
  title: string;
  subtitle: string;
  date: string;
  readTime: string;
  wordCount: string;
  lead: string;
  tags: string[];
  sections: Array<{
    id: string;
    heading: string;
    paragraphs: string[];
    quote?: string;
  }>;
  conclusion: string[];
}

export const ENSAYOS: EnsayoLargo[] = [
  {
    id: 'piramides',
    slug: 'las-dos-piramides',
    num: '01',
    title: 'LAS DOS PIRÁMIDES',
    subtitle: 'Talento, coste marginal nulo y la revalorización de la firma en la era de los modelos frontera',
    date: 'Octubre 2026',
    readTime: '8 min de lectura',
    wordCount: '2.150 palabras',
    lead: 'Durante décadas, el mérito y la técnica compartían una base ancha de esfuerzo repetitivo. Cuando la inteligencia artificial reduce a cero el coste de producir texto o código competente, el valor se desplaza radicalmente hacia lo único que una máquina no puede asumir: la responsabilidad de hacerse cargo.',
    tags: ['Inteligencia Artificial', 'Criterio', 'Oficio', 'Modelos Frontera'],
    sections: [
      {
        id: 'colapso-base',
        heading: '1. La demolición de la base mecánica',
        paragraphs: [
          'En el modelo clásico de formación intelectual y técnica —tanto en el desarrollo de software como en la escritura profesional— existía un pacto tácito. Quien deseaba alcanzar una posición de autoridad o maestría debía atravesar una larga fase de aprendizaje mecánico. En la programación, consistía en picar código de mantenimiento, resolver incidencias menores y aprender de memoria sintaxis tediosas. En la literatura o el periodismo, en redactar notas breves, despieces informativos o traducciones de trámite.',
          'Esa pirámide sostenía el ecosistema. Proporcionaba un suelo de empleo para los debutantes y actuaba como filtro natural de persistencia. Sin embargo, los modelos fundacionales modernos han colapsado esa base de un solo golpe: hoy en día, generar una función de ordenamiento en Rust o escribir trescientas palabras de resumen corporativo en tono aséptico tiene un coste marginal estrictamente nulo.',
          'El error común es asumir que, al desaparecer la base, la cúspide se derrumba. Ocurre exactamente lo opuesto: al democratizarse la mediocridad competente, la verdadera distinción pasa a ser un bien escaso y cotizado.',
        ],
        quote: 'La competencia técnica ya no es un foso defensivo; es el billete mínimo para no ser invisible.',
      },
      {
        id: 'paradoja-abundancia',
        heading: '2. La paradoja de la sobreabundancia y el ruido algorítmico',
        paragraphs: [
          'La economía básica dicta que aquello que abunda pierde valor relativo. Cuando cualquiera con acceso a una API puede publicar un libro por semana o generar cien páginas web al día, internet se convierte en un basurero de texto predecible. La sintaxis es perfecta, las oraciones fluyen sin errores ortográficos y el código pasa las pruebas unitarias básicas; y sin embargo, el conjunto desprende ese hedor inconfundible a consenso estadístico.',
          'Frente a esta avalancha de contenido clónico, el lector y el cliente sofisticado desarrollan un sentido de autodefensa: la sospecha. Ante un texto perfecto pero desprovisto de cicatrices, el primer impulso es desconfiar. ¿Quién está detrás de esto? ¿Ha probado esta persona lo que afirma en su terminal o simplemente ha concatenado respuestas generadas por un modelo?',
        ],
      },
      {
        id: 'responsabilidad-moral',
        heading: '3. El retorno de la firma y la responsabilidad personal',
        paragraphs: [
          'Aquí es donde la segunda pirámide —la del criterio y la responsabilidad— se alza con una claridad implacable. Nadie paga a un arquitecto por el tiempo que tarda en trazar líneas en AutoCAD; se le paga por garantizar que el puente no se venga abajo ante una ráfaga imprevista y por ir a juicio si sus cálculos resultan negligentes.',
          'En el software y la creación escrita, la firma es el contrato moral entre el autor y quien recibe la obra. Significa decir: «Esto lo he diseñado yo. He probado sus tensiones, conozco sus vulnerabilidades y asumo cada una de las consecuencias de su funcionamiento». La máquina puede sugerir la ruta, pero el volante, la póliza de seguros y la culpa siguen siendo patrimonio exclusivo del humano.',
        ],
      },
    ],
    conclusion: [
      'El hype tecnológico promete atajos hacia la maestría prescindiendo del pensamiento crítico; es una trampa para ingenuos.',
      'Aprender a dirigir agentes de inteligencia artificial es un imperativo técnico, pero el criterio para evaluar su producción sigue exigiendo miles de horas de lecturas, fallos en producción y desengaños reales.',
      'Menos volumen generado y más densidad de firma. Ese es el único camino para no ser devorado por la marea.',
    ],
  },
  {
    id: 'vibe-coding',
    slug: 'vibe-coding-con-cabeza',
    num: '02',
    title: 'VIBE CODING CON CABEZA',
    subtitle: 'Arquitectura, control de agentes y la factura invisible de la deuda técnica',
    date: 'Noviembre 2026',
    readTime: '10 min de lectura',
    wordCount: '2.600 palabras',
    lead: 'Programar al ritmo del "vibe" es una experiencia placentera hasta que tu base de datos entra en bucle infinito en plena madrugada. Guía práctica para acelerar con LLMs sin convertir tu repositorio en una trinchera incomprensible.',
    tags: ['Software', 'Vibe Coding', 'Arquitectura', 'Agentes'],
    sections: [
      {
        id: 'ilusion-vibe',
        heading: '1. El espejismo de la velocidad sin mapa',
        paragraphs: [
          'El concepto de «Vibe Coding» —consistente en dialogar con un agente en lenguaje natural mientras la máquina escribe, prueba y enlaza componentes— ha sido recibido como la emancipación definitiva del desarrollador. Y en cierto sentido lo es: la fricción de arrancar un prototipo desde cero ha caído en picado.',
          'El peligro no radica en la herramienta, sino en la pérdida de comprensión estructural. Cuando un desarrollador acepta código que no comprende simplemente porque el servidor local levanta sin errores, no está creando software: está pidiendo un préstamo con un interés usurero a una entidad que no avisa antes del embargo.',
        ],
        quote: 'Si no eres capaz de explicar cada módulo con un lápiz y un papel, no eres el arquitecto del sistema: eres su primer rehén.',
      },
      {
        id: 'protocolo-control',
        heading: '2. Las reglas de acero para dirigir a la máquina',
        paragraphs: [
          'Para que la inteligencia artificial actúe como un acelerador de titanio y no como un fabricante de caos, es necesario imponer un protocolo riguroso. El agente nunca debe decidir la estructura de carpetas, los contratos de API ni los flujos de autenticación. Esas decisiones pertenecen a la pizarra del humano.',
          'Las instrucciones deben ser quirúrgicas, los diffs pequeños y las revisiones implacables. Si un modelo propone una refactorización de cuatrocientos archivos de golpe, la respuesta correcta es descartar el cambio y exigir pasos granulares verificables.',
        ],
      },
    ],
    conclusion: [
      'El código generado por IA que no entiendes es deuda técnica desde el milisegundo en que haces commit.',
      'Usa los agentes para ejecutar tareas pesadas, no para sustituir tu capacidad de diseño.',
      'La arquitectura no es opcional: es la única razón por la que un proyecto sigue vivo al cabo de dos años.',
    ],
  },
];
