// Keep all legacy images intact. Generate lighter thumbnails separately.
import sharp from 'sharp';
import { readdir, mkdir, stat } from 'node:fs/promises';
await mkdir('public/previews', {recursive:true});
for (const file of await readdir('public/assets')) {
  if (!/\.(jpe?g|png|webp)$/i.test(file) || /^(Pong-Promo|Sensor-Poster)\.png$/.test(file)) continue;
  const source = 'public/assets/' + file;
  const preview = 'public/previews/' + file.replace(/\.[^.]+$/, '.webp');
  const exists = await stat(preview).catch(() => null);
  if (exists && exists.mtimeMs > (await stat(source)).mtimeMs) continue;
  const width = file === 'aidan.webp' ? 450 : 1280;
  await sharp(source).rotate().resize({width,withoutEnlargement:true}).webp({quality:89}).toFile(preview);
}
