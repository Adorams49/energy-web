/* Partículas: chispas, arcos eléctricos, ondas de radio y polvo que flota en la luz. Todo se calcula en la tarjeta a partir del reloj
   (`uT`), sin guardar nada entre cuadros. `day` cambia el brillo por tinta azul, para que se vean también sobre fondo blanco. */
import * as THREE from 'three';

const val = v => ({ value: v }), HASH = 'float h1( float n ){ return fract( sin( n * 91.345 ) * 47453.545 ); } vec3 h3( float n ){ return vec3( h1( n ), h1( n + 17.3 ), h1( n + 41.9 ) ); }';
const look = day => ({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: day ? THREE.NormalBlending : THREE.AdditiveBlending });
const finish = (g, m, parent, order = 4) => { const o = new THREE.Mesh(g, m); o.frustumCulled = false; o.renderOrder = order; o.userData.noMirror = true; parent.add(o); return o; };
const quads = (n, size) => { const g = new THREE.InstancedBufferGeometry(), p = new THREE.PlaneGeometry(2, 2), a = new Float32Array(n * 4); g.index = p.index; g.setAttribute('position', p.attributes.position); for (let i = 0; i < a.length; i++) a[i] = (Math.sin((i + 1) * 12.9898 + size) * 43758.5453) % 1; for (let i = 0; i < a.length; i++) a[i] = Math.abs(a[i]); g.setAttribute('aS', new THREE.InstancedBufferAttribute(a, 4)); g.instanceCount = n; return g; };

/** ráfagas de chispas que salen de `at`, caen y se apagan. `period`: cada cuánto hay ráfaga; `burst`: cuánto dura; `chance`: de 0 a 1, cuántas sí ocurren */
export function makeSparks(parent, { uT, uRes }, { at, dir = [0, 1, 0], n = 60, spread = .9, speed = 4, life = .9, period = 2.6, burst = .5, chance = .75, gravity = 9.8, floor = 0, width = .012, px = 1.2, hot = '#ffb45a', core = '#dbe9ff', power = 9, flare = .5, day = false }) {
  const U = { uT, uRes, uO: val(new THREE.Vector3(...at)), uD: val(new THREE.Vector3(...dir).normalize()), uA: val(new THREE.Vector4(spread, speed, life, gravity)), uB: val(new THREE.Vector4(period, burst, chance, floor)), uW: val(new THREE.Vector2(width, px)), uHot: val(new THREE.Color(hot)), uCore: val(new THREE.Color(core)), uP: val(day ? 1 : power), uF: val(flare) }, g = new THREE.Group(); parent.add(g);
  const HEAD = `uniform float uT, uP, uF; uniform vec2 uRes, uW; uniform vec3 uO, uD, uHot, uCore; uniform vec4 uA, uB; ${HASH}`;
  finish(quads(n, 1), new THREE.ShaderMaterial({ ...look(day), uniforms: U, vertexShader: `${HEAD} attribute vec4 aS; varying vec2 u; varying float vE; varying float vK;
    void main(){ u = position.xy; float b = aS.x * uB.y, c = floor( ( uT - b ) / uB.x ), age = uT - b - c * uB.x, s = aS.y * 53. + c * 7.13; vec3 r = h3( s ), q = h3( s + 5.7 ); float life = uA.z * ( .35 + .65 * r.x ), on = step( h1( c * 3.7 + 1.3 ), uB.z );
      vE = age / life; vK = r.y; vec3 v = normalize( uD + ( q * 2. - 1. ) * uA.x ) * uA.y * ( .35 + .65 * r.z ); float e = exp( -1.6 * age ); vec3 p = uO + v * ( 1. - e ) / 1.6 - vec3( 0., .5 * uA.w * age * age, 0. ), w = v * e - vec3( 0., uA.w * age, 0. );
      if( p.y < uB.w ){ float back = uB.w - p.y; p.y = uB.w + .02 + back * .12 * step( back, .7 ); w.y *= -.2; if( back > .7 ) vE = 2.; }
      vec4 a = projectionMatrix * modelViewMatrix * vec4( p, 1. ), z = projectionMatrix * modelViewMatrix * vec4( p - w * .05, 1. ); vec2 d = ( a.xy / a.w - z.xy / z.w ) * uRes; float l = length( d ); d = l > 1e-4 ? d / l : vec2( 1., 0. );
      float t = max( uW.x * uRes.y * projectionMatrix[1][1] / a.w, uW.y ) * ( 1. - .6 * clamp( vE, 0., 1. ) ); vec4 o = mix( z, a, position.y * .5 + .5 ); o.xy += ( vec2( -d.y, d.x ) * position.x + d * position.y ) * t / uRes * o.w; gl_Position = vE < 1. && on > .5 ? o : vec4( 2., 2., 2., 1. ); }`,
    fragmentShader: `${HEAD} varying vec2 u; varying float vE, vK; void main(){ float k = ( 1. - abs( u.x ) ) * ( .4 + .6 * smoothstep( -1., 1., u.y ) ), f = 1. - vE * vE; vec3 c = mix( uCore, uHot, smoothstep( 0., .35, vE + vK * .3 ) ); gl_FragColor = vec4( c * uP * ${day ? '1.' : 'f'}, clamp( k * ${day ? '1.8 * f' : '1.'}, 0., 1. ) ); }` }), g, 6);
  /* destello en el punto de contacto: parpadea mientras dura la ráfaga */
  if (flare) finish(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ ...look(day), uniforms: U, vertexShader: `${HEAD} varying vec2 u; varying float vF; void main(){ u = position.xy; float c = floor( uT / uB.x ), a = uT - c * uB.x, w = uB.y + .12; vF = step( h1( c * 3.7 + 1.3 ), uB.z ) * smoothstep( 0., .03, a ) * ( 1. - smoothstep( w * .7, w, a ) ) * ( .35 + .65 * h1( floor( uT * 26. ) ) ); vec4 p = modelViewMatrix * vec4( uO, 1. ); p.xy += position.xy * uF * ( .6 + .4 * vF ); gl_Position = projectionMatrix * p; }`,
    fragmentShader: `${HEAD} varying vec2 u; varying float vF; void main(){ float r = length( u ), k = pow( max( 1. - r, 0. ), 3. ) + .5 * pow( max( 1. - r, 0. ), 1.2 ) * exp( -26. * min( abs( u.x ), abs( u.y ) ) ); gl_FragColor = vec4( uCore * uP, clamp( k * vF, 0., 1. ) ); }` }), g, 7);
  return g;
}

/** arcos que saltan entre pares de puntos, quebrados y distintos cada vez */
export function makeArcs(parent, { uT, uRes }, pairs, { amp = .35, period = 1.7, on = .42, px = 1.5, color = '#2f7dff', power = 9, day = false } = {}) {
  const N = 14, pos = [], a = [], b = [], idx = []; pairs.forEach(([A, B], k) => { for (let j = 0; j < 2; j++) { const base = pos.length / 3; for (let i = 0; i <= N; i++) for (const s of [-1, 1]) { pos.push(i / N, s, k * 5.3 + j * 2.1 + .7); a.push(...A); b.push(...B); } for (let i = 0; i < N; i++) { const q = base + i * 2; idx.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); } } });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('aA', new THREE.Float32BufferAttribute(a, 3)); g.setAttribute('aB', new THREE.Float32BufferAttribute(b, 3)); g.setIndex(idx);
  return finish(g, new THREE.ShaderMaterial({ ...look(day), uniforms: { uT, uRes, uC: val(new THREE.Color(color).multiplyScalar(day ? 1 : power)), uK: val(new THREE.Vector4(amp, period, on, px)) },
    vertexShader: `${HASH} attribute vec3 aA, aB; uniform float uT; uniform vec2 uRes; uniform vec4 uK; varying float vS, vF; vec3 way( float t, float k, float f ){ float i = floor( t * ${N}. + .5 ); return mix( aA, aB, t ) + ( h3( i * 3.1 + k * 11. + f * 1.7 ) - .5 ) * 2. * uK.x * sin( 3.1416 * t ) + vec3( 0., uK.x * 1.5 * sin( 3.1416 * t ), 0. ); }
      void main(){ float t = position.x, k = position.z, z = uT + k * uK.y * .37, c = floor( z / uK.y ), q = z - c * uK.y, f = floor( uT * 17. ); vS = position.y; vF = step( q, uK.z ) * step( h1( c + k * 9.1 ), .8 ) * ( .45 + .55 * h1( f + k ) );
        vec4 p = projectionMatrix * modelViewMatrix * vec4( way( t, k, f ), 1. ), n = projectionMatrix * modelViewMatrix * vec4( way( min( t + ${(1 / N).toFixed(4)}, 1. ), k, f ) + ( aB - aA ) * .001, 1. ); vec2 d = ( n.xy / n.w - p.xy / p.w ) * uRes; float l = length( d ); d = l > 1e-4 ? d / l : vec2( 1., 0. ); p.xy += vec2( -d.y, d.x ) * position.y * uK.w * ( 1. + fract( k ) ) / uRes * p.w; gl_Position = vF > .01 ? p : vec4( 2., 2., 2., 1. ); }`,
    fragmentShader: 'uniform vec3 uC; varying float vS, vF; void main(){ gl_FragColor = vec4( uC, vF * ( 1. - vS * vS * .7 ) ); }' }), parent, 6);
}

/** ondas de radio: líneas finas y tenues que se abren a los dos lados de `at`, con pausa entre una y otra */
export function makeWaves(parent, { uT }, { at, size = 2.6, color = '#7d8fbd', alpha = .5 }) {
  return finish(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ ...look(true), uniforms: { uT, uO: val(new THREE.Vector3(...at)), uC: val(new THREE.Color(color)), uS: val(size), uA: val(alpha) },
    vertexShader: 'uniform vec3 uO; uniform float uS; varying vec2 u; void main(){ u = position.xy; vec4 p = modelViewMatrix * vec4( uO, 1. ); p.xy += position.xy * uS; gl_Position = projectionMatrix * p; }',
    fragmentShader: `uniform float uT, uA; uniform vec3 uC; varying vec2 u; void main(){ float r = length( u ), a = abs( u.x ) / max( r, 1e-4 ), side = smoothstep( .80, .93, a ), px = max( fwidth( r ), 1e-4 ), k = 0.; for( int i = 0; i < 3; i ++ ){ float f = fract( uT * .26 + float( i ) * .13 ), R = mix( .26, 1., f ); k += ( 1. - smoothstep( px * .45, px * 1.25, abs( r - R ) ) ) * smoothstep( 0., .12, f ) * pow( 1. - f, 1.4 ); } gl_FragColor = vec4( uC, clamp( k, 0., 1. ) * side * uA ); }` }), parent, 5);
}

/** polen a contraluz: granitos tibios que viajan juntos con la brisa, a ras del zacate y del agua. Brillan más hacia el sol y se apagan cerca de la cámara, para que ninguno se vea como una bola */
export function makePollen(parent, { uT, uRes }, { at, size, n = 200, color = '#ffe7ad', sun }) {
  return finish(quads(n, 3), new THREE.ShaderMaterial({ ...look(false), uniforms: { uT, uRes, uSun: sun, uO: val(new THREE.Vector3(...at)), uB: val(new THREE.Vector3(...size)), uC: val(new THREE.Color(color)) },
    vertexShader: `attribute vec4 aS; uniform float uT; uniform vec2 uRes; uniform vec3 uO, uB, uSun; varying vec2 u; varying float vA; void main(){ u = position.xy; float gust = uT * .75 + sin( uT * .37 ) * .7 + sin( uT * .83 + aS.z * 3. ) * .22; vec3 s = vec3( aS.x, aS.y * aS.y, aS.z ), q = fract( s + vec3( gust * ( .8 + .4 * aS.w ), 0., gust * .22 ) / uB ); vec3 e = smoothstep( 0., .1, q ) * smoothstep( 1., .9, q ); e.y = 1. - smoothstep( .75, 1., q.y );
      vec3 p = uO + ( q - .5 ) * uB; p.y += ( sin( uT * .9 + aS.w * 40. + q.x * 9. ) + .5 * sin( uT * 1.7 + aS.x * 60. ) ) * .22; p.x += sin( uT * 1.3 + aS.y * 50. ) * .1; vec4 v = modelViewMatrix * vec4( p, 1. ); float far = -v.z, near = smoothstep( 7., 15., far ) * ( 1. - smoothstep( 44., 62., far ) ), back = pow( max( dot( normalize( p - cameraPosition ), uSun ) * .5 + .5, 0. ), 2. ); vA = e.x * e.y * e.z * near * ( .3 + .9 * back ) * ( .45 + .55 * sin( uT * ( 1.1 + aS.w * 1.4 ) + aS.z * 60. ) * .9 );
      vec4 c = projectionMatrix * v; float t = clamp( ( .024 + .03 * aS.w * aS.w ) * uRes.y * projectionMatrix[1][1] / c.w, 1., uRes.y * .0042 ); c.xy += position.xy * t * 2. / uRes * c.w; gl_Position = c; }`,
    fragmentShader: 'uniform vec3 uC; varying vec2 u; varying float vA; void main(){ float r = dot( u, u ), k = exp( -r * 5. ) * 2.1 + .35 * max( 1. - r, 0. ) * exp( -r * 1.5 ); gl_FragColor = vec4( uC * 2.6, k * max( vA, 0. ) * step( r, 1. ) ); }' }), parent, 4);
}
