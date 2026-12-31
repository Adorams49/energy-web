/* Reparte modelos y texturas en paquetes según cuándo se necesitan, para que el video arranque antes:
     kit-1.bin  lo que sale en la primera toma (subestación, árboles)      kit-2.bin  pueblo, obra, torre y escenas en miniatura
     tex-1.bin / tex-2.bin, en cada calidad (tex/ y m/): igual, con las imágenes AVIF pegadas en un solo archivo
   Formato: largo del índice (4 bytes) · índice JSON · datos. Uso: node tools/paquetes.mjs   (después de aligerar.mjs o texturas.mjs) */
import fs from 'node:fs'; import zlib from 'node:zlib';
const D = new URL('../assets/3d/', import.meta.url), read = n => fs.readFileSync(new URL(n, D)), write = (n, b) => { fs.writeFileSync(new URL(n, D), b); console.log(n, (b.length / 1000 | 0) + ' kB'); };
const pack = (head, parts) => { let h = Buffer.from(JSON.stringify(head)); h = Buffer.concat([h, Buffer.alloc((4 - h.length % 4) % 4, 32)]); const n = Buffer.alloc(4); n.writeUInt32LE(h.length); return Buffer.concat([n, h, ...parts]); };
const FIRST = /^(trafo|interruptor|apoyo_barra|seccionador|tc|pararrayos|caseta|materiales|camion_plataforma|tarima_.*|carrete|cerca|luminaria|pickup|rueda|tablilla|arbol_.*)$/, LATE = /^(zinc|teja|asfalto|acera)_/;

let b = read('kit.bin'); if (b[0] === 31 && b[1] === 139) b = zlib.gunzipSync(b); const base = 4 + b.readUInt32LE(0), K = JSON.parse(b.subarray(4, base));
for (const [file, mine] of [['kit-1.bin', n => FIRST.test(n)], ['kit-2.bin', n => !FIRST.test(n)]]) {
  const H = {}, parts = []; let at = 0; const cut = ([o, n]) => { const p = b.subarray(base + o, base + o + n), pad = (4 - n % 4) % 4; parts.push(p, Buffer.alloc(pad)); const r = [at, n]; at += n + pad; return r; };
  for (const name in K) if (mine(name)) H[name] = { ...K[name], p: K[name].p.map(q => ({ ...q, v: cut(q.v), k: cut(q.k), ...(q.u ? { u: cut(q.u) } : {}), i: q.i.map(([c, ...w]) => [c, ...(c ? cut(w) : w)]) })) };
  write(file, zlib.gzipSync(pack(H, parts), { level: 9 }));
}
for (const set of ['tex/', 'm/']) for (const [file, mine] of [['tex-1.bin', n => !LATE.test(n)], ['tex-2.bin', n => LATE.test(n)]]) {
  const H = {}, parts = []; let at = 0; for (const f of fs.readdirSync(new URL(set, D)).filter(f => f.endsWith('.avif') && mine(f))) { const p = read(set + f); H[f.slice(0, -5)] = [at, p.length]; at += p.length; parts.push(p); } write(set + file, pack(H, parts));
}
