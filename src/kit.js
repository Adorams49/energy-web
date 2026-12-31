/* Funciones comunes: relieve, celosías de angular, cadenas de aisladores y conductores con el pulso de corriente. */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
export const G = .6;                                                    // nivel de las explanadas
/** faroles de la calle: el primero en x0 y luego uno cada `step` metros; en el poste `skip` trabaja la cuadrilla y no lleva */
export const STREET = { x0: 346, step: 26, n: 9, skip: 1, z: 1.25, y: G + 7.4 };
/** encendido de una lámpara según la hora: la misma cuenta que `townOn`, en town.js */
export const lampOn = (x, lit) => { const a = .12 + .36 * clamp((x - 400) / 170) + .09 * (((x * .1373) % 1 + 1) % 1); return smooth(a, a + .22, lit); };
export const random = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

/* ---------- relieve ---------- */
const SEEN = new Float64Array(1 << 22), raw = (x, z) => { const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453; return s - Math.floor(s); };      // los mismos nudos se piden miles de veces: se calculan una
const hash = (x, z) => { const i = x + 1024, k = z + 1024; if (i < 0 || k < 0 || i > 2047 || k > 2047) return raw(x, z); const a = i * 2048 + k; return SEEN[a] || (SEEN[a] = raw(x, z)); };
const noise = (x, z) => { const i = Math.floor(x), k = Math.floor(z), f = x - i, g = z - k, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g); return lerp(lerp(hash(i, k), hash(i + 1, k), u), lerp(hash(i, k + 1), hash(i + 1, k + 1), u), v); };
export const fbm = (x, z) => noise(x, z) * .53 + noise(x * 2.1 + 7, z * 2.1 + 3) * .27 + noise(x * 4.3 + 1, z * 4.3 + 9) * .13 + noise(x * 8.7 + 5, z * 8.7 + 2) * .07;
export const TOWER = V(664, 27, -24), FAR = V(560, 0, -250), WATER = -.75;
export const river = z => 150 + 17 * Math.sin(z / 34) + 9 * Math.sin(z / 13 + 1);
/** camino de tierra por donde llega el pick-up de la cuadrilla */
export const TRACK = [[80, -8], [92, -2], [105, 5], [117, 9.5], [130, 11.6], [145, 11.2]];
export const trackDist = (x, z) => { let d = 1e9; for (let i = 1; i < TRACK.length; i++) { const [a, b] = TRACK[i - 1], [c, e] = TRACK[i], u = c - a, v = e - b, t = clamp(((x - a) * u + (z - b) * v) / (u * u + v * v)); d = Math.min(d, Math.hypot(x - a - u * t, z - b - v * t)); } return d; };
const PADS = [[-36, 36, -27, 25, 26], [312, 616, -86, 38, 34]];
export const padDist = (x, z, i) => { const [a, b, c, d] = PADS[i]; return Math.max(a - x, x - b, c - z, z - d, 0); };
export function height(x, z) {
  const back = Math.max(0, -z - 44), front = Math.max(0, z - 64);
  let h = 1.3 + fbm(x / 75, z / 75) * 8 * smooth(20, 90, Math.abs(z + 4) + Math.max(0, Math.abs(x - 175) < 118 ? 38 : 0));
  h += fbm(x / 120 + 4, z / 120) * lerp(33, 42, smooth(380, 560, x)) * smooth(0, 150, back);
  h += Math.pow(1 - Math.abs(fbm(x / 260 + 9, z / 260) * 2 - 1), 1.7) * lerp(68, 165, smooth(380, 560, x)) * smooth(110, 350, back) * (.8 + .35 * fbm(x / 46, z / 46));
  h += fbm(x / 90, z / 90 + 20) * 11 * smooth(0, 120, front);
  const rv = Math.abs(x - river(z)), w = 1 - smooth(-90, -190, z); h = lerp(h, lerp(-2.7 + rv * .09, h, smooth(11, 33, rv)), w);
  PADS.forEach((p, i) => { h = lerp(G, h, smooth(0, p[4], padDist(x, z, i))); });
  const hill = (c, y, r) => { const d = Math.hypot(x - c.x, z - c.z); h = lerp(Math.max(h, y), h, smooth(12, r, d)); };
  hill(TOWER, TOWER.y, 66); hill(FAR, 74, 120); return h;
}

/* ---------- piezas de acero instanciadas ---------- */
const UP = V(0, 1, 0);
export const along = (a, b, rx, rz) => { const d = b.clone().sub(a), l = d.length() || 1e-4; return new THREE.Matrix4().compose(a.clone().add(b).multiplyScalar(.5), new THREE.Quaternion().setFromUnitVectors(UP, d.divideScalar(l)), V(rx, l, rz ?? rx)); };
export const at = (x, y, z, ry = 0, s = 1) => new THREE.Matrix4().compose(V(x, y, z), new THREE.Quaternion().setFromAxisAngle(UP, ry), V(s, s, s));
const angleGeo = () => { const t = .13, a = new THREE.BoxGeometry(1, 1, t).translate(0, 0, -.5 + t / 2), b = new THREE.BoxGeometry(t, 1, 1).translate(-.5 + t / 2, 0, 0); for (const g of [a, b]) g.setIndex([...g.index.array].filter((_, i) => i < 12 || i >= 24)); return mergeGeometries([a, b]); };      // sin tapas: no se ven
const discGeo = lite => new THREE.LatheGeometry((lite ? [[.05, 0], [.09, .055], [.13, .095], [.045, .12], [.04, .16]] : [[0, 0], [.05, 0], [.055, .05], [.09, .055], [.128, .085], [.13, .1], [.09, .115], [.045, .12], [.04, .16], [0, .16]]).map(([r, y]) => new THREE.Vector2(r, y)), lite ? 10 : 16);

export class Steel {
  constructor(mats, lite) {
    const M = mats, uv = g => g;
    this.B = { angle: [uv(angleGeo()), M.acero], round: [new THREE.CylinderGeometry(1, 1, 1, lite ? 8 : 12, 1, lite), M.acero], plate: [new THREE.BoxGeometry(1, 1, 1), M.acero], disc: [discGeo(lite), M.aislador], block: [new THREE.BoxGeometry(1, 1, 1), M.concreto] };
    this.L = {};
  }
  /** cada tramo de 70 m es un grupo aparte, para dibujar solo los que se ven */
  put(k, m, c = '#ffffff') { const l = ((this.L[k] ||= {})[Math.floor(m.elements[12] / 70)] ||= [[], []]); l[0].push(m); l[1].push(c); }
  bar(a, b, w, c) { this.put('angle', along(a, b, w), c); }
  rod(a, b, r, c) { this.put('round', along(a, b, r), c); }
  box(x, y, z, w, h, d, c, k = 'plate') { this.put(k, new THREE.Matrix4().compose(V(x, y + h / 2, z), new THREE.Quaternion(), V(w, h, d)), c); }
  /** celosía de cuatro patas: levels = [[y, medio ancho], …], con placas de unión */
  lattice(o, levels, leg, brace, color = () => '#ffffff', { plates = true, k = false } = {}) {
    const corner = ([y, w], i) => V(o.x + (i === 0 || i === 3 ? -w : w), o.y + y, o.z + (i < 2 ? w : -w));
    for (let l = 0; l < levels.length - 1; l++) {
      const p = levels[l], q = levels[l + 1], c = color((p[0] + q[0]) / 2);
      for (let i = 0; i < 4; i++) {
        const j = (i + 1) % 4, A = corner(p, i), B = corner(q, i), C = corner(p, j), D = corner(q, j); this.bar(A, B, leg, c);
        if (k) { const m = C.clone().add(A).multiplyScalar(.5); this.bar(m, B, brace, c); this.bar(m, D, brace, c); } else { this.bar(A, D, brace, c); this.bar(C, B, brace, c); }
        this.bar(B, D, brace, c);
        if (plates) { const s = Math.min(.42, leg * 2.1), dir = D.clone().sub(B).normalize(); for (const [P, e] of [[B, 1], [D, -1]]) { const m = P.clone().addScaledVector(dir, e * s * .5); this.put('plate', new THREE.Matrix4().compose(m, new THREE.Quaternion(), i % 2 ? V(.025, s, s) : V(s, s, .025)), c); } }
      }
    }
  }
  /** cadena de discos de vidrio templado */
  string(a, b) { const n = Math.max(2, Math.round(a.distanceTo(b) / .15)), d = b.clone().sub(a), q = new THREE.Quaternion().setFromUnitVectors(UP, a.clone().sub(b).normalize()); for (let i = 0; i < n; i++) this.put('disc', new THREE.Matrix4().compose(a.clone().addScaledVector(d, (i + 1) / n), q, V(1, 1, 1))); }
  build(parent) {
    const c = new THREE.Color();
    for (const k in this.L) for (const [ms, cs] of Object.values(this.L[k])) { const [g, mat] = this.B[k], mesh = new THREE.InstancedMesh(g, mat, ms.length); ms.forEach((m, i) => { mesh.setMatrixAt(i, m); mesh.setColorAt(i, c.set(cs[i])); }); mesh.castShadow = true; mesh.receiveShadow = k === 'block'; mesh.computeBoundingSphere(); parent.add(mesh); }
  }
}

/* ---------- conductores: cintas con grosor mínimo en pantalla; el pulso es luz de verdad y dispara el bloom ---------- */
export function makeWires(uniforms) {
  const pos = [], tan = [], side = [], run = [], wid = [], idx = [];
  const add = (a, b, sag = 2, w = .02, n = 22, live = 1) => {
    const p = i => { const t = i / n; return V(lerp(a.x, b.x, t), lerp(a.y, b.y, t) - sag * 4 * t * (1 - t), lerp(a.z, b.z, t)); }, base = pos.length / 3;
    for (let i = 0; i <= n; i++) {
      const c = p(i), d = p(Math.min(n, i + .5)).sub(p(Math.max(0, i - .5))).normalize();
      for (const s of [-1, 1]) { pos.push(c.x, c.y, c.z); tan.push(d.x, d.y, d.z); side.push(s); run.push(c.x + c.y * .2); wid.push(live ? w : -w); }
      if (i < n) { const q = base + i * 2; idx.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); }
    }
  };
  const build = parent => {
    const g = new THREE.BufferGeometry();
    for (const [n, a, s] of [['position', pos, 3], ['aTan', tan, 3], ['aSide', side, 1], ['aRun', run, 1], ['aW', wid, 1]]) g.setAttribute(n, new THREE.Float32BufferAttribute(a, s));
    g.setIndex(idx);
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({
      uniforms, side: THREE.DoubleSide, transparent: true, depthWrite: true,
      // el pulso se calcula en cada píxel: si se calcula por tramo, la cabeza salta de un punto del cable al siguiente y parece que perdiera cuadros
      vertexShader: `attribute vec3 aTan; attribute float aSide, aRun, aW; uniform vec2 uRes; uniform float uT, uMin; varying float vR, vA, vS, vL;
        void main(){ vec4 p = projectionMatrix * modelViewMatrix * vec4( position, 1. ), q = projectionMatrix * modelViewMatrix * vec4( position + aTan * .2, 1. );
          float w = max( p.w, .05 ); vec2 d = ( q.xy / max( q.w, .05 ) - p.xy / w ) * uRes; d = length( d ) > 1e-5 ? normalize( d ) : vec2( 1., 0. );
          vR = aRun / 88.; vL = step( 0., aW ); float px = abs( aW ) * uRes.y * projectionMatrix[1][1] / w; vA = clamp( px / uMin, .4, 1. ); px = max( px, uMin ) * mix( 1., 2.1, vL );
          p.xy += vec2( -d.y, d.x ) * aSide * px / uRes * w; vS = aSide; gl_Position = p; }`,
      fragmentShader: `uniform vec3 uWire, uSky, uPulse; uniform float uPower, uT; varying float vR, vA, vS, vL;
        void main(){ float f = fract( vR - uT * .5 ), k = vL * pow( smoothstep( .72, .985, f ), 2.2 ) * ( 1. - smoothstep( .985, 1., f ) ), h = vL * smoothstep( .95, .985, f ) * ( 1. - smoothstep( .992, 1., f ) );
          float wide = mix( 1., 2.1, vL ), s = vS * wide, edge = 1. + k * 1.1, aa = max( fwidth( s ), 1e-4 ), in1 = 1. - smoothstep( edge - aa * .5, edge + aa * .5, abs( s ) ); if( in1 < .01 ) discard;
          vec3 c = mix( uWire, uSky, .35 * smoothstep( -.2, 1., -s ) ); c = mix( c, uPulse * uPower * ( .35 + h * 1.6 ) + vec3( h * k * max( uPower - 1.1, 0. ) * .6 ), clamp( k * 1.4, 0., 1. ) ); gl_FragColor = vec4( c, mix( vA, 1., k ) * in1 ); }`,
    }));
    m.frustumCulled = false; m.renderOrder = 2; parent.add(m); return m;
  };
  return { add, build };
}
