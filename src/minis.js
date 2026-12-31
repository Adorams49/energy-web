/* Escenas en miniatura que acompañan la página después del recorrido. Usan los modelos, las texturas y la tarjeta que el recorrido
   ya cargó: no descargan nada. Cada una se dibuja solo mientras se ve y se copia a su propio lienzo, que baja con la página.
   Una unidad es un metro; el suelo está en y = 0 y `H` es cuántos metros caben a lo alto. */
import * as THREE from 'three';
import { V, at, Steel, makeWires, lerp } from './kit.js';
import { contact } from './cars.js';

const PI = Math.PI, FOV = 13, TILT = .085, R = .38, KIND = { pickup: { fx: 1.66, rx: -1.62, w: .8, k: 1 }, sedan: { fx: 1.36, rx: -1.34, w: .765, k: .842 } };
const val = v => ({ value: v });

export async function makeMinis(line, still, idle) {
  const { renderer, world, envs, tier } = line, { P, M, crew } = world, list = [];
  const NIGHT = envs.find(e => e[0] >= 4.2)?.[1] || envs[0][1];

  /* copias de los materiales: así no se recompilan cuando el recorrido y una miniatura se ven a la vez */
  const bank = lit => { const made = {}; return name => made[name] ||= (() => {
    const src = M[name] || M.acero, m = src.clone(), hook = src.onBeforeCompile;
    if (/^(luz|ventana|follaje)$/.test(name)) { m.onBeforeCompile = (s, r) => { hook.call(m, s, r); if (s.uniforms.uLit) s.uniforms.uLit = val(lit); }; m.customProgramCacheKey = () => 'mini-' + name; }
    if (name === 'luz') m.emissiveIntensity = lit * 7; return m; })(); };
  const skins = new Map(), skin = m => { if (!skins.has(m)) skins.set(m, m.clone()); return skins.get(m); };

  function stage(id, H, night, build) {
    const canvas = document.getElementById(id); if (!canvas) return;
    const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(FOV, 2, 1, 400), mat = bank(night ? 1 : 0), ticks = [], own = { uRes: val(new THREE.Vector2(1, 1)), uT: val(.35), uMin: val(1.3), uWire: val(new THREE.Color(night ? '#5d6f9e' : '#2a3350')), uSky: val(new THREE.Color('#8fa3b8')), uPulse: val(new THREE.Color('#2f7dff')), uPower: val(night ? 7 : 5) };
    scene.environment = night ? NIGHT : envs[0][1]; scene.environmentIntensity = night ? 1.5 : .85;
    const sun = new THREE.DirectionalLight(night ? '#a9c0ff' : '#ffeacb', night ? 1.5 : 4.4); sun.position.set(night ? 22 : -24, 34, 26); sun.castShadow = true; sun.shadow.mapSize.set(tier.low ? 1024 : 2048, tier.low ? 512 : 1024); sun.shadow.bias = -.0006; sun.shadow.normalBias = .03; sun.shadow.radius = 2.5; scene.add(sun, sun.target);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(260, 34).rotateX(-PI / 2), new THREE.ShadowMaterial({ color: '#050e33', opacity: night ? .55 : .24 })); floor.receiveShadow = true; scene.add(floor);
    const s = { canvas, ctx: canvas.getContext('2d'), scene, cam, sun, H, own, ticks, foot: night ? .1 : .055, on: false, dirty: true, half: 40, w: 0, h: 0, t: 0 };

    const model = (name, { x = 0, y = 0, z = 0, ry = 0, s: k = 1, tint, parent = scene } = {}) => {
      const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; g.scale.setScalar(k);
      for (const q of P[name]) {
        let m = mat(q.material); if (tint && /^(repello|carro)$/.test(q.material)) { m = m.clone(); m.color.set(tint); }
        const o = /^(luz|ventana)$/.test(q.material) ? new THREE.InstancedMesh(q.geometry, m, 1) : new THREE.Mesh(q.geometry, m); if (o.isInstancedMesh) { o.setMatrixAt(0, q.matrix); o.frustumCulled = false; } else { o.matrixAutoUpdate = false; o.matrix.copy(q.matrix); }
        const use = i => { q.geometry.index = q.levels[Math.min(i, q.levels.length - 1)]; if (!q.geometry.index.count) q.geometry.index = q.levels[0]; }; o.onBeforeRender = () => use(H < 8 ? 0 : 1); o.onBeforeShadow = () => use(1);
        o.castShadow = !/^(logo|cristal|malla)$/.test(q.material); o.receiveShadow = q.material !== 'cristal'; g.add(o);
      }
      parent.add(g); return g;
    };
    const person = ({ dress, ...o }) => {
      const p = crew.add({ y: 0, parent: scene, dress, ...o }); crew.list.splice(crew.list.indexOf(p), 1);
      p.g.traverse(q => { if (q.isMesh) { q.frustumCulled = false; q.castShadow = true; if (!dress) q.material = skin(q.material); } }); p.mixer.update(0); ticks.push(dt => p.mixer.update(dt)); return p;
    };
    const lap = (g, dir, speed, pad) => ticks.push(dt => { const e = s.half + pad; g.position.x += dir * speed * dt; if (g.position.x * dir > e) g.position.x = -dir * e; });
    const walker = o => { const dir = o.dir || 1, p = person({ clip: 'camina', ...o, ry: dir * PI / 2 }); lap(p.g, dir, crew.stride() * (o.s || 1), 2); return p; };
    const vehicle = (kind, { x = 0, z = 0, dir = 1, ry = dir > 0 ? 0 : PI, speed = 0, tint } = {}) => {
      const K = KIND[kind], g = new THREE.Group(), body = model(kind, { tint, parent: g }), spins = []; g.position.set(x, 0, z); g.rotation.y = ry; scene.add(g);
      for (const a of [K.fx, K.rx]) for (const b of [-1, 1]) { const w = new THREE.Group(); w.position.set(a, R * K.k, b * K.w); w.rotation.y = b > 0 ? 0 : PI; w.scale.setScalar(K.k); spins.push([model('rueda', { parent: w }), b]); g.add(w); }
      contact([at(0, .012, 0, 0, kind === 'sedan' ? .86 : 1)], g).frustumCulled = false;
      if (night) { const beam = new THREE.Mesh(new THREE.PlaneGeometry(11, 4.4).rotateX(-PI / 2).translate(7.6, .03, 0), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexShader: 'varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1. ); }', fragmentShader: 'varying vec2 u; void main(){ float k = pow( 1. - u.x, 1.6 ) * smoothstep( 0., .06, u.x ) * smoothstep( .5, .12, abs( u.y - .5 ) ); gl_FragColor = vec4( vec3( 1., .86, .62 ) * 1.4, k * .5 ); }' })); g.add(beam); }
      if (speed) { lap(g, dir, speed, 9); let r = 0; ticks.push((dt, t) => { r += speed * dt; for (const [n, b] of spins) n.rotation.z = -r / (R * K.k) * b; body.position.y = Math.sin(t * 7) * .008; body.rotation.z = Math.sin(t * 2.3) * .004; }); } return g;
    };
    /* farol: la lámpara del kit, el charco de luz en el suelo y, en algunos, una luz que toca lo que pasa por debajo */
    const pool = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexShader: 'varying vec2 u; void main(){ u = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1. ); }', fragmentShader: 'varying vec2 u; void main(){ float d = 1. - smoothstep( 0., 1., length( u ) ); gl_FragColor = vec4( vec3( 1., .72, .4 ), d * d * .55 ); }' });
    const lamp = (x, y, z, real) => { model('luminaria', { x, y, z }); if (!night) return; const m = new THREE.Mesh(new THREE.PlaneGeometry(13, 8).rotateX(-PI / 2), pool); m.position.set(x, .02, z + 2); scene.add(m); if (real) { const l = new THREE.PointLight('#ffc182', 90, 17, 1.7); l.position.set(x, y - .3, z + 2.4); scene.add(l); } };
    const steel = () => new Steel({ acero: mat('acero'), aislador: mat('aislador'), concreto: mat('concreto') }, true);
    build({ s, scene, model, person, walker, vehicle, lamp, steel, mat, wires: () => makeWires(own), tick: f => ticks.push(f) }); list.push(s);
  }

  const band = (h, k) => y => Math.floor(y / h * k) % 2 ? '#f1f2f2' : '#c43d16';
  /* torre de telecomunicaciones de once metros, con antenas y parábolas */
  const mast = (c, x, z, Ht = 10.5) => {
    const S = c.steel(), half = y => lerp(1.15, .34, Math.pow(y / Ht, .85)), lv = [...Array(9)].map((_, i) => [Ht * i / 8, half(Ht * i / 8)]); S.lattice(V(x, 0, z), lv, .11, .05, band(Ht, 7), { plates: false }); S.rod(V(x, Ht, z), V(x, Ht + 1.4, z), .025); S.build(c.scene);
    for (let i = 0; i < 3; i++) { const a = i * PI * 2 / 3 + .5; c.model('antena', { x: x + Math.sin(a) * .85, y: Ht - .9, z: z + Math.cos(a) * .85, ry: a, s: .75 }); } [[6.4, .7, .8], [7.6, -.9, .62], [4.9, -.35, .7]].forEach(([y, a, s]) => c.model('parabola', { x: x + Math.sin(a) * (half(y) + .3), y, z: z + Math.cos(a) * (half(y) + .3), ry: a, s }));
    const red = new THREE.MeshStandardMaterial({ color: '#5a0806', emissive: '#ff2a12' }), b = new THREE.Mesh(new THREE.SphereGeometry(.13, 12, 8), red); b.position.set(x, Ht + .2, z); c.scene.add(b); c.tick((_, t) => { red.emissiveIntensity = .4 + 9 * Math.pow(.5 + .5 * Math.sin(t * 2.1), 3); });
  };
  /* camión canasta con el liniero arriba, junto al poste que está en x = 0 */
  const crewAtPole = (c, x) => {
    const g = new THREE.Group(); g.position.set(x, 0, 0); c.scene.add(g); c.model('poste_trafo', { parent: g }); c.model('camion_canasta', { x: -4.6, z: 1.9, parent: g }); contact([at(-4.9, .012, 1.9, 0, 1.25)], g).frustumCulled = false;
    const arm = c.model('canasta_brazo', { x: -5.7, y: 1.05, z: 1.9, ry: .3, parent: g }), man = c.person({ who: 'electricista', clip: 'trabaja', x: 4.8, y: 8.1, ry: PI / 2 - .1, t: 5, parent: arm }); if (!still) c.tick((_, t) => { arm.rotation.y = .3 + Math.sin(t * .35) * .07; }); [-9.6, -7.9, 1.8, 3.4].forEach((q, i) => c.model('cono', { x: q, z: i % 3 ? 3.7 : 3, parent: g })); return man;
  };

  /* 1. la frase: la cuadrilla trabaja de noche y la calle sigue viva */
  stage('mini-calle', 13.4, true, c => {
    const W = c.wires(), xs = [-78, -52, -26, 0, 26, 52, 78].map(x => x + 14); xs.forEach((x, i) => { if (x !== 14) { c.model(i % 2 ? 'poste' : 'poste_trafo', { x, z: 0 }); c.lamp(x, 7.05, .2, Math.abs(x) < 45); } });
    for (let i = 0; i < xs.length - 1; i++) for (const [y, z, w] of [[11.2, 1.12, .02], [11.2, -.42, .02], [11.2, -1.12, .02], [7.6, 0, .03]]) W.add(V(xs[i] + .17, y, z), V(xs[i + 1] + .17, y, z), .7, w, 18); W.build(c.scene);
    crewAtPole(c, 14); const l = new THREE.PointLight('#ffe2b8', 160, 20, 1.6); l.position.set(8, 6, 8); c.scene.add(l);
    c.person({ who: 'obrero', clip: 'senala', x: 17.2, z: 3, ry: -2.2, t: 9 }); c.person({ who: 'ingeniera', clip: 'revisa', hold: 'tablilla', x: 18.6, z: 3.4, ry: -1.6, t: 3 });
    c.vehicle('sedan', { x: -20, z: 7.2, dir: 1, speed: 6.4, tint: '#8f1f1c' }); c.vehicle('sedan', { x: 30, z: 4.9, dir: -1, speed: 5.2, tint: '#dfe4ea' });
  });

  /* 2. especialidades: torre, transformador y grúa, paradas sobre las fotos */
  stage('mini-tres', 11.6, false, c => {
    mast(c, -11, -.6, 9.4); c.model('gabinete', { x: -8.9, z: .6 }); c.model('gabinete', { x: -7.8, z: .6 }); c.person({ who: 'electricista', clip: 'trabaja', x: -8.4, z: 1.75, ry: PI, t: 3 });
    c.model('trafo', { x: 0, y: -.32, z: -1.6, ry: .28, s: .86 }); c.person({ who: 'ingeniera', clip: 'revisa', hold: 'tablilla', x: -2.2, z: 3.2, ry: .6, t: 2 }); c.person({ who: 'obrero', clip: 'senala', x: -.7, z: 3.3, ry: -1.2, t: 4 });
    const k = .52, g = new THREE.Group(); g.position.set(10.4, 0, -1); g.scale.setScalar(k); c.scene.add(g); c.model('grua_base', { x: 1.55, parent: g }); contact([at(0, .02, 0, 0, 2)], g).frustumCulled = false; const top = c.model('grua_torre', { y: 1.5, ry: 2.5, parent: g }); if (!still) c.tick((_, t) => { top.rotation.y = 2.55 + Math.sin(t * .22) * .5; });
    c.model('tarima_bloque', { x: 7.2, z: 2.6 }); c.model('tarima_sacos', { x: 8.7, z: 2.7, ry: .1 }); c.person({ who: 'obrero', clip: 'habla', x: 10.6, z: 2.9, ry: 1, t: 6 }); c.person({ who: 'electricista', clip: 'escucha', x: 12, z: 2.7, ry: -1.3, t: 1 });
  });

  /* 3. buscador: la línea de transmisión cruza la página y el pick-up la recorre */
  stage('mini-linea', 12.6, false, c => {
    const k = .3, g = new THREE.Group(); g.scale.setScalar(k); g.position.z = -5; c.scene.add(g); const S = c.steel(), W = c.wires(), xs = [-300, -210, -120, -30, 60, 150, 240, 330], tips = xs.map(x => {
      const o = V(x, 0, 0), lv = [[0, 3.6], [6, 2.9], [11, 2.32], [15.2, 1.83], [18.6, 1.44], [21.4, 1.12], [25.8, 1.03], [30.2, .93], [32.4, .86], [36.2, .05]]; S.lattice(o, lv, .26, .13, undefined, { plates: false }); const p = [];
      for (const [h, l] of [[21.4, 6.2], [25.8, 7.4], [30.2, 5.4]]) for (const e of [-1, 1]) { const tip = V(x, h, e * l), tipX = V(x + e * l * .55, h, e * l * .6); for (const d of [-1.05, 1.05]) { S.bar(V(x + d, h, e), tipX, .15); S.bar(V(x + d * .9, h + 1.85, e), tipX, .12); } const b = tipX.clone().setY(h - 2); S.string(tipX, b); p.push(b); tip.x += 0; } p.push(V(x, 36.2, 0)); return p; });
    for (let i = 0; i < xs.length - 1; i++) for (let j = 0; j < 7; j++) W.add(tips[i][j], tips[i + 1][j], j === 6 ? 2 : 4, j === 6 ? .02 : .03, 26, j !== 6); S.build(g); W.build(g);
    [[-62, 'ocote', .42], [-47, 'laurel', .4], [-33.5, 'mango', .42], [-22, 'ocote', .36], [-4, 'guanacaste', .4], [8, 'laurel', .36], [25, 'ocote', .44], [37, 'mango', .4], [52, 'guanacaste', .42], [66, 'ocote', .4]].forEach(([x, n, s], i) => c.model('arbol_' + n, { x, z: -8 + (i % 3) * 1.4, s, ry: i * 1.7 }));
    c.vehicle('pickup', { x: -16, z: 2.4, speed: 5.6 }); c.person({ who: 'obrero', clip: 'senala', x: 14.6, z: 1, ry: -.9, t: 2 }); c.person({ who: 'electricista', clip: 'mira', x: 16, z: .7, ry: -.5, t: 5 }); c.model('carrete', { x: 18.2, z: .6, ry: .4 }); c.model('materiales', { x: 19.8, z: .4 });
  });

  /* 4. trabajo en campo: camión canasta sobre las fotos */
  stage('mini-poste', 12.2, false, c => {
    crewAtPole(c, 3.4); const W = c.wires(); for (const e of [-1, 1]) for (const [y, z, w] of [[11.2, 1.12, .02], [11.2, -1.12, .02], [7.6, 0, .03]]) W.add(V(3.57, y, z), V(3.57 + e * 46, y + (e > 0 ? -.2 : 0), z), 1.6, w, 24); W.build(c.scene);
    c.person({ who: 'ingeniera', clip: 'revisa', hold: 'tablilla', x: 7.4, z: 2.4, ry: -1, t: 3 }); c.person({ who: 'obrero', clip: 'senala', x: 6, z: 2.6, ry: -1.8, t: 9 }); c.model('carrete', { x: 9.6, z: 1.4, ry: .5 }); c.walker({ who: 'obrero', x: -14, z: 4.4 });
  });

  /* 5. nosotros: el técnico en el medidor y el equipo conversando */
  stage('mini-equipo', 6.3, false, c => {
    c.model('murete', { x: 3.6, z: -.4, ry: -.18 }); c.model('medidor_cara', { x: 3.6, z: -.4, ry: -.18 }); c.model('medidor_vidrio', { x: 3.6, z: -.4, ry: -.18 }); c.person({ who: 'electricista', clip: 'trabaja', x: 3.75, z: .85, ry: PI - .1, t: 1 });
    c.vehicle('pickup', { x: -3.3, z: -1.2, ry: .22 }); c.person({ who: 'ingeniera', clip: 'habla', x: .3, z: 1.3, ry: 1.2, t: 4 }); c.person({ who: 'obrero', clip: 'escucha', x: 1.5, z: 1.2, ry: -1.3, t: 7 }); c.model('cono', { x: 5.4, z: 1.2 });
  });

  /* 6. contacto: la luz llega al barrio */
  stage('mini-barrio', 13.9, true, c => {
    const kinds = ['casa_a', 'casa_c', 'casa_b', 'casa_d'], tint = ['#f0e6d0', '#d9e3ea', '#e9d2a8', '#cfe0d4', '#e8c9b4', '#f3efe6']; for (let i = -5; i <= 5; i++) if (i !== 1) c.model(kinds[(i + 8) % 4], { x: i * 14, z: -9, tint: tint[(i + 12) % 6] });
    mast(c, 14, -8, 11); [-63, -21, 7, 35, 49].forEach((x, i) => c.model('arbol_' + ['mango', 'laurel', 'laurel', 'mango', 'ocote'][i], { x, z: -4.6, s: .5, ry: i })); const W = c.wires(), xs = [-75, -49, -23, 3, 29, 55, 81]; xs.forEach((x, i) => { c.model(i % 2 ? 'poste_trafo' : 'poste', { x, z: .2 }); c.lamp(x, 7.05, .4, Math.abs(x) < 50); });
    for (let i = 0; i < xs.length - 1; i++) for (const [y, z, w] of [[11.2, 1.3, .02], [11.2, -.9, .02], [7.6, .2, .03]]) W.add(V(xs[i] + .17, y, z), V(xs[i + 1] + .17, y, z), .7, w, 18); W.build(c.scene);
    const J = '#2b3a55', K = '#6b6048'; c.walker({ who: 'electricista', x: -12, z: 2.2, t: 3, dress: { shirt: '#c9402f', pants: J, skin: '#4a2c1e', hair: '' } }); c.walker({ who: 'ingeniera', x: 16, z: 1.7, dir: -1, t: 6, s: .94, dress: { shirt: '#e7d9c4', pants: J, skin: '#b98262', hair: '#1d120c' } }); c.person({ who: 'obrero', clip: 'habla', x: -5.6, z: 1.4, ry: 1.3, t: 3, dress: { shirt: '#3f7a5a', pants: K, skin: '#8a5a3c', hair: '' } }); c.person({ who: 'ingeniera', clip: 'escucha', x: -4.4, z: 1.4, ry: -1.4, t: 5, s: .94, dress: { shirt: '#4f7fb8', pants: J, skin: '#b98262', hair: '#1d120c' } });
    c.vehicle('sedan', { x: 6, z: 7.4, dir: 1, speed: 6, tint: '#3c5a86' }); c.vehicle('pickup', { x: -28, z: 5, dir: -1, speed: 5 });
  });

  /* ---------- dibujo ---------- */
  const rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 }), gl = renderer.domElement, flat = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), screen = new THREE.Scene();
  const print = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, blending: THREE.NoBlending, toneMapped: false, uniforms: { t: val(rt.texture), uBox: val(new THREE.Vector4()), toneMappingExposure: val(1.15), uNight: val(0) }, vertexShader: 'varying vec2 u; void main(){ u = uv; gl_Position = vec4( position.xy, 0., 1. ); }',
    fragmentShader: `varying vec2 u; uniform sampler2D t; uniform vec4 uBox; uniform float uNight;
    #include <tonemapping_pars_fragment>
    void main(){ vec4 p = texture2D( t, uBox.xy + u * uBox.zw ); float a = clamp( p.a, 0., 1. ); vec3 c = AgXToneMapping( max( p.rgb, 0. ) / max( a, 1e-3 ) );
      c = pow( max( c, 0. ), vec3( 1. / 2.2 ) ); c = ( c - .5 ) * mix( 1.34, 1.2, uNight ) + .5 + uNight * vec3( 0., .004, .02 ); float l = dot( c, vec3( .2126, .7152, .0722 ) ); c = pow( clamp( mix( vec3( l ), c, 1.3 ), 0., 1. ), vec3( 2.2 ) );
      gl_FragColor = vec4( c, 1. );
      #include <colorspace_fragment>
      gl_FragColor = vec4( gl_FragColor.rgb * a, a ); }` }); screen.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), print)); screen.children[0].frustumCulled = false;
  const clear = new THREE.Color(), mouse = { x: 0, to: 0 }; if (!still && matchMedia('(hover: hover)').matches) addEventListener('pointermove', e => { mouse.to = e.clientX / innerWidth - .5; }, { passive: true });

  function measure(s) {
    const r = s.canvas.getBoundingClientRect(), k = Math.min(devicePixelRatio || 1, tier.low ? 2 : tier.lite ? 1.5 : 2), w = Math.round(r.width * k), h = Math.round(r.height * k); if (!w || !h) return false; if (w === s.w && h === s.h) return r;
    s.w = s.canvas.width = w; s.h = s.canvas.height = h; s.dirty = true; s.own.uRes.value.set(w, h); s.own.uMin.value = 1.1 * k; const need = [Math.max(rt.width, w), Math.max(rt.height, h)]; if (need[0] !== rt.width || need[1] !== rt.height) rt.setSize(...need);
    // si el lienzo es angosto se aleja la cámara hasta que quepa lo principal
    const min = +s.canvas.dataset.span || 0; s.view = Math.max(s.H, min * h / w); s.half = s.view * w / h / 2; s.cam.aspect = w / h; s.pan = s.half < 22 ? +s.canvas.dataset.pan || 0 : 0; const q = s.sun.shadow.camera, e = Math.min(s.half + 5, 62); q.left = -e; q.right = e; q.top = 24; q.bottom = -16; q.near = 1; q.far = 110; q.updateProjectionMatrix(); return r;
  }
  function render(s, r) {
    const d = s.view / 2 / Math.tan(FOV * PI / 360), pass = still ? 0 : (r.top + r.height / 2) / innerHeight - .5, yaw = pass * .09 + mouse.x * .10; s.cam.position.set(s.pan + Math.sin(yaw) * d, s.view / 2 + Math.sin(TILT) * d, Math.cos(yaw) * d); s.cam.lookAt(s.pan, s.view / 2 - s.view * s.foot, 0); s.cam.far = d + 60; s.cam.near = Math.max(1, d - 40); s.cam.updateProjectionMatrix(); s.own.uT.value = still ? .35 : s.t;
    const was = renderer.getClearAlpha(); renderer.getClearColor(clear); renderer.setClearColor(0, 0); rt.viewport.set(0, 0, s.w, s.h); rt.scissor.set(0, 0, s.w, s.h); rt.scissorTest = true; renderer.shadowMap.needsUpdate = true; renderer.setRenderTarget(rt); renderer.clear(); renderer.render(s.scene, s.cam);
    // el lienzo del recorrido sirve de mesa de copia: se pasa por partes si la escena es más ancha
    renderer.setRenderTarget(null); print.uniforms.uNight.value = s.scene.environment === NIGHT ? 1 : 0; s.ctx.clearRect(0, 0, s.w, s.h); const W = gl.width, Hh = gl.height, pr = renderer.getPixelRatio();
    for (let y = 0; y < s.h; y += Hh) for (let x = 0; x < s.w; x += W) { const w = Math.min(W, s.w - x), h = Math.min(Hh, s.h - y); print.uniforms.uBox.value.set(x / rt.width, (s.h - y - h) / rt.height, w / rt.width, h / rt.height); renderer.setViewport(0, 0, w / pr, h / pr); renderer.render(screen, flat); s.ctx.drawImage(gl, 0, Hh - h, w, h, x, y, w, h); }
    renderer.setViewport(0, 0, W / pr, Hh / pr); renderer.setClearColor(clear, was); if (!s.live) { s.live = true; s.canvas.classList.add('is-live'); }
  }
  const watch = new IntersectionObserver(es => es.forEach(e => { const s = list.find(q => q.canvas === e.target); s.on = e.isIntersecting; s.dirty = true; }), { rootMargin: '60px 0px' });

  /* se compila cada escena de antemano, para que no haya tirones al llegar */
  for (const s of list) { await idle(); measure(s); renderer.setRenderTarget(rt); const c = renderer.compileAsync(s.scene, s.cam); renderer.setRenderTarget(null); await c; await idle(); s.ticks.forEach(f => f(0, s.t)); const r = measure(s); if (r) render(s, r); await idle(); }
  list.forEach(s => watch.observe(s.canvas)); addEventListener('resize', () => list.forEach(s => s.dirty = true));

  let n = 0, owed = 0;
  return { list, render, draw(dt, busy) {
    owed += dt; n++; if ((tier.lite || busy) && n % 2) return; const step = Math.min(owed, .1); owed = 0; mouse.x = lerp(mouse.x, mouse.to, 1 - Math.exp(-step * 3)); renderer.info.reset();
    for (const s of list) { if (!s.on || (!step && !s.dirty)) continue; const r = measure(s); if (!r) continue; s.t += step; s.dirty = false; if (step) s.ticks.forEach(f => f(step, s.t)); render(s, r); }
  } };
}
