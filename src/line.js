/* El recorrido: cámara, hora del día, luces y dibujo. `p` va de 0 (portada) a 6 (torre de telecomunicaciones). */
import * as THREE from 'three';
import { SunLight } from 'three/examples/jsm/lights/SunLight.js';
import { V, clamp, lerp, smooth, height, G, WATER, lampOn } from './kit.js';
import { loadAll, upload, release } from './materials.js';
import { buildWorld } from './world.js';
import { makeSky } from './sky.js';
import { makePost } from './post.js';
import { town, ON } from './town.js';
export { makeMinis } from './minis.js';

/* cámara por parada: posición, punto de mira y ángulo de visión */
export const SHOTS = [
  { p: [-47, 10.5, 40], t: [12, 9.6, -17], f: 39 },
  { p: [-25, 4.6, 24], t: [-7, 4.4, 4], f: 40 },
  { p: [146.5, 6.6, 42], t: [151, 9, -14], f: 47 },
  { p: [357.5, 3.2, 15.5], t: [373, 7.2, -2], f: 43 },
  { p: [482.6, 1.95, 16.35], t: [484.6, 1.7, 13.6], f: 37 },
  { p: [565.5, 4.2, 5], t: [588.5, 8.4, -19], f: 47 },
  { p: [693, 74, 4], t: [660, 66.5, -27], f: 42 },
].map(s => ({ p: V(...s.p), t: V(...s.t), f: s.f }));
/* arranca y frena suave, con velocidad pareja en medio */
const ease = (t, a = .36) => { const r = x => x / 2 - a / (2 * Math.PI) * Math.sin(Math.PI * x / a), g = t < a ? r(t) : t < 1 - a ? a / 2 + t - a : 1 - a - r(1 - t); return g / (1 - a); };
const N = SHOTS.length - 1, PATH = new THREE.CatmullRomCurve3(SHOTS.map(s => s.p), false, 'centripetal'), smoother = t => t * t * t * (t * (t * 6 - 15) + 10);
/* vuelo entre paradas: velocidad pareja por metro recorrido, giro repartido en todo el trayecto y un arco de altura en los tramos largos */
const ARC = [1.5, 13, 16, 2.5, 5, 0], DIP = [0, .10, .13, 0, .03, 0], LEGS = SHOTS.slice(1).map((_, i) => { const L = [0]; let a = PATH.getPoint(i / N); for (let k = 1; k <= 120; k++) { const b = PATH.getPoint((i + k / 120) / N); L.push(L[k - 1] + a.distanceTo(b)); a = b; } return L; });
const aim = (p, t) => { const d = t.clone().sub(p).normalize(); return { yaw: Math.atan2(d.x, -d.z), pitch: Math.asin(d.y), far: p.distanceTo(t) }; }, AIM = SHOTS.map(s => aim(s.p, s.t)), wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), SKY = .84, TALL = [0, 0, -.135, 0, .055, 0, 0, 0];      // TALL: en vertical, cuánto se corre la mira en cada parada para que el tema quede dentro
export function fly(u, out) {
  if (u >= N) {                                                       // del final al inicio: sube al cielo, amanece y baja en la subestación
    const t = clamp(u - N), A = AIM[N], B = AIM[0], up = t < .5, k = smooth(0, .42, t) * (1 - smooth(.58, 1, t)); out.pos.copy(up ? SHOTS[N].p : SHOTS[0].p); out.pos.y += up ? 7 * smooth(0, .5, t) : 11 * (1 - smooth(.5, 1, t)); out.yaw = A.yaw + wrap(B.yaw - A.yaw) * smoother(t); out.pitch = lerp(up ? A.pitch : B.pitch, SKY, k); out.far = up ? A.far : B.far; out.f = lerp(SHOTS[N].f, SHOTS[0].f, t); return out;
  }
  const i = Math.min(N - 1, Math.floor(u)), t = u - i, L = LEGS[i], goal = t * L[120]; let k = 0; while (k < 119 && L[k + 1] < goal) k++; PATH.getPoint(clamp((i + (k + (goal - L[k]) / Math.max(1e-6, L[k + 1] - L[k])) / 120) / N), out.pos); const arc = Math.sin(Math.PI * t) ** 2, A = AIM[i], B = AIM[i + 1];
  out.pos.y += ARC[i] * arc; out.yaw = A.yaw + wrap(B.yaw - A.yaw) * t; out.pitch = lerp(A.pitch, B.pitch, t) - DIP[i] * arc; out.far = lerp(A.far, B.far, t); out.f = lerp(SHOTS[i].f, SHOTS[i + 1].f, t); return out;
}

/* hora del día. dir: hacia dónde está el sol (o la luna) · sun/amb: intensidad · dens: bruma · lit: luces encendidas · tono y color */
const C = h => new THREE.Color(h), D = (x, y, z) => V(x, y, z).normalize();
const DAY = [
  { k: 0, dir: D(-.84, .56, .08), sunC: C('#ffe9c8'), sun: 6.2, top: C('#1a58b4'), hor: C('#a5c6ea'), low: C('#6b6f55'), fog: C('#b4cde6'), glow: C('#1c160c'), dens: .00032, env: .72, lit: 0, wet: 0, vol: .07, cloud: .96, star: 0, exp: 1.16, lift: [0, .002, .01], gain: [1.02, 1.01, .99], sat: 1.34, con: 1.38 },
  { k: 2.1, dir: D(-.84, .56, .08), sunC: C('#fff0d6'), sun: 6.3, top: C('#1853ae'), hor: C('#a2c5ec'), low: C('#6b6f55'), fog: C('#aecae6'), glow: C('#141008'), dens: .0003, env: .72, lit: 0, wet: 0, vol: .06, cloud: .96, star: 0, exp: 1.14, lift: [0, .002, .01], gain: [1.02, 1.01, .99], sat: 1.34, con: 1.38 },
  { k: 3, dir: D(-.88, .38, .05), sunC: C('#ffc684'), sun: 5.2, top: C('#3a70ba'), hor: C('#efcfa8'), low: C('#6d5c45'), fog: C('#c8bcb2'), glow: C('#4a2c10'), dens: .00045, env: .74, lit: 0, wet: 0, vol: .55, cloud: .92, star: 0, dusk: .20, exp: 1.17, lift: [.002, .002, .012], gain: [1.02, 1, .97], sat: 1.28, con: 1.32 },
  { k: 3.28, dir: D(-.91, .22, .03), sunC: C('#ff9e52'), sun: 3.9, top: C('#2b559f'), hor: C('#d9b196'), low: C('#4c4746'), fog: C('#a39aa6'), glow: C('#5c2f14'), dens: .0005, env: .80, lit: .10, wet: .15, vol: .5, cloud: .92, star: 0, dusk: .62, exp: 1.16, lift: [.001, .003, .016], gain: [1.02, 1, .99], sat: 1.28, con: 1.3 },
  { k: 3.5, dir: D(-.93, .10, .02), sunC: C('#ff7038'), sun: 1.3, top: C('#1c3f88'), hor: C('#8f8aa6'), low: C('#2d3346'), fog: C('#646c96'), glow: C('#5a2c18'), dens: .00055, env: .92, lit: .42, wet: .6, vol: .2, cloud: .88, star: .05, dusk: .80, exp: 1.15, lift: [0, .004, .02], gain: [1, 1, 1.01], sat: 1.26, con: 1.26 },
  { k: 3.68, dir: D(-.94, .045, .01), sunC: C('#ff5a30'), sun: 0, top: C('#132d70'), hor: C('#55689e'), low: C('#1e263a'), fog: C('#38477c'), glow: C('#38202a'), dens: .0006, env: .98, lit: .74, wet: 1, vol: 0, cloud: .8, star: .15, dusk: .55, exp: 1.16, lift: [0, .005, .026], gain: [.99, 1, 1.03], sat: 1.12, con: 1.24 },
  { k: 4, dir: D(-.94, .03, .0), sunC: C('#ff5a30'), sun: 0, top: C('#0d2158'), hor: C('#465480'), low: C('#1c2130'), fog: C('#2a3560'), glow: C('#1c1830'), dens: .0007, env: .98, lit: .98, wet: 1, vol: 0, cloud: .64, star: .32, dusk: .20, exp: 1.18, lift: [0, .004, .03], gain: [.99, .99, 1.05], sat: 1.06, con: 1.2 },
  { k: 4.45, dir: D(-.9, .03, -.2), sunC: C('#ff7a50'), sun: 0, top: C('#0a1846'), hor: C('#364470'), low: C('#181d2e'), fog: C('#212c54'), glow: C('#141a34'), dens: .0008, env: 1.02, lit: 1, wet: 1, vol: 0, cloud: .55, star: .5, dusk: 0, exp: 1.2, lift: [0, .004, .03], gain: [.99, .99, 1.04], sat: 1.06, con: 1.18 },
  { k: 4.46, dir: D(.45, .62, .55), sunC: C('#9db8ff'), sun: 0, top: C('#0a1846'), hor: C('#364470'), low: C('#181d2e'), fog: C('#212c54'), glow: C('#141a34'), dens: .0008, env: 1.02, lit: 1, wet: 1, vol: 0, cloud: .55, star: .5, dusk: 0, exp: 1.2, lift: [0, .004, .03], gain: [.99, .99, 1.04], sat: 1.06, con: 1.18 },
  { k: 5, dir: D(.45, .62, .55), sunC: C('#9db8ff'), sun: 1, top: C('#050d2a'), hor: C('#1b2858'), low: C('#12162a'), fog: C('#121b3e'), glow: C('#10183a'), dens: .0007, env: 1.1, lit: 1, wet: 1, vol: .5, cloud: .5, star: .8, exp: 1.24, lift: [0, .005, .034], gain: [.98, .99, 1.06], sat: 1.12, con: 1.16 },
  { k: 6, dir: D(.42, .6, .6), sunC: C('#a9c0ff'), sun: 1.05, top: C('#030820'), hor: C('#101c46'), low: C('#0d1124'), fog: C('#0b1434'), glow: C('#0c1434'), dens: .0005, env: .95, lit: 1, wet: 1, vol: .35, cloud: .46, star: 1, exp: 1.28, lift: [0, .005, .034], gain: [.98, .99, 1.06], sat: 1.12, con: 1.16 },
  { k: 6.36, dir: D(.42, .6, .6), sunC: C('#a9c0ff'), sun: 0, top: C('#0a1a4c'), hor: C('#3a4a86'), low: C('#1a2036'), fog: C('#2a3768'), glow: C('#1a1c34'), dens: .0005, env: .95, lit: .8, wet: 0, vol: 0, cloud: .7, star: .7, exp: 1.24, lift: [0, .005, .034], gain: [.98, .99, 1.06], sat: 1.12, con: 1.16 },
  { k: 6.361, dir: D(-.84, .30, -.45), sunC: C('#ffb27a'), sun: 0, top: C('#0a1a4c'), hor: C('#3a4a86'), low: C('#1a2036'), fog: C('#2a3768'), glow: C('#1a1c34'), dens: .0005, env: .95, lit: .8, wet: 0, vol: 0, cloud: .7, star: .7, exp: 1.24, lift: [0, .005, .034], gain: [.98, .99, 1.06], sat: 1.12, con: 1.16 },
  { k: 6.56, dir: D(-.84, .42, -.2), sunC: C('#ffc48e'), sun: 3, top: C('#5b86c0'), hor: C('#f3c4a4'), low: C('#5a5148'), fog: C('#b8a8a8'), glow: C('#3a2010'), dens: .0005, env: .8, lit: 0, wet: 0, vol: .1, cloud: .92, star: 0, exp: 1.18, lift: [0, .003, .014], gain: [1.02, 1, .98], sat: 1.02, con: 1.16 },
];
DAY.push({ ...DAY[0], k: 7 }); DAY.forEach(d => d.dusk ??= 0); const DUSK = C('#ff8a4a');

/* qué procesador gráfico está dibujando */
const gpuName = gl => { try { const x = gl.getExtension('WEBGL_debug_renderer_info'); return String(gl.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : gl.RENDERER)); } catch { return ''; } };
export const gpuKind = n => /SwiftShader|llvmpipe|softpipe|Basic Render|Software/i.test(n) ? 'cpu'
  : /Vega \d+ Graphics|\bMX ?\d{3}|GeForce (GT )?\d{3}M|GeForce GT /i.test(n) ? 'modest'
  : /NVIDIA|GeForce|Quadro|Radeon (RX|Pro|R9|VII)|Arc(\(TM\))? [AB]\d{3}|Apple (M\d|GPU)/i.test(n) ? 'dedicated' : 'modest';

const mark = n => performance.mark('3d ' + n);      // etapas del arranque: se ven en el panel Rendimiento
export async function startLine(canvas, still, progress) {
  mark('inicio');   const phone = matchMedia('(pointer: coarse)').matches || Math.min(innerWidth, screen.width) < 760;
  // se pide la tarjeta dedicada y se mira cuál entregó el navegador de verdad: de eso depende la calidad
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: 'high-performance', stencil: false }), gl = renderer.getContext(), gpu = gpuName(gl), kind = gpuKind(gpu); if (kind === 'cpu') { renderer.dispose(); renderer.forceContextLoss(); throw new Error('Sin aceleración gráfica: ' + gpu); }
  const tier = phone ? { low: true, lite: true, msaa: 4, dpr: 1.15, shadow: 1024, mirror: .3, plants: .45, grass: 9000 } : kind === 'dedicated' ? { low: false, lite: false, msaa: 4, dpr: 1.5, shadow: 3072, mirror: .5, plants: 1, grass: 80000 } : { low: false, lite: true, msaa: 2, dpr: 1, shadow: 1024, mirror: .35, plants: .8, grass: 26000 };
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.toneMapping = THREE.NoToneMapping; renderer.info.autoReset = false; renderer.shadowMap.autoUpdate = false; const rest = () => globalThis.scheduler?.yield ? scheduler.yield() : new Promise(r => setTimeout(r));
  const assets = loadAll(renderer, tier, progress), val = v => ({ value: v });
  const U = { lamps: [], beacons: [], reflective: [], grass: [], view: { frame: 0, eye: V(0, 0, 0), focal: 1000, px: tier.lite ? .9 : .55, mirror: null, mirrorScale: tier.mirror }, t: val(0), lit: val(0), wet: val(0), sunDir: val(V(0, 1, 0)), sunCol: val(C('#fff')), amb: val(C('#fff')), mirror: { tMirror: val(null), uMirror: val(0), uMM: val(new THREE.Matrix4()) }, path: [...Array(420)].map((_, k) => fly(k / 420 * N, { pos: V(0, 0, 0) }).pos.clone()), tip: [11.05, 19.2], bucket: [4.8, 0, 8.1], board: { p: [6, 3, 4], r: [0, 0, 0] },
    wire: { uRes: val(new THREE.Vector2()), uT: val(0), uMin: val(1.2), uWire: val(C('#2a2d31')), uSky: val(C('#8fa3b8')), uPulse: val(C('#2f7dff')), uPower: val(6) } };
  U.view.sunC = U.sunCol; U.view.amb = U.amb; const world = await buildWorld(assets, U, tier, rest); mark('escena'); const scene = new THREE.Scene(); scene.add(world.root); const cam = new THREE.PerspectiveCamera(40, 1, .25, 2600), virt = new THREE.PerspectiveCamera(); cam.layers.enable(1); U.view.mirror = virt; 
  const sun = new SunLight('#fff', 3); sun.castShadow = true; sun.shadow.mapSize.set(tier.shadow, tier.shadow); sun.shadow.bias = -.00035; sun.shadow.normalBias = .045; sun.shadow.radius = 2.4; scene.add(sun);
  const lens2 = new THREE.PerspectiveCamera(), fit = sun.shadow.updateMatrices.bind(sun.shadow), sunAt = V(0, 0, 0); lens2.near = .3; sun.shadow.updateMatrices = (l, c) => { if (c === cam) { lens2.fov = portrait ? 74 : 54; lens2.aspect = cam.aspect * 1.32; lens2.far = tier.low ? 95 : tier.lite ? 125 : 175; lens2.updateProjectionMatrix(); lens2.matrixWorld.copy(c.matrixWorld); lens2.matrixWorldInverse.copy(c.matrixWorldInverse); sun.shadow.camera.far = lens2.far; } fit(l, c === cam ? lens2 : c); };
  const sky = makeSky(renderer, assets.T.ruido, assets.T.nubes); scene.add(sky.mesh); sky.mesh.layers.enable(2); scene.traverse(o => { if (o.isMesh && !o.layers.isEnabled(1) && !o.userData.noMirror) o.layers.enable(2); if (o.isLight) o.layers.enableAll(); }); const post = makePost(renderer, tier);

  /* luces de la noche: un foco con sombra para el medidor. Los demás focos, los faroles y los porches se calculan en town.js, que cuesta mucho menos compilar */
  const lampSpot = new THREE.SpotLight('#ffdcb0', 0, 22, .60, .85, 1.8); lampSpot.position.set(480.9, 6.4, 19.4); lampSpot.target.position.set(484.4, 1.3, 13.6); lampSpot.castShadow = true; lampSpot.shadow.mapSize.set(2048, 2048); lampSpot.shadow.bias = -.0009; lampSpot.shadow.normalBias = .03; lampSpot.shadow.camera.near = .5; lampSpot.shadow.radius = 2.2; scene.add(lampSpot, lampSpot.target);
  const SITE = V(578.5, 4.2, -11.5), FOCO = [[[578.5, 4.2, -11.5], [586, 5, -20], '#fff0d8', 1250, .85, .8], [[582, 7, 4], [596, 5, -12], '#ffe9cc', 1500, .7, .9], [[668, 29, -12], [664, 60, -24], '#cfdcff', 5200, .42, .9]]; FOCO.forEach(([p, t, c, , a, pen], i) => { const d = V(...t).sub(V(...p)).normalize(), k = C(c); town.foco.set([...p, 0, d.x, d.y, d.z, Math.cos(a), k.r, k.g, k.b, Math.cos(a * (1 - pen))], i * 12); });

  /* balizas y conos de luz */
  const soft = (color, k) => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { uC: val(C(color)), uK: val(0), uLit: U.lit }, vertexShader: 'varying vec2 vUv; varying vec3 n, v; void main(){ vUv = uv; vec4 p = modelViewMatrix * vec4( position, 1. ); n = normalize( normalMatrix * normal ); v = normalize( -p.xyz ); gl_Position = projectionMatrix * p; }', fragmentShader: `varying vec2 vUv; varying vec3 n, v; uniform vec3 uC; uniform float uK; void main(){ float f = pow( clamp( abs( dot( normalize( n ), normalize( v ) ) ), 0., 1. ), 2.4 ); gl_FragColor = vec4( uC * uK * f * ${k}, 1. ); }` });
  const coneMat = soft('#ffcf94', 'pow( max( vUv.y, 0. ), 2.2 ) * .55'), coneGeo = new THREE.CylinderGeometry(.16, 3.3, 7.2, 28, 1, true).translate(0, -3.6, 0), cones = new THREE.InstancedMesh(coneGeo, coneMat, U.lamps.length); coneMat.vertexShader = coneMat.vertexShader.replace('modelViewMatrix * vec4', 'modelViewMatrix * instanceMatrix * vec4').replace('varying vec2 vUv;', `uniform float uLit; varying float vOn; ${ON} varying vec2 vUv;`).replace('vUv = uv;', 'vUv = uv; vOn = townOn( instanceMatrix[3].x, uLit );'); coneMat.fragmentShader = coneMat.fragmentShader.replace('varying vec2 vUv;', 'varying vec2 vUv; varying float vOn;').replace('uC * uK', 'uC * uK * vOn'); U.lamps.forEach((p, i) => cones.setMatrixAt(i, new THREE.Matrix4().makeTranslation(p.x, p.y - .06, p.z))); cones.frustumCulled = false; cones.renderOrder = 4; scene.add(cones);
  const lens = U.beacons.map((p, i) => { const m = new THREE.Mesh(new THREE.CapsuleGeometry(i === 1 ? .5 : .11, i === 1 ? .4 : .16, 6, 16), new THREE.MeshStandardMaterial({ color: '#5a0806', roughness: .2, emissive: '#ff2a12', emissiveIntensity: 0 })); m.position.copy(p); scene.add(m); return m; });

  /* enlace de microondas: haz fino, con los datos viajando como pulsos de luz */
  const { from, to } = world.link, way = to.clone().sub(from), LEN = way.length(), beam = new THREE.Mesh(new THREE.CylinderGeometry(1.1, .3, LEN, 40, 1, true).rotateX(Math.PI / 2).translate(0, 0, LEN / 2), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { uT: U.t, uK: val(0) },
    vertexShader: 'varying float z; varying vec3 n, v; void main(){ z = position.z; vec4 p = modelViewMatrix * vec4( position, 1. ); n = normalize( normalMatrix * normal ); v = normalize( -p.xyz ); gl_Position = projectionMatrix * p; }',
    fragmentShader: 'varying float z; varying vec3 n, v; uniform float uT, uK; void main(){ float f = pow( abs( dot( normalize( n ), normalize( v ) ) ), 3. ), a = fract( z / 44. - uT * .5 ), pk = pow( smoothstep( .35, .985, a ), 4. ) * smoothstep( 1., .985, a ), wv = .6 + .4 * sin( z * 1.1 - uT * 9. ); float e = smoothstep( 0., 3., z ); gl_FragColor = vec4( vec3( .16, .42, 1.6 ) * f * e * uK * ( .05 * wv + pk * 1.3 ) + vec3( .8, .95, 1.2 ) * pk * pow( f, 4. ) * uK * 3., 1. ); }' }));
  beam.position.copy(from); beam.lookAt(to); beam.frustumCulled = false; beam.renderOrder = 5; scene.add(beam);

  scene.traverse(o => { if (o.isLight) o.layers.enableAll(); });
  let w = 0, h = 0, dpr = Math.min(Math.max(1, devicePixelRatio), tier.dpr), portrait = false; const mirrorRT = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 0, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }); U.mirror.tMirror.value = mirrorRT.texture;
  function resize() {
    const r = canvas.getBoundingClientRect(); if (Math.abs(r.width - w) < 1 && Math.abs(r.height - h) < 1) return; w = r.width; h = r.height; if (!w || !h) return; renderer.setPixelRatio(dpr); renderer.setSize(w, h, false); const b = renderer.getDrawingBufferSize(U.wire.uRes.value); U.wire.uMin.value = .95 * dpr; post.size(b.x, b.y); mirrorRT.setSize(Math.round(b.x * tier.mirror), Math.round(b.y * tier.mirror)); portrait = w / h < .95; cam.aspect = w / h;
  }

  /* reflejo plano: la escena vista desde debajo de la superficie, recortada en el plano */
  const plane = new THREE.Plane(), clip = new THREE.Vector4(), q4 = new THREE.Vector4(), fwd = V(), up = V();
  function mirror(y, bank) {
    virt.position.set(cam.position.x, 2 * y - cam.position.y, cam.position.z); cam.getWorldDirection(fwd); fwd.y *= -1; virt.layers.set(2); if (bank) virt.layers.enable(3); up.set(0, 1, 0).applyQuaternion(cam.quaternion); up.y *= -1; virt.up.copy(up); virt.lookAt(fwd.add(virt.position)); virt.near = cam.near; virt.far = cam.far; virt.updateMatrixWorld(); virt.projectionMatrix.copy(cam.projectionMatrix);
    U.mirror.uMM.value.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(virt.projectionMatrix).multiply(virt.matrixWorldInverse);
    plane.setComponents(0, 1, 0, -y - .01).applyMatrix4(virt.matrixWorldInverse); clip.set(plane.normal.x, plane.normal.y, plane.normal.z, plane.constant); const e = virt.projectionMatrix.elements; q4.set((Math.sign(clip.x) + e[8]) / e[0], (Math.sign(clip.y) + e[9]) / e[5], -1, (1 + e[10]) / e[14]); clip.multiplyScalar(2 / clip.dot(q4)); e[2] = clip.x; e[6] = clip.y; e[10] = clip.z + 1; e[14] = clip.w; virt.projectionMatrixInverse.copy(virt.projectionMatrix).invert();
    U.reflective.forEach(o => o.visible = false); renderer.setRenderTarget(mirrorRT); renderer.clear(); renderer.render(scene, virt); U.reflective.forEach(o => o.visible = true);
  }

  const pos = V(), tgt = V(), dirV = V(), lookV = V(), shot = { pos: V(0, 0, 0) }, mouse = { x: 0, y: 0, tx: 0, ty: 0 }, focus = V(); let sky7At = null, eco = false, count = 0, envAt = -1, lastU = -1, shadowed = false;
  if (!still && matchMedia('(hover: hover)').matches) addEventListener('pointermove', e => { mouse.tx = e.clientX / innerWidth * 2 - 1; mouse.ty = e.clientY / innerHeight * 2 - 1; }, { passive: true });
  /* luz y cielo para un punto del recorrido */
  function tone(u) {
    let d = 0; while (d < DAY.length - 2 && u > DAY[d + 1].k) d++; const A = DAY[d], B = DAY[d + 1], k = clamp((u - A.k) / (B.k - A.k)), n = key => lerp(A[key], B[key], k), col = (key, o) => o.copy(A[key]).lerp(B[key], k), lit = n('lit');
    const dir = U.sunDir.value.copy(A.dir).lerp(B.dir, k).normalize(), S = sky.U; if (sunAt.dot(dir) < .99999) sunAt.copy(dir); sun.position.copy(sunAt); col('sunC', sun.color); sun.intensity = n('sun'); U.sunCol.value.copy(sun.color).multiplyScalar(sun.intensity); U.amb.value.copy(tmpC.copy(A.hor).lerp(B.hor, k)).lerp(tmpD.copy(A.top).lerp(B.top, k), .45).multiplyScalar(n('env') * .85); col('top', S.uTop.value); col('hor', S.uHor.value).multiplyScalar(1.12); col('low', S.uLow.value); S.uDusk.value.copy(DUSK).multiplyScalar(n('dusk')); S.uSun.value.copy(sun.color).multiplyScalar(clamp(sun.intensity / 4) * (1 - .8 * smooth(4.45, 5, u) * (1 - smooth(6.3, 6.36, u)))); S.uDir.value.copy(dir); S.uDisc.value = u > 4.46 && u < 6.36 ? .12 : 1; S.uStar.value = n('star'); S.uCloud.value = n('cloud');
    return { A, B, k, n, col, lit, dir, S };
  }
  function draw(p, time, dt) {
    resize(); if (!w || !h) return; renderer.info.reset();
    // `sky` es el punto del recorrido completo (6 a 7: regreso al inicio); `u`, el mismo punto visto por la escena
    const i = Math.min(N, Math.floor(p)), f = p - i, sky7 = i === N ? N + f : i + (f <= 0 ? 0 : ease(f)), u = sky7 > N + .5 ? 0 : Math.min(N, sky7); fly(sky7, shot); pos.copy(shot.pos); if (portrait) shot.yaw += lerp(TALL[i], TALL[i + 1], sky7 - i); const dist = shot.far, calm = i === N && f > 0 ? 0 : 1;
    mouse.x = lerp(mouse.x, mouse.tx, 1 - Math.exp(-dt * 3)); mouse.y = lerp(mouse.y, mouse.ty, 1 - Math.exp(-dt * 3)); dirV.set(Math.sin(shot.yaw) * Math.cos(shot.pitch), Math.sin(shot.pitch), -Math.cos(shot.yaw) * Math.cos(shot.pitch)); tgt.copy(pos).addScaledVector(dirV, dist); const sway = dist * .022;
    if (!still) { pos.x += Math.sin(time * .23) * dist * .009 * calm; pos.y += Math.sin(time * .17 + 1) * dist * .004 * calm; } pos.x += mouse.x * sway; pos.y -= mouse.y * sway * .5; if (portrait) pos.addScaledVector(dirV, -.12 * dist * (calm || 1)); pos.y = Math.max(pos.y, height(pos.x, pos.z) + 1.5); cam.position.copy(pos); cam.lookAt(calm ? tgt : lookV.copy(pos).add(dirV));
    // el tema queda a la derecha del texto; en vertical, arriba
    if (portrait) cam.setViewOffset(w, h, 0, h * (.17 + .09 * (1 - clamp(u))), w, h); else cam.setViewOffset(w, h, -w * clamp((w - 700) / 5200, .04, .12), 0, w, h);
    cam.fov = portrait ? Math.min(66, shot.f * 1.42) : shot.f; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); U.view.frame++; U.view.eye.copy(pos); U.view.focal = cam.projectionMatrix.elements[5] * h * dpr / 2; for (const g of U.grass) g.mesh.visible = Math.hypot(g.x - pos.x, g.z - pos.z) - g.r < (tier.lite ? 70 : 130);

    sky7At = sky7; const { A, B, k, n, col, lit, dir, S } = tone(sky7); S.uT.value = time; sky.mesh.position.copy(pos);
    // el cielo que ilumina la escena se precalcula al cargar; aquí se mezclan los dos más cercanos, sin saltos
    { let e = 0; while (e < envs.length - 2 && sky7 > envs[e + 1][0]) e++; const q = clamp((sky7 - envs[e][0]) / (envs[e + 1][0] - envs[e][0])), id = e + q; if (Math.abs(id - envAt) > .012) { scene.environment = sky.blend(envs[e][1], envs[e + 1][1], q); envAt = id; } scene.environmentIntensity = n('env'); }
    U.t.value = still ? 3 : time; U.lit.value = lit; U.wet.value = n('wet'); const night = smooth(.3, .85, lit), glow = q => lampOn(q.x, lit); world.M.luz.emissiveIntensity = 9 * (1 - .75 * smooth(4.8, 5.6, u)); U.face.emissiveIntensity = .05 + night * .22;
    U.wire.uT.value = still ? .35 : time; U.wire.uPower.value = lerp(10, 7, night); U.wire.uWire.value.set('#25282c').lerp(tmpC.set('#12161f'), night); U.wire.uSky.value.copy(S.uHor.value).multiplyScalar(.6);
    sun.shadow.intensity = 1; sun.shadow.autoUpdate = sun.intensity > .01;

    { const near = smooth(3.4, 3.85, u) * (1 - smooth(4.3, 4.6, u)), site = smooth(4.3, 4.7, u) * (1 - smooth(5.6, 5.9, u)), tower = smooth(5.1, 5.75, u); lampSpot.intensity = 235 * near * night; lampSpot.shadow.autoUpdate = near > 0; [site, site, tower].forEach((k, i) => town.foco[i * 12 + 3] = FOCO[i][3] * k * night); town.state[3] = u > 4.3 ? 1 : 0; }
    focus.copy(pos).lerp(tgt, .55); town.state[0] = u > 2.9 ? lit : 0; town.state[1] = 290; town.state[2] = 26;
    coneMat.uniforms.uK.value = .085 * (1 - smooth(4.6, 5.2, u)); cones.visible = lit > .1;
    const flash = still ? 1 : .3 + .7 * Math.pow(.5 + .5 * Math.sin(time * 2.1), 3); lens.forEach(m => { m.material.emissiveIntensity = (.15 + night * 14) * flash; });
    const link = smooth(5.1, 5.8, u) * (1 - smooth(6, 6.3, sky7)); beam.material.uniforms.uK.value = link; beam.visible = link > .01;

    world.zone(u); world.drive.update(u, dt, still); world.cars(u, still ? 0 : dt); world.sparks(u, still); world.crew.update(still ? 0 : dt, cam); if (!still) world.wind(time);
    const g = post.light, lamps = [...U.lamps.map(q => ({ q, c: [1, .72, .42], k: .017 * glow(q) })), { q: SITE, c: [1, .9, .74], k: .025 },  ...U.beacons.map((q, j) => ({ q, c: [1, .10, .05], k: (j === 1 ? .03 : .007) * flash }))].map(o => ({ ...o, e: o.q.distanceTo(focus) })).sort((x, y) => x.e - y.e);
    for (let j = 0; j < post.LAMPS; j++) { const o = lamps[j]; if (o && lit > .06) { g.uLamp.value[j].set(o.q.x, o.q.y, o.q.z, o.k * (o.c[0] === 1 && o.c[1] === .72 ? 1 : night) * (o.c[1] > .5 && o.k > .02 ? 1 - .85 * smooth(4.7, 5.4, u) : 1)); g.uLampC.value[j].set(...o.c); } else g.uLamp.value[j].w = 0; }
    g.uSunDir.value.copy(dir); g.uSunCol.value.copy(U.sunCol.value); g.uVol.value = n('vol'); g.uFar.value = Math.min(sun.shadow.camera.far * .95, 190); g.uT.value = still ? 0 : time; g.uAO.value = 1;
    const m = post.mix; col('fog', m.uFog.value); col('glow', m.uGlow.value); m.uDens.value = n('dens'); const o = post.out; o.toneMappingExposure.value = n('exp'); o.uLift.value.fromArray(A.lift).lerp(tmpV.fromArray(B.lift), k); o.uGain.value.fromArray(A.gain).lerp(tmpV.fromArray(B.gain), k); o.uSat.value = n('sat'); o.uCon.value = n('con'); o.uT.value = still ? 0 : time; o.uPx.value.set(1 / U.wire.uRes.value.x, 1 / U.wire.uRes.value.y); o.uSharp.value = clamp((devicePixelRatio - dpr) * .9, 0, .75); o.uBloom.value = lerp(.2, .2, night);

    const river = u > 1.1 && u < 2.95, wet = U.wet.value; U.mirror.uMirror.value = 0; count++; const moving = Math.abs(sky7 - lastU) > 2e-4; lastU = sky7; if (shadowed && !eco && (river || (wet > .02 && u < 5.4))) { if (!tier.lite || moving || count % 2 === 1) mirror(river ? WATER : G + .06, river); U.mirror.uMirror.value = river ? smooth(1.1, 1.3, u) * (1 - smooth(2.75, 2.95, u)) : 1; }
    renderer.shadowMap.needsUpdate = !shadowed || count % (tier.lite ? (moving ? 2 : 4) : 1) === 0;
    post.render(scene, cam, sun); shadowed = true;
  }
  const tmpC = new THREE.Color(), tmpD = new THREE.Color(), tmpV = V();
  const envs = [], bake = u => { tone(u); envs.push([u, sky.bake()]); }, bakeAt = u => { tone(u); const e = sky.bake(); if (sky7At !== null) tone(sky7At); return e; }; bake(0); await rest(); bake(2.3); await rest(); mark('cielos'); await assets.early; mark('texturas'); await upload(renderer, assets.T, rest); mark('subidas');
  /* materiales por grupos, para no trabar la página. El navegador los compila en paralelo */
  const done = new Set(), compile = async (list, pause = rest) => {
    scene.environment ||= envs[0][1]; const wait = []; let t0 = performance.now(); for (const o of list) { const key = o.material.uuid + !!o.isInstancedMesh + !!o.instanceColor + o.receiveShadow; if (done.has(key)) continue; done.add(key); renderer.setRenderTarget(post.target); wait.push(renderer.compileAsync(o, cam, scene)); renderer.setRenderTarget(null); if (performance.now() - t0 > 7) { await pause(); t0 = performance.now(); } }
    await Promise.all(wait);
  };
  const meshes = () => { const all = []; scene.traverse(o => { if (o.isMesh) all.push(o); }); return all; }, inside = o => { for (; o; o = o.parent) if (!o.visible) return false; return true; };
  /* sube la geometría a la tarjeta antes de que haga falta, dibujándola en un cuadro diminuto: así no hay tirones al llegar a cada escena */
  const speck = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: tier.msaa }), warm = list => { const all = meshes(), was = all.map(o => [o.visible, o.frustumCulled]), on = new Set(list), up = []; for (const o of list) for (let g = o.parent; g; g = g.parent) if (!g.visible) { up.push(g); g.visible = true; } all.forEach(o => { o.visible = on.has(o); o.frustumCulled = false; }); const auto = renderer.shadowMap.needsUpdate; renderer.shadowMap.needsUpdate = false; renderer.setRenderTarget(speck); renderer.render(scene, cam); renderer.setRenderTarget(null); renderer.shadowMap.needsUpdate = auto; up.forEach(g => g.visible = false); all.forEach((o, i) => { [o.visible, o.frustumCulled] = was[i]; }); };
  /* 1. lo que se ve al comienzo: con esto ya puede arrancar */
  let shown = null; const prepare = async () => { tone(0); world.zone(0); world.drive.update(1.1, .016, still); const list = meshes().filter(inside), post2 = Promise.all(post.compile()); shown = new Set(list); await compile(list); await post2; mark('compilado'); draw(0, 0, .016); mark('primer cuadro'); await rest(); for (const v of [1.5, 1, .5, 0, 0]) { draw(v, 0, .016); await rest(); } shadowed = false; draw(0, 0, .016); draw(0, 0, .016); mark('listo'); };
  /* 2. lo demás, mientras se lee la portada: texturas, cielos y piezas del pueblo y de la noche. `open` dice hasta qué parada se puede avanzar sin tirones */
  let open = 0; const idle = () => new Promise(r => requestAnimationFrame(() => setTimeout(r)));
  const finish = async () => {
    const list = meshes(), n = tier.low ? 4 : 6; list.sort((a, b) => shown.has(b) - shown.has(a)); await compile(list, idle); for (let i = 0; i < list.length; i += n) { if (i % (n * 4) === 0 && shown.has(list[i]) === false) open = 1; warm(list.slice(i, i + n)); await idle(); } open = 1;
    await assets.late; await upload(renderer, assets.T, idle); open = 2; for (const u of [2.7, 3, 3.14, 3.28, 3.4, 3.5, 3.6, 3.68, 3.8, 4, 4.2, 4.46, 4.75, 5.1, 6, 6.36, 6.46, 6.56, 7]) { await idle(); bake(u); if (sky7At !== null) tone(sky7At); }
    release(assets.T); open = N + 1; mark('completo');
  };
  /* si el equipo no alcanza, baja la resolución antes que la fluidez */
  let slow = 0, seen = 0; const pace = dt => { if (open <= N || seen < 150) { seen++; return; } if (dt > .036 && dt < .2) slow++; else slow = Math.max(0, slow - .5); if (slow < 50) return; slow = 0; if (dpr > .8) { dpr = Math.max(.75, dpr - .12); w = 0; } else if (!eco) { eco = true; cam.layers.disable(1); sun.shadow.mapSize.set(1024, 1024); sun.shadow.map?.dispose(); sun.shadow.map = null; } };
  return { draw, pace, envs, bakeAt, late: assets.late, read: world.read, tier, gpu, kind, prepare, finish, get open() { return open; }, SHOTS, renderer, scene, cam, U, world, DAY, info: () => renderer.info.render, size: () => [w, h, dpr, eco], setScale: v => { dpr = v; w = 0; eco = false; cam.layers.enable(1); } };
}
