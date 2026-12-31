/* La escena: subestación → torres → postes → pueblo → medidor → obra civil → torre de telecomunicaciones.
   Una unidad es un metro. La línea avanza hacia +x. */
import * as THREE from 'three';
import { V, G, clamp, lerp, height, random, at, along, Steel, makeWires, TOWER, FAR, STREET } from './kit.js';
import { town, CELL, ROWS } from './town.js';
import { makeMaterials } from './materials.js';
import { detail } from './pack.js';
import { sheet } from './view.js';
import { makeLand, makeStreet, path } from './land.js';
import { makePeople } from './people.js';
import { makeSparks, makePollen } from './sparks.js';
import { park, contact, makeDrive, makeTraffic } from './cars.js';

/* puño del técnico, ajustado a la malla de su mano para que palma, dedos y pulgar toquen el mango sin atravesarlo. En los ejes del hueso de la mano:
   `hold` (metros), centro del mango; `grip`, hacia la hoja. Giros en radianes: dedos [base, medio, punta, apertura] y pulgar [x, y, z, medio, punta] */
const FIST = { hold: V(.0854, .0318, 0), grip: V(.374, -.116, .92), fingers: [[.165, 1.07, .421, -.012], [.493, 1.094, .59, .002], [.668, .37, .559, .036], [.458, .405, .104, -.023]], thumb: [.586, -.112, .315, -.5, -.4] };
/* técnico en el medidor: la izquierda se apoya en la caja; la derecha empuña el destornillador (el mango cruza la palma y la hoja sale por delante,
   entre el pulgar y el índice), gira y vuelve a tomar impulso. La punta no se despega del tornillo. */
const METER = (mx, mz, tool) => {
  const screw = V(mx + .19, G + 1.285, mz + .369), dir = V(.46, .02, .88).normalize(), into = dir.clone().negate(), hold = V(0, 0, 0), up = V(0, 1, 0), S = q => q * q * (3 - 2 * q), palm = V(0, 0, 0), REACH = .222;
  const left = { goal: V(mx + .262, G + 1.655, mz + .425), pole: V(.25, -1, .35), finger: V(-.62, .75, -.08), palm: V(-.08, -.12, -1), curl: .12 }, right = { hold, pole: V(.9, -1, .5), grip: into, palm, fist: FIST };
  return { who: 'electricista', clip: 'mira', x: mx + .63, y: G + .1, z: mz + .80, ry: Math.PI + .66, t: .35, speed: 0, look: V(mx + .15, G + 1.34, mz + .3), work: (t, arm) => {
    const q = t % 2.4 / 2.4, a = q < .62 ? S(q / .62) : q < .72 ? 1 : 1 - S((q - .72) / .28), tw = (a - .5) * .8, push = q > .72 ? .003 * Math.sin((q - .72) / .28 * Math.PI) : 0;
    hold.copy(screw).addScaledVector(dir, REACH + push); palm.set(-.38, .91, .18).applyAxisAngle(into, tw); arm('L', left); arm('R', right);
    tool.position.copy(screw).addScaledVector(dir, push); tool.quaternion.setFromUnitVectors(up, dir); tool.rotateY(-tw); } }; };

/* `rest` deja respirar a la página entre etapas */
export async function buildWorld(assets, U, tier, rest) {
  const soon = [], later = f => soon.push(f);      // lo que no sale en la primera toma se arma después, cuando el video ya corre
  const T = assets.T, land = await makeLand(T, U, tier, rest); performance.mark('3d paisaje'); const kit = await assets.kit, men = await assets.men; await assets.font;      // el paisaje no depende de los modelos: se calcula mientras bajan
  const root = new THREE.Group(), M = makeMaterials(T, U), P = kit, S = new Steel(M, tier.lite), W = makeWires(U.wire), R = random(7), PI = Math.PI, H = PI / 2;
  await rest(); root.add(land, makeStreet(T, U, M)); await rest();

  /* modelos: todas las copias de un mismo modelo se dibujan juntas */
  const bags = {}; let area = 'sub'; const put = (name, x, y, z, ry = 0, s = 1, tint) => { ((bags[area] ||= {})[name] ||= []).push([at(x, y, z, ry, s), tint]); }, under = [], car = park(put, under);
  const thin = new Set(['negro', 'cromo', 'plastico', 'cartel', 'cobre', 'luz', 'rojo', 'ventana', 'parabrisas', 'aviso', 'placa', 'caratula']), big = /^(casa|edificio|cerca|caseta|pulperia)/;
  const flush = (parent, bag, shadow = true, plain = false) => { const c = new THREE.Color(); for (const name in bag) { if (!P[name]) { console.warn('falta', name); continue; }
    // por tramos: así se descarta lo que no se ve y lo lejano usa menos detalle
    const cells = {}; for (const it of bag[name]) (cells[Math.floor(it[0].elements[12] / 55)] ||= []).push(it);
    for (const L of Object.values(cells)) { const made = []; for (const q of P[name]) { if ((plain || tier.low && big.test(name)) && ['negro', 'cromo', 'plastico', 'acero'].includes(q.material)) continue; const mesh = new THREE.InstancedMesh(q.geometry, name === 'murete' && q.material === 'logo' ? M.logoB : M[q.material] || M.acero, L.length), glass = ['cristal', 'logo', 'malla'].includes(q.material); L.forEach(([m, t], i) => { mesh.setMatrixAt(i, m.clone().multiply(q.matrix)); if (q.material === 'repello' || q.material === 'carro') mesh.setColorAt(i, c.set(t || '#e9e4d8')); }); mesh.castShadow = shadow && !glass && !(thin.has(q.material) && (tier.lite || big.test(name))); mesh.receiveShadow = true; mesh.computeBoundingSphere(); mesh.userData.noMirror = tier.lite && thin.has(q.material) && !['ventana', 'luz'].includes(q.material); mesh.name = name; parent.add(mesh); made.push([mesh, q.levels]); }
      if (parent.isWorld) { let r = 0; const s = new THREE.Sphere(), mid = new THREE.Vector3(); for (const q of P[name]) { q.geometry.boundingSphere || q.geometry.computeBoundingSphere(); s.copy(q.geometry.boundingSphere).applyMatrix4(q.matrix); r = Math.max(r, s.center.length() + s.radius); mid.y = Math.max(mid.y, s.center.y); } r = Math.max(1, r - mid.y); detail(made, L.map(([m]) => mid.clone().applyMatrix4(m)), r * L[0][0].getMaxScaleOnAxis(), P[name].errors, U.view); } }
    delete bag[name]; } };

  area = 'bosque'; for (const [k, x, y, z, ry, s] of U.close) put('arbol_' + k, x, y, z, ry, s); area = 'sub';

  /* ---------- subestación de 138 kV: dos bahías ---------- */
  const PH = [-3, 0, 3], BAY = [-9, 7], g0 = G + .02, ends = [], w = (a, b, s = .35, n = 10) => W.add(a, b, s, .017, n);
  const gantry = (x, zs, h, y0 = g0) => {
    zs.forEach(z => { S.lattice(V(x, y0, z), [[.3, .62], [2.4, .56], [4.4, .5], [6.4, .45], [8.4, .4], [h, .36]], .1, .055); S.box(x, y0 - .3, z, 1.9, .62, 1.9, '#ffffff', 'block'); });
    const a = zs[0], b = zs.at(-1), n = Math.round((b - a) / 1.05); for (const dy of [0, .72]) for (const dx of [-.36, .36]) S.bar(V(x + dx, y0 + h - dy, a), V(x + dx, y0 + h - dy, b), .09);
    for (let i = 0; i < n; i++) { const p = lerp(a, b, i / n), q = lerp(a, b, (i + 1) / n); for (const dx of [-.36, .36]) S.bar(V(x + dx, y0 + h - (i % 2 ? .72 : 0), p), V(x + dx, y0 + h - (i % 2 ? 0 : .72), q), .05); S.bar(V(x - .36, y0 + h, p), V(x + .36, y0 + h, q), .045); }
    zs.forEach(z => { S.lattice(V(x, y0 + h, z), [[0, .36], [1.4, .2], [2.8, .03]], .07, .04, undefined, { plates: false }); });
  };
  gantry(23, [-13.5, -1, 11.5], 11.6);
  BAY.forEach((b, k) => {
    put('trafo', -14, g0 - .3, b, H); put('interruptor', 7, g0, b, H); S.box(3, g0, b, 34, .06, .5, '#8d9399', 'block');
    PH.forEach((q, i) => {
      const z = b + q, bush = V(-14 + 1.05 + .06, g0 - .3 + 6.42, b - [-1.75, 0, 1.75][i] * -1.22); bush.x = -12.8;
      [-9, -2.5].forEach(x => put('apoyo_barra', x, g0, z)); put('seccionador', 1.8, g0, z, H); put('tc', 11.5, g0, z, H); put('seccionador', 15.2, g0, z, H); put('pararrayos', 19.2, g0, z);
      S.rod(V(-10, g0 + 5.28, z), V(-1.6, g0 + 5.28, z), .05, '#dfe5ea'); w(bush, V(-10, g0 + 5.28, z), .5); w(V(-1.6, g0 + 5.28, z), V(.75, g0 + 4.44, z), .25); w(V(2.85, g0 + 4.44, z), V(6.66, g0 + 4.46, z), .3); w(V(7.34, g0 + 5.84, z), V(11.02, g0 + 4.62, z), .3); w(V(11.98, g0 + 4.62, z), V(14.15, g0 + 4.44, z), .2); w(V(16.25, g0 + 4.44, z), V(19.2, g0 + 4.36, z), .3);
      const top = V(23.36, g0 + 11.1, z), e = V(24.9, g0 + 10.5, z); S.string(top, e); ends.push(e); w(V(19.2, g0 + 4.36, z), e, -.5, 14);
    });
    const s0 = V(23, g0 + 14.4, b + (k ? 4.5 : -4.5)); ends[`g${k}`] = s0;
  });
  put('caseta', -25, g0, -17.5, .0, 1, '#e8e6e0'); car('pickup', -27, g0, 14.5, .55); put('materiales', -20, g0, 18, .3);
  { const X = -22.8, Z = 4.2, a = 1.15, on = (k, d) => put(k, X + d * Math.cos(a), g0 + 1.13, Z - d * Math.sin(a), a); put('camion_plataforma', X, g0, Z, a); under.push(at(X - .6 * Math.cos(a), g0 + .012, Z + .6 * Math.sin(a), a, 1.32)); on('tarima_sacos', .3); on('tarima_bloque', -1.05); on('tarima_bloque', -2.4); on('tarima_cajas', -3.6); }
  [['tarima_bloque', -13.2, 17.6, .1], ['tarima_bloque', -11.7, 17.8, .04], ['tarima_sacos', -13.1, 19.1, .12], ['tarima_sacos', -11.6, 19.3, -.05], ['tarima_cajas', -10.0, 18.1, .2], ['tarima_bloque', -4.6, 18.6, -.08], ['tarima_cajas', -3.0, 18.7, .1]].forEach(([k, x, z, r]) => put(k, x, g0, z, r)); put('carrete', -7.6, g0, 18.7, .5); put('carrete', -6.9, g0, 17.2, 1.0, .82);
  const fence = (x0, x1, z0, z1, y) => { const run = (n, f) => { for (let i = 0; i < n; i++) f(i); }, nx = Math.round((x1 - x0) / 3), nz = Math.round((z1 - z0) / 3); run(nx, i => { put('cerca', x0 + i * 3, y, z1); put('cerca', x1 - i * 3, y, z0, PI); }); run(nz, i => { put('cerca', x1, y, z1 - i * 3, H); put('cerca', x0, y, z0 + i * 3, -H); }); };
  fence(-34, 32, -24, 21, g0); [[-33, -23], [31, -23], [31, 20]].forEach(([x, z], i) => { S.rod(V(x, g0, z), V(x, g0 + 8.5, z), .07); put('luminaria', x, g0 + 8.4, z, i < 2 ? 0 : PI); });

  area = 'lin';
  /* ---------- transmisión: torres de doble circuito ---------- */
  const xs = [66, 123, 180, 237, 292], tips = xs.map((x, n) => {
    const z = [-3, -7, -5, -9, -4][n], y = height(x, z) - .1, o = V(x, y, z), f = .95 + (n % 2) * .06, lv = [[0, 3.6], [6, 2.9], [11, 2.32], [15.2, 1.83], [18.6, 1.44], [21.4, 1.12], [23.6, 1.08], [25.8, 1.03], [28, .98], [30.2, .93], [32.4, .86], [36.2, .05]].map(([a, b]) => [a * f, b]);
    S.lattice(o, lv.slice(0, 4), .2, .1, undefined, { k: false }); S.lattice(o, lv.slice(3), .15, .075); for (const a of [-3.6, 3.6]) for (const b of [-3.6, 3.6]) { const h = height(x + a, z + b); S.box(x + a, h - .8, z + b, .95, 1.3, .95, '#ffffff', 'block'); if (y > h + .4) S.bar(V(x + a, h + .4, z + b), V(x + a, y + .15, z + b), .2); }      // en ladera, la pata se alarga hasta su base
    const p = []; [[21.4, 6.2], [25.8, 7.4], [30.2, 5.4]].forEach(([h, l]) => { h *= f; for (const s of [-1, 1]) {
      const tip = V(x, y + h, z + s * l), c = 1.05; for (const d of [-c, c]) { S.bar(V(x + d, y + h, z + s * c), tip, .11); S.bar(V(x + d * .92, y + h + 1.85, z + s * c * .95), tip, .085); for (const t of [.3, .55, .78]) { const q = V(x + d * (1 - t), y + h, z + s * lerp(c, l, t)), r = V(x + d * .92 * (1 - t), y + h + 1.85 * (1 - t), z + s * lerp(c * .95, l, t)); S.bar(q, r, .05); } }
      for (const t of [.3, .55, .78]) S.bar(V(x + c * (1 - t), y + h, z + s * lerp(c, l, t)), V(x - c * (1 - t), y + h, z + s * lerp(c, l, t)), .05);
      const a = tip.clone().setY(tip.y - .2), e = tip.clone().setY(tip.y - 1.9); S.rod(tip, a, .02); S.string(a, e); S.box(e.x, e.y - .12, e.z, .5, .06, .06); p.push(e.setY(e.y - .1));
      for (const q of [-1.5, 1.5]) { S.rod(V(e.x + q - .16, e.y - .1, e.z), V(e.x + q + .16, e.y - .1, e.z), .012); S.rod(V(e.x + q - .2, e.y - .1, e.z), V(e.x + q - .11, e.y - .1, e.z), .035); S.rod(V(e.x + q + .11, e.y - .1, e.z), V(e.x + q + .2, e.y - .1, e.z), .035); }
    } }); p.push(V(x, y + 36.2 * f, z)); S.box(x, y + 3, z + 3.3, .5, .4, .03, '#ffffff'); return p;
  });
  const order = [[0, 2, 4], [1, 3, 5]]; BAY.forEach((b, k) => PH.forEach((q, i) => W.add(ends[k * 3 + i], tips[0][order[k][i]], 1.4, .02, 26))); [0, 1].forEach(k => W.add(ends[`g${k}`], tips[0][6], 1, .009, 20, 0));
  for (let i = 0; i < tips.length - 1; i++) for (let j = 0; j < 7; j++) W.add(tips[i][j], tips[i + 1][j], j === 6 ? 1.8 : 3.2, j === 6 ? .009 : .02, 32, j !== 6);
  const drive = makeDrive(P, M, root, U.view);

  /* ---------- bajada a media tensión y postes ---------- */
  gantry(318, [-7, 7], 9.6, G); const P2 = [-3, 0, 3].map(z => { const a = V(318.36, G + 9.1, z), e = V(319.8, G + 8.6, z); S.string(a, e); const u = V(317.64, G + 9.1, z), v = V(316.2, G + 8.7, z); S.string(u, v); W.add(v, e, .9, .017, 12); return [v, e]; });
  put('trafo', 330, G - .3, 11.5, 0, .74); for (let i = 0; i < 6; i++) W.add(tips[4][i], P2[[0, 2, 0, 2, 1, 1][i]][0], 1.2, .02, 22);
  [-1.75, 0, 1.75].forEach((x, i) => W.add(P2[i][1], V(330 + x * 1.22 * .74, G + 4.6, 11.5 + 1.05 * .74), .9, .015, 14)); fence(312, 342, -11, 19, G);
  const poles = []; for (let i = 0; i < 9; i++) poles.push(STREET.x0 + i * STREET.step);
  const tops = poles.map((x, i) => { put(i % 2 ? 'poste_trafo' : 'poste', x, G, -1); return [1.12, -.42, -1.12].map(d => V(x + .17, G + 11.2, -1 + d)).concat(V(x + .26, G + 7.6, -1)); });
  for (let j = 0; j < 3; j++) W.add(P2[2 - j][1], tops[0][j], .7, .012, 18);
  for (let i = 0; i < tops.length - 1; i++) for (let j = 0; j < 4; j++) W.add(tops[i][j], tops[i + 1][j], j === 3 ? .8 : .6, j === 3 ? .022 : .011, 18);
  for (let i = 0; i < tops.length - 1; i++) W.add(V(poles[i], G + 6.38, -.8), V(poles[i + 1], G + 6.38, -.8), .9, .02, 16, 0);
  poles.forEach((x, i) => { if (i !== 1) { put('luminaria', x, G + 7.05, -.82, 0); U.lamps.push(V(x, STREET.y + .05, STREET.z)); } });

  area = 'pue';
  /* ---------- pueblo ---------- */
  const tint = ['#f0e6d0', '#e9d2a8', '#d9e3ea', '#e8c9b4', '#cfe0d4', '#f3efe6', '#b9cfe2', '#ecdca6', '#e3b8a0', '#c9d6c0'], kinds = ['casa_a', 'casa_b', 'casa_c', 'casa_d'];
  let n = 0, line = 0; const porch = (k, x, z, house) => town.porch.set([x, z, house, 1], k * 4), row = (z, ry, from, to, blocks = []) => { for (let x = from, i = 0; x < to; x += 13.2, i++) { const b = blocks[i]; const k = b || kinds[(n * 7 + i * 3 + (i >> 1)) % 4], c = Math.cos(ry); put(k, x, G, z, ry, 1, tint[(n * 3 + i * 7) % 10]); n++; const l = { casa_a: [-.125, 3.95], casa_b: [.925, 4.25], casa_c: [1.7, 4.35], casa_d: [1.075, 4.75] }[k]; if (l) porch(line * CELL.n + i, x + l[0] * c, z + (l[1] - .1) * c, x); } line++; };
  row(-14.5, 0, 405, 560); row(-28, PI, 405, 560); if (tier.lite) area = 'pue2'; row(-55, 0, 403, 560, [, 'edificio_a', , , 'edificio_b', , , 'edificio_a', , , , 'edificio_b']); row(-73, PI, 405, 560, [, , , 'edificio_b', , , , , 'edificio_a']);
  area = 'pue';
  [0, 2, 4, 6, 8, 10].forEach((k, i) => { const x = 405 + k * 13.2, near = tops[Math.min(8, Math.max(2, Math.round((x - 346) / 26)))][3]; W.add(near, V(x + 1.5, G + 3.3, -10.3), .5, .012, 12); });
  car('sedan', 446, G + .06, 6, 0, '#3c5a86'); car('pickup', 522, G + .06, 5.6, 0); put('pulperia', 500, G, -2.6, 0, 1, '#7fc4d6'); porch(ROWS * CELL.n, 500, -.75, 500); car('sedan', 424, G + .05, -38.5, PI, '#9aa3ab'); car('pickup', 520, G + .05, -41.5, 0);

  /* ---------- cuadrilla en el poste: camión canasta ---------- */
  const px = poles[1]; put('camion_canasta', px - .6, G + .06, 4.95, 0); put('canasta_brazo', px - 1.7, G + 1.11, 4.95, 1.27); for (let i = 0; i < 6; i++) put('cono', px - 6 + i * 2.6, G + .065, 6.7 + (i === 0 || i === 5 ? -.9 : 0));

  /* ---------- medidor ---------- */
  const mx = 484, mz = 13.9; put('murete', mx, G, mz); put('medidor_cara', mx, G, mz); put('medidor_vidrio', mx, G, mz); { const c = V(mx + .02, G + 5.42, mz + .55); W.add(tops[5][3], c, .9, .014, 20); }
  const face = sheet(tier.lite ? 512 : 1024, tier.lite ? 512 : 1024), tex = new THREE.CanvasTexture(face); tex.flipY = false; tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8; M.caratula = new THREE.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: '#ffffff', emissiveIntensity: .05, roughness: .5, color: '#a9aeb6' }); U.face = M.caratula;
  const x = face.getContext('2d'); x.scale(face.width / 1024, face.width / 1024); let kwh = 48213.4, tick = 0;
  const read = () => {
    kwh += .1; tick++; const F = (w, s) => x.font = `${w} ${s}px Saira, sans-serif`; x.fillStyle = '#e9edf2'; x.fillRect(0, 0, 1024, 1024); x.strokeStyle = '#c3cad3'; x.lineWidth = 6; x.beginPath(); x.arc(512, 512, 488, 0, 7); x.stroke(); x.textAlign = 'center'; x.fillStyle = '#0b1e66'; F(700, 74); x.fillText('ENERGY', 512, 180); F(500, 28); x.fillText('MEDIDOR ELECTRÓNICO MULTIFUNCIÓN', 512, 222);
    x.fillStyle = '#23282f'; x.beginPath(); x.roundRect(206, 258, 612, 282, 22); x.fill(); const lcd = x.createLinearGradient(0, 280, 0, 520); lcd.addColorStop(0, '#b9c8a4'); lcd.addColorStop(1, '#a5b58f'); x.fillStyle = lcd; x.beginPath(); x.roundRect(232, 282, 560, 234, 10); x.fill();
    const seg = (d, X, Y, w, h, on) => { const B = [[1, 1, 1, 1, 1, 1, 0], [0, 1, 1, 0, 0, 0, 0], [1, 1, 0, 1, 1, 0, 1], [1, 1, 1, 1, 0, 0, 1], [0, 1, 1, 0, 0, 1, 1], [1, 0, 1, 1, 0, 1, 1], [1, 0, 1, 1, 1, 1, 1], [1, 1, 1, 0, 0, 0, 0], [1, 1, 1, 1, 1, 1, 1], [1, 1, 1, 1, 0, 1, 1]][d], t = w * .17, k = h / 2; [[t, 0, w - 2 * t, t], [w - t, t, t, k - t * 1.2], [w - t, k + t * .2, t, k - t * 1.2], [t, h - t, w - 2 * t, t], [0, k + t * .2, t, k - t * 1.2], [0, t, t, k - t * 1.2], [t, k - t / 2, w - 2 * t, t]].forEach(([a, b, c, e], i) => { x.fillStyle = B[i] ? '#1c2418' : 'rgba(28,36,24,.07)'; x.fillRect(X + a, Y + b, c, e); }); };
    [...kwh.toFixed(1).replace('.', '')].forEach((d, i) => seg(+d, 262 + i * 80 + (i === 5 ? 12 : 0), 336, 60, 118)); x.fillStyle = '#1c2418'; x.fillRect(664, 444, 11, 11); F(600, 34); x.textAlign = 'right'; x.fillText('kWh', 780, 500); x.textAlign = 'left'; F(600, 26); x.fillText('240 V', 256, 318); x.fillText('A  B  N', 400, 318); x.fillText(['▸', '▸▸', '▸▸▸'][tick % 3], 690, 318); x.fillText('01  ENERGÍA ACTIVA', 256, 500);
    x.fillStyle = '#0b1e66'; x.textAlign = 'center'; F(600, 34); x.fillText('CL200   240 V   3W   60 Hz', 512, 606); F(500, 27); x.fillText('TIPO 2S   TA 30   Kh 1', 512, 646); x.fillStyle = '#fff'; x.fillRect(300, 676, 424, 122); x.fillStyle = '#14161a'; let X = 322; for (let i = 0; X < 700; i++) { const b = [3, 6, 3, 9, 4, 3, 7][(i * 5) % 7]; if (i % 2 === 0) x.fillRect(X, 690, b, 66); X += b; } F(500, 26); x.fillText('504  2564  9918', 512, 786); x.fillStyle = tick % 2 ? '#d11a1a' : '#5a1212'; x.beginPath(); x.arc(250, 736, 13, 0, 7); x.fill(); x.fillStyle = '#2c333b'; x.beginPath(); x.arc(774, 736, 24, 0, 7); x.fill(); x.fillStyle = '#0c0f12'; x.beginPath(); x.arc(774, 736, 15, 0, 7); x.fill(); tex.needsUpdate = true;
  };
  read();

  await rest(); area = 'tel';
  /* ---------- obra civil ---------- */
  const cx = 586, cz = -20, band = (h, k = 6) => y => Math.floor(y / h * k) % 2 ? '#f1f2f2' : '#c43d16'; put('cimiento', cx, G, cz); put('armado', 571, G, -28); put('materiales', 597, G, -3.5, .4); put('reflector', 578.5, G, -11.5, 2.35); put('reflector', 597.5, G, -28, -.9); put('materiales', 604, G, -24, 1.9);
  const RED = '#c43d16', WHITE = '#f1f2f2';
  /* tramo de torre autosoportada: patas de tubo con bridas atornilladas, riostras en K con refuerzos, diafragma y escalera */
  const mast = (S, o, lv, tone) => {
    const c = ([y, w], i) => V(o.x + (i === 0 || i === 3 ? -w : w), o.y + y, o.z + (i < 2 ? w : -w)), mid = (a, b, t = .5) => a.clone().lerp(b, t), n = lv.length - 1;
    const flange = (p, t, d) => { S.rod(p.clone().add(V(0, -.035 * d, 0)), p.clone().add(V(0, .02 * d, 0)), .23, t); for (let k = 0; k < 8; k++) { const a = k * PI / 4; S.rod(V(p.x + Math.cos(a) * .185, p.y - .06, p.z + Math.sin(a) * .185), V(p.x + Math.cos(a) * .185, p.y + .06, p.z + Math.sin(a) * .185), .018, '#9aa2a8'); } };
    for (let l = 0; l < n; l++) { const p = lv[l], q = lv[l + 1], t = tone(l);
      for (let i = 0; i < 4; i++) { const j = (i + 1) % 4, A = c(p, i), B = c(q, i), C = c(p, j), D = c(q, j), top = mid(B, D), side = i % 2 ? [.03, .46, .46] : [.46, .46, .03];
        S.rod(A, B, .115, t); flange(A, t, 1); flange(B, t, -1); S.bar(A, top, .13, t); S.bar(C, top, .13, t); S.bar(B, D, .12, t);
        for (const [a, b] of [[A, B], [C, D]]) { const k = mid(a, top, .5), m = mid(a, top, .75); S.bar(mid(a, b, .5), k, .07, t); S.bar(b, k, .07, t); S.bar(mid(b, top, .5), m, .06, t); }                      // refuerzos secundarios
        S.box(top.x, top.y - .3, top.z, ...side, t); for (const [P, s] of [[A, .16], [C, .16], [B, -.62], [D, -.62]]) S.box(lerp(P.x, top.x, .06), P.y + s, lerp(P.z, top.z, .06), side[0] * (i % 2 ? 1 : .85), .42, side[2] * (i % 2 ? .85 : 1), t);
        S.bar(top, mid(c(q, j), c(q, (j + 1) % 4)), .075, t); }                                                             // diafragma en rombo
      // escalera con jaula por dentro de la cara frontal
      const a = V(o.x, o.y + p[0], o.z + p[1] - .28), b = V(o.x, o.y + q[0], o.z + q[1] - .28), up = Math.round((q[0] - p[0]) / .3); for (const s of [-.22, .22]) S.rod(a.clone().add(V(s, 0, 0)), b.clone().add(V(s, 0, 0)), .022, '#d6dbdf'); for (let k = 0; k < up; k++) { const r = mid(a, b, (k + .5) / up); S.rod(r.clone().add(V(-.22, 0, 0)), r.clone().add(V(.22, 0, 0)), .014, '#d6dbdf'); }
      for (let k = 0; k < 3; k++) { const r = mid(a, b, (k + .5) / 3), P = []; for (let e = 0; e <= 6; e++) { const g = PI * e / 6; P.push(V(r.x + Math.cos(g) * .36, r.y, r.z - Math.sin(g) * .62)); } for (let e = 0; e < 6; e++) S.rod(P[e], P[e + 1], .013, '#d6dbdf'); }
      for (const g of [.3, .5, .7]) { const e = V(Math.cos(PI * g) * .36, 0, -Math.sin(PI * g) * .62); S.rod(a.clone().add(e), b.clone().add(e), .011, '#d6dbdf'); }
      for (let k = 0; k < 4; k++) S.rod(V(o.x + .42 + k * .06, o.y + p[0], o.z + p[1] - .2), V(o.x + .42 + k * .06, o.y + q[0], o.z + q[1] - .2), .02, '#1b1d21'); }
  };
  const base = V(cx, G + 1.42, cz); mast(S, base, [[0, 3], [3.2, 2.74], [6.4, 2.48]], l => l ? WHITE : RED);
  { const y = base.y + 6.4, w = 2.3; for (let i = 0; i < 13; i++) S.box(cx - w + .18 + i * .355, y + .02, cz + 1.05, .33, .04, 1.7, '#8f979d'); for (const x of [-w, 0, w]) for (const z of [.25, 1.9]) S.rod(V(cx + x, y, cz + z), V(cx + x, y + 1.05, cz + z), .024, '#e0a51c'); for (const h of [.55, 1.05]) { S.rod(V(cx - w, y + h, cz + 1.9), V(cx + w, y + h, cz + 1.9), .02, '#e0a51c'); for (const x of [-w, w]) S.rod(V(cx + x, y + h, cz + .25), V(cx + x, y + h, cz + 1.9), .02, '#e0a51c'); } }
  const sy = V(cx + 7.81, 0, cz + 7.81), bd = V(.55, 0, .835); put('grua_base', sy.x + bd.x * 1.55, G, sy.z + bd.z * 1.55, Math.atan2(-bd.z, bd.x)); put('grua_torre', sy.x, G + 1.5, sy.z, PI * .75);
  // tramo colgado de la pluma: se mece un poco
  const hang = new THREE.Group(), S2 = new Steel(M), tipY = G + 1.5 + U.tip[1]; hang.position.set(cx, tipY, cz); root.add(hang); mast(S2, V(0, 10.9 - tipY, 0), [[0, 2.46], [2.5, 2.26], [5, 2.06]], l => l ? WHITE : RED); const hk = 18.4 - tipY; for (const a of [-2.05, 2.05]) for (const b of [-2.05, 2.05]) S2.rod(V(0, hk - .85, 0), V(a, 15.9 - tipY, b), .016, '#4a4f55'); for (const d of [-.09, .09]) S2.rod(V(d, hk + .1, 0), V(d, -.2, 0), .011, '#4a4f55'); S2.build(hang); { const b = { grua_gancho: [[at(0, hk, 0, .4)]] }; later(() => flush(hang, b)); }
  car('pickup', 577, G, -41, .32); for (let i = 0; i < 5; i++) put('cono', 566 + i * 4.2, G, 1.5);

  /* ---------- sitio de telecomunicaciones ---------- */
  const TT = TOWER, ty = TT.y + .25, Ht = 46; S.box(TT.x, TT.y - .8, TT.z, 20, 1.02, 18, '#ffffff', 'block'); fence(TT.x - 9, TT.x + 9, TT.z - 9, TT.z + 9, TT.y + .2);
  const lv = []; for (let i = 0; i <= 15; i++) { const t = i / 15; lv.push([Ht * (1 - Math.pow(1 - t, 1.14)), lerp(2.7, .62, Math.pow(t, .82))]); } S.lattice(V(TT.x, ty, TT.z), lv, .17, .078, band(Ht, 7)); for (const a of [-2.7, 2.7]) for (const b of [-2.7, 2.7]) S.box(TT.x + a, TT.y + .1, TT.z + b, .9, .4, .9, '#ffffff', 'block');
  const face0 = y => { const t = 1 - Math.pow(1 - clamp(y / Ht), 1 / 1.14); return lerp(2.7, .62, Math.pow(t, .82)); };
  for (let i = 0; i < 40; i++) { const y = i * Ht / 40, a = face0(y) + .12, b = face0(y + Ht / 40) + .12; for (const s of [-.2, .2]) S.rod(V(TT.x + s, ty + y, TT.z + a), V(TT.x + s, ty + y + Ht / 40, TT.z + b), .02, '#9aa2a8'); for (let k = 0; k < 4; k++) { const q = k / 4, z = lerp(a, b, q); S.rod(V(TT.x - .2, ty + y + q * Ht / 40, TT.z + z), V(TT.x + .2, ty + y + q * Ht / 40, TT.z + z), .011, '#9aa2a8'); } for (let c = 0; c < 6; c++) S.rod(V(TT.x - .5 - c * .055, ty + y, TT.z + a - .08), V(TT.x - .5 - c * .055, ty + y + Ht / 40, TT.z + b - .08), .02, '#1b1d21'); S.bar(V(TT.x - .86, ty + y, TT.z + a - .11), V(TT.x + .25, ty + y, TT.z + a - .11), .04, '#9aa2a8'); }
  for (const h of [Ht - 1.9, Ht - 8.4]) for (let i = 0; i < 3; i++) { const a = i * PI * 2 / 3 + .5, dx = Math.sin(a), dz = Math.cos(a), r = 1.75; for (const e of [-.75, .75]) { S.rod(V(TT.x + dx * .4, ty + h + e, TT.z + dz * .4), V(TT.x + dx * r, ty + h + e, TT.z + dz * r), .045); S.rod(V(TT.x + dx * r + dz * 1.55, ty + h + e, TT.z + dz * r - dx * 1.55), V(TT.x + dx * r - dz * 1.55, ty + h + e, TT.z + dz * r + dx * 1.55), .042); for (const s of [-1, 1]) S.rod(V(TT.x + dx * .5, ty + h + e, TT.z + dz * .5), V(TT.x + dx * r + dz * s * 1.2, ty + h + e, TT.z + dz * r - dx * s * 1.2), .03); } for (const q of [-1, 0, 1]) put('antena', TT.x + dx * (r + .06) + dz * q * 1.32, ty + h, TT.z + dz * (r + .06) - dx * q * 1.32, a); }
  const farY = height(FAR.x, FAR.z), farTop = V(FAR.x, farY + 26, FAR.z), src = V(TT.x, ty + 32, TT.z), flat = farTop.clone().sub(src).setY(0).normalize(), dish = (y, ang, s) => { const r = face0(y) + .55, dx = Math.sin(ang), dz = Math.cos(ang); put('parabola', TT.x + dx * r, ty + y, TT.z + dz * r, ang, s); S.rod(V(TT.x + dx * (r - .5), ty + y + .4, TT.z + dz * (r - .5)), V(TT.x + dx * r, ty + y + .4, TT.z + dz * r), .04); S.rod(V(TT.x + dx * (r - .5), ty + y - .4, TT.z + dz * (r - .5)), V(TT.x + dx * r, ty + y - .4, TT.z + dz * r), .04); return V(TT.x + dx * (r + 1.05 * s), ty + y, TT.z + dz * (r + 1.05 * s)); };
  const from = dish(32, Math.atan2(flat.x, flat.z), 1.45); dish(27, -1.45, 1); dish(34.5, 1.05, 1.1); dish(24, -.45, 1.15); dish(29.5, .25, .85);
  S.lattice(V(FAR.x, farY - .3, FAR.z), [[0, 2], [5, 1.7], [10, 1.4], [15, 1.1], [20, .85], [25, .7], [28, .6]], .2, .1, band(28, 4)); const back = Math.atan2(-flat.x, -flat.z), to = V(FAR.x + Math.sin(back) * 2, farTop.y, FAR.z + Math.cos(back) * 2); put('parabola', FAR.x + Math.sin(back) * 1.1, farTop.y, FAR.z + Math.cos(back) * 1.1, back, 1.8);
  for (let i = 0; i < 4; i++) put('gabinete', TT.x - 6.2 + i * 1.35, TT.y + .22, TT.z + 5.6, 0, 1.25); put('planta', TT.x + 5.8, TT.y + .22, TT.z - 5.8, .0); put('bastidor', TT.x - 4.2, TT.y + .22, TT.z + 3.9, 0); S.rod(V(TT.x, ty + Ht, TT.z), V(TT.x, ty + Ht + 3.4, TT.z), .025); U.beacons.push(V(TT.x + .55, ty + Ht + .35, TT.z + .55), V(farTop.x, farTop.y + 2.6, farTop.z), V(TT.x - face0(23) - .1, ty + 23, TT.z + face0(23) + .1)); S.rod(V(TT.x + .55, ty + Ht, TT.z + .55), V(TT.x + .55, ty + Ht + .25, TT.z + .55), .04);

  const zones = {}; for (const k in bags) { zones[k] = new THREE.Group(); zones[k].isWorld = true; root.add(zones[k]); const make = () => flush(zones[k], bags[k], true, k === 'pue2'); if (k === 'sub' || k === 'bosque') { await rest(); make(); } else later(make); } await rest(); S.build(root); W.build(root); contact(under, root);
  // cada zona solo se dibuja en los tramos donde se puede ver
  const zone = u => { zones.sub.visible = u < 2.3; zones.pue.visible = u > 1.95; if (zones.pue2) zones.pue2.visible = u > 1.95; zones.tel.visible = u > 2.4; };

  /* ---------- personas ---------- */
  await rest();
  const crew = makePeople(men, root, { sombrero: { bone: 'Bip01_Head', make: () => { const q = new THREE.Mesh(new THREE.LatheGeometry([[0, 12.5], [6, 12.3], [8.6, 10], [9.6, 4.2], [10, 3.4], [17, 2.4], [20.5, 4.4], [20.7, 4], [17, 1.8], [9.8, 2.6]].map(([a, b]) => new THREE.Vector2(a, b)), 26), new THREE.MeshStandardMaterial({ color: '#cbb078', roughness: .9, side: THREE.DoubleSide })), g = new THREE.Group(); q.castShadow = true; q.rotation.z = -H; q.position.set(9.5, 0, 0); g.add(q); return g; } },
    bolsa: { bone: 'Bip01_R_Hand', make: () => { const g = new THREE.Group(), m = new THREE.MeshStandardMaterial({ color: '#d9dde2', roughness: .6 }), q = new THREE.Mesh(new THREE.BoxGeometry(24, 13, 26), m); q.castShadow = true; q.position.set(30, 0, 0); g.add(q); for (const s of [-1, 1]) { const a = new THREE.Mesh(new THREE.TorusGeometry(7, .5, 5, 12, Math.PI), m); a.rotation.set(H, 0, -H); a.position.set(18, s * 5, 0); g.add(a); } return g; } }, tablilla: { bone: 'Bip01_L_Hand', make: () => { const g = new THREE.Group(); P.tablilla.forEach(q => { const m = new THREE.Mesh(q.geometry, M[q.material]); m.applyMatrix4(q.matrix); g.add(m); }); g.scale.setScalar(100); g.rotation.set(...U.board.r); g.position.set(...U.board.p); g.traverse(o => o.castShadow = true); return g; } } }), C = crew.add, bucket = V(px - 1.7, 0, 4.95);
  C({ who: 'ingeniera', clip: 'revisa', x: -7.2, y: g0, z: 13.4, ry: -1.9, hold: 'tablilla', t: 2 }); C({ who: 'obrero', clip: 'senala', x: -8.7, y: g0, z: 12.7, ry: 1, t: 4 }); C({ who: 'electricista', clip: 'trabaja', x: 6.1, y: g0, z: 7, ry: H, t: 1 }); C({ who: 'obrero', clip: 'camina', x: 0, y: g0, z: 16, walk: [[-12, 14.6], [14, 14.6], [15.4, 15.4], [14, 16.2], [-12, 16.2], [-13.4, 15.4]], t: 4 }); C({ who: 'electricista', clip: 'camina', x: 0, y: g0, z: -1, walk: [[14, .4], [-6, .4], [-7.6, -.9], [-6, -2.2], [14, -2.2], [15.6, -.9]], t: 1 });
  { const h = (a, b) => height(a, b); C({ who: 'obrero', clip: 'habla', x: 146.2, y: h(146.2, 7.4), z: 7.4, ry: -1.1, t: 3 }); C({ who: 'electricista', clip: 'escucha', x: 144.9, y: h(144.9, 8.1), z: 8.1, ry: 1.9, t: 7 }); C({ who: 'ingeniera', clip: 'mira', x: 144.8, y: h(144.8, 6), z: 6, ry: .8, t: 1 }); }
  const b2 = U.bucket, ang = 1.27; C({ who: 'electricista', clip: 'trabaja', x: bucket.x + Math.cos(ang) * b2[0], y: G + 1.11 + b2[2], z: bucket.z - Math.sin(ang) * b2[0], ry: PI - .3, t: 5 }); C({ who: 'obrero', clip: 'senala', x: px - 5.2, y: G + .06, z: 6.6, ry: 2.3, t: 9 }); C({ who: 'ingeniera', clip: 'revisa', x: px - 6.6, y: G + .06, z: 6, ry: 1.9, hold: 'tablilla', t: 6 }); let traffic = null; later(() => { traffic = makeTraffic(P, M, root, U.view, { x0: 590, x1: 335, y: G + .06, z: 9, speed: 10.5, paint: '#8c2f2a' }); });
  { const g = new THREE.Group(), c = (r, h, y, m) => { const q = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 12).translate(0, y + h / 2, 0), m); q.castShadow = true; g.add(q); }; c(.0034, .165, 0, M.cromo); c(.0105, .014, .158, M.negro); c(.0148, .098, .170, M.amarillo); c(.0158, .02, .196, M.negro); c(.0128, .012, .266, M.negro); g.traverse(o => { o.userData.noMirror = true; }); root.add(g); C(METER(mx, mz, g)); }
  /* vecinos: van por la acera, conversan frente a las casas y compran en la pulpería */
  { const v = (who, shirt, pants, o) => { const skin = { obrero: '#8a5a3c', electricista: '#4a2c1e', ingeniera: '#b98262' }[who]; C({ who, y: G + .2, dress: { shirt, pants, skin, hair: who === 'ingeniera' ? '#1d120c' : '', band: o.band, long: o.long }, ...o }); }, lap = (a, b, z, w = .42) => [[a, z - w], [b, z - w], [b + .8, z], [b, z + w], [a, z + w], [a - .8, z]], J = '#2f466e', K2 = '#4b4438', N = '#1f242c';
    v('electricista', '#c9402f', J, { clip: 'camina', walk: lap(392, 452, 3.15), t: 20 }); v('ingeniera', '#e7d9c4', J, { clip: 'camina', walk: lap(392, 452, 3.15, .2), t: 20.4, s: .94 }); v('obrero', '#3f7a5a', K2, { clip: 'camina', walk: lap(430, 512, 3.1), t: 66, hat: 'sombrero', long: 1, s: .97 }); v('ingeniera', '#b5495b', N, { clip: 'camina', walk: lap(404, 470, 11.75), t: 30, hold: 'bolsa', s: .93 }); v('electricista', '#e9ecef', N, { clip: 'camina', walk: lap(462, 556, 3.2), t: 14, band: 1 }); v('obrero', '#d8b13a', J, { clip: 'camina', walk: lap(520, 562, 3.0), t: 6, s: .96 });
    v('ingeniera', '#4f7fb8', J, { clip: 'habla', x: 455.6, y: G, z: .4, ry: 1.9, t: 3, s: .94 }); v('obrero', '#ece7dc', K2, { clip: 'escucha', x: 456.9, y: G, z: -.1, ry: -1.3, t: 5, hat: 'sombrero' }); v('electricista', '#2f6f73', N, { clip: 'escucha', x: 456.2, y: G, z: -1.1, ry: .1, t: 9, band: 1 });
    v('ingeniera', '#d98a4a', N, { clip: 'habla', x: 412.4, y: G, z: -.6, ry: 1.2, t: 8, s: .92 }); v('ingeniera', '#6b4d86', J, { clip: 'escucha', x: 413.6, y: G, z: -.2, ry: -1.8, t: 2, s: .95 });
    v('obrero', '#b9c7d6', J, { clip: 'mira', x: 499.2, y: G, z: -.1, ry: 3.0, t: 1, s: .97 }); v('ingeniera', '#cf5f6d', J, { clip: 'habla', x: 500.5, y: G, z: .1, ry: 3.4, t: 6, s: .93 }); v('electricista', '#f0efe8', N, { clip: 'escucha', x: 500, y: G + .1, z: -3.0, ry: 0, t: 4 }); v('obrero', '#7d8b4e', K2, { clip: 'habla', x: 538.5, y: G, z: .3, ry: .9, t: 7 }); v('electricista', '#d5533f', J, { clip: 'escucha', x: 539.7, y: G, z: .9, ry: -2.2, t: 3 }); }
  C({ who: 'obrero', clip: 'senala', x: cx - 6.2, y: G, z: cz + 9, ry: 2.6, t: 12 }); C({ who: 'ingeniera', clip: 'revisa', x: cx - 7.7, y: G, z: cz + 8.3, ry: 2.2, hold: 'tablilla', t: 3 }); C({ who: 'electricista', clip: 'agachado', x: cx - 3, y: G + .33, z: cz + 4.5, ry: PI, t: 2 }); C({ who: 'obrero', clip: 'trabaja', x: 571.5, y: G + .02, z: -23.3, ry: PI, t: 6 }); C({ who: 'electricista', clip: 'camina', x: 575, y: G, z: -12, walk: [[566, -13.4], [575, -11.4], [589, -10.6], [591, -9.2], [589, -7.8], [575, -7.6], [566, -9.4], [564, -11.4]], t: 2 });
  C({ who: 'electricista', clip: 'trabaja', x: TT.x - 3.5, y: TT.y + .22, z: TT.z + 6.9, ry: PI, t: 3 }); C({ who: 'obrero', clip: 'mira', x: TT.x + 1.5, y: TT.y + .22, z: TT.z + 6.5, ry: .4 });

  C({ who: 'electricista', clip: 'senala', x: cx - 1.3, y: G + 1.42 + 6.45, z: cz + 1.1, ry: .5, t: 5 });

  /* partículas: chispas del liniero en el poste, soldadura al pie de la torre en obra, y polen que cruza el río a contraluz */
  const clock = { uT: U.t, uRes: U.wire.uRes }, few = tier.lite ? .6 : 1, bits = [
    [2.35, 3.62, makeSparks(root, clock, { at: [px - .02, G + 11.02, -.12], dir: [-.1, .55, .5], n: Math.round(210 * few), speed: 5, spread: .95, life: 1.9, period: 2.3, burst: .7, chance: .8, floor: G + .1, width: .03, px: 1.4, power: 24, hot: '#ff7a1c', core: '#ffe9c4', flare: .8 })],
    [4.3, 5.75, makeSparks(root, clock, { at: [cx - 3, G + 1.3, cz + 3.45], dir: [.45, .8, .75], n: Math.round(260 * few), speed: 5.4, spread: .75, life: 1.3, period: 1.9, burst: 1.3, chance: .88, floor: G + .32, width: .026, px: 1.3, power: 20, hot: '#ff7a1c', core: '#ffe9c4', flare: .75 })],
    [1.3, 2.75, makePollen(root, clock, { at: [146, 3.4, 20], size: [46, 6.4, 30], n: Math.round(240 * few), sun: U.sunDir })]];
  const sparks = (u, still) => { for (const [a, b, o] of bits) o.visible = !still && u > a && u < b; };

  const cars = (u, dt) => traffic?.(u, dt), full = assets.kit2.then(k => Object.assign(P, k)), more = async idle => { await full; for (const f of soon) { await idle(); f(); } }, wind = t => { hang.rotation.set(Math.sin(t * .62) * .012, Math.sin(t * .31) * .1, Math.sin(t * .5 + 1) * .012); };
  full.catch(() => {}); return { root, P, full, more, sparks, read, crew, wind, zone, drive, cars, M, link: { from, to } };
}
