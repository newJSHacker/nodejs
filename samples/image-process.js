import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';

const outDir = join(import.meta.dirname, '..', 'tmp');
await mkdir(outDir, { recursive: true });

const svg = Buffer.from(`
  <svg width="800" height="500" xmlns="http://www.w3.org/2000/svg">
    <rect width="100%" height="100%" fill="#08120c"/>
    <circle cx="250" cy="240" r="120" fill="#c8ff4d"/>
    <circle cx="520" cy="260" r="90" fill="#ff5ad9"/>
    <text x="40" y="60" fill="#e8f5d8" font-size="28">offline sharp sample</text>
  </svg>
`);

const dest = join(outDir, 'studio-card.png');
await sharp(svg).png().resize(640, 400).toFile(dest);
console.log(`Wrote ${dest}`);
