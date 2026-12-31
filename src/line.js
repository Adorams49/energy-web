/* El recorrido: cámara, hora del día y dibujo. `p` va de 0 (portada) a 6 (torre de telecomunicaciones). */
import * as THREE from 'three';
import { V, clamp, lerp, smooth, height } from './kit.js';
import { buildWorld } from './world.js';

/* cámara por parada: posición, punto de mira y ángulo de visión */
const SHOTS = [
  { p: [-66, 29, 76], t: [30, 13, -30], f: 40 },
  { p: [-27, 11, 40], t: [3, 5.4, 0], f: 40 },
  { p: [96, 9, 31], t: [139, 23, -12], f: 46 },
  { p: [354, 6.5, 19], t: [378, 7.6, -4], f: 42 },
  { p: [481.1, 2.6, 19.5], t: [485.3, 2.5, 12.4], f: 40 },
  { p: [560, 9, 16], t: [589, 9.5, -20], f: 42 },
  { p: [697, 72, 9], t: [660, 61, -26], f: 44 },
].map(s => ({ p: V(...s.p), t: V(...s.t), f: s.f }));
const POS = new THREE.CatmullRomCurve3(SHOTS.map(s => s.p), false, 'centripetal'), TGT = new THREE.CatmullRomCurve3(SHOTS.map(s => s.t), false, 'centripetal');

/* hora del día: cielo alto, horizonte, luz, suelo, curvas, intensidad del sol y del ambiente, ventanas */
const DAY = [
  [0, '#86b0e6', '#edf3fb', '#fff4e2', '#f3f6fc', '#5c75cf', 2.5, 1.55, 0],
  [2.2, '#7fa8e3', '#e8f0fb', '#fff1da', '#f1f5fc', '#5c75cf', 2.6, 1.5, 0],
  [3.1, '#86a4e0', '#ffe9d2', '#ffd9a6', '#eef1fa', '#5c75cf', 2.5, 1.35, 0],
  [4, '#1b2f8a', '#e9875a', '#ffb084', '#5a6cb4', '#a9b8ec', 1.1, 1.15, .62],
  [5, '#0f2070', '#a9608a', '#c9b4ff', '#41539f', '#93a5e6', 1.0, 1.05, .85],
  [6, '#050e33', '#22378f', '#a9bcff', '#26367c', '#7d92df', .95, .95, 1],
].map(([k, ...v]) => [k, ...v.map(x => typeof x === 'string' ? new THREE.Color(x) : x)]);

export function startLine(canvas, still) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(40, 1, .3, 1800), fog = scene.fog = new THREE.Fog('#fff', 90, 700);
  const uFog = { value: fog.color }, uFogR = { value: new THREE.Vector2(90, 700) }, c = h => ({ value: new THREE.Color(h) });
  const U = {
    lamps: [], beacons: [],
    land: { uLand: c('#fff'), uLine: c('#5c75cf') },
    wire: { uRes: { value: new THREE.Vector2() }, uT: { value: 0 }, uMin: { value: 1.3 }, uWire: c('#24367f'), uPulse: c('#f0431e'), uFog, uFogR },
    glass: { uLit: { value: 0 }, uOff: c('#8c9fd2'), uOn: c('#ffd257'), uFog, uFogR },
  };
  const world = buildWorld(U); scene.add(world.root);
  const sun = new THREE.DirectionalLight('#fff', 2.5), amb = new THREE.HemisphereLight('#fff', '#aebde6', 1.5); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0006; sun.shadow.normalBias = .06; sun.shadow.radius = 3; scene.add(sun, sun.target, amb);

  /* cielo con estrellas */
  const sky = new THREE.Mesh(new THREE.SphereGeometry(1500, 32, 20), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, uniforms: { uTop: c('#fff'), uHor: uFog, uStar: { value: 0 } },
    vertexShader: 'varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1. ); }',
    fragmentShader: `varying vec3 d; uniform vec3 uTop, uHor; uniform float uStar; float h( vec3 p ){ return fract( sin( dot( p, vec3( 12.99, 78.23, 37.72 ) ) ) * 43758.5453 ); }
      void main(){ vec3 n = normalize( d ); float y = max( n.y, 0. ); vec3 c = mix( uHor, uTop, pow( smoothstep( .02, .62, y ), .7 ) ); vec3 g = n * 170., i = floor( g ); float s = step( .9965, h( i ) ) * smoothstep( .45, .1, length( fract( g ) - .5 ) ) * smoothstep( .06, .3, y ); c += s * uStar * .9; gl_FragColor = vec4( c, 1. );
        #include <colorspace_fragment>
      }`,
  })); sky.renderOrder = -1; scene.add(sky);

  /* brillos: luminarias y balizas */
  const gc = document.createElement('canvas'); gc.width = gc.height = 128; const g2 = gc.getContext('2d'), gr = g2.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.12, 'rgba(255,255,255,.75)'); gr.addColorStop(.4, 'rgba(255,255,255,.16)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g2.fillStyle = gr; g2.fillRect(0, 0, 128, 128);
  const glowTex = new THREE.CanvasTexture(gc), glow = (at, color, s) => { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, fog: false })); m.position.copy(at); m.scale.setScalar(s); scene.add(m); return m; };
  const lamps = U.lamps.map(p => glow(p, '#ffc95c', 5)), beacons = U.beacons.map((p, i) => glow(p, '#ff4a26', i ? 14 : 5));

  /* luz de trabajo: medidor, obra y punta de la torre */
  const lights = [[484.8, 3.7, 16.4, 26, 9], [594, 13, -8, 620, 46], [672, 78, -10, 1100, 60]].map(([x, y, z, power, far]) => { const l = new THREE.PointLight('#ffd9a0', 0, far, 1.8); l.position.set(x, y, z); l.userData.power = power; scene.add(l); return l; });

  /* anillos de señal entre las dos antenas */
  const rings = [], { from, to } = world.link, way = to.clone().sub(from), face = new THREE.Quaternion().setFromUnitVectors(V(0, 0, 1), way.clone().normalize());
  for (let i = 0; i < 9; i++) { const m = new THREE.Mesh(new THREE.TorusGeometry(1, .035, 8, 48), new THREE.MeshBasicMaterial({ color: '#ffcb05', transparent: true, depthWrite: false, fog: false })); m.quaternion.copy(face); scene.add(m); rings.push(m); }

  let w = 0, h = 0, dpr = Math.min(devicePixelRatio, 1.75), portrait = false;
  function resize() {
    const r = canvas.getBoundingClientRect(); if (r.width === w && r.height === h) return; w = r.width; h = r.height; if (!w || !h) return;
    renderer.setPixelRatio(dpr); renderer.setSize(w, h, false); renderer.getDrawingBufferSize(U.wire.uRes.value); U.wire.uMin.value = 1.15 * dpr;
    portrait = w / h < .95; cam.aspect = w / h;
  }

  const pos = V(), tgt = V(), mix = new THREE.Color(), mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  if (!still && matchMedia('(hover: hover)').matches) addEventListener('pointermove', e => { mouse.tx = e.clientX / innerWidth * 2 - 1; mouse.ty = e.clientY / innerHeight * 2 - 1; }, { passive: true });
  const bound = curve => u => { const n = SHOTS.length - 1; return curve.getPoint(clamp(u / n)); }, posAt = bound(POS), tgtAt = bound(TGT);

  function draw(p, time, dt) {
    resize(); if (!w || !h) return;
    // se detiene en cada parada y viaja entre ellas
    const i = Math.min(5, Math.floor(p)), f = p - i, u = i + (f <= 0 ? 0 : (t => t * t * t * (t * (t * 6 - 15) + 10))(clamp((f - .14) / .72)));
    pos.copy(posAt(u)); tgt.copy(tgtAt(u));
    mouse.x = lerp(mouse.x, mouse.tx, 1 - Math.exp(-dt * 3)); mouse.y = lerp(mouse.y, mouse.ty, 1 - Math.exp(-dt * 3));
    let dist = pos.distanceTo(tgt); const sway = dist * .025; pos.x += mouse.x * sway; pos.y -= mouse.y * sway * .5;
    if (portrait) pos.sub(tgt).multiplyScalar(1.12).add(tgt);
    pos.y = Math.max(pos.y, height(pos.x, pos.z) + 1.7);
    cam.position.copy(pos); cam.lookAt(tgt);
    // el tema queda a la derecha del texto; en vertical, arriba (y más arriba en la portada, que lleva más texto)
    if (portrait) cam.setViewOffset(w, h, 0, h * (.17 + .09 * (1 - clamp(u))), w, h); else cam.setViewOffset(w, h, -w * clamp((w - 700) / 4000, .05, .15), 0, w, h);
    const a = SHOTS[i], b = SHOTS[i + 1], fov = lerp(a.f, b.f, u - i); cam.fov = portrait ? Math.min(64, fov * 1.42) : fov; cam.updateProjectionMatrix();

    let d = 0; while (d < DAY.length - 2 && u > DAY[d + 1][0]) d++; const A = DAY[d], B = DAY[d + 1], k = smooth(0, 1, (u - A[0]) / (B[0] - A[0]));
    const col = (n, out) => out.copy(A[n]).lerp(B[n], k), num = n => lerp(A[n], B[n], k), lit = num(8);
    col(1, sky.material.uniforms.uTop.value); col(2, fog.color); col(3, sun.color); col(4, U.land.uLand.value); col(5, U.land.uLine.value); sun.intensity = num(6); amb.intensity = num(7);
    amb.color.copy(sky.material.uniforms.uTop.value).lerp(mix.set('#ffffff'), .72 - lit * .3); amb.groundColor.set('#b9c6ea').lerp(mix.set('#3a4a9a'), lit);
    fog.near = uFogR.value.x = lerp(110, 60, lit); fog.far = uFogR.value.y = lerp(760, 620, lit);
    U.wire.uWire.value.set('#24367f').lerp(mix.set('#8ea2ea'), smooth(.3, .8, lit)); U.wire.uPulse.value.set('#f0431e').lerp(mix.set('#ffd23a'), smooth(.2, .7, lit));
    U.glass.uLit.value = lit; U.glass.uOff.value.set('#8c9fd2').lerp(mix.set('#2c3f8f'), lit); sky.material.uniforms.uStar.value = smooth(.8, 1, lit); sky.position.copy(pos);
    U.wire.uT.value = still ? .35 : time;

    dist = pos.distanceTo(tgt); const ext = clamp(dist * 1.15, 9, 95), ang = lerp(.9, .32, smooth(2.2, 4, u));
    sun.position.set(tgt.x - 60, tgt.y + 110 * ang, tgt.z + 62); sun.target.position.copy(tgt); const s = sun.shadow.camera;
    if (Math.abs(s.right - ext) > .5) { s.left = s.bottom = -ext; s.right = s.top = ext; s.near = 1; s.far = 320; s.updateProjectionMatrix(); sun.shadow.normalBias = ext * .0016; }

    lights.forEach(l => { l.intensity = l.userData.power * smooth(.35, .8, lit); });
    lamps.forEach(m => { m.material.opacity = smooth(.3, .7, lit) * .9; m.visible = lit > .3; });
    const blink = still ? 1 : .35 + .65 * Math.pow(.5 + .5 * Math.sin(time * 2.6), 2); beacons.forEach(m => { m.material.opacity = smooth(.4, .9, lit) * blink; m.visible = lit > .4; });
    rings.forEach((m, n) => { const t = still ? n / 9 : (n / 9 + time * .07) % 1; m.visible = u > 5.1; m.position.copy(from).addScaledVector(way, t); m.scale.setScalar(1.1 + Math.sin(t * Math.PI) * 5); m.material.opacity = Math.sin(t * Math.PI) * .9 * smooth(5.1, 5.8, u); });
    renderer.render(scene, cam);
  }
  /* si el equipo no alcanza, baja la resolución antes que la fluidez */
  let slow = 0; const pace = dt => { if (dt > .028 && dt < .2) slow++; else slow = Math.max(0, slow - .5); if (slow > 40 && dpr > 1) { dpr = Math.max(1, dpr - .35); slow = 0; w = 0; } };
  return { draw, pace, read: world.read, compile: () => renderer.compileAsync(scene, cam) };
}
