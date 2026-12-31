/* Piezas de la maqueta. Todo se arma con pocas mallas instanciadas: barras, cilindros, cajas, techos y esferas. */
import * as THREE from 'three';

export const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
export const C = {
  steel: '#b9c6e2', white: '#ffffff', shell: '#eef2fa', concrete: '#d3dbea', slab: '#c4cee2', navy: '#24367f', deep: '#0b1e66',
  orange: '#f0431e', yellow: '#ffcb05', wood: '#c99a6c', tree: '#a9bfe2', road: '#c3cde3', skin: '#a9764f',
};

/* ---------- ruido y relieve ---------- */
const hash = (x, z) => { const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453; return s - Math.floor(s); };
const noise = (x, z) => {
  const i = Math.floor(x), k = Math.floor(z), f = x - i, g = z - k, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g);
  return lerp(lerp(hash(i, k), hash(i + 1, k), u), lerp(hash(i, k + 1), hash(i + 1, k + 1), u), v);
};
const fbm = (x, z) => noise(x, z) * .55 + noise(x * 2.1 + 7, z * 2.1 + 3) * .29 + noise(x * 4.3 + 1, z * 4.3 + 9) * .16;

export const TOWER = V(664, 27, -24), FAR = V(560, 0, -250);
export function height(x, z) {
  const back = Math.max(0, -z - 42), front = Math.max(0, z - 60);
  let h = 1.2 + fbm(x / 75, z / 75) * 9 * smooth(26, 90, Math.abs(z + 4) + Math.max(0, Math.abs(x - 175) < 118 ? 40 : 0));
  h += fbm(x / 110 + 4, z / 110) * 46 * smooth(0, 150, back);
  h += Math.pow(1 - Math.abs(fbm(x / 260 + 9, z / 260) * 2 - 1), 1.6) * 150 * smooth(110, 330, back);
  h += fbm(x / 90, z / 90 + 20) * 12 * smooth(0, 120, front);
  // explanadas: subestación, pueblo y obra
  const pad = (x0, x1, z0, z1, m, y) => { const d = Math.max(x0 - x, x - x1, z0 - z, z - z1, 0); h = lerp(y, h, smooth(0, m, d)); };
  pad(-34, 34, -24, 24, 26, .6);
  pad(312, 612, -74, 34, 34, .6);
  // cerro de la torre y cerro del repetidor
  const hill = (c, y, r) => { const d = Math.hypot(x - c.x, z - c.z); h = lerp(Math.max(h, y), h, smooth(12, r, d)); };
  hill(TOWER, TOWER.y, 62); hill(FAR, 74, 120);
  return h;
}

/* ---------- lotes instanciados ---------- */
class Batch {
  constructor(geo, mat) { this.geo = geo; this.mat = mat; this.m = []; this.c = []; }
  add(m, color) { this.m.push(m); this.c.push(color); }
  build(parent) {
    const mesh = new THREE.InstancedMesh(this.geo, this.mat, this.m.length), c = new THREE.Color();
    this.m.forEach((m, i) => { mesh.setMatrixAt(i, m); mesh.setColorAt(i, c.set(this.c[i])); });
    mesh.castShadow = mesh.receiveShadow = true; mesh.frustumCulled = false; parent.add(mesh); return mesh;
  }
}
const UP = V(0, 1, 0), Q = new THREE.Quaternion(), E = new THREE.Euler();
const along = (a, b, rx, rz) => { const d = b.clone().sub(a), l = d.length() || 1e-4; return new THREE.Matrix4().compose(a.clone().add(b).multiplyScalar(.5), new THREE.Quaternion().setFromUnitVectors(UP, d.divideScalar(l)), V(rx, l, rz)); };

export function makeKit() {
  const mat = () => new THREE.MeshLambertMaterial();
  const roof = new THREE.BufferGeometry();      // prisma: techo a dos aguas de 1x1x1
  { const a = [-.5, 0, .5], b = [.5, 0, .5], c = [.5, 0, -.5], d = [-.5, 0, -.5], e = [-.5, 1, 0], f = [.5, 1, 0];
    roof.setAttribute('position', new THREE.Float32BufferAttribute([a, b, f, a, f, e, c, d, e, c, e, f, b, c, f, d, a, e, a, d, c, a, c, b].flat(), 3)); roof.computeVertexNormals(); }
  const B = {
    bar: new Batch(new THREE.BoxGeometry(1, 1, 1), mat()), cyl: new Batch(new THREE.CylinderGeometry(1, 1, 1, 14), mat()),
    box: new Batch(new THREE.BoxGeometry(1, 1, 1), mat()), roof: new Batch(roof, mat()),
    ball: new Batch(new THREE.IcosahedronGeometry(1, 2), mat()), cone: new Batch(new THREE.CylinderGeometry(.62, 1, 1, 14), mat()),
  };
  const windows = [], k = {
    B, windows,
    bar: (a, b, w, c = C.steel) => B.bar.add(along(a, b, w, w), c),
    cyl: (a, b, r, c = C.steel) => B.cyl.add(along(a, b, r, r), c),
    cone: (a, b, r, c = C.steel) => B.cone.add(along(a, b, r, r), c),
    // caja apoyada en y
    box: (x, y, z, w, h, d, c = C.white, ry = 0, rx = 0, rz = 0) => B.box.add(new THREE.Matrix4().compose(V(x, y + h / 2, z), new THREE.Quaternion().setFromEuler(E.set(rx, ry, rz)), V(w, h, d)), c),
    roof: (x, y, z, w, h, d, c = C.steel, ry = 0) => B.roof.add(new THREE.Matrix4().compose(V(x, y, z), new THREE.Quaternion().setFromEuler(E.set(0, ry, 0)), V(w, h, d)), c),
    ball: (p, r, c) => B.ball.add(new THREE.Matrix4().compose(p, Q, V(r, r, r)), c),
    window: (x, y, z, w, h, ry, th) => windows.push([new THREE.Matrix4().compose(V(x, y, z), new THREE.Quaternion().setFromEuler(E.set(0, ry, 0)), V(w, h, 1)), th]),
  };
  /* aislador: núcleo y campanas */
  k.insulator = (a, b, r = .16, n = 7, c = C.navy) => {
    k.cyl(a, b, r * .45, c); const d = b.clone().sub(a), s = d.clone().normalize().multiplyScalar(d.length() / n * .42);
    for (let i = 0; i < n; i++) { const p = a.clone().addScaledVector(d, (i + .3) / n); k.cone(p, p.clone().add(s), r, c); }
  };
  /* celosía: levels = [[y, medio ancho], …] */
  k.lattice = (o, levels, leg, brace, color = () => C.steel, rungs = true) => {
    const corner = ([y, w], i) => V(o.x + (i === 0 || i === 3 ? -w : w), o.y + y, o.z + (i < 2 ? w : -w));
    for (let l = 0; l < levels.length - 1; l++) {
      const p = levels[l], q = levels[l + 1], c = color((p[0] + q[0]) / 2);
      for (let i = 0; i < 4; i++) {
        const j = (i + 1) % 4; k.bar(corner(p, i), corner(q, i), leg, c);
        k.bar(corner(p, i), corner(q, j), brace, c); k.bar(corner(p, j), corner(q, i), brace, c);
        if (rungs) k.bar(corner(q, i), corner(q, j), brace, c);
      }
    }
  };
  /* figura a escala con casco y chaleco */
  k.person = (x, y, z, ry = 0, crouch = 1) => {
    const s = Math.sin(ry) * .13, c = Math.cos(ry) * .13, h = .82 * crouch;
    k.cyl(V(x - c, y, z + s), V(x - c, y + h, z + s), .1, C.navy); k.cyl(V(x + c, y, z - s), V(x + c, y + h, z - s), .1, C.navy);
    k.cone(V(x, y + h, z), V(x, y + h + .62, z), .25, C.orange); k.box(x, y + h + .24, z, .5, .09, .5, C.yellow, ry);
    k.ball(V(x, y + h + .8, z), .15, C.skin); k.ball(V(x, y + h + .87, z), .18, C.yellow); k.cyl(V(x, y + h + .84, z), V(x, y + h + .87, z), .24, C.yellow);
  };
  k.finish = parent => Object.values(B).forEach(b => b.m.length && b.build(parent));
  return k;
}

/* ---------- conductores: cintas que nunca bajan de un grosor mínimo en pantalla, con el pulso de corriente ---------- */
export function makeWires(uniforms) {
  const pos = [], tan = [], side = [], run = [], wid = [], idx = [];
  const add = (a, b, sag = 2, w = .035, n = 22, live = 1) => {
    const p = i => { const t = i / n; return V(lerp(a.x, b.x, t), lerp(a.y, b.y, t) - sag * 4 * t * (1 - t), lerp(a.z, b.z, t)); };
    const base = pos.length / 3;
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
      uniforms, side: THREE.DoubleSide, transparent: true,
      vertexShader: `attribute vec3 aTan; attribute float aSide, aRun, aW; uniform vec2 uRes; uniform float uT, uMin; varying float vK, vD, vA;
        void main(){ vec4 p = projectionMatrix * modelViewMatrix * vec4( position, 1. ), q = projectionMatrix * modelViewMatrix * vec4( position + aTan * .2, 1. );
          float w = max( p.w, .05 ); vec2 d = ( q.xy / max( q.w, .05 ) - p.xy / w ) * uRes; d = length( d ) > 1e-5 ? normalize( d ) : vec2( 1., 0. );
          vK = aW > 0. ? smoothstep( .8, 1., fract( aRun / 95. - uT * .55 ) ) : 0.;
          float px = abs( aW ) * uRes.y * projectionMatrix[1][1] / w; vA = clamp( px / uMin, .45, 1. ); px = max( px, uMin ) * ( 1. + vK * 1.6 );
          p.xy += vec2( -d.y, d.x ) * aSide * px / uRes * w; vD = p.w; gl_Position = p; }`,
      fragmentShader: `uniform vec3 uWire, uPulse, uFog; uniform vec2 uFogR; varying float vK, vD, vA;
        void main(){ vec3 c = mix( uWire, uPulse, vK ); float f = smoothstep( uFogR.x, uFogR.y, vD ); gl_FragColor = vec4( mix( c, uFog, f * ( 1. - vK * .6 ) ), mix( vA, 1., vK ) );
          #include <colorspace_fragment>
        }`,
    }));
    m.frustumCulled = false; m.renderOrder = 2; parent.add(m); return m;
  };
  return { add, build };
}
