export interface CostaPin {
  id: string;
  name: string;
  zone: string;
  yearTag: string;
  novelTitle: string;
  summary: string;
  quote: string;
  readerPieceId: string;
  /** Coordenadas porcentuales sobre el SVG 800x380 de la Costa del Sol */
  xPct: number;
  yPct: number;
}

export interface CanonCharacter {
  id: string;
  name: string;
  role: string;
  novels: string;
  dossier: string;
  image: string;
  readerPieceId: string;
}

export const COSTA_DEL_SOL_PINS: CostaPin[] = [
  {
    id: 'gobierno-civil-malaga',
    name: 'Bajos del Gobierno Civil · Málaga',
    zone: 'Málaga Capital',
    yearTag: 'Diciembre de 1962',
    novelTitle: 'La Pequeña Fenicia',
    summary:
      'Habitación sin ventanas con mesa de caoba. El teniente coronel Valcárcel y Mario Salazar sellan ante militares de la OAS y enlaces argelinos la regla fundacional: el beneficio se reinvierte íntegro en la Costa del Sol.',
    quote: '«Si esto sale bien, todos ganaremos dinero. Bienvenidos a España; Bienvenidos a 1963.»',
    readerPieceId: 'la-pequena-fenicia',
    xPct: 80,
    yPct: 26,
  },
  {
    id: 'torremolinos-isla',
    name: 'Torremolinos · «La Isla de la Libertad»',
    zone: 'Litoral Oriental',
    yearTag: '1963–1971',
    novelTitle: 'La Pequeña Fenicia (Expediente I)',
    summary:
      'Divisas turísticas sin control, bandas juveniles como la de «El Rubio» y una solución gubernamental al margen de la policía: delegar el orden callejero en la fuerza de choque de Mario Salazar.',
    quote: '«Torremolinos es conocida como el no-lugar... la certeza absoluta de que pueden hacer cualquier cosa sin que nadie haga preguntas.»',
    readerPieceId: 'fenicia-expediente-1',
    xPct: 68,
    yPct: 40,
  },
  {
    id: 'distrito-9-marbella',
    name: 'Isleta del Distrito 9 · Marbella',
    zone: 'Marbella Este',
    yearTag: 'Presente',
    novelTitle: 'Las Reglas de la Noche',
    summary:
      'Edificio discreto en parcela verde cerca de la autovía. Coartada de detective privado, centro de operaciones de Abigaíl y escenario donde Federico «Gordo» Gordillo irrumpe exigiendo borrar unas fotos comprometedoras.',
    quote: '«El oficio de detective en una ciudad como Marbella tiene sus ventajas... Una tierra de contrastes donde todo tiene un precio, incluido yo.»',
    readerPieceId: 'las-reglas-de-la-noche',
    xPct: 46,
    yPct: 58,
  },
  {
    id: 'acantilados-costa',
    name: 'Acantilados de la Costa · 04:45 AM',
    zone: 'Carretera Litoral',
    yearTag: 'Madrugada de domingo',
    novelTitle: 'La Sota de Corazones',
    summary:
      'Curva pronunciada sobre playa discreta. El comisario Maldonado cita al detective antes del alba ante el cadáver de una mujer extranjera con el rostro desfigurado, sin falanges y un código de barras tatuado.',
    quote: '«—Observa el tatuaje —comenta el comisario Maldonado—. Ese no, el otro tatuaje.»',
    readerPieceId: 'la-sota-de-corazones',
    xPct: 57,
    yPct: 50,
  },
  {
    id: 'puerto-banus-1995',
    name: 'Puerto Banús & Beach Club',
    zone: 'Marbella Oeste',
    yearTag: 'Junio de 1995',
    novelTitle: 'La Pequeña Fenicia',
    summary:
      'Celebración de cumpleaños de Klaus-Otto Zimmerman frente al Mediterráneo. Raimundo «Ray» Salazar llega tarde en Ferrari amarillo, en camisa hawaiana, entre ron L-P-F y viejas cuentas pendientes.',
    quote: '«No es fácil parecer normal conduciendo un Ferrari amarillo.»',
    readerPieceId: 'la-pequena-fenicia',
    xPct: 33,
    yPct: 66,
  },
  {
    id: 'el-paraiso',
    name: 'Urbanización El Paraíso',
    zone: 'Interior · Costa del Sol Occidental',
    yearTag: 'Presente',
    novelTitle: 'La Sota de Corazones',
    summary:
      'Recinto interior blindado al que no llegan las agencias de viaje. En su salón subterráneo, doce ancianos multimillonarios ofrecen cien millones de euros por robar el «Santo Grial» suizo.',
    quote: '«Nuestros residentes más insignes insisten en contar con sus servicios.»',
    readerPieceId: 'la-sota-de-corazones',
    xPct: 19,
    yPct: 64,
  },
];

export const BOKE_CHARACTERS: CanonCharacter[] = [
  {
    id: 'el-detective',
    name: 'El Detective',
    role: 'Ex-Operaciones Especiales · Investigador',
    novels: 'Las Reglas de la Noche · La Sota de Corazones',
    dossier:
      'Veterano de unidades especiales reciclado en detective en Marbella con contactos en inteligencia. Sobrevive midiendo a quién obedece cada billete que entra en su despacho.',
    image: '/images/char-protagonist.jpg',
    readerPieceId: 'las-reglas-de-la-noche',
  },
  {
    id: 'abigail',
    name: 'Abigaíl («Abi»)',
    role: 'Hacker · Secretaria y luego Socia',
    novels: 'Las Reglas de la Noche · La Sota de Corazones',
    dossier:
      'Mente técnica en la sombra. Pasó de gestionar citas y vigilar accesos en Distrito 9 a rediseñar defensas informáticas y exigir transparencia ante encargos suicidas.',
    image: '/images/char-informant.jpg',
    readerPieceId: 'las-reglas-de-la-noche',
  },
  {
    id: 'maldonado',
    name: 'Comisario Maldonado',
    role: 'Unidad contra el Crimen Organizado',
    novels: 'La Sota de Corazones',
    dossier:
      'Mando policial honrado y paciente que no amenaza con pistolas sino con silencios oportunos. Sabe llamar a las 4:45 de la mañana cuando un caso huele a profesionales.',
    image: '/images/char-cop.jpg',
    readerPieceId: 'la-sota-de-corazones',
  },
  {
    id: 'mario-salazar',
    name: 'Mario Salazar',
    role: 'Arquitecto del Pacto de 1962',
    novels: 'La Pequeña Fenicia',
    dossier:
      'Traje gris italiano, gemelos de oro y cero escrúpulos innecesarios. Convirtió el encargo silencioso del Gobierno Civil en una estructura de control costeño duradera.',
    image: '/images/char-boss.jpg',
    readerPieceId: 'la-pequena-fenicia',
  },
  {
    id: 'ray-salazar',
    name: 'Raimundo «Ray» Salazar',
    role: 'Heredero · Fortuna Cripto (1995)',
    novels: 'La Pequeña Fenicia',
    dossier:
      'Descarado, en camisa hawaiana y Ferrari amarillo en fiestas de cinco estrellas, aunque detrás de la arrogancia oculta un pasado que no puede contar ni a quien ama.',
    image: '/images/char-thug.jpg',
    readerPieceId: 'la-pequena-fenicia',
  },
  {
    id: 'blanca-segura',
    name: 'Blanca Segura',
    role: 'Invitada imprevista · Ronnie L-P-F',
    novels: 'La Pequeña Fenicia',
    dossier:
      'Irrumpe con ron «L-P-F» en mano y una desfachatez calculada que dinamita cualquier protocolo bancario alemán y descoloca a Eugenia Aguilera.',
    image: '/images/char-femme.jpg',
    readerPieceId: 'la-pequena-fenicia',
  },
];

export const FENICIA_SOSPECHOSO_POLL = [
  {
    id: 'mario-salazar',
    label: 'Mario Salazar (1962) · El hombre del traje gris que no fuma en público',
    revealNote:
      'Buen instinto: Salazar escucha con las manos cruzadas porque entiende el pacto de 1962 mejor que los militares que lo redactan.',
  },
  {
    id: 'klaus-zimmerman',
    label: 'Klaus-Otto Zimmerman · El banquero alemán que solo bebe agua con gas',
    revealNote:
      'Treinta años limpiando balances en la Costa del Sol enseñan a no perder la sobriedad ni en tu propio cumpleaños.',
  },
  {
    id: 'blanca-segura',
    label: 'Blanca Segura · La recién llegada que brinda demasiado pronto',
    revealNote:
      'No es torpeza social: observa quién mira a quién antes de decidir dónde clavará su próxima sonrisa.',
  },
  {
    id: 'valcarcel',
    label: 'Teniente Coronel Valcárcel · El militar que firma el pacto con asco',
    revealNote:
      'Cree que basta con imponer dos condiciones escritas sobre una carpeta. En la Costa del Sol, el papel dura menos que el hielo en el vaso.',
  },
];
