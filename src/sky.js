/* Cielo: gradiente atmosférico, nubes con luz del sol, estrellas y luna. También ilumina la escena (mapa de entorno). */
import * as THREE from 'three';

export function makeSky(renderer, noise) {
  const c = h => ({ value: new THREE.Color(h) }), U = { uTop: c('#fff'), uHor: c('#fff'), uLow: c('#444'), uSun: c('#fff'), uDir: { value: new THREE.Vector3(0, 1, 0) }, uDisc: { value: 1 }, uStar: { value: 0 }, uCloud: { value: .5 }, uT: { value: 0 }, tN: { value: noise } };
  const make = env => new THREE.Mesh(new THREE.SphereGeometry(1600, 40, 28), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: U,
    vertexShader: 'varying vec3 d; void main(){ d = position; vec4 p = projectionMatrix * vec4( mat3( modelViewMatrix ) * position, 1. ); gl_Position = p.xyww; gl_Position.z = p.w * .999999; }',
    fragmentShader: `varying vec3 d; uniform vec3 uTop, uHor, uLow, uSun, uDir; uniform float uDisc, uStar, uCloud, uT; uniform sampler2D tN; float h( vec3 p ){ return fract( sin( dot( p, vec3( 12.99, 78.23, 37.72 ) ) ) * 43758.5453 ); }
      void main(){ vec3 n = normalize( d ); float y = n.y, s = max( dot( n, uDir ), 0. ); vec3 c = mix( uHor, uTop, pow( smoothstep( -.02, .75, y ), .58 ) );
        c += uSun * ( pow( s, 5. ) * .10 + pow( s, 40. ) * .22 ) * ( .35 + .65 * exp( -max( y, 0. ) * 5. ) );
        ${env ? '' : `vec3 g = n * 210., i = floor( g ); float st = step( .9972, h( i ) ) * smoothstep( .42, .05, length( fract( g ) - .5 ) ) * smoothstep( .03, .3, y ); c += st * uStar * ( .5 + 2. * h( i + 3. ) );
        c += uSun * uDisc * ( smoothstep( .99955, .99975, s ) * 26. + pow( s, 900. ) * 1.2 );
        if( y > .015 && uCloud > .01 ){ vec2 q = n.xz / ( y + .11 ) * .17 + uT * .0011; vec3 a = texture2D( tN, q ).rgb, b = texture2D( tN, q * 2.7 + .3 - uT * .0009 ).rgb; float m = a.r * .62 + a.g * .16 + b.b * .22, k = smoothstep( .56, .84, m + ( uCloud - .5 ) * .3 ) * smoothstep( .015, .16, y ), in2 = texture2D( tN, q + uDir.xz * .035 ).r; vec3 cl = mix( uHor * 1.02 + uSun * .16, uTop * .7 + uHor * .3, clamp( ( m - in2 * .62 ) * 1.4, 0., 1. ) * .6 ) + uSun * pow( s, 7. ) * .5 * ( 1. - k * .6 ); c = mix( c, cl, k * .8 ); }`}
        c = mix( c, uLow, smoothstep( .0, -.12, y ) * ${env ? '1.' : '.0'} ); gl_FragColor = vec4( c, 1. ); }` }));
  const mesh = make(false); mesh.renderOrder = -10; mesh.frustumCulled = false;
  const scene = new THREE.Scene(), dome = make(true); scene.add(dome); const pm = new THREE.PMREMGenerator(renderer); 
  const bake = () => { return pm.fromScene(scene, 0, .1, 4000).texture; };
  return { mesh, U, bake };
}
