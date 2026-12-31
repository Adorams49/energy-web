/* Vehículos: carrocería y llantas por separado. Los estacionados apoyan las cuatro llantas en el suelo;
   el pick-up de la cuadrilla llega manejando, con suspensión de resortes sobre el relieve. */
import * as THREE from 'three';
import { V, clamp, height, at, TRACK } from './kit.js';
import { detail } from './pack.js';

const KIND = { pickup: { fx: 1.66, rx: -1.62, w: .8, k: 1 }, sedan: { fx: 1.36, rx: -1.34, w: .765, k: .842 } }, R = .38;      // ejes, media trocha y escala de la llanta

/* sombra de contacto: lo que oscurece el suelo debajo de un carro aunque no haya sol */
export const contact = (list, parent) => {
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, vertexShader: 'varying vec2 u; void main(){ u = uv * 2. - 1.; vec4 p = vec4( position, 1. );\n#ifdef USE_INSTANCING\np = instanceMatrix * p;\n#endif\ngl_Position = projectionMatrix * modelViewMatrix * p; }', fragmentShader: 'varying vec2 u; void main(){ vec2 q = abs( u ); float a = ( 1. - smoothstep( .55, 1., q.x ) ) * ( 1. - smoothstep( .40, 1., q.y ) ); gl_FragColor = vec4( 0., 0., 0., a * .72 ); }' }), g = new THREE.PlaneGeometry(5.7, 2.6).rotateX(-Math.PI / 2);
  const s = new THREE.InstancedMesh(g, m, list.length); list.forEach((q, i) => s.setMatrixAt(i, q)); s.renderOrder = 1; s.userData.noMirror = true; s.computeBoundingSphere(); parent.add(s); return s;
};

/** un carro que pasa por la calle con las luces encendidas; solo circula mientras la cámara está sobre la acera */
export function makeTraffic(P, M, root, view, { x0, x1, y, z, speed, paint }) {
  const K = KIND.sedan, car = new THREE.Group(), spot = [V(0, 0, 0)], dir = Math.sign(x1 - x0), spins = []; let x = x0; car.rotation.y = dir > 0 ? 0 : Math.PI; const mine = M.carro.clone(); mine.color.set(paint);
  const part = (name, parent) => detail(P[name].map(q => { const m = new THREE.Mesh(q.geometry, q.material === 'carro' ? mine : q.material === 'luz' ? new THREE.MeshStandardMaterial({ color: '#fff', emissive: '#ffe6b8', emissiveIntensity: 7 }) : q.material === 'rojo' ? new THREE.MeshStandardMaterial({ color: '#7a0808', emissive: '#ff1a10', emissiveIntensity: 1.6 }) : M[q.material] || M.acero); m.matrixAutoUpdate = false; m.matrix.copy(q.matrix); m.castShadow = true; m.receiveShadow = true; parent.add(m); return [m, q.levels]; }), spot, 2.6, P[name].errors, view);
  part('sedan', car); for (const a of [K.fx, K.rx]) for (const s of [-1, 1]) { const g = new THREE.Group(), n = new THREE.Group(); g.position.set(a, R * K.k, s * K.w); g.rotation.y = s > 0 ? 0 : Math.PI; g.scale.setScalar(K.k); g.add(n); part('rueda', n); car.add(g); spins.push([n, s]); }
  contact([at(0, .012, 0, 0, .86)], car).frustumCulled = false;
  const beam = new THREE.Mesh(new THREE.PlaneGeometry(13, 5.4).rotateX(-Math.PI / 2).translate(8.6, .03, 0), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, polygonOffset: true, polygonOffsetFactor: -3, vertexShader: 'varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1. ); }', fragmentShader: 'varying vec2 u; void main(){ float w = mix( .16, .46, u.x ), a = 0.; for( int i = 0; i < 2; i ++ ){ float c = .5 + ( i == 0 ? -.13 : .13 ); a += smoothstep( w, 0., abs( u.y - c ) ); } a *= smoothstep( 0., .12, u.x ) * pow( 1. - u.x, 1.6 ); gl_FragColor = vec4( vec3( 1., .82, .56 ) * a * .5, 1. ); }' })); beam.userData.noMirror = true; car.add(beam); root.add(car);
  return (u, dt) => { car.visible = u > 2.95 && u < 4.3; if (!car.visible) { x = x0; return; } x += dir * speed * dt; if ((x1 - x) * dir < 0) x = x0; car.position.set(x, y, z); spot[0].set(x, y + .7, z); for (const [n, s] of spins) n.rotation.z = -(x - x0) * dir / (R * K.k) * s; };
}

/** estacionado sobre piso plano */
export const park = (put, under) => (kind, x, y, z, ry = 0, tint) => {
  under.push(at(x, y + .012, z, ry, kind === 'sedan' ? .86 : 1));
  const K = KIND[kind], c = Math.cos(ry), s = Math.sin(ry); put(kind, x, y, z, ry, 1, tint);
  for (const a of [K.fx, K.rx]) for (const b of [-1, 1]) put('rueda', x + a * c + b * K.w * s, y + R * K.k, z - a * s + b * K.w * c, ry + (b > 0 ? 0 : Math.PI), K.k);
};

export function makeDrive(P, M, root, view) {
  const K = KIND.pickup, car = new THREE.Group(), body = new THREE.Group(), path = new THREE.CatmullRomCurve3(TRACK.map(([x, z]) => V(x, 0, z)), false, 'centripetal'), LEN = path.getLength(), STOP = LEN - 2.5, FROM = STOP - 38, V0 = 8.4, spot = [V(0, 0, 0)];
  const part = (name, parent) => { const made = P[name].map(q => { const m = new THREE.Mesh(q.geometry, M[q.material] || M.acero); m.matrixAutoUpdate = false; m.matrix.copy(q.matrix); m.castShadow = q.material !== 'logo'; m.receiveShadow = true; parent.add(m); return [m, q.levels]; }); detail(made, spot, 2.6, P[name].errors, view); };
  car.add(body); part('pickup', body); const shade = contact([at(0, 0, 0)], car); shade.frustumCulled = false; root.add(car);
  const wheels = [[K.fx, -1], [K.fx, 1], [K.rx, -1], [K.rx, 1]].map(([x, s]) => { const g = new THREE.Group(), spin = new THREE.Group(); g.add(spin); part('rueda', spin); car.add(g); return { x, s, g, spin, y: 0 }; });
  const pos = V(0, 0, 0), ahead = V(0, 0, 0), tan = V(0, 0, 0); let s = STOP, v = 0, on = false, yaw = 0, steer = 0; const sp = { y: 0, vy: 0, p: 0, vp: 0, r: 0, vr: 0 };
  const ground = (x, z) => height(x, z) + .015 + (Math.sin(x * 3.1 + z * 1.7) + Math.sin(x * 7.3 - z * 4.1) * .5) * .012;      // el camino tiene bordos pequeños
  const step = dt => {
    const left = STOP - s, a = left <= 0 ? 0 : left < V0 * V0 / (2 * 1.9) ? -Math.min(v * v / (2 * Math.max(left, .05)), 3.2) : Math.min(1.5, (V0 - v) * 2); v = Math.max(0, v + a * dt); if (left < .02 || (v < .04 && left < 1)) v = 0; s = Math.min(STOP, s + v * dt);
    path.getPointAt(clamp(s / LEN), pos); path.getTangentAt(clamp(s / LEN), tan); path.getTangentAt(clamp((s + 3) / LEN), ahead); yaw = Math.atan2(-tan.z, tan.x); steer = Math.asin(clamp(tan.z * ahead.x - tan.x * ahead.z, -1, 1)) * .9;
    const c = Math.cos(yaw), n = Math.sin(yaw), g = wheels.map(w => w.y = ground(pos.x + w.x * c + w.s * K.w * n, pos.z - w.x * n + w.s * K.w * c)), base = K.fx - K.rx;
    // tres resortes amortiguados: altura, cabeceo al frenar y ladeo en curva
    const Y = (g[0] + g[1] + g[2] + g[3]) / 4, Pz = Math.atan((g[0] + g[1] - g[2] - g[3]) / 2 / base) + clamp(a, -3, 2) * .011, Rl = Math.atan((g[1] + g[3] - g[0] - g[2]) / 2 / (2 * K.w)) + clamp(steer * v * v * .012, -.05, .05), f = (x, u, to, k, d) => (to - x) * k - u * d;
    sp.vy += f(sp.y, sp.vy, Y, 130, 7) * dt; sp.y += sp.vy * dt; sp.vp += f(sp.p, sp.vp, Pz, 95, 6) * dt; sp.p += sp.vp * dt; sp.vr += f(sp.r, sp.vr, Rl, 95, 6) * dt; sp.r += sp.vr * dt;
  };
  const pose = () => {
    car.position.set(pos.x, 0, pos.z); car.rotation.y = yaw; body.position.y = sp.y; body.rotation.set(-sp.r, 0, sp.p); shade.position.y = (wheels[0].y + wheels[1].y + wheels[2].y + wheels[3].y) / 4 + .03; shade.rotation.copy(body.rotation); spot[0].set(pos.x, sp.y + .9, pos.z);
    for (const w of wheels) { w.g.position.set(w.x, w.y + R, w.s * K.w); w.g.rotation.y = (w.x > 0 ? steer : 0) + (w.s > 0 ? 0 : Math.PI); w.spin.rotation.z = -s / R * w.s; }
  };
  const settle = from => { s = from; v = from < STOP ? V0 : 0; step(1e-4); sp.y = (wheels[0].y + wheels[1].y + wheels[2].y + wheels[3].y) / 4; sp.vy = sp.vp = sp.vr = 0; sp.p = Math.atan((wheels[0].y + wheels[1].y - wheels[2].y - wheels[3].y) / 2 / (K.fx - K.rx)); sp.r = Math.atan((wheels[1].y + wheels[3].y - wheels[0].y - wheels[2].y) / 2 / (2 * K.w)); pose(); };
  settle(STOP);
  /** llega cuando la cámara se acerca a las torres; si el recorrido empieza después, ya está estacionado */
  const update = (u, dt, still) => {
    car.visible = u > 1.05 && u < 2.9; if (u < 1.2 && !still) { if (!on) { on = true; settle(FROM); } return; } if (still || u > 2.5) { if (s < STOP) settle(STOP); on = false; return; }
    on = false; if (dt > 0 && (v > 0 || s < STOP || Math.abs(sp.vy) + Math.abs(sp.vp) > 1e-4)) { for (let left = Math.min(dt, .1); left > 1e-6; left -= 1 / 120) step(Math.min(left, 1 / 120)); pose(); }
  };
  return { update, state: () => ({ s, STOP, v, body: sp.y, wheels: wheels.map(w => w.y), ground: wheels.map(w => { const c = Math.cos(yaw), n = Math.sin(yaw); return ground(pos.x + w.x * c + w.s * K.w * n, pos.z - w.x * n + w.s * K.w * c); }) }) };
}
