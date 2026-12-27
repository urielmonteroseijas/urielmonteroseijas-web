import fs from 'node:fs';
import path from 'node:path';

const SITE_URL = 'https://urielmonteroseijas.com';
const DIST_DIR = path.resolve(process.cwd(), 'dist');
const INDEX_HTML_PATH = path.join(DIST_DIR, 'index.html');

const ROUTES_META = [
  {
    route: '/novelas',
    title: 'Novelas y Extractos Gratis · Uriel Montero Seijas',
    description:
      'Catálogo completo de novelas Boke Noir e independientes con capítulos iniciales reales para leer gratis en línea o abrir en Amazon.',
    image: '/images/reglas-noche-optimized.webp',
  },
  {
    route: '/novelas/las-reglas-de-la-noche',
    title: 'Las Reglas de la Noche · Boke Noir Entrega I',
    description:
      'En Marbella, un exmilitar metido a detective privado fotografía infidelidades hasta que el pasado en África irrumpe en su despacho.',
    image: '/images/reglas-noche-optimized.webp',
  },
  {
    route: '/novelas/la-sota-de-corazones',
    title: 'La Sota de Corazones · Boke Noir Entrega II',
    description:
      'Una llamada a las cinco menos cuarto frente a un cadáver en el acantilado y un encargo de cien millones en la urbanización más blindada de Europa.',
    image: '/images/sota-corazones.webp',
  },
  {
    route: '/novelas/la-pequena-fenicia',
    title: 'La Pequeña Fenicia · Prólogo e Inédito (2026)',
    description:
      'Málaga, diciembre de 1962: el pacto clandestino que fundó el crimen organizado en la Costa del Sol y su eco treinta años después.',
    image: '/images/pequena-fenicia.webp',
  },
  {
    route: '/novelas/siete-noches-en-el-castillo',
    title: 'Siete noches en el castillo · Thriller Bélico y Terror',
    description:
      'Frente oriental, II Guerra Mundial. Un soldado alemán emerge delirante del bosque ruso con un diario manchado de sangre.',
    image: '/images/siete-noches.webp',
  },
  {
    route: '/novelas/la-bestia',
    title: 'La Bestia · Thriller Psicológico',
    description:
      'Tras quince años de ausencia y una carta de ruptura devastadora, un hombre busca el origen de sus lagunas de memoria y de la bestia que parece habitarlo.',
    image: '/images/la-bestia.webp',
  },
  {
    route: '/universo',
    title: 'Universo Boke Noir e Inéditos · La Pequeña Fenicia',
    description:
      'Avances interactivos de La Pequeña Fenicia, el Expediente I completo, mapa interactivo de la Costa del Sol y red de personajes de Boke Noir.',
    image: '/images/pequena-fenicia.webp',
  },
  {
    route: '/delirios',
    title: 'Mil vueltas · Mi vida, Sci-Fi y críticas a contrapelo | Uriel Montero Seijas',
    description:
      'Diecisiete piezas animadas sin formato blog: anécdotas de aeropuerto y patinetes, Sci-Fi desde Quantum Core y críticas a contrapelo como Terminator.',
    image: '/images/autor-fama/nobel-camisa-flores.jpg',
  },
  {
    route: '/autor',
    title: 'El Autor · Versión Real y Versión Apócrifa | Uriel Montero Seijas',
    description:
      'Conoce a Uriel Montero Seijas: Manifiesto, enlaces oficiales de Instagram y YouTube, contacto editorial y Biografía Apócrifa visual.',
    image: '/images/autor.webp',
  },
  {
    route: '/enlaces',
    title: 'Enlaces · Uriel Montero Seijas',
    description:
      'Accesos directos desde Instagram y YouTube: piloto abierto de La Pequeña Fenicia, Mil vueltas, Boke Noir y novelas en Amazon.',
    image: '/images/mesa-autor/mesa-35mm.webp',
  },
];

function escapeAttr(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function replaceMetaTag(html, attrName, attrValue, contentValue) {
  const re = new RegExp(
    `<meta\\b[^>]*\\b${attrName}=["']${attrValue.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}["'][^>]*>`,
    'i',
  );
  const replacement = `<meta ${attrName}="${attrValue}" content="${escapeAttr(contentValue)}" />`;
  if (re.test(html)) {
    return html.replace(re, replacement);
  }
  return html.replace('</head>', `  ${replacement}\n</head>`);
}

function upsertLinkRel(html, relName, hrefValue) {
  const re = new RegExp(`<link\\b[^>]*\\brel=["']${relName}["'][^>]*>`, 'i');
  const replacement = `<link rel="${relName}" href="${escapeAttr(hrefValue)}" />`;
  if (re.test(html)) {
    return html.replace(re, replacement);
  }
  return html.replace('</head>', `  ${replacement}\n</head>`);
}

if (!fs.existsSync(INDEX_HTML_PATH)) {
  console.error(`No se encuentra ${INDEX_HTML_PATH}. Ejecuta primero vite build.`);
  process.exit(1);
}

const baseHtml = fs.readFileSync(INDEX_HTML_PATH, 'utf8');
let generatedCount = 0;

for (const entry of ROUTES_META) {
  const canonicalUrl = `${SITE_URL}${entry.route}`;
  const fullImageUrl = entry.image.startsWith('http')
    ? entry.image
    : `${SITE_URL}${entry.image}`;

  let html = baseHtml.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtml(entry.title)}</title>`,
  );
  html = replaceMetaTag(html, 'name', 'description', entry.description);
  html = replaceMetaTag(html, 'property', 'og:title', entry.title);
  html = replaceMetaTag(html, 'property', 'og:description', entry.description);
  html = replaceMetaTag(html, 'property', 'og:image', fullImageUrl);
  html = replaceMetaTag(html, 'property', 'og:url', canonicalUrl);
  html = replaceMetaTag(html, 'name', 'twitter:title', entry.title);
  html = replaceMetaTag(html, 'name', 'twitter:description', entry.description);
  html = replaceMetaTag(html, 'name', 'twitter:image', fullImageUrl);
  html = upsertLinkRel(html, 'canonical', canonicalUrl);

  const relDir = entry.route.replace(/^\/+/, '');
  const outDir = path.join(DIST_DIR, relDir);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
  generatedCount += 1;
}

console.log(`OG prerender: generados ${generatedCount} HTML por ruta en dist/.`);
