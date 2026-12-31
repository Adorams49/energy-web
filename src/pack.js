/* Abre los archivos que escribe tools/aligerar.mjs y elige el nivel de detalle de cada modelo. */
import * as THREE from 'three';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';

/** baja un archivo; si la conexión falla lo intenta de nuevo, para que un corte de un segundo no deje la página sin 3D */
export async function get(url, options, tries = 4) {
  for (let i = 1; ; i++) try { const r = await fetch(url, options); if (!r.ok) throw new Error(`${r.status} ${url}`); return await r.arrayBuffer(); } catch (e) { if (i === tries) throw e; await new Promise(r => setTimeout(r, 350 * i * i)); }
}
/** y lo descomprime si viene en gzip */
export async function pull(url) {
  const b = new Uint8Array(await get(url));
  return b[0] === 31 && b[1] === 139 ? new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()) : b;
}

/** { nombre: [{ geometry, matrix, material, levels }] }; `errors` dice cuántos metros se aparta cada nivel del original */
export async function openKit(url) {
  const [b] = await Promise.all([pull(url), MeshoptDecoder.ready]), head = new DataView(b.buffer).getUint32(0, true), K = JSON.parse(new TextDecoder().decode(b.subarray(4, 4 + head))), base = 4 + head, P = {}, cut = ([o, n]) => b.subarray(base + o, base + o + n);
  const verts = (Type, at, n, size) => { const u = new Uint8Array(n * size); MeshoptDecoder.decodeVertexBuffer(u, n, size, cut(at)); return new Type(u.buffer); };
  for (const name in K) {
    const { s, o, e, p } = K[name], S = s * 65535, matrix = new THREE.Matrix4().makeScale(S, S, S).setPosition(...o); P[name] = p.map(q => {
      const n = q.n, V = verts(Uint16Array, q.v, n, 8), g = new THREE.BufferGeometry(); let uv;
      if (q.c) { const w = new Uint8Array(n * 2); for (let i = 0; i < n; i++) { w[i * 2] = V[i * 4 + 3] & 255; w[i * 2 + 1] = V[i * 4 + 3] >> 8; } g.setAttribute('aWin', new THREE.BufferAttribute(w, 2, true)); }      // cuándo se enciende cada ventana, o cuánta luz llega a cada racimo
      if (q.u) uv = verts(Float32Array, q.u, n, 8);
      else { uv = new Float32Array(n * 2); for (let i = 0; i < n; i++) { const x = V[i * 4] * s + o[0], y = V[i * 4 + 1] * s + o[1], z = V[i * 4 + 2] * s + o[2], k = V[i * 4 + 3]; uv[i * 2] = k ? x : -z; uv[i * 2 + 1] = k === 2 ? 1 + z : 1 - y; } }      // proyección de caja, en metros
      g.setAttribute('position', new THREE.BufferAttribute(V, 4, true)); g.setAttribute('normal', new THREE.BufferAttribute(verts(Int8Array, q.k, n, 4), 4, true)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
      const wide = n > 65535, levels = q.i.map(([c, ...at]) => { const u = new Uint8Array(c * (wide ? 4 : 2)); if (c) MeshoptDecoder.decodeIndexBuffer(u, c, wide ? 4 : 2, cut(at)); return new THREE.BufferAttribute(new (wide ? Uint32Array : Uint16Array)(u.buffer), 1); }); g.setIndex(levels[0]);
      return { geometry: g, matrix, material: q.m, levels };
    }); P[name].errors = [0, ...e];
  }
  return P;
}

/** detalle según lo que se nota en pantalla: el error de cada nivel, en píxeles, no pasa de `px` */
export function detail(meshes, spots, radius, errors, view) {
  const v = new THREE.Vector3(); let stamp = -1, dist = 0; const far = () => { if (stamp !== view.frame) { stamp = view.frame; dist = Infinity; for (const p of spots) dist = Math.min(dist, v.copy(p).distanceToSquared(view.eye)); dist = Math.max(.5, Math.sqrt(dist) - radius); } return dist; };
  const level = scale => { const d = far(); for (let i = errors.length - 1; i > 0; i--) if (errors[i] * view.focal * scale / d < view.px) return i; return 0; };
  for (const [mesh, levels] of meshes) {
    const use = i => { mesh.geometry.index = levels[Math.min(i, levels.length - 1)]; };
    mesh.onBeforeRender = (r, s, cam) => use(level(cam === view.mirror ? view.mirrorScale : 1)); mesh.onBeforeShadow = () => use(far() < 60 ? 1 : 2);
  }
}
