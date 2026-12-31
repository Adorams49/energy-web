/* Cielo: gradiente atmosférico, cúmulos ya calculados (tools/nubes.html), estrellas y luna. También ilumina la escena (mapa de entorno). */
import * as THREE from 'three';

export function makeSky(renderer, noise, clouds) {
  const c = h => ({ value: new THREE.Color(h) }), U = { uTop: c('#fff'), uHor: c('#fff'), uLow: c('#444'), uSun: c('#fff'), uDusk: c('#000'), uDir: { value: new THREE.Vector3(0, 1, 0) }, uDisc: { value: 1 }, uStar: { value: 0 }, uCloud: { value: .5 }, uT: { value: 0 }, tN: { value: noise }, tC: { value: clouds } };
  const make = env => new THREE.Mesh(new THREE.SphereGeometry(1600, 40, 28), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: U,
    vertexShader: 'varying vec3 d; void main(){ d = position; vec4 p = projectionMatrix * vec4( mat3( modelViewMatrix ) * position, 1. ); gl_Position = p.xyww; gl_Position.z = p.w * .999999; }',
    fragmentShader: `varying vec3 d; uniform vec3 uTop, uHor, uLow, uSun, uDir, uDusk; uniform float uDisc, uStar, uCloud, uT; uniform sampler2D tN, tC; float h( vec3 p ){ return fract( sin( dot( p, vec3( 12.99, 78.23, 37.72 ) ) ) * 43758.5453 ); }
      void main(){ vec3 n = normalize( d ); float y = n.y, s = max( dot( n, uDir ), 0. ); vec3 c = mix( uHor, uTop, pow( smoothstep( -.02, .75, y ), .58 ) );
        c += uDusk * pow( max( dot( normalize( n.xz + 1e-5 ), normalize( uDir.xz + 1e-5 ) ) * .5 + .5, 0. ), 3. ) * exp( -max( y, 0. ) * 4.2 );
        c += uSun * ( pow( s, 5. ) * .10 + pow( s, 40. ) * .22 ) * ( .35 + .65 * exp( -max( y, 0. ) * 5. ) );
        ${env ? '' : `vec3 g = n * 210., i = floor( g ); float st = step( .9972, h( i ) ) * smoothstep( .42, .05, length( fract( g ) - .5 ) ) * smoothstep( .03, .3, y ); c += st * uStar * ( .5 + 2. * h( i + 3. ) );
        c += uSun * uDisc * ( smoothstep( .99955, .99975, s ) * 26. + pow( s, 900. ) * 1.2 );
        if( y > .005 && uCloud > .01 ){ vec2 q = n.xz / ( 1. + y ); q.y = -abs( q.y ); vec2 t = vec2( atan( abs( n.z ), -n.x ) / 3.14159265, pow( asin( y ) / 1.3, .66667 ) ), e = ( texture2D( tN, t * vec2( 9., 3.4 ) + uT * .0011 ).rg - .5 ) * vec2( .0016, .0045 ); t += e; t.x = .5 + ( t.x - .5 ) * .985 + sin( uT * .011 ) * .006; t = clamp( t, vec2( .0005 ), vec2( .9995 ) );
          float L = texture2D( tC, vec2( t.x, clamp( t.y, .002, .998 ) * .5 + .5 ) ).r, A = smoothstep( .03, .80, texture2D( tC, vec2( t.x, clamp( t.y, .002, .998 ) * .5 ) ).r ) * uCloud; vec3 amb = uHor * .72 + uTop * .30, cl = mix( amb * .70, amb * .80 + uSun * .46, smoothstep( .24, .80, L ) ) + uDusk * .55 * smoothstep( .3, .9, L ) + uSun * pow( s, 7. ) * .45 * ( 1. - A * .5 ); cl = mix( cl, uHor, .42 * exp( -y * 11. ) );
          float ci = texture2D( tN, vec2( q.x * .9 + q.y * .5, q.y * 2.6 ) + uT * .0004 ).r * .6 + texture2D( tN, q * 3.1 ).g * .4; c = mix( c, amb + uSun * .16, smoothstep( .52, .86, ci ) * .34 * smoothstep( .10, .45, y ) * uCloud ); c = mix( c, cl, A ); }`}
        c = mix( c, uLow, smoothstep( .0, -.12, y ) * ${env ? '1.' : '.0'} ); gl_FragColor = vec4( c, 1. ); }` }));
  const mesh = make(false); mesh.renderOrder = -10; mesh.frustumCulled = false;
  const scene = new THREE.Scene(), dome = make(true); scene.add(dome); const pm = new THREE.PMREMGenerator(renderer); 
  const bake = () => { return pm.fromScene(scene, 0, .1, 4000).texture; };
  /** mezcla dos mapas de entorno en uno solo, cara por cara y nivel por nivel de rugosidad */
  let rt = null; const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, blending: THREE.NoBlending, uniforms: { a: { value: null }, b: { value: null }, k: { value: 0 }, f: { value: 0 }, l: { value: 0 } }, vertexShader: 'varying vec2 u; void main(){ u = position.xy; gl_Position = vec4( position.xy, 0., 1. ); }',
    fragmentShader: 'varying vec2 u; uniform samplerCube a, b; uniform float k, l; uniform int f; void main(){ vec3 d = f == 0 ? vec3( 1., -u.y, -u.x ) : f == 1 ? vec3( -1., -u.y, u.x ) : f == 2 ? vec3( u.x, 1., u.y ) : f == 3 ? vec3( u.x, -1., -u.y ) : f == 4 ? vec3( u.x, -u.y, 1. ) : vec3( -u.x, -u.y, -1. ); gl_FragColor = mix( textureLod( a, d, l ), textureLod( b, d, l ), k ); }' })), flat = new THREE.Scene(), eye = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); quad.frustumCulled = false; flat.add(quad);
  const blend = (a, b, k) => {
    if (!rt) { rt = new THREE.WebGLCubeRenderTarget(a.mipmaps[0].width, { type: THREE.HalfFloatType, minFilter: THREE.LinearMipmapLinearFilter, generateMipmaps: false, depthBuffer: false }); rt.texture.mipmaps = a.mipmaps.map(m => ({ ...m })); rt.texture.isPMREMTexture = true; }
    const m = quad.material.uniforms; m.a.value = a; m.b.value = b; m.k.value = k; rt.texture.mipmaps.forEach((q, l) => { m.l.value = l; rt.viewport.set(0, 0, q.width, q.width); for (let f = 0; f < 6; f++) { m.f.value = f; renderer.setRenderTarget(rt, f, l); renderer.render(flat, eye); } }); renderer.setRenderTarget(null); return rt.texture;
  };
  return { mesh, U, bake, blend };
}
