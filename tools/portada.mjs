/* Prepara la portada (assets/img/portada.webp y portada-v.webp) en AVIF y en dos tamaños, y escribe en src/portada.json una miniatura
   borrosa que va dentro de la página: se ve desde el primer instante, sin fondo vacío. Uso: node tools/portada.mjs */
import fs from 'node:fs'; import sharp from 'sharp';
const I = new URL('../assets/img/', import.meta.url).pathname.replace(/^\/(\w:)/, '$1'), out = {};
for (const [n, w] of [['portada', 1280], ['portada-v', 720]]) {
  const m = await sharp(I + n + '.webp').metadata(); for (const [k, W] of [['', m.width], ['-s', w]]) { const i = await sharp(I + n + '.webp').resize(W).avif({ quality: 52, effort: 8 }).toFile(I + n + k + '.avif'); console.log(n + k, W, (i.size / 1000 | 0) + ' kB'); }
  out[n] = { w: m.width, h: m.height, s: w, tiny: 'data:image/webp;base64,' + (await sharp(I + n + '.webp').resize(28).blur(.6).webp({ quality: 40 }).toBuffer()).toString('base64') };
}
fs.writeFileSync(new URL('../src/portada.json', import.meta.url), JSON.stringify(out, null, 1) + '\n'); console.log(JSON.stringify(out).length, 'bytes en la página');
