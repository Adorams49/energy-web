/* La maqueta: subestación → torres de transmisión → postes → pueblo → obra civil → torre de telecomunicaciones.
   Una unidad es más o menos un metro. La línea avanza hacia +x. */
import * as THREE from 'three';
import { V, C, clamp, lerp, height, TOWER, FAR, makeKit, makeWires } from './kit.js';

export function buildWorld(U) {
  const root = new THREE.Group(), k = makeKit(), W = makeWires(U.wire), G = .6;
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  /* ---------- relieve con curvas de nivel ---------- */
  {
    const x0 = -330, x1 = 1010, z0 = -560, z1 = 170, st = 4.5, nx = Math.round((x1 - x0) / st), nz = Math.round((z1 - z0) / st);
    const g = new THREE.PlaneGeometry(x1 - x0, z1 - z0, nx, nz).rotateX(-Math.PI / 2).translate((x0 + x1) / 2, 0, (z0 + z1) / 2), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) p.setY(i, height(p.getX(i), p.getZ(i)));
    g.computeVertexNormals();
    const m = new THREE.MeshLambertMaterial({ color: '#ffffff' });
    m.onBeforeCompile = s => {
      Object.assign(s.uniforms, U.land);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWP = position;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP; uniform vec3 uLand, uLine;')
        .replace('#include <color_fragment>', `diffuseColor.rgb = uLand;
          { float e = fwidth( vWP.y ), on = smoothstep( .0004, .003, e ), far = 1. - smoothstep( 160., 620., vViewPosition.z );
            float a = vWP.y / 2.5, b = a / 5., ea = e / 2.5, eb = e / 12.5;
            float la = 1. - clamp( abs( fract( a - .5 ) - .5 ) / max( ea, 1e-5 ) - .1, 0., 1. ), lb = 1. - clamp( abs( fract( b - .5 ) - .5 ) / max( eb, 1e-5 ) - .55, 0., 1. );
            la *= 1. - smoothstep( .25, .6, ea ); lb *= 1. - smoothstep( .25, .6, eb );
            diffuseColor.rgb = mix( diffuseColor.rgb, uLine, on * max( la * .42 * far, lb * ( .3 + .5 * far ) ) ); }`);
    };
    const t = new THREE.Mesh(g, m); t.receiveShadow = true; root.add(t);
  }

  /* ---------- subestación ---------- */
  const PH = [-6, 0, 6];
  k.box(0, .3, 0, 62, .42, 42, C.concrete);
  const g0 = G + .1;
  const portal = (x, h = 13, half = 9.5) => {
    for (const s of [-1, 1]) { k.lattice(V(x, g0, s * half), [[0, .7], [3, .6], [6, .5], [9, .42], [h, .34]], .13, .07); k.box(x, g0, s * half, 2.2, .35, 2.2, C.slab); }
    for (const dy of [0, .9]) for (const dx of [-.4, .4]) k.bar(V(x + dx, g0 + h - dy, -half), V(x + dx, g0 + h - dy, half), .11);
    for (let i = 0; i < 12; i++) { const a = lerp(-half, half, i / 12), b = lerp(-half, half, (i + 1) / 12); for (const dx of [-.4, .4]) k.bar(V(x + dx, g0 + h - (i % 2 ? .9 : 0), a), V(x + dx, g0 + h - (i % 2 ? 0 : .9), b), .06); }
    return PH.map(z => { k.insulator(V(x + .3, g0 + h - .9, z), V(x + 1.7, g0 + h - 2.1, z), .2, 7); return V(x + 1.7, g0 + h - 2.1, z); });
  };
  const inP = portal(-24), out = portal(23);
  for (const z of PH) {                                            // barras sobre aisladores de pedestal
    k.cyl(V(-20, 6.4, z), V(19, 6.4, z), .13, C.shell);
    for (const x of [-18, -6, 6, 17]) { k.bar(V(x, g0, z), V(x, 3.9, z), .24); k.box(x, g0, z, .9, .25, .9, C.slab); k.insulator(V(x, 3.9, z), V(x, 6.3, z), .24, 8); }
    W.add(inP[PH.indexOf(z)], V(-20, 6.4, z), .5, .04, 10); W.add(V(19, 6.4, z), V(23.3, g0 + 11, z), .4, .04, 10);
    for (const dx of [-1.2, 1.2]) k.insulator(V(12 + dx * .3, 6.4, z), V(12 + dx, 8.9, z), .26, 8, C.orange);   // interruptores
    k.box(12, 6.1, z, .9, .6, .7, C.shell);
  }
  const transformer = (x, z, s = 1, ry = 0) => {
    const y = g0; k.box(x, y, z, 8.6 * s, .4, 6.4 * s, C.slab); k.box(x, y + .4, z, 5 * s, 3.7 * s, 3.2 * s, C.shell); k.box(x, y + .4 + 3.7 * s, z, 5.4 * s, .22, 3.6 * s, C.steel);
    for (const f of [-1, 1]) for (let i = 0; i < 9; i++) k.box(x + (i - 4) * .52 * s, y + .9, z + f * 2.25 * s, .14, 2.8 * s, 1.1 * s, C.steel);
    k.cyl(V(x - 2.6 * s, y + 5.6 * s, z + 1 * s), V(x + 1.6 * s, y + 5.6 * s, z + 1 * s), .62 * s, C.shell);
    for (const dx of [-1.8, .8]) k.bar(V(x + dx * s, y + 4 * s, z + 1 * s), V(x + dx * s, y + 5.2 * s, z + 1 * s), .16);
    k.box(x + 2.75 * s, y + 1.2, z, .5, 1.5, 1.1, C.navy);
    return [-1, 0, 1].map(i => { const a = V(x + i * 1.5 * s, y + 4 * s, z - .7 * s), b = V(x + i * 2.2 * s, y + 7 * s, z - 1.5 * s); k.insulator(a, b, .27 * s, 10); k.ball(b, .16 * s, C.steel); return b; });
  };
  for (const x of [-11, 3]) transformer(x, 13.5).forEach((b, i) => W.add(b, V(x + (i - 1) * 2.4, 6.5, PH[2 - i]), .7, .04, 14));
  k.box(-22, g0, -15, 9, 3.6, 5.4, C.shell); k.box(-22, g0 + 3.6, -15, 9.8, .35, 6.2, C.steel); k.box(-20, g0, -12.25, 1.2, 2.3, .1, C.navy);
  for (const dx of [-24.5, -22.6]) k.window(dx, g0 + 2.2, -12.27, 1.2, .8, 0, .1);
  const fence = (x0, x1, z0, z1, y, h = 2, st = 3) => {
    const seg = (a, b) => { const n = Math.max(1, Math.round(a.distanceTo(b) / st)); for (let i = 0; i <= n; i++) { const p = a.clone().lerp(b, i / n); k.bar(p, p.clone().setY(y + h), .06); } for (const q of [.15, h * .5, h]) k.bar(a.clone().setY(y + q), b.clone().setY(y + q), .035); };
    const a = V(x0, y, z0), b = V(x1, y, z0), c = V(x1, y, z1), d = V(x0, y, z1); seg(a, b); seg(b, c); seg(c, d); seg(d, a);
  };
  fence(-30.5, 30.5, -20.5, 20.5, g0); k.person(9, g0, 15, .5); k.person(10.2, g0, 14.2, -1);

  /* ---------- transmisión ---------- */
  const xs = [66, 123, 180, 237, 292], tips = xs.map((x, n) => {
    const z = [-3, -7, -5, -9, -4][n], y = height(x, z) - .2, o = V(x, y, z), f = .95 + (n % 2) * .06;
    k.lattice(o, [[0, 3.9], [7.5, 3], [13.5, 2.3], [18.5, 1.7], [22, 1.2], [24.5, 1.1], [27, 1], [29.5, .9], [32, .8], [36, .06]].map(([a, b]) => [a * f, b]), .2, .1);
    for (const a of [-3.9, 3.9]) for (const b of [-3.9, 3.9]) k.box(x + a, y - .5, z + b, 1.1, 1, 1.1, C.concrete);
    const p = [];
    [[22, 6.6], [27, 7.8], [32, 5.6]].forEach(([h, l]) => { h *= f; for (const s of [-1, 1]) {
      const tip = V(x, y + h, z + s * l), w = 1.05; for (const d of [-w, w]) { k.bar(V(x + d, y + h, z + s * w), tip, .12); k.bar(V(x + d * .9, y + h + 1.7, z + s * w), tip, .08); }
      for (const t of [.35, .68]) k.bar(V(x + w * (1 - t), y + h, z + s * lerp(w, l, t)), V(x - w * (1 - t), y + h, z + s * lerp(w, l, t)), .06);
      const e = tip.clone().setY(tip.y - 2.3); k.insulator(tip, e, .2, 9); p.push(e);
    } });
    p.push(V(x, y + 36 * f, z)); return p;
  });
  PH.forEach((z, i) => { for (const o of [0, 1]) W.add(V(24.7, g0 + 10.9, z), tips[0][[0, 2, 1][i] + (o ? [1, 3, 4][i] - [0, 2, 1][i] : 0)], 1.6, .045, 26); });
  W.add(V(23, g0 + 13, 0), tips[0][6], 1, .025, 20, 0);
  for (let i = 0; i < tips.length - 1; i++) for (let j = 0; j < 7; j++) W.add(tips[i][j], tips[i + 1][j], j === 6 ? 2 : 3.6, j === 6 ? .025 : .045, 30, j !== 6);

  /* ---------- de alta a media tensión, y postes de distribución ---------- */
  const P2 = portal(318, 11, 6.5).map((p, i) => { p.z = [-4, 0, 4][i]; return p; });
  k.box(328, .3, 8, 26, .42, 20, C.concrete); transformer(330, 12, .72).forEach((b, i) => W.add(b, P2[2 - i], .6, .035, 14));
  for (let i = 0; i < 6; i++) W.add(tips[4][i], P2[i % 3], 1.4, .04, 22); fence(314, 341, -2, 18, g0);
  const poles = []; for (let i = 0; i < 9; i++) poles.push(346 + i * 26);
  const pole = (x, z, can) => {
    k.cone(V(x, G - .3, z), V(x, 11.4, z), .24, C.concrete);
    for (const y of [10.6, 9.5]) { k.box(x + .22, y, z, .16, .2, 4.4, C.wood); for (const s of [-1, 1]) k.bar(V(x + .22, y, z + s * 1.3), V(x + .1, y - .9, z), .06); }
    const p = [-1.95, .55, 1.95].map(d => { k.insulator(V(x + .22, 10.8, z + d), V(x + .22, 11.3, z + d), .15, 3); return V(x + .22, 11.32, z + d); }); p.push(V(x + .1, 7.5, z));
    if (can) { k.cyl(V(x + .1, 7.6, z + .85), V(x + .1, 9, z + .85), .5, C.shell); k.cyl(V(x + .1, 9, z + .85), V(x + .1, 9.08, z + .85), .54, C.steel); for (const d of [-.2, .2]) k.insulator(V(x + d, 9.05, z + .85), V(x + d * 1.4, 9.5, z + .85), .1, 3); W.add(V(x + .28, 9.5, z + .85), V(x + .22, 10.85, z + 1.95), .15, .02, 6); }
    return p;
  };
  const tops = poles.map((x, i) => pole(x, -1, i % 2 === 1));
  for (let j = 0; j < 3; j++) W.add(P2[j], tops[0][j], .8, .03, 18);
  for (let i = 0; i < tops.length - 1; i++) for (let j = 0; j < 4; j++) W.add(tops[i][j], tops[i + 1][j], j === 3 ? .9 : .65, .028, 18);
  for (const y of [9.5, 10.2]) k.insulator(V(398.3, y, -3.4), V(398.3, y + .5, -3.4), .15, 3);
  // liniero en el segundo poste, y su cuadrilla abajo
  k.person(poles[1] + .52, 8.9, -1.5, .4, .8); k.bar(V(poles[1] + .7, G, 1.4), V(poles[1] + .25, 8.6, -.9), .07, C.yellow); k.bar(V(poles[1] + 1.15, G, 1.2), V(poles[1] + .7, 8.6, -1.1), .07, C.yellow);
  for (let i = 0; i < 20; i++) { const t = i / 20; k.bar(V(poles[1] + .7 - .45 * t, G + 8 * t, 1.4 - 2.3 * t), V(poles[1] + 1.15 - .45 * t, G + 8 * t, 1.2 - 2.3 * t), .05, C.yellow); }
  k.person(poles[1] + 2.3, G, 1.9, 2); k.person(poles[1] - 1.6, G, 2.5, .8);

  /* ---------- calle y pueblo ---------- */
  k.box(464, .42, 7.5, 296, .26, 6.4, C.road); for (let x = 320; x < 610; x += 7) k.box(x, .47, 7.5, 3, .23, .16, C.white);
  const house = (x, z, w, d, h, ry, kind) => {
    const wall = [C.white, C.shell, '#dfe7f5', '#e8edf8'][Math.floor(rnd() * 4)]; k.box(x, G - .2, z, w, h + .2, d, wall);
    if (kind) k.roof(x, G + h, z, w * 1.12, 1.6 + d * .1, d * 1.16, [C.steel, '#8fa3d3', '#a3b3dc'][Math.floor(rnd() * 3)]); else { k.box(x, G + h, z, w + .3, .35, d + .3, C.steel); k.cyl(V(x + w * .25, G + h, z - 1), V(x + w * .25, G + h + 1.5, z - 1), .7, C.navy); }
    const fl = Math.max(1, Math.floor(h / 3)), n = Math.max(2, Math.floor(w / 2.3));
    for (let f = 0; f < fl; f++) { for (let i = 0; i < n; i++) { if (!f && i === 1) { k.box(x - w / 2 + (i + .5) * w / n, G, z + d / 2 + .02, 1, 2.1, .1, C.navy); continue; } k.window(x - w / 2 + (i + .5) * w / n, G + 1.75 + f * 3, z + d / 2 + .06, 1.15, 1.2, 0, rnd()); }
      for (let i = 0; i < 2; i++) for (const s of [-1, 1]) k.window(x + s * (w / 2 + .06), G + 1.75 + f * 3, z - d / 4 + i * d / 2, 1.1, 1.2, s * Math.PI / 2, rnd()); }
  };
  for (let r = 0; r < 5; r++) for (let x = 404 + r * 3; x < 566; x += 13 + rnd() * 5) {
    if (r === 0 && x > 548) continue; const tall = r > 0 && rnd() > .72, w = tall ? 9 : 7 + rnd() * 3;
    house(x, -13 - r * 13 - rnd() * 2, w, 6.5 + rnd() * 1.5, tall ? 6 + Math.floor(rnd() * 3) * 3 : 3.2, 0, !tall);
  }
  for (let i = 2; i < 8; i++) { const a = tops[i][3]; W.add(a, V(a.x + 5 - i, 4, -10), .5, .02, 10); }
  for (const x of [366, 418, 470, 522, 574]) {                       // luminarias
    k.cyl(V(x, G, 12.3), V(x, 7.4, 12.3), .09, C.steel); k.bar(V(x, 7.3, 12.3), V(x, 7.6, 10.2), .09); k.box(x, 7.45, 10, .35, .14, .9, C.shell); U.lamps.push(V(x, 7.38, 10));
  }
  // carro y pick-up
  const car = (x, z, c, pick) => { k.box(x, .95, z, 4.3, .75, 1.8, c); k.box(x + (pick ? .5 : -.1), 1.65, z, pick ? 1.6 : 2.3, .7, 1.6, C.navy); for (const a of [-1.35, 1.35]) for (const b of [-.8, .8]) k.cyl(V(x + a, 1, z + b - .12), V(x + a, 1, z + b + .12), .36, C.deep); };
  car(448, 6, C.white, 1); car(505, 9.1, '#8fa3d3', 0); car(388, 9.1, C.white, 1);

  /* ---------- murete de medición ---------- */
  const mx = 484, mz = 13.6, meter = new THREE.Group();
  k.box(mx, G - .1, mz, 2.5, 2.35, .42, C.shell); k.box(mx, G + 2.25, mz, 2.75, .14, .66, C.steel); k.box(mx, G - .1, mz, 3.1, .22, 1, C.slab);
  k.cyl(V(mx - .95, G + 1.2, mz + .3), V(mx - .95, 5.6, mz + .3), .055, C.steel); k.ball(V(mx - .95, 5.65, mz + .3), .1, C.steel);
  k.box(mx - .05, G + .98, mz + .29, .74, 1.02, .2, C.steel); k.box(mx + .82, G + 1.05, mz + .27, .5, .74, .16, C.steel); k.box(mx + .82, G + 1.33, mz + .355, .16, .2, .02, C.navy);
  k.cyl(V(mx - .95, G + 1.35, mz + .3), V(mx - .4, G + 1.35, mz + .3), .045, C.steel); k.cyl(V(mx + .3, G + 1.35, mz + .3), V(mx + .6, G + 1.35, mz + .3), .045, C.steel);
  W.add(tops[5][3], V(mx - .95, 5.65, mz + .3), .7, .02, 16);
  k.person(mx + 1.75, G, mz + .75, -.6);
  const face = document.createElement('canvas'); face.width = face.height = 512; const tex = new THREE.CanvasTexture(face); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  meter.position.set(mx - .05, G + 1.56, mz + .39);
  const rim = new THREE.Mesh(new THREE.CylinderGeometry(.31, .33, .13, 48), new THREE.MeshLambertMaterial({ color: '#8c9cc4' })); rim.rotation.x = Math.PI / 2; rim.position.z = .06; rim.castShadow = true;
  const dial = new THREE.Mesh(new THREE.CircleGeometry(.285, 48), new THREE.MeshBasicMaterial({ map: tex })); dial.position.z = .128;
  meter.add(rim, dial); root.add(meter);
  const x = face.getContext('2d'); let kwh = 48213.4;
  const read = () => {
    kwh += .1; x.fillStyle = '#f3f6fc'; x.fillRect(0, 0, 512, 512); x.fillStyle = '#0b1e66'; x.textAlign = 'center'; x.font = '600 34px Saira, sans-serif'; x.fillText('ENERGY', 256, 92);
    x.fillStyle = '#cfe0b8'; x.fillRect(76, 136, 360, 156); x.strokeStyle = '#0b1e66'; x.lineWidth = 7; x.strokeRect(76, 136, 360, 156);
    x.fillStyle = '#16245c'; x.font = '600 92px Saira, sans-serif'; x.fillText(kwh.toFixed(1), 256, 236); x.font = '500 30px Saira, sans-serif'; x.fillText('kWh', 256, 276);
    x.fillStyle = '#0b1e66'; x.font = '500 34px Saira, sans-serif'; x.fillText('240 V  60 Hz', 256, 352);
    for (let i = 0; i < 26; i++) x.fillRect(150 + i * 8.200, 384, (i * 7) % 5 + 1.5, 44); tex.needsUpdate = true;
  };
  read(); document.fonts?.load('600 40px Saira').then(read).catch(() => {});

  /* ---------- obra civil: cimiento, varilla, grúa y tramo de torre ---------- */
  const cx = 586, cz = -20;
  k.box(cx, G - .25, cz, 15, .3, 15, '#a9b6d3'); k.box(cx, G + .02, cz, 11.5, .35, 11.5, C.concrete);
  for (const a of [-3, 3]) for (const b of [-3, 3]) {
    k.box(cx + a, G + .3, cz + b, 1.5, 1.1, 1.5, C.concrete); for (const c of [-.35, .35]) for (const d of [-.35, .35]) k.cyl(V(cx + a + c, G + 1.4, cz + b + d), V(cx + a + c, G + 1.75, cz + b + d), .05, C.navy);
  }
  const band = (h, n = 6) => y => Math.floor(y / h * n) % 2 ? C.white : C.orange;
  k.lattice(V(cx, G + 1.45, cz), [[0, 3], [3.2, 2.75], [6.4, 2.5]], .24, .12, y => y < 3.2 ? C.orange : C.white);
  k.lattice(V(cx, 13.4, cz), [[0, 2.45], [3, 2.25], [6, 2.05]], .22, .11, y => y < 3 ? C.orange : C.white);        // tramo izado
  // varilla de la losa siguiente
  for (let i = 0; i <= 10; i++) { k.bar(V(568 + i * .8, G + .35, -31), V(568 + i * .8, G + .35, -23), .05, C.navy); k.bar(V(568, G + .4, -31 + i * .8), V(576, G + .4, -31 + i * .8), .05, C.navy); if (i % 2 === 0) for (const z of [-31, -23]) k.bar(V(568 + i * .8, G + .3, z), V(568 + i * .8, G + 1.7, z), .05, C.navy); }
  k.box(572, G, -22.6, 8.8, .6, .12, C.wood); k.box(572, G, -31.4, 8.8, .6, .12, C.wood); k.box(567.6, G, -27, .12, .6, 8.8, C.wood); k.box(576.4, G, -27, .12, .6, 8.8, C.wood);
  // camión grúa
  { const tx = 599, tz = -8, a = V(tx - 2.2, 3.7, tz), top = V(cx + .2, 24.5, cz);
    k.box(tx, 1.2, tz, 10, .5, 2.4, C.navy); k.box(tx + 4, 1.7, tz, 2.1, 2, 2.4, C.yellow); k.box(tx + 4.7, 2.6, tz, .8, .9, 2.2, C.deep); k.box(tx - 1.6, 1.7, tz, 4, .5, 2.3, C.yellow); k.box(tx - 2.2, 2.2, tz, 1.7, 1.3, 1.7, C.yellow);
    for (const p of [-3.6, -2.4, 3.4]) for (const s of [-1, 1]) k.cyl(V(tx + p, 1.1, tz + s * 1.2 - .2), V(tx + p, 1.1, tz + s * 1.2 + .2), .55, C.deep);
    const mid = a.clone().lerp(top, .52); k.bar(a, mid, .62, C.yellow); k.bar(a.clone().lerp(top, .4), top, .4, C.yellow); k.bar(V(tx - .6, 2.6, tz - .4), a.clone().lerp(top, .22), .22, C.steel);
    for (const s of [-1, 1]) for (const p of [-4.6, 1.4]) { k.bar(V(tx + p, 1.4, tz), V(tx + p, 1.4, tz + s * 2.6), .2, C.yellow); k.bar(V(tx + p, 1.4, tz + s * 2.6), V(tx + p, G, tz + s * 2.6), .16, C.steel); }
    const hook = V(cx, 21.6, cz); W.add(top, hook, 0, .04, 2, 0); for (const p of [-2, 2]) for (const q of [-2, 2]) W.add(hook, V(cx + p, 19.4, cz + q), 0, .03, 2, 0);
  }
  k.person(cx + 5.2, G + .37, cz + 5.4, .4); k.person(cx - 4.8, G + .37, cz + 5, 1.2); k.person(cx + 2.4, G + 7.7, cz + 2.4, .3, .8); k.person(578.4, G, -23, 2);
  k.box(562, G, -14, 5.4, 2.5, 2.4, '#8fa3d3'); k.window(561, G + 1.5, -12.78, 1, .8, 0, .05);

  /* ---------- sitio de telecomunicaciones ---------- */
  const T = TOWER, ty = T.y + .1, Ht = 46;
  k.box(T.x, T.y - .8, T.z, 19, 1, 17, C.concrete); fence(T.x - 9, T.x + 9, T.z - 8, T.z + 8, T.y + .2, 2.2, 2.5);
  const lv = []; for (let i = 0; i <= 14; i++) { const t = i / 14; lv.push([Ht * (1 - Math.pow(1 - t, 1.12)), lerp(3, .72, Math.pow(t, .8))]); }
  k.lattice(V(T.x, ty, T.z), lv, .2, .1, band(Ht, 7));
  for (const s of [-.2, .2]) k.bar(V(T.x + s, ty, T.z + 1.6), V(T.x + s, ty + Ht, T.z + .5), .05, C.navy); for (let i = 0; i < 60; i++) k.bar(V(T.x - .2, ty + i * .76, T.z + 1.6 - 1.1 * i / 60), V(T.x + .2, ty + i * .76, T.z + 1.6 - 1.1 * i / 60), .035, C.navy);
  for (const s of [-.45, -.6, -.75]) k.cyl(V(T.x + s, ty + 1.5, T.z + 1.65), V(T.x + s, ty + Ht - 3, T.z + .5), .05, C.deep);   // feeders
  for (const h of [Ht - 1.6, Ht - 7.5]) for (let i = 0; i < 3; i++) {
    const a = i * Math.PI * 2 / 3 + .5, dx = Math.sin(a), dz = Math.cos(a), r = 2.3;
    k.bar(V(T.x, ty + h - .8, T.z), V(T.x + dx * r, ty + h - .8, T.z + dz * r), .1); k.bar(V(T.x, ty + h + .8, T.z), V(T.x + dx * r, ty + h + .8, T.z + dz * r), .1);
    for (const q of [-1, 0, 1]) { const px = T.x + dx * r + dz * q * .95, pz = T.z + dz * r - dx * q * .95; k.box(px + dx * .22, ty + h - 1.25, pz + dz * .22, .42, 2.5, .24, C.white, a); k.cyl(V(px, ty + h - 1.5, pz), V(px, ty + h + 1.5, pz), .06, C.steel); }
    k.bar(V(T.x + dx * r + dz * 1.2, ty + h, T.z + dz * r - dx * 1.2), V(T.x + dx * r - dz * 1.2, ty + h, T.z + dz * r + dx * 1.2), .09);
  }
  const farTop = V(FAR.x, height(FAR.x, FAR.z) + 26, FAR.z), dish = (o, dir, r) => { const a = o.clone().addScaledVector(dir, .9); k.bar(o, a, .14); k.cyl(a, a.clone().addScaledVector(dir, r * .62), r, C.white); k.cyl(a.clone().addScaledVector(dir, r * .62), a.clone().addScaledVector(dir, r * .66), r * .98, '#dfe7f5'); return a.addScaledVector(dir, r * .7); };
  const src = V(T.x, ty + 33, T.z), dir = farTop.clone().sub(src).normalize(), from = dish(src.clone().addScaledVector(V(dir.x, 0, dir.z), .9), dir, 1.25);
  dish(V(T.x - .9, ty + 29, T.z), V(-1, 0, .15).normalize(), .8); dish(V(T.x + .9, ty + 35.5, T.z + .2), V(.86, 0, .5).normalize(), .95); dish(V(T.x - .3, ty + 26, T.z + 1.3), V(-.45, 0, .89).normalize(), .95);
  k.lattice(V(FAR.x, height(FAR.x, FAR.z) - .5, FAR.z), [[0, 2], [7, 1.6], [14, 1.2], [21, .9], [28, .6]], .24, .12, band(28, 4)); const to = dish(farTop, dir.clone().negate(), 1.6);
  for (let i = 0; i < 3; i++) { const px = T.x - 5.2 + i * 2.3; k.box(px, T.y + .2, T.z + 5.4, 1.9, .3, 1.7, C.navy); k.box(px, T.y + .5, T.z + 5.4, 1.8, 2.3, 1.6, C.white); for (let j = 0; j < 5; j++) k.box(px - .35, T.y + 1.9 + j * .14, T.z + 6.22, .8, .05, .04, C.steel); k.box(px + .65, T.y + 1.5, T.z + 6.22, .08, .3, .06, C.navy); }
  k.person(T.x + 2.4, T.y + .2, T.z + 5.8, .6); k.person(T.x + .35, ty + 22.4, T.z + 1.75, .2, .85);
  U.beacons.push(V(T.x, ty + Ht + .5, T.z), V(farTop.x, farTop.y + 3, farTop.z)); k.cyl(V(T.x, ty + Ht, T.z), V(T.x, ty + Ht + 3, T.z), .05);
  { const pts = []; for (let i = 0; i <= 24; i++) { const t = i / 24, px = lerp(604, T.x + 2, t), pz = lerp(6, T.z + 11, Math.pow(t, 1.4)) + Math.sin(t * 6.3) * 6; pts.push(V(px, height(px, pz) + .1, pz)); }     // camino de acceso
    for (let i = 0; i < 24; i++) { const a = pts[i], b = pts[i + 1], l = a.distanceTo(b); const m = new THREE.Matrix4().lookAt(a, b, V(0, 1, 0)); m.scale(V(4.4, .5, l * 1.15)); m.setPosition(a.clone().lerp(b, .5)); k.B.box.add(m, C.road); } }

  /* ---------- árboles de maqueta ---------- */
  for (let i = 0; i < 1500; i++) {
    const px = -200 + rnd() * 1000, pz = -230 + rnd() * 310, h = height(px, pz);
    if ((Math.abs(px) < 42 && Math.abs(pz) < 34) || (px > 305 && px < 618 && pz > -80 && pz < 22) || (Math.abs(pz + 5) < 17 && px < 612) || Math.hypot(px - T.x, pz - T.z) < 24 || pz > 14 || (px > 600 && px < 675 && pz > -26)) continue;
    if (Math.sin(px / 31) + Math.cos(pz / 23) < rnd() * 1.6 - .9) continue;
    const s = 1.5 + rnd() * 1.9; k.cyl(V(px, h - .3, pz), V(px, h + s, pz), .16, C.steel); k.ball(V(px, h + s * 1.5, pz), s, [C.tree, '#b7caea', '#9ab2da'][i % 3]);
  }

  k.finish(root); W.build(root);

  /* ---------- ventanas ---------- */
  { const g = new THREE.PlaneGeometry(1, 1), m = new THREE.ShaderMaterial({ uniforms: U.glass,
      vertexShader: 'attribute float aT; varying float vT, vD; void main(){ vT = aT; vec4 p = modelViewMatrix * instanceMatrix * vec4( position, 1. ); vD = -p.z; gl_Position = projectionMatrix * p; }',
      fragmentShader: `uniform float uLit; uniform vec3 uOff, uOn, uFog; uniform vec2 uFogR; varying float vT, vD;
        void main(){ float l = smoothstep( vT * .9, vT * .9 + .08, uLit ) * step( vT, .82 ); vec3 c = mix( uOff, uOn * ( .82 + .3 * fract( vT * 37. ) ), l ); gl_FragColor = vec4( mix( c, uFog, smoothstep( uFogR.x, uFogR.y, vD ) * ( 1. - l * .8 ) ), 1. );
          #include <colorspace_fragment>
        }` });
    const mesh = new THREE.InstancedMesh(g, m, k.windows.length), th = new Float32Array(k.windows.length); k.windows.forEach(([mx4, t], i) => { mesh.setMatrixAt(i, mx4); th[i] = t; });
    g.setAttribute('aT', new THREE.InstancedBufferAttribute(th, 1)); mesh.frustumCulled = false; root.add(mesh); }

  return { root, read, link: { from, to }, meter };
}
