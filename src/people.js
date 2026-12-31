/* Cuadrillas: obreros con esqueleto y animación (Microsoft Rocketbox, MIT). */
import * as THREE from 'three';
import { clone } from 'three/examples/jsm/utils/SkeletonUtils.js';

export function makePeople(gltf, root, props = {}) {
  const kind = {}, clips = {}, list = []; gltf.scene.children.forEach(n => { kind[n.name] = n; n.traverse(o => { if (/^Bip01/.test(o.name)) o.name = o.name.replace(/_[12]$/, ''); }); });
  gltf.animations.forEach(a => { const seen = new Set(); a.tracks.forEach(t => t.name = t.name.replace(/_[12](?=\.\w+$)/, '')); a.tracks = a.tracks.filter(t => !seen.has(t.name) && seen.add(t.name) && !/scale$/.test(t.name) && !(/position$/.test(t.name) && !/Pelvis/.test(t.name))); clips[a.name] = a; });
  gltf.scene.traverse(o => { if (o.isMesh) { o.castShadow = o.receiveShadow = true; o.material.envMapIntensity = .9; if (o.material.map) o.material.map.anisotropy = 4; } });
  const add = ({ who = 'obrero', clip = 'espera', x, y, z, ry = 0, s = 1, t = Math.random() * 9, walk, hold, parent = root, speed = 1 }) => {
    const g = new THREE.Group(), body = clone(kind[who]); g.add(body); g.position.set(x, y, z); g.rotation.y = ry; g.scale.setScalar(s); parent.add(g); const mixer = new THREE.AnimationMixer(body), a = mixer.clipAction(clips[clip]); a.play(); mixer.setTime(t); a.timeScale = speed;
    body.traverse(o => { if (o.isMesh) o.frustumCulled = false; }); if (hold && props[hold]) { const b = body.getObjectByName('Bip01_L_Hand'); if (b) { const p = props[hold]; b.add(p.make()); } }
    const o = { g, mixer, walk, d: walk ? t * 1.2 : 0, len: 0, body }; if (walk) { o.seg = walk.map((p, i) => { const q = walk[(i + 1) % walk.length], l = Math.hypot(q[0] - p[0], q[1] - p[1]); o.len += l; return l; }); } list.push(o); return o;
  };
  const tmp = new THREE.Sphere(new THREE.Vector3(), 5), fr = new THREE.Frustum(), pv = new THREE.Matrix4();      // 5 m: deja entrar la sombra de quien está justo fuera
  const update = (dt, cam) => { fr.setFromProjectionMatrix(pv.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)); for (const o of list) {
    o.g.getWorldPosition(tmp.center); const far = tmp.center.distanceTo(cam.position); o.g.visible = far < 200 && fr.intersectsSphere(tmp); if (!o.g.visible) continue; o.mixer.update(dt);
    if (o.walk) { o.d = (o.d + dt * 1.28) % o.len; let d = o.d, i = 0; while (d > o.seg[i]) d -= o.seg[i++]; const p = o.walk[i], q = o.walk[(i + 1) % o.walk.length], k = d / o.seg[i]; o.g.position.x = p[0] + (q[0] - p[0]) * k; o.g.position.z = p[1] + (q[1] - p[1]) * k; const want = Math.atan2(q[0] - p[0], q[1] - p[1]); let e = want - o.g.rotation.y; e = Math.atan2(Math.sin(e), Math.cos(e)); o.g.rotation.y += e * Math.min(1, dt * 5); }
  } };
  return { add, update, list };
}
