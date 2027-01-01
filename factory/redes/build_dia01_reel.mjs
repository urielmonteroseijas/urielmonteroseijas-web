import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const OUT_DIR = path.resolve('factory/redes');
const TMP_DIR = path.join(OUT_DIR, '_tmp');
fs.mkdirSync(TMP_DIR, { recursive: true });

const IMG_35MM = 'public/images/mesa-autor/mesa-35mm.webp';
const IMG_CLAY = 'public/images/mesa-autor/mesa-3d-clay.webp';
const IMG_WIRE = 'public/images/mesa-autor/mesa-3d-wire.webp';
const SRT_PATH = 'factory/redes/dia-01-mesa.srt';
const OUT_MP4 = path.join(OUT_DIR, 'dia-01-mesa-vertical.mp4');

// Las imágenes origen son 2560x1440 (16:9).
// Para 1080x1920 (9:16), un recorte de altura completa mide 810x1440.
// Con zoompan (z=1.0 -> 1.18) a 30fps, escalamos previamente a 1620x2880 tras recortar o aplicamos crop+zoompan.
function renderSegment({ src, out, durationSec, cropW, cropH, startX, endX, startY, endY, zoomStart, zoomEnd }) {
  const frames = Math.round(durationSec * 30);
  const vf = [
    // Recorte base al área de interés (misma relación 9:16 o 16:9 interpolada vía zoompan sobre la imagen 2K)
    `scale=2560:1440`,
    `crop=w=${cropW}:h=${cropH}:x='${startX}+(${endX}-(${startX}))*n/${frames}':y='${startY}+(${endY}-(${startY}))*n/${frames}'`,
    `scale=1080:1920:flags=lanczos`,
    `zoompan=z='${zoomStart}+(${zoomEnd}-(${zoomStart}))*on/${frames}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=1080x1920:fps=30`,
    `setsar=1`,
  ].join(',');

  // Generamos vídeo sin audio; ffmpeg leerá una sola imagen en bucle durante durationSec
  execFileSync(
    'ffmpeg',
    [
      '-y',
      '-loop', '1',
      '-i', src,
      '-vf', vf,
      '-t', String(durationSec),
      '-r', '30',
      '-c:v', 'libx264',
      '-preset', 'medium',
      '-crf', '18',
      '-pix_fmt', 'yuv420p',
      out,
    ],
    { stdio: 'inherit' },
  );
}

const segments = [
  // 0-5s: Plano general de la mesa (centrado x=780, w=810, h=1440)
  {
    src: IMG_35MM,
    out: path.join(TMP_DIR, 'seg1.mp4'),
    durationSec: 5,
    cropW: 810,
    cropH: 1440,
    startX: 740,
    endX: 820,
    startY: 0,
    endY: 0,
    zoomStart: 1.0,
    zoomEnd: 1.06,
  },
  // 5-15s: Zoom a la taza de infusión (xPct=19.94 -> 510px, yPct=76.89 -> 1107px)
  {
    src: IMG_35MM,
    out: path.join(TMP_DIR, 'seg2.mp4'),
    durationSec: 10,
    cropW: 540,
    cropH: 960,
    startX: 280,
    endX: 240,
    startY: 460,
    endY: 480,
    zoomStart: 1.0,
    zoomEnd: 1.12,
  },
  // 15-30s: Zoom a la camisa hawaiana (xPct=83.2 -> 2130px, yPct=61.13 -> 880px)
  {
    src: IMG_35MM,
    out: path.join(TMP_DIR, 'seg3.mp4'),
    durationSec: 15,
    cropW: 600,
    cropH: 1066,
    startX: 1820,
    endX: 1860,
    startY: 360,
    endY: 340,
    zoomStart: 1.0,
    zoomEnd: 1.1,
  },
  // 30-35s: Arcilla 3D
  {
    src: IMG_CLAY,
    out: path.join(TMP_DIR, 'seg4.mp4'),
    durationSec: 5,
    cropW: 810,
    cropH: 1440,
    startX: 780,
    endX: 860,
    startY: 0,
    endY: 0,
    zoomStart: 1.04,
    zoomEnd: 1.08,
  },
  // 35-40s: Wireframe 3D
  {
    src: IMG_WIRE,
    out: path.join(TMP_DIR, 'seg5.mp4'),
    durationSec: 5,
    cropW: 810,
    cropH: 1440,
    startX: 860,
    endX: 780,
    startY: 0,
    endY: 0,
    zoomStart: 1.08,
    zoomEnd: 1.0,
  },
];

for (const seg of segments) {
  renderSegment(seg);
}

// Unir con xfade de 0.35s entre planos + quemar subtítulos SRT
const filterComplex = [
  '[0:v][1:v]xfade=transition=fade:duration=0.35:offset=4.65[v01]',
  '[v01][2:v]xfade=transition=fade:duration=0.35:offset=14.30[v02]',
  '[v02][3:v]xfade=transition=wipeleft:duration=0.4:offset=28.90[v03]',
  '[v03][4:v]xfade=transition=wipeleft:duration=0.4:offset=33.50[v04]',
  `[v04]subtitles=${SRT_PATH.replace(/\\/g, '/')}:force_style='FontName=Arial,FontSize=14,Bold=1,PrimaryColour=&H00FFFFFF,OutlineColour=&H00000000,BackColour=&H99000000,BorderStyle=4,Outline=1,Shadow=0,MarginV=120,Alignment=2'[vout]`,
].join(';');

execFileSync(
  'ffmpeg',
  [
    '-y',
    '-i', segments[0].out,
    '-i', segments[1].out,
    '-i', segments[2].out,
    '-i', segments[3].out,
    '-i', segments[4].out,
    '-filter_complex', filterComplex,
    '-map', '[vout]',
    '-c:v', 'libx264',
    '-preset', 'medium',
    '-crf', '21',
    '-pix_fmt', 'yuv420p',
    '-movflags', '+faststart',
    OUT_MP4,
  ],
  { stdio: 'inherit' },
);

fs.rmSync(TMP_DIR, { recursive: true, force: true });
const sizeMb = (fs.statSync(OUT_MP4).size / (1024 * 1024)).toFixed(2);
console.log(`Generado ${OUT_MP4} (${sizeMb} MB)`);
