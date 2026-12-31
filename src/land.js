/* Paisaje: relieve con mezcla de zacate, tierra y grava; río, árboles, zacate y maleza instanciados. */
import * as THREE from 'three';
import { V, G, clamp, lerp, smooth, height, padDist, river, fbm, random, TOWER, FAR, WATER } from './kit.js';

const NOISE = 'uniform sampler2D tN;';
export function dirtAt(x, z) {                                           // dónde se ve tierra: obra, orillas, bases de torre, camino
  const box = (a, b, c, d, m) => 1 - smooth(0, m, Math.max(a - x, x - b, c - z, z - d, 0)); let v = box(562, 608, -36, -2, 12);
  for (const tx of [66, 123, 180, 237, 292]) v = Math.max(v, .85 * (1 - smooth(5, 15, Math.hypot(x - tx, z + 5)))); v = Math.max(v, .9 * (1 - smooth(9, 17, Math.abs(x - river(z)))) * (1 - smooth(-100, -190, z)));
  for (let i = 0; i <= 20; i++) { const t = i / 20, q = path(t); v = Math.max(v, .95 * (1 - smooth(2.2, 5.5, Math.hypot(x - q.x, z - q.z)))); }
  return Math.max(v, .9 * (1 - smooth(11, 19, Math.hypot(x - TOWER.x, z - TOWER.z))), .5 * (1 - smooth(0, 14, Math.abs(z - 7.5) - 3)) * smooth(300, 330, x) * (1 - smooth(606, 625, x)));
}
export const path = t => { const x = lerp(604, TOWER.x + 1, t), z = lerp(6, TOWER.z + 10, Math.pow(t, 1.4)) + Math.sin(t * 6.3) * 6; return V(x, 0, z); };

export function makeLand(T, U, tier) {
  const root = new THREE.Group();
  /* ---------- relieve ---------- */
  { const x0 = -360, x1 = 1040, z0 = -600, z1 = 180, st = tier.low ? 7.5 : tier.lite ? 6 : 4, nx = Math.round((x1 - x0) / st), nz = Math.round((z1 - z0) / st), g = new THREE.PlaneGeometry(x1 - x0, z1 - z0, nx, nz).rotateX(-Math.PI / 2).translate((x0 + x1) / 2, 0, (z0 + z1) / 2), p = g.attributes.position, s = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); p.setY(i, height(x, z)); s[i * 3] = dirtAt(x, z); s[i * 3 + 1] = Math.max(1 - smooth(-1, 3, Math.max(Math.abs(x + 1) - 34, Math.abs(z + 1.5) - 23.5)), 1 - smooth(-1, 3, Math.max(Math.abs(x - 327) - 15.5, Math.abs(z - 4) - 15.5)), 1 - smooth(9, 12, Math.max(Math.abs(x - TOWER.x), Math.abs(z - TOWER.z)))); s[i * 3 + 2] = smooth(70, 190, -z) ; }
    g.setAttribute('aS', new THREE.BufferAttribute(s, 3)); g.computeVertexNormals();
    const m = new THREE.MeshStandardMaterial({ roughness: 1, metalness: 0 });
    m.onBeforeCompile = q => {
      Object.assign(q.uniforms, { gD: { value: T.zacate_d }, gN: { value: T.zacate_n }, mD: { value: T.monte_d }, tD: { value: T.tierra_d }, tNn: { value: T.tierra_n }, rD: { value: T.grava_d }, rN: { value: T.grava_n }, tN: { value: T.ruido } });
      q.vertexShader = q.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aS; varying vec3 vS, vW, vNW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvS = aS; vW = position; vNW = normal;');
      q.fragmentShader = q.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vS, vW, vNW; uniform sampler2D gD, gN, mD, tD, tNn, rD, rN; ${NOISE} vec3 gBump; float gRough;`)
        .replace('#include <map_fragment>', `{ vec2 p = vW.xz; float far = smoothstep( 30., 190., vViewPosition.z ); vec3 n1 = texture2D( tN, p * .0041 ).rgb, n2 = texture2D( tN, p * .031 ).rgb, n3 = texture2D( tN, p * .19 ).rgb; float br = n2.r * .6 + n3.g * .4 - .5;
          vec3 g = ${tier.lite ? 'texture2D( gD, p * .21 ).rgb' : 'mix( texture2D( gD, p * .34 ).rgb, texture2D( gD, p * .071 + .3 ).rgb, .35 + .4 * far )'}; float lum = dot( g, vec3( .33 ) ); g = mix( vec3( lum ), g, .55 ) * mix( vec3( .60, .98, .28 ), vec3( 1.02, 1.12, .42 ), smoothstep( .38, .68, n1.g * .6 + n2.b * .4 ) ) * ( .78 + .5 * n2.g );
          vec3 mo = texture2D( mD, p * .021 ).rgb * vec3( .27, .50, .19 ) * ( .55 + .8 * n1.b ); g = mix( g, mo, clamp( vS.z * 1.1 + smoothstep( .72, .5, vNW.y ), 0., 1. ) * .85 );
          float d = smoothstep( .36, .62, vS.x + br * .75 ), r = smoothstep( .42, .56, vS.y + br * .35 ), rock = smoothstep( .70, .56, vNW.y + br * .25 );
          vec3 so = ${tier.lite ? 'texture2D( tD, p * .2 ).rgb' : 'mix( texture2D( tD, p * .29 ).rgb, texture2D( tD, p * .063 ).rgb, .4 )'} * vec3( 1.12, 1.22, 1.05 ); so = mix( so, so * vec3( .52, .47, .44 ), smoothstep( .7, -.4, vW.y ) ); vec3 gr = ${tier.lite ? 'texture2D( rD, p * .36 ).rgb' : 'mix( texture2D( rD, p * .42 ).rgb, texture2D( rD, p * .09 ).rgb, .3 )'} * vec3( .86, .87, .88 );
          vec3 c = mix( g, so, max( d, rock * .8 * ( 1. - vS.z ) ) ); c = mix( c, gr, r ); diffuseColor.rgb = c;
          vec3 a = ${tier.lite ? 'vec3( 0., 0., 1. )' : 'texture2D( gN, p * .34 ).rgb * 2. - 1.'}, b = texture2D( tNn, p * .29 ).rgb * 2. - 1., e = texture2D( rN, p * .42 ).rgb * 2. - 1.; gBump = mix( mix( a, b, d ), e, r ) * ( 1. - far * .7 ); gRough = mix( .95, .86, r ); }`)
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = gRough;').replace('#include <normal_fragment_maps>', 'normal = normalize( normal + ( viewMatrix * vec4( gBump.x, 0., -gBump.y, 0. ) ).xyz * .95 );');
    };
    const t = new THREE.Mesh(g, m); t.receiveShadow = true; t.castShadow = !tier.lite; t.userData.noMirror = true; root.add(t); }
  /* ---------- río con reflejo plano ---------- */
  { const g = new THREE.PlaneGeometry(130, 380, 1, 1).rotateX(-Math.PI / 2).translate(150, WATER, -10), m = new THREE.MeshStandardMaterial({ color: '#0d1c18', roughness: .06, metalness: 0 });
    m.onBeforeCompile = q => { Object.assign(q.uniforms, U.mirror, { tN: { value: T.ruido }, uT: U.t }); q.vertexShader = q.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW = position;');
      q.fragmentShader = q.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vW; uniform float uT, uMirror; uniform sampler2D tMirror; uniform mat4 uMM; ${NOISE} vec2 rip( vec2 p ){ vec2 e = vec2( .35, 0. ); float a = 0.; vec2 g = vec2( 0. ); for( int i = 0; i < 2; i ++ ){ float f = i == 0 ? .034 : .11, s = i == 0 ? .9 : .5; vec2 o = vec2( uT * .012, uT * .02 ) * ( i == 0 ? 1. : -1.3 ); float c = texture2D( tN, p * f + o ).g; g += vec2( texture2D( tN, ( p + e.xy ) * f + o ).g - c, texture2D( tN, ( p + e.yx ) * f + o ).g - c ) * s; } return g; }`)
        .replace('#include <normal_fragment_maps>', 'vec2 rp = rip( vW.xz ); normal = normalize( ( viewMatrix * vec4( -rp.x * .5, 1., -rp.y * .5, 0. ) ).xyz );')
        .replace('#include <opaque_fragment>', `{ vec4 k = uMM * vec4( vW, 1. ); vec3 R = texture2D( tMirror, clamp( k.xy / k.w + rp * .07, .002, .998 ) ).rgb; float F = .05 + .95 * pow( 1. - clamp( dot( normal, normalize( vViewPosition ) ), 0., 1. ), 4. ); outgoingLight = mix( outgoingLight, R, F * uMirror ); }\n#include <opaque_fragment>`); };
    const w = new THREE.Mesh(g, m); w.receiveShadow = true; w.name = 'agua'; U.reflective.push(w); root.add(w); }

  /* ---------- plantas como láminas iluminadas: cuatro vistas, relieve y sombra propia ---------- */
  const plant = (key, size, views, items, { shadow = true, cheap = false, sway = .02, tint = '#ffffff', layer = 0, cut = .5, up = .45 } = {}) => {
    const n = items.length; if (!n) return; const g = new THREE.InstancedBufferGeometry(), q = new THREE.PlaneGeometry(1, 1).translate(0, .5, 0); g.index = q.index; g.setAttribute('position', q.attributes.position); g.setAttribute('uv', q.attributes.uv); g.setAttribute('normal', q.attributes.normal);
    const P = new Float32Array(n * 4), R = new Float32Array(n * 3); items.forEach(([x, y, z, s, r, a, b], i) => { P.set([x, y, z, size * s], i * 4); R.set([r, a ?? 1, b ?? 0], i * 3); }); g.setAttribute('aP', new THREE.InstancedBufferAttribute(P, 4)); g.setAttribute('aR', new THREE.InstancedBufferAttribute(R, 3)); g.instanceCount = n;
    const uni = { uT: U.t, uSunW: U.sunDir, uSunC: U.sunCol, tNor: { value: T[`p_${key}_n`] } };
    const vert = (s, depth) => s.replace('#include <common>', '#include <common>\nattribute vec4 aP; attribute vec3 aR; uniform float uT; uniform vec3 uSunW; varying vec2 vA, vB; varying float vMix, vTone, vHue; varying vec3 vRi, vFw;')
      .replace('#include <begin_vertex>', `vec3 F = ${depth ? 'vec3( viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2] )' : 'cameraPosition - aP.xyz'}; F.y = 0.; F = normalize( F + vec3( 1e-5, 0., 0. ) ); vec3 Ri = normalize( cross( vec3( 0., 1., 0. ), F ) ); vRi = Ri; vFw = F; vTone = aR.y; vHue = aR.z;
        float w = sin( uT * 1.3 + aP.x * .7 + aP.z * .5 ) * .6 + sin( uT * 2.9 + aP.x * 1.9 ) * .4; vec3 transformed = aP.xyz + Ri * ( position.x + w * ${sway.toFixed(3)} * position.y * position.y ) * aP.w + vec3( 0., position.y * aP.w, 0. );
        ${views > 1 ? 'float az = mod( ( atan( -F.z, F.x ) - aR.x ) / 1.5707963 + 8., 4. ), k0 = floor( az ), k1 = mod( k0 + 1., 4. ); vMix = smoothstep( .36, .64, az - k0 ); vA = vec2( ( mod( k0, 2. ) + uv.x ) * .5, 1. - ( floor( k0 / 2. ) + 1. - uv.y ) * .5 ); vB = vec2( ( mod( k1, 2. ) + uv.x ) * .5, 1. - ( floor( k1 / 2. ) + 1. - uv.y ) * .5 );' : 'vMix = 0.; vA = vB = vec2( aR.x > 3.14 ? uv.x : 1. - uv.x, uv.y );'}`);
    const pick = 'vec4 pc = mix( texture2D( map, vA ), texture2D( map, vB ), vMix );';
    const cast = mesh => { mesh.castShadow = true; const d = new THREE.MeshDepthMaterial({ map: T['p_' + key], alphaTest: .5, side: THREE.DoubleSide }); d.onBeforeCompile = s => { Object.assign(s.uniforms, uni); s.vertexShader = vert(s.vertexShader, true); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vA, vB; varying float vMix;').replace('#include <map_fragment>', `${pick} diffuseColor *= pc;`); }; mesh.customDepthMaterial = d; };
    if (cheap) {
      const m = new THREE.ShaderMaterial({ uniforms: { ...uni, map: { value: T['p_' + key] }, uAmb: U.amb, uTint: { value: new THREE.Color(...tint) } }, alphaToCoverage: tier.msaa > 0,
        vertexShader: vert('#include <common>\nvoid main(){\n#include <begin_vertex>\ngl_Position = projectionMatrix * viewMatrix * vec4( transformed, 1. ); }', false),
        fragmentShader: `varying vec2 vA, vB; varying float vMix, vTone, vHue; varying vec3 vRi, vFw; uniform sampler2D map, tNor; uniform vec3 uSunW, uSunC, uAmb, uTint;
          void main(){ vec4 c = mix( texture2D( map, vA ), texture2D( map, vB ), vMix ); float a = smoothstep( .4, .4 + max( fwidth( c.a ), .05 ), c.a ); if( a < .1 ) discard; vec3 tn = texture2D( tNor, vMix < .5 ? vA : vB ).xyz * 2. - 1., n = normalize( vRi * tn.x + vec3( 0., tn.y + .45, 0. ) + vFw * ( tn.z * .8 + .1 ) );
            vec3 al = c.rgb * uTint * vTone * mix( vec3( .9, 1.03, .92 ), vec3( 1.14, 1.02, .66 ), vHue ); float d = max( dot( n, uSunW ), 0. ); gl_FragColor = vec4( al * ( uSunC * ( d * .27 + .05 ) + uAmb * ( .55 + .45 * n.y ) ), a ); }` });
      m.map = T['p_' + key]; m.alphaTest = .5;              // el pase de sombras los toma del material visible
      const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; mesh.userData.noMirror = true; if (shadow) cast(mesh); root.add(mesh); return mesh;
    }
    const m = new THREE.MeshStandardMaterial({ map: T['p_' + key], roughness: .82, metalness: 0, alphaTest: cut, alphaToCoverage: tier.msaa > 0, color: new THREE.Color(...(Array.isArray(tint) ? tint : [1, 1, 1])), envMapIntensity: .75 });
    m.onBeforeCompile = s => { Object.assign(s.uniforms, uni); s.vertexShader = vert(s.vertexShader, false).replace('#include <worldpos_vertex>', `#include <worldpos_vertex>\nworldPosition.xyz += uSunW * aP.w * .22;`);
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vA, vB; varying float vMix, vTone, vHue; varying vec3 vRi, vFw; uniform sampler2D tNor; uniform vec3 uSunW, uSunC;')
        .replace('#include <map_fragment>', `${pick} diffuseColor *= pc; diffuseColor.rgb *= vTone * mix( vec3( .9, 1.03, .92 ), vec3( 1.14, 1.02, .66 ), vHue );`)
        .replace('#include <normal_fragment_maps>', `vec3 tn = mix( texture2D( tNor, vA ).xyz, texture2D( tNor, vB ).xyz, vMix ) * 2. - 1.; vec3 nW = normalize( vRi * tn.x + vec3( 0., tn.y + ${up.toFixed(2)}, 0. ) + vFw * ( tn.z * .8 + .1 ) ); normal = normalize( ( viewMatrix * vec4( nW, 0. ) ).xyz );`)
        .replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\nreflectedLight.directDiffuse += diffuseColor.rgb * uSunC * ( .10 + .30 * pow( max( dot( -vFw, uSunW ), 0. ), 2. ) );'); };
    const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; mesh.receiveShadow = true; mesh.layers.set(layer);
    if (shadow) cast(mesh);
    root.add(mesh); return mesh;
  };
  /* zacate: matas de hojas curvas de verdad, sin láminas */
  const blades = items => {
    const pos = [], hgt = [], idx = [], r = random(3), n = items.length; for (let b = 0; b < 9; b++) { const a = r() * 6.28, d = r() * .16, x = Math.cos(a) * d, z = Math.sin(a) * d, l = .55 + r() * .45, bend = .1 + r() * .34, w = .010 + r() * .007, ca = Math.cos(a + r()), sa = Math.sin(a + r()), k = pos.length / 3; [[0, 1], [.5, .8], [1, 0]].forEach(([t, q]) => { const y = l * t * (1 - .18 * t), o = bend * t * t; for (const s of q ? [-1, 1] : [0]) { pos.push(x + ca * o - sa * w * s * q, y, z + sa * o + ca * w * s * q); hgt.push(t); } }); idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2, k + 2, k + 3, k + 4); }
    const g = new THREE.InstancedBufferGeometry(); g.setIndex(idx); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('aH', new THREE.Float32BufferAttribute(hgt, 1)); g.setAttribute('normal', new THREE.Float32BufferAttribute(pos.map((_, i) => i % 3 === 1 ? 1 : 0), 3)); const P = new Float32Array(n * 4), Q = new Float32Array(n * 3); items.forEach(([x, y, z, s, a, t, h], i) => { P.set([x, y, z, s * .36], i * 4); Q.set([a, t, h], i * 3); }); g.setAttribute('aP', new THREE.InstancedBufferAttribute(P, 4)); g.setAttribute('aR', new THREE.InstancedBufferAttribute(Q, 3)); g.instanceCount = n;
    const m = new THREE.MeshStandardMaterial({ roughness: .75, side: THREE.DoubleSide, envMapIntensity: .8 }); m.onBeforeCompile = s => { Object.assign(s.uniforms, { uT: U.t, uSunW: U.sunDir, uSunC: U.sunCol });
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aP; attribute vec3 aR; attribute float aH; uniform float uT; varying vec3 vC; varying float vH;').replace('#include <begin_vertex>', `float c = cos( aR.x ), sn = sin( aR.x ); vec3 q = position; q.xz = mat2( c, sn, -sn, c ) * q.xz; float w = sin( uT * 1.7 + aP.x * .45 + aP.z * .6 ) * .6 + sin( uT * 3.3 + aP.x * 1.7 ) * .3; q.x += w * .10 * aH * aH; vec3 transformed = aP.xyz + q * aP.w * vec3( 1.15, 1., 1.15 ); vH = aH; vC = mix( vec3( .055, .105, .018 ), vec3( .16, .23, .045 ), aH ) * aR.y; vC = mix( vC, vC * vec3( 1.7, 1.2, .8 ), aR.z * .7 );`);
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vC; varying float vH; uniform vec3 uSunW, uSunC;').replace('#include <map_fragment>', 'diffuseColor.rgb = vC;').replace('#include <normal_fragment_begin>', 'vec3 normal = normalize( ( viewMatrix * vec4( .0, 1., .0, 0. ) ).xyz ); vec3 nonPerturbedNormal = normal;').replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\nreflectedLight.directDiffuse += diffuseColor.rgb * uSunC * .10 * vH; reflectedLight.indirectDiffuse *= .45 + .55 * vH;'); };
    const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; mesh.receiveShadow = true; mesh.layers.set(1); root.add(mesh);
  };
  const R = random(9), jac = [], arb = [], bush = [], tuft = [], palm = [], K = tier.plants;
  const busy = (x, z) => (padDist(x, z, 0) < 5) || (x > 306 && x < 618 && z > -92 && z < 44) || (Math.abs(z + 5) < 21 && x > 20 && x < 330) || Math.hypot(x - TOWER.x, z - TOWER.z) < 22 || Math.hypot(x - FAR.x, z - FAR.z) < 14 || Math.abs(x - river(z)) < 13 || (x > 600 && x < 680 && z > -26 && z < 20) || (z > 17 && x > -80 && x < 330);
  for (let i = 0; i < 15000 * K; i++) {                                   // bosque del cerro: más denso hacia arriba
    const x = lerp(-340, 1020, R()), z = lerp(-560, -34, Math.pow(R(), .72)), dens = fbm(x / 52, z / 52), far = smooth(-60, -180, z); if (busy(x, z) || dens < lerp(.55, .24, far)) continue;
    const h = height(x, z), s = lerp(.34, .62, R()) * (1 + .15 * far); (R() > .34 ? jac : arb).push([x, h - .3, z, s, R() * 6.28, .75 + R() * .55, R() * .5 * (1 - far * .4)]);
  }
  arb.forEach(t => t[3] *= 3.1);
  for (let i = 0; i < 260 * K; i++) { const x = lerp(-200, 900, R()), z = lerp(20, 150, R()); if (busy(x, z) || (z < 60 && R() > .3)) continue; jac.push([x, height(x, z) - .3, z, lerp(.36, .6, R()), R() * 6.28, .8 + R() * .5, R() * .5]); }
  for (let x = 352; x < 606; x += 21) if (x < 440 || x > 512) palm.push([x + R() * 3, G - .1, 13.4 + R() * 1.2, lerp(.72, .98, R()), R() * 6.28, .9 + R() * .3, R() * .3]);           // calle
  [[-48, -20], [-52, 8], [-43, -34], [44, -36], [48, 27], [378, -20], [391, -34], [334, -28], [318, -44], [352, -52], [606, -44], [616, 14], [139, -46], [168, -40], [132, 22], [171, 14], [163, -62]].forEach(([x, z]) => palm.push([x, height(x, z) - .1, z, lerp(.8, 1, R()), R() * 6.28, 1, .1]));
  [[405, -31, .5], [431, -30.500, .42], [470, -31, .5], [509, -31, .45], [548, -30, .5], [418, -7.800, .27], [457.5, -7.500, .3], [496, -7.500, .26], [533, -7.600, .3], [372, -12, .55], [386, -46, .6], [345, -40, .62], [360, -70, .6], [399, 24, .5], [446, 25, .46], [523, 27, .52], [556, -52, .6], [560, -78, .6], [622, -12, .4]].forEach(([x, z, s]) => jac.push([x, height(x, z) - .2, z, s, R() * 6.28, .9 + R() * .4, R() * .35]));
  const focus = [[100, 24, 42], [128, 2, 30], [352, 8, 34], [486, 14, 26], [574, 2, 34], [-40, 32, 40], [30, 30, 30], [650, -16, 26]];
  for (let i = 0; i < tier.grass; i++) {                                  // zacate alto solo donde pasa la cámara
    const [cx, cz, r] = focus[i % focus.length], a = R() * 6.28, d = r * Math.sqrt(R()), x = cx + Math.cos(a) * d, z = cz + Math.sin(a) * d; if (padDist(x, z, 0) < 1 || (x > 306 && z > .8 && z < 12.700) || Math.abs(x - river(z)) < 9 || (x > 398 && x < 566 && z < .8) || (Math.abs(x - 484) < 2.2 && Math.abs(z - 13.8) < 1.5) || (x > 312 && x < 343 && z > -4 && z < 20) || dirtAt(x, z) > .42 || fbm(x / 6, z / 6) < .4) continue;
    tuft.push([x, height(x, z) - .03, z, lerp(1.2, 2.7, R() * R()), R() * 6.28, .75 + R() * .6, R() * .8]);
  }
  for (let i = 0; i < 1500 * K; i++) { const x = lerp(-120, 700, R()), z = lerp(-70, 50, R()); if (busy(x, z) && !(Math.abs(z + 5) < 21 && Math.abs(x - river(z)) > 8 && x > 40 && x < 300 && R() > .55)) continue; if (dirtAt(x, z) > .5 || fbm(x / 18 + 3, z / 18) < .5) continue; bush.push([x, height(x, z) - .05, z, lerp(.5, 1.25, R()), R() * 6.28, .8 + R() * .5, R() * .5]); }
  const near = t => t[2] > -96 && !(t[0] > 300 && t[2] < -84), front = (a, b) => b[2] - a[2]; jac.sort(front); arb.sort(front);     // de cerca a lejos: lo tapado casi no cuesta
  for (const [key, size, list, tint] of [['jacaranda', 24.83, jac, [1.22, 1.5, .95]], ['arbol', 4.68, arb, [1.05, 1.3, .9]]]) { plant(key, size, 4, list.filter(near), { sway: .004, tint, cheap: tier.lite }); plant(key, size, 4, list.filter(t => !near(t)), { sway: .004, tint, cheap: true, shadow: false }); } plant('palma', 13.38, 4, palm, { sway: .012, tint: [1.2, 1.25, 1] }); plant('arbusto', 2.2, 4, bush, { sway: .02, tint: [1.5, 1.6, 1.1], shadow: !tier.lite }); blades(tuft);
  return root;
}

/* ---------- calle, bordillos y aceras: el asfalto mojado refleja al caer la tarde ---------- */
export function makeStreet(T, U, M) {
  const root = new THREE.Group(), rep = (t, m) => { const q = t.clone(); q.repeat.set(1 / m, 1 / m); return q; }, a = rep(T.asfalto_a, 3.2), m = new THREE.MeshStandardMaterial({ map: rep(T.asfalto_d, 3.2), normalMap: rep(T.asfalto_n, 3.2), roughnessMap: a, aoMap: a, color: '#b9bcc0', roughness: 1 });
  m.onBeforeCompile = q => { Object.assign(q.uniforms, U.mirror, { tN: { value: T.ruido }, uWet: U.wet }); q.vertexShader = q.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW = position;');
    q.fragmentShader = q.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vW; uniform float uWet, uMirror; uniform sampler2D tMirror; uniform mat4 uMM; ${NOISE} float gP;`).replace('#include <map_fragment>', '#include <map_fragment>\n{ float a = texture2D( tN, vW.xz * vec2( .021, .06 ) ).r * .62 + texture2D( tN, vW.xz * .17 ).g * .38; gP = smoothstep( .5, .6, a ) * uWet; diffuseColor.rgb *= 1. - .45 * uWet * ( .5 + .5 * gP ); diffuseColor.rgb *= .8 + .4 * texture2D( tN, vW.xz * .043 ).b; }')
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix( roughnessFactor, .28, uWet * .55 ); roughnessFactor = mix( roughnessFactor, .04, gP );').replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nvec3 up = normalize( ( viewMatrix * vec4( 0., 1., 0., 0. ) ).xyz ); vec3 dn = normal - up; normal = normalize( mix( normal, up, gP * .94 ) );')
      .replace('#include <opaque_fragment>', `{ vec4 k = uMM * vec4( vW, 1. ); vec2 e = dn.xy * mix( .10, .008, gP ); vec3 R = texture2D( tMirror, clamp( k.xy / k.w + e, .002, .998 ) ).rgb; float F = .04 + .96 * pow( 1. - clamp( dot( normal, normalize( vViewPosition ) ), 0., 1. ), 5. ); outgoingLight = mix( outgoingLight, R, clamp( F * 1.35, 0., 1. ) * uMirror * uWet * mix( .38, 1., gP ) ); }\n#include <opaque_fragment>`); };
  const strip = (x0, x1, z0, z1, y, mat) => { const g = new THREE.PlaneGeometry(x1 - x0, z1 - z0, Math.ceil((x1 - x0) / 8), 1).rotateX(-Math.PI / 2).translate((x0 + x1) / 2, y, (z0 + z1) / 2), p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i), p.getZ(i)); const s = new THREE.Mesh(g, mat); s.receiveShadow = true; root.add(s); return s; };
  const road = strip(300, 612, 4.3, 10.7, G + .06, m); road.name = 'calle'; U.reflective.push(road); const back = strip(396, 572, -43, -37, G + .05, m); U.reflective.push(back); const cross = strip(566, 572, -90, 4.3, G + .045, m); U.reflective.push(cross);
  const as = rep(T.acera_a, 1.8), walk = new THREE.MeshStandardMaterial({ map: rep(T.acera_d, 1.8), normalMap: rep(T.acera_n, 1.8), roughnessMap: as, aoMap: as, color: '#d8d5ce', roughness: 1 });
  strip(340, 566, 2.2, 4.1, G + .2, walk); strip(340, 612, 10.9, 12.6, G + .2, walk);
  const c = new THREE.BoxGeometry(1, 1, 1), box = (x0, x1, z, w, h, y, mat) => { const n = Math.round((x1 - x0) / 3), k = new THREE.InstancedMesh(c, mat, n), mm = new THREE.Matrix4(); for (let i = 0; i < n; i++) k.setMatrixAt(i, mm.compose(V(x0 + (i + .5) * 3, y, z), new THREE.Quaternion(), V(2.975, h, w))); k.castShadow = k.receiveShadow = true; root.add(k); };
  box(340, 566, 4.2, .2, .32, G + .05, M.concreto); box(340, 612, 10.8, .2, .32, G + .05, M.concreto); box(340, 566, 2.15, .1, .22, G + .1, M.concreto); box(340, 612, 12.65, .1, .22, G + .1, M.concreto);
  const line = new THREE.MeshStandardMaterial({ color: '#d9d6c8', roughness: .7, polygonOffset: true, polygonOffsetFactor: -3 }), dash = new THREE.InstancedMesh(new THREE.PlaneGeometry(2.6, .13).rotateX(-Math.PI / 2), line, 44), mm = new THREE.Matrix4(); for (let i = 0; i < 44; i++) dash.setMatrixAt(i, mm.makeTranslation(304 + i * 7, G + .072, 7.5)); dash.receiveShadow = true; root.add(dash);
  return root;
}
