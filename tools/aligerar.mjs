/* Aligera lo que sale de Blender para la página.
   node tools/aligerar.mjs kit     <kit.glb>      → assets/3d/kit.bin      modelos con dos niveles de detalle
   node tools/aligerar.mjs obreros <obreros.glb>  → assets/3d/obreros.bin  personas, solo con las pistas que se usan
   Los dos archivos van comprimidos con meshopt y gzip; los abre src/pack.js. */
import { readFileSync, writeFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { meshopt, prune, resample, textureCompress } from '@gltf-transform/functions';
import { MeshoptDecoder, MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer';

const [what, src] = process.argv.slice(2), clamp = (v, a, b) => Math.min(b, Math.max(a, v)), OUT = f => new URL('../assets/3d/' + f, import.meta.url);
await Promise.all([MeshoptDecoder.ready, MeshoptEncoder.ready, MeshoptSimplifier.ready]);
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder });
const save = (file, bytes) => { const z = gzipSync(bytes, { level: 9 }); writeFileSync(OUT(file), z); console.log(file, (z.length / 1024).toFixed(0), 'KB'); };

if (what === 'kit') {
  const doc = await io.read(src), chunks = [], models = {}; let off = 0, t = [0, 0, 0], own = 0;
  const add = b => { const at = [off, b.length]; chunks.push(b); off += b.length; return at; };
  // la textura va en metros por proyección de caja: basta guardar el eje y la página la calcula (glTF: y arriba, v invertida)
  const box = [(x, y, z) => [-z, 1 - y], (x, y) => [x, 1 - y], (x, y, z) => [x, 1 + z]];
  for (const node of doc.getRoot().listNodes()) {
    const mesh = node.getMesh(); if (!mesh) continue; const list = [], prims = mesh.listPrimitives(); let size = 0;
    const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; for (const p of prims) { const a = p.getAttribute('POSITION').getMin([]), b = p.getAttribute('POSITION').getMax([]); for (let i = 0; i < 3; i++) { lo[i] = Math.min(lo[i], a[i]); hi[i] = Math.max(hi[i], b[i]); } } size = Math.max(...hi.map((v, i) => v - lo[i]));
    const s = size / 65535, e0 = /murete|medidor/.test(node.getName()) ? .0002 : clamp(size * .0009, .0012, .008)      /* esta toma es de cerca */, E = [clamp(size * .0022, .0035, .014), clamp(size * .006, .009, .05)];
    for (const p of prims) {
      const P = p.getAttribute('POSITION').getArray(), N = p.getAttribute('NORMAL').getArray(), T = p.getAttribute('TEXCOORD_0').getArray(), I = p.getIndices().getArray(), n = P.length / 3, K = /^(ventana|follaje)$/.test(p.getMaterial().getName()) ? p.getAttribute('COLOR_0') : null, el = []; let free = Boolean(K);
      const axis = new Uint8Array(n); for (let i = 0; i < n; i++) { const q = P.subarray(i * 3, i * 3 + 3); let k = -1, best = 2e-3; for (let a = 0; a < 3; a++) { const [u, v] = box[a](...q), d = Math.abs(u - T[i * 2]) + Math.abs(v - T[i * 2 + 1]); if (d < best) { best = d; k = a; } } if (k < 0) { free = true; k = 0; } axis[i] = k; }
      const extra = Uint16Array.from(axis); if (K) for (let i = 0; i < n; i++) { K.getElement(i, el); extra[i] = Math.round(clamp(el[0], 0, 1) * 255) | Math.round(clamp(el[1], 0, 1) * 255) << 8; }
      // une vértices iguales
      const seen = new Map(), P2 = [], N2 = [], A2 = [], T2 = [], map = new Uint32Array(n);
      for (let i = 0; i < n; i++) { const q = [0, 1, 2].map(k => Math.round((P[i * 3 + k] - lo[k]) / s)), m = [0, 1, 2].map(k => Math.round(N[i * 3 + k] * 127)), key = q.join() + '|' + m.join() + '|' + (free ? T[i * 2].toFixed(4) + ',' + T[i * 2 + 1].toFixed(4) + ',' + extra[i] : axis[i]); let j = seen.get(key); if (j === undefined) { j = seen.size; seen.set(key, j); P2.push(...q); N2.push(...m); A2.push(extra[i]); T2.push(T[i * 2], T[i * 2 + 1]); } map[i] = j; }
      let idx = Uint32Array.from(I, i => map[i]); const pos = Float32Array.from(P2, v => v * s), nor = Float32Array.from(N2, v => v / 127), ext = MeshoptSimplifier.getScale(pos, 3), w = m => [m / ext, m / ext, m / ext];
      // nivel 0: lo que no se nota de cerca; 1 y 2: para lejos, sombras y reflejos (la página elige según el error en píxeles)
      if (!free) [idx] = MeshoptSimplifier.simplifyWithAttributes(idx, pos, 3, nor, 3, w(e0 * 2.5), null, 0, e0, ['ErrorAbsolute']);
      const [remap, m] = MeshoptSimplifier.compactMesh(idx), re = arr => { const o = new Float32Array(m * 3); for (let i = 0; i < remap.length; i++) if (remap[i] !== 0xffffffff) for (let k = 0; k < 3; k++) o[remap[i] * 3 + k] = arr[i * 3 + k]; return o; }; let far = [];
      if (!free) { const Q = re(pos), W = re(nor), X = new Float32Array(m * 6); for (let i = 0; i < m; i++) X.set(W.subarray(i * 3, i * 3 + 3), i * 6); remap.forEach((a, i) => { if (a !== 0xffffffff) X[a * 6 + 3 + A2[i]] = 1; });
        for (const e of E) { const g = e * .45 / ext; far.push(MeshoptSimplifier.simplifyWithAttributes(idx, Q, 3, X, 6, [g, g, g, g, g, g], null, 0, e, ['ErrorAbsolute', 'Prune', 'Permissive'])[0]); } }
      const all = new Uint32Array(idx.length); all.set(idx); const [order, count] = MeshoptEncoder.reorderMesh(all, true, true); far = far.map(f => f.map(i => order[i]));
      const V = new Uint16Array(count * 4), M = new Int8Array(count * 4), F = new Float32Array(count * 2); remap.forEach((a, i) => { if (a === 0xffffffff || order[a] === 0xffffffff) return; const o = order[a]; for (let k = 0; k < 3; k++) { V[o * 4 + k] = P2[i * 3 + k]; M[o * 4 + k] = N2[i * 3 + k]; } V[o * 4 + 3] = A2[i]; F[o * 2] = T2[i * 2]; F[o * 2 + 1] = T2[i * 2 + 1]; });
      const vb = a => add(MeshoptEncoder.encodeVertexBufferLevel(new Uint8Array(a.buffer), count, a.byteLength / count, 3, 1)), wide = count > 65535 ? 4 : 2, ib = a => [a.length, ...add(MeshoptEncoder.encodeIndexBuffer(new Uint8Array((wide === 2 ? Uint16Array.from(a) : a).buffer), a.length, wide))];
      list.push({ m: p.getMaterial().getName(), n: count, v: vb(V), k: vb(M), ...(free ? { u: vb(F) } : {}), ...(K ? { c: 1 } : {}), i: [all, ...far].map(a => a.length ? ib(a) : [0, 0, 0]) }); t[0] += I.length / 3; t[1] += all.length / 3; t[2] += (far[1] || all).length / 3; own += free ? all.length / 3 : 0;
    }
    models[node.getName()] = { s: +s.toPrecision(9), o: lo.map(v => +v.toFixed(5)), e: E.map(v => +v.toFixed(4)), p: list }; const c = k => list.reduce((a, q) => a + (q.i[k] || q.i[0])[0] / 3, 0); console.log(node.getName().padEnd(16), String(prims.reduce((a, p) => a + p.getIndices().getCount() / 3, 0)).padStart(6), '→', String(c(0)).padStart(6), String(c(1)).padStart(6), String(c(2)).padStart(6));
  }
  const head = Buffer.from(JSON.stringify(models)), len = Buffer.alloc(4); len.writeUInt32LE(head.length); console.log('triángulos', t, 'con UV propio', own); save('kit.bin', Buffer.concat([len, head, ...chunks.map(c => Buffer.from(c))]));
}

if (what === 'obreros') {
  const doc = await io.read(src), root = doc.getRoot(), buf = root.listBuffers()[0], unused = ['mesa', 'espera'], MAX = 13, FADE = .8;
  for (const a of root.listAnimations()) if (unused.includes(a.getName())) { a.listChannels().forEach(c => c.dispose()); a.listSamplers().forEach(s => s.dispose()); a.dispose(); }
  // las conversaciones duran medio minuto: se dejan en unos segundos y el final se funde con el comienzo para que se repitan sin brinco
  for (const a of root.listAnimations()) {
    const S = a.listSamplers(), T = S.map(s => s.getInput().getArray()).reduce((p, q) => q.length > p.length ? q : p), end = T.findIndex(t => t - T[0] >= MAX); if (end < 0) continue;
    const time = doc.createAccessor().setType('SCALAR').setArray(Float32Array.from(T.subarray(0, end + 1))).setBuffer(buf), from = T[end] - FADE;
    for (const s of S) { const o = s.getOutput(), w = o.getElementSize(), I = s.getInput().getArray(), O = o.getArray(), v = new Float32Array((end + 1) * w); for (let i = 0, c = 0; i <= end; i++) { while (c < I.length - 2 && I[c + 1] < T[i]) c++; const e = Math.min(c + 1, I.length - 1), k = e > c ? clamp((T[i] - I[c]) / (I[e] - I[c]), 0, 1) : 0; for (let j = 0; j < w; j++) v[i * w + j] = O[c * w + j] * (1 - k) + O[e * w + j] * k; }
      for (let i = 0; i <= end; i++) { let k = clamp((T[i] - from) / FADE, 0, 1); if (!k) continue; k = k * k * (3 - 2 * k); let dot = 0, len = 0; for (let j = 0; j < w; j++) dot += v[i * w + j] * v[j]; const g = w === 4 && dot < 0 ? -1 : 1; for (let j = 0; j < w; j++) { v[i * w + j] = v[i * w + j] * (1 - k) + v[j] * g * k; len += v[i * w + j] ** 2; } if (w === 4) for (let j = 0; j < 4; j++) v[i * w + j] /= Math.sqrt(len); }
      s.setInput(time).setOutput(doc.createAccessor().setType(o.getType()).setArray(v).setBuffer(buf)); }
  }
  await doc.transform(resample({ tolerance: 6e-4 }));
  for (const a of root.listAnimations()) {
    const seen = new Set(); for (const c of a.listChannels()) { const n = c.getTargetNode()?.getName().replace(/_[12]$/, ''), k = n + c.getTargetPath(), keep = c.getTargetPath() === 'rotation' || (c.getTargetPath() === 'translation' && /Pelvis/.test(n)); if (!keep || seen.has(k)) c.dispose(); else seen.add(k); }
    for (const s of a.listSamplers()) if (!s.listParents().some(p => p.propertyType === 'AnimationChannel')) s.dispose();
  }
  await doc.transform(prune({ keepLeaves: true, keepAttributes: true, keepExtras: true })); const { default: sharp } = await import('sharp');
  await doc.transform(textureCompress({ encoder: sharp, targetFormat: 'avif', resize: [1024, 1024], quality: 52, slots: /baseColor/ }), textureCompress({ encoder: sharp, targetFormat: 'avif', resize: [512, 512], quality: 50, slots: /normal/ }), meshopt({ encoder: MeshoptEncoder, level: 'high' }));
  save('obreros.bin', await io.writeBinary(doc));
}
