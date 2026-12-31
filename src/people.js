/* Cuadrillas: obreros con esqueleto y animación (Microsoft Rocketbox, MIT). */
import * as THREE from 'three';
import { clone } from 'three/examples/jsm/utils/SkeletonUtils.js';

const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));

/* brazo que alcanza un punto exacto: dobla el codo con la ley del coseno (cinemática inversa de dos huesos) */
const A = new THREE.Vector3(), B = new THREE.Vector3(), H = new THREE.Vector3(), D = new THREE.Vector3(), N = new THREE.Vector3(), E = new THREE.Vector3(), Q = new THREE.Quaternion(), W = new THREE.Quaternion(), I = new THREE.Quaternion();
const swing = (bone, from, to) => { Q.setFromUnitVectors(from.normalize(), to.normalize()); bone.getWorldQuaternion(W).premultiply(Q); bone.parent.getWorldQuaternion(I).invert(); bone.quaternion.copy(I.multiply(W)); bone.updateWorldMatrix(false, true); };
function reach([up, low, hand, tip, thumb], goal, pole, point) {
  up.getWorldPosition(A); low.getWorldPosition(B); hand.getWorldPosition(H); const a = A.distanceTo(B), b = B.distanceTo(H); D.copy(goal).sub(A); const d = Math.min(D.length(), (a + b) * .995); D.normalize(); N.copy(pole).addScaledVector(D, -pole.dot(D)).normalize();
  const c = THREE.MathUtils.clamp((a * a + d * d - b * b) / (2 * a * d), -1, 1); E.copy(A).addScaledVector(D, a * c).addScaledVector(N, a * Math.sqrt(1 - c * c)); H.copy(A).addScaledVector(D, d); const target = H.clone();
  swing(up, B.sub(A), E.clone().sub(A)); low.getWorldPosition(B); hand.getWorldPosition(H); swing(low, H.sub(B), target.sub(B));
  // la mano apunta al trabajo con el pulgar hacia arriba
  hand.getWorldPosition(H); tip.getWorldPosition(E); swing(hand, E.sub(H), D.copy(point).normalize()); D.copy(point).normalize(); hand.getWorldPosition(H); thumb.getWorldPosition(E).sub(H).addScaledVector(D, -E.dot(D)); N.set(0, 1, 0).addScaledVector(D, -D.y).normalize(); if (E.lengthSq() > 1e-8) swing(hand, E, N);
}

export function makePeople(gltf, root, props = {}) {
  const kind = {}, clips = {}, list = []; let stride = 1.36; gltf.scene.children.forEach(n => { kind[n.name] = n; n.traverse(o => { if (/^Bip01/.test(o.name)) o.name = o.name.replace(/_[12]$/, ''); }); });
  gltf.animations.forEach(a => { const seen = new Set(); a.tracks.forEach(t => t.name = t.name.replace(/_[12](?=\.\w+$)/, '')); a.tracks = a.tracks.filter(t => !seen.has(t.name) && seen.add(t.name) && !/scale$/.test(t.name) && !(/position$/.test(t.name) && !/Pelvis/.test(t.name))); clips[a.name] = a; });
  // la captura de caminar ya avanza metro y medio por ciclo: se le quita ese avance (si no, cada ciclo salta hacia atrás) y se usa como velocidad real
  { const t = clips.camina.tracks.find(t => /Pelvis\.position$/.test(t.name)), n = t.times.length, v = t.values, T = t.times[n - 1] - t.times[0], d = [0, 1, 2].map(k => v[(n - 1) * 3 + k] - v[k]); v.set(Float32Array.from(v, (q, i) => q - d[i % 3] * (t.times[i / 3 | 0] - t.times[0]) / T)); stride = Math.hypot(...d) * .01 / T; }
  gltf.scene.traverse(o => { if (o.isMesh) { o.castShadow = o.receiveShadow = true; o.material.envMapIntensity = .9; if (o.material.map) o.material.map.anisotropy = 4; } });
  const add = ({ who = 'obrero', clip = 'mira', x = 0, y, z = 0, ry = 0, s = 1, t = Math.random() * 9, walk, hold, parent = root, speed = 1, work, close }) => {
    const g = new THREE.Group(), body = clone(kind[who]); g.add(body); g.position.set(x, y, z); g.rotation.y = ry; g.scale.setScalar(s); parent.add(g); const mixer = new THREE.AnimationMixer(body), a = mixer.clipAction(clips[clip]); a.play(); mixer.setTime(t); a.timeScale = speed;
    body.traverse(o => { if (o.isMesh) o.frustumCulled = false; }); const o = { g, mixer, a, body, work, close }; if (hold && props[hold]) { const p = props[hold]; body.getObjectByName(p.bone)?.add(p.make()); }
    if (walk) { o.path = new THREE.CatmullRomCurve3(walk.map(([p, q]) => new THREE.Vector3(p, y, q)), true, 'centripetal'); o.path.arcLengthDivisions = 400; o.len = o.path.getLength(); o.d = t * 1.2; }
    if (work) o.arm = Object.fromEntries(['L', 'R'].map(k => [k, ['UpperArm', 'Forearm', 'Hand', 'Finger2', 'Finger0'].map(n => body.getObjectByName(`Bip01_${k}_${n}`))])), o.grip = ['L', 'R'].map(k => [k, body.getObjectByName(`Bip01_${k}_Hand`)?.children.flatMap(f => { const l = []; f.traverse(q => l.push(q)); return /Finger0/.test(f.name) ? [] : l; })]);
    list.push(o); return o;
  };
  const tmp = new THREE.Sphere(new THREE.Vector3(), 5), fr = new THREE.Frustum(), pv = new THREE.Matrix4(), P = new THREE.Vector3(), T0 = new THREE.Vector3(), T1 = new THREE.Vector3(); let clock = 0;      // 5 m: deja entrar la sombra de quien está justo fuera
  const update = (dt, cam) => { clock += dt; fr.setFromProjectionMatrix(pv.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)); for (const o of list) {
    o.g.getWorldPosition(tmp.center); const far = tmp.center.distanceTo(cam.position); o.g.visible = far < 200 && fr.intersectsSphere(tmp);
    if (o.path) {                                                     // camina siempre hacia adelante; en las vueltas acorta el paso
      o.path.getTangentAt((o.d % o.len) / o.len, T0); o.path.getTangentAt(((o.d + .5) % o.len) / o.len, T1); const turn = Math.abs(wrap(Math.atan2(T1.x, T1.z) - Math.atan2(T0.x, T0.z))), k = 1 / (1 + turn * .8); o.a.timeScale = k; o.d = (o.d + dt * stride * k) % o.len;
      o.path.getPointAt(o.d / o.len, P); o.g.position.x = P.x; o.g.position.z = P.z; o.g.rotation.y = Math.atan2(T0.x + T1.x, T0.z + T1.z);
    }
    if (!o.g.visible) continue; o.mixer.update(dt); if (o.work && far < 40) { o.g.updateWorldMatrix(true, true); for (const [k, l] of o.grip) for (const f of l) f.rotateZ(o.close?.[k] ?? 0); o.work(clock, (side, ...q) => reach(o.arm[side], ...q), o); }
  } };
  return { add, update, list, stride: () => stride };
}
