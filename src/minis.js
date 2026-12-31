/* Escenas en miniatura que acompañan la página después del recorrido. Usan los modelos, las texturas y la tarjeta que el recorrido
   ya cargó: no descargan nada. Cada una se dibuja solo mientras se ve y se copia a su propio lienzo, que baja con la página.
   Una unidad es un metro; el suelo está en y = 0 y `H` es cuántos metros caben a lo alto. */
import * as THREE from 'three';
import { V, at, Steel, makeWires, lerp } from './kit.js';
import { contact } from './cars.js';
import { view } from './view.js';
import { makeSparks, makeArcs, makeWaves } from './sparks.js';

const PI = Math.PI, FOV = 13, R = .38, KIND = { pickup: { fx: 1.66, rx: -1.62, w: .8, k: 1 }, sedan: { fx: 1.36, rx: -1.34, w: .765, k: .842 } };
const val = v => ({ value: v });

/** `slots`: { id: { canvas, span, pan } }; `idle` espera el momento de hacer la siguiente parte; `shown` avisa que una escena ya se ve */
export function makeMinis(line, still, idle, slots, shown) {
  const { renderer, world, envs, tier } = line, { P, M, crew } = world, list = [], NIGHT = line.bakeAt(4.46), DUSK = line.bakeAt(3.4), ROAD = world.root.getObjectByName('calle').material, WALK = world.root.getObjectByName('acera').material;

  /* copias de los materiales: así no se recompilan cuando el recorrido y una miniatura se ven a la vez */
  const bank = lit => { const made = {}; return name => made[name] ||= (() => {
    const src = M[name] || M.acero, m = src.clone(), hook = src.onBeforeCompile;
    if (/^(luz|ventana|follaje)$/.test(name)) { m.onBeforeCompile = (s, r) => { hook.call(m, s, r); if (s.uniforms.uLit) s.uniforms.uLit = val(lit); }; m.customProgramCacheKey = () => 'mini-' + name; }
    if (name === 'luz') m.emissiveIntensity = lit * 7; return m; })(); };
  const skins = new Map(), skin = m => { if (!skins.has(m)) skins.set(m, m.clone()); return skins.get(m); };

  /* `dusk`: atardecer, con las luces ya encendidas (va junto con `night`); `H`: metros a lo alto; `foot`: metros que se ven por debajo de la línea del suelo; `tilt`: cuánto se mira desde arriba */
  function stage(id, { H, foot = 1.2, tilt = .085, night = false, dusk = false }, build) {
    const slot = slots[id], canvas = slot.canvas;
    const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(FOV, 2, 1, 400), mat = bank(night ? 1 : 0), ticks = [], own = { uRes: val(new THREE.Vector2(1, 1)), uT: val(.35), uMin: val(1.3), uWire: val(new THREE.Color(night ? '#85888d' : '#55585d')), uSky: val(new THREE.Color(night ? '#b4b6ba' : '#a3a6ab')), uPulse: val(new THREE.Color('#2f7dff')), uPower: val(night ? 7 : 1.1) };
    scene.environment = dusk ? DUSK : night ? NIGHT : envs[0][1]; scene.environmentIntensity = dusk ? 1.15 : night ? 1.5 : .85;
    const sun = new THREE.DirectionalLight(dusk ? '#ffb489' : night ? '#a9c0ff' : '#ffeacb', dusk ? 2.1 : night ? 1.5 : 4.4); sun.position.set(night && !dusk ? 22 : -24, dusk ? 24 : 34, 26); sun.castShadow = true; sun.shadow.mapSize.set(tier.low ? 1024 : 2048, tier.low ? 512 : 1024); sun.shadow.bias = -.0006; sun.shadow.normalBias = .03; sun.shadow.radius = 2.5; scene.add(sun, sun.target);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(260, 34).rotateX(-PI / 2), new THREE.ShadowMaterial({ color: '#050e33', opacity: dusk ? .3 : night ? .55 : .24 })); floor.receiveShadow = true; scene.add(floor);
    const s = { id, slot, canvas, ctx: canvas.getContext('2d'), scene, cam, sun, H, own, ticks, foot, tilt, night, dusk, on: false, dirty: true, half: 40, w: 0, h: 0, t: 0 };

    const model = (name, { x = 0, y = 0, z = 0, ry = 0, s: k = 1, tint, cut, parent = scene } = {}) => {
      const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; g.scale.setScalar(k);
      for (const q of P[name]) {
        let m = mat(q.material); if (tint && /^(repello|carro)$/.test(q.material)) { m = m.clone(); m.color.set(tint); } const shape = cut ? shorten(q, cut) : q.geometry;
        const o = /^(luz|ventana)$/.test(q.material) ? new THREE.InstancedMesh(shape, m, 1) : new THREE.Mesh(shape, m); if (o.isInstancedMesh) { o.setMatrixAt(0, q.matrix); o.frustumCulled = false; } else { o.matrixAutoUpdate = false; o.matrix.copy(q.matrix); }
        const use = i => { shape.index = q.levels[Math.min(i, q.levels.length - 1)]; if (!shape.index.count) shape.index = q.levels[0]; }; o.onBeforeRender = () => use(H < 7 ? 0 : 1); o.onBeforeShadow = () => use(1);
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
      if (night) { const beam = new THREE.Mesh(new THREE.PlaneGeometry(11, 4.4).rotateX(-PI / 2).translate(7.6, .03, 0), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexShader: 'varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1. ); }', fragmentShader: 'varying vec2 u; void main(){ float k = pow( max( 1. - u.x, 0. ), 1.6 ) * smoothstep( 0., .06, u.x ) * smoothstep( .5, .12, abs( u.y - .5 ) ); gl_FragColor = vec4( vec3( 1., .86, .62 ) * 1.4, k * .5 ); }' })); g.add(beam); }
      if (speed) { lap(g, dir, speed, 9); let r = 0; ticks.push((dt, t) => { r += speed * dt; for (const [n, b] of spins) n.rotation.z = -r / (R * K.k) * b; body.position.y = Math.sin(t * 7) * .008; body.rotation.z = Math.sin(t * 2.3) * .004; }); } return g;
    };
    /* farol: la lámpara del kit, el charco de luz en el suelo y, en algunos, una luz que toca lo que pasa por debajo */
    const pool = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexShader: 'varying vec2 u; void main(){ u = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1. ); }', fragmentShader: 'varying vec2 u; void main(){ float d = 1. - smoothstep( 0., 1., length( u ) ); gl_FragColor = vec4( vec3( 1., .72, .4 ), d * d * .55 ); }' });
    const lamp = (x, y, z, real) => { model('luminaria', { x, y, z }); if (!night) return; const m = new THREE.Mesh(new THREE.PlaneGeometry(13, 8).rotateX(-PI / 2), pool); m.position.set(x, .02, z + 2); scene.add(m); if (real) { const l = new THREE.PointLight('#ffc182', 90, 17, 1.7); l.position.set(x, y - .3, z + 2.4); scene.add(l); } };
    /* calle: acera, bordillo, asfalto con su línea y la otra acera. La de adelante llega hasta el borde del lienzo, para que nada quede cortado */
    const street = () => {
      const plain = (src, color) => new THREE.MeshStandardMaterial({ map: src.map, normalMap: src.normalMap, roughnessMap: src.roughnessMap, aoMap: src.aoMap, roughness: 1, color }), L = 130, slab = (z0, z1, y, m) => { const g = new THREE.PlaneGeometry(L * 2, z1 - z0).rotateX(-PI / 2).translate(0, y, (z0 + z1) / 2), a = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < a.count; i++) u.setXY(i, a.getX(i), a.getZ(i)); const o = new THREE.Mesh(g, m); o.receiveShadow = true; scene.add(o); };
      const pave = plain(WALK, night ? '#c2c6cf' : '#e6e3dc'), curb = (z, h = .2, w = .18) => { const o = new THREE.Mesh(new THREE.BoxGeometry(L * 2, h, w).translate(0, h / 2 - .04, z), mat('concreto')); o.receiveShadow = o.castShadow = true; scene.add(o); };
      slab(3.1, 9.8, 0, plain(ROAD, night ? '#a4a9b4' : '#b9bcc0')); slab(-1.3, 3, .14, pave); curb(-1.35, .2, .1); curb(3.05); curb(9.85); slab(9.9, 46, .14, pave);
      const paint = new THREE.MeshStandardMaterial({ color: '#e9e6da', roughness: .7, polygonOffset: true, polygonOffsetFactor: -3 }), n = 38, dash = new THREE.InstancedMesh(new THREE.PlaneGeometry(2.6, .15).rotateX(-PI / 2), paint, n), m = new THREE.Matrix4(); for (let i = 0; i < n; i++) dash.setMatrixAt(i, m.makeTranslation((i - n / 2) * 6.8, .012, 6.45)); dash.receiveShadow = true; dash.frustumCulled = false; scene.add(dash);
    };
    const clock = { uT: val(0), uRes: own.uRes }; if (!still) ticks.push((_, t) => { clock.uT.value = t; }); s.clock = clock;
    const steel = () => new Steel({ acero: mat('acero'), aislador: mat('aislador'), concreto: mat('concreto') }, true);
    build({ s, scene, model, person, walker, vehicle, lamp, street, steel, mat, clock, wires: () => makeWires(own), tick: f => ticks.push(f) });
    /* las escenas de noche llevan todas la misma cantidad de luces: así comparten los sombreadores y la tarjeta los compila una sola vez */
    if (night) { let n = 0; scene.traverse(o => { if (o.isPointLight) n++; }); for (; n < 4; n++) scene.add(new THREE.PointLight('#000', 0, 1)); }
    list.push(s); return s;
  }
  /* recorta el mástil de un modelo: lo que está entre `a` y `b` se encoge y lo de arriba baja con él */
  function shorten(q, [a, b, k]) { const g = q.geometry.clone(), p = g.attributes.position, S = q.matrix.elements[5], O = q.matrix.elements[13]; for (let i = 0; i < p.count; i++) { const y = p.getY(i) * S + O; if (y > a) p.setY(i, ((y < b ? a + (y - a) * k : y - (b - a) * (1 - k)) - O) / S); } g.computeBoundingSphere(); g.computeBoundingBox(); return g; }

  const band = (h, k) => y => Math.floor(y / h * k) % 2 ? '#f1f2f2' : '#c43d16';
  /* torre de telecomunicaciones de once metros, con antenas y parábolas */
  const mast = (c, x, z, Ht = 10.5) => {
    const S = c.steel(), half = y => lerp(1.15, .34, Math.pow(y / Ht, .85)), lv = [...Array(9)].map((_, i) => [Ht * i / 8, half(Ht * i / 8)]); S.lattice(V(x, 0, z), lv, .11, .05, band(Ht, 7), { plates: false }); S.rod(V(x, Ht, z), V(x, Ht + 1.4, z), .025); S.build(c.scene);
    for (let i = 0; i < 3; i++) { const a = i * PI * 2 / 3 + .5; c.model('antena', { x: x + Math.sin(a) * .85, y: Ht - .9, z: z + Math.cos(a) * .85, ry: a, s: .75 }); } [[6.4, .7, .8], [7.6, -.9, .62], [4.9, -.35, .7]].forEach(([y, a, s]) => c.model('parabola', { x: x + Math.sin(a) * (half(y) + .3), y, z: z + Math.cos(a) * (half(y) + .3), ry: a, s }));
    const red = new THREE.MeshStandardMaterial({ color: '#5a0806', emissive: '#ff2a12' }), b = new THREE.Mesh(new THREE.SphereGeometry(.13, 12, 8), red); b.position.set(x, Ht + .2, z); c.scene.add(b); c.tick((_, t) => { red.emissiveIntensity = .4 + 9 * Math.pow(.5 + .5 * Math.sin(t * 4.4), 2); });
    if (!still) makeWaves(c.scene, c.clock, { at: [x, Ht - .7, z + 1.4], color: c.s.night ? '#a9b8de' : '#7084b8', alpha: c.s.night ? .42 : .6 });
  };
  /* camión canasta con el liniero arriba, junto al poste que está en x = 0 */
  const FIRE = night => ({ hot: '#ff6a00', core: night ? '#ffb938' : '#ffc814', day: !night }), BURST = { n: 150, speed: 4.6, life: 1.7, burst: .65, chance: .82, width: .045, px: 1.5, power: 3.2, flare: 1 };      // chispas incandescentes, iguales en toda la página: blanco, amarillo y anaranjado
  const crewAtPole = (c, x, { y = .1, z = 2.2, cones = [-10.4, -8.8, .4, 2] } = {}) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); c.scene.add(g); c.model('poste_trafo', { y, parent: g }); c.model('camion_canasta', { x: -4.6, z: 2.6, parent: g }); contact([at(-4.9, .012, 2.6, 0, 1.25)], g).frustumCulled = false;
    const arm = c.model('canasta_brazo', { x: -5.7, y: 1.05, z: 2.6, ry: .42, parent: g }); c.person({ who: 'electricista', clip: 'trabaja', x: 4.8, y: 8.1, ry: PI / 2 - .1, t: 5, parent: arm }); if (!still) c.tick((_, t) => { arm.rotation.y = .42 + Math.sin(t * .35) * .05; }); cones.forEach((q, i) => c.model('cono', { x: q, z: 3.9 + (i % 3 ? .1 : -.6), parent: g }));
    if (!still) makeSparks(g, c.clock, { at: [-.25, 10.75, .35], dir: [-.2, .5, .5], period: 2.5, floor: .05, ...BURST, ...FIRE(c.s.night) });
  };

  /* piezas de hormigón y bloque a la medida, con la textura a escala real */
  const slabOf = (c, x, y, z, w, h, d, name) => { const m = c.mat(name); if (name === 'bloque') m.color.setRGB(2.3, 2.4, 2.5); const g = new THREE.BoxGeometry(w, h, d), u = g.attributes.uv, n = g.attributes.normal, p = g.attributes.position; for (let i = 0; i < u.count; i++) { const X = Math.abs(n.getX(i)) > .5, Y = Math.abs(n.getY(i)) > .5; u.setXY(i, (X ? p.getZ(i) : p.getX(i)) + x, (Y ? p.getZ(i) : p.getY(i)) + y); } const o = new THREE.Mesh(g, m); o.position.set(x, y + h / 2, z); o.castShadow = o.receiveShadow = true; c.scene.add(o); };
  const trees = (c, l) => l.forEach(([x, n, s, z], i) => c.model('arbol_' + n, { x, z, s, ry: i * 1.7 }));

  const J = '#2b3a55', K = '#6b6048', GAFA = { obrero: '#8a5a3c', electricista: '#4a2c1e', ingeniera: '#b98262' }, ropa = (who, shirt, pants = J) => ({ who, y: .14, dress: { shirt, pants, skin: GAFA[who], hair: who === 'ingeniera' ? '#1d120c' : '' } });
  const SCENES = {
  /* 1. la frase: la cuadrilla trabaja de noche y la calle sigue viva */
  'mini-calle': id => stage(id, { H: 17.65, foot: 5.2, tilt: .185, night: true }, c => {
    c.street(); const W = c.wires(), xs = [-78, -52, -26, 0, 26, 52, 78].map(x => x + 14); xs.forEach((x, i) => { if (x !== 14) { c.model(i % 2 ? 'poste' : 'poste_trafo', { x, y: .1, z: 2.2 }); c.lamp(x, 7.05, 2.4, Math.abs(x) < 45); } });
    for (let i = 0; i < xs.length - 1; i++) for (const [y, z, w] of [[11.3, 3.32, .02], [11.3, 1.78, .02], [11.3, 1.08, .02], [7.7, 2.2, .03]]) W.add(V(xs[i] + .17, y, z), V(xs[i + 1] + .17, y, z), .7, w, 18); W.build(c.scene);
    crewAtPole(c, 14); const l = new THREE.PointLight('#ffe2b8', 160, 22, 1.6); l.position.set(8, 6, 10); c.scene.add(l);
    c.person({ who: 'obrero', clip: 'senala', x: 17.4, y: .14, z: 1.6, ry: -2.2, t: 9 }); c.person({ who: 'ingeniera', clip: 'revisa', hold: 'tablilla', x: 18.8, y: .14, z: 1.9, ry: -1.6, t: 3 }); c.walker({ ...ropa('obrero', '#3f7a5a', K), x: -14, z: .6, t: 2 });
    c.vehicle('sedan', { x: -20, z: 8.2, speed: 6.4, tint: '#a12a26' }); c.vehicle('sedan', { x: 22, z: 8.2, speed: 6.4, tint: '#dfe4ea' });
  }),

  /* 2. especialidades: torre con sus ondas, transformador con arcos y grúa, paradas sobre las fotos */
  'mini-tres': id => stage(id, { H: 12.7, foot: 1.25 }, c => {
    mast(c, -9.6, -.6, 9.4); c.model('gabinete', { x: -7.5, z: .6 }); c.model('gabinete', { x: -6.4, z: .6 }); c.person({ who: 'electricista', clip: 'trabaja', x: -7, z: 1.75, ry: PI, t: 3 });
    const t = c.model('trafo', { x: 0, y: -.32, z: -1.6, ry: .28, s: .86 }), top3 = [-2.135, 0, 2.135].map(x => [x, 6.36, 1.1]); c.person({ who: 'ingeniera', clip: 'revisa', hold: 'tablilla', x: -2.2, z: 3.2, ry: .6, t: 2 }); c.person({ who: 'obrero', clip: 'senala', x: -.7, z: 3.3, ry: -1.2, t: 4 });
    if (!still) { makeArcs(t, c.clock, [[top3[0], top3[1]], [top3[1], top3[2]]], { day: true, amp: .34, px: 3, on: .6, period: 1.7, color: '#ff6a00', mid: '#ffc814' }); top3.forEach((at, i) => makeSparks(t, c.clock, { at, dir: [0, .6, .5], period: 2.1 + i * .37, floor: .4, ...BURST, n: 110, ...FIRE(false) })); }
    const k = .52, g = new THREE.Group(); g.position.set(10.2, 0, -1); g.scale.setScalar(k); c.scene.add(g); c.model('grua_base', { x: 1.55, parent: g }); contact([at(0, .02, 0, 0, 2)], g).frustumCulled = false; const top = c.model('grua_torre', { y: 1.5, ry: 2.5, parent: g }); if (!still) c.tick((_, t) => { top.rotation.y = 2.55 + Math.sin(t * .3) * .55; });
    c.model('tarima_bloque', { x: 7, z: 2.6 }); c.model('tarima_sacos', { x: 8.5, z: 2.7, ry: .1 }); c.person({ who: 'obrero', clip: 'habla', x: 10.4, z: 2.9, ry: 1, t: 6 }); c.person({ who: 'electricista', clip: 'escucha', x: 11.8, z: 2.7, ry: -1.3, t: 1 });
  }),

  /* 3. entre las especialidades y el buscador: la línea de transmisión cruza la página y el pick-up la recorre */
  'mini-linea': id => stage(id, { H: 17.95, foot: 5.2, tilt: .185 }, c => {
    c.street(); const k = .3, g = new THREE.Group(); g.scale.setScalar(k); g.position.z = -7; c.scene.add(g); const S = c.steel(), W = c.wires(), xs = [-300, -210, -120, -30, 60, 150, 240, 330], tips = xs.map(x => {
      const o = V(x, 0, 0), lv = [[0, 3.6], [6, 2.9], [11, 2.32], [15.2, 1.83], [18.6, 1.44], [21.4, 1.12], [25.8, 1.03], [30.2, .93], [32.4, .86], [36.2, .05]]; S.lattice(o, lv, .26, .13, undefined, { plates: false }); const p = [];
      for (const [h, l] of [[21.4, 6.2], [25.8, 7.4], [30.2, 5.4]]) for (const e of [-1, 1]) { const tip = V(x + e * l * .55, h, e * l * .6); for (const d of [-1.05, 1.05]) { S.bar(V(x + d, h, e), tip, .15); S.bar(V(x + d * .9, h + 1.85, e), tip, .12); } const b = tip.clone().setY(h - 2); S.string(tip, b); p.push(b); } p.push(V(x, 36.2, 0)); return p; });
    for (let i = 0; i < xs.length - 1; i++) for (let j = 0; j < 7; j++) W.add(tips[i][j], tips[i + 1][j], j === 6 ? 2 : 4, j === 6 ? .02 : .03, 26, j !== 6); S.build(g); W.build(g);
    [[-62, 'ocote', .42], [-54, 'mango', .36], [-47, 'laurel', .4], [-33.5, 'mango', .42], [-22, 'ocote', .36], [-15, 'laurel', .34], [-4, 'guanacaste', .4], [8, 'laurel', .36], [25, 'ocote', .44], [31, 'laurel', .34], [37, 'mango', .4], [52, 'guanacaste', .42], [66, 'ocote', .4]].forEach(([x, n, s], i) => c.model('arbol_' + n, { x, z: -8 + (i % 3) * 1.7, s, ry: i * 1.7 }));
    c.vehicle('pickup', { x: -16, z: 8.2, speed: 6 }); c.vehicle('sedan', { x: 24, z: 4.75, dir: -1, speed: 7, tint: '#3c5a86' }); c.person({ who: 'obrero', clip: 'senala', x: 13.6, y: .14, z: 1.4, ry: -.9, t: 2 }); c.person({ who: 'electricista', clip: 'mira', x: 15, y: .14, z: 1.1, ry: -.5, t: 5 }); c.model('carrete', { x: 17.2, y: .14, z: .8, ry: .4 }); c.model('materiales', { x: 18.8, y: .14, z: .6 });
  }),

  /* 4. del buscador a las fotos: una bahía de subestación vista de lado, con la corriente pasando de equipo en equipo */
  'mini-subestacion': id => stage(id, { H: 17.95, foot: 5.2, tilt: .185 }, c => {
    c.street(); const S = c.steel(), W = c.wires(), b = -6.4, q90 = PI / 2, w = (a, e, s = .35, n = 12) => W.add(a, e, s, .017, n), X = -4;
    c.model('trafo', { x: X - 14, y: -.3, z: b, ry: q90 }); c.model('interruptor', { x: X + 7, z: b, ry: q90 }); S.box(X + 3, 0, b, 34, .06, .5, '#ffffff', 'block');
    for (const z of [b - 4.4, b + 4.4]) { S.lattice(V(X + 23, 0, z), [[0, .6], [2.2, .54], [4.4, .48], [6.6, .42], [8.6, .36]], .1, .055, undefined, { plates: false }); S.lattice(V(X + 23, 8.6, z), [[0, .36], [1.7, .04]], .07, .04, undefined, { plates: false }); }
    for (const dx of [-.36, .36]) for (const dy of [0, .7]) S.bar(V(X + 23 + dx, 8.6 - dy, b - 4.4), V(X + 23 + dx, 8.6 - dy, b + 4.4), .09);
    [-3, 0, 3].forEach((d, i) => { const z = b + d; [-9, -2.5].forEach(x => c.model('apoyo_barra', { x: X + x, z })); for (const x of [1.8, 15.2]) c.model('seccionador', { x: X + x, z, ry: q90 }); c.model('tc', { x: X + 11.5, z, ry: q90 }); c.model('pararrayos', { x: X + 19.2, z });
      S.rod(V(X - 10, 5.28, z), V(X - 1.6, 5.28, z), .05); const p = (x, y) => V(X + x, y, z), end = V(X + 22.4, 7.6, z); w(V(X - 12.8, 6.12, b + [-1.75, 0, 1.75][i] * 1.22), p(-10, 5.28), .5); w(p(-1.6, 5.28), p(.75, 4.44), .25); w(p(2.85, 4.44), p(6.66, 4.46), .3); w(p(7.34, 5.84), p(11.02, 4.62), .3); w(p(11.98, 4.62), p(14.15, 4.44), .2); w(p(16.25, 4.44), p(19.2, 4.36), .3); S.string(V(X + 22.8, 8.2, z), end); w(p(19.2, 4.36), end, .3); W.add(V(X + 23.2, 8.2, z), V(X + 110, 10.4, z), 3.2, .02, 50); });
    S.build(c.scene); W.build(c.scene); c.model('caseta', { x: -29, z: -8.6, tint: '#e8e6e0' }); trees(c, [[-60, 'mango', .5, -7], [-50, 'ocote', .44, -9], [-40, 'guanacaste', .5, -10], [27, 'laurel', .46, -4], [35, 'mango', .5, -11], [43, 'ocote', .46, -5], [54, 'guanacaste', .5, -10], [64, 'laurel', .46, -6]]);
    c.model('camion_plataforma', { x: 9.6, z: 4.55 }); contact([at(9, .012, 4.55, 0, 1.32)], c.scene).frustumCulled = false; [['tarima_sacos', 9.3], ['tarima_bloque', 7.9], ['tarima_cajas', 6.6]].forEach(([n, x]) => c.model(n, { x, y: 1.13, z: 4.55 }));
    c.person({ who: 'ingeniera', clip: 'revisa', hold: 'tablilla', x: -9.6, y: .14, z: .9, ry: .5, t: 2 }); c.person({ who: 'obrero', clip: 'senala', x: -8.1, y: .14, z: .7, ry: -2.4, t: 5 }); c.person({ who: 'electricista', clip: 'mira', x: 4.6, y: .14, z: .6, ry: PI - .5, t: 1 }); c.model('carrete', { x: 14.6, y: .14, z: .5, ry: .5 }); c.vehicle('pickup', { x: -20, z: 8.2, speed: 6 }); c.vehicle('sedan', { x: 12, z: 8.2, speed: 6, tint: '#b7bcc4' });
  }),

  /* 5. de las fotos a nosotros: obra civil. Un edificio a medio levantar, la grúa y la cuadrilla */
  'mini-obra': id => stage(id, { H: 17.95, foot: 5.2, tilt: .185 }, c => {
    c.street(); const box = (...a) => slabOf(c, ...a), xs = [-12, -7, -2, 3], zs = [-11, -5.4], S = c.steel();
    box(-4.5, 0, -8.2, 16.4, .16, 7, 'concreto'); for (const [y, h, n] of [[.16, 3, 4], [3.4, 2.9, 3]]) { for (const x of xs.slice(0, n)) for (const z of zs) box(x, y, z, .42, h, .42, 'concreto'); const e = xs[n - 1], a = xs[0]; box((a + e) / 2, y + h, -8.2, e - a + 1.4, .24, 7, 'concreto'); }
    box(-9.5, .16, -5.4, 4.5, 2.2, .18, 'bloque'); box(-4.5, .16, -5.4, 4.5, 1.2, .18, 'bloque'); box(-4.5, .16, -11, 14.5, 3, .18, 'bloque'); box(-9.5, 3.4, -11, 4.5, 1.8, .18, 'bloque');
    for (const x of xs) for (const z of zs) for (const a of [-.13, .13]) for (const d of [-.13, .13]) { const y = x > 0 ? 3.4 : 6.5; S.rod(V(x + a, y, z + d), V(x + a, y + 1, z + d), .02, '#8a5230'); } S.build(c.scene);
    const g = new THREE.Group(), k = .55; g.position.set(13, 0, -7); g.scale.setScalar(k); c.scene.add(g); c.model('grua_base', { x: 1.55, parent: g }); contact([at(0, .02, 0, 0, 2)], g).frustumCulled = false; const top = c.model('grua_torre', { y: 1.5, ry: 2.7, parent: g }); if (!still) c.tick((_, t) => { top.rotation.y = 2.75 + Math.sin(t * .28) * .4; });
    c.person({ who: 'obrero', clip: 'senala', x: .8, y: 3.4, z: -6.2, ry: .9, t: 2 }); c.person({ who: 'electricista', clip: 'trabaja', x: -5.2, y: .16, z: -4.6, ry: PI, t: 4 }); c.person({ who: 'ingeniera', clip: 'habla', x: 5.4, y: .14, z: .6, ry: 1.2, t: 4 }); c.person({ who: 'obrero', clip: 'escucha', x: 6.7, y: .14, z: .6, ry: -1.3, t: 7 }); c.walker({ ...ropa('obrero', '#3f7a5a', K), x: -16, z: 1.2, t: 2 });
    c.model('armado', { x: 24, z: -7 }); c.model('materiales', { x: 5.6, z: -3.4 }); [['tarima_bloque', -15.6, -3.6], ['tarima_bloque', -14.1, -3.5], ['tarima_sacos', -17.2, -3.4], ['tarima_cajas', 19, -2.8]].forEach(([n, x, z]) => c.model(n, { x, z })); [-2.6, -.6, 1.4].forEach(x => c.model('cono', { x, y: .14, z: 2.4 }));
    trees(c, [[-62, 'guanacaste', .5, -10], [-52, 'laurel', .46, -5], [-43, 'mango', .5, -9], [-33, 'ocote', .46, -6], [-23, 'mango', .46, -10], [33, 'laurel', .46, -5], [41, 'guanacaste', .5, -10], [52, 'ocote', .46, -6], [62, 'mango', .5, -9]]);
    c.model('camion_plataforma', { x: -10, z: 4.55 }); contact([at(-10.6, .012, 4.55, 0, 1.32)], c.scene).frustumCulled = false; [['tarima_bloque', -10.3], ['tarima_bloque', -11.7], ['tarima_sacos', -13]].forEach(([n, x]) => c.model(n, { x, y: 1.13, z: 4.55 })); c.vehicle('pickup', { x: 16, z: 8.2, speed: 5.6 }); c.vehicle('sedan', { x: -18, z: 8.2, speed: 5.6, tint: '#a12a26' });
  }),

  /* 6. de nosotros a contacto: cae la tarde en la ciudad y se encienden las luces */
  'mini-ciudad': id => stage(id, { H: 17.95, foot: 5.2, tilt: .185, night: true, dusk: true }, c => {
    c.street(); const tint = ['#f0e6d0', '#d9e3ea', '#e8c9b4', '#cfe0d4', '#f3efe6']; for (let i = -6; i <= 6; i++) if (i !== 1) c.model(i % 2 ? 'edificio_a' : 'edificio_b', { x: i * 11.5, z: -11 - (i & 1) * 1.6, s: i % 3 ? .42 : .36, tint: tint[(i + 10) % 5] }); mast(c, 11.5, -8.6, 9.6);
    c.model('pulperia', { x: -6.6, z: -4.2, tint: '#7fc4d6' }); c.model('gabinete', { x: 8.6, z: -5.4 }); c.model('gabinete', { x: 7.4, z: -5.4 }); c.model('planta', { x: 15.6, z: -5.6 }); trees(c, [[-60, 'mango', .42, -5], [-46, 'laurel', .4, -4.4], [-29, 'mango', .42, -5], [-17, 'laurel', .4, -4.4], [.6, 'mango', .4, -5.2], [21, 'laurel', .4, -4.4], [30, 'mango', .42, -5], [44, 'guanacaste', .42, -5.6], [58, 'laurel', .4, -4.4]]);
    const W = c.wires(), xs = [-75, -49, -23, 3, 29, 55, 81].map(x => x - 1.6); xs.forEach((x, i) => { c.model(i % 2 ? 'poste' : 'poste_trafo', { x, y: .1, z: 2.2 }); c.lamp(x, 7.05, 2.4, Math.abs(x) < 50); }); for (let i = 0; i < xs.length - 1; i++) for (const [y, z, t] of [[11.3, 3.3, .02], [11.3, 1.1, .02], [7.7, 2.2, .03]]) W.add(V(xs[i] + .17, y, z), V(xs[i + 1] + .17, y, z), .7, t, 18); W.build(c.scene);
    c.person({ who: 'electricista', clip: 'trabaja', x: 8.4, z: -4.2, ry: PI, t: 3 }); c.person({ ...ropa('ingeniera', '#4f7fb8'), clip: 'habla', x: -5.6, z: .3, ry: 1.3, t: 3, s: .94 }); c.person({ ...ropa('obrero', '#c9402f', K), clip: 'escucha', x: -4.4, z: .3, ry: -1.4, t: 5 }); c.walker({ ...ropa('electricista', '#3f7a5a'), x: 14, z: 1, dir: -1, t: 3 });
    c.vehicle('sedan', { x: -12, z: 8.2, speed: 6.2, tint: '#dfe4ea' }); c.vehicle('pickup', { x: 16, z: 8.2, speed: 6.2 }); c.vehicle('sedan', { x: 4, z: 4.75, dir: -1, speed: 5.4, tint: '#3c5a86' });
  }),

  /* 7. trabajo en campo: la cuadrilla entre dos postes. Todo cabe dentro del cuadro: los cables terminan en los postes y nada queda cortado */
  'mini-poste': id => stage(id, { H: 13.4, foot: 1.35 }, c => {
    crewAtPole(c, 4.6, { y: 0, z: -.4, cones: [-9.6, .6] }); c.model('poste', { x: -11, z: -.4 }); const W = c.wires(); for (const [y, z, w] of [[11.2, .7, .02], [11.2, -.84, .02], [11.2, -1.52, .02], [7.6, -.4, .03]]) W.add(V(-10.83, y, z), V(4.77, y, z), .55, w, 40); W.build(c.scene);
    c.person({ who: 'obrero', clip: 'senala', x: 7.2, z: 2.2, ry: -1.8, t: 9 }); c.person({ who: 'ingeniera', clip: 'revisa', hold: 'tablilla', x: 8.5, z: 2, ry: -1, t: 3 }); c.model('carrete', { x: 10.9, z: .8, ry: .5 }); c.model('tarima_cajas', { x: 9.6, z: -.6, ry: .1 }); c.person({ who: 'obrero', clip: 'habla', x: -9, z: 1.9, ry: 1.2, t: 4 }); c.person({ who: 'electricista', clip: 'escucha', x: -7.7, z: 1.9, ry: -1.3, t: 1 });
  }),

  /* 8. nosotros: el técnico en el medidor y el equipo conversando. El mástil va recortado para no dejar un hueco encima */
  'mini-equipo': id => stage(id, { H: 4.75, foot: .62 }, c => {
    for (const n of ['murete', 'medidor_cara', 'medidor_vidrio']) c.model(n, { x: 3.4, z: -.4, ry: -.18, cut: n === 'murete' ? [2.75, 5.05, .2] : undefined }); c.person({ who: 'electricista', clip: 'trabaja', x: 3.55, z: .85, ry: PI - .1, t: 1 });
    c.vehicle('pickup', { x: -3.1, z: -1.2, ry: .22 }); c.person({ who: 'ingeniera', clip: 'habla', x: .3, z: 1.3, ry: 1.2, t: 4 }); c.person({ who: 'obrero', clip: 'escucha', x: 1.5, z: 1.2, ry: -1.3, t: 7 }); c.model('cono', { x: 5.2, z: 1.2 });
  }),

  /* 9. contacto: la luz llega al barrio */
  'mini-barrio': id => stage(id, { H: 17.95, foot: 5.2, tilt: .185, night: true }, c => {
    c.street(); const kinds = ['casa_a', 'casa_c', 'casa_b', 'casa_d'], tint = ['#f0e6d0', '#d9e3ea', '#e9d2a8', '#cfe0d4', '#e8c9b4', '#f3efe6']; for (let i = -5; i <= 5; i++) if (i !== 1) c.model(kinds[(i + 8) % 4], { x: i * 14, z: -9.6, tint: tint[(i + 12) % 6] }); mast(c, 14, -8.6, 10.4);
    [[-63, 'mango', .62, -3.4], [-49, 'laurel', .5, -3], [-35, 'mango', .66, -17], [-21, 'laurel', .52, -3], [-7, 'mango', .5, -3.2], [-13, 'guanacaste', .8, -18], [7.4, 'laurel', .54, -3.2], [10.4, 'mango', .62, -14], [18.6, 'ocote', .5, -12], [20.6, 'mango', .52, -4], [26, 'guanacaste', .8, -18], [35, 'mango', .55, -3.2], [42, 'ocote', .6, -17], [49, 'laurel', .5, -3], [62, 'mango', .6, -3.4]].forEach(([x, n, s, z], i) => c.model('arbol_' + n, { x, z, s, ry: i * 1.3 }));
    const W = c.wires(), xs = [-75, -49, -23, 3, 29, 55, 81]; xs.forEach((x, i) => { c.model(i % 2 ? 'poste_trafo' : 'poste', { x, y: .1, z: 2.2 }); c.lamp(x, 7.05, 2.4, Math.abs(x) < 50); }); for (let i = 0; i < xs.length - 1; i++) for (const [y, z, w] of [[11.3, 3.3, .02], [11.3, 1.1, .02], [7.7, 2.2, .03]]) W.add(V(xs[i] + .17, y, z), V(xs[i + 1] + .17, y, z), .7, w, 18); W.build(c.scene);
    c.walker({ ...ropa('electricista', '#c9402f'), x: -12, z: 1.3, t: 3 }); c.walker({ ...ropa('ingeniera', '#e7d9c4'), x: 16, z: .5, dir: -1, t: 6, s: .94 }); c.person({ ...ropa('obrero', '#3f7a5a', K), clip: 'habla', x: -5.6, z: .4, ry: 1.3, t: 3 }); c.person({ ...ropa('ingeniera', '#4f7fb8'), clip: 'escucha', x: -4.4, z: .4, ry: -1.4, t: 5, s: .94 });
    c.vehicle('sedan', { x: 6, z: 8.2, speed: 6, tint: '#3c5a86' }); c.vehicle('pickup', { x: -14, z: 4.75, dir: -1, speed: 5 }); c.vehicle('sedan', { x: -30, z: 8.2, speed: 6, tint: '#b7bcc4' });
  }) };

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
  const clear = new THREE.Color(), mouse = { x: 0, to: 0 }; 

  let fine = 1;
  function measure(s) {
    const r = view.rects[s.id], k = Math.min(view.dpr || 1, tier.low ? 2 : tier.lite ? 1.5 : 2) * fine, w = Math.round(r.width * k), h = Math.round(r.height * k); if (!w || !h) return false; if (w === s.w && h === s.h) return r;
    s.w = s.canvas.width = w; s.h = s.canvas.height = h; s.dirty = true; s.own.uRes.value.set(w, h); s.own.uMin.value = 1.1 * k; const need = [Math.max(rt.width, w), Math.max(rt.height, h)]; if (need[0] !== rt.width || need[1] !== rt.height) rt.setSize(...need);
    // si el lienzo es angosto se aleja la cámara hasta que quepa lo principal
    const min = s.slot.span || 0; s.view = Math.max(s.H, min * h / w); s.half = s.view * w / h / 2; s.cam.aspect = w / h; s.pan = s.half < 22 ? s.slot.pan || 0 : 0; const q = s.sun.shadow.camera, e = Math.min(s.half + 5, 62); q.left = -e; q.right = e; q.top = 24; q.bottom = -16; q.near = 1; q.far = 110; q.updateProjectionMatrix(); return r;
  }
  function render(s, r) {
    const d = s.view / 2 / Math.tan(FOV * PI / 360), pass = still ? 0 : (r.top + r.height / 2) / view.vh - .5, yaw = pass * .09 + mouse.x * .10, mid = (s.view / 2 - s.foot * s.view / s.H) / Math.cos(s.tilt); s.cam.position.set(s.pan + Math.sin(yaw) * d, mid + Math.sin(s.tilt) * d, Math.cos(yaw) * Math.cos(s.tilt) * d); s.cam.lookAt(s.pan, mid, 0); s.cam.far = d + 60; s.cam.near = Math.max(1, d - 40); s.cam.updateProjectionMatrix(); s.own.uT.value = still ? .35 : s.t;
    const was = renderer.getClearAlpha(); renderer.getClearColor(clear); renderer.setClearColor(0, 0); rt.viewport.set(0, 0, s.w, s.h); rt.scissor.set(0, 0, s.w, s.h); rt.scissorTest = true; renderer.shadowMap.needsUpdate = true; renderer.setRenderTarget(rt); renderer.clear(); renderer.render(s.scene, s.cam);
    // el lienzo del recorrido sirve de mesa de copia: se pasa por partes si la escena es más ancha
    renderer.setRenderTarget(null); print.uniforms.uNight.value = s.dusk ? .5 : s.night ? 1 : 0; s.ctx.clearRect(0, 0, s.w, s.h); const W = gl.width, Hh = gl.height, pr = renderer.getPixelRatio();
    for (let y = 0; y < s.h; y += Hh) for (let x = 0; x < s.w; x += W) { const w = Math.min(W, s.w - x), h = Math.min(Hh, s.h - y); print.uniforms.uBox.value.set(x / rt.width, (s.h - y - h) / rt.height, w / rt.width, h / rt.height); renderer.setViewport(0, 0, w / pr, h / pr); renderer.render(screen, flat); s.ctx.drawImage(gl, 0, Hh - h, w, h, x, y, w, h); }
    renderer.setViewport(0, 0, W / pr, Hh / pr); renderer.setClearColor(clear, was); if (!s.live) { s.live = true; shown(s.id); }
  }
  const seen = r => r.top < view.vh + 60 && r.top + r.height > -60;

  /* la tarjeta termina de preparar cada material la primera vez que lo dibuja: se dibuja uno de cada tipo en un cuadro diminuto, repartidos entre varios cuadros, para que el video no dé tirones */
  const warm = async s => {
    const all = [], kinds = new Map(); s.scene.traverse(o => { if (o.isMesh) all.push(o); }); for (const o of all) { const k = [o.material.uuid, !!o.isInstancedMesh, !!o.isSkinnedMesh, o.receiveShadow, Object.keys(o.geometry.attributes)].join(); if (!kinds.has(k)) kinds.set(k, o); }
    const queue = [...kinds.values()]; while (queue.length) {
      await idle(); const t0 = performance.now(), was = all.map(o => o.visible), cull = all.map(o => o.frustumCulled); all.forEach(o => { o.visible = false; });
      while (queue.length && performance.now() - t0 < 7) { const o = queue.shift(); o.visible = true; o.frustumCulled = false; renderer.shadowMap.needsUpdate = true; rt.viewport.set(0, 0, 8, 8); renderer.setRenderTarget(rt); renderer.render(s.scene, s.cam); renderer.getContext().finish(); o.visible = false; }
      renderer.setRenderTarget(null); all.forEach((o, i) => { o.visible = was[i]; o.frustumCulled = cull[i]; });
    } await idle();
  };

  /* se arma y se compila una por una, empezando por la más cercana a lo que se está viendo, y cada una aparece apenas está lista */
  const ready = (async () => {
    await line.late; await line.full; const left = Object.keys(SCENES).filter(id => slots[id]);
    while (left.length) {
      const away = id => { const r = view.rects[id]; return Math.abs(r.top + r.height / 2 - view.vh * .6); }; left.sort((a, b) => away(a) - away(b)); const id = left.shift();
      await idle(); const s = SCENES[id](id); await idle(); measure(s); renderer.setRenderTarget(rt); const c = renderer.compileAsync(s.scene, s.cam); renderer.setRenderTarget(null); await c; await warm(s); s.ticks.forEach(f => f(0, s.t)); const r = measure(s); if (r) render(s, r); s.made = true;
    }
  })();

  /* todas las que se ven se dibujan en cada cuadro. Si el equipo no alcanza baja primero la nitidez; dibujar un cuadro sí y otro no es el último recurso. Solo se mide cuando ya cargó todo */
  let n = 0, owed = 0, heavy = 0, half = false, loaded = false; ready.then(() => setTimeout(() => { loaded = true; }, 1500), () => {});
  /* un cuadro del comienzo de la escena, visto de frente: lo usa tools/carteles.mjs */
  const still0 = (s, box) => { view.rects[s.id] = box; const q = measure(s); s.t = 0; mouse.x = 0; render(s, q); };
  return { list, render, ready, still: still0, resize: () => list.forEach(s => { s.dirty = true; }), draw(dt) {
    for (const s of list) { const on = Boolean(s.made && seen(view.rects[s.id])); if (on !== s.on) { s.on = on; s.dirty = true; } }
    if (loaded && list.some(s => s.on)) { if (dt > .028 && dt < .2) heavy++; else heavy = Math.max(0, heavy - .4); if (heavy > 30) { heavy = 0; if (fine > .7) fine -= .15; else half = true; } }
    owed += dt; n++; if (half && n % 2) return; const step = Math.min(owed, .1); owed = 0; if (!still && view.hover) mouse.to = view.mx - .5; mouse.x = lerp(mouse.x, mouse.to, 1 - Math.exp(-step * 3)); renderer.info.reset();
    for (const s of list) { if (!s.on || (!step && !s.dirty)) continue; const r = measure(s); if (!r) continue; s.t += step; s.dirty = false; if (step) s.ticks.forEach(f => f(step, s.t)); render(s, r); }
  } };
}
