/* Cuadrillas: obreros con esqueleto y animación (Microsoft Rocketbox, MIT). */
import * as THREE from 'three';
import { clone } from 'three/examples/jsm/utils/SkeletonUtils.js';

const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));

/* brazo que alcanza un punto exacto: dobla el codo con la ley del coseno (cinemática inversa de dos huesos) y orienta la mano por su palma */
const A = new THREE.Vector3(), B = new THREE.Vector3(), H = new THREE.Vector3(), D = new THREE.Vector3(), N = new THREE.Vector3(), E = new THREE.Vector3(), Q = new THREE.Quaternion(), W = new THREE.Quaternion(), I = new THREE.Quaternion(), M1 = new THREE.Matrix4(), M2 = new THREE.Matrix4(), HAND = new THREE.Quaternion(), GOAL = new THREE.Vector3();
const swing = (bone, from, to) => { Q.setFromUnitVectors(from.normalize(), to.normalize()); bone.getWorldQuaternion(W).premultiply(Q); bone.parent.getWorldQuaternion(I).invert(); bone.quaternion.copy(I.multiply(W)); bone.updateWorldMatrix(false, true); };
/* base ortonormal cuyo primer eje es `f` y el segundo, lo más parecido a `n` */
const basis = (m, f, n) => { D.copy(f).normalize(); N.copy(n).addScaledVector(D, -n.dot(D)).normalize(); E.crossVectors(D, N); return m.makeBasis(D, N, E); };
/** forma de la mano, en metros y en los ejes de su hueso: hacia dónde van los dedos, hacia dónde mira la palma, y dónde y cómo cruza un mango empuñado */
function shape(hand, fingers) {
  hand.updateWorldMatrix(true, true); const inv = hand.getWorldQuaternion(new THREE.Quaternion()).invert(), o = hand.getWorldPosition(new THREE.Vector3()), at = b => b.getWorldPosition(new THREE.Vector3()).sub(o).applyQuaternion(inv), knuckle = fingers.map(at), mid = knuckle.reduce((a, k) => a.add(k), new THREE.Vector3()).multiplyScalar(1 / knuckle.length), finger = mid.clone().normalize();
  const side = knuckle[0].clone().sub(knuckle.at(-1)); side.addScaledVector(finger, -side.dot(finger)).normalize(); const base = [], all = []; fingers.forEach(f => f.traverse(q => all.push(q))); all.forEach(q => { base.push(q.quaternion.clone()); q.rotateZ(.8); }); hand.updateWorldMatrix(true, true);
  const curl = new THREE.Vector3(); fingers.forEach((f, i) => { let e = f; while (e.children[0]) e = e.children[0]; curl.add(at(e).sub(knuckle[i])); }); all.forEach((q, i) => q.quaternion.copy(base[i])); hand.updateWorldMatrix(true, true);
  const palm = curl.addScaledVector(finger, -curl.dot(finger)); palm.addScaledVector(side, -palm.dot(side)).normalize(); return { finger, palm, side, grip: finger.clone().multiplyScalar(.62).addScaledVector(side, .78).normalize(), hold: mid.clone().multiplyScalar(.95).addScaledVector(palm, .024).addScaledVector(side, -.004) };
}
/* cierra la mano con la forma exacta de un puño (`FIST`, en world.js) */
function clench(hand, { fingers, thumb }) {
  const chain = n => { const l = [hand.children.find(b => b.name.endsWith('Finger' + n))]; while (l.at(-1).children[0]) l.push(l.at(-1).children[0]); return l; };
  fingers.forEach(([a, b, c, open], i) => { const [p, q, r] = chain(i + 1); p.rotateZ(a).rotateY(open); q.rotateZ(b); r.rotateZ(c); }); const [p, q, r] = chain(0), [x, y, z, b, c] = thumb; p.rotateX(x).rotateY(y).rotateZ(z); q.rotateZ(b); r.rotateZ(c);
}
function reach([up, low, hand], k, { goal, hold, pole, finger, grip, palm }) {
  HAND.setFromRotationMatrix(basis(M1, grip || finger, palm).multiply(basis(M2, grip ? k.grip : k.finger, k.palm).transpose())); GOAL.copy(goal || hold); if (hold) GOAL.sub(H.copy(k.hold).applyQuaternion(HAND));
  up.getWorldPosition(A); low.getWorldPosition(B); hand.getWorldPosition(H); const a = A.distanceTo(B), b = B.distanceTo(H); D.copy(GOAL).sub(A); const d = Math.min(D.length(), (a + b) * .995); D.normalize(); N.copy(pole).addScaledVector(D, -pole.dot(D)).normalize();
  const c = THREE.MathUtils.clamp((a * a + d * d - b * b) / (2 * a * d), -1, 1); E.copy(A).addScaledVector(D, a * c).addScaledVector(N, a * Math.sqrt(1 - c * c)); H.copy(A).addScaledVector(D, d); const target = H.clone();
  swing(up, B.sub(A), E.clone().sub(A)); low.getWorldPosition(B); hand.getWorldPosition(H); swing(low, H.sub(B), target.sub(B));
  low.getWorldQuaternion(I).invert(); hand.quaternion.copy(I.multiply(HAND)); hand.updateWorldMatrix(false, true);
}

/* ropa de vecino sobre el mismo cuerpo: camisa, pantalón y brazos según la altura en la pose de reposo; sin casco ni herramientas */
const REST = new Map(), Z = new THREE.Vector3(0, 0, 1);
function rest(mesh) {
  if (REST.has(mesh.geometry)) return REST.get(mesh.geometry); const at = n => { const j = mesh.skeleton.bones.findIndex(b => b.name === 'Bip01_' + n); return new THREE.Vector3().setFromMatrixPosition(mesh.skeleton.boneInverses[j].clone().invert()); };
  const F = at('L_Foot').add(at('R_Foot')).multiplyScalar(.5), hd = at('Head'), L = at('L_Hand'), Rr = at('R_Hand'), up = hd.clone().sub(F), tall = up.length(); up.divideScalar(tall); const side = L.clone().sub(Rr); side.addScaledVector(up, -side.dot(up)); const span = side.length() / 2; side.normalize(); const fw = new THREE.Vector3().crossVectors(side, up), toe = at('L_Toe0').sub(at('L_Foot')); if (toe.dot(fw) < 0) fw.negate();
  const mid = L.clone().add(Rr).multiplyScalar(.5), v4 = (a, k, o) => new THREE.Vector4(a.x / k, a.y / k, a.z / k, -a.dot(o) / k), R = { up: v4(up, tall, F), side: v4(side, span, mid), front: v4(fw, tall, hd), waist: at('Pelvis').sub(F).dot(up) / tall + .055, elbow: Math.abs(at('L_Forearm').sub(mid).dot(side)) / span }; REST.set(mesh.geometry, R); return R;
}
function wear(body, d) {
  body.traverse(o => { if (!o.isMesh) return; const part = o.material.name.split('_').pop(); if (part === 'helmet' || part === 'tools') { o.visible = false; return; } if (part !== 'body' && !(part === 'head' && d.hair)) return;
    const q = rest(o), m = o.material = o.material.clone(), c = h => ({ value: new THREE.Color(h) }), head = part === 'head'; m.onBeforeCompile = s => { Object.assign(s.uniforms, { uUp: { value: q.up }, uSide: { value: q.side }, uFront: { value: q.front }, uCut: { value: new THREE.Vector2(q.waist, q.elbow * (d.long ? 3 : .92)) }, uShirt: c(d.shirt), uPants: c(d.pants), uSkin: c(d.skin), uHair: c(d.hair || '#000'), uBand: { value: d.band || 0 } });
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform vec4 uUp, uSide, uFront; varying vec3 vR;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvR = vec3( dot( position, uUp.xyz ) + uUp.w, abs( dot( position, uSide.xyz ) + uSide.w ), dot( position, uFront.xyz ) + uFront.w );');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vR; uniform vec2 uCut; uniform vec3 uShirt, uPants, uSkin, uHair; uniform float uBand;').replace('#include <map_fragment>', head ? '#include <map_fragment>\n{ float k = clamp( smoothstep( .012, -.004, vR.z ) + smoothstep( 1.075, 1.095, vR.x ), 0., 1. ); float L = dot( diffuseColor.rgb, vec3( .3, .5, .2 ) ); diffuseColor.rgb = mix( diffuseColor.rgb, uHair * ( .35 + 1.6 * L ), k ); }'
        : '#include <map_fragment>\n{ vec3 g = vec3( .3, .5, .2 ); float L = clamp( dot( diffuseColor.rgb, g ) / max( dot( textureLod( map, vMapUv, 5. ).rgb, g ), .01 ), .55, 1.35 ), arm = smoothstep( uCut.y - .01, uCut.y + .01, vR.y ), top = smoothstep( uCut.x - .004, uCut.x + .004, vR.x ); vec3 sh = uShirt * ( 1. - uBand * .55 * step( .5, fract( vR.x * 34. ) ) ), c = mix( uPants, sh, top ) * L; c = mix( c, uSkin * mix( 1., L, .3 ), arm * step( .3, vR.x ) ); diffuseColor.rgb = vR.x < .035 ? diffuseColor.rgb * .8 : c; }'); }; m.customProgramCacheKey = () => 'vecino' + head; });
}

export function makePeople(gltf, root, props = {}) {
  const kind = {}, clips = {}, list = []; let stride = 1.36; gltf.scene.children.forEach(n => { kind[n.name] = n; n.traverse(o => { if (/^Bip01/.test(o.name)) o.name = o.name.replace(/_[12]$/, ''); }); });
  gltf.animations.forEach(a => { const seen = new Set(); a.tracks.forEach(t => t.name = t.name.replace(/_[12](?=\.\w+$)/, '')); a.tracks = a.tracks.filter(t => !seen.has(t.name) && seen.add(t.name) && !/scale$/.test(t.name) && !(/position$/.test(t.name) && !/Pelvis/.test(t.name))); clips[a.name] = a; });
  // la captura de caminar ya avanza metro y medio por ciclo: se le quita ese avance (si no, cada ciclo salta hacia atrás) y se usa como velocidad real
  { const t = clips.camina.tracks.find(t => /Pelvis\.position$/.test(t.name)), n = t.times.length, v = t.values, T = t.times[n - 1] - t.times[0], d = [0, 1, 2].map(k => v[(n - 1) * 3 + k] - v[k]); v.set(Float32Array.from(v, (q, i) => q - d[i % 3] * (t.times[i / 3 | 0] - t.times[0]) / T)); stride = Math.hypot(...d) * .01 / T; }
  gltf.scene.traverse(o => { if (o.isMesh) { o.castShadow = o.receiveShadow = true; o.material.envMapIntensity = .9; if (o.material.map) o.material.map.anisotropy = 4; } });
  const add = ({ who = 'obrero', clip = 'mira', x = 0, y, z = 0, ry = 0, s = 1, t = Math.random() * 9, walk, hold, parent = root, speed = 1, work, look, dress, hat }) => {
    const g = new THREE.Group(), body = clone(kind[who]); g.add(body); g.position.set(x, y, z); g.rotation.y = ry; g.scale.setScalar(s); parent.add(g); const mixer = new THREE.AnimationMixer(body), a = mixer.clipAction(clips[clip]); a.play(); mixer.setTime(t); a.timeScale = speed;
    body.traverse(o => { if (o.isMesh) o.frustumCulled = false; }); if (dress) { wear(body, dress); body.traverse(q => { if (q.isMesh) q.userData.noMirror = true; }); } if (hat && props[hat]) body.getObjectByName('Bip01_Head')?.add(props[hat].make()); const o = { g, mixer, a, body, work, look, dress }; if (hold && props[hold]) { const p = props[hold]; body.getObjectByName(p.bone)?.add(p.make()); }
    if (walk) { o.path = new THREE.CatmullRomCurve3(walk.map(([p, q]) => new THREE.Vector3(p, y, q)), true, 'centripetal'); o.path.arcLengthDivisions = 400; o.len = o.path.getLength(); o.d = t * 1.2; }
    if (work) o.arm = Object.fromEntries(['L', 'R'].map(k => [k, ['UpperArm', 'Forearm', 'Hand'].map(n => body.getObjectByName(`Bip01_${k}_${n}`))])), o.grip = ['L', 'R'].map(k => [k, body.getObjectByName(`Bip01_${k}_Hand`)?.children.flatMap(f => { const l = []; f.traverse(q => l.push(q)); return l; })]);
    if (work) {                                                       // pose base de brazos y dedos: cada cuadro parte de aquí, nada se acumula
      o.base = [...o.arm.L, ...o.arm.R, ...o.grip.flatMap(q => q[1])].map(b => [b, b.quaternion.clone()]); o.spine = body.getObjectByName('Bip01_Spine1'); o.base.push([o.spine, o.spine.quaternion.clone()]); o.head = body.getObjectByName('Bip01_Head'); g.updateWorldMatrix(true, true); o.shape = Object.fromEntries(['L', 'R'].map(k => [k, shape(o.arm[k][2], [1, 2, 3, 4].map(n => body.getObjectByName(`Bip01_${k}_Finger${n}`)))])); o.ahead = new THREE.Vector3(Math.sin(ry), 0, Math.cos(ry)).applyQuaternion(o.head.getWorldQuaternion(new THREE.Quaternion()).invert());
    }
    list.push(o); return o;
  };
  const tmp = new THREE.Sphere(new THREE.Vector3(), 5), fr = new THREE.Frustum(), pv = new THREE.Matrix4(), P = new THREE.Vector3(), T0 = new THREE.Vector3(), T1 = new THREE.Vector3(); let clock = 0;      // 5 m: deja entrar la sombra de quien está justo fuera
  const update = (dt, cam) => { clock += dt; fr.setFromProjectionMatrix(pv.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)); for (const o of list) {
    o.g.getWorldPosition(tmp.center); const far = tmp.center.distanceTo(cam.position); o.g.visible = far < (o.dress ? 85 : 200) && fr.intersectsSphere(tmp); if (o.dress && o.near !== far < 40) { o.near = far < 40; o.body.traverse(q => { if (q.isMesh) q.castShadow = o.near; }); }
    if (o.path) {                                                     // camina siempre hacia adelante; en las vueltas acorta el paso
      o.path.getTangentAt((o.d % o.len) / o.len, T0); o.path.getTangentAt(((o.d + .5) % o.len) / o.len, T1); const turn = Math.abs(wrap(Math.atan2(T1.x, T1.z) - Math.atan2(T0.x, T0.z))), k = 1 / (1 + turn * .8); o.a.timeScale = k; o.d = (o.d + dt * stride * k) % o.len;
      o.path.getPointAt(o.d / o.len, P); o.g.position.x = P.x; o.g.position.z = P.z; o.g.rotation.y = Math.atan2(T0.x + T1.x, T0.z + T1.z);
    }
    if (!o.g.visible) continue; o.mixer.update(dt); if (o.work && far < 40) { o.g.updateWorldMatrix(true, true); for (const [b, q] of o.base) b.quaternion.copy(q); o.spine.rotateZ(Math.sin(clock * 1.5) * .012); o.spine.rotateX(Math.sin(clock * .6) * .014); o.head.updateWorldMatrix(true, true);
      if (o.look) { o.head.getWorldPosition(A); swing(o.head, B.copy(o.ahead).applyQuaternion(o.head.getWorldQuaternion(W)), H.copy(o.look).sub(A).normalize()); } o.work(clock, (side, q) => { if (q.fist) clench(o.arm[side][2], q.fist); else for (const [k, l] of o.grip) if (k === side) for (const f of l) if (!/Finger0/.test(f.name)) f.rotateZ(q.curl); reach(o.arm[side], q.fist ? { ...o.shape[side], ...q.fist } : o.shape[side], q); }); }
  } };
  return { add, update, list, stride: () => stride };
}
