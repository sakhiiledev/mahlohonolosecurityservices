// Turns every file in photos/ into AVIF and WebP at several widths, and writes src/images.json.
// Run by hand after adding or changing a photo: npm install --no-save sharp && node scripts/images.mjs
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const WIDTHS = [240, 480, 800, 1200, 1600];
const out = 'public/images';
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
const manifest = {};

for (const file of fs.readdirSync('photos').sort()) {
  const name = path.parse(file).name;
  const source = sharp(path.join('photos', file)).rotate();
  const { width, height } = await source.metadata();
  const widths = WIDTHS.filter((w) => w < width);
  if (width <= 1600) widths.push(width);
  for (const w of widths) {
    const resized = source.clone().resize(w);
    await resized.clone().avif({ quality: 50, effort: 6 }).toFile(`${out}/${name}-${w}.avif`);
    await resized.clone().webp({ quality: 72, effort: 6 }).toFile(`${out}/${name}-${w}.webp`);
  }
  manifest[name] = { width, height, widths };
}
fs.writeFileSync('src/images.json', JSON.stringify(manifest, null, 1) + '\n');
