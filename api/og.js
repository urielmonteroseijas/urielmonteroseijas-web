const SITE_URL = 'https://urielmonteroseijas.com';

const DEFAULT_META = {
  title: 'Uriel Montero Seijas · Escritor, guionista y showrunner',
  description:
    'Novela negra, terror y otras formas de matar gente sin pisar la cárcel. Pilotos abiertos en ShowReader, saga Boke Noir a pleno sol y Mil vueltas.',
  image: '/images/mesa-autor/mesa-35mm.webp',
};

const ROUTE_META = {
  '/': DEFAULT_META,
  '/enlaces': {
    title: 'Enlaces · Uriel Montero Seijas',
    description:
      'Accesos directos desde Instagram y YouTube: piloto abierto de La Pequeña Fenicia, Mil vueltas, Boke Noir y novelas en Amazon.',
    image: '/images/mesa-autor/mesa-35mm.webp',
  },
  '/delirios': {
    title: 'Mil vueltas · Mi vida, Sci-Fi y críticas a contrapelo | Uriel Montero Seijas',
    description:
      'Diecisiete piezas animadas sin formato blog: anécdotas de aeropuerto y patinetes, Sci-Fi desde Quantum Core y críticas a contrapelo como Terminator.',
    image: '/images/autor-fama/nobel-camisa-flores.jpg',
  },
  '/universo': {
    title: 'Universos en abierto · Boke Noir, Los Justicieros y Sci-Fi | Uriel Montero Seijas',
    description:
      'Pilotos abiertos en ShowReader: La Pequeña Fenicia, La Sangre del Lobo, mapa interactivo de la Costa del Sol y Pacto ShowRunner.',
    image: '/images/pequena-fenicia.webp',
  },
  '/autor': {
    title: 'El Autor · Versión Real y Versión Apócrifa | Uriel Montero Seijas',
    description:
      'Manifiesto, enlaces oficiales de Instagram y YouTube, contacto editorial y Biografía Apócrifa en seis láminas.',
    image: '/images/autor.webp',
  },
  '/novelas': {
    title: 'Novelas y extractos gratis · Uriel Montero Seijas',
    description:
      'Catálogo completo de novelas Boke Noir e independientes con capítulos iniciales reales para leer gratis o abrir en Amazon.',
    image: '/images/reglas-noche-optimized.webp',
  },
};

const PIECE_META = {
  'la-pequena-fenicia': {
    title: 'La Pequeña Fenicia · Piloto ShowRunner en abierto | Uriel Montero Seijas',
    description:
      'Málaga, diciembre de 1962: el pacto clandestino en los sótanos del Gobierno Civil que levantó el negocio en la Costa del Sol.',
    image: '/images/pequena-fenicia.webp',
  },
  'fenicia-expediente-1': {
    title: 'Expediente I: La Isla de la Libertad · La Pequeña Fenicia',
    description:
      'Archivo policial desclasificado (1963–1971) en Torremolinos. Dossier interactivo del universo Boke Noir.',
    image: '/images/char-boss.jpg',
  },
  'las-reglas-de-la-noche': {
    title: 'Las Reglas de la Noche · Boke Noir I (Prólogo y Cap. 1 gratis)',
    description:
      'Crimen a plena luz del día en Marbella acompañado de un comentario sarcástico. Lee el arranque gratis en ShowReader.',
    image: '/images/reglas-noche-optimized.webp',
  },
  'la-sota-de-corazones': {
    title: 'La Sota de Corazones · Boke Noir II (Muestra gratis)',
    description:
      'Una llamada a las cinco menos cuarto frente a un cadáver en el acantilado y cien millones en juego.',
    image: '/images/sota-corazones.webp',
  },
  'siete-noches-en-el-castillo': {
    title: 'Siete noches en el castillo · Thriller bélico y terror',
    description:
      'Frente oriental, II Guerra Mundial. Un soldado emerge delirante del bosque ruso con un diario manchado de sangre.',
    image: '/images/siete-noches.webp',
  },
  'la-bestia': {
    title: 'La Bestia · Thriller psicológico (Muestra gratis)',
    description:
      'Tras quince años de ausencia y una carta de ruptura devastadora, un hombre busca el origen de sus lagunas de memoria.',
    image: '/images/la-bestia.webp',
  },
  'las-heridas-y-el-alcohol': {
    title: 'Las heridas bañadas en alcohol nunca sanan · Uriel Montero Seijas',
    description:
      'Por qué en mi mesa hay una infusión y una camisa hawaiana de mi padre: crear desde las heridas sin autodestruirse.',
    image: '/images/mesa-autor/mesa-35mm.webp',
  },
  'el-metodo-showrunner': {
    title: 'El método ShowRunner (y el Stripe que montó el asistente)',
    description:
      'Solo terminé cuatro novelas porque nos encerraron en pandemia. Ahora publico pilotos gratis y tú decides cuál se acaba.',
    image: '/images/mesa-autor/mesa-3d-clay.webp',
  },
  'delirio-terminator': {
    title: 'Terminator (1984): «Ahí quería yo llegar» · Crítica a contrapelo',
    description:
      'Un indigente aparece desnudo en Los Ángeles y le cuenta a una rubia una milonga sobre 2029 para ligar con ella.',
    image: '/images/autor-fama/midnight-mansion-cover.jpg',
  },
  'delirio-bruselas': {
    title: 'Aeropuerto de Bruselas: ¿Dónde va Vicente? · Mil vueltas',
    description:
      'Doscientos pasajeros siguiendo al primero de la fila mientras el cartel enorme de salida apuntaba justo al lado contrario.',
    image: '/images/mesa-autor/mesa-3d-wire.webp',
  },
  'delirio-patinete': {
    title: 'El hombre del patinete en Facebook · Mil vueltas',
    description:
      'Se saltó un semáforo «sin darse cuenta», casi atropella a uno en patinete y aun así la culpa era del otro.',
    image: '/images/autor-fama/eva-periodista-infiltrada.jpg',
  },
  'delirio-tres-favores': {
    title: 'La teoría de los 3 favores · Mil vueltas',
    description:
      'Primer favor: reverencias. Segundo favor: gracias secas. Tercer favor: te lo exige como si fuera tu obligación.',
    image: '/images/char-informant.jpg',
  },
  'delirio-quantum-core': {
    title: 'Órbita Quantum Core: conciencia y silicio · Mil vueltas',
    description:
      'Si una máquina pasara el examen humano de conciencia de un lunes cualquiera, suspendería por exceso de sinceridad.',
    image: '/images/piloto-lumiere/photo-03-pista.webp',
  },
  'delirio-cerebro-trilero': {
    title: 'El cerebro como trilero · Mil vueltas',
    description:
      'Tu cabeza decide antes de avisarte y luego redacta una nota de prensa elegante para hacerte creer que mandas.',
    image: '/images/piloto-lumiere/eevee-03-pista.webp',
  },
  'delirio-sociedad-algoritmo': {
    title: 'Sociedades en caja negra · Mil vueltas',
    description:
      'Cuando dejamos de discutir qué queremos y pasamos a obedecer lo que recomienda el escaparate automático.',
    image: '/images/piloto-lumiere/photo-04-barra.webp',
  },
  'delirio-christie': {
    title: 'Misterios de salón frente a forenses con factura · Crítica a contrapelo',
    description:
      'Por qué un detective clásico resolvía crímenes en la biblioteca mientras los nuestros buscan quién paga la gasolina.',
    image: '/images/char-cop.jpg',
  },
  'delirio-detective': {
    title: 'El detective alcohólico inmortal · Crítica a contrapelo',
    description:
      'Debería tener el hígado en formol en el minuto doce, pero resiste tres palizas y dos botellas sin perder la puntería.',
    image: '/images/char-protagonist.jpg',
  },
  'el-momento-lumiere': {
    title: 'El Momento Lumière · Del 3D en Blender al 35 mm con IA',
    description:
      'Comparativa 50/50 de La Isla: por qué dirigir con IA exige criterio narrativo y no escribir «hazme una peli» y marcharse.',
    image: '/images/piloto-lumiere/photo-02-entrada.webp',
  },
  'biografia-apocrifa': {
    title: 'Biografía Apócrifa en 6 láminas · Uriel Montero Seijas',
    description:
      'Spielberg, la mansión Playboy y el Nobel recogido en camisa hawaiana. Todo falso menos cuatro novelas reales.',
    image: '/images/autor-fama/nobel-camisa-flores.jpg',
  },
  'el-dedo-acusador': {
    title: 'El dedo acusador · Mil vueltas',
    description:
      'Cómo quien vigila la pausa del café consigue que quien saca noventa y nueve piezas del trabajo pida perdón.',
    image: '/images/autor-fama/cemento-paseo-fama.jpg',
  },
  'util-para-quien': {
    title: '¿Útil para quién? · Mil vueltas',
    description:
      'Cuando confundimos lo que nos conviene personalmente con lo que es justo o razonable para todos.',
    image: '/images/autor-fama/gintonic-yate.jpg',
  },
  'las-dos-piramides': {
    title: 'Las Dos Pirámides · IA y escritura sin humo',
    description:
      'Por qué usar herramientas nuevas no sustituye la voz del autor ni la estructura de una escena.',
    image: '/images/mesa-autor/mesa-3d-clay.webp',
  },
  'vibe-coding-con-cabeza': {
    title: 'Vibe coding con cabeza · Mil vueltas',
    description:
      'Construir una web y herramientas propias sin tragarse la propaganda ni abandonar el criterio.',
    image: '/images/mesa-autor/mesa-3d-wire.webp',
  },
  'manifiesto-anti-hype': {
    title: 'Manifiesto anti-hype · Mil vueltas',
    description:
      'Ni apocalipsis ni milagros automáticos: oficio, lectura y pruebas reales.',
    image: '/images/autor-fama/oscar-spielberg.jpg',
  },
};

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function escapeAttr(value) {
  return escapeHtml(value).replaceAll('"', '&quot;').replaceAll("'", '&#39;');
}

function sanitizePath(rawPath) {
  if (typeof rawPath !== 'string' || !rawPath.trim()) return '/';
  const cleaned = rawPath.split('?')[0].split('#')[0].trim();
  const normalized = cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
  if (!/^\/[a-zA-Z0-9/_-]*$/.test(normalized)) return '/';
  return normalized.length > 1 && normalized.endsWith('/')
    ? normalized.slice(0, -1)
    : normalized;
}

export default function handler(req, res) {
  const rawVer = typeof req.query?.ver === 'string' ? req.query.ver.trim() : '';
  const rawPath = typeof req.query?.path === 'string' ? req.query.path : '/';
  const safePath = sanitizePath(rawPath);

  const piece = rawVer && Object.prototype.hasOwnProperty.call(PIECE_META, rawVer)
    ? PIECE_META[rawVer]
    : null;
  const routeFallback = Object.prototype.hasOwnProperty.call(ROUTE_META, safePath)
    ? ROUTE_META[safePath]
    : DEFAULT_META;
  const meta = piece || routeFallback;

  const canonicalUrl = piece
    ? `${SITE_URL}${safePath}?ver=${encodeURIComponent(rawVer)}`
    : `${SITE_URL}${safePath}`;
  const fullImageUrl = meta.image.startsWith('http')
    ? meta.image
    : `${SITE_URL}${meta.image}`;

  const html = `<!doctype html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(meta.title)}</title>
  <meta name="description" content="${escapeAttr(meta.description)}" />
  <meta property="og:type" content="article" />
  <meta property="og:locale" content="es_ES" />
  <meta property="og:site_name" content="Uriel Montero Seijas" />
  <meta property="og:title" content="${escapeAttr(meta.title)}" />
  <meta property="og:description" content="${escapeAttr(meta.description)}" />
  <meta property="og:image" content="${escapeAttr(fullImageUrl)}" />
  <meta property="og:url" content="${escapeAttr(canonicalUrl)}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeAttr(meta.title)}" />
  <meta name="twitter:description" content="${escapeAttr(meta.description)}" />
  <meta name="twitter:image" content="${escapeAttr(fullImageUrl)}" />
  <link rel="canonical" href="${escapeAttr(canonicalUrl)}" />
</head>
<body>
  <main>
    <h1>${escapeHtml(meta.title)}</h1>
    <p>${escapeHtml(meta.description)}</p>
    <p><a href="${escapeAttr(canonicalUrl)}">Abrir en Uriel Montero Seijas</a></p>
  </main>
</body>
</html>`;

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
  res.status(200).send(html);
}
