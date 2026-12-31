/* Alumbrado del pueblo. Cada farol y cada porche ilumina de verdad lo que tiene cerca (paredes, calle, zacate, carros y personas).
   En vez de luces sueltas de three.js, que cuestan por cada una y obligan a encender solo las cercanas, el sombreado calcula aquí las
   que tocan a cada punto: los faroles van cada 26 m y las casas cada 13.2 m, así que basta mirar las dos vecinas. */
import * as THREE from 'three';
import { G, STREET } from './kit.js';

export const CELL = { x0: 405, w: 13.2, n: 12 }, ROWS = 4;
export const FOCOS = 3, town = { state: new Float32Array(4), porch: new Float32Array((CELL.n * ROWS + 1) * 4), foco: new Float32Array(FOCOS * 12) };      // state: encendido, fuerza de faroles, fuerza de porches, si hay focos encendidos · porch: x, z, x de la casa, si tiene luz · foco: posición y fuerza; dirección y coseno del borde; color y coseno del centro

/** a qué hora enciende lo que está en `x`: la luz avanza por la calle en el sentido del recorrido y sube suave, sin parpadeos */
export const ON = 'float townOn( float x, float lit ){ float a = .12 + .36 * clamp( ( x - 400. ) / 170., 0., 1. ) + .09 * fract( x * .1373 ); return smoothstep( a, a + .22, lit ); }';
const F = v => Number(v).toFixed(3), HEAD = `uniform vec4 uTown; uniform vec4 uPorch[ ${CELL.n * ROWS + 1} ]; uniform vec4 uFoco[ ${FOCOS * 3} ]; ${ON}
  vec4 focus( vec3 p, int i ){ vec4 a = uFoco[ i * 3 ], b = uFoco[ i * 3 + 1 ]; if( a.w <= 0. ) return vec4( 0. ); vec3 L = a.xyz - p; float d = length( L ), w = clamp( 1. - pow( d / 80., 4. ), 0., 1. ); L /= d; return vec4( L, a.w * smoothstep( b.w, uFoco[ i * 3 + 2 ].w, -dot( L, b.xyz ) ) * w * w * pow( max( d, .5 ), -1.8 ) ); }
  bool inTown( vec3 p ){ return uTown.x > .02 && p.x > 326. && p.x < 625. && p.z > -96. && p.z < 46.; }
  vec4 streetLamp( vec3 p, int i ){ float k = floor( ( p.x - ${F(STREET.x0)} ) / ${F(STREET.step)} ) + float( i ); if( k < 0. || k > ${F(STREET.n - 1)} || k == ${F(STREET.skip)} ) return vec4( 0. ); float x = ${F(STREET.x0)} + k * ${F(STREET.step)}; vec3 L = vec3( x, ${F(STREET.y)}, ${F(STREET.z)} ) - p; float d2 = dot( L, L ), w = clamp( 1. - d2 / 1100., 0., 1. ); L /= sqrt( d2 ); return vec4( L, townOn( x, uTown.x ) * uTown.y * smoothstep( .0, .42, L.y ) * w * w / ( d2 + 2. ) ); }
  vec4 porchLamp( vec3 p, int i ){ int k; if( i == 2 ) k = ${CELL.n * ROWS}; else { int r = p.z > -21.3 ? 0 : p.z > -41.5 ? 1 : p.z > -64. ? 2 : 3, c = int( floor( ( p.x - ${F(CELL.x0 + 1)} ) / ${F(CELL.w)} ) ) + i; if( c < 0 || c > ${CELL.n - 1} ) return vec4( 0. ); k = r * ${CELL.n} + c; } vec4 q = uPorch[ k ]; if( q.w < .5 ) return vec4( 0. ); vec3 L = vec3( q.x, ${F(G + 2.5)}, q.y ) - p; float d2 = dot( L, L ), w = clamp( 1. - d2 / 90., 0., 1. ); L /= sqrt( d2 ); return vec4( L, townOn( q.z + 4., uTown.x ) * uTown.z * w * w / ( d2 + .7 ) ); }
  const vec3 LAMP = vec3( 1., .76, .50 ), PORCH = vec3( 1., .66, .36 );`;
/** para las plantas de lámina: cuánta luz del pueblo les llega */
export const TOWN_DIFFUSE = HEAD + ` vec3 townLight( vec3 p ){ vec3 c = vec3( 0. ); if( uTown.w > .5 ) for( int i = 0; i < ${FOCOS}; i ++ ) c += uFoco[ i * 3 + 2 ].rgb * focus( p, i ).w * .6; if( ! inTown( p ) ) return c; for( int i = 0; i < 2; i ++ ) c += LAMP * streetLamp( p, i ).w; for( int i = 0; i < 2; i ++ ) c += PORCH * porchLamp( p, i ).w; return c; }`;
export const townUniforms = { uTown: { value: town.state }, uPorch: { value: town.porch }, uFoco: { value: town.foco } };

/* se agrega una sola vez al sombreado de todos los materiales PBR; los arreglos se comparten, así un cambio llega a todos */
Object.assign(THREE.ShaderLib.physical.uniforms, townUniforms); Object.assign(THREE.ShaderLib.standard.uniforms, townUniforms);
THREE.ShaderChunk.lights_physical_pars_fragment += '\n' + HEAD;
/* los focos de la noche están siempre en la escena, de día con intensidad cero: así hay un solo juego de sombreadores que compilar. Donde un foco no llega, no se calcula */
{ const s = THREE.ShaderChunk.lights_fragment_begin, i = s.indexOf('#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )'), j = s.indexOf('RE_Direct( directLight,', i); if (i > 0 && j > 0) THREE.ShaderChunk.lights_fragment_begin = s.slice(0, j) + 'if ( directLight.visible ) ' + s.slice(j); }
THREE.ShaderChunk.lights_fragment_end = `
  #ifdef RE_Direct
  { vec3 wp = cameraPosition + ( vec4( - vViewPosition, 0. ) * viewMatrix ).xyz; bool near = inTown( wp ); if( near || uTown.w > .5 ) for( int i = 0; i < ${5 + FOCOS}; i ++ ){ vec4 q = i > 4 ? focus( wp, i - 5 ) : ! near ? vec4( 0. ) : i < 2 ? streetLamp( wp, i ) : porchLamp( wp, i - 2 ); if( q.w < .0004 ) continue;
      directLight.color = ( i > 4 ? uFoco[ ( i - 5 ) * 3 + 2 ].rgb : i < 2 ? LAMP : PORCH ) * q.w; directLight.direction = normalize( ( viewMatrix * vec4( q.xyz, 0. ) ).xyz ); directLight.visible = true; RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight ); } }
  #endif
` + THREE.ShaderChunk.lights_fragment_end;
