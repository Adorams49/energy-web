/* Dos juegos de texturas en AVIF a partir de las originales: assets/3d/tex (tarjeta dedicada) y assets/3d/m (gráfica integrada y celular).
   node tools/texturas.mjs <carpeta con las originales: plantas *.webp, tex/*.webp y nubes.png de tools/nubes.html> */
import { readdirSync, mkdirSync, rmSync, statSync } from 'node:fs';
import { cpus } from 'node:os';
import sharp from 'sharp';

const SRC = process.argv[2], OUT = new URL('../assets/3d/', import.meta.url), jobs = [], skip = /^(zacate_a|monte_[an]|tierra_a|grava_a|palma.*|arbusto(_n)?|zacate(_n)?)\.webp$/;      // la página no las pide
const KIND = { d: [[1024, 50], [512, 54]], n: [[768, 48], [512, 46]], a: [[512, 46], [256, 46]], ruido: [[512, 78], [512, 78]], planta: [[1024, 50], [768, 46]], relieve: [[512, 46], [384, 44]], nubes: [[4096, 60], [2048, 58]] };
const add = (file, name, kind) => KIND[kind].forEach(([w, q], i) => jobs.push(async () => {
  const out = new URL((i ? 'm/' : 'tex/') + name + '.avif', OUT), im = sharp(file), m = await im.metadata(), gray = kind === 'nubes';
  if (m.width > w) im.resize(w, null, { kernel: 'lanczos3' }); if (gray) im.toColourspace('b-w');
  await im.avif({ quality: q, effort: 6, chromaSubsampling: ['n', 'relieve', 'ruido'].includes(kind) ? '4:4:4' : '4:2:0' }).toFile(decodeURIComponent(out.pathname).replace(/^\/(\w:)/, '$1'));
}));
const only = SRC === 'nubes'; if (only) add(process.argv[3], 'nubes', 'nubes');      // solo las nubes, sin tocar lo demás
if (!only) for (const d of ['tex/', 'm/']) { rmSync(new URL(d, OUT), { recursive: true, force: true }); mkdirSync(new URL(d, OUT), { recursive: true }); }
if (!only) for (const f of readdirSync(SRC + '/tex')) { const n = f.replace('.webp', ''); if (!/^zacate_[dn]/.test(f) && skip.test(f)) continue; add(`${SRC}/tex/${f}`, n, n === 'ruido' ? n : n.at(-1)); }
if (!only) for (const f of readdirSync(SRC)) if (f.endsWith('.webp') && !skip.test(f)) add(`${SRC}/${f}`, 'p_' + f.replace('.webp', ''), f.endsWith('_n.webp') ? 'relieve' : 'planta');
if (!only) add(`${SRC}/nubes.png`, 'nubes', 'nubes');
await Promise.all([...Array(Math.max(2, cpus().length >> 2))].map(async () => { while (jobs.length) await jobs.pop()(); }));
for (const d of ['tex/', 'm/']) console.log(d, Math.round(readdirSync(new URL(d, OUT)).reduce((a, f) => a + statSync(new URL(d + f, OUT)).size, 0) / 1024), 'KB');
