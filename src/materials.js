/* Carga de modelos y texturas PBR, y biblioteca de materiales. El nombre del material en Blender elige el de aquí. */
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { openKit, pull, get } from './pack.js';
import { ON } from './town.js';
import { font, sheet } from './view.js';

const DIR = new URL('../3d/', import.meta.url).href, go = p => { p.catch(() => {}); return p; };      // el error se atiende donde se espera cada archivo
const MODELS = go(pull(DIR + 'kit-1.bin')), MEN = go(pull(DIR + 'obreros.bin'));      // se piden apenas llega el programa, sin esperar a la tarjeta gráfica
/** Devuelve enseguida: `T` ya se puede usar para armar materiales. `early` es lo que pide la primera parte del recorrido; `late`, lo del pueblo. */
export function loadAll(renderer, tier, progress = () => {}) {
  /* de cuatro en cuatro: si se decodifican todas a la vez acaparan el procesador y la página da un tirón */
  let busy = 0; const line = [], next = () => { while (busy < 4 && line.length) { busy++; line.shift()().finally(() => { busy--; next(); }); } }, image = b => new Promise((ok, no) => { line.push(() => decode(b).then(ok, no)); next(); }), decode = b => createImageBitmap(new Blob([b], { type: 'image/avif' }), { imageOrientation: 'flipY', premultiplyAlpha: 'none', colorSpaceConversion: 'none' }), gl = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder), an = Math.min(tier.lite ? 4 : 8, renderer.capabilities.getMaxAnisotropy()), set = tier.lite ? 'm/' : 'tex/', T = {}, first = [], later = []; let n = 0, total = 0;
  const bag = (url, o) => go(get(url, o).then(b => { const h = 4 + new DataView(b).getUint32(0, true), H = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, h - 4))); return key => { if (!H[key]) throw new Error('falta ' + key); return new Uint8Array(b, h + H[key][0], H[key][1]); }; })), near = bag(DIR + set + 'tex-1.bin');
  const step = p => { total++; return p.then(v => { progress(++n / total); return v; }); };
  const tex = (key, srgb, wrap = true) => { const t = T[key] = new THREE.Texture(), late = /^(zinc|teja|asfalto|acera)_/.test(key); if (srgb) t.colorSpace = THREE.SRGBColorSpace; if (wrap) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = an; const p = (late ? far : near).then(f => image(f(key))).then(b => { t.image = b; t.needsUpdate = true; }); if (late) later.push(p); else first.push(step(p)); };
  /* lo del pueblo se pide cuando ya bajó lo de la primera toma, para no quitarle velocidad */
  const front = Promise.all([MODELS, MEN, near]), far = go(front.then(() => bag(DIR + set + 'tex-2.bin'))), kit2 = go(front.then(() => pull(DIR + 'kit-2.bin')).then(openKit)), kit = step(MODELS.then(openKit)), men = step(MEN.then(b => gl.parseAsync(b.buffer, '')));
  for (const k of ['zacate', 'monte', 'tierra', 'grava', 'concreto', 'repello', 'bloque', 'madera', 'asfalto', 'zinc', 'teja', 'acera']) for (const s of ['d', 'n', 'a']) if (!(s === 'a' && ['zacate', 'monte', 'tierra', 'grava'].includes(k)) && !(s === 'n' && k === 'monte')) tex(k + '_' + s, s === 'd');
  for (const k of ['pintura_a', 'pintura_n', 'acero_a', 'ruido']) tex(k, false); tex('acero_d', true);
  for (const k of ['jacaranda', 'arbol', 'mango', 'laurel', 'guanacaste', 'ocote']) { tex('p_' + k, true, false); tex('p_' + k + '_n', false, false); } tex('p_follaje', true, false); tex('corteza_d', true); tex('corteza_n', false); tex('nubes', false, false);
  const late = Promise.all(later);
  return { T, font: font(), kit: go(kit), kit2, men: go(men), early: go(Promise.all(first)), late: go(late) };
}

/** sube las texturas a la tarjeta de a poco y luego suelta la copia en memoria */
export async function upload(renderer, T, rest) { let t0 = performance.now(); for (const k in T) { if (!T[k].image || T[k].userData.up) continue; T[k].userData.up = true; renderer.initTexture(T[k]); if (performance.now() - t0 > 9) { await rest(); t0 = performance.now(); } } }
export const release = T => { for (const k in T) T[k].source.data?.close?.(); };

export function makeMaterials(T, U) {
  const rep = (t, m) => { const q = t.clone(); q.repeat.set(1 / m, 1 / m); return q; }, M = {};
  const std = (name, o) => (M[name] = new THREE.MeshStandardMaterial(o));
  const tex = (name, k, m, o = {}) => { const a = rep(T[k + '_a'], m); return std(name, { map: rep(T[k + '_d'], m), normalMap: rep(T[k + '_n'], m), roughnessMap: a, aoMap: a, roughness: 1, metalness: 0, ...o }); };
  const pa = rep(T.pintura_a, 1.6), pn = rep(T.pintura_n, .5), paint = (name, color, rough = .55, o = {}) => std(name, { color, roughness: rough * 1.7, roughnessMap: pa, normalMap: pn, normalScale: new THREE.Vector2(.12, .12), ...o });
  const plain = (name, color, roughness, metalness = 0, o = {}) => std(name, { color, roughness, metalness, ...o });
  std('corteza', { map: T.corteza_d, normalMap: T.corteza_n, roughness: .95, color: new THREE.Color(1.3, 1.12, .95) });
  /* hojas de los árboles cercanos: racimos con luz de copa redonda, luz que atraviesa la hoja y brisa */
  std('follaje', { map: T.p_follaje, alphaTest: .42, alphaToCoverage: true, side: THREE.DoubleSide, roughness: .72, envMapIntensity: .7, color: new THREE.Color(2.1, 2.2, 1.75) });
  M.follaje.onBeforeCompile = s => { Object.assign(s.uniforms, { uT: U.t, uSunW: U.sunDir, uSunC: U.sunCol });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 aWin; varying vec2 vC; varying vec3 vWn; uniform float uT; uniform vec3 uSunW;').replace('#include <begin_vertex>', `#include <begin_vertex>
      vC = aWin; vWn = normal;
      #ifdef USE_INSTANCING
      vWn = normalize( mat3( instanceMatrix ) * normal ); { float a = uT * 1.5 + aWin.y * 6.28 + instanceMatrix[3].x; transformed += vec3( sin( a ), sin( a * 1.7 ) * .5, cos( a * .8 ) ) * .035 * uv.y / length( instanceMatrix[0].xyz ); }
      #endif`).replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nworldPosition.xyz += uSunW * 2.2;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vC; varying vec3 vWn; uniform vec3 uSunW, uSunC;').replace('#include <map_fragment>', '#include <map_fragment>\ndiffuseColor.rgb *= mix( vec3( .84, .95, .9 ), vec3( 1.18, 1.06, .82 ), vC.y );')
      .replace('#include <normal_fragment_begin>', 'vec3 normal = normalize( vNormal ); vec3 nonPerturbedNormal = normal;')
      .replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\n{ float back = max( dot( -normalize( vWn ), uSunW ), 0. ); reflectedLight.directDiffuse *= .5 + .5 * vC.x; reflectedLight.directDiffuse += diffuseColor.rgb * uSunC * ( .4 + .6 * vC.x ) * ( .07 + .15 * back ); reflectedLight.indirectDiffuse *= .85 + .45 * vC.x; }'); };
  std('carro', { color: '#ffffff', roughness: .24, metalness: .15, envMapIntensity: 1.25 });
  std('acero', { color: '#c3c9cd', map: rep(T.acero_d, .34), roughnessMap: rep(T.acero_a, .34), roughness: 1, metalness: .78 });
  paint('pintura', '#9ea8ab', .52); paint('blanco', '#e4e7e8', .45); paint('amarillo', '#e09a10', .4); paint('azul', '#0b1e66', .4); paint('naranja', '#c8401a', .5); paint('cartel', '#e8ebee', .6);
  plain('negro', '#15171b', .55, .15); plain('goma', '#141416', .88); plain('cromo', '#dfe3e6', .16, 1); plain('plastico', '#23272d', .5); plain('polimero', '#77858f', .5); plain('ceramica', '#4a2015', .14, 0, { envMapIntensity: 1.3 });
  plain('cobre', '#b8693c', .38, .95); plain('rojo', '#a50e0e', .3); plain('varilla', '#6b3a22', .75, .5); plain('vidrio', '#0a0f14', .08); plain('cortina', '#d8cfb8', .9);
  tex('concreto', 'concreto', 2.6, { color: new THREE.Color(1.5, 1.47, 1.4) }); tex('bloque', 'bloque', 1.2, { color: '#cfcac0' }); tex('repello', 'repello', 2.4, { color: '#ffffff', normalScale: new THREE.Vector2(.8, .8) }); tex('teja', 'teja', 2.1); tex('madera', 'madera', 1.4, { color: '#e2c4a0' }); tex('zinc', 'zinc', 1.5, { metalness: .55, color: '#dfe5ea' });
  std('tierra', { map: rep(T.tierra_d, 2.4), normalMap: rep(T.tierra_n, 2.4), roughness: .96 }); std('aislador', { color: '#5f8f86', roughness: .08, metalness: .05, envMapIntensity: 1.6 });
  plain('aluminio', '#c4cacf', .36, .88, { envMapIntensity: 1.15 }); plain('luz', '#fff4dd', .4, 0, { emissive: '#ffd9a0', emissiveIntensity: 0 });
  // lámparas y faroles: la luz sube suave y avanza por la calle (townOn, en town.js)
  M.luz.onBeforeCompile = s => { s.uniforms.uLit = U.lit; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying float vOn; uniform float uLit; ' + ON).replace('#include <begin_vertex>', `#include <begin_vertex>
      vOn = smoothstep( .3, .5, uLit );
      #ifdef USE_INSTANCING
      vOn = townOn( instanceMatrix[3].x, uLit );
      #endif`); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vOn;').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance *= vOn;'); };
  M.cristal = new THREE.MeshPhysicalMaterial({ color: '#dfeaf5', roughness: .03, metalness: 0, transparent: true, opacity: .2, envMapIntensity: 2.4, clearcoat: 1, clearcoatRoughness: .03, depthWrite: false });
  // rótulo con el logo y malla ciclón dibujados en lienzo
  const cv = (w, h, f) => { const c = sheet(w, h); f(c.getContext('2d')); const t = new THREE.CanvasTexture(c); t.flipY = false; t.anisotropy = 8; t.colorSpace = THREE.SRGBColorSpace; return t; };
  const logo = 'M36 0H11C5 0 0 4 0 8V24H36V18H8.200V15.600H36V9H8.200C8.400 7.600 10.500 6.200 14 6.200H36ZM37.300 9H39.500C45 9 48 11.600 51 14.900V9H55V21H51C47.500 17.800 45 14.200 41 13.900V21H37.300ZM74.700 9H62.500C59.200 9 57 11.500 57 14V21H74.700V18H61V16.300H74.700V14H61.300C61.600 12.800 62.600 12 64 12H74.700ZM76.900 9H94.600V13C94.600 16 93 17.900 90.300 17.900L92.900 21H88.300L85.800 17.900H81.900V15H89C90.200 15 90.700 14.200 90.700 13.300V12H80.500V21H76.900ZM114 9H102C98.500 9 96 11.200 96 14V21H114V14H110V18H100.300V15C100.300 13 101.500 12 103.500 12H114ZM116 9H119.800V12C119.800 13.300 120.600 13.900 122 13.900H127.500C129 13.900 130 13.300 130 12V9H133.800V13.500C133.800 15.400 132.300 16.900 130 16.900H126.700V21H123V16.900H120C117.500 16.900 116 15.300 116 13.500ZM123 7.800H126V11H123Z';
  M.logo = new THREE.MeshStandardMaterial({ map: cv(1024, 192, g => { g.scale(1024 / 133.8, 192 / 24); g.fillStyle = '#0b1e66'; g.fill(new Path2D(logo)); }), transparent: true, roughness: .5, polygonOffset: true, polygonOffsetFactor: -2, depthWrite: false });
  M.logoB = M.logo.clone(); M.logoB.map = cv(1024, 192, g => { g.scale(1024 / 133.8, 192 / 24); g.fillStyle = '#ffffff'; g.fill(new Path2D(logo)); });
  const net = cv(256, 256, g => { g.strokeStyle = '#c9ced2'; g.lineWidth = 9; for (let i = -4; i < 8; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64 + 256, 256); g.moveTo(i * 64 + 256, 0); g.lineTo(i * 64, 256); g.stroke(); } }); net.wrapS = net.wrapT = THREE.RepeatWrapping; net.repeat.set(.5, .5);
    M.parabrisas = new THREE.MeshStandardMaterial({ color: '#0b1217', roughness: .05, metalness: 0, envMapIntensity: 1.7 });
  M.aviso = new THREE.MeshStandardMaterial({ roughness: .5, map: cv(768, 560, g => { g.fillStyle = '#f2b90c'; g.fillRect(0, 0, 768, 560); g.strokeStyle = '#14161a'; g.lineWidth = 16; g.strokeRect(20, 20, 728, 520); g.fillStyle = '#14161a'; g.beginPath(); g.moveTo(384, 60); g.lineTo(560, 340); g.lineTo(208, 340); g.closePath(); g.fill(); g.fillStyle = '#f2b90c'; g.beginPath(); g.moveTo(384, 104); g.lineTo(524, 320); g.lineTo(244, 320); g.closePath(); g.fill(); g.fillStyle = '#14161a'; g.beginPath(); g.moveTo(400, 150); g.lineTo(344, 236); g.lineTo(380, 236); g.lineTo(362, 306); g.lineTo(424, 214); g.lineTo(388, 214); g.closePath(); g.fill(); g.textAlign = 'center'; g.font = '700 74px Saira, sans-serif'; g.fillText('PELIGRO', 384, 430); g.font = '600 42px Saira, sans-serif'; g.fillText('RIESGO ELÉCTRICO', 384, 492); }) });
  M.rotulo = new THREE.MeshStandardMaterial({ roughness: .5, transparent: true, polygonOffset: true, polygonOffsetFactor: -2, map: cv(768, 100, g => { g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.font = '700 74px Saira, sans-serif'; g.fillText('PULPERÍA', 384, 78); }) });
  M.placa = new THREE.MeshStandardMaterial({ roughness: .4, metalness: .3, map: cv(512, 300, g => { g.fillStyle = '#d6dade'; g.fillRect(0, 0, 512, 300); g.strokeStyle = '#0b1e66'; g.lineWidth = 8; g.strokeRect(12, 12, 488, 276); g.fillStyle = '#0b1e66'; g.font = '700 44px Saira, sans-serif'; g.fillText('SERVICIO 240 V', 36, 78); g.font = '500 34px Saira, sans-serif'; g.fillText('Monofásico, 3 hilos', 36, 132); g.fillText('200 A, NEMA 3R', 36, 180); g.fillText('N.º 9724-0293', 36, 236); }) });
  M.malla = new THREE.MeshStandardMaterial({ map: net, transparent: true, side: THREE.DoubleSide, roughness: .5, metalness: .6, depthWrite: false });
  // vidrio de ventana: refleja el cielo de día y se enciende por dentro al caer la noche
  M.ventana = new THREE.MeshStandardMaterial({ color: '#0a1016', roughness: .07, metalness: 0, envMapIntensity: 1.5 });
  M.ventana.onBeforeCompile = s => {
    s.uniforms.uLit = U.lit; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 aWin; varying vec2 vWin; varying vec2 vU; varying float vOn; uniform float uLit; ' + ON).replace('#include <begin_vertex>', `#include <begin_vertex>
      vU = uv; vWin = aWin; vOn = 0.;
      #ifdef USE_INSTANCING
      { float h = fract( sin( dot( instanceMatrix[3].xz, vec2( 12.7, 41.3 ) ) ) * 4375.5 ); vWin.x = fract( aWin.x + h ); vWin.y = fract( aWin.y + h * 1.7 ); vOn = townOn( instanceMatrix[3].x, uLit - vWin.x * .16 ); }      // cada casa enciende sus cuartos uno tras otro
      #endif`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vWin; varying vec2 vU; varying float vOn;').replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
      { float on = vOn * step( vWin.x, .66 ), gap = .12 + vWin.y * .5, x = abs( vU.x - .5 ) * 2.; float fold = .72 + .28 * sin( vU.x * 74. + vWin.y * 9. ), cur = smoothstep( gap, gap + .04, x );
        vec3 warm = mix( vec3( 1., .47, .14 ), vec3( 1., .66, .32 ), vWin.y ); warm = mix( warm, vec3( .62, .78, 1. ), step( .9, vWin.y ) ); float lamp = .45 + .9 * exp( -length( vec2( ( vU.x - .5 ) * 1.4, vU.y - .92 ) ) * 2.6 ); vec3 room = warm * lamp * ( .5 + .5 * step( .34, vU.y + .1 * sin( vU.x * 9. + vWin.y * 20. ) ) );
        totalEmissiveRadiance += mix( room * 1.5, warm * fold * lamp * .95, cur ) * on * 1.05; diffuseColor.rgb = mix( diffuseColor.rgb, vec3( .42, .4, .36 ) * fold, cur * .30 ); }`);
  };
  return M;
}
