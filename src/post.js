/* Imagen final: HDR con MSAA → oclusión + luz volumétrica → perspectiva aérea → bloom → tono y color. */
import * as THREE from 'three';

const tri = new THREE.BufferGeometry(); tri.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
const VS = 'varying vec2 vUv; void main(){ vUv = position.xy * .5 + .5; gl_Position = vec4( position.xy, 0., 1. ); }', LAMPS = 14;
const pass = (uniforms, fragmentShader, extra = {}) => { const m = new THREE.Mesh(tri, new THREE.ShaderMaterial({ uniforms, vertexShader: VS, fragmentShader, depthTest: false, depthWrite: false, ...extra })); m.frustumCulled = false; const s = new THREE.Scene(); s.add(m); return { s, u: uniforms, m: m.material }; };
const DEPTH = `uniform sampler2D tDepth; uniform mat4 uPI; vec3 viewAt( vec2 uv ){ float d = texture2D( tDepth, uv ).x; vec4 p = uPI * vec4( uv * 2. - 1., d * 2. - 1., 1. ); return p.xyz / p.w; }
  float ign( vec2 p ){ return fract( 52.9829189 * fract( dot( p, vec2( .06711056, .00583715 ) ) ) ); }`;

export function makePost(renderer, tier) {
  const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), H = THREE.HalfFloatType, rt = (o = {}) => new THREE.WebGLRenderTarget(4, 4, { type: H, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, ...o }), val = v => ({ value: v });
  const scene = rt({ depthBuffer: true, samples: tier.msaa }); scene.depthTexture = new THREE.DepthTexture(4, 4, THREE.UnsignedIntType);
  const half = rt(), blur = rt(), comp = rt(), N = tier.lite ? 5 : 6, down = [...Array(N)].map(() => rt()), up = [...Array(N - 1)].map(() => rt());
  const shared = { tDepth: val(scene.depthTexture), uPI: val(new THREE.Matrix4()), uVI: val(new THREE.Matrix4()) };

  const light = pass({ ...shared, tCol: val(scene.texture), uRes: val(new THREE.Vector2()), uP: val(new THREE.Vector2()), uSh: val(new THREE.Vector2()), uT: val(0), uAO: val(1), tShadow: val(null), uSM: val(new THREE.Matrix4()), uHas: val(0), uSunDir: val(new THREE.Vector3(0, 1, 0)), uSunCol: val(new THREE.Color()), uVol: val(.5), uFar: val(120), uLamp: val([...Array(LAMPS)].map(() => new THREE.Vector4())), uLampC: val([...Array(LAMPS)].map(() => new THREE.Vector3())) },
    `precision highp sampler2DShadow; varying vec2 vUv; ${DEPTH} uniform mat4 uVI, uSM; uniform vec2 uRes, uP, uSh; uniform float uT, uAO, uVol, uFar, uHas; uniform sampler2D tCol; uniform sampler2DShadow tShadow; uniform vec3 uSunDir, uSunCol; uniform vec4 uLamp[ ${LAMPS} ]; uniform vec3 uLampC[ ${LAMPS} ];
    void main(){
      vec3 p = viewAt( vUv ); float n = ign( gl_FragCoord.xy ), z = -p.z; float ao = 1.;
      if( z < 380. ){ vec3 N = normalize( cross( dFdx( p ), dFdy( p ) ) ); float R = mix( .55, 2.6, smoothstep( 4., 90., z ) ), occ = 0.; vec2 s = R * uP / z * .5; s = min( s, vec2( .12 ) );
        for( int i = 0; i < ${tier.lite ? 6 : 11}; i ++ ){ float f = ( float( i ) + .5 ) / ${tier.lite ? '6.' : '11.'}, a = ( float( i ) + n ) * 2.399963; vec3 q = viewAt( vUv + vec2( cos( a ), sin( a ) ) * sqrt( f ) * s ) - p; float l = length( q ); occ += max( 0., dot( N, q ) / max( l, 1e-3 ) - .09 ) * smoothstep( R * 1.7, R * .4, l ); }
        ao = 1. - clamp( occ / ${tier.lite ? '6.' : '11.'} * 2.1, 0., 1. ) * uAO * ( 1. - smoothstep( 220., 380., z ) ); }
      vec3 gi = vec3( 0. );
      ${tier.lite ? '' : `if( z < 160. ){ vec3 N = normalize( cross( dFdx( p ), dFdy( p ) ) ), S = normalize( ( vec4( uSunDir, 0. ) * uVI ).xyz );
        // luz que rebota de lo que está cerca: el color de una pared o del zacate tiñe lo de al lado
        float R = mix( 2.2, 9., smoothstep( 4., 90., z ) ); vec2 s = min( R * uP / z * .5, vec2( .22 ) ); for( int i = 0; i < 12; i ++ ){ float a = ( float( i ) + n ) * 2.399963, f = ( float( i ) + .5 ) / 12.; vec2 u = vUv + vec2( cos( a ), sin( a ) ) * sqrt( f ) * s; if( u.x < 0. || u.y < 0. || u.x > 1. || u.y > 1. ) continue; vec3 q = viewAt( u ) - p; float l = length( q ); gi += min( texture2D( tCol, u ).rgb, vec3( 3. ) ) * max( 0., dot( N, q ) / max( l, 1e-3 ) - .05 ) * smoothstep( R * 1.6, R * .2, l ); }
        vec3 own = texture2D( tCol, vUv ).rgb; gi *= own / ( max( own.r, max( own.g, own.b ) ) + .30 ) * .11;
        // sombra de contacto: un rayo corto hacia el sol alcanza lo que la rejilla de sombras no ve
        float sl = dot( uSunCol, vec3( .33 ) ); if( sl > .4 && dot( N, S ) > .04 && z < 90. ){ float len = .22 + z * .022, hit = 0.; for( int i = 0; i < 9; i ++ ){ vec3 q = p + N * z * .0016 + S * len * ( float( i ) + .3 + n * .7 ) / 9.; vec2 u = vec2( q.x * uP.x, q.y * uP.y ) / -q.z; u = ( u - vec2( uSh.x, uSh.y ) ) * .5 + .5; if( u.x < 0. || u.y < 0. || u.x > 1. || u.y > 1. ) break; float e = viewAt( u ).z - q.z; if( e > .012 * z * .25 && e < len * .7 ){ hit = 1. - float( i ) / 11.; break; } } ao *= 1. - .42 * hit * smoothstep( .4, 1.6, sl ) * ( 1. - smoothstep( 60., 90., z ) ); } }`}
      vec3 ro = uVI[3].xyz, wp = ( uVI * vec4( p, 1. ) ).xyz, rd = wp - ro; float D = length( rd ); rd /= D; vec3 vol = vec3( 0. );
      if( uHas > .5 && uVol > .001 ){ float L = min( D, uFar ), dt = L / ${tier.lite ? '9.' : '20.'}, t = dt * n, acc = 0.; float g = .62, c = dot( rd, uSunDir ), ph = .28 + ( 1. - g * g ) / pow( 1. + g * g - 2. * g * c, 1.5 ) * .22;
        for( int i = 0; i < ${tier.lite ? 9 : 20}; i ++ ){ vec3 q = ro + rd * t; vec4 s = uSM * vec4( q, 1. ); vec3 k = s.xyz / s.w; float lit = all( greaterThan( k, vec3( .502, .004, 0. ) ) ) && all( lessThan( k, vec3( .996, .996, 1. ) ) ) ? texture( tShadow, k ) : 1.; acc += lit * exp( -max( q.y, 0. ) * .035 ); t += dt; }
        vol += uSunCol * acc * dt * ph * uVol * .0006; }
      for( int i = 0; i < ${LAMPS}; i ++ ){ vec4 l = uLamp[ i ]; if( l.w <= 0. ) continue; vec3 q = ro - l.xyz; float b = dot( rd, q ), c2 = dot( q, q ), s = 1. / sqrt( max( c2 - b * b, .012 ) ); vol += uLampC[ i ] * l.w * s * ( atan( ( D + b ) * s ) - atan( b * s ) ); }
      gl_FragColor = vec4( vol + gi, ao ); }`);
  const soft = pass({ ...shared, t: val(half.texture), uPx: val(new THREE.Vector2()) }, `varying vec2 vUv; ${DEPTH} uniform sampler2D t; uniform vec2 uPx; void main(){ float z = viewAt( vUv ).z, W = 0.; vec4 s = vec4( 0. ); for( int x = -2; x <= 2; x ++ ) for( int y = -2; y <= 2; y ++ ){ vec2 u = vUv + vec2( x, y ) * uPx; float w = 1. / ( 1. + abs( viewAt( u ).z - z ) * 6. / max( -z * .06, .25 ) ); s += texture2D( t, u ) * w; W += w; } gl_FragColor = s / W; }`);
  const mix = pass({ ...shared, t: val(scene.texture), tL: val(blur.texture), uFog: val(new THREE.Color()), uGlow: val(new THREE.Color()), uSunDir: light.u.uSunDir, uDens: val(.0011), uFall: val(.012) },
    `varying vec2 vUv; ${DEPTH} uniform mat4 uVI; uniform sampler2D t, tL; uniform vec3 uFog, uGlow, uSunDir; uniform float uDens, uFall;
    void main(){ vec3 c = texture2D( t, vUv ).rgb; vec4 l = texture2D( tL, vUv ); float d = texture2D( tDepth, vUv ).x; vec3 p = viewAt( vUv ), ro = uVI[3].xyz, rd = ( uVI * vec4( normalize( p ), 0. ) ).xyz; float D = length( p );
      c *= mix( l.a, 1., smoothstep( 1.2, 3., max( c.r, max( c.g, c.b ) ) ) );
      if( d < .99999 ){ float k = rd.y * uFall, od = uDens * exp( -max( ro.y, 0. ) * uFall ) * ( abs( k ) > 1e-4 ? ( 1. - exp( -D * k ) ) / k : D ); float s = pow( max( dot( rd, uSunDir ), 0. ), 6. ); c = mix( c, uFog + uGlow * s, 1. - exp( -max( od, 0. ) ) ); }
      c = min( max( c + l.rgb, vec3( 0. ) ), vec3( 60. ) ); gl_FragColor = vec4( c.r + c.g + c.b >= 0. ? c : vec3( 0. ), 1. ); }`);
  const dn = pass({ t: val(null), uPx: val(new THREE.Vector2()), uFirst: val(0) }, `varying vec2 vUv; uniform sampler2D t; uniform vec2 uPx; uniform float uFirst; vec3 s( float x, float y ){ return texture2D( t, vUv + vec2( x, y ) * uPx ).rgb; }
    vec3 k( vec3 c ){ float b = max( c.r, max( c.g, c.b ) ); return c * mix( 1., max( b - 1.15, 0. ) / max( b, 1e-3 ), uFirst ); }
    void main(){ vec3 a = k( s( 0., 0. ) ) * .125 + ( k( s( -1., -1. ) ) + k( s( 1., -1. ) ) + k( s( -1., 1. ) ) + k( s( 1., 1. ) ) ) * .125 + ( k( s( -2., 0. ) ) + k( s( 2., 0. ) ) + k( s( 0., -2. ) ) + k( s( 0., 2. ) ) ) * .0625 + ( k( s( -2., -2. ) ) + k( s( 2., -2. ) ) + k( s( -2., 2. ) ) + k( s( 2., 2. ) ) ) * .03125; gl_FragColor = vec4( min( a, vec3( 24. ) ), 1. ); }`);
  const us = pass({ t: val(null), tB: val(null), uPx: val(new THREE.Vector2()), uK: val(.8) }, `varying vec2 vUv; uniform sampler2D t, tB; uniform vec2 uPx; uniform float uK; vec3 s( float x, float y ){ return texture2D( t, vUv + vec2( x, y ) * uPx ).rgb; } void main(){ vec3 a = s( 0., 0. ) * .25 + ( s( -1., 0. ) + s( 1., 0. ) + s( 0., -1. ) + s( 0., 1. ) ) * .125 + ( s( -1., -1. ) + s( 1., -1. ) + s( -1., 1. ) + s( 1., 1. ) ) * .0625; gl_FragColor = vec4( texture2D( tB, vUv ).rgb + a * uK, 1. ); }`);
  const out = pass({ t: val(comp.texture), tB: val(up[0].texture), uBloom: val(.16), toneMappingExposure: val(1), uLift: val(new THREE.Vector3()), uGain: val(new THREE.Vector3(1, 1, 1)), uSat: val(1.15), uCon: val(1.08), uVig: val(.25), uT: val(0), uPx: val(new THREE.Vector2()), uSharp: val(0) },
    `varying vec2 vUv; uniform sampler2D t, tB; uniform float uBloom, uSat, uCon, uVig, uT; uniform vec3 uLift, uGain; uniform vec2 uPx; uniform float uSharp;
    #include <tonemapping_pars_fragment>
    float ign( vec2 p ){ return fract( 52.9829189 * fract( dot( p, vec2( .06711056, .00583715 ) ) ) ); }
    void main(){ vec3 c = texture2D( t, vUv ).rgb;
      if( uSharp > .01 ){ vec3 a = texture2D( t, vUv + vec2( uPx.x, 0. ) ).rgb, b = texture2D( t, vUv - vec2( uPx.x, 0. ) ).rgb, d = texture2D( t, vUv + vec2( 0., uPx.y ) ).rgb, e = texture2D( t, vUv - vec2( 0., uPx.y ) ).rgb; vec3 lo = min( c, min( min( a, b ), min( d, e ) ) ), hi = max( c, max( max( a, b ), max( d, e ) ) ); c = clamp( c + ( c - ( a + b + d + e ) * .25 ) * uSharp, mix( lo, c, .35 ), mix( hi, c, .35 ) ); }
      c += texture2D( tB, vUv ).rgb * uBloom; vec2 q = vUv - .5; c *= 1. - uVig * smoothstep( .15, .75, dot( q, q ) * 1.6 ); c = AgXToneMapping( c );
      c = pow( max( c, 0. ), vec3( 1. / 2.2 ) ); c = c * uGain + uLift * ( 1. - c ); c = ( c - .5 ) * uCon + .5; float l = dot( c, vec3( .2126, .7152, .0722 ) ); c = mix( vec3( l ), c, uSat ); c = pow( clamp( c, 0., 1. ), vec3( 2.2 ) );
      gl_FragColor = vec4( c, 1. );
      #include <colorspace_fragment>
      gl_FragColor.rgb += ( ign( gl_FragCoord.xy + fract( uT ) * 60. ) - .5 ) / 160.; }`, { toneMapped: false });

  let W = 0, HH = 0; const px = new THREE.Vector2();
  const size = (w, h) => {
    if (w === W && h === HH) return; W = w; HH = h; scene.setSize(w, h); comp.setSize(w, h); const a = Math.max(2, w >> 1), b = Math.max(2, h >> 1); half.setSize(a, b); blur.setSize(a, b); light.u.uRes.value.set(a, b); soft.u.uPx.value.set(1 / a, 1 / b);
    down.forEach((r, i) => r.setSize(Math.max(2, w >> (i + 1)), Math.max(2, h >> (i + 1)))); up.forEach((r, i) => r.setSize(down[i].width, down[i].height));
  };
  const go = (p, target) => { renderer.setRenderTarget(target); renderer.render(p.s, cam); };
  const render = (world, camera, sun) => {
    renderer.setRenderTarget(scene); renderer.clear(); renderer.render(world, camera);
    shared.uPI.value.copy(camera.projectionMatrixInverse); shared.uVI.value.copy(camera.matrixWorld); light.u.uP.value.set(camera.projectionMatrix.elements[0], camera.projectionMatrix.elements[5]); light.u.uSh.value.set(camera.projectionMatrix.elements[8], camera.projectionMatrix.elements[9]);
    const map = sun.shadow.map; light.u.uHas.value = map?.depthTexture ? 1 : 0; if (map?.depthTexture) { light.u.tShadow.value = map.depthTexture; light.u.uSM.value.copy(sun.shadow.getMatrix(1)); }
    
    go(light, half); go(soft, blur); go(mix, comp);
    down.forEach((r, i) => { const s = i ? down[i - 1] : comp; dn.u.t.value = s.texture; dn.u.uPx.value.set(1 / s.width, 1 / s.height); dn.u.uFirst.value = i ? 0 : 1; go(dn, r); });
    for (let i = N - 2; i >= 0; i--) { const s = i === N - 2 ? down[N - 1] : up[i + 1]; us.u.t.value = s.texture; us.u.tB.value = down[i].texture; us.u.uPx.value.set(1 / s.width, 1 / s.height); go(us, up[i]); }
    go(out, null);
  };
  const compile = () => [light, soft, mix, dn, us, out].map(p => { renderer.setRenderTarget(p === out ? null : half); const w = renderer.compileAsync(p.s, cam); renderer.setRenderTarget(null); return w; });
  return { size, render, compile, light: light.u, mix: mix.u, out: out.u, LAMPS, target: scene };
}
