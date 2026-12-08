// Makes smaller WebP copies of every photo in public/assets/img, so phones and small
// slots don't download a 1600px file. Runs before `npm run dev` and `npm run build`.
//
//   public/assets/img/liz-portrait.jpg  →  public/assets/img/r/liz-portrait-400.webp, -800.webp, …
//
// The copies are not committed (see .gitignore). src/photos.json lists which widths exist
// for each photo; the Photo component reads it to write each image's srcset.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const WIDTHS = [200, 400, 800, 1200];
const src = path.resolve('public/assets/img');
const out = path.join(src, 'r');
const manifestFile = path.resolve('src/photos.json');
fs.mkdirSync(out, { recursive: true });

const manifest = {};
let made = 0;
for (const file of fs.readdirSync(src).sort()) {
  if (!/\.(jpe?g|png)$/i.test(file) || file === 'favicon.png') continue;
  const from = path.join(src, file);
  const { width } = await sharp(from).metadata();
  const name = file.replace(/\.\w+$/, '');
  const widths = WIDTHS.filter((w) => w < width);
  for (const w of widths) {
    const to = path.join(out, `${name}-${w}.webp`);
    if (fs.existsSync(to) && fs.statSync(to).mtimeMs >= fs.statSync(from).mtimeMs) continue;
    await sharp(from).resize({ width: w }).webp({ quality: 70 }).toFile(to);
    made += 1;
  }
  manifest[`img/${file}`] = { width, widths };
}

const json = `${JSON.stringify(manifest, null, 2)}\n`;
if (!fs.existsSync(manifestFile) || fs.readFileSync(manifestFile, 'utf8') !== json) fs.writeFileSync(manifestFile, json);
console.log(`photos: ${Object.keys(manifest).length} originals, ${made} new copies`);
