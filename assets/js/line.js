var vd=0,Hl=1,_d=2;var qs=1,yd=2,Pr=3,Ii=0,En=1,jt=2,yi=0,xs=1,Jn=2,Gl=3,Vl=4,Md=5;var Xs=100,Sd=101,wd=102,Ed=103,Td=104,Ad=200,Rd=201,Cd=202,Pd=203,Wl=204,ql=205,Id=206,Ld=207,Dd=208,Fd=209,Nd=210,Ud=211,Od=212,Bd=213,kd=214,yo=0,Mo=1,So=2,mr=3,wo=4,Eo=5,To=6,Ao=7,Xl=0,zd=1,Hd=2,oi=0,jl=1,Kl=2,Jl=3,Yl=4,Zl=5,$l=6,Ql=7,Ll="attached",Gd="detached",eu=300,js=301,Ir=302,Xo=303,jo=304,bi=1e3,si=1001,gr=1002,an=1003,Ko=1004;var Ks=1005;var rn=1006,Lr=1007;var Ln=1008;var zn=1009,tu=1010,nu=1011,Dr=1012,Jo=1013,Yn=1014,Zn=1015,dn=1016,Yo=1017,Zo=1018,Js=1020,iu=35902,su=35899,ru=1021,au=1022,ci=1023,Wi=1026,$i=1027,$o=1028,Qo=1029,bs=1030,ec=1031;var tc=1033,Aa=33776,Ra=33777,Ca=33778,Pa=33779,nc=35840,ic=35841,sc=35842,rc=35843,ac=36196,oc=37492,cc=37496,lc=37488,uc=37489,Ia=37490,hc=37491,dc=37808,fc=37809,pc=37810,mc=37811,gc=37812,xc=37813,bc=37814,vc=37815,_c=37816,yc=37817,Mc=37818,Sc=37819,wc=37820,Ec=37821,Tc=36492,Ac=36494,Rc=36495,Cc=36283,Pc=36284,La=36285,Ic=36286,Vd=2200,Wd=2201,qd=2202,Fs=2300,Ns=2301,vo=2302,Dl=2303,Is=2400,Ls=2401,ia=2402,Lc=2500,Xd=2501,ou=0,Da=1,Fr=2,jd=3200;var Dc=0,Kd=1,Qi="",$t="srgb",On="srgb-linear",sa="linear",Bt="srgb";var _o=7680;var Jd=519,Yd=512,Zd=513,$d=514,cu=515,Qd=516,ef=517,lu=518,uu=519,hu=35044;var du="300 es",ri=2e3,ds=2001;function Cp(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Pp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function xr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function tf(){let s=xr("canvas");return s.style.display="block",s}var Ih={},br=null;function ra(...s){let e="THREE."+s.shift();br?br("log",e,...s):console.log(e,...s)}function nf(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ct(...s){s=nf(s);let e="THREE."+s.shift();if(br)br("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function gt(...s){s=nf(s);let e="THREE."+s.shift();if(br)br("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Ds(...s){let e=s.join(" ");e in Ih||(Ih[e]=!0,ct(...s))}function sf(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var rf={[yo]:yo,[So]:To,[wo]:wo,[mr]:Eo,[Mo]:Mo,[To]:So,[Ao]:Ao,[Eo]:mr},vi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Lh=1234567,ta=Math.PI/180,Us=180/Math.PI;function Li(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Cn[s&255]+Cn[s>>8&255]+Cn[s>>16&255]+Cn[s>>24&255]+"-"+Cn[e&255]+Cn[e>>8&255]+"-"+Cn[e>>16&15|64]+Cn[e>>24&255]+"-"+Cn[t&63|128]+Cn[t>>8&255]+"-"+Cn[t>>16&255]+Cn[t>>24&255]+Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]).toLowerCase()}function wt(s,e,t){return Math.max(e,Math.min(t,s))}function fu(s,e){return(s%e+e)%e}function Ip(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Lp(s,e,t){return s!==e?(t-s)/(e-s):0}function na(s,e,t){return(1-t)*s+t*e}function Dp(s,e,t,n){return na(s,e,1-Math.exp(-t*n))}function Fp(s,e=1){return e-Math.abs(fu(s,e*2)-e)}function Np(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Up(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Op(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Bp(s,e){return s+Math.random()*(e-s)}function kp(s){return s*(.5-Math.random())}function zp(s){s!==void 0&&(Lh=s);let e=Lh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Hp(s){return s*ta}function Gp(s){return s*Us}function Vp(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Wp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function pu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function qp(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":s.set(o*u,c*h,c*f,o*l);break;case"YZY":s.set(c*f,o*u,c*h,o*l);break;case"ZXZ":s.set(c*h,c*f,o*u,o*l);break;case"XZX":s.set(o*u,c*g,c*d,o*l);break;case"YXY":s.set(c*d,o*u,c*g,o*l);break;case"ZYZ":s.set(c*g,c*d,o*u,o*l);break;default:ct("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Fc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function mu(s,e){if(e.constructor===Float32Array)return s;let t=Fc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function gu(s,e){if(e.constructor===Float32Array)return s;let t=Fc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var Nr={DEG2RAD:ta,RAD2DEG:Us,generateUUID:Li,clamp:wt,euclideanModulo:fu,mapLinear:Ip,inverseLerp:Lp,lerp:na,damp:Dp,pingpong:Fp,smoothstep:Np,smootherstep:Up,randInt:Op,randFloat:Bp,randFloatSpread:kp,seededRandom:zp,degToRad:Hp,radToDeg:Gp,isPowerOfTwo:Vp,ceilPowerOfTwo:Wp,floorPowerOfTwo:pu,setQuaternionFromProperEuler:qp,normalize:gu,denormalize:mu},Je=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(wt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ut=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let c=n[i+0],l=n[i+1],u=n[i+2],h=n[i+3],f=r[a+0],d=r[a+1],g=r[a+2],v=r[a+3];if(h!==v||c!==f||l!==d||u!==g){let m=c*f+l*d+u*g+h*v;m<0&&(f=-f,d=-d,g=-g,v=-v,m=-m);let p=1-o;if(m<.9995){let x=Math.acos(m),y=Math.sin(x);p=Math.sin(p*x)/y,o=Math.sin(o*x)/y,c=c*p+f*o,l=l*p+d*o,u=u*p+g*o,h=h*p+v*o}else{c=c*p+f*o,l=l*p+d*o,u=u*p+g*o,h=h*p+v*o;let x=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=x,l*=x,u*=x,h*=x}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],c=n[i+1],l=n[i+2],u=n[i+3],h=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+u*h+c*d-l*f,e[t+1]=c*g+u*f+l*h-o*d,e[t+2]=l*g+u*d+o*f-c*h,e[t+3]=u*g-o*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(i/2),h=o(r/2),f=c(n/2),d=c(i/2),g=c(r/2);switch(a){case"XYZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"YZX":this._x=f*u*h+l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h-f*d*g;break;case"XZY":this._x=f*u*h-l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h+f*d*g;break;default:ct("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+o+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(a-i)*d}else if(n>o&&n>h){let d=2*Math.sqrt(1+n-o-h);this._w=(u-c)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+l)/d}else if(o>h){let d=2*Math.sqrt(1+o-n-h);this._w=(r-l)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-n-o);this._w=(a-i)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(wt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+i*l-r*c,this._y=i*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-i*o,this._w=a*u-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Dh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Dh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),u=2*(o*t-r*i),h=2*(r*n-a*t);return this.x=t+c*l+a*h-o*u,this.y=n+c*u+o*l-r*h,this.z=i+c*h+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this.z=wt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this.z=wt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return rl.copy(this).projectOnVector(e),this.sub(rl)}reflect(e){return this.sub(rl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(wt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rl=new N,Dh=new Ut,xt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l)}set(e,t,n,i,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=i,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],v=i[0],m=i[3],p=i[6],x=i[1],y=i[4],_=i[7],S=i[2],w=i[5],b=i[8];return r[0]=a*v+o*x+c*S,r[3]=a*m+o*y+c*w,r[6]=a*p+o*_+c*b,r[1]=l*v+u*x+h*S,r[4]=l*m+u*y+h*w,r[7]=l*p+u*_+h*b,r[2]=f*v+d*x+g*S,r[5]=f*m+d*y+g*w,r[8]=f*p+d*_+g*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*r*u+n*o*c+i*r*l-i*a*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,f=o*c-u*r,d=l*r-a*c,g=t*h+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=h*v,e[1]=(i*l-u*n)*v,e[2]=(o*n-i*a)*v,e[3]=f*v,e[4]=(u*t-i*c)*v,e[5]=(i*r-o*t)*v,e[6]=d*v,e[7]=(n*c-l*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Ds("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(al.makeScale(e,t)),this}rotate(e){return Ds("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(al.makeRotation(-e)),this}translate(e,t){return Ds("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(al.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},al=new xt,Fh=new xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nh=new xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xp(){let s={enabled:!0,workingColorSpace:On,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Bt&&(i.r=Vi(i.r),i.g=Vi(i.g),i.b=Vi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Bt&&(i.r=pr(i.r),i.g=pr(i.g),i.b=pr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Qi?sa:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[On]:{primaries:e,whitePoint:n,transfer:sa,toXYZ:Fh,fromXYZ:Nh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:$t},outputColorSpaceConfig:{drawingBufferColorSpace:$t}},[$t]:{primaries:e,whitePoint:n,transfer:Bt,toXYZ:Fh,fromXYZ:Nh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:$t}}}),s}var Tt=Xp();function Vi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function pr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var er,Ro=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{er===void 0&&(er=xr("canvas")),er.width=e.width,er.height=e.height;let i=er.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=er}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Vi(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Vi(t[n]/255)*255):t[n]=Vi(t[n]);return{data:t,width:e.width,height:e.height}}else return ct("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},jp=0,vr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=Li(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(ol(i[a].image)):r.push(ol(i[a]))}else r=ol(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function ol(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ro.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ct("Texture: Unable to serialize Texture."),{})}var Kp=0,cl=new N,on=class s extends vi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=si,i=si,r=rn,a=Ln,o=ci,c=zn,l=s.DEFAULT_ANISOTROPY,u=Qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=Li(),this.name="",this.source=new vr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Je(0,0),this.repeat=new Je(1,1),this.center=new Je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(cl).x}get height(){return this.source.getSize(cl).y}get depth(){return this.source.getSize(cl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ct(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){ct(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==eu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case bi:e.x=e.x-Math.floor(e.x);break;case si:e.x=e.x<0?0:1;break;case gr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case bi:e.y=e.y-Math.floor(e.y);break;case si:e.y=e.y<0?0:1;break;case gr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=eu;on.DEFAULT_ANISOTROPY=1;var vt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,_=(d+1)/2,S=(p+1)/2,w=(u+f)/4,b=(h+v)/4,T=(g+m)/4;return y>_&&y>S?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=w/n,r=b/n):_>S?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=w/i,r=T/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=b/r,i=T/r),this.set(n,i,r,t),this}let x=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(h-v)/x,this.z=(f-u)/x,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this.z=wt(this.z,e.z,t.z),this.w=wt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this.z=wt(this.z,e,t),this.w=wt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Co=class extends vi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new on({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:rn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new vr(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends Co{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},aa=class extends on{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=an,this.minFilter=an,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Po=class extends on{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=an,this.minFilter=an,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ke=class s{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,a,o,c,l,u,h,f,d,g,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l,u,h,f,d,g,v,m)}set(e,t,n,i,r,a,o,c,l,u,h,f,d,g,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/tr.setFromMatrixColumn(e,0).length(),r=1/tr.setFromMatrixColumn(e,1).length(),a=1/tr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=a*u,d=a*h,g=o*u,v=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+g*l,t[5]=f-v*l,t[9]=-o*c,t[2]=v-f*l,t[6]=g+d*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,g=l*u,v=l*h;t[0]=f+v*o,t[4]=g*o-d,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=d*o-g,t[6]=v+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,g=l*u,v=l*h;t[0]=f-v*o,t[4]=-a*h,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*u,t[9]=v-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*u,d=a*h,g=o*u,v=o*h;t[0]=c*u,t[4]=g*l-d,t[8]=f*l+v,t[1]=c*h,t[5]=v*l+f,t[9]=d*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,d=a*l,g=o*c,v=o*l;t[0]=c*u,t[4]=v-f*h,t[8]=g*h+d,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=d*h+g,t[10]=f-v*h}else if(e.order==="XZY"){let f=a*c,d=a*l,g=o*c,v=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+v,t[5]=a*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=o*u,t[10]=v*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jp,e,Yp)}lookAt(e,t,n){let i=this.elements;return Wn.subVectors(e,t),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),rs.crossVectors(n,Wn),rs.lengthSq()===0&&(Math.abs(n.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),rs.crossVectors(n,Wn)),rs.normalize(),ja.crossVectors(Wn,rs),i[0]=rs.x,i[4]=ja.x,i[8]=Wn.x,i[1]=rs.y,i[5]=ja.y,i[9]=Wn.y,i[2]=rs.z,i[6]=ja.z,i[10]=Wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],v=n[6],m=n[10],p=n[14],x=n[3],y=n[7],_=n[11],S=n[15],w=i[0],b=i[4],T=i[8],F=i[12],C=i[1],A=i[5],P=i[9],B=i[13],I=i[2],V=i[6],X=i[10],G=i[14],le=i[3],J=i[7],j=i[11],Z=i[15];return r[0]=a*w+o*C+c*I+l*le,r[4]=a*b+o*A+c*V+l*J,r[8]=a*T+o*P+c*X+l*j,r[12]=a*F+o*B+c*G+l*Z,r[1]=u*w+h*C+f*I+d*le,r[5]=u*b+h*A+f*V+d*J,r[9]=u*T+h*P+f*X+d*j,r[13]=u*F+h*B+f*G+d*Z,r[2]=g*w+v*C+m*I+p*le,r[6]=g*b+v*A+m*V+p*J,r[10]=g*T+v*P+m*X+p*j,r[14]=g*F+v*B+m*G+p*Z,r[3]=x*w+y*C+_*I+S*le,r[7]=x*b+y*A+_*V+S*J,r[11]=x*T+y*P+_*X+S*j,r[15]=x*F+y*B+_*G+S*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],v=e[7],m=e[11],p=e[15],x=c*d-l*f,y=o*d-l*h,_=o*f-c*h,S=a*d-l*u,w=a*f-c*u,b=a*h-o*u;return t*(v*x-m*y+p*_)-n*(g*x-m*S+p*w)+i*(g*y-v*S+p*b)-r*(g*_-v*w+m*b)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-n*(r*u-o*c)+i*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],v=e[13],m=e[14],p=e[15],x=t*o-n*a,y=t*c-i*a,_=t*l-r*a,S=n*c-i*o,w=n*l-r*o,b=i*l-r*c,T=u*v-h*g,F=u*m-f*g,C=u*p-d*g,A=h*m-f*v,P=h*p-d*v,B=f*p-d*m,I=x*B-y*P+_*A+S*C-w*F+b*T;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/I;return e[0]=(o*B-c*P+l*A)*V,e[1]=(i*P-n*B-r*A)*V,e[2]=(v*b-m*w+p*S)*V,e[3]=(f*w-h*b-d*S)*V,e[4]=(c*C-a*B-l*F)*V,e[5]=(t*B-i*C+r*F)*V,e[6]=(m*_-g*b-p*y)*V,e[7]=(u*b-f*_+d*y)*V,e[8]=(a*P-o*C+l*T)*V,e[9]=(n*C-t*P-r*T)*V,e[10]=(g*w-v*_+p*x)*V,e[11]=(h*_-u*w-d*x)*V,e[12]=(o*F-a*A-c*T)*V,e[13]=(t*A-n*F+i*T)*V,e[14]=(v*y-g*S-m*x)*V,e[15]=(u*S-h*y+f*x)*V,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,u*o+n,u*c-i*a,0,l*c-i*o,u*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,h=o+o,f=r*l,d=r*u,g=r*h,v=a*u,m=a*h,p=o*h,x=c*l,y=c*u,_=c*h,S=n.x,w=n.y,b=n.z;return i[0]=(1-(v+p))*S,i[1]=(d+_)*S,i[2]=(g-y)*S,i[3]=0,i[4]=(d-_)*w,i[5]=(1-(f+p))*w,i[6]=(m+x)*w,i[7]=0,i[8]=(g+y)*b,i[9]=(m-x)*b,i[10]=(1-(f+v))*b,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=tr.set(i[0],i[1],i[2]).length(),o=tr.set(i[4],i[5],i[6]).length(),c=tr.set(i[8],i[9],i[10]).length();r<0&&(a=-a),mi.copy(this);let l=1/a,u=1/o,h=1/c;return mi.elements[0]*=l,mi.elements[1]*=l,mi.elements[2]*=l,mi.elements[4]*=u,mi.elements[5]*=u,mi.elements[6]*=u,mi.elements[8]*=h,mi.elements[9]*=h,mi.elements[10]*=h,t.setFromRotationMatrix(mi),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,i,r,a,o=ri,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),g,v;if(c)g=r/(a-r),v=a*r/(a-r);else if(o===ri)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===ds)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=ri,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i),g,v;if(c)g=1/(a-r),v=a/(a-r);else if(o===ri)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===ds)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},tr=new N,mi=new Ke,Jp=new N(0,0,0),Yp=new N(1,1,1),rs=new N,ja=new N,Wn=new N,Uh=new Ke,Oh=new Ut,qi=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],u=i[9],h=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-wt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(wt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-wt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(wt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:ct("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Uh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Uh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Oh.setFromEuler(this),this.setFromQuaternion(Oh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qi.DEFAULT_ORDER="XYZ";var oa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Zp=0,Bh=new N,nr=new Ut,Oi=new Ke,Ka=new N,Xr=new N,$p=new N,Qp=new Ut,kh=new N(1,0,0),zh=new N(0,1,0),Hh=new N(0,0,1),Gh={type:"added"},em={type:"removed"},ir={type:"childadded",child:null},ll={type:"childremoved",child:null},Zt=class s extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=Li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new N,t=new qi,n=new Ut,i=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ke},normalMatrix:{value:new xt}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return nr.setFromAxisAngle(e,t),this.quaternion.multiply(nr),this}rotateOnWorldAxis(e,t){return nr.setFromAxisAngle(e,t),this.quaternion.premultiply(nr),this}rotateX(e){return this.rotateOnAxis(kh,e)}rotateY(e){return this.rotateOnAxis(zh,e)}rotateZ(e){return this.rotateOnAxis(Hh,e)}translateOnAxis(e,t){return Bh.copy(e).applyQuaternion(this.quaternion),this.position.add(Bh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(kh,e)}translateY(e){return this.translateOnAxis(zh,e)}translateZ(e){return this.translateOnAxis(Hh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ka.copy(e):Ka.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(Xr,Ka,this.up):Oi.lookAt(Ka,Xr,this.up),this.quaternion.setFromRotationMatrix(Oi),i&&(Oi.extractRotation(i.matrixWorld),nr.setFromRotationMatrix(Oi),this.quaternion.premultiply(nr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(gt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Gh),ir.child=e,this.dispatchEvent(ir),ir.child=null):gt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(em),ll.child=e,this.dispatchEvent(ll),ll.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Gh),ir.child=e,this.dispatchEvent(ir),ir.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,e,$p),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,Qp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Zt.DEFAULT_UP=new N(0,1,0);Zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Mt=class extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},tm={type:"move"},_r=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(tm)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Mt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},af={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},as={h:0,s:0,l:0},Ja={h:0,s:0,l:0};function ul(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Tt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Tt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Tt.workingColorSpace){if(e=fu(e,1),t=wt(t,0,1),n=wt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ul(a,r,e+1/3),this.g=ul(a,r,e),this.b=ul(a,r,e-1/3)}return Tt.colorSpaceToWorking(this,i),this}setStyle(e,t=$t){function n(r){r!==void 0&&parseFloat(r)<1&&ct("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ct("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ct("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$t){let n=af[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ct("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vi(e.r),this.g=Vi(e.g),this.b=Vi(e.b),this}copyLinearToSRGB(e){return this.r=pr(e.r),this.g=pr(e.g),this.b=pr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$t){return Tt.workingToColorSpace(Pn.copy(this),e),Math.round(wt(Pn.r*255,0,255))*65536+Math.round(wt(Pn.g*255,0,255))*256+Math.round(wt(Pn.b*255,0,255))}getHexString(e=$t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Tt.workingColorSpace){Tt.workingToColorSpace(Pn.copy(this),t);let n=Pn.r,i=Pn.g,r=Pn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case n:c=(i-r)/h+(i<r?6:0);break;case i:c=(r-n)/h+2;break;case r:c=(n-i)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Tt.workingColorSpace){return Tt.workingToColorSpace(Pn.copy(this),t),e.r=Pn.r,e.g=Pn.g,e.b=Pn.b,e}getStyle(e=$t){Tt.workingToColorSpace(Pn.copy(this),e);let t=Pn.r,n=Pn.g,i=Pn.b;return e!==$t?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(as),this.setHSL(as.h+e,as.s+t,as.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(as),e.getHSL(Ja);let n=na(as.h,Ja.h,t),i=na(as.s,Ja.s,t),r=na(as.l,Ja.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pn=new ke;ke.NAMES=af;var jn=class extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qi,this.environmentIntensity=1,this.environmentRotation=new qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},gi=new N,Bi=new N,hl=new N,ki=new N,sr=new N,rr=new N,Vh=new N,dl=new N,fl=new N,pl=new N,ml=new vt,gl=new vt,xl=new vt,hs=class s{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),gi.subVectors(e,t),i.cross(gi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){gi.subVectors(i,t),Bi.subVectors(n,t),hl.subVectors(e,t);let a=gi.dot(gi),o=gi.dot(Bi),c=gi.dot(hl),l=Bi.dot(Bi),u=Bi.dot(hl),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-o*u)*f,g=(a*u-o*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(e,t,n,i,r,a,o,c){return this.getBarycoord(e,t,n,i,ki)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ki.x),c.addScaledVector(a,ki.y),c.addScaledVector(o,ki.z),c)}static getInterpolatedAttribute(e,t,n,i,r,a){return ml.setScalar(0),gl.setScalar(0),xl.setScalar(0),ml.fromBufferAttribute(e,t),gl.fromBufferAttribute(e,n),xl.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(ml,r.x),a.addScaledVector(gl,r.y),a.addScaledVector(xl,r.z),a}static isFrontFacing(e,t,n,i){return gi.subVectors(n,t),Bi.subVectors(e,t),gi.cross(Bi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gi.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),gi.cross(Bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;sr.subVectors(i,n),rr.subVectors(r,n),dl.subVectors(e,n);let c=sr.dot(dl),l=rr.dot(dl);if(c<=0&&l<=0)return t.copy(n);fl.subVectors(e,i);let u=sr.dot(fl),h=rr.dot(fl);if(u>=0&&h<=u)return t.copy(i);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),t.copy(n).addScaledVector(sr,a);pl.subVectors(e,r);let d=sr.dot(pl),g=rr.dot(pl);if(g>=0&&d<=g)return t.copy(r);let v=d*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(rr,o);let m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return Vh.subVectors(r,i),o=(h-u)/(h-u+(d-g)),t.copy(i).addScaledVector(Vh,o);let p=1/(m+v+f);return a=v*p,o=f*p,t.copy(n).addScaledVector(sr,a).addScaledVector(rr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Kn=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(xi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(xi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=xi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,xi):xi.fromBufferAttribute(r,a),xi.applyMatrix4(e.matrixWorld),this.expandByPoint(xi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ya.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ya.copy(n.boundingBox)),Ya.applyMatrix4(e.matrixWorld),this.union(Ya)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xi),xi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(jr),Za.subVectors(this.max,jr),ar.subVectors(e.a,jr),or.subVectors(e.b,jr),cr.subVectors(e.c,jr),os.subVectors(or,ar),cs.subVectors(cr,or),As.subVectors(ar,cr);let t=[0,-os.z,os.y,0,-cs.z,cs.y,0,-As.z,As.y,os.z,0,-os.x,cs.z,0,-cs.x,As.z,0,-As.x,-os.y,os.x,0,-cs.y,cs.x,0,-As.y,As.x,0];return!bl(t,ar,or,cr,Za)||(t=[1,0,0,0,1,0,0,0,1],!bl(t,ar,or,cr,Za))?!1:($a.crossVectors(os,cs),t=[$a.x,$a.y,$a.z],bl(t,ar,or,cr,Za))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},zi=[new N,new N,new N,new N,new N,new N,new N,new N],xi=new N,Ya=new Kn,ar=new N,or=new N,cr=new N,os=new N,cs=new N,As=new N,jr=new N,Za=new N,$a=new N,Rs=new N;function bl(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Rs.fromArray(s,r);let o=i.x*Math.abs(Rs.x)+i.y*Math.abs(Rs.y)+i.z*Math.abs(Rs.z),c=e.dot(Rs),l=t.dot(Rs),u=n.dot(Rs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var un=new N,Qa=new Je,nm=0,Wt=class extends vi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=hu,this.updateRanges=[],this.gpuType=Zn,this.version=0,this._normalizationScale=e!==void 0?Fc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Qa.fromBufferAttribute(this,t),Qa.applyMatrix3(e),this.setXY(t,Qa.x,Qa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyMatrix3(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):mu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):gu(e,this.array)}};var ca=class extends Wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var la=class extends Wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var yt=class extends Wt{constructor(e,t,n){super(new Float32Array(e),t,n)}},im=new Kn,Kr=new N,vl=new N,cn=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):im.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Kr.subVectors(e,this.center);let t=Kr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Kr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Kr.copy(e.center).add(vl)),this.expandByPoint(Kr.copy(e.center).sub(vl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},sm=0,ii=new Ke,_l=new Zt,lr=new N,qn=new Kn,Jr=new Kn,vn=new N,Ot=class s extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=Li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Cp(e)?la:ca)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new xt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ii.makeRotationFromQuaternion(e),this.applyMatrix4(ii),this}rotateX(e){return ii.makeRotationX(e),this.applyMatrix4(ii),this}rotateY(e){return ii.makeRotationY(e),this.applyMatrix4(ii),this}rotateZ(e){return ii.makeRotationZ(e),this.applyMatrix4(ii),this}translate(e,t,n){return ii.makeTranslation(e,t,n),this.applyMatrix4(ii),this}scale(e,t,n){return ii.makeScale(e,t,n),this.applyMatrix4(ii),this}lookAt(e){return _l.lookAt(e),_l.updateMatrix(),this.applyMatrix4(_l.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lr).negate(),this.translate(lr.x,lr.y,lr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new yt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&ct("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];qn.setFromBufferAttribute(r),this.morphTargetsRelative?(vn.addVectors(this.boundingBox.min,qn.min),this.boundingBox.expandByPoint(vn),vn.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(vn)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(qn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Jr.setFromBufferAttribute(o),this.morphTargetsRelative?(vn.addVectors(qn.min,Jr.min),qn.expandByPoint(vn),vn.addVectors(qn.max,Jr.max),qn.expandByPoint(vn)):(qn.expandByPoint(Jr.min),qn.expandByPoint(Jr.max))}qn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)vn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(vn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)vn.fromBufferAttribute(o,l),c&&(lr.fromBufferAttribute(e,l),vn.add(lr)),i=Math.max(i,n.distanceToSquared(vn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Wt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let F=0;F<n.count;F++)o[F]=new N,c[F]=new N;let u=new N,h=new N,f=new N,d=new Je,g=new Je,v=new Je,m=new N,p=new N;function x(F,C,A){l[F]=l[C]=l[A]=1,u.fromBufferAttribute(n,F),h.fromBufferAttribute(n,C),f.fromBufferAttribute(n,A),d.fromBufferAttribute(r,F),g.fromBufferAttribute(r,C),v.fromBufferAttribute(r,A),h.sub(u),f.sub(u),g.sub(d),v.sub(d);let P=1/(g.x*v.y-v.x*g.y);isFinite(P)&&(m.copy(h).multiplyScalar(v.y).addScaledVector(f,-g.y).multiplyScalar(P),p.copy(f).multiplyScalar(g.x).addScaledVector(h,-v.x).multiplyScalar(P),o[F].add(m),o[C].add(m),o[A].add(m),c[F].add(p),c[C].add(p),c[A].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let F=0,C=y.length;F<C;++F){let A=y[F],P=A.start,B=A.count;for(let I=P,V=P+B;I<V;I+=3)x(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let _=new N,S=new N,w=new N,b=new N;function T(F){w.fromBufferAttribute(i,F),b.copy(w);let C=o[F];_.copy(C),_.sub(w.multiplyScalar(w.dot(C))).normalize(),S.crossVectors(b,C);let P=S.dot(c[F])<0?-1:1;a.setXYZW(F,_.x,_.y,_.z,P)}for(let F=0,C=n.count;F<C;++F)l[F]&&T(F);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new N,r=new N,a=new N,o=new N,c=new N,l=new N,u=new N,h=new N;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(i,r),u.cross(h),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),o.add(u),c.add(u),l.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),h.subVectors(i,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vn.fromBufferAttribute(e,t),vn.normalize(),e.setXYZ(t,vn.x,vn.y,vn.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,h=o.normalized,f=new l.constructor(c.length*u),d=0,g=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?d=c[v]*o.data.stride+o.offset:d=c[v]*u;for(let p=0;p<u;p++)f[g++]=l[d++]}return new Wt(f,u,h)}if(this.index===null)return ct("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let c=i[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(i[c]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let u=i[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},yr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=hu,this.updateRanges=[],this.version=0,this.uuid=Li()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Wh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Wh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Wh(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Li()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Un=new N,Mr=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Fc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.applyMatrix4(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.applyNormalMatrix(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.transformDirection(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ra("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Wt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ra("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):mu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):gu(e,this.data.array)}},yl=new N,rm=new N,am=new xt,Xn=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=yl.subVectors(n,t).cross(rm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(yl),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||am.getNormalMatrix(e),i=this.coplanarPoint(yl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},om=0,Bn=class extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=Li(),this.name="",this.type="Material",this.blending=xs,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wl,this.blendDst=ql,this.blendEquation=Xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_o,this.stencilZFail=_o,this.stencilZPass=_o,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ct(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){ct(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Xn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Je().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Je().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Hi=new N,Ml=new N,eo=new N,to=new N,Os=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hi.copy(this.origin).addScaledVector(this.direction,t),Hi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Ml.copy(e).add(t).multiplyScalar(.5),eo.copy(t).sub(e).normalize(),to.copy(this.origin).sub(Ml);let r=e.distanceTo(t)*.5,a=-this.direction.dot(eo),o=to.dot(this.direction),c=-to.dot(eo),l=to.lengthSq(),u=Math.abs(1-a*a),h,f,d,g;if(u>0)if(h=a*c-o,f=a*o-c,g=r*u,h>=0)if(f>=-g)if(f<=g){let v=1/u;h*=v,f*=v,d=h*(h+a*f+2*o)+f*(a*h+f+2*c)+l}else f=r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Ml).addScaledVector(eo,f),d}intersectSphere(e,t){if(e.radius<0)return null;Hi.subVectors(e.center,this.origin);let n=Hi.dot(this.direction),i=Hi.dot(Hi)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),h>=0?(o=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Hi)!==null}intersectTriangle(e,t,n,i,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,h=e.x-a.x,f=e.y-a.y,d=e.z-a.z,g=t.x-a.x,v=t.y-a.y,m=t.z-a.z,p=n.x-a.x,x=n.y-a.y,y=n.z-a.z,_=Math.abs(c),S=Math.abs(l),w=Math.abs(u),b,T,F,C,A,P,B,I,V,X,G,le;if(_>=S&&_>=w?(F=c,P=h,V=g,le=p,c>=0?(b=l,T=u,C=f,A=d,B=v,I=m,X=x,G=y):(b=u,T=l,C=d,A=f,B=m,I=v,X=y,G=x)):S>=w?(F=l,P=f,V=v,le=x,l>=0?(b=u,T=c,C=d,A=h,B=m,I=g,X=y,G=p):(b=c,T=u,C=h,A=d,B=g,I=m,X=p,G=y)):(F=u,P=d,V=m,le=y,u>=0?(b=c,T=l,C=h,A=f,B=g,I=v,X=p,G=x):(b=l,T=c,C=f,A=h,B=v,I=g,X=x,G=p)),F===0)return null;let J=b/F,j=T/F,Z=1/F,Pe=C-J*P,We=A-j*P,re=B-J*V,Ae=I-j*V,he=X-J*le,O=G-j*le,U=he*Ae-O*re,ee=Pe*O-We*he,fe=re*We-Ae*Pe;if(i){if(U<0||ee<0||fe<0)return null}else if((U<0||ee<0||fe<0)&&(U>0||ee>0||fe>0))return null;let te=U+ee+fe;if(te===0)return null;let pe=Z*(U*P+ee*V+fe*le);return(te>0?pe<0:pe>0)?null:this.at(pe/te,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ti=class extends Bn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.combine=Xl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},qh=new Ke,Cs=new Os,no=new cn,Xh=new N,io=new N,so=new N,ro=new N,Sl=new N,ao=new N,jh=new N,oo=new N,ut=class extends Zt{constructor(e=new Ot,t=new Ti){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){ao.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],h=r[c];u!==0&&(Sl.fromBufferAttribute(h,e),a?ao.addScaledVector(Sl,u):ao.addScaledVector(Sl.sub(t),u))}t.add(ao)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),no.copy(n.boundingSphere),no.applyMatrix4(r),Cs.copy(e.ray).recast(e.near),!(no.containsPoint(Cs.origin)===!1&&(Cs.intersectSphere(no,Xh)===null||Cs.origin.distanceToSquared(Xh)>(e.far-e.near)**2))&&(qh.copy(r).invert(),Cs.copy(e.ray).applyMatrix4(qh),!(n.boundingBox!==null&&Cs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Cs)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=a[m.materialIndex],x=Math.max(m.start,d.start),y=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let _=x,S=y;_<S;_+=3){let w=o.getX(_),b=o.getX(_+1),T=o.getX(_+2);i=co(this,p,e,n,l,u,h,w,b,T),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let x=o.getX(m),y=o.getX(m+1),_=o.getX(m+2);i=co(this,a,e,n,l,u,h,x,y,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=a[m.materialIndex],x=Math.max(m.start,d.start),y=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=x,S=y;_<S;_+=3){let w=_,b=_+1,T=_+2;i=co(this,p,e,n,l,u,h,w,b,T),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let x=m,y=m+1,_=m+2;i=co(this,a,e,n,l,u,h,x,y,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function cm(s,e,t,n,i,r,a,o){let c;if(e.side===En?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,e.side===Ii,o),c===null)return null;oo.copy(o),oo.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(oo);return l<t.near||l>t.far?null:{distance:l,point:oo.clone(),object:s}}function co(s,e,t,n,i,r,a,o,c,l){s.getVertexPosition(o,io),s.getVertexPosition(c,so),s.getVertexPosition(l,ro);let u=cm(s,e,t,n,io,so,ro,jh);if(u){let h=new N;hs.getBarycoord(jh,io,so,ro,h),i&&(u.uv=hs.getInterpolatedAttribute(i,o,c,l,h,new Je)),r&&(u.uv1=hs.getInterpolatedAttribute(r,o,c,l,h,new Je)),a&&(u.normal=hs.getInterpolatedAttribute(a,o,c,l,h,new N),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new N,materialIndex:0};hs.getNormal(io,so,ro,f.normal),u.face=f,u.barycoord=h}return u}var Yr=new vt,Kh=new vt,Jh=new vt,lm=new vt,Yh=new Ke,lo=new N,wl=new cn,Zh=new Ke,El=new Os,ua=class extends ut{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ll,this.bindMatrix=new Ke,this.bindMatrixInverse=new Ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Kn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,lo),this.boundingBox.expandByPoint(lo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new cn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,lo),this.boundingSphere.expandByPoint(lo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wl.copy(this.boundingSphere),wl.applyMatrix4(i),e.ray.intersectsSphere(wl)!==!1&&(Zh.copy(i).invert(),El.copy(e.ray).applyMatrix4(Zh),!(this.boundingBox!==null&&El.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,El)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new vt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ll?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Gd?this.bindMatrixInverse.copy(this.bindMatrix).invert():ct("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Kh.fromBufferAttribute(i.attributes.skinIndex,e),Jh.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(Yr.copy(t),t.set(0,0,0,0)):(Yr.set(t.x,t.y,t.z,1),t.set(0,0,0)),Yr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Jh.getComponent(r);if(a!==0){let o=Kh.getComponent(r);Yh.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(lm.copy(Yr).applyMatrix4(Yh),a)}}return t.isVector4&&(t.w=Yr.w),t.applyMatrix4(this.bindMatrixInverse)}},Sr=class extends Zt{constructor(){super(),this.isBone=!0,this.type="Bone"}},wr=class extends on{constructor(e=null,t=1,n=1,i,r,a,o,c,l=an,u=an,h,f){super(null,a,o,c,l,u,i,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},$h=new Ke,um=new Ke,ha=class s{constructor(e=[],t=[]){this.uuid=Li(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ct("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ke;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:um;$h.multiplyMatrices(o,t[r]),$h.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new wr(t,e,e,ci,Zn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(ct("Skeleton: No bone found with UUID:",r),a=new Sr),this.bones.push(a),this.boneInverses.push(new Ke().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},fn=class extends Wt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ur=new Ke,Qh=new Ke,uo=[],ed=new Kn,hm=new Ke,Zr=new ut,$r=new cn,pn=class extends ut{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new fn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,hm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Kn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ur),ed.copy(e.boundingBox).applyMatrix4(ur),this.boundingBox.union(ed)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new cn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ur),$r.copy(e.boundingSphere).applyMatrix4(ur),this.boundingSphere.union($r)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Zr.geometry=this.geometry,Zr.material=this.material,Zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$r.copy(this.boundingSphere),$r.applyMatrix4(n),e.ray.intersectsSphere($r)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ur),Qh.multiplyMatrices(n,ur),Zr.matrixWorld=Qh,Zr.raycast(e,uo);for(let a=0,o=uo.length;a<o;a++){let c=uo[a];c.instanceId=r,c.object=this,t.push(c)}uo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new fn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new wr(new Float32Array(i*this.count),i,this.count,$o,Zn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=i*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ps=new cn,dm=new Je(.5,.5),ho=new N,ai=class{constructor(e=new Xn,t=new Xn,n=new Xn,i=new Xn,r=new Xn,a=new Xn){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ri,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],g=r[8],v=r[9],m=r[10],p=r[11],x=r[12],y=r[13],_=r[14],S=r[15];if(i[0].setComponents(l-a,d-u,p-g,S-x).normalize(),i[1].setComponents(l+a,d+u,p+g,S+x).normalize(),i[2].setComponents(l+o,d+h,p+v,S+y).normalize(),i[3].setComponents(l-o,d-h,p-v,S-y).normalize(),n)i[4].setComponents(c,f,m,_).normalize(),i[5].setComponents(l-c,d-f,p-m,S-_).normalize();else if(i[4].setComponents(l-c,d-f,p-m,S-_).normalize(),t===ri)i[5].setComponents(l+c,d+f,p+m,S+_).normalize();else if(t===ds)i[5].setComponents(c,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ps.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ps.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ps)}intersectsSprite(e){Ps.center.set(0,0,0);let t=dm.distanceTo(e.center);return Ps.radius=.7071067811865476+t,Ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ps)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(ho.x=i.normal.x>0?e.max.x:e.min.x,ho.y=i.normal.y>0?e.max.y:e.min.y,ho.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(ho)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},td=new Ke,Io=class s{constructor(){this.coordinateSystem=ri,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];td.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new ai),n[i].setFromProjectionMatrix(td,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new ai),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var Er=class extends Bn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Lo=new N,Do=new N,nd=new Ke,Qr=new Os,fo=new cn,Tl=new N,id=new N,Bs=class extends Zt{constructor(e=new Ot,t=new Er){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Lo.fromBufferAttribute(t,i-1),Do.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Lo.distanceTo(Do);e.setAttribute("lineDistance",new yt(n,1))}else ct("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fo.copy(n.boundingSphere),fo.applyMatrix4(i),fo.radius+=r,e.ray.intersectsSphere(fo)===!1)return;nd.copy(i).invert(),Qr.copy(e.ray).applyMatrix4(nd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let v=d,m=g-1;v<m;v+=l){let p=u.getX(v),x=u.getX(v+1),y=po(this,e,Qr,c,p,x,v);y&&t.push(y)}if(this.isLineLoop){let v=u.getX(g-1),m=u.getX(d),p=po(this,e,Qr,c,v,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let v=d,m=g-1;v<m;v+=l){let p=po(this,e,Qr,c,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){let v=po(this,e,Qr,c,g-1,d,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function po(s,e,t,n,i,r,a){let o=s.geometry.attributes.position;if(Lo.fromBufferAttribute(o,i),Do.fromBufferAttribute(o,r),t.distanceSqToSegment(Lo,Do,Tl,id)>n)return;Tl.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Tl);if(!(l<e.near||l>e.far))return{distance:l,point:id.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var sd=new N,rd=new N,da=class extends Bs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)sd.fromBufferAttribute(t,i),rd.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+sd.distanceTo(rd);e.setAttribute("lineDistance",new yt(n,1))}else ct("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},fa=class extends Bs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Tr=class extends Bn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ad=new Ke,Fl=new Os,mo=new cn,go=new N,pa=class extends Zt{constructor(e=new Ot,t=new Tr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),mo.copy(n.boundingSphere),mo.applyMatrix4(i),mo.radius+=r,e.ray.intersectsSphere(mo)===!1)return;ad.copy(i).invert(),Fl.copy(e.ray).applyMatrix4(ad);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,h=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let g=f,v=d;g<v;g++){let m=l.getX(g);go.fromBufferAttribute(h,m),od(go,m,c,i,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let g=f,v=d;g<v;g++)go.fromBufferAttribute(h,g),od(go,g,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function od(s,e,t,n,i,r,a){let o=Fl.distanceSqToPoint(s);if(o<t){let c=new N;Fl.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ma=class extends on{constructor(e=[],t=js,n,i,r,a,o,c,l,u){super(e,t,n,i,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ks=class extends on{constructor(e,t,n,i,r,a,o,c,l){super(e,t,n,i,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var _i=class extends on{constructor(e,t,n=Yn,i,r,a,o=an,c=an,l,u=Wi,h=1){if(u!==Wi&&u!==$i)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,i,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new vr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ga=class extends _i{constructor(e,t=Yn,n=js,i,r,a=an,o=an,c,l=Wi){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,i,r,a,o,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},xa=class extends on{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Sn=class s extends Ot{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new yt(l,3)),this.setAttribute("normal",new yt(u,3)),this.setAttribute("uv",new yt(h,2));function g(v,m,p,x,y,_,S,w,b,T,F){let C=_/b,A=S/T,P=_/2,B=S/2,I=w/2,V=b+1,X=T+1,G=0,le=0,J=new N;for(let j=0;j<X;j++){let Z=j*A-B;for(let Pe=0;Pe<V;Pe++){let We=Pe*C-P;J[v]=We*x,J[m]=Z*y,J[p]=I,l.push(J.x,J.y,J.z),J[v]=0,J[m]=0,J[p]=w>0?1:-1,u.push(J.x,J.y,J.z),h.push(Pe/b),h.push(1-j/T),G+=1}}for(let j=0;j<T;j++)for(let Z=0;Z<b;Z++){let Pe=f+Z+V*j,We=f+Z+V*(j+1),re=f+(Z+1)+V*(j+1),Ae=f+(Z+1)+V*j;c.push(Pe,We,Ae),c.push(We,re,Ae),le+=6}o.addGroup(d,le,F),d+=le,f+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},ba=class s extends Ot{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],u=t/2,h=Math.PI/2*e,f=t,d=2*h+f,g=n*2+r,v=i+1,m=new N,p=new N;for(let x=0;x<=g;x++){let y=0,_=0,S=0,w=0;if(x<=n){let F=x/n,C=F*Math.PI/2;_=-u-e*Math.cos(C),S=e*Math.sin(C),w=-e*Math.cos(C),y=F*h}else if(x<=n+r){let F=(x-n)/r;_=-u+F*t,S=e,w=0,y=h+F*f}else{let F=(x-n-r)/n,C=F*Math.PI/2;_=u+e*Math.sin(C),S=e*Math.cos(C),w=e*Math.sin(C),y=h+f+F*h}let b=Math.max(0,Math.min(1,y/d)),T=0;x===0?T=.5/i:x===g&&(T=-.5/i);for(let F=0;F<=i;F++){let C=F/i,A=C*Math.PI*2,P=Math.sin(A),B=Math.cos(A);p.x=-S*B,p.y=_,p.z=S*P,o.push(p.x,p.y,p.z),m.set(-S*B,w,S*P),m.normalize(),c.push(m.x,m.y,m.z),l.push(C+T,b)}if(x>0){let F=(x-1)*v;for(let C=0;C<i;C++){let A=F+C,P=F+C+1,B=x*v+C,I=x*v+C+1;a.push(A,P,B),a.push(P,I,B)}}}this.setIndex(a),this.setAttribute("position",new yt(o,3)),this.setAttribute("normal",new yt(c,3)),this.setAttribute("uv",new yt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var Ai=class s extends Ot{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let u=[],h=[],f=[],d=[],g=0,v=[],m=n/2,p=0;x(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new yt(h,3)),this.setAttribute("normal",new yt(f,3)),this.setAttribute("uv",new yt(d,2));function x(){let _=new N,S=new N,w=0,b=(t-e)/n;for(let T=0;T<=r;T++){let F=[],C=T/r,A=C*(t-e)+e;for(let P=0;P<=i;P++){let B=P/i,I=B*c+o,V=Math.sin(I),X=Math.cos(I);S.x=A*V,S.y=-C*n+m,S.z=A*X,h.push(S.x,S.y,S.z),_.set(V,b,X).normalize(),f.push(_.x,_.y,_.z),d.push(B,1-C),F.push(g++)}v.push(F)}for(let T=0;T<i;T++)for(let F=0;F<r;F++){let C=v[F][T],A=v[F+1][T],P=v[F+1][T+1],B=v[F][T+1];(e>0||F!==0)&&(u.push(C,A,B),w+=3),(t>0||F!==r-1)&&(u.push(A,P,B),w+=3)}l.addGroup(p,w,0),p+=w}function y(_){let S=g,w=new Je,b=new N,T=0,F=_===!0?e:t,C=_===!0?1:-1;for(let P=1;P<=i;P++)h.push(0,m*C,0),f.push(0,C,0),d.push(.5,.5),g++;let A=g;for(let P=0;P<=i;P++){let I=P/i*c+o,V=Math.cos(I),X=Math.sin(I);b.x=F*X,b.y=m*C,b.z=F*V,h.push(b.x,b.y,b.z),f.push(0,C,0),w.x=V*.5+.5,w.y=X*.5*C+.5,d.push(w.x,w.y),g++}for(let P=0;P<i;P++){let B=S+P,I=A+P;_===!0?u.push(I,I+1,B):u.push(I+1,I,B),T+=3}l.addGroup(p,T,_===!0?1:2),p+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Fo=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ct("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),l=n[i]-a,l<0)o=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===a)return i/(r-1);let u=n[i],f=n[i+1]-u,d=(a-u)/f;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),c=t||(a.isVector2?new Je:new N);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new N,i=[],r=[],a=[],o=new N,c=new Ke;for(let d=0;d<=e;d++){let g=d/e;i[d]=this.getTangentAt(g,new N)}r[0]=new N,a[0]=new N;let l=Number.MAX_VALUE,u=Math.abs(i[0].x),h=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(wt(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,g))}a[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(wt(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],d*g)),a[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function xu(){let s=0,e=0,t=0,n=0;function i(r,a,o,c){s=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){i(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,h){let f=(a-r)/l-(o-r)/(l+u)+(o-a)/u,d=(o-a)/u-(c-a)/(u+h)+(c-o)/h;f*=u,d*=u,i(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+n*o}}}var cd=new N,ld=new N,Al=new xu,Rl=new xu,Cl=new xu,Xi=class extends Fo{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new N){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=i[(o-1)%r]:(ld.subVectors(i[0],i[1]).add(i[0]),l=ld);let h=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?u=i[(o+2)%r]:(cd.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=cd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Al.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,g,v,m),Rl.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,g,v,m),Cl.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&(Al.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),Rl.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Cl.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(Al.calc(c),Rl.calc(c),Cl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new N().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var zs=class s extends Ot{constructor(e=[new Je(0,-.5),new Je(.5,0),new Je(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=wt(i,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],u=1/t,h=new N,f=new Je,d=new N,g=new N,v=new N,m=0,p=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,d.x=p*1,d.y=-m,d.z=p*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:v.normalize(),c.push(v.x,v.y,v.z);break;default:m=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(g)}for(let x=0;x<=t;x++){let y=n+x*u*i,_=Math.sin(y),S=Math.cos(y);for(let w=0;w<=e.length-1;w++){h.x=e[w].x*_,h.y=e[w].y,h.z=e[w].x*S,a.push(h.x,h.y,h.z),f.x=x/t,f.y=w/(e.length-1),o.push(f.x,f.y);let b=c[3*w+0]*_,T=c[3*w+1],F=c[3*w+0]*S;l.push(b,T,F)}}for(let x=0;x<t;x++)for(let y=0;y<e.length-1;y++){let _=y+x*e.length,S=_,w=_+e.length,b=_+e.length+1,T=_+1;r.push(S,w,T),r.push(b,T,w)}this.setIndex(r),this.setAttribute("position",new yt(a,3)),this.setAttribute("uv",new yt(o,2)),this.setAttribute("normal",new yt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var qt=class s extends Ot{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,u=c+1,h=e/o,f=t/c,d=[],g=[],v=[],m=[];for(let p=0;p<u;p++){let x=p*f-a;for(let y=0;y<l;y++){let _=y*h-r;g.push(_,-x,0),v.push(0,0,1),m.push(y/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<o;x++){let y=x+l*p,_=x+l*(p+1),S=x+1+l*(p+1),w=x+1+l*p;d.push(y,_,w),d.push(_,S,w)}this.setIndex(d),this.setAttribute("position",new yt(g,3)),this.setAttribute("normal",new yt(v,3)),this.setAttribute("uv",new yt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var Hs=class s extends Ot{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,u=[],h=new N,f=new N,d=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){let x=[],y=p/n,_=a+y*o,S=e*Math.cos(_),w=Math.sqrt(e*e-S*S),b=0;p===0&&a===0?b=.5/t:p===n&&c===Math.PI&&(b=-.5/t);for(let T=0;T<=t;T++){let F=T/t,C=i+F*r;h.x=-w*Math.cos(C),h.y=S,h.z=w*Math.sin(C),g.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),m.push(F+b,1-y),x.push(l++)}u.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){let y=u[p][x+1],_=u[p][x],S=u[p+1][x],w=u[p+1][x+1];(p!==0||a>0)&&d.push(y,_,w),(p!==n-1||c<Math.PI)&&d.push(_,S,w)}this.setIndex(d),this.setAttribute("position",new yt(g,3)),this.setAttribute("normal",new yt(v,3)),this.setAttribute("uv",new yt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var va=class s extends Ot{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let c=[],l=[],u=[],h=[],f=new N,d=new N,g=new N;for(let v=0;v<=n;v++){let m=a+v/n*o;for(let p=0;p<=i;p++){let x=p/i*r;d.x=(e+t*Math.cos(m))*Math.cos(x),d.y=(e+t*Math.cos(m))*Math.sin(x),d.z=t*Math.sin(m),l.push(d.x,d.y,d.z),f.x=e*Math.cos(x),f.y=e*Math.sin(x),g.subVectors(d,f).normalize(),u.push(g.x,g.y,g.z),h.push(p/i),h.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=i;m++){let p=(i+1)*v+m-1,x=(i+1)*(v-1)+m-1,y=(i+1)*(v-1)+m,_=(i+1)*v+m;c.push(p,x,_),c.push(x,y,_)}this.setIndex(c),this.setAttribute("position",new yt(l,3)),this.setAttribute("normal",new yt(u,3)),this.setAttribute("uv",new yt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var _a=class extends Bn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new ke(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Ys(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(ud(i))i.isRenderTargetTexture?(ct("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(ud(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Dn(s){let e={};for(let t=0;t<s.length;t++){let n=Ys(s[t]);for(let i in n)e[i]=n[i]}return e}function ud(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function fm(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function bu(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Tt.workingColorSpace}var of={clone:Ys,merge:Dn},pm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Lt=class extends Bn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pm,this.fragmentShader=mm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ys(e.uniforms),this.uniformsGroups=fm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new ke().setHex(i.value);break;case"v2":this.uniforms[n].value=new Je().fromArray(i.value);break;case"v3":this.uniforms[n].value=new N().fromArray(i.value);break;case"v4":this.uniforms[n].value=new vt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new xt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ke().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},No=class extends Lt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Rt=class extends Bn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dc,this.normalScale=new Je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},wn=class extends Rt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Je(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return wt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ds('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ds('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ar=class extends Bn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Uo=class extends Bn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function us(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function ea(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function gm(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function hd(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)i[a++]=s[o+c]}return i}function xm(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}var Ri=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Oo=class extends Ri{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Is,endingEnd:Is}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ls:r=e,o=2*t-n;break;case ia:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ls:a=e,c=2*n-t;break;case ia:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(i-t),v=g*g,m=v*g,p=-f*m+2*f*v-f*g,x=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,y=(-1-d)*m+(1.5+d)*v+.5*g,_=d*m-d*v;for(let S=0;S!==o;++S)r[S]=p*a[u+S]+x*a[l+S]+y*a[c+S]+_*a[h+S];return r}},ya=class extends Ri{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(i-t),h=1-u;for(let f=0;f!==o;++f)r[f]=a[l+f]*h+a[c+f]*u;return r}},Bo=class extends Ri{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},ko=class extends Ri{interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let g=(n-t)/(i-t),v=1-g;for(let m=0;m!==o;++m)r[m]=a[l+m]*v+a[c+m]*g;return r}let f=o*2,d=e-1;for(let g=0;g!==o;++g){let v=a[l+g],m=a[c+g],p=d*f+g*2,x=h[p],y=h[p+1],_=e*f+g*2,S=u[_],w=u[_+1],b=vm(n,t,x,S,i);r[g]=cf(b,v,y,w,m)}return r}};function cf(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function bm(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function vm(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){let o=cf(r,e,t,n,i)-s;if(Math.abs(o)<1e-10)break;let c=bm(r,e,t,n,i);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var kn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=us(t,this.TimeBufferType),this.values=us(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:us(e.times,Array),values:us(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),ea(e.settings)&&(n.settings={inTangents:us(e.settings.inTangents,Array),outTangents:us(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Bo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ya(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Oo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ko(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Fs:t=this.InterpolantFactoryMethodDiscrete;break;case Ns:t=this.InterpolantFactoryMethodLinear;break;case vo:t=this.InterpolantFactoryMethodSmooth;break;case Dl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ct("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fs;case this.InterpolantFactoryMethodLinear:return Ns;case this.InterpolantFactoryMethodSmooth:return vo;case this.InterpolantFactoryMethodBezier:return Dl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;ea(this.settings)&&(dd(this.settings.inTangents,e),dd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;ea(this.settings)&&(fd(this.settings.inTangents,e),fd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(gt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(gt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){gt("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){gt("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&Pp(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){gt("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===vo,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(i)c=!0;else{let h=o*n,f=h-n,d=h+n;for(let g=0;g!==n;++g){let v=t[h+g];if(v!==t[f+g]||v!==t[d+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,ea(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function dd(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function fd(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}kn.prototype.ValueTypeName="";kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=Ns;var ji=class extends kn{constructor(e,t,n){super(e,t,n)}};ji.prototype.ValueTypeName="bool";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=Fs;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Ma=class extends kn{constructor(e,t,n,i){super(e,t,n,i)}};Ma.prototype.ValueTypeName="color";var Ki=class extends kn{constructor(e,t,n,i){super(e,t,n,i)}};Ki.prototype.ValueTypeName="number";var zo=class extends Ri{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t),l=e*o;for(let u=l+o;l!==u;l+=4)Ut.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ji=class extends kn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new zo(this.times,this.values,this.getValueSize(),e)}};Ji.prototype.ValueTypeName="quaternion";Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends kn{constructor(e,t,n){super(e,t,n)}};Yi.prototype.ValueTypeName="string";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Fs;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var fs=class extends kn{constructor(e,t,n,i){super(e,t,n,i)}};fs.prototype.ValueTypeName="vector";var Gs=class{constructor(e="",t=-1,n=[],i=Lc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Li(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(ym(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(kn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let u=gm(c);c=hd(c,1,u),l=hd(l,1,u),!i&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Ki(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],u=l.name.match(r);if(u&&u.length>1){let h=u[1],f=i[h];f||(i[h]=f=[]),f.push(l)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function _m(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ki;case"vector":case"vector2":case"vector3":case"vector4":return fs;case"color":return Ma;case"quaternion":return Ji;case"bool":case"boolean":return ji;case"string":return Yi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function ym(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=_m(s.type);if(s.times===void 0){let n=[],i=[];xm(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),ea(s.settings)&&(t.settings={inTangents:us(s.settings.inTangents,Float32Array),outTangents:us(s.settings.outTangents,Float32Array)}),t}var Ei={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(pd(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!pd(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function pd(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Ho=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&i.onStart!==void 0&&i.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],g=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},lf=new Ho,Ci=class{constructor(e){this.manager=e!==void 0?e:lf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ci.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gi={},Nl=class extends Error{constructor(e,t){super(e),this.response=t}},Rr=class extends Ci{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ei.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Gi[e]!==void 0){Gi[e].push({onLoad:t,onProgress:n,onError:i});return}Gi[e]=[],Gi[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&ct("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=Gi[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,v=0,m=new ReadableStream({start(p){x();function x(){h.read().then(({done:y,value:_})=>{if(y)p.close();else{v+=_.byteLength;let S=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:d});for(let w=0,b=u.length;w<b;w++){let T=u[w];T.onProgress&&T.onProgress(S)}p.enqueue(_),x()}},y=>{p.error(y)})}}});return new Response(m)}else throw new Nl(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{Ei.add(`file:${e}`,l);let u=Gi[e];delete Gi[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(l)}}).catch(l=>{let u=Gi[e];if(u===void 0)throw this.manager.itemError(e),l;delete Gi[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var hr=new WeakMap,Go=class extends Ci{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ei.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=hr.get(a);h===void 0&&(h=[],hr.set(a,h)),h.push({onLoad:t,onError:i})}return a}let o=xr("img");function c(){u(),t&&t(this);let h=hr.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}hr.delete(this),r.manager.itemEnd(e)}function l(h){u(),i&&i(h),Ei.remove(`image:${e}`);let f=hr.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(h)}hr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ei.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Sa=class extends Ci{constructor(e){super(e)}load(e,t,n,i){let r=new on,a=new Go(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},ps=class extends Zt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Pl=new Ke,md=new N,gd=new N,ms=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Je(512,512),this.mapType=zn,this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ai,this._frameExtents=new Je(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;md.setFromMatrixPosition(e.matrixWorld),t.position.copy(md),gd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(gd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Pl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Pl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,c=i?i.x/r.x:0,l=i?i.y/r.y:0;e.coordinateSystem===ds||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Pl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},xo=new N,bo=new Ut,wi=new N,wa=class extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(xo,bo,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xo,bo,wi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(xo,bo,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xo,bo,wi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ls=new N,xd=new Je,bd=new Je,tn=class extends wa{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Us*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ta*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Us*2*Math.atan(Math.tan(ta*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ls.x,ls.y).multiplyScalar(-e/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ls.x,ls.y).multiplyScalar(-e/ls.z)}getViewSize(e,t){return this.getViewBounds(e,xd,bd),t.subVectors(bd,xd)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ta*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ul=class extends ms{constructor(){super(new tn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Us*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Vs=class extends ps{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Ul}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Ol=class extends ms{constructor(){super(new tn(90,1,.5,500)),this.isPointLightShadow=!0}},gs=class extends ps{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Ol}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},In=class extends wa{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Bl=class extends ms{constructor(){super(new In(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ws=class extends ps{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new Bl}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Zi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Pi=class extends Ot{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Il=new WeakMap,Ea=class extends Ci{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&ct("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&ct("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ei.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{Il.has(a)===!0?(i&&i(Il.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Ei.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Il.set(c,l),Ei.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ei.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var dr=-90,fr=1,Cr=class extends Zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new tn(dr,fr,e,t);i.layers=this.layers,this.add(i);let r=new tn(dr,fr,e,t);r.layers=this.layers,this.add(r);let a=new tn(dr,fr,e,t);a.layers=this.layers,this.add(a);let o=new tn(dr,fr,e,t);o.layers=this.layers,this.add(o);let c=new tn(dr,fr,e,t);c.layers=this.layers,this.add(c);let l=new tn(dr,fr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===ri)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ds)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Vo=class extends tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Wo=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,a;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,i,c,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){o.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,a=i;r!==a;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,i){Ut.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let a=this._workIndex*r;Ut.multiplyQuaternionsFlat(e,a,e,t,e,n),Ut.slerpFlat(e,t,e,t,e,a,i)}_lerp(e,t,n,i,r){let a=1-i;for(let o=0;o!==r;++o){let c=t+o;e[c]=e[c]*a+e[n+o]*i}}_lerpAdditive(e,t,n,i,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*i}}},vu="\\[\\]\\.:\\/",Mm=new RegExp("["+vu+"]","g"),_u="[^"+vu+"]",Sm="[^"+vu.replace("\\.","")+"]",wm=/((?:WC+[\/:])*)/.source.replace("WC",_u),Em=/(WCOD+)?/.source.replace("WCOD",Sm),Tm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_u),Am=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_u),Rm=new RegExp("^"+wm+Em+Tm+Am+"$"),Cm=["material","materials","bones","map"],kl=class{constructor(e,t,n){let i=n||Vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Vt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Mm,"")}static parseTrackName(e){let t=Rm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Cm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ct("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[i];if(a===void 0){let l=t.nodeName;gt("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Vt.Composite=kl;Vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Vt.prototype.GetterByBindingType=[Vt.prototype._getValue_direct,Vt.prototype._getValue_array,Vt.prototype._getValue_arrayElement,Vt.prototype._getValue_toArray];Vt.prototype.SetterByBindingTypeAndVersioning=[[Vt.prototype._setValue_direct,Vt.prototype._setValue_direct_setNeedsUpdate,Vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_array,Vt.prototype._setValue_array_setNeedsUpdate,Vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_arrayElement,Vt.prototype._setValue_arrayElement_setNeedsUpdate,Vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_fromArray,Vt.prototype._setValue_fromArray_setNeedsUpdate,Vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qo=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,a=r.length,o=new Array(a),c={endingStart:Is,endingEnd:Is};for(let l=0;l!==a;++l){let u=r[l].createInterpolant(null);o[l]=u,u.settings=c}this._interpolantSettings=c,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Wd,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,r=e._clip.duration,a=r/i,o=i/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);let c=o.parameterPositions,l=o.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/a,l[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Xd:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(a),l[u].accumulateAdditive(o);break;case Lc:default:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(a),l[u].accumulate(i,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,a=n===qd;if(e===0)return r===-1?i:a&&(r&1)===1?t-i:i;if(n===Vd){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=t||i<0){let o=Math.floor(i/t);i-=t*o,r+=Math.abs(o);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=i;if(a&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=Ls,i.endingEnd=Ls):(e?i.endingStart=this.zeroSlopeAtStart?Ls:Is:i.endingStart=ia,t?i.endingEnd=this.zeroSlopeAtEnd?Ls:Is:i.endingEnd=ia)}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,c=a.sampleValues;return o[0]=r,c[0]=t,o[1]=r+e,c[1]=n,this}},Pm=new Float32Array(1),Ta=class extends vi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,a=e._propertyBindings,o=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,u=l[c];u===void 0&&(u={},l[c]=u);for(let h=0;h!==r;++h){let f=i[h],d=f.name,g=u[d];if(g!==void 0)++g.referenceCount,a[h]=g;else{if(g=a[h],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,c,d));continue}let v=t&&t._propertyBindings[h].binding.parsedPath;g=new Wo(Vt.create(n,d,v),f.ValueTypeName,f.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,c,d),a[h]=g}o[h].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=i.length,i.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a[r],c=o.knownActions,l=c[c.length-1],u=e._byClipCacheIndex;l._byClipCacheIndex=u,c[u]=l,c.pop(),e._byClipCacheIndex=null;let h=o.actionByRoot,f=(e._localRoot||this._root).uuid;delete h[f],c.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,a=i[t];a===void 0&&(a={},i[t]=a),a[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[i],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new ya(new Float32Array(2),new Float32Array(2),1,Pm),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,a=typeof e=="string"?Gs.findByName(i,e):e,o=a!==null?a.uuid:e,c=this._actionsByClip[o],l=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Lc),c!==void 0){let h=c.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;l=c.knownActions[0],a===null&&(a=l._clip)}if(a===null)return null;let u=new qo(this,a,t,n);return this._bindAction(u,l),this._addInactiveAction(u,o,r),u}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?Gs.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(i,e,r,a);let o=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)o[l].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let a=r.knownActions;for(let o=0,c=a.length;o!==c;++o){let l=a[o];this._deactivateAction(l);let u=l._cacheIndex,h=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a in n){let o=n[a].actionByRoot,c=o[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var zl=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};function yu(s,e,t,n){let i=Im(n);switch(t){case ru:return s*e;case $o:return s*e/i.components*i.byteLength;case Qo:return s*e/i.components*i.byteLength;case bs:return s*e*2/i.components*i.byteLength;case ec:return s*e*2/i.components*i.byteLength;case au:return s*e*3/i.components*i.byteLength;case ci:return s*e*4/i.components*i.byteLength;case tc:return s*e*4/i.components*i.byteLength;case Aa:case Ra:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ca:case Pa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ic:case rc:return Math.max(s,16)*Math.max(e,8)/4;case nc:case sc:return Math.max(s,8)*Math.max(e,8)/2;case ac:case oc:case lc:case uc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case cc:case Ia:case hc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case dc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case fc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case pc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case mc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case gc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case xc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case bc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case vc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case _c:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case yc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Mc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Sc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case wc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Ec:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Tc:case Ac:case Rc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Cc:case Pc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case La:case Ic:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Im(s){switch(s){case zn:case tu:return{byteLength:1,components:1};case Dr:case nu:case dn:return{byteLength:2,components:1};case Yo:case Zo:return{byteLength:2,components:4};case Yn:case Jo:case Zn:return{byteLength:4,components:1};case iu:case su:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ct("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function If(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Dm(s){let e=new WeakMap;function t(o,c){let l=o.array,u=o.usage,h=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,u),o.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=s.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,l){let u=c.array,h=c.updateRanges;if(s.bindBuffer(l,o),h.length===0)s.bufferSubData(l,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){let g=h[f],v=h[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,h[f]=v)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){let v=h[d];s.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(s.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:r,update:a}}var Fm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Um=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Om=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,km=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Hm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Vm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,jm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Km=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ng=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,ig=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,sg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,rg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ag=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,og=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lg="gl_FragColor = linearToOutputTexel( gl_FragColor );",ug=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,dg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,fg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,pg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,gg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_g=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,yg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Eg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Tg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ag=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Ig=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Lg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Dg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Fg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ng=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Ug=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Og=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Vg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jg=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Kg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Yg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,$g=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,n0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,i0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,s0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,r0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,a0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,o0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,c0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,l0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,u0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,h0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,d0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,f0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,p0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,m0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,g0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,x0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,b0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,v0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,y0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,M0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,S0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,w0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,E0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,T0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,A0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,R0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,C0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,P0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,I0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,L0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,D0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,F0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,z0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,H0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,G0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,V0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,W0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,X0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,j0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,K0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,J0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Y0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Z0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,$0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Q0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,ex=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,tx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,nx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ix=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,sx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ax=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ox=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,cx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,lx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ux=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,hx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,dx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,bt={alphahash_fragment:Fm,alphahash_pars_fragment:Nm,alphamap_fragment:Um,alphamap_pars_fragment:Om,alphatest_fragment:Bm,alphatest_pars_fragment:km,aomap_fragment:zm,aomap_pars_fragment:Hm,batching_pars_vertex:Gm,batching_vertex:Vm,begin_vertex:Wm,beginnormal_vertex:qm,bsdfs:Xm,iridescence_fragment:jm,bumpmap_pars_fragment:Km,clipping_planes_fragment:Jm,clipping_planes_pars_fragment:Ym,clipping_planes_pars_vertex:Zm,clipping_planes_vertex:$m,color_fragment:Qm,color_pars_fragment:eg,color_pars_vertex:tg,color_vertex:ng,common:ig,defaultnormal_vertex:sg,displacementmap_pars_vertex:rg,displacementmap_vertex:ag,emissivemap_fragment:og,emissivemap_pars_fragment:cg,colorspace_fragment:lg,colorspace_pars_fragment:ug,envmap_fragment:hg,envmap_common_pars_fragment:dg,envmap_pars_fragment:fg,envmap_pars_vertex:pg,envmap_physical_pars_fragment:Eg,envmap_vertex:mg,fog_vertex:gg,fog_pars_vertex:xg,fog_fragment:bg,fog_pars_fragment:vg,gradientmap_pars_fragment:_g,lightmap_pars_fragment:yg,lights_lambert_fragment:Mg,lights_lambert_pars_fragment:Sg,lights_pars_begin:wg,lights_toon_fragment:Tg,lights_toon_pars_fragment:Ag,lights_phong_fragment:Rg,lights_phong_pars_fragment:Cg,lights_physical_fragment:Pg,lights_physical_pars_fragment:Ig,lights_fragment_begin:Lg,lights_fragment_maps:Dg,lights_fragment_end:Fg,lightprobes_pars_fragment:Ng,logdepthbuf_fragment:Ug,logdepthbuf_pars_fragment:Og,logdepthbuf_pars_vertex:Bg,logdepthbuf_vertex:kg,map_fragment:zg,map_pars_fragment:Hg,map_particle_fragment:Gg,map_particle_pars_fragment:Vg,metalnessmap_fragment:Wg,metalnessmap_pars_fragment:qg,morphinstance_vertex:Xg,morphcolor_vertex:jg,morphnormal_vertex:Kg,morphtarget_pars_vertex:Jg,morphtarget_vertex:Yg,normal_fragment_begin:Zg,normal_fragment_maps:$g,normal_pars_fragment:Qg,normal_pars_vertex:e0,normal_vertex:t0,normalmap_pars_fragment:n0,clearcoat_normal_fragment_begin:i0,clearcoat_normal_fragment_maps:s0,clearcoat_pars_fragment:r0,iridescence_pars_fragment:a0,opaque_fragment:o0,packing:c0,premultiplied_alpha_fragment:l0,project_vertex:u0,dithering_fragment:h0,dithering_pars_fragment:d0,roughnessmap_fragment:f0,roughnessmap_pars_fragment:p0,shadowmap_pars_fragment:m0,shadowmap_pars_vertex:g0,shadowmap_vertex:x0,shadowmask_pars_fragment:b0,skinbase_vertex:v0,skinning_pars_vertex:_0,skinning_vertex:y0,skinnormal_vertex:M0,specularmap_fragment:S0,specularmap_pars_fragment:w0,tonemapping_fragment:E0,tonemapping_pars_fragment:T0,transmission_fragment:A0,transmission_pars_fragment:R0,uv_pars_fragment:C0,uv_pars_vertex:P0,uv_vertex:I0,worldpos_vertex:L0,background_vert:D0,background_frag:F0,backgroundCube_vert:N0,backgroundCube_frag:U0,cube_vert:O0,cube_frag:B0,depth_vert:k0,depth_frag:z0,distance_vert:H0,distance_frag:G0,equirect_vert:V0,equirect_frag:W0,linedashed_vert:q0,linedashed_frag:X0,meshbasic_vert:j0,meshbasic_frag:K0,meshlambert_vert:J0,meshlambert_frag:Y0,meshmatcap_vert:Z0,meshmatcap_frag:$0,meshnormal_vert:Q0,meshnormal_frag:ex,meshphong_vert:tx,meshphong_frag:nx,meshphysical_vert:ix,meshphysical_frag:sx,meshtoon_vert:rx,meshtoon_frag:ax,points_vert:ox,points_frag:cx,shadow_vert:lx,shadow_frag:ux,sprite_vert:hx,sprite_frag:dx},qe={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xt}},envmap:{envMap:{value:null},envMapRotation:{value:new xt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xt},normalScale:{value:new Je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0},uvTransform:{value:new xt}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new Je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}}},$n={basic:{uniforms:Dn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.fog]),vertexShader:bt.meshbasic_vert,fragmentShader:bt.meshbasic_frag},lambert:{uniforms:Dn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new ke(0)},envMapIntensity:{value:1}}]),vertexShader:bt.meshlambert_vert,fragmentShader:bt.meshlambert_frag},phong:{uniforms:Dn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:bt.meshphong_vert,fragmentShader:bt.meshphong_frag},standard:{uniforms:Dn([qe.common,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.roughnessmap,qe.metalnessmap,qe.fog,qe.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag},toon:{uniforms:Dn([qe.common,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.gradientmap,qe.fog,qe.lights,{emissive:{value:new ke(0)}}]),vertexShader:bt.meshtoon_vert,fragmentShader:bt.meshtoon_frag},matcap:{uniforms:Dn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,{matcap:{value:null}}]),vertexShader:bt.meshmatcap_vert,fragmentShader:bt.meshmatcap_frag},points:{uniforms:Dn([qe.points,qe.fog]),vertexShader:bt.points_vert,fragmentShader:bt.points_frag},dashed:{uniforms:Dn([qe.common,qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:bt.linedashed_vert,fragmentShader:bt.linedashed_frag},depth:{uniforms:Dn([qe.common,qe.displacementmap]),vertexShader:bt.depth_vert,fragmentShader:bt.depth_frag},normal:{uniforms:Dn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,{opacity:{value:1}}]),vertexShader:bt.meshnormal_vert,fragmentShader:bt.meshnormal_frag},sprite:{uniforms:Dn([qe.sprite,qe.fog]),vertexShader:bt.sprite_vert,fragmentShader:bt.sprite_frag},background:{uniforms:{uvTransform:{value:new xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:bt.background_vert,fragmentShader:bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xt}},vertexShader:bt.backgroundCube_vert,fragmentShader:bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:bt.cube_vert,fragmentShader:bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:bt.equirect_vert,fragmentShader:bt.equirect_frag},distance:{uniforms:Dn([qe.common,qe.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:bt.distance_vert,fragmentShader:bt.distance_frag},shadow:{uniforms:Dn([qe.lights,qe.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:bt.shadow_vert,fragmentShader:bt.shadow_frag}};$n.physical={uniforms:Dn([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xt},clearcoatNormalScale:{value:new Je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new xt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xt},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xt},transmissionSamplerSize:{value:new Je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xt},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xt},anisotropyVector:{value:new Je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xt}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag};var Nc={r:0,b:0,g:0},fx=new Ke,Lf=new xt;Lf.set(-1,0,0,0,1,0,0,0,1);function px(s,e,t,n,i,r){let a=new ke(0),o=i===!0?0:1,c,l,u=null,h=0,f=null;function d(x){let y=x.isScene===!0?x.background:null;if(y&&y.isTexture){let _=x.backgroundBlurriness>0;y=e.get(y,_)}return y}function g(x){let y=!1,_=d(x);_===null?m(a,o):_&&_.isColor&&(m(_,1),y=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(x,y){let _=d(y);_&&_.isCubeTexture?(l===void 0&&(l=new ut(new Sn(1,1,1),new Lt({name:"BackgroundCubeMaterial",uniforms:Ys($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,w,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(fx.makeRotationFromEuler(y.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Lf),l.material.toneMapped=Tt.getTransfer(_.colorSpace)!==Bt,(u!==_||h!==_.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=_,h=_.version,f=s.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new ut(new qt(2,2),new Lt({name:"BackgroundMaterial",uniforms:Ys($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Tt.getTransfer(_.colorSpace)!==Bt,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||h!==_.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=_,h=_.version,f=s.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function m(x,y){x.getRGB(Nc,bu(s)),t.buffers.color.setClear(Nc.r,Nc.g,Nc.b,y,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,y=1){a.set(x),o=y,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,m(a,o)},render:g,addToRenderList:v,dispose:p}}function mx(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,a=!1;function o(A,P,B,I,V){let X=!1,G=h(A,I,B,P);r!==G&&(r=G,l(r.object)),X=d(A,I,B,V),X&&g(A,I,B,V),V!==null&&e.update(V,s.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,_(A,P,B,I),V!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function c(){return s.createVertexArray()}function l(A){return s.bindVertexArray(A)}function u(A){return s.deleteVertexArray(A)}function h(A,P,B,I){let V=I.wireframe===!0,X=n[P.id];X===void 0&&(X={},n[P.id]=X);let G=A.isInstancedMesh===!0?A.id:0,le=X[G];le===void 0&&(le={},X[G]=le);let J=le[B.id];J===void 0&&(J={},le[B.id]=J);let j=J[V];return j===void 0&&(j=f(c()),J[V]=j),j}function f(A){let P=[],B=[],I=[];for(let V=0;V<t;V++)P[V]=0,B[V]=0,I[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:B,attributeDivisors:I,object:A,attributes:{},index:null}}function d(A,P,B,I){let V=r.attributes,X=P.attributes,G=0,le=B.getAttributes();for(let J in le)if(le[J].location>=0){let Z=V[J],Pe=X[J];if(Pe===void 0&&(J==="instanceMatrix"&&A.instanceMatrix&&(Pe=A.instanceMatrix),J==="instanceColor"&&A.instanceColor&&(Pe=A.instanceColor)),Z===void 0||Z.attribute!==Pe||Pe&&Z.data!==Pe.data)return!0;G++}return r.attributesNum!==G||r.index!==I}function g(A,P,B,I){let V={},X=P.attributes,G=0,le=B.getAttributes();for(let J in le)if(le[J].location>=0){let Z=X[J];Z===void 0&&(J==="instanceMatrix"&&A.instanceMatrix&&(Z=A.instanceMatrix),J==="instanceColor"&&A.instanceColor&&(Z=A.instanceColor));let Pe={};Pe.attribute=Z,Z&&Z.data&&(Pe.data=Z.data),V[J]=Pe,G++}r.attributes=V,r.attributesNum=G,r.index=I}function v(){let A=r.newAttributes;for(let P=0,B=A.length;P<B;P++)A[P]=0}function m(A){p(A,0)}function p(A,P){let B=r.newAttributes,I=r.enabledAttributes,V=r.attributeDivisors;B[A]=1,I[A]===0&&(s.enableVertexAttribArray(A),I[A]=1),V[A]!==P&&(s.vertexAttribDivisor(A,P),V[A]=P)}function x(){let A=r.newAttributes,P=r.enabledAttributes;for(let B=0,I=P.length;B<I;B++)P[B]!==A[B]&&(s.disableVertexAttribArray(B),P[B]=0)}function y(A,P,B,I,V,X,G){G===!0?s.vertexAttribIPointer(A,P,B,V,X):s.vertexAttribPointer(A,P,B,I,V,X)}function _(A,P,B,I){v();let V=I.attributes,X=B.getAttributes(),G=P.defaultAttributeValues;for(let le in X){let J=X[le];if(J.location>=0){let j=V[le];if(j===void 0&&(le==="instanceMatrix"&&A.instanceMatrix&&(j=A.instanceMatrix),le==="instanceColor"&&A.instanceColor&&(j=A.instanceColor)),j!==void 0){let Z=j.normalized,Pe=j.itemSize,We=e.get(j);if(We===void 0)continue;let re=We.buffer,Ae=We.type,he=We.bytesPerElement,O=Ae===s.INT||Ae===s.UNSIGNED_INT||j.gpuType===Jo;if(j.isInterleavedBufferAttribute){let U=j.data,ee=U.isInterleavedBuffer===!0?U.stride:U.itemSize,fe=j.offset;if(U.isInstancedInterleavedBuffer||U.isInstancedBufferAttribute){for(let te=0;te<J.locationSize;te++)p(J.location+te,U.meshPerAttribute);A.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let te=0;te<J.locationSize;te++)m(J.location+te);s.bindBuffer(s.ARRAY_BUFFER,re);for(let te=0;te<J.locationSize;te++)y(J.location+te,Pe/J.locationSize,Ae,Z,ee*he,(fe+Pe/J.locationSize*te)*he,O)}else{if(j.isInstancedBufferAttribute){for(let U=0;U<J.locationSize;U++)p(J.location+U,j.meshPerAttribute);A.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let U=0;U<J.locationSize;U++)m(J.location+U);s.bindBuffer(s.ARRAY_BUFFER,re);for(let U=0;U<J.locationSize;U++)y(J.location+U,Pe/J.locationSize,Ae,Z,Pe*he,Pe/J.locationSize*U*he,O)}}else if(G!==void 0){let Z=G[le];if(Z!==void 0)switch(Z.length){case 2:s.vertexAttrib2fv(J.location,Z);break;case 3:s.vertexAttrib3fv(J.location,Z);break;case 4:s.vertexAttrib4fv(J.location,Z);break;default:s.vertexAttrib1fv(J.location,Z)}}}}x()}function S(){F();for(let A in n){let P=n[A];for(let B in P){let I=P[B];for(let V in I){let X=I[V];for(let G in X)u(X[G].object),delete X[G];delete I[V]}}delete n[A]}}function w(A){if(n[A.id]===void 0)return;let P=n[A.id];for(let B in P){let I=P[B];for(let V in I){let X=I[V];for(let G in X)u(X[G].object),delete X[G];delete I[V]}}delete n[A.id]}function b(A){for(let P in n){let B=n[P];for(let I in B){let V=B[I];if(V[A.id]===void 0)continue;let X=V[A.id];for(let G in X)u(X[G].object),delete X[G];delete V[A.id]}}}function T(A){for(let P in n){let B=n[P],I=A.isInstancedMesh===!0?A.id:0,V=B[I];if(V!==void 0){for(let X in V){let G=V[X];for(let le in G)u(G[le].object),delete G[le];delete V[X]}delete B[I],Object.keys(B).length===0&&delete n[P]}}}function F(){C(),a=!0,r!==i&&(r=i,l(r.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:F,resetDefaultState:C,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfObject:T,releaseStatesOfProgram:b,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function gx(s,e,t){let n;function i(c){n=c}function r(c,l){s.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,u){u!==0&&(s.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let f=0;for(let d=0;d<u;d++)f+=l[d];t.update(f,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function xx(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(b){return!(b!==ci&&n.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let T=b===dn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==zn&&b!==Zn&&!T&&n.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function c(b){if(b==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(ct("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&ct("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&ct("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=s.getParameter(s.MAX_SAMPLES),w=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:_,maxSamples:S,samples:w}}function bx(s){let e=this,t=null,n=0,i=!1,r=!1,a=new Xn,o=new xt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||i;return i=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,p=s.get(h);if(!i||g===null||g.length===0||r&&!m)r?u(null):l();else{let x=r?0:n,y=x*4,_=p.clippingState||null;c.value=_,_=u(g,f,y,d);for(let S=0;S!==y;++S)_[S]=t[S];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,g){let v=h!==null?h.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let p=d+v*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,_=d;y!==v;++y,_+=4)a.copy(h[y]).applyMatrix4(x,o),a.normal.toArray(m,_),m[_+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var Zs=class extends hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new ma(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Sn(5,5,5),r=new Lt({name:"CubemapFromEquirect",uniforms:Ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:En,blending:yi});r.uniforms.tEquirect.value=t;let a=new ut(i,r),o=t.minFilter;return t.minFilter===Ln&&(t.minFilter=rn),new Cr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},uf=256,vx=3,_x=20,Df=256,Ff=16,yx=3,Mx=new N,Sx=new ke,Or=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Cr(1,10,null),this._boxMesh=new ut(new Sn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=Mx}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,g=c.autoClearStencil,v=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(e.background=c.getClearColor(Sx));let m=new Cr(n,i,u);return m.position.copy(o),m.update(c,e),c.autoClear=h,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=g,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ff(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=df(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(uf,pu(e))}_fromTexture(e,t){e.mapping===js||e.mapping===Ir?this._setSize(e.image.length===0?uf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=hf(e,!1,!1),n=Math.log2(e)-vx;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=hf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===js||e.mapping===Ir?(this._cubemapMaterial===null&&(this._cubemapMaterial=ff()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=df()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=wx(),this._integrationMaterial=Ex());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Ff);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-yx)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(Df*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Tx());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(r,0,n)}};function hf(s,e,t){return new Zs(s,{minFilter:Ln,generateMipmaps:e,type:dn,colorSpace:On,depthBuffer:t})}function Ua(s,e,t){return new Lt({name:s,uniforms:e,vertexShader:bt.cube_vert,fragmentShader:t,side:En,blending:yi,depthTest:!1,depthWrite:!1})}function wx(){return Ua("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Df}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ex(){return Ua("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ff}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Tx(){return Ua("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_x}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function df(){return Ua("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function ff(){return Ua("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ax(s){let e=new WeakMap,t=new WeakMap,n=null;function i(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Xo||d===jo)if(e.has(f)){let g=e.get(f).texture;return o(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let v=new Zs(g.height);return v.fromEquirectangularTexture(s,f),e.set(f,v),f.addEventListener("dispose",l),o(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,g=d===Xo||d===jo,v=d===js||d===Ir;if(g||v){let m=t.get(f),p=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return n===null&&(n=new Or(s)),m=g?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let x=f.image;return g&&x&&x.height>0||v&&x&&c(x)?(n===null&&(n=new Or(s)),m=g?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function o(f,d){return d===Xo?f.mapping=js:d===jo&&(f.mapping=Ir),f}function c(f){let d=0,g=6;for(let v=0;v<g;v++)f[v]!==void 0&&d++;return d===g}function l(f){let d=f.target;d.removeEventListener("dispose",l);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:h}}function Rx(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Ds("WebGLRenderer: "+n+" extension not supported."),i}}}function Cx(s,e,t,n){let i={},r=new WeakMap,a=new FinalizationRegistry(g=>delete i[g]);function o(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete i[g.id],a.unregister(g);let v=r.get(g);v&&(e.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,v){return i[v.id]!==void 0||(v.addEventListener("dispose",o),i[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function u(g){let v=g.attributes;for(let m in v)e.update(v[m],s.ARRAY_BUFFER)}function h(g){let v=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let x=v!==null?v.array.length:m.array.length/3-1,y=m.count>=65535?la:ca,_=new y(Math.ceil(x/3)*6,1),S=_.array;if(v!==null){let b=v.array;p=v.version;for(let T=0,F=0;T<x;T+=3){let C=b[T+0],A=b[T+1],P=b[T+2];S[F++]=C,S[F++]=A,S[F++]=A,S[F++]=P,S[F++]=P,S[F++]=C}}else{p=m.version;for(let b=0,T=0;b<x;b+=3){let F=b+0,C=b+1,A=b+2;S[T++]=F,S[T++]=C,S[T++]=C,S[T++]=A,S[T++]=A,S[T++]=F}}_.version=p;let w=r.get(g);w&&e.remove(w),r.set(g,_)}function f(g){let v=r.get(g);if(v){let m=g.index;m!==null&&v.version<m.version&&h(g)}else h(g);return r.get(g)}function d(){for(let g in i){let v=i[g].deref();v!==void 0&&c(v)}}return{get:l,update:u,getWireframeAttribute:f,dispose:d}}function Px(s,e,t){let n;function i(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,f){s.drawElements(n,f,r,h*a),t.update(f,n,1)}function l(h,f,d){d!==0&&(s.drawElementsInstanced(n,f,r,h*a,d),t.update(f,n,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,d);let v=0;for(let m=0;m<d;m++)v+=f[m];t.update(v,n,1)}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Ix(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:gt("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Lx(s,e,t){let n=new WeakMap,i=new vt;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==h){let F=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",F)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],y=0;d===!0&&(y=1),g===!0&&(y=2),v===!0&&(y=3);let _=o.attributes.position.count*y,S=1;_>e.maxTextureSize&&(S=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let w=new Float32Array(_*S*4*h),b=new aa(w,_,S,h);b.type=Zn,b.needsUpdate=!0;let T=y*4;for(let C=0;C<h;C++){let A=m[C],P=p[C],B=x[C],I=_*S*4*C;for(let V=0;V<A.count;V++){let X=V*T;d===!0&&(i.fromBufferAttribute(A,V),w[I+X+0]=i.x,w[I+X+1]=i.y,w[I+X+2]=i.z,w[I+X+3]=0),g===!0&&(i.fromBufferAttribute(P,V),w[I+X+4]=i.x,w[I+X+5]=i.y,w[I+X+6]=i.z,w[I+X+7]=0),v===!0&&(i.fromBufferAttribute(B,V),w[I+X+8]=i.x,w[I+X+9]=i.y,w[I+X+10]=i.z,w[I+X+11]=B.itemSize===4?i.w:1)}}f={count:h,texture:b,size:new Je(_,S)},n.set(o,f),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];let g=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Dx(s,e,t,n,i){let r=new WeakMap;function a(l){let u=i.render.frame,h=l.geometry,f=e.get(l,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function o(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var Fx={[jl]:"LINEAR_TONE_MAPPING",[Kl]:"REINHARD_TONE_MAPPING",[Jl]:"CINEON_TONE_MAPPING",[Yl]:"ACES_FILMIC_TONE_MAPPING",[$l]:"AGX_TONE_MAPPING",[Ql]:"NEUTRAL_TONE_MAPPING",[Zl]:"CUSTOM_TONE_MAPPING"};function Nx(s,e,t,n,i,r){let a=new hn(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new Ot;u.setAttribute("position",new yt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new yt([0,2,0,0,2,0],2));let h=new No({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new ut(u,h),d=new In(-1,1,1,-1,0,1),g=null,v=null,m=!1,p,x=null,y=[],_=!1;this.setSize=function(S,w){a.setSize(S,w),o!==null&&o.setSize(S,w),c!==null&&c.setSize(S,w);for(let b=0;b<y.length;b++){let T=y[b];T.setSize&&T.setSize(S,w)}},this.setEffects=function(S){y=S,_=y.length>0&&y[0].isRenderPass===!0;let w=a.width,b=a.height;y.length>0&&o===null&&(o=new hn(w,b,{type:dn,depthBuffer:!1,stencilBuffer:!1}),c=new hn(w,b,{type:dn,depthBuffer:!1,stencilBuffer:!1}));let T=i===!0&&y.some(F=>F.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&l===null&&(l=new _i(w,b),r===!0&&(l.format=$i,l.type=Js)),a.dispose(),a.depthTexture=T?l:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let F=0;F<y.length;F++){let C=y[F];C.setSize&&C.setSize(w,b),T&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(l)}},this.begin=function(S,w){if(m||S.toneMapping===oi&&y.length===0)return!1;if(x=w,w!==null){let b=w.width,T=w.height;(a.width!==b||a.height!==T)&&this.setSize(b,T)}return _===!1&&S.setRenderTarget(a),p=S.toneMapping,S.toneMapping=oi,!0},this.hasRenderPass=function(){return _},this.end=function(S,w){S.toneMapping=p,m=!0;let b=a,T=o;for(let F=0;F<y.length;F++){let C=y[F];C.enabled!==!1&&(C.render(S,T,b,w),C.needsSwap!==!1&&(b=T,T=T===o?c:o))}if(g!==S.outputColorSpace||v!==S.toneMapping){g=S.outputColorSpace,v=S.toneMapping,h.defines={},Tt.getTransfer(g)===Bt&&(h.defines.SRGB_TRANSFER="");let F=Fx[v];F&&(h.defines[F]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=b.texture,S.setRenderTarget(x),S.render(f,d),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var Nf=new on,Uf=new _i(1,1),Of=new ga(1),Bf=new aa,kf=new Po,zf=new ma,pf=[],mf=[],gf=new Float32Array(16),xf=new Float32Array(9),bf=new Float32Array(4);function Br(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=pf[i];if(r===void 0&&(r=new Float32Array(i),pf[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function mn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function gn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Bc(s,e){let t=mf[e];t===void 0&&(t=new Int32Array(e),mf[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Ux(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Ox(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;s.uniform2fv(this.addr,e),gn(t,e)}}function Bx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(mn(t,e))return;s.uniform3fv(this.addr,e),gn(t,e)}}function kx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;s.uniform4fv(this.addr,e),gn(t,e)}}function zx(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;bf.set(n),s.uniformMatrix2fv(this.addr,!1,bf),gn(t,n)}}function Hx(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;xf.set(n),s.uniformMatrix3fv(this.addr,!1,xf),gn(t,n)}}function Gx(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;gf.set(n),s.uniformMatrix4fv(this.addr,!1,gf),gn(t,n)}}function Vx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Wx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;s.uniform2iv(this.addr,e),gn(t,e)}}function qx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;s.uniform3iv(this.addr,e),gn(t,e)}}function Xx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;s.uniform4iv(this.addr,e),gn(t,e)}}function jx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Kx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;s.uniform2uiv(this.addr,e),gn(t,e)}}function Jx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;s.uniform3uiv(this.addr,e),gn(t,e)}}function Yx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;s.uniform4uiv(this.addr,e),gn(t,e)}}function kc(s){return s.version===0&&(s.compareFunction=uu,s.needsUpdate=!0),s}function Zx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=kc(Uf):r=Nf,t.setTexture2D(e||r,i)}function $x(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||kf,i)}function Qx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=kc(Of):r=zf,t.setTextureCube(e||r,i)}function eb(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Bf,i)}function tb(s){switch(s){case 5126:return Ux;case 35664:return Ox;case 35665:return Bx;case 35666:return kx;case 35674:return zx;case 35675:return Hx;case 35676:return Gx;case 5124:case 35670:return Vx;case 35667:case 35671:return Wx;case 35668:case 35672:return qx;case 35669:case 35673:return Xx;case 5125:return jx;case 36294:return Kx;case 36295:return Jx;case 36296:return Yx;case 35678:case 36198:case 36298:case 36306:case 35682:return Zx;case 35679:case 36299:case 36307:return $x;case 35680:case 36300:case 36308:case 36293:return Qx;case 36289:case 36303:case 36311:case 36292:return eb}}function nb(s,e){s.uniform1fv(this.addr,e)}function ib(s,e){let t=Br(e,this.size,2);s.uniform2fv(this.addr,t)}function sb(s,e){let t=Br(e,this.size,3);s.uniform3fv(this.addr,t)}function rb(s,e){let t=Br(e,this.size,4);s.uniform4fv(this.addr,t)}function ab(s,e){let t=Br(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function ob(s,e){let t=Br(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function cb(s,e){let t=Br(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function lb(s,e){s.uniform1iv(this.addr,e)}function ub(s,e){s.uniform2iv(this.addr,e)}function hb(s,e){s.uniform3iv(this.addr,e)}function db(s,e){s.uniform4iv(this.addr,e)}function fb(s,e){s.uniform1uiv(this.addr,e)}function pb(s,e){s.uniform2uiv(this.addr,e)}function mb(s,e){s.uniform3uiv(this.addr,e)}function gb(s,e){s.uniform4uiv(this.addr,e)}function xb(s,e,t){let n=this.cache,i=e.length,r=Bc(t,i);mn(n,r)||(s.uniform1iv(this.addr,r),gn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=kc(Uf):a=Nf;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function bb(s,e,t){let n=this.cache,i=e.length,r=Bc(t,i);mn(n,r)||(s.uniform1iv(this.addr,r),gn(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||kf,r[a])}function vb(s,e,t){let n=this.cache,i=e.length,r=Bc(t,i);mn(n,r)||(s.uniform1iv(this.addr,r),gn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=kc(Of):a=zf;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,r[o])}function _b(s,e,t){let n=this.cache,i=e.length,r=Bc(t,i);mn(n,r)||(s.uniform1iv(this.addr,r),gn(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Bf,r[a])}function yb(s){switch(s){case 5126:return nb;case 35664:return ib;case 35665:return sb;case 35666:return rb;case 35674:return ab;case 35675:return ob;case 35676:return cb;case 5124:case 35670:return lb;case 35667:case 35671:return ub;case 35668:case 35672:return hb;case 35669:case 35673:return db;case 5125:return fb;case 36294:return pb;case 36295:return mb;case 36296:return gb;case 35678:case 36198:case 36298:case 36306:case 35682:return xb;case 35679:case 36299:case 36307:return bb;case 35680:case 36300:case 36308:case 36293:return vb;case 36289:case 36303:case 36311:case 36292:return _b}}var wu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=tb(t.type)}},Eu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=yb(t.type)}},Tu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},Mu=/(\w+)(\])?(\[|\.)?/g;function vf(s,e){s.seq.push(e),s.map[e.id]=e}function Mb(s,e,t){let n=s.name,i=n.length;for(Mu.lastIndex=0;;){let r=Mu.exec(n),a=Mu.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){vf(t,l===void 0?new wu(o,s,e):new Eu(o,s,e));break}else{let h=t.map[o];h===void 0&&(h=new Tu(o),vf(t,h)),t=h}}}var Ur=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Mb(o,c,this)}let i=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function _f(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Sb=37297,wb=0;function Eb(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var yf=new xt;function Tb(s){Tt._getMatrix(yf,Tt.workingColorSpace,s);let e=`mat3( ${yf.elements.map(t=>t.toFixed(4))} )`;switch(Tt.getTransfer(s)){case sa:return[e,"LinearTransferOETF"];case Bt:return[e,"sRGBTransferOETF"];default:return ct("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Mf(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Eb(s.getShaderSource(e),o)}else return r}function Ab(s,e){let t=Tb(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Rb={[jl]:"Linear",[Kl]:"Reinhard",[Jl]:"Cineon",[Yl]:"ACESFilmic",[$l]:"AgX",[Ql]:"Neutral",[Zl]:"Custom"};function Cb(s,e){let t=Rb[e];return t===void 0?(ct("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Uc=new N;function Pb(){Tt.getLuminanceCoefficients(Uc);let s=Uc.x.toFixed(4),e=Uc.y.toFixed(4),t=Uc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ib(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Na).join(`
`)}function Lb(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Db(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Na(s){return s!==""}function Sf(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function wf(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Fb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Au(s){return s.replace(Fb,Nb)}function Nb(s,e){let t=bt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Au(t)}var Ub=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ef(s){return s.replace(Ub,Ob)}function Ob(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Tf(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Bb={[qs]:"SHADOWMAP_TYPE_PCF",[Pr]:"SHADOWMAP_TYPE_VSM"};function kb(s){return Bb[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var zb={[Ir]:"ENVMAP_MODE_REFRACTION"};function Hb(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":zb[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Gb={[Xl]:"ENVMAP_BLENDING_MULTIPLY",[zd]:"ENVMAP_BLENDING_MIX",[Hd]:"ENVMAP_BLENDING_ADD"};function Vb(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Gb[s.combine]||"ENVMAP_BLENDING_NONE"}function Wb(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=kb(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Hb(t),h=Vb(t),f=Ib(t),d=Lb(r),g=i.createProgram(),v,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Na).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Na).join(`
`),m.length>0&&(m+=`
`)):(v=[Tf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Na).join(`
`),m=[Tf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==oi?"#define TONE_MAPPING":"",t.toneMapping!==oi?bt.tonemapping_pars_fragment:"",t.toneMapping!==oi?Cb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",bt.colorspace_pars_fragment,Ab("linearToOutputTexel",t.outputColorSpace),Pb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Na).join(`
`)),a=Au(a),a=Sf(a,t),a=wf(a,t),o=Au(o),o=Sf(o,t),o=wf(o,t),a=Ef(a),o=Ef(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===du?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===du?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=p+v+a,y=p+m+o,_=_f(i,i.VERTEX_SHADER,x),S=_f(i,i.FRAGMENT_SHADER,y);i.attachShader(g,_),i.attachShader(g,S),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function w(C){if(s.debug.checkShaderErrors){let A=i.getProgramInfoLog(g)||"",P=i.getShaderInfoLog(_)||"",B=i.getShaderInfoLog(S)||"",I=A.trim(),V=P.trim(),X=B.trim(),G=!0,le=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,_,S);else{let J=Mf(i,_,"vertex"),j=Mf(i,S,"fragment");gt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+I+`
`+J+`
`+j)}else I!==""?ct("WebGLProgram: Program Info Log:",I):(V===""||X==="")&&(le=!1);le&&(C.diagnostics={runnable:G,programLog:I,vertexShader:{log:V,prefix:v},fragmentShader:{log:X,prefix:m}})}i.deleteShader(_),i.deleteShader(S),b=new Ur(i,g),T=Db(i,g)}let b;this.getUniforms=function(){return b===void 0&&w(this),b};let T;this.getAttributes=function(){return T===void 0&&w(this),T};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=i.getProgramParameter(g,Sb)),F},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=wb++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=_,this.fragmentShader=S,this}var qb=0,Ru=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Cu(e),t.set(e,n)),n}},Cu=class{constructor(e){this.id=qb++,this.code=e,this.usedTimes=0}};function Xb(s){return s===bs||s===Ia||s===La}function jb(s,e,t,n,i,r){let a=new oa,o=new Ru,c=new Set,l=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,T,F,C,A,P){let B=C.fog,I=A.geometry,V=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?C.environment:null,X=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,G=e.get(b.envMap||V,X),le=f[b.type],J=n.precision;b.precision!==null&&(J=n.getMaxPrecision(b.precision),J!==b.precision&&ct("WebGLProgram.getParameters:",b.precision,"not supported, using",J,"instead."));let j=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,Z=j!==void 0?j.length:0,Pe=0;I.morphAttributes.position!==void 0&&(Pe=1),I.morphAttributes.normal!==void 0&&(Pe=2),I.morphAttributes.color!==void 0&&(Pe=3);let We,re,Ae,he;if(le){let xe=$n[le];We=xe.vertexShader,re=xe.fragmentShader}else{We=b.vertexShader,re=b.fragmentShader;let xe=o.getVertexShaderStage(b),ft=o.getFragmentShaderStage(b);o.update(b,xe,ft),Ae=xe.id,he=ft.id}let O=s.getRenderTarget(),U=s.state.buffers.depth.getReversed(),ee=A.isInstancedMesh===!0,fe=A.isBatchedMesh===!0,te=!!b.map,pe=!!b.matcap,H=!!G,se=H&&G.isPMREMTexture===!0,we=!!b.aoMap,Ce=!!b.lightMap,Te=!!b.bumpMap&&b.wireframe===!1,ze=!!b.normalMap,rt=!!b.displacementMap,$e=!!b.emissiveMap,pt=!!b.metalnessMap,Ct=!!b.roughnessMap,Kt=b.anisotropy>0,z=b.clearcoat>0,Ht=b.diffuseRoughness>0,St=b.dispersion>0,Dt=b.retroreflectivity>0,Oe=b.iridescence>0,Gt=b.sheen>0,ae=b.transmission>0,Ve=Kt&&!!b.anisotropyMap,R=z&&!!b.clearcoatMap,M=z&&!!b.clearcoatNormalMap,W=z&&!!b.clearcoatRoughnessMap,ye=Ht&&!!b.diffuseRoughnessMap,de=Oe&&!!b.iridescenceMap,Re=Oe&&!!b.iridescenceThicknessMap,Ie=Gt&&!!b.sheenColorMap,ce=Gt&&!!b.sheenRoughnessMap,ue=!!b.specularMap,Ee=!!b.specularColorMap,D=!!b.specularIntensityMap,Q=ae&&!!b.transmissionMap,ne=ae&&!!b.thicknessMap,Se=!!b.gradientMap,ve=!!b.alphaMap,K=b.alphaTest>0,_e=!!b.alphaHash,De=!!b.extensions,me=oi;b.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(me=s.toneMapping);let Ne=se?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Xe={shaderID:le,shaderType:b.type,shaderName:b.name,vertexShader:We,fragmentShader:re,defines:b.defines,customVertexShaderID:Ae,customFragmentShaderID:he,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:J,batching:fe,batchingColor:fe&&A._colorsTexture!==null,instancing:ee,instancingColor:ee&&A.instanceColor!==null,instancingMorph:ee&&A.morphTexture!==null,outputColorSpace:O===null?s.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Tt.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:te,matcap:pe,envMap:H,envMapMode:H&&G.mapping,envMapPMREM:se,envMapMaxLod:se?Ne.length-1:null,envMapSize:se?Ne[0].width:null,aoMap:we,lightMap:Ce,bumpMap:Te,normalMap:ze,displacementMap:rt,emissiveMap:$e,normalMapObjectSpace:ze&&b.normalMapType===Kd,normalMapTangentSpace:ze&&b.normalMapType===Dc,packedNormalMap:ze&&b.normalMapType===Dc&&Xb(b.normalMap.format),metalnessMap:pt,roughnessMap:Ct,anisotropy:Kt,anisotropyMap:Ve,clearcoat:z,clearcoatMap:R,clearcoatNormalMap:M,clearcoatRoughnessMap:W,diffuseRoughness:Ht,diffuseRoughnessMap:ye,dispersion:St,retroreflection:Dt,iridescence:Oe,iridescenceMap:de,iridescenceThicknessMap:Re,sheen:Gt,sheenColorMap:Ie,sheenRoughnessMap:ce,specularMap:ue,specularColorMap:Ee,specularIntensityMap:D,transmission:ae,transmissionMap:Q,thicknessMap:ne,gradientMap:Se,opaque:b.transparent===!1&&b.blending===xs&&b.alphaToCoverage===!1,alphaMap:ve,alphaTest:K,alphaHash:_e,combine:b.combine,mapUv:te&&d(b.map.channel),aoMapUv:we&&d(b.aoMap.channel),lightMapUv:Ce&&d(b.lightMap.channel),bumpMapUv:Te&&d(b.bumpMap.channel),normalMapUv:ze&&d(b.normalMap.channel),displacementMapUv:rt&&d(b.displacementMap.channel),emissiveMapUv:$e&&d(b.emissiveMap.channel),metalnessMapUv:pt&&d(b.metalnessMap.channel),roughnessMapUv:Ct&&d(b.roughnessMap.channel),anisotropyMapUv:Ve&&d(b.anisotropyMap.channel),clearcoatMapUv:R&&d(b.clearcoatMap.channel),clearcoatNormalMapUv:M&&d(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&d(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&d(b.diffuseRoughnessMap.channel),iridescenceMapUv:de&&d(b.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&d(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&d(b.sheenColorMap.channel),sheenRoughnessMapUv:ce&&d(b.sheenRoughnessMap.channel),specularMapUv:ue&&d(b.specularMap.channel),specularColorMapUv:Ee&&d(b.specularColorMap.channel),specularIntensityMapUv:D&&d(b.specularIntensityMap.channel),transmissionMapUv:Q&&d(b.transmissionMap.channel),thicknessMapUv:ne&&d(b.thicknessMap.channel),alphaMapUv:ve&&d(b.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(ze||Kt),vertexNormals:!!I.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!I.attributes.uv&&(te||ve),fog:!!B,useFog:b.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||I.attributes.normal===void 0&&ze===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:U,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:Pe,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:P.filter(xe=>xe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&F.length>0,shadowMapType:s.shadowMap.type,toneMapping:me,decodeVideoTexture:te&&b.map.isVideoTexture===!0&&Tt.getTransfer(b.map.colorSpace)===Bt,decodeVideoTextureEmissive:$e&&b.emissiveMap.isVideoTexture===!0&&Tt.getTransfer(b.emissiveMap.colorSpace)===Bt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===jt,flipSided:b.side===En,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:De&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&b.extensions.multiDraw===!0||fe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Xe.vertexUv1s=c.has(1),Xe.vertexUv2s=c.has(2),Xe.vertexUv3s=c.has(3),c.clear(),Xe}function v(b){let T=[];if(b.shaderID?T.push(b.shaderID):(T.push(b.customVertexShaderID),T.push(b.customFragmentShaderID)),b.defines!==void 0)for(let F in b.defines)T.push(F),T.push(b.defines[F]);return b.isRawShaderMaterial===!1&&(m(T,b),p(T,b),T.push(s.outputColorSpace)),T.push(b.customProgramCacheKey),T.join()}function m(b,T){b.push(T.precision),b.push(T.outputColorSpace),b.push(T.envMapMode),b.push(T.envMapPMREM),b.push(T.envMapMaxLod),b.push(T.envMapSize),b.push(T.mapUv),b.push(T.alphaMapUv),b.push(T.lightMapUv),b.push(T.aoMapUv),b.push(T.bumpMapUv),b.push(T.normalMapUv),b.push(T.displacementMapUv),b.push(T.emissiveMapUv),b.push(T.metalnessMapUv),b.push(T.roughnessMapUv),b.push(T.anisotropyMapUv),b.push(T.clearcoatMapUv),b.push(T.clearcoatNormalMapUv),b.push(T.clearcoatRoughnessMapUv),b.push(T.diffuseRoughnessMapUv),b.push(T.iridescenceMapUv),b.push(T.iridescenceThicknessMapUv),b.push(T.sheenColorMapUv),b.push(T.sheenRoughnessMapUv),b.push(T.specularMapUv),b.push(T.specularColorMapUv),b.push(T.specularIntensityMapUv),b.push(T.transmissionMapUv),b.push(T.thicknessMapUv),b.push(T.combine),b.push(T.fogExp2),b.push(T.sizeAttenuation),b.push(T.morphTargetsCount),b.push(T.numSunLights),b.push(T.numDirLights),b.push(T.numPointLights),b.push(T.numSpotLights),b.push(T.numSpotLightMaps),b.push(T.numHemiLights),b.push(T.numRectAreaLights),b.push(T.numSunLightShadows),b.push(T.numDirLightShadows),b.push(T.numPointLightShadows),b.push(T.numSpotLightShadows),b.push(T.numSpotLightShadowsWithMaps),b.push(T.numLightProbes),b.push(T.numLightProbeGrids),b.push(T.shadowMapType),b.push(T.toneMapping),b.push(T.numClippingPlanes),b.push(T.numClipIntersection),b.push(T.depthPacking)}function p(b,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function x(b){let T=f[b.type],F;if(T){let C=$n[T];F=of.clone(C.uniforms)}else F=b.uniforms;return F}function y(b,T){let F=u.get(T);return F!==void 0?++F.usedTimes:(F=new Wb(s,T,b,i),l.push(F),u.set(T,F)),F}function _(b){if(--b.usedTimes===0){let T=l.indexOf(b);l[T]=l[l.length-1],l.pop(),u.delete(b.cacheKey),b.destroy()}}function S(b){o.remove(b)}function w(){o.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:x,acquireProgram:y,releaseProgram:_,releaseShaderCache:S,programs:l,dispose:w}}function Kb(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Jb(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Af(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Rf(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,g,v,m,p){let x=s[e];return x===void 0?(x={id:f.id,object:f,geometry:d,material:g,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:m,group:p},s[e]=x):(x.id=f.id,x.object=f,x.geometry=d,x.material=g,x.materialVariant=a(f),x.groupOrder=v,x.renderOrder=f.renderOrder,x.z=m,x.group=p),e++,x}function c(f,d,g,v,m,p,x){x.reversedDepth===!0&&(m=-m);let y=o(f,d,g,v,m,p);g.transmission>0?n.push(y):g.transparent===!0?i.push(y):t.push(y)}function l(f,d,g,v,m,p){let x=o(f,d,g,v,m,p);g.transmission>0?n.unshift(x):g.transparent===!0?i.unshift(x):t.unshift(x)}function u(f,d){t.length>1&&t.sort(f||Jb),n.length>1&&n.sort(d||Af),i.length>1&&i.sort(d||Af)}function h(){for(let f=e,d=s.length;f<d;f++){let g=s[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:c,unshift:l,finish:h,sort:u}}function Yb(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new Rf,s.set(n,[a])):i>=r.length?(a=new Rf,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function Zb(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new ke};break;case"SpotLight":t={position:new N,direction:new N,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new N,halfWidth:new N,halfHeight:new N};break}return s[e.id]=t,t}}}function $b(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Qb=0;function ev(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function tv(s){let e=new Zb,t=$b(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);let i=new N,r=new Ke,a=new Ke;function o(l){let u=0,h=0,f=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,x=0,y=0,_=0,S=0,w=0,b=0,T=0,F=0,C=0;l.sort(ev);for(let P=0,B=l.length;P<B;P++){let I=l[P],V=I.color,X=I.intensity,G=I.distance,le=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===bs?le=I.shadow.map.texture:le=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=V.r*X,h+=V.g*X,f+=V.b*X;else if(I.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(I.sh.coefficients[J],X);C++}else if(I.isSunLight){let J=e.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let j=I.shadow,Z=t.get(I);Z.shadowIntensity=j.intensity,Z.shadowBias=j.bias,Z.shadowNormalBias=j.normalBias,Z.shadowRadius=j.radius,Z.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[g]=Z,n.sunShadowMap[g]=le;let Pe=j.getViewportCount();for(let We=0;We<Pe;We++)n.sunShadowMatrix[v+We]=j.getMatrix(We),n.sunShadowCascade[v+We]=j._cascadeData[We];v+=Pe,g++}n.sun[d]=J,d++}else if(I.isDirectionalLight){let J=e.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let j=I.shadow,Z=t.get(I);Z.shadowIntensity=j.intensity,Z.shadowBias=j.bias,Z.shadowNormalBias=j.normalBias,Z.shadowRadius=j.radius,Z.shadowMapSize=j.mapSize,n.directionalShadow[m]=Z,n.directionalShadowMap[m]=le,n.directionalShadowMatrix[m]=I.shadow.matrix,S++}n.directional[m]=J,m++}else if(I.isSpotLight){let J=e.get(I);J.position.setFromMatrixPosition(I.matrixWorld),J.color.copy(V).multiplyScalar(X),J.distance=G,J.coneCos=Math.cos(I.angle),J.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),J.decay=I.decay,n.spot[x]=J;let j=I.shadow;if(I.map&&(n.spotLightMap[T]=I.map,T++,j.updateMatrices(I),I.castShadow&&F++),n.spotLightMatrix[x]=j.matrix,I.castShadow){let Z=t.get(I);Z.shadowIntensity=j.intensity,Z.shadowBias=j.bias,Z.shadowNormalBias=j.normalBias,Z.shadowRadius=j.radius,Z.shadowMapSize=j.mapSize,n.spotShadow[x]=Z,n.spotShadowMap[x]=le,b++}x++}else if(I.isRectAreaLight){let J=e.get(I);J.color.copy(V).multiplyScalar(X),J.halfWidth.set(I.width*.5,0,0),J.halfHeight.set(0,I.height*.5,0),n.rectArea[y]=J,y++}else if(I.isPointLight){let J=e.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),J.distance=I.distance,J.decay=I.decay,I.castShadow){let j=I.shadow,Z=t.get(I);Z.shadowIntensity=j.intensity,Z.shadowBias=j.bias,Z.shadowNormalBias=j.normalBias,Z.shadowRadius=j.radius,Z.shadowMapSize=j.mapSize,Z.shadowCameraNear=j.camera.near,Z.shadowCameraFar=j.camera.far,n.pointShadow[p]=Z,n.pointShadowMap[p]=le,n.pointShadowMatrix[p]=I.shadow.matrix,w++}n.point[p]=J,p++}else if(I.isHemisphereLight){let J=e.get(I);J.skyColor.copy(I.color).multiplyScalar(X),J.groundColor.copy(I.groundColor).multiplyScalar(X),n.hemi[_]=J,_++}}y>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=qe.LTC_FLOAT_1,n.rectAreaLTC2=qe.LTC_FLOAT_2):(n.rectAreaLTC1=qe.LTC_HALF_1,n.rectAreaLTC2=qe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let A=n.hash;(A.sunLength!==d||A.directionalLength!==m||A.pointLength!==p||A.spotLength!==x||A.rectAreaLength!==y||A.hemiLength!==_||A.numSunShadows!==g||A.numDirectionalShadows!==S||A.numPointShadows!==w||A.numSpotShadows!==b||A.numSpotMaps!==T||A.numLightProbes!==C)&&(n.sun.length=d,n.directional.length=m,n.spot.length=x,n.rectArea.length=y,n.point.length=p,n.hemi.length=_,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+T-F,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=F,n.numLightProbes=C,A.sunLength=d,A.directionalLength=m,A.pointLength=p,A.spotLength=x,A.rectAreaLength=y,A.hemiLength=_,A.numSunShadows=g,A.numDirectionalShadows=S,A.numPointShadows=w,A.numSpotShadows=b,A.numSpotMaps=T,A.numLightProbes=C,n.version=Qb++)}function c(l,u){let h=0,f=0,d=0,g=0,v=0,m=0,p=u.matrixWorldInverse;for(let x=0,y=l.length;x<y;x++){let _=l[x];if(_.isSunLight){let S=n.sun[h];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(p),h++}else if(_.isDirectionalLight){let S=n.directional[f];S.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(p),f++}else if(_.isSpotLight){let S=n.spot[g];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(p),g++}else if(_.isRectAreaLight){let S=n.rectArea[v];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(p),a.identity(),r.copy(_.matrixWorld),r.premultiply(p),a.extractRotation(r),S.halfWidth.set(_.width*.5,0,0),S.halfHeight.set(0,_.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),v++}else if(_.isPointLight){let S=n.point[d];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(p),d++}else if(_.isHemisphereLight){let S=n.hemi[m];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(p),m++}}}return{setup:o,setupView:c,state:n}}function Cf(s){let e=new tv(s),t=[],n=[],i=[];function r(h){u.camera=h,t.length=0,n.length=0,i.length=0}function a(h){h.isLightProbeGrid?i.push(h):t.push(h)}function o(h){n.push(h)}function c(){e.setup(t),i.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function l(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function nv(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new Cf(s),e.set(i,[o])):r>=a.length?(o=new Cf(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var iv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,rv=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],av=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Pf=new Ke,Fa=new N,Su=new N;function ov(s,e,t){let n=new ai,i=new Je,r=new Je,a=new vt,o=new Ar,c=new Uo,l={},u=t.maxTextureSize,h={[Ii]:En,[En]:Ii,[jt]:jt},f=new Lt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Je},radius:{value:4}},vertexShader:iv,fragmentShader:sv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Ot;g.setAttribute("position",new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ut(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qs;let p=this.type;this.render=function(w,b,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===yd&&(ct("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=qs);let F=s.getRenderTarget(),C=s.getActiveCubeFace(),A=s.getActiveMipmapLevel(),P=s.state;P.setBlending(yi),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let B=p!==this.type;B&&b.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(V=>V.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,V=w.length;I<V;I++){let X=w[I],G=X.shadow;if(G===void 0){ct("WebGLShadowMap:",X,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let le=G.getFrameExtents();i.multiply(le),r.copy(G.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/le.x),i.x=r.x*le.x,G.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/le.y),i.y=r.y*le.y,G.mapSize.y=r.y));let J=s.state.buffers.depth.getReversed();if(G.camera._reversedDepth=J,G.map===null||B===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Pr){if(X.isPointLight){ct("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new hn(i.x,i.y,{format:bs,type:dn,minFilter:rn,magFilter:rn,generateMipmaps:!1}),G.map.texture.name=X.name+".shadowMap",G.map.depthTexture=new _i(i.x,i.y,Zn),G.map.depthTexture.name=X.name+".shadowMapDepth",G.map.depthTexture.format=Wi,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=an,G.map.depthTexture.magFilter=an}else X.isPointLight?(G.map=new Zs(i.x),G.map.depthTexture=new ga(i.x,Yn)):(G.map=new hn(i.x,i.y),G.map.depthTexture=new _i(i.x,i.y,Yn)),G.map.depthTexture.name=X.name+".shadowMap",G.map.depthTexture.format=Wi,this.type===qs?(G.map.depthTexture.compareFunction=J?lu:cu,G.map.depthTexture.minFilter=rn,G.map.depthTexture.magFilter=rn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=an,G.map.depthTexture.magFilter=an);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==i.x||G.map.height!==i.y)&&G.map.setSize(i.x,i.y);let j=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();X.isPointLight!==!0&&G.updateMatrices(X,T);let Z=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:T.layers;for(let Pe=0;Pe<j;Pe++){let We=G.getCamera(Pe);if(X.isPointLight){let re=G.camera,Ae=G.matrix,he=X.distance||re.far;he!==re.far&&(re.far=he,re.updateProjectionMatrix()),Fa.setFromMatrixPosition(X.matrixWorld),re.position.copy(Fa),Su.copy(re.position),Su.add(rv[Pe]),re.up.copy(av[Pe]),re.lookAt(Su),re.updateMatrixWorld(),Ae.makeTranslation(-Fa.x,-Fa.y,-Fa.z),Pf.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Pf,re.coordinateSystem,re.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)s.setRenderTarget(G.map,Pe),s.clear();else{Pe===0&&(s.setRenderTarget(G.map),s.clear());let re=G.getViewport(Pe);a.set(r.x*re.x,r.y*re.y,r.x*re.z,r.y*re.w),P.viewport(a)}n=G.getFrustum(Pe),_(b,T,We,X,Z,this.type)}G.isPointLightShadow!==!0&&this.type===Pr&&x(G,T),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(F,C,A)};function x(w,b){let T=e.update(v);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new hn(i.x,i.y,{format:bs,type:dn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(b,null,T,f,v,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(b,null,T,d,v,null)}function y(w,b,T,F){let C=null,A=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(A!==void 0)C=A;else if(C=T.isPointLight===!0?c:o,s.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let P=C.uuid,B=b.uuid,I=l[P];I===void 0&&(I={},l[P]=I);let V=I[B];V===void 0&&(V=C.clone(),I[B]=V,b.addEventListener("dispose",S)),C=V}if(C.visible=b.visible,C.wireframe=b.wireframe,F===Pr?C.side=b.shadowSide!==null?b.shadowSide:b.side:C.side=b.shadowSide!==null?b.shadowSide:h[b.side],C.alphaMap=b.alphaMap,C.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,C.map=b.map,C.clipShadows=b.clipShadows,C.clippingPlanes=b.clippingPlanes,C.clipIntersection=b.clipIntersection,C.displacementMap=b.displacementMap,C.displacementScale=b.displacementScale,C.displacementBias=b.displacementBias,C.wireframeLinewidth=b.wireframeLinewidth,C.linewidth=b.linewidth,T.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let P=s.properties.get(C);P.light=T}return C}function _(w,b,T,F,C,A){if(w.visible===!1)return;if(w.layers.test(C)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&A===Pr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);let I=e.update(w),V=w.material;if(Array.isArray(V)){let X=I.groups;for(let G=0,le=X.length;G<le;G++){let J=X[G],j=V[J.materialIndex];if(j&&j.visible){let Z=y(w,j,F,A);w.onBeforeShadow(s,w,b,T,I,Z,J),s.renderBufferDirect(T,null,I,Z,w,J),w.onAfterShadow(s,w,b,T,I,Z,J)}}}else if(V.visible){let X=y(w,V,F,A);w.onBeforeShadow(s,w,b,T,I,X,null),s.renderBufferDirect(T,null,I,X,w,null),w.onAfterShadow(s,w,b,T,I,X,null)}}let B=w.children;for(let I=0,V=B.length;I<V;I++)_(B[I],b,T,F,C,A)}function S(w){w.target.removeEventListener("dispose",S);for(let T in l){let F=l[T],C=w.target.uuid;C in F&&(F[C].dispose(),delete F[C])}}}function cv(s,e){function t(){let D=!1,Q=new vt,ne=null,Se=new vt(0,0,0,0);return{setMask:function(ve){ne!==ve&&!D&&(s.colorMask(ve,ve,ve,ve),ne=ve)},setLocked:function(ve){D=ve},setClear:function(ve,K,_e,De,me){me===!0&&(ve*=De,K*=De,_e*=De),Q.set(ve,K,_e,De),Se.equals(Q)===!1&&(s.clearColor(ve,K,_e,De),Se.copy(Q))},reset:function(){D=!1,ne=null,Se.set(-1,0,0,0)}}}function n(){let D=!1,Q=!1,ne=null,Se=null,ve=null;return{setReversed:function(K){if(Q!==K){let _e=e.get("EXT_clip_control");K?_e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.ZERO_TO_ONE_EXT):_e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.NEGATIVE_ONE_TO_ONE_EXT),Q=K;let De=ve;ve=null,this.setClear(De)}},getReversed:function(){return Q},setTest:function(K){K?U(s.DEPTH_TEST):ee(s.DEPTH_TEST)},setMask:function(K){ne!==K&&!D&&(s.depthMask(K),ne=K)},setFunc:function(K){if(Q&&(K=rf[K]),Se!==K){switch(K){case yo:s.depthFunc(s.NEVER);break;case Mo:s.depthFunc(s.ALWAYS);break;case So:s.depthFunc(s.LESS);break;case mr:s.depthFunc(s.LEQUAL);break;case wo:s.depthFunc(s.EQUAL);break;case Eo:s.depthFunc(s.GEQUAL);break;case To:s.depthFunc(s.GREATER);break;case Ao:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Se=K}},setLocked:function(K){D=K},setClear:function(K){ve!==K&&(ve=K,Q&&(K=1-K),s.clearDepth(K))},reset:function(){D=!1,ne=null,Se=null,ve=null,Q=!1}}}function i(){let D=!1,Q=null,ne=null,Se=null,ve=null,K=null,_e=null,De=null,me=null;return{setTest:function(Ne){D||(Ne?U(s.STENCIL_TEST):ee(s.STENCIL_TEST))},setMask:function(Ne){Q!==Ne&&!D&&(s.stencilMask(Ne),Q=Ne)},setFunc:function(Ne,Xe,xe){(ne!==Ne||Se!==Xe||ve!==xe)&&(s.stencilFunc(Ne,Xe,xe),ne=Ne,Se=Xe,ve=xe)},setOp:function(Ne,Xe,xe){(K!==Ne||_e!==Xe||De!==xe)&&(s.stencilOp(Ne,Xe,xe),K=Ne,_e=Xe,De=xe)},setLocked:function(Ne){D=Ne},setClear:function(Ne){me!==Ne&&(s.clearStencil(Ne),me=Ne)},reset:function(){D=!1,Q=null,ne=null,Se=null,ve=null,K=null,_e=null,De=null,me=null}}}let r=new t,a=new n,o=new i,c={},l=new WeakMap,u={},h={},f={},d=new WeakMap,g=[],v=null,m=!1,p=null,x=null,y=null,_=null,S=null,w=null,b=null,T=new ke(0,0,0),F=0,C=!1,A=null,P=null,B=null,I=null,V=null,X=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,le=0,J=s.getParameter(s.VERSION);J.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(J)[1]),G=le>=1):J.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),G=le>=2);let j=null,Z={},Pe=s.getParameter(s.SCISSOR_BOX),We=s.getParameter(s.VIEWPORT),re=new vt().fromArray(Pe),Ae=new vt().fromArray(We);function he(D,Q,ne,Se){let ve=new Uint8Array(4),K=s.createTexture();s.bindTexture(D,K),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let _e=0;_e<ne;_e++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(Q,0,s.RGBA,1,1,Se,0,s.RGBA,s.UNSIGNED_BYTE,ve):s.texImage2D(Q+_e,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ve);return K}let O={};O[s.TEXTURE_2D]=he(s.TEXTURE_2D,s.TEXTURE_2D,1),O[s.TEXTURE_CUBE_MAP]=he(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),O[s.TEXTURE_2D_ARRAY]=he(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),O[s.TEXTURE_3D]=he(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),U(s.DEPTH_TEST),a.setFunc(mr),Te(!1),ze(Hl),U(s.CULL_FACE),we(yi);function U(D){u[D]!==!0&&(s.enable(D),u[D]=!0)}function ee(D){u[D]!==!1&&(s.disable(D),u[D]=!1)}function fe(D,Q){return f[D]!==Q?(s.bindFramebuffer(D,Q),f[D]=Q,D===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=Q),D===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=Q),!0):!1}function te(D,Q){let ne=g,Se=!1;if(D){ne=d.get(Q),ne===void 0&&(ne=[],d.set(Q,ne));let ve=D.textures;if(ne.length!==ve.length||ne[0]!==s.COLOR_ATTACHMENT0){for(let K=0,_e=ve.length;K<_e;K++)ne[K]=s.COLOR_ATTACHMENT0+K;ne.length=ve.length,Se=!0}}else ne[0]!==s.BACK&&(ne[0]=s.BACK,Se=!0);Se&&s.drawBuffers(ne)}function pe(D){return v!==D?(s.useProgram(D),v=D,!0):!1}let H={[Xs]:s.FUNC_ADD,[Sd]:s.FUNC_SUBTRACT,[wd]:s.FUNC_REVERSE_SUBTRACT};H[Ed]=s.MIN,H[Td]=s.MAX;let se={[Ad]:s.ZERO,[Rd]:s.ONE,[Cd]:s.SRC_COLOR,[Wl]:s.SRC_ALPHA,[Nd]:s.SRC_ALPHA_SATURATE,[Dd]:s.DST_COLOR,[Id]:s.DST_ALPHA,[Pd]:s.ONE_MINUS_SRC_COLOR,[ql]:s.ONE_MINUS_SRC_ALPHA,[Fd]:s.ONE_MINUS_DST_COLOR,[Ld]:s.ONE_MINUS_DST_ALPHA,[Ud]:s.CONSTANT_COLOR,[Od]:s.ONE_MINUS_CONSTANT_COLOR,[Bd]:s.CONSTANT_ALPHA,[kd]:s.ONE_MINUS_CONSTANT_ALPHA};function we(D,Q,ne,Se,ve,K,_e,De,me,Ne){if(D===yi){m===!0&&(ee(s.BLEND),m=!1);return}if(m===!1&&(U(s.BLEND),m=!0),D!==Md){if(D!==p||Ne!==C){if((x!==Xs||S!==Xs)&&(s.blendEquation(s.FUNC_ADD),x=Xs,S=Xs),Ne)switch(D){case xs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Jn:s.blendFunc(s.ONE,s.ONE);break;case Gl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Vl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:gt("WebGLState: Invalid blending: ",D);break}else switch(D){case xs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Jn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Gl:gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vl:gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:gt("WebGLState: Invalid blending: ",D);break}y=null,_=null,w=null,b=null,T.set(0,0,0),F=0,p=D,C=Ne}return}ve=ve||Q,K=K||ne,_e=_e||Se,(Q!==x||ve!==S)&&(s.blendEquationSeparate(H[Q],H[ve]),x=Q,S=ve),(ne!==y||Se!==_||K!==w||_e!==b)&&(s.blendFuncSeparate(se[ne],se[Se],se[K],se[_e]),y=ne,_=Se,w=K,b=_e),(De.equals(T)===!1||me!==F)&&(s.blendColor(De.r,De.g,De.b,me),T.copy(De),F=me),p=D,C=!1}function Ce(D,Q){D.side===jt?ee(s.CULL_FACE):U(s.CULL_FACE);let ne=D.side===En;Q&&(ne=!ne),Te(ne),D.blending===xs&&D.transparent===!1?we(yi):we(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let Se=D.stencilWrite;o.setTest(Se),Se&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),$e(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?U(s.SAMPLE_ALPHA_TO_COVERAGE):ee(s.SAMPLE_ALPHA_TO_COVERAGE)}function Te(D){A!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),A=D)}function ze(D){D!==vd?(U(s.CULL_FACE),D!==P&&(D===Hl?s.cullFace(s.BACK):D===_d?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ee(s.CULL_FACE),P=D}function rt(D){D!==B&&(G&&s.lineWidth(D),B=D)}function $e(D,Q,ne){D?(U(s.POLYGON_OFFSET_FILL),(I!==Q||V!==ne)&&(I=Q,V=ne,a.getReversed()&&(Q=-Q,ne=-ne),s.polygonOffset(Q,ne))):ee(s.POLYGON_OFFSET_FILL)}function pt(D){D?U(s.SCISSOR_TEST):ee(s.SCISSOR_TEST)}function Ct(D){D===void 0&&(D=s.TEXTURE0+X-1),j!==D&&(s.activeTexture(D),j=D)}function Kt(D,Q,ne){ne===void 0&&(j===null?ne=s.TEXTURE0+X-1:ne=j);let Se=Z[ne];Se===void 0&&(Se={type:void 0,texture:void 0},Z[ne]=Se),(Se.type!==D||Se.texture!==Q)&&(j!==ne&&(s.activeTexture(ne),j=ne),s.bindTexture(D,Q||O[D]),Se.type=D,Se.texture=Q)}function z(){let D=Z[j];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Ht(){try{s.compressedTexImage2D(...arguments)}catch(D){gt("WebGLState:",D)}}function St(){try{s.compressedTexImage3D(...arguments)}catch(D){gt("WebGLState:",D)}}function Dt(){try{s.texSubImage2D(...arguments)}catch(D){gt("WebGLState:",D)}}function Oe(){try{s.texSubImage3D(...arguments)}catch(D){gt("WebGLState:",D)}}function Gt(){try{s.compressedTexSubImage2D(...arguments)}catch(D){gt("WebGLState:",D)}}function ae(){try{s.compressedTexSubImage3D(...arguments)}catch(D){gt("WebGLState:",D)}}function Ve(){try{s.texStorage2D(...arguments)}catch(D){gt("WebGLState:",D)}}function R(){try{s.texStorage3D(...arguments)}catch(D){gt("WebGLState:",D)}}function M(){try{s.texImage2D(...arguments)}catch(D){gt("WebGLState:",D)}}function W(){try{s.texImage3D(...arguments)}catch(D){gt("WebGLState:",D)}}function ye(D){return h[D]!==void 0?h[D]:s.getParameter(D)}function de(D,Q){h[D]!==Q&&(s.pixelStorei(D,Q),h[D]=Q)}function Re(D){re.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),re.copy(D))}function Ie(D){Ae.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),Ae.copy(D))}function ce(D,Q){let ne=l.get(Q);ne===void 0&&(ne=new WeakMap,l.set(Q,ne));let Se=ne.get(D);Se===void 0&&(Se=s.getUniformBlockIndex(Q,D.name),s.uniformBlockBinding(Q,Se,Se),ne.set(D,Se))}function ue(D,Q,ne){let ve=l.get(Q).get(D);c[ve]!==ne&&(s.bindBufferBase(s.UNIFORM_BUFFER,ve,ne),c[ve]=ne)}function Ee(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},h={},j=null,Z={},f={},c={},d=new WeakMap,g=[],v=null,m=!1,p=null,x=null,y=null,_=null,S=null,w=null,b=null,T=new ke(0,0,0),F=0,C=!1,A=null,P=null,B=null,I=null,V=null,re.set(0,0,s.canvas.width,s.canvas.height),Ae.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:U,disable:ee,bindFramebuffer:fe,drawBuffers:te,useProgram:pe,setBlending:we,setMaterial:Ce,setFlipSided:Te,setCullFace:ze,setLineWidth:rt,setPolygonOffset:$e,setScissorTest:pt,activeTexture:Ct,bindTexture:Kt,unbindTexture:z,compressedTexImage2D:Ht,compressedTexImage3D:St,texImage2D:M,texImage3D:W,pixelStorei:de,getParameter:ye,updateUBOMapping:ce,uniformBlockBinding:ue,texStorage2D:Ve,texStorage3D:R,texSubImage2D:Dt,texSubImage3D:Oe,compressedTexSubImage2D:Gt,compressedTexSubImage3D:ae,scissor:Re,viewport:Ie,reset:Ee}}function lv(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Je,u=new WeakMap,h=new Set,f,d=new WeakMap,g=new Set,v=new FinalizationRegistry(R=>g.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,M){return m?new OffscreenCanvas(R,M):xr("canvas")}function x(R,M,W){let ye=1,de=Ve(R);if((de.width>W||de.height>W)&&(ye=W/Math.max(de.width,de.height)),ye<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Re=Math.floor(ye*de.width),Ie=Math.floor(ye*de.height);f===void 0&&(f=p(Re,Ie));let ce=M?p(Re,Ie):f;return ce.width=Re,ce.height=Ie,ce.getContext("2d").drawImage(R,0,0,Re,Ie),ct("WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+Re+"x"+Ie+")."),ce}else return"data"in R&&ct("WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),R;return R}function y(R){return R.generateMipmaps}function _(R){s.generateMipmap(R)}function S(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(R,M,W,ye,de,Re=!1){if(R!==null){if(s[R]!==void 0)return s[R];ct("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Ie;ye&&(Ie=e.get("EXT_texture_norm16"),Ie||ct("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ce=M;if(M===s.RED&&(W===s.FLOAT&&(ce=s.R32F),W===s.HALF_FLOAT&&(ce=s.R16F),W===s.UNSIGNED_BYTE&&(ce=s.R8),W===s.UNSIGNED_SHORT&&Ie&&(ce=Ie.R16_EXT),W===s.SHORT&&Ie&&(ce=Ie.R16_SNORM_EXT)),M===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(ce=s.R8UI),W===s.UNSIGNED_SHORT&&(ce=s.R16UI),W===s.UNSIGNED_INT&&(ce=s.R32UI),W===s.BYTE&&(ce=s.R8I),W===s.SHORT&&(ce=s.R16I),W===s.INT&&(ce=s.R32I)),M===s.RG&&(W===s.FLOAT&&(ce=s.RG32F),W===s.HALF_FLOAT&&(ce=s.RG16F),W===s.UNSIGNED_BYTE&&(ce=s.RG8),W===s.UNSIGNED_SHORT&&Ie&&(ce=Ie.RG16_EXT),W===s.SHORT&&Ie&&(ce=Ie.RG16_SNORM_EXT)),M===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(ce=s.RG8UI),W===s.UNSIGNED_SHORT&&(ce=s.RG16UI),W===s.UNSIGNED_INT&&(ce=s.RG32UI),W===s.BYTE&&(ce=s.RG8I),W===s.SHORT&&(ce=s.RG16I),W===s.INT&&(ce=s.RG32I)),M===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(ce=s.RGB8UI),W===s.UNSIGNED_SHORT&&(ce=s.RGB16UI),W===s.UNSIGNED_INT&&(ce=s.RGB32UI),W===s.BYTE&&(ce=s.RGB8I),W===s.SHORT&&(ce=s.RGB16I),W===s.INT&&(ce=s.RGB32I)),M===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(ce=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(ce=s.RGBA16UI),W===s.UNSIGNED_INT&&(ce=s.RGBA32UI),W===s.BYTE&&(ce=s.RGBA8I),W===s.SHORT&&(ce=s.RGBA16I),W===s.INT&&(ce=s.RGBA32I)),M===s.RGB&&(W===s.UNSIGNED_SHORT&&Ie&&(ce=Ie.RGB16_EXT),W===s.SHORT&&Ie&&(ce=Ie.RGB16_SNORM_EXT),W===s.UNSIGNED_INT_5_9_9_9_REV&&(ce=s.RGB9_E5),W===s.UNSIGNED_INT_10F_11F_11F_REV&&(ce=s.R11F_G11F_B10F)),M===s.RGBA){let ue=Re?sa:Tt.getTransfer(de);W===s.FLOAT&&(ce=s.RGBA32F),W===s.HALF_FLOAT&&(ce=s.RGBA16F),W===s.UNSIGNED_BYTE&&(ce=ue===Bt?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT&&Ie&&(ce=Ie.RGBA16_EXT),W===s.SHORT&&Ie&&(ce=Ie.RGBA16_SNORM_EXT),W===s.UNSIGNED_SHORT_4_4_4_4&&(ce=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(ce=s.RGB5_A1)}return(ce===s.R16F||ce===s.R32F||ce===s.RG16F||ce===s.RG32F||ce===s.RGBA16F||ce===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function b(R,M){let W;return R?M===null||M===Yn||M===Js?W=s.DEPTH24_STENCIL8:M===Zn?W=s.DEPTH32F_STENCIL8:M===Dr&&(W=s.DEPTH24_STENCIL8,ct("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Yn||M===Js?W=s.DEPTH_COMPONENT24:M===Zn?W=s.DEPTH_COMPONENT32F:M===Dr&&(W=s.DEPTH_COMPONENT16),W}function T(R,M){return y(R)===!0||R.isFramebufferTexture&&R.minFilter!==an&&R.minFilter!==rn?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function F(R){let M=new WeakRef(R);n.get(R).__ref=M,g.add(M),v.register(R,M,M)}function C(R){let M=n.get(R).__ref;M!==void 0&&(g.delete(M),v.unregister(M))}function A(R){B(R.target)}function P(R){I(R.target)}function B(R){R.removeEventListener("dispose",A),C(R),X(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&h.delete(R)}function I(R){R.removeEventListener("dispose",P),C(R),le(R)}function V(){for(let R of g){let M=R.deref();M!==void 0&&(M.isRenderTarget===!0?I(M):B(M))}g.clear(),h.clear()}function X(R){let M=n.get(R);if(M.__webglInit===void 0)return;let W=R.source,ye=d.get(W);if(ye){let de=ye[M.__cacheKey];de.usedTimes--,de.usedTimes===0&&G(R),Object.keys(ye).length===0&&d.delete(W)}n.remove(R)}function G(R){let M=n.get(R);s.deleteTexture(M.__webglTexture);let W=R.source,ye=d.get(W);delete ye[M.__cacheKey],a.memory.textures--}function le(R){let M=n.get(R);M.__depthDisposeCallback&&M.__depthDisposeCallback();let W=R.depthTexture;if(W&&W.renderTarget===R&&B(W),R.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(M.__webglFramebuffer[de]))for(let Re=0;Re<M.__webglFramebuffer[de].length;Re++)s.deleteFramebuffer(M.__webglFramebuffer[de][Re]);else s.deleteFramebuffer(M.__webglFramebuffer[de]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[de])}else{if(Array.isArray(M.__webglFramebuffer))for(let de=0;de<M.__webglFramebuffer.length;de++)s.deleteFramebuffer(M.__webglFramebuffer[de]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let de=0;de<M.__webglColorRenderbuffer.length;de++)M.__webglColorRenderbuffer[de]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[de]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let ye=R.textures;for(let de=0,Re=ye.length;de<Re;de++){let Ie=n.get(ye[de]);Ie.__webglTexture&&(s.deleteTexture(Ie.__webglTexture),a.memory.textures--),n.remove(ye[de])}n.remove(R)}let J=0;function j(){J=0}function Z(){return J}function Pe(R){J=R}function We(){let R=J;return R>=i.maxTextures&&ct("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+i.maxTextures),J+=1,R}function re(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.mipmapsAutoUpdate),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function Ae(R,M){let W=n.get(R);if(R.isVideoTexture&&Gt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&W.__version!==R.version){let ye=R.image;if(ye===null)ct("WebGLRenderer: Texture marked for update but no image data found.");else if(ye.complete===!1)ct("WebGLRenderer: Texture marked for update but image is incomplete");else{Ce(W,R,M);return}}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+M)}function he(R,M){let W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){Ce(W,R,M);return}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+M)}function O(R,M){let W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){Ce(W,R,M);return}t.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+M)}function U(R,M){let W=n.get(R);if(R.version>0&&W.__version!==R.version){Te(W,R,M);return}t.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+M)}let ee={[bi]:s.REPEAT,[si]:s.CLAMP_TO_EDGE,[gr]:s.MIRRORED_REPEAT},fe={[an]:s.NEAREST,[Ko]:s.NEAREST_MIPMAP_NEAREST,[Ks]:s.NEAREST_MIPMAP_LINEAR,[rn]:s.LINEAR,[Lr]:s.LINEAR_MIPMAP_NEAREST,[Ln]:s.LINEAR_MIPMAP_LINEAR},te={[Yd]:s.NEVER,[uu]:s.ALWAYS,[Zd]:s.LESS,[cu]:s.LEQUAL,[$d]:s.EQUAL,[lu]:s.GEQUAL,[Qd]:s.GREATER,[ef]:s.NOTEQUAL};function pe(R,M){if(M.type===Zn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===rn||M.magFilter===Lr||M.magFilter===Ks||M.magFilter===Ln||M.minFilter===rn||M.minFilter===Lr||M.minFilter===Ks||M.minFilter===Ln)&&ct("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,ee[M.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,ee[M.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,ee[M.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,fe[M.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,fe[M.minFilter]),M.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,te[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===an||M.minFilter!==Ks&&M.minFilter!==Ln||M.type===Zn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");s.texParameterf(R,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function H(R,M){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",A),F(M));let ye=M.source,de=d.get(ye);de===void 0&&(de={},d.set(ye,de));let Re=re(M);if(Re!==R.__cacheKey){de[Re]===void 0&&(de[Re]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,W=!0),de[Re].usedTimes++;let Ie=de[R.__cacheKey];Ie!==void 0&&(de[R.__cacheKey].usedTimes--,Ie.usedTimes===0&&G(M)),R.__cacheKey=Re,R.__webglTexture=de[Re].texture}return W}function se(R,M,W){return Math.floor(Math.floor(R/W)/M)}function we(R,M,W,ye){let Re=R.updateRanges;if(Re.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,M.width,M.height,W,ye,M.data);else{Re.sort((D,Q)=>D.start-Q.start);let Ie=0;for(let D=1;D<Re.length;D++){let Q=Re[Ie],ne=Re[D],Se=Q.start+Q.count,ve=se(ne.start,M.width,4),K=se(Q.start,M.width,4);ne.start<=Se+1&&ve===K&&se(ne.start+ne.count-1,M.width,4)===ve?Q.count=Math.max(Q.count,ne.start+ne.count-Q.start):(++Ie,Re[Ie]=ne)}Re.length=Ie+1;let ce=t.getParameter(s.UNPACK_ROW_LENGTH),ue=t.getParameter(s.UNPACK_SKIP_PIXELS),Ee=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,M.width);for(let D=0,Q=Re.length;D<Q;D++){let ne=Re[D],Se=Math.floor(ne.start/4),ve=Math.ceil(ne.count/4),K=Se%M.width,_e=Math.floor(Se/M.width),De=ve,me=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,K),t.pixelStorei(s.UNPACK_SKIP_ROWS,_e),t.texSubImage2D(s.TEXTURE_2D,0,K,_e,De,me,W,ye,M.data)}R.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,ce),t.pixelStorei(s.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ee)}}function Ce(R,M,W){let ye=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ye=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ye=s.TEXTURE_3D);let de=H(R,M),Re=M.source;t.bindTexture(ye,R.__webglTexture,s.TEXTURE0+W);let Ie=n.get(Re);if(Re.version!==Ie.__version||de===!0){if(t.activeTexture(s.TEXTURE0+W),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let me=Tt.getPrimaries(Tt.workingColorSpace),Ne=M.colorSpace===Qi?null:Tt.getPrimaries(M.colorSpace),Xe=M.colorSpace===Qi||me===Ne?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe)}t.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment);let ue=x(M.image,!1,i.maxTextureSize);ue=ae(M,ue);let Ee=r.convert(M.format,M.colorSpace),D=r.convert(M.type),Q=w(M.internalFormat,Ee,D,M.normalized,M.colorSpace,M.isVideoTexture);pe(ye,M);let ne,Se=M.mipmaps,ve=M.isVideoTexture!==!0,K=Ie.__version===void 0||de===!0,_e=Re.dataReady,De=T(M,ue);if(M.isDepthTexture)Q=b(M.format===$i,M.type),K&&(ve?t.texStorage2D(s.TEXTURE_2D,1,Q,ue.width,ue.height):t.texImage2D(s.TEXTURE_2D,0,Q,ue.width,ue.height,0,Ee,D,null));else if(M.isDataTexture)if(Se.length>0){ve&&K&&t.texStorage2D(s.TEXTURE_2D,De,Q,Se[0].width,Se[0].height);for(let me=0,Ne=Se.length;me<Ne;me++)ne=Se[me],ve?_e&&t.texSubImage2D(s.TEXTURE_2D,me,0,0,ne.width,ne.height,Ee,D,ne.data):t.texImage2D(s.TEXTURE_2D,me,Q,ne.width,ne.height,0,Ee,D,ne.data);M.generateMipmaps=!1}else ve?(K&&t.texStorage2D(s.TEXTURE_2D,De,Q,ue.width,ue.height),_e&&we(M,ue,Ee,D)):t.texImage2D(s.TEXTURE_2D,0,Q,ue.width,ue.height,0,Ee,D,ue.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ve&&K&&t.texStorage3D(s.TEXTURE_2D_ARRAY,De,Q,Se[0].width,Se[0].height,ue.depth);for(let me=0,Ne=Se.length;me<Ne;me++)if(ne=Se[me],M.format!==ci)if(Ee!==null)if(ve){if(_e)if(M.layerUpdates.size>0){let Xe=yu(ne.width,ne.height,M.format,M.type);for(let xe of M.layerUpdates){let ft=ne.data.subarray(xe*Xe/ne.data.BYTES_PER_ELEMENT,(xe+1)*Xe/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,me,0,0,xe,ne.width,ne.height,1,Ee,ft)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,me,0,0,0,ne.width,ne.height,ue.depth,Ee,ne.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,me,Q,ne.width,ne.height,ue.depth,0,ne.data,0,0);else ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?_e&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,me,0,0,0,ne.width,ne.height,ue.depth,Ee,D,ne.data):t.texImage3D(s.TEXTURE_2D_ARRAY,me,Q,ne.width,ne.height,ue.depth,0,Ee,D,ne.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ve&&K&&t.texStorage2D(s.TEXTURE_2D,De,Q,Se[0].width,Se[0].height);for(let me=0,Ne=Se.length;me<Ne;me++)ne=Se[me],M.format!==ci?Ee!==null?ve?_e&&t.compressedTexSubImage2D(s.TEXTURE_2D,me,0,0,ne.width,ne.height,Ee,ne.data):t.compressedTexImage2D(s.TEXTURE_2D,me,Q,ne.width,ne.height,0,ne.data):ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?_e&&t.texSubImage2D(s.TEXTURE_2D,me,0,0,ne.width,ne.height,Ee,D,ne.data):t.texImage2D(s.TEXTURE_2D,me,Q,ne.width,ne.height,0,Ee,D,ne.data)}else if(M.isDataArrayTexture)if(ve){if(K&&t.texStorage3D(s.TEXTURE_2D_ARRAY,De,Q,ue.width,ue.height,ue.depth),_e)if(M.layerUpdates.size>0){let me=yu(ue.width,ue.height,M.format,M.type);for(let Ne of M.layerUpdates){let Xe=ue.data.subarray(Ne*me/ue.data.BYTES_PER_ELEMENT,(Ne+1)*me/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ne,ue.width,ue.height,1,Ee,D,Xe)}M.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,Ee,D,ue.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Q,ue.width,ue.height,ue.depth,0,Ee,D,ue.data);else if(M.isData3DTexture)ve?(K&&t.texStorage3D(s.TEXTURE_3D,De,Q,ue.width,ue.height,ue.depth),_e&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,Ee,D,ue.data)):t.texImage3D(s.TEXTURE_3D,0,Q,ue.width,ue.height,ue.depth,0,Ee,D,ue.data);else if(M.isFramebufferTexture){if(K)if(ve)t.texStorage2D(s.TEXTURE_2D,De,Q,ue.width,ue.height);else{let me=ue.width,Ne=ue.height;for(let Xe=0;Xe<De;Xe++)t.texImage2D(s.TEXTURE_2D,Xe,Q,me,Ne,0,Ee,D,null),me>>=1,Ne>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in s){let me=s.canvas;if(me.hasAttribute("layoutsubtree")||me.setAttribute("layoutsubtree","true"),ue.parentNode!==me){me.appendChild(ue),h.add(M),me.onpaint=Ne=>{let Xe=Ne.changedElements;for(let xe of h)Xe.includes(xe.image)&&(xe.needsUpdate=!0)},me.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,ue);else{let Xe=s.RGBA,xe=s.RGBA,ft=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Xe,xe,ft,ue)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Se.length>0){if(ve&&K){let me=Ve(Se[0]);t.texStorage2D(s.TEXTURE_2D,De,Q,me.width,me.height)}for(let me=0,Ne=Se.length;me<Ne;me++)ne=Se[me],ve?_e&&t.texSubImage2D(s.TEXTURE_2D,me,0,0,Ee,D,ne):t.texImage2D(s.TEXTURE_2D,me,Q,Ee,D,ne);M.generateMipmaps=!1}else if(ve){if(K){let me=Ve(ue);t.texStorage2D(s.TEXTURE_2D,De,Q,me.width,me.height)}_e&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ee,D,ue)}else t.texImage2D(s.TEXTURE_2D,0,Q,Ee,D,ue);y(M)&&M.mipmapsAutoUpdate===!0&&_(ye),Ie.__version=Re.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function Te(R,M,W){if(M.image.length!==6)return;let ye=H(R,M),de=M.source;t.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+W);let Re=n.get(de);if(de.version!==Re.__version||ye===!0){t.activeTexture(s.TEXTURE0+W);let Ie=Tt.getPrimaries(Tt.workingColorSpace),ce=M.colorSpace===Qi?null:Tt.getPrimaries(M.colorSpace),ue=M.colorSpace===Qi||Ie===ce?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let Ee=M.isCompressedTexture||M.image[0].isCompressedTexture,D=M.image[0]&&M.image[0].isDataTexture,Q=[];for(let xe=0;xe<6;xe++)!Ee&&!D?Q[xe]=x(M.image[xe],!0,i.maxCubemapSize):Q[xe]=D?M.image[xe].image:M.image[xe],Q[xe]=ae(M,Q[xe]);let ne=Q[0],Se=r.convert(M.format,M.colorSpace),ve=r.convert(M.type),K=w(M.internalFormat,Se,ve,M.normalized,M.colorSpace),_e=M.isVideoTexture!==!0,De=Re.__version===void 0||ye===!0,me=de.dataReady,Ne=T(M,ne);pe(s.TEXTURE_CUBE_MAP,M);let Xe;if(M.isDepthTexture){if(K=b(M.format===$i,M.type),De)if(_e)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,K,ne.width,ne.height);else for(let xe=0;xe<6;xe++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,K,ne.width,ne.height,0,Se,ve,null)}else if(Ee){_e&&De&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ne,K,ne.width,ne.height);for(let xe=0;xe<6;xe++){Xe=Q[xe].mipmaps;for(let ft=0;ft<Xe.length;ft++){let kt=Xe[ft];M.format!==ci?Se!==null?_e?me&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ft,0,0,kt.width,kt.height,Se,kt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ft,K,kt.width,kt.height,0,kt.data):ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_e?me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ft,0,0,kt.width,kt.height,Se,ve,kt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ft,K,kt.width,kt.height,0,Se,ve,kt.data)}}}else{if(Xe=M.mipmaps,_e&&De){Xe.length>0&&Ne++;let xe=Ve(Q[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ne,K,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(D){_e?me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Q[xe].width,Q[xe].height,Se,ve,Q[xe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,K,Q[xe].width,Q[xe].height,0,Se,ve,Q[xe].data);for(let ft=0;ft<Xe.length;ft++){let Qt=Xe[ft].image[xe].image;_e?me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ft+1,0,0,Qt.width,Qt.height,Se,ve,Qt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ft+1,K,Qt.width,Qt.height,0,Se,ve,Qt.data)}}else{_e?me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Se,ve,Q[xe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,K,Se,ve,Q[xe]);for(let ft=0;ft<Xe.length;ft++){let kt=Xe[ft];_e?me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ft+1,0,0,Se,ve,kt.image[xe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ft+1,K,Se,ve,kt.image[xe])}}}y(M)&&M.mipmapsAutoUpdate===!0&&_(s.TEXTURE_CUBE_MAP),Re.__version=de.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function ze(R,M,W,ye,de,Re){let Ie=r.convert(W.format,W.colorSpace),ce=r.convert(W.type),ue=w(W.internalFormat,Ie,ce,W.normalized,W.colorSpace),Ee=n.get(M),D=n.get(W);if(D.__renderTarget=M,!Ee.__hasExternalTextures){let Q=Math.max(1,M.width>>Re),ne=Math.max(1,M.height>>Re);de===s.TEXTURE_3D||de===s.TEXTURE_2D_ARRAY?t.texImage3D(de,Re,ue,Q,ne,M.depth,0,Ie,ce,null):t.texImage2D(de,Re,ue,Q,ne,0,Ie,ce,null)}t.bindFramebuffer(s.FRAMEBUFFER,R),Oe(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ye,de,D.__webglTexture,0,Dt(M)):(de===s.TEXTURE_2D||de>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ye,de,D.__webglTexture,Re),t.bindFramebuffer(s.FRAMEBUFFER,null)}function rt(R,M,W){if(s.bindRenderbuffer(s.RENDERBUFFER,R),M.depthBuffer){let ye=M.depthTexture,de=ye&&ye.isDepthTexture?ye.type:null,Re=b(M.stencilBuffer,de),Ie=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Oe(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Dt(M),Re,M.width,M.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,Dt(M),Re,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,Re,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ie,s.RENDERBUFFER,R)}else{let ye=M.textures;for(let de=0;de<ye.length;de++){let Re=ye[de],Ie=r.convert(Re.format,Re.colorSpace),ce=r.convert(Re.type),ue=w(Re.internalFormat,Ie,ce,Re.normalized,Re.colorSpace);Oe(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Dt(M),ue,M.width,M.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,Dt(M),ue,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,ue,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function $e(R,M,W){let ye=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let de=n.get(M.depthTexture);de.__renderTarget=M;let Re=ye?M.depthTexture.image[0]:M.depthTexture.image;(!de.__webglTexture||Re.width!==M.width||Re.height!==M.height)&&(Re.width=M.width,Re.height=M.height,M.depthTexture.needsUpdate=!0),ye?U(M.depthTexture,0):Ae(M.depthTexture,0);let Ie=de.__webglTexture,ce=Dt(M),ue=ye?s.TEXTURE_CUBE_MAP_POSITIVE_X+W:s.TEXTURE_2D,Ee=M.depthTexture.format===$i?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(M.depthTexture.format===Wi)Oe(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ee,ue,Ie,0,ce):s.framebufferTexture2D(s.FRAMEBUFFER,Ee,ue,Ie,0);else if(M.depthTexture.format===$i)Oe(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ee,ue,Ie,0,ce):s.framebufferTexture2D(s.FRAMEBUFFER,Ee,ue,Ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pt(R){let M=n.get(R),W=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let ye=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ye){let de=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ye.removeEventListener("dispose",de)};ye.addEventListener("dispose",de),M.__depthDisposeCallback=de}M.__boundDepthTexture=ye}if(R.depthTexture&&!M.__autoAllocateDepthBuffer)if(W)for(let ye=0;ye<6;ye++)$e(M.__webglFramebuffer[ye],R,ye);else R.texture.mipmaps.length>0?$e(M.__webglFramebuffer[0],R,0):$e(M.__webglFramebuffer,R,0);else if(W){M.__webglDepthbuffer=[];for(let ye=0;ye<6;ye++)if(t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[ye]),M.__webglDepthbuffer[ye]===void 0)M.__webglDepthbuffer[ye]=s.createRenderbuffer(),rt(M.__webglDepthbuffer[ye],R,!1);else{let de=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Re=M.__webglDepthbuffer[ye];s.bindRenderbuffer(s.RENDERBUFFER,Re),s.framebufferRenderbuffer(s.FRAMEBUFFER,de,s.RENDERBUFFER,Re)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),rt(M.__webglDepthbuffer,R,!1);else{let de=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Re=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Re),s.framebufferRenderbuffer(s.FRAMEBUFFER,de,s.RENDERBUFFER,Re)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ct(R,M,W){let ye=n.get(R);M!==void 0&&ze(ye.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&pt(R)}function Kt(R){let M=R.texture,W=n.get(R),ye=n.get(M);R.addEventListener("dispose",P),F(R);let de=R.textures,Re=R.isWebGLCubeRenderTarget===!0,Ie=de.length>1;if(Ie||(ye.__webglTexture===void 0&&(ye.__webglTexture=s.createTexture()),ye.__version=M.version,a.memory.textures++),Re){W.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(M.mipmaps.length>0){W.__webglFramebuffer[ce]=[];for(let ue=0;ue<M.mipmaps.length;ue++)W.__webglFramebuffer[ce][ue]=s.createFramebuffer()}else W.__webglFramebuffer[ce]=s.createFramebuffer()}else{if(M.mipmaps.length>0){W.__webglFramebuffer=[];for(let ce=0;ce<M.mipmaps.length;ce++)W.__webglFramebuffer[ce]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(Ie)for(let ce=0,ue=de.length;ce<ue;ce++){let Ee=n.get(de[ce]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=s.createTexture(),a.memory.textures++)}if(R.samples>0&&Oe(R)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ce=0;ce<de.length;ce++){let ue=de[ce];W.__webglColorRenderbuffer[ce]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[ce]);let Ee=r.convert(ue.format,ue.colorSpace),D=r.convert(ue.type),Q=w(ue.internalFormat,Ee,D,ue.normalized,ue.colorSpace,R.isXRRenderTarget===!0),ne=Dt(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,ne,Q,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ce,s.RENDERBUFFER,W.__webglColorRenderbuffer[ce])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),rt(W.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Re){t.bindTexture(s.TEXTURE_CUBE_MAP,ye.__webglTexture),pe(s.TEXTURE_CUBE_MAP,M);for(let ce=0;ce<6;ce++)if(M.mipmaps.length>0)for(let ue=0;ue<M.mipmaps.length;ue++)ze(W.__webglFramebuffer[ce][ue],R,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ue);else ze(W.__webglFramebuffer[ce],R,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);y(M)?_(s.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(Ie){for(let ce=0,ue=de.length;ce<ue;ce++){let Ee=de[ce],D=n.get(Ee),Q=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Q=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Q,D.__webglTexture),pe(Q,Ee),ze(W.__webglFramebuffer,R,Ee,s.COLOR_ATTACHMENT0+ce,Q,0),y(Ee)&&_(Q)}t.unbindTexture()}else{let ce=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ce=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ce,ye.__webglTexture),pe(ce,M),M.mipmaps.length>0)for(let ue=0;ue<M.mipmaps.length;ue++)ze(W.__webglFramebuffer[ue],R,M,s.COLOR_ATTACHMENT0,ce,ue);else ze(W.__webglFramebuffer,R,M,s.COLOR_ATTACHMENT0,ce,0);y(M)?_(ce):M.mipmaps.length>0&&s.texParameteri(ce,s.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&pt(R)}function z(R){let M=R.textures;for(let W=0,ye=M.length;W<ye;W++){let de=M[W];if(y(de)&&de.mipmapsAutoUpdate===!0){let Re=S(R),Ie=n.get(de).__webglTexture;t.bindTexture(Re,Ie),_(Re),t.unbindTexture()}}}let Ht=[];function St(R){if(R.samples>0){if(Oe(R)===!1){let M=R.textures,W=R.width,ye=R.height,de=s.COLOR_BUFFER_BIT,Re=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ie=n.get(R),ce=M.length>1;if(ce)for(let Ee=0;Ee<M.length;Ee++)t.bindFramebuffer(s.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ee,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ie.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ee,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Ee=0;Ee<M.length;Ee++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(de|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(de|=s.STENCIL_BUFFER_BIT)),ce){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ie.__webglColorRenderbuffer[Ee]);let D=n.get(M[Ee]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,D,0)}s.blitFramebuffer(0,0,W,ye,0,0,W,ye,de,s.NEAREST),c===!0&&(Ht.length=0,Ht.push(s.COLOR_ATTACHMENT0+Ee),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Ht.push(Re),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ht))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ce)for(let Ee=0;Ee<M.length;Ee++){t.bindFramebuffer(s.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ee,s.RENDERBUFFER,Ie.__webglColorRenderbuffer[Ee]);let D=n.get(M[Ee]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ie.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ee,s.TEXTURE_2D,D,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let M=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function Dt(R){return Math.min(i.maxSamples,R.samples)}function Oe(R){let M=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Gt(R){let M=a.render.frame;u.get(R)!==M&&(u.set(R,M),R.update())}function ae(R,M){let W=R.colorSpace,ye=R.format,de=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==On&&W!==Qi&&(Tt.getTransfer(W)===Bt?(ye!==ci||de!==zn)&&ct("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):gt("WebGLTextures: Unsupported texture color space:",W)),M}function Ve(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=We,this.resetTextureUnits=j,this.getTextureUnits=Z,this.setTextureUnits=Pe,this.setTexture2D=Ae,this.setTexture2DArray=he,this.setTexture3D=O,this.setTextureCube=U,this.rebindTextures=Ct,this.setupRenderTarget=Kt,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=St,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=ze,this.useMultisampledRTT=Oe,this.dispose=V}function uv(s,e){function t(n,i=Qi){let r,a=Tt.getTransfer(i);if(n===zn)return s.UNSIGNED_BYTE;if(n===Yo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Zo)return s.UNSIGNED_SHORT_5_5_5_1;if(n===iu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===su)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===tu)return s.BYTE;if(n===nu)return s.SHORT;if(n===Dr)return s.UNSIGNED_SHORT;if(n===Jo)return s.INT;if(n===Yn)return s.UNSIGNED_INT;if(n===Zn)return s.FLOAT;if(n===dn)return s.HALF_FLOAT;if(n===ru)return s.ALPHA;if(n===au)return s.RGB;if(n===ci)return s.RGBA;if(n===Wi)return s.DEPTH_COMPONENT;if(n===$i)return s.DEPTH_STENCIL;if(n===$o)return s.RED;if(n===Qo)return s.RED_INTEGER;if(n===bs)return s.RG;if(n===ec)return s.RG_INTEGER;if(n===tc)return s.RGBA_INTEGER;if(n===Aa||n===Ra||n===Ca||n===Pa)if(a===Bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Pa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===nc||n===ic||n===sc||n===rc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===nc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ic)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===sc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===rc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ac||n===oc||n===cc||n===lc||n===uc||n===Ia||n===hc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ac||n===oc)return a===Bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===cc)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===lc)return r.COMPRESSED_R11_EAC;if(n===uc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ia)return r.COMPRESSED_RG11_EAC;if(n===hc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===dc||n===fc||n===pc||n===mc||n===gc||n===xc||n===bc||n===vc||n===_c||n===yc||n===Mc||n===Sc||n===wc||n===Ec)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===dc)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fc)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===pc)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===mc)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===gc)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xc)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===bc)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vc)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_c)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===yc)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Mc)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sc)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wc)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ec)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Tc||n===Ac||n===Rc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Tc)return a===Bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ac)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Rc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Cc||n===Pc||n===La||n===Ic)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Cc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Pc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===La)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ic)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Js?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var hv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Pu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new xa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Lt({vertexShader:hv,fragmentShader:dv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ut(new qt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Iu=class extends vi{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,g=null,v=typeof XRWebGLBinding<"u",m=new Pu,p={},x=t.getContextAttributes(),y=null,_=null,S=[],w=[],b=new Je,T=null,F=null,C=new tn;C.viewport=new vt;let A=new tn;A.viewport=new vt;let P=[C,A],B=new Vo,I=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let Ae=S[re];return Ae===void 0&&(Ae=new _r,S[re]=Ae),Ae.getTargetRaySpace()},this.getControllerGrip=function(re){let Ae=S[re];return Ae===void 0&&(Ae=new _r,S[re]=Ae),Ae.getGripSpace()},this.getHand=function(re){let Ae=S[re];return Ae===void 0&&(Ae=new _r,S[re]=Ae),Ae.getHandSpace()};function X(re){let Ae=w.indexOf(re.inputSource);if(Ae===-1)return;let he=S[Ae];he!==void 0&&(he.update(re.inputSource,re.frame,l||a),he.dispatchEvent({type:re.type,data:re.inputSource}))}function G(){i.removeEventListener("select",X),i.removeEventListener("selectstart",X),i.removeEventListener("selectend",X),i.removeEventListener("squeeze",X),i.removeEventListener("squeezestart",X),i.removeEventListener("squeezeend",X),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",le);for(let re=0;re<S.length;re++){let Ae=w[re];Ae!==null&&(w[re]=null,S[re].disconnect(Ae))}I=null,V=null,m.reset();for(let re in p)delete p[re];if(e.setRenderTarget(y),d=null,f=null,h=null,i=null,_=null,We.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(b.width,b.height,!1),F!==null){let re=F.camera;re.fov=F.fov,re.zoom=F.zoom,re.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(re){r=re,n.isPresenting===!0&&ct("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){o=re,n.isPresenting===!0&&ct("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(re){l=re},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(re){if(i=re,i!==null){if(y=e.getRenderTarget(),i.addEventListener("select",X),i.addEventListener("selectstart",X),i.addEventListener("selectend",X),i.addEventListener("squeeze",X),i.addEventListener("squeezestart",X),i.addEventListener("squeezeend",X),i.addEventListener("end",G),i.addEventListener("inputsourceschange",le),x.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(b),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let he=null,O=null,U=null;x.depth&&(U=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=x.stencil?$i:Wi,O=x.stencil?Js:Yn);let ee={colorFormat:t.RGBA8,depthFormat:U,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(ee),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new hn(f.textureWidth,f.textureHeight,{format:ci,type:zn,depthTexture:new _i(f.textureWidth,f.textureHeight,O,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let he={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,he),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new hn(d.framebufferWidth,d.framebufferHeight,{format:ci,type:zn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),We.setContext(i),We.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function le(re){for(let Ae=0;Ae<re.removed.length;Ae++){let he=re.removed[Ae],O=w.indexOf(he);O>=0&&(w[O]=null,S[O].disconnect(he))}for(let Ae=0;Ae<re.added.length;Ae++){let he=re.added[Ae],O=w.indexOf(he);if(O===-1){for(let ee=0;ee<S.length;ee++)if(ee>=w.length){w.push(he),O=ee;break}else if(w[ee]===null){w[ee]=he,O=ee;break}if(O===-1)break}let U=S[O];U&&U.connect(he)}}function J(re,Ae){Ae===null?re.matrixWorld.copy(re.matrix):re.matrixWorld.multiplyMatrices(Ae.matrixWorld,re.matrix),re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(i===null)return;let Ae=re.near,he=re.far;m.texture!==null&&(m.depthNear>0&&(Ae=m.depthNear),m.depthFar>0&&(he=m.depthFar)),B.near=A.near=C.near=Ae,B.far=A.far=C.far=he,(I!==B.near||V!==B.far)&&(i.updateRenderState({depthNear:B.near,depthFar:B.far}),I=B.near,V=B.far),B.layers.mask=re.layers.mask|6,C.layers.mask=B.layers.mask&-5,A.layers.mask=B.layers.mask&-3;let O=re.parent,U=B.cameras;J(B,O);for(let ee=0;ee<U.length;ee++)J(U[ee],O);B.projectionMatrix.copy(C.projectionMatrix),B.projectionMatrixInverse.copy(C.projectionMatrixInverse),F===null&&re.isPerspectiveCamera&&(F={camera:re,fov:re.fov,zoom:re.zoom}),j(re,B,O)};function j(re,Ae,he){he===null?re.matrix.copy(Ae.matrixWorld):(re.matrix.copy(he.matrixWorld),re.matrix.invert(),re.matrix.multiply(Ae.matrixWorld)),re.matrix.decompose(re.position,re.quaternion,re.scale),re.updateMatrixWorld(!0),re.projectionMatrix.copy(Ae.projectionMatrix),re.projectionMatrixInverse.copy(Ae.projectionMatrixInverse),re.isPerspectiveCamera&&(re.fov=Us*2*Math.atan(1/re.projectionMatrix.elements[5]),re.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(re){c=re,f!==null&&(f.fixedFoveation=re),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=re)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(re){return p[re]};let Z=null;function Pe(re,Ae){if(u=Ae.getViewerPose(l||a),g=Ae,u!==null){let he=u.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let O=!1;he.length!==B.cameras.length&&(B.cameras.length=0,O=!0);for(let te=0;te<he.length;te++){let pe=he[te],H=null;if(d!==null)H=d.getViewport(pe);else{let we=h.getViewSubImage(f,pe);H=we.viewport,te===0&&(e.setRenderTargetTextures(_,we.colorTexture,we.depthStencilTexture),e.setRenderTarget(_))}let se=P[te];se===void 0&&(se=new tn,se.layers.enable(te),se.viewport=new vt,P[te]=se),se.matrix.fromArray(pe.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(pe.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(H.x,H.y,H.width,H.height),te===0&&(B.matrix.copy(se.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),O===!0&&B.cameras.push(se)}let U=i.enabledFeatures;if(U&&U.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){h=n.getBinding();let te=h.getDepthInformation(he[0]);te&&te.isValid&&te.texture&&m.init(te,i.renderState)}if(U&&U.includes("camera-access")&&v){e.state.unbindTexture(),h=n.getBinding();for(let te=0;te<he.length;te++){let pe=he[te].camera;if(pe){let H=p[pe];H||(H=new xa,p[pe]=H);let se=h.getCameraImage(pe);H.sourceTexture=se}}}}for(let he=0;he<S.length;he++){let O=w[he],U=S[he];O!==null&&U!==void 0&&U.update(O,Ae,l||a)}Z&&Z(re,Ae),Ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ae}),g=null}let We=new If;We.setAnimationLoop(Pe),this.setAnimationLoop=function(re){Z=re},this.dispose=function(){}}},fv=new Ke,Hf=new xt;Hf.set(-1,0,0,0,1,0,0,0,1);function pv(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,bu(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,x,y,_){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,x,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===En&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===En&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=e.get(p),y=x.envMap,_=x.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(fv.makeRotationFromEuler(_)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Hf),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,x,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,x){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===En&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function mv(s,e,t,n){let i={},r={};function a(x,y){let _=y.program;n.uniformBlockBinding(x,_,i[x.id])}function o(x,y){let _=i[x.id];_===void 0&&(g(x),_=c(x),i[x.id]=_,x.addEventListener("dispose",m));let S=y.program;n.updateUBOMapping(x,S);let w=e.render.frame;r[x.id]!==w&&(l(x),r[x.id]=w)}function c(x){let y=s.createBuffer(),_=x.__size,S=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,_,S),s.bindBuffer(s.UNIFORM_BUFFER,null),y}function l(x){let y=i[x.id],_=x.uniforms,S=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let w=0,b=_.length;w<b;w++){let T=_[w];if(Array.isArray(T))for(let F=0,C=T.length;F<C;F++)u(T[F],w,F,S);else u(T,w,0,S)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(x,y,_,S){if(f(x,y,_,S)===!0){let w=x.__offset,b=x.value;if(Array.isArray(b)){let T=0;for(let F=0;F<b.length;F++){let C=b[F],A=v(C,!0);h(C,x.__data,T),T+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else h(b,x.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,w,x.__data)}}function h(x,y,_){typeof x=="number"||typeof x=="boolean"?y[_]=x:x.isMatrix3?(y[_]=x.elements[0],y[_+1]=x.elements[1],y[_+2]=x.elements[2],y[_+3]=0,y[_+4]=x.elements[3],y[_+5]=x.elements[4],y[_+6]=x.elements[5],y[_+7]=0,y[_+8]=x.elements[6],y[_+9]=x.elements[7],y[_+10]=x.elements[8],y[_+11]=0):ArrayBuffer.isView(x)?y.set(x.subarray(0,y.length-_),_):x.toArray(y,_)}function f(x,y,_,S){let w=x.value,b=y+"_"+_;if(Array.isArray(w)){S[b]===void 0&&(S[b]=[]);let T=S[b],F=!1;for(let C=0;C<w.length;C++)d(w[C],T,C)===!0&&(F=!0);return F}return d(w,S,b)}function d(x,y,_){if(y[_]===void 0)return typeof x=="number"||typeof x=="boolean"?y[_]=x:ArrayBuffer.isView(x)?y[_]=x.slice():y[_]=x.clone(),!0;{let S=y[_];if(typeof x=="number"||typeof x=="boolean"){if(S!==x)return y[_]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(S.equals(x)===!1)return S.copy(x),!0}}return!1}function g(x){let y=x.uniforms,_=0,S=16;for(let b=0,T=y.length;b<T;b++){let F=Array.isArray(y[b])?y[b]:[y[b]];for(let C=0,A=F.length;C<A;C++){let P=F[C],B=Array.isArray(P.value)?P.value:[P.value],I=Array.isArray(y[b])||Array.isArray(P.value),V=_;for(let G=0,le=B.length;G<le;G++){let J=B[G],j=v(J,I),Z=_%S,Pe=Z%j.boundary,We=Z+Pe;_+=Pe,We!==0&&S-We<j.storage&&(_+=S-We),G===0&&(V=_),_+=j.storage}let X=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new X((_-V)/Float32Array.BYTES_PER_ELEMENT),P.__offset=V}}let w=_%S;return w>0&&(_+=S-w),x.__size=_,x.__cache={},this}function v(x,y){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=16,_.storage=48):x.isMatrix4?(_.boundary=16,_.storage=64):x.isTexture?ct("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(_.boundary=16,_.storage=x.byteLength):ct("WebGLRenderer: Unsupported uniform value type.",x),y===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(x){let y=x.target;y.removeEventListener("dispose",m),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function p(){for(let x in i)s.deleteBuffer(i[x]);i={},r={}}return{bind:a,update:o,dispose:p}}var gv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Di=null;function xv(){return Di===null&&(Di=new wr(gv,16,16,bs,dn),Di.name="DFG_LUT",Di.minFilter=rn,Di.magFilter=rn,Di.wrapS=si,Di.wrapT=si,Di.generateMipmaps=!1,Di.needsUpdate=!0),Di}var Oc=class{constructor(e={}){let{canvas:t=tf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=zn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let v=d,m=new Set([tc,ec,Qo]),p=new Set([zn,Yn,Dr,Js,Yo,Zo]),x=new Uint32Array(4),y=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},S=null,w=null,b=[],T=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,A=!1,P=null,B=null,I=null,V=null;this._outputColorSpace=$t;let X=0,G=0,le=null,J=-1,j=null,Z=new vt,Pe=new vt,We=null,re=new ke(0),Ae=0,he=t.width,O=t.height,U=1,ee=null,fe=null,te=new vt(0,0,he,O),pe=new vt(0,0,he,O),H=!1,se=new ai,we=new Io,Ce=!1,Te=!1,ze=new Ke,rt=new N,$e=new vt,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ct=!1;function Kt(){return le===null?U:1}let z=n;function Ht(E,k){return t.getContext(E,k)}let St,Dt,Oe,Gt,ae,Ve,R,M,W,ye,de,Re,Ie,ce,ue,Ee,D,Q,ne,Se,ve,K,_e;try{let E={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ne,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",xe,!1),z===null){let k="webgl2";if(z=Ht(k,E),z===null)throw Ht(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}De()}catch(E){throw t.removeEventListener("webglcontextlost",Ne,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),gt("WebGLRenderer: "+E.message),E}function De(){St=new Rx(z),St.init(),ve=new uv(z,St),Dt=new xx(z,St,e,ve),Oe=new cv(z,St),Dt.reversedDepthBuffer&&f&&Oe.buffers.depth.setReversed(!0),B=z.createFramebuffer(),I=z.createFramebuffer(),V=z.createFramebuffer(),Gt=new Ix(z),ae=new Kb,Ve=new lv(z,St,Oe,ae,Dt,ve,Gt),R=new Ax(C),M=new Dm(z),K=new mx(z,M),W=new Cx(z,M,Gt,K),ye=new Dx(z,W,M,K,Gt),Q=new Lx(z,Dt,Ve),ue=new bx(ae),de=new jb(C,R,St,Dt,K,ue),Re=new pv(C,ae),Ie=new Yb,ce=new nv(St),D=new px(C,R,Oe,ye,g,c),Ee=new ov(C,ye,Dt),_e=new mv(z,Gt,Dt,Oe),ne=new gx(z,St,Gt),Se=new Px(z,St,Gt),Gt.programs=de.programs,C.capabilities=Dt,C.extensions=St,C.properties=ae,C.renderLists=Ie,C.shadowMap=Ee,C.state=Oe,C.info=Gt}v!==zn&&(F=new Nx(v,t.width,t.height,o,i,r));let me=new Iu(C,z);this.xr=me,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let E=St.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=St.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(E){E!==void 0&&(U=E,this.setSize(he,O,!1))},this.getSize=function(E){return E.set(he,O)},this.setSize=function(E,k,oe=!0){if(me.isPresenting){ct("WebGLRenderer: Can't change size while VR device is presenting.");return}he=E,O=k,t.width=Math.floor(E*U),t.height=Math.floor(k*U),oe===!0&&(t.style.width=E+"px",t.style.height=k+"px"),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,E,k)},this.getDrawingBufferSize=function(E){return E.set(he*U,O*U).floor()},this.setDrawingBufferSize=function(E,k,oe){he=E,O=k,U=oe,t.width=Math.floor(E*oe),t.height=Math.floor(k*oe),this.setViewport(0,0,E,k)},this.setEffects=function(E){if(v===zn){gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let k=0;k<E.length;k++)if(E[k].isOutputPass===!0){ct("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(Z)},this.getViewport=function(E){return E.copy(te)},this.setViewport=function(E,k,oe,Y){E.isVector4?te.set(E.x,E.y,E.z,E.w):te.set(E,k,oe,Y),Oe.viewport(Z.copy(te).multiplyScalar(Kt()).round())},this.getScissor=function(E){return E.copy(pe)},this.setScissor=function(E,k,oe,Y){E.isVector4?pe.set(E.x,E.y,E.z,E.w):pe.set(E,k,oe,Y),Oe.scissor(Pe.copy(pe).multiplyScalar(Kt()).round())},this.getScissorTest=function(){return H},this.setScissorTest=function(E){Oe.setScissorTest(H=E)},this.setOpaqueSort=function(E){ee=E},this.setTransparentSort=function(E){fe=E},this.getClearColor=function(E){return E.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(E=!0,k=!0,oe=!0){let Y=0;if(E){let $=!1;if(le!==null){let Be=le.texture.format;$=m.has(Be)}if($){let Be=le.texture.type,Ze=p.has(Be),Ge=D.getClearColor(),je=D.getClearAlpha(),st=Ge.r,_t=Ge.g,Pt=Ge.b;Ze?(x[0]=st,x[1]=_t,x[2]=Pt,x[3]=je,z.clearBufferuiv(z.COLOR,0,x)):(y[0]=st,y[1]=_t,y[2]=Pt,y[3]=je,z.clearBufferiv(z.COLOR,0,y))}else Y|=z.COLOR_BUFFER_BIT}k&&(Y|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),oe&&(Y|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&z.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),P=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Ne,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),D.dispose(),Ie.dispose(),ce.dispose(),Ve.dispose(),ae.dispose(),R.dispose(),ye.dispose(),W.dispose(),K.dispose(),_e.dispose(),de.dispose(),me.dispose(),me.removeEventListener("sessionstart",Me),me.removeEventListener("sessionend",Le),ge.stop()};function Ne(E){E.preventDefault(),ra("WebGLRenderer: Context Lost."),A=!0}function Xe(){ra("WebGLRenderer: Context Restored."),A=!1;let E=Gt.autoReset,k=Ee.enabled,oe=Ee.autoUpdate,Y=Ee.needsUpdate,$=Ee.type;De(),Gt.autoReset=E,Ee.enabled=k,Ee.autoUpdate=oe,Ee.needsUpdate=Y,Ee.type=$}function xe(E){gt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ft(E){let k=E.target;k.removeEventListener("dispose",ft),kt(k)}function kt(E){Qt(E),ae.remove(E)}function Qt(E){let k=ae.get(E).programs;k!==void 0&&(k.forEach(function(oe){de.releaseProgram(oe)}),E.isShaderMaterial&&de.releaseShaderCache(E))}this.renderBufferDirect=function(E,k,oe,Y,$,Be){k===null&&(k=pt);let Ze=$.isMesh&&$.matrixWorld.determinantAffine()<0,Ge=zt(E,k,oe,Y,$);Oe.setMaterial(Y,Ze);let je=oe.index,st=1;if(Y.wireframe===!0){if(je=W.getWireframeAttribute(oe),je===void 0)return;st=2}let _t=oe.drawRange,Pt=oe.attributes.position,tt=_t.start*st,It=(_t.start+_t.count)*st;Be!==null&&(tt=Math.max(tt,Be.start*st),It=Math.min(It,(Be.start+Be.count)*st)),je!==null?(tt=Math.max(tt,0),It=Math.min(It,je.count)):Pt!=null&&(tt=Math.max(tt,0),It=Math.min(It,Pt.count));let ln=It-tt;if(ln<0||ln===1/0)return;K.setup($,Y,Ge,oe,je);let Jt,Xt=ne;if(je!==null&&(Jt=M.get(je),Xt=Se,Xt.setIndex(Jt)),$.isMesh)Y.wireframe===!0?(Oe.setLineWidth(Y.wireframeLinewidth*Kt()),Xt.setMode(z.LINES)):Xt.setMode(z.TRIANGLES);else if($.isLine){let An=Y.linewidth;An===void 0&&(An=1),Oe.setLineWidth(An*Kt()),$.isLineSegments?Xt.setMode(z.LINES):$.isLineLoop?Xt.setMode(z.LINE_LOOP):Xt.setMode(z.LINE_STRIP)}else $.isPoints?Xt.setMode(z.POINTS):$.isSprite&&Xt.setMode(z.TRIANGLES);if($.isBatchedMesh)if(St.get("WEBGL_multi_draw"))Xt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let An=$._multiDrawStarts,nt=$._multiDrawCounts,Nn=$._multiDrawCount,Nt=je?M.get(je).bytesPerElement:1,Es=ae.get(Y).currentProgram.getUniforms();for(let Rn=0;Rn<Nn;Rn++)Es.setValue(z,"_gl_DrawID",Rn),Xt.render(An[Rn]/Nt,nt[Rn])}else if($.isInstancedMesh)Xt.renderInstances(tt,ln,$.count);else if(oe.isInstancedBufferGeometry){let An=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,nt=Math.min(oe.instanceCount,An);Xt.renderInstances(tt,ln,nt)}else Xt.render(tt,ln)};function L(E,k,oe,Y){P!==null&&E.isNodeMaterial&&P.setObject(Y,E),Ce===!0&&ue.setState(E,oe,!1),E.transparent===!0&&E.side===jt&&E.forceSinglePass===!1?(E.side=En,E.needsUpdate=!0,ht(E,k,Y),E.side=Ii,E.needsUpdate=!0,ht(E,k,Y),E.side=jt):ht(E,k,Y)}this.compile=function(E,k,oe=null){oe===null&&(oe=E),P!==null&&P.renderStart(E,k,oe),w=ce.get(oe),w.init(k),T.push(w),oe.traverseVisible(function($){$.isLight&&$.layers.test(k.layers)&&(w.pushLight($),$.castShadow&&w.pushShadow($))}),E!==oe&&E.traverseVisible(function($){$.isLight&&$.layers.test(k.layers)&&(w.pushLight($),$.castShadow&&w.pushShadow($))}),w.setupLights(),P!==null&&P.updateLights(w.state.lightsArray),Te=this.localClippingEnabled,Ce=ue.init(this.clippingPlanes,Te),Ce===!0&&ue.setGlobalState(this.clippingPlanes,k),P!==null&&Ee.render(w.state.shadowsArray,oe,k);let Y=new Set;return E.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Be=$.material;if(Be)if(Array.isArray(Be))for(let Ze=0;Ze<Be.length;Ze++){let Ge=Be[Ze];L(Ge,oe,k,$),Y.add(Ge)}else L(Be,oe,k,$),Y.add(Be)}),w=T.pop(),P!==null&&P.renderEnd(),Y},this.compileAsync=function(E,k,oe=null){let Y=this.compile(E,k,oe);return new Promise($=>{function Be(){if(Y.forEach(function(Ze){let je=ae.get(Ze).currentProgram;(je===void 0||je.isReady())&&Y.delete(Ze)}),Y.size===0){$(E);return}setTimeout(Be,10)}St.get("KHR_parallel_shader_compile")!==null?Be():setTimeout(Be,10)})};let ie=null;function be(E){ie&&ie(E)}function Me(){ge.stop()}function Le(){ge.start()}let ge=new If;ge.setAnimationLoop(be),typeof self<"u"&&ge.setContext(self),this.setAnimationLoop=function(E){ie=E,me.setAnimationLoop(E),E===null?ge.stop():ge.start()},me.addEventListener("sessionstart",Me),me.addEventListener("sessionend",Le),this.render=function(E,k){if(k!==void 0&&k.isCamera!==!0){gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;P!==null&&P.renderStart(E,k);let oe=me.enabled===!0&&me.isPresenting===!0,Y=F!==null&&(le===null||oe)&&F.begin(C,le);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(me.cameraAutoUpdate===!0&&me.updateCamera(k),k=me.getCamera()),E.isScene===!0&&E.onBeforeRender(C,E,k,le),w=ce.get(E,T.length),w.init(k),w.state.textureUnits=Ve.getTextureUnits(),T.push(w),ze.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?we.setFromArrayCamera(k):se.setFromProjectionMatrix(ze,ri,k.reversedDepth),Te=this.localClippingEnabled,Ce=ue.init(this.clippingPlanes,Te),S=Ie.get(E,b.length),S.init(),b.push(S),this.info.render.frame++,me.enabled===!0&&me.isPresenting===!0){let Ze=C.xr.getDepthSensingMesh();Ze!==null&&lt(Ze,k,-1/0,C.sortObjects)}lt(E,k,0,C.sortObjects),S.finish(),P!==null&&P.updateLights(w.state.lightsArray),C.sortObjects===!0&&S.sort(ee,fe),Ct=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,Ct&&D.addToRenderList(S,E),this.info.autoReset===!0&&this.info.reset(),Ce===!0&&ue.beginShadows();let $=w.state.shadowsArray;if(Ee.render($,E,k),Ce===!0&&ue.endShadows(),(Y&&F.hasRenderPass())===!1){let Ze=S.opaque,Ge=S.transmissive;if(w.setupLights(),k.isArrayCamera){let je=k.cameras;if(Ge.length>0)for(let st=0,_t=je.length;st<_t;st++){let Pt=je[st];He(Ze,Ge,E,Pt)}Ct&&D.render(E);for(let st=0,_t=je.length;st<_t;st++){let Pt=je[st];at(S,E,Pt,Pt.viewport)}}else Ge.length>0&&He(Ze,Ge,E,k),Ct&&D.render(E),at(S,E,k)}le!==null&&G===0&&(Ve.updateMultisampleRenderTarget(le),Ve.updateRenderTargetMipmap(le)),Y&&F.end(C),E.isScene===!0&&E.onAfterRender(C,E,k),K.resetDefaultState(),J=-1,j=null,T.pop(),T.length>0?(w=T[T.length-1],Ve.setTextureUnits(w.state.textureUnits),Ce===!0&&ue.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,b.pop(),b.length>0?S=b[b.length-1]:S=null,P!==null&&P.renderEnd()};function lt(E,k,oe,Y){if(E.visible===!1)return;if(E.layers.test(k.layers)){if(E.isGroup)oe=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(k);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){let Ze=k.isArrayCamera?we:se;if(!E.frustumCulled||E.intersectsFrustum(Ze)){Y&&$e.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ze);let Ge=ye.update(E),je=E.material;je.visible&&S.push(E,Ge,je,oe,$e.z,null,k)}}else if(E.isMesh||E.isLine||E.isPoints){let Ze=k.isArrayCamera?we:se;if(!E.frustumCulled||E.intersectsFrustum(Ze)){let Ge=ye.update(E),je=E.material;if(Y&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),$e.copy(E.boundingSphere.center)):(Ge.boundingSphere===null&&Ge.computeBoundingSphere(),$e.copy(Ge.boundingSphere.center)),$e.applyMatrix4(E.matrixWorld).applyMatrix4(ze)),Array.isArray(je)){let st=Ge.groups;for(let _t=0,Pt=st.length;_t<Pt;_t++){let tt=st[_t],It=je[tt.materialIndex];It&&It.visible&&S.push(E,Ge,It,oe,$e.z,tt,k)}}else je.visible&&S.push(E,Ge,je,oe,$e.z,null,k)}}}let Be=E.children;for(let Ze=0,Ge=Be.length;Ze<Ge;Ze++)lt(Be[Ze],k,oe,Y)}function at(E,k,oe,Y){let{opaque:$,transmissive:Be,transparent:Ze}=E;w.setupLightsView(oe),Ce===!0&&ue.setGlobalState(C.clippingPlanes,oe),Y&&Oe.viewport(Z.copy(Y)),$.length>0&&Ye($,k,oe),Be.length>0&&Ye(Be,k,oe),Ze.length>0&&Ye(Ze,k,oe),Oe.buffers.depth.setTest(!0),Oe.buffers.depth.setMask(!0),Oe.buffers.color.setMask(!0),Oe.setPolygonOffset(!1)}function He(E,k,oe,Y){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Y.id]===void 0){let tt=St.has("EXT_color_buffer_half_float")||St.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Y.id]=new hn(1,1,{generateMipmaps:!0,type:tt?dn:zn,minFilter:Ln,samples:Math.max(4,Dt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Tt.workingColorSpace})}let Be=w.state.transmissionRenderTarget[Y.id],Ze=Y.viewport||Z;Be.setSize(Ze.z*C.transmissionResolutionScale,Ze.w*C.transmissionResolutionScale);let Ge=C.getRenderTarget(),je=C.getActiveCubeFace(),st=C.getActiveMipmapLevel();C.setRenderTarget(Be),C.getClearColor(re),Ae=C.getClearAlpha(),Ae<1&&C.setClearColor(16777215,.5),C.clear(),Ct&&D.render(oe);let _t=C.toneMapping;C.toneMapping=oi;let Pt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),w.setupLightsView(Y),Ce===!0&&ue.setGlobalState(C.clippingPlanes,Y),Ye(E,oe,Y),Ve.updateMultisampleRenderTarget(Be),Ve.updateRenderTargetMipmap(Be),St.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let It=0,ln=k.length;It<ln;It++){let Jt=k[It],{object:Xt,geometry:An,material:nt,group:Nn}=Jt;if(nt.side===jt&&Xt.layers.test(Y.layers)){let Nt=nt.side;nt.side=En,nt.needsUpdate=!0,Qe(Xt,oe,Y,An,nt,Nn),nt.side=Nt,nt.needsUpdate=!0,tt=!0}}tt===!0&&(Ve.updateMultisampleRenderTarget(Be),Ve.updateRenderTargetMipmap(Be))}C.setRenderTarget(Ge,je,st),C.setClearColor(re,Ae),Pt!==void 0&&(Y.viewport=Pt),C.toneMapping=_t}function Ye(E,k,oe){let Y=k.isScene===!0?k.overrideMaterial:null;for(let $=0,Be=E.length;$<Be;$++){let Ze=E[$],{object:Ge,geometry:je,group:st}=Ze,_t=Ze.material;_t.allowOverride===!0&&Y!==null&&(_t=Y),Ge.layers.test(oe.layers)&&Qe(Ge,k,oe,je,_t,st)}}function Qe(E,k,oe,Y,$,Be){P!==null&&$.isNodeMaterial&&P.setObject(E,$),E.onBeforeRender(C,k,oe,Y,$,Be),E.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),$.onBeforeRender(C,k,oe,Y,E,Be),$.transparent===!0&&$.side===jt&&$.forceSinglePass===!1?($.side=En,$.needsUpdate=!0,C.renderBufferDirect(oe,k,Y,$,E,Be),$.side=Ii,$.needsUpdate=!0,C.renderBufferDirect(oe,k,Y,$,E,Be),$.side=jt):C.renderBufferDirect(oe,k,Y,$,E,Be),E.onAfterRender(C,k,oe,Y,$,Be)}function et(E){let k=0;for(let oe of E)oe.texture!==null&&k++;return k}function ht(E,k,oe){k.isScene!==!0&&(k=pt);let Y=ae.get(E),$=w.state.lights,Be=w.state.shadowsArray,Ze=$.state.version,Ge=de.getParameters(E,$.state,Be,k,oe,w.state.lightProbeGridArray),je=de.getProgramCacheKey(Ge),st=Y.programs;Y.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?k.environment:null,Y.fog=k.fog;let _t=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;Y.envMap=R.get(E.envMap||Y.environment,_t),Y.envMapRotation=Y.environment!==null&&E.envMap===null?k.environmentRotation:E.envMapRotation,st===void 0&&(E.addEventListener("dispose",ft),st=new Map,Y.programs=st,Y.programVariants=new Map);let Pt=st.get(je);if(Pt!==void 0){if(Y.currentProgram===Pt&&Y.lightsStateVersion===Ze)return ot(E,Ge),Pt}else Ge.uniforms=de.getUniforms(E),P!==null&&E.isNodeMaterial&&P.build(E,oe,Ge),E.onBeforeCompile(Ge,C),Pt=de.acquireProgram(Ge,je),st.set(je,Pt),Y.uniforms=Ge.uniforms;let tt=Y.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(tt.clippingPlanes=ue.uniform),ot(E,Ge),Y.needsLights=sn(E),Y.lightsStateVersion=Ze,Y.needsLights&&(tt.ambientLightColor.value=$.state.ambient,tt.lightProbe.value=$.state.probe,tt.sunLights.value=$.state.sun,tt.sunLightShadows.value=$.state.sunShadow,tt.directionalLights.value=$.state.directional,tt.directionalLightShadows.value=$.state.directionalShadow,tt.spotLights.value=$.state.spot,tt.spotLightShadows.value=$.state.spotShadow,tt.rectAreaLights.value=$.state.rectArea,tt.ltc_1.value=$.state.rectAreaLTC1,tt.ltc_2.value=$.state.rectAreaLTC2,tt.pointLights.value=$.state.point,tt.pointLightShadows.value=$.state.pointShadow,tt.hemisphereLights.value=$.state.hemi,tt.sunShadowMatrix.value=$.state.sunShadowMatrix,tt.sunShadowCascade.value=$.state.sunShadowCascade,tt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,tt.spotLightMatrix.value=$.state.spotLightMatrix,tt.spotLightMap.value=$.state.spotLightMap,tt.pointShadowMatrix.value=$.state.pointShadowMatrix),Y.numLightProbeGrids=et(w.state.lightProbeGridArray),Y.currentProgram=Pt,Y.uniformsList=null,Pt}function Fn(E,k,oe,Y,$){let Be=ae.get(E),Ze=Be.currentProgram.id+","+Y+","+$,Ge=Be.programVariants.get(Ze);return Ge===void 0?(Ge=ht(E,k,oe),Be.programVariants.set(Ze,Ge)):(Be.currentProgram=Ge,Be.uniformsList=null,Be.outputColorSpace=Y,Be.toneMapping=$),Ge}function Et(E){if(E.uniformsList===null){let k=E.currentProgram.getUniforms();E.uniformsList=Ur.seqWithValue(k.seq,E.uniforms)}return E.uniformsList}function ot(E,k){let oe=ae.get(E);oe.outputColorSpace=k.outputColorSpace,oe.batching=k.batching,oe.batchingColor=k.batchingColor,oe.instancing=k.instancing,oe.instancingColor=k.instancingColor,oe.instancingMorph=k.instancingMorph,oe.skinning=k.skinning,oe.morphTargets=k.morphTargets,oe.morphNormals=k.morphNormals,oe.morphColors=k.morphColors,oe.morphTargetsCount=k.morphTargetsCount,oe.numClippingPlanes=k.numClippingPlanes,oe.numIntersection=k.numClipIntersection,oe.vertexAlphas=k.vertexAlphas,oe.vertexTangents=k.vertexTangents,oe.toneMapping=k.toneMapping}function zt(E,k,oe,Y,$){k.isScene!==!0&&(k=pt),Ve.resetTextureUnits();let Be=k.fog,Ze=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?k.environment:null,Ge=le===null?C.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:Tt.workingColorSpace,je=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,st=R.get(Y.envMap||Ze,je),_t=Y.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,Pt=!!oe.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),tt=!!oe.morphAttributes.position,It=!!oe.morphAttributes.normal,ln=!!oe.morphAttributes.color,Jt=oi;Y.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(Jt=C.toneMapping);let Xt=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,An=Xt!==void 0?Xt.length:0,nt=ae.get(Y),Nn=w.state.lights;if(Ce===!0&&(Te===!0||E!==j)){let en=E===j&&Y.id===J;ue.setState(Y,E,en)}let Nt=!1,Es=!1;Y.version===nt.__version?nt.needsLights&&nt.lightsStateVersion!==Nn.state.version||$.isBatchedMesh&&nt.batching===!1||!$.isBatchedMesh&&nt.batching===!0||$.isBatchedMesh&&nt.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&nt.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&nt.instancing===!1||!$.isInstancedMesh&&nt.instancing===!0||$.isSkinnedMesh&&nt.skinning===!1||!$.isSkinnedMesh&&nt.skinning===!0||$.isInstancedMesh&&nt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&nt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&nt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&nt.instancingMorph===!1&&$.morphTexture!==null||nt.envMap!==st||Y.fog===!0&&nt.fog!==Be||nt.numClippingPlanes!==void 0&&(nt.numClippingPlanes!==ue.numPlanes||nt.numIntersection!==ue.numIntersection)||nt.vertexAlphas!==_t||nt.vertexTangents!==Pt||nt.morphTargets!==tt||nt.morphNormals!==It||nt.morphColors!==ln||nt.morphTargetsCount!==An||nt.numLightProbeGrids!==et(w.state.lightProbeGridArray)?Nt=!0:(nt.outputColorSpace!==Ge||nt.toneMapping!==Jt)&&(Es=!0):(Nt=!0,nt.__version=Y.version);let Rn=nt.currentProgram;(Nt===!0||Es===!0)&&(Rn=Es===!0?Fn(Y,k,$,Ge,Jt):ht(Y,k,$),P&&Y.isNodeMaterial&&P.onUpdateProgram(Y,Rn,nt));let Xa=!1,ss=!1,Ts=!1,Ft=Rn.getUniforms(),Mn=nt.uniforms;if(Oe.useProgram(Rn.program)&&(Xa=!0,ss=!0,Ts=!0),Y.id!==J&&(J=Y.id,ss=!0),Xa||j!==E){Oe.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Ft.setValue(z,"projectionMatrix",E.projectionMatrix),Ft.setValue(z,"viewMatrix",E.matrixWorldInverse);let bn=Ft.map.cameraPosition;bn!==void 0&&bn.setValue(z,rt.setFromMatrixPosition(E.matrixWorld)),Dt.logarithmicDepthBuffer&&Ft.setValue(z,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Ft.setValue(z,"isOrthographic",E.isOrthographicCamera===!0),j!==E&&(j=E,ss=!0,Ts=!0)}if(nt.needsLights&&(Nn.state.sunShadowMap.length>0&&Ft.setValue(z,"sunShadowMap",Nn.state.sunShadowMap,Ve),Nn.state.directionalShadowMap.length>0&&Ft.setValue(z,"directionalShadowMap",Nn.state.directionalShadowMap,Ve),Nn.state.spotShadowMap.length>0&&Ft.setValue(z,"spotShadowMap",Nn.state.spotShadowMap,Ve),Nn.state.pointShadowMap.length>0&&Ft.setValue(z,"pointShadowMap",Nn.state.pointShadowMap,Ve)),$.isSkinnedMesh){Ft.setOptional(z,$,"bindMatrix"),Ft.setOptional(z,$,"bindMatrixInverse");let en=$.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),Ft.setValue(z,"boneTexture",en.boneTexture,Ve))}$.isBatchedMesh&&(Ft.setOptional(z,$,"batchingTexture"),Ft.setValue(z,"batchingTexture",$._matricesTexture,Ve),Ft.setOptional(z,$,"batchingIdTexture"),Ft.setValue(z,"batchingIdTexture",$._indirectTexture,Ve),Ft.setOptional(z,$,"batchingColorTexture"),$._colorsTexture!==null&&Ft.setValue(z,"batchingColorTexture",$._colorsTexture,Ve));let pi=oe.morphAttributes;if((pi.position!==void 0||pi.normal!==void 0||pi.color!==void 0)&&Q.update($,oe,Rn),(ss||nt.receiveShadow!==$.receiveShadow)&&(nt.receiveShadow=$.receiveShadow,Ft.setValue(z,"receiveShadow",$.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&k.environment!==null&&(Mn.envMapIntensity.value=k.environmentIntensity),Mn.dfgLUT!==void 0&&(Mn.dfgLUT.value=xv()),ss){if(Ft.setValue(z,"toneMappingExposure",C.toneMappingExposure),nt.needsLights&&yn(Mn,Ts),Be&&Y.fog===!0&&Re.refreshFogUniforms(Mn,Be),Re.refreshMaterialUniforms(Mn,Y,U,O,w.state.transmissionRenderTarget[E.id]),nt.needsLights&&nt.numLightProbeGrids>0){let en=_,bn=0;for(let Ui of w.state.lightProbeGridArray)Ui.texture!==null&&(en.textures[bn]=Ui.texture,en.min[bn]=Ui.boundingBox.min,en.max[bn]=Ui.boundingBox.max,en.resolution[bn]=Ui.resolution,bn++);for(let Ui in en)en[Ui].length=bn;Mn.probesSH.value=en.textures,Mn.probesMin.value=en.min,Mn.probesMax.value=en.max,Mn.probesResolution.value=en.resolution}Ur.upload(z,Et(nt),Mn,Ve)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Ur.upload(z,Et(nt),Mn,Ve),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Ft.setValue(z,"center",$.center),Ft.setValue(z,"modelViewMatrix",$.modelViewMatrix),Ft.setValue(z,"normalMatrix",$.normalMatrix),Ft.setValue(z,"modelMatrix",$.matrixWorld),Y.uniformsGroups!==void 0){let en=Y.uniformsGroups;for(let bn=0,Ui=en.length;bn<Ui;bn++){let Ph=en[bn];_e.update(Ph,Rn),_e.bind(Ph,Rn)}}return Rn}function yn(E,k){E.ambientLightColor.needsUpdate=k,E.lightProbe.needsUpdate=k,E.sunLights.needsUpdate=k,E.sunLightShadows.needsUpdate=k,E.directionalLights.needsUpdate=k,E.directionalLightShadows.needsUpdate=k,E.pointLights.needsUpdate=k,E.pointLightShadows.needsUpdate=k,E.spotLights.needsUpdate=k,E.spotLightShadows.needsUpdate=k,E.rectAreaLights.needsUpdate=k,E.hemisphereLights.needsUpdate=k}function sn(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return le},this.setRenderTargetTextures=function(E,k,oe){let Y=ae.get(E);Y.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),ae.get(E.texture).__webglTexture=k,ae.get(E.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:oe,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,k){let oe=ae.get(E);oe.__webglFramebuffer=k,oe.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(E,k=0,oe=0){le=E,X=k,G=oe;let Y=null,$=!1,Be=!1;if(E){let Ge=ae.get(E);if(Ge.__useDefaultFramebuffer!==void 0){Oe.bindFramebuffer(z.FRAMEBUFFER,Ge.__webglFramebuffer),Z.copy(E.viewport),Pe.copy(E.scissor),We=E.scissorTest,Oe.viewport(Z),Oe.scissor(Pe),Oe.setScissorTest(We),J=-1;return}else if(Ge.__webglFramebuffer===void 0)Ve.setupRenderTarget(E);else if(Ge.__hasExternalTextures)Ve.rebindTextures(E,ae.get(E.texture).__webglTexture,ae.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let _t=E.depthTexture;if(Ge.__boundDepthTexture!==_t){if(_t!==null&&ae.has(_t)&&(E.width!==_t.image.width||E.height!==_t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(E)}}let je=E.texture;(je.isData3DTexture||je.isDataArrayTexture||je.isCompressedArrayTexture)&&(Be=!0);let st=ae.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(st[k])?Y=st[k][oe]:Y=st[k],$=!0):E.samples>0&&Ve.useMultisampledRTT(E)===!1?Y=ae.get(E).__webglMultisampledFramebuffer:Array.isArray(st)?Y=st[oe]:Y=st,Z.copy(E.viewport),Pe.copy(E.scissor),We=E.scissorTest}else Z.copy(te).multiplyScalar(U).floor(),Pe.copy(pe).multiplyScalar(U).floor(),We=H;if(oe!==0&&(Y=B),Oe.bindFramebuffer(z.FRAMEBUFFER,Y)&&Oe.drawBuffers(E,Y),Oe.viewport(Z),Oe.scissor(Pe),Oe.setScissorTest(We),$){let Ge=ae.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ge.__webglTexture,oe)}else if(Be){let Ge=k;for(let je=0;je<E.textures.length;je++){let st=ae.get(E.textures[je]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+je,st.__webglTexture,oe,Ge)}}else if(E!==null&&oe!==0){let Ge=ae.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ge.__webglTexture,oe)}J=-1};function mt(E){let k=ae.get(E);return(k.__readFormat!==E.format||k.__readType!==E.type)&&(k.__readFormat=E.format,k.__readType=E.type,k.__formatReadable=Dt.textureFormatReadable(E.format),k.__typeReadable=Dt.textureTypeReadable(E.type)),k}this.readRenderTargetPixels=function(E,k,oe,Y,$,Be,Ze,Ge=0){if(!(E&&E.isWebGLRenderTarget)){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let je=ae.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ze!==void 0&&(je=je[Ze],Array.isArray(je)&&(je=je[0])),je){Oe.bindFramebuffer(z.FRAMEBUFFER,je);try{let st=E.textures[Ge],_t=st.format,Pt=st.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ge);let tt=mt(st);if(tt.__formatReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(tt.__typeReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=E.width-Y&&oe>=0&&oe<=E.height-$&&z.readPixels(k,oe,Y,$,ve.convert(_t),ve.convert(Pt),Be)}finally{let st=le!==null?ae.get(le).__webglFramebuffer:null;Oe.bindFramebuffer(z.FRAMEBUFFER,st)}}},this.readRenderTargetPixelsAsync=async function(E,k,oe,Y,$,Be,Ze,Ge=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let je=ae.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ze!==void 0&&(je=je[Ze],Array.isArray(je)&&(je=je[0])),je)if(k>=0&&k<=E.width-Y&&oe>=0&&oe<=E.height-$){Oe.bindFramebuffer(z.FRAMEBUFFER,je);let st=E.textures[Ge],_t=st.format,Pt=st.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ge);let tt=mt(st);if(tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let It=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,It),z.bufferData(z.PIXEL_PACK_BUFFER,Be.byteLength,z.STREAM_READ),z.readPixels(k,oe,Y,$,ve.convert(_t),ve.convert(Pt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let ln=le!==null?ae.get(le).__webglFramebuffer:null;Oe.bindFramebuffer(z.FRAMEBUFFER,ln);let Jt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await sf(z,Jt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,It),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Be),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(It),z.deleteSync(Jt),Be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,k=null,oe=0){let Y=Math.pow(2,-oe),$=Math.floor(E.image.width*Y),Be=Math.floor(E.image.height*Y),Ze=k!==null?k.x:0,Ge=k!==null?k.y:0;Ve.setTexture2D(E,0),z.copyTexSubImage2D(z.TEXTURE_2D,oe,0,0,Ze,Ge,$,Be),Oe.unbindTexture()},this.copyTextureToTexture=function(E,k,oe=null,Y=null,$=0,Be=0){let Ze,Ge,je,st,_t,Pt,tt,It,ln,Jt=E.isCompressedTexture?E.mipmaps[Be]:E.image;if(oe!==null)Ze=oe.max.x-oe.min.x,Ge=oe.max.y-oe.min.y,je=oe.isBox3?oe.max.z-oe.min.z:1,st=oe.min.x,_t=oe.min.y,Pt=oe.isBox3?oe.min.z:0;else{let Ft=Math.pow(2,-$);Ze=Math.floor(Jt.width*Ft),Ge=Math.floor(Jt.height*Ft),E.isDataArrayTexture?je=Jt.depth:E.isData3DTexture?je=Math.floor(Jt.depth*Ft):je=1,st=0,_t=0,Pt=0}Y!==null?(tt=Y.x,It=Y.y,ln=Y.z):(tt=0,It=0,ln=0);let Xt=ve.convert(k.format),An=ve.convert(k.type),nt;k.isData3DTexture?(Ve.setTexture3D(k,0),nt=z.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Ve.setTexture2DArray(k,0),nt=z.TEXTURE_2D_ARRAY):(Ve.setTexture2D(k,0),nt=z.TEXTURE_2D),Oe.activeTexture(z.TEXTURE0),Oe.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,k.flipY),Oe.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),Oe.pixelStorei(z.UNPACK_ALIGNMENT,k.unpackAlignment);let Nn=Oe.getParameter(z.UNPACK_ROW_LENGTH),Nt=Oe.getParameter(z.UNPACK_IMAGE_HEIGHT),Es=Oe.getParameter(z.UNPACK_SKIP_PIXELS),Rn=Oe.getParameter(z.UNPACK_SKIP_ROWS),Xa=Oe.getParameter(z.UNPACK_SKIP_IMAGES);Oe.pixelStorei(z.UNPACK_ROW_LENGTH,Jt.width),Oe.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Jt.height),Oe.pixelStorei(z.UNPACK_SKIP_PIXELS,st),Oe.pixelStorei(z.UNPACK_SKIP_ROWS,_t),Oe.pixelStorei(z.UNPACK_SKIP_IMAGES,Pt);let ss=E.isDataArrayTexture||E.isData3DTexture,Ts=k.isDataArrayTexture||k.isData3DTexture;if(E.isDepthTexture){let Ft=ae.get(E),Mn=ae.get(k),pi=ae.get(Ft.__renderTarget),en=ae.get(Mn.__renderTarget);Oe.bindFramebuffer(z.READ_FRAMEBUFFER,pi.__webglFramebuffer),Oe.bindFramebuffer(z.DRAW_FRAMEBUFFER,en.__webglFramebuffer);for(let bn=0;bn<je;bn++)ss&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ae.get(E).__webglTexture,$,Pt+bn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ae.get(k).__webglTexture,Be,ln+bn)),z.blitFramebuffer(st,_t,st+Ze,_t+Ge,tt,It,tt+Ze,It+Ge,z.DEPTH_BUFFER_BIT,z.NEAREST);Oe.bindFramebuffer(z.READ_FRAMEBUFFER,null),Oe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if($!==0||E.isRenderTargetTexture||ae.has(E)){let Ft=ae.get(E),Mn=ae.get(k);Oe.bindFramebuffer(z.READ_FRAMEBUFFER,I),Oe.bindFramebuffer(z.DRAW_FRAMEBUFFER,V);for(let pi=0;pi<je;pi++)ss?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ft.__webglTexture,$,Pt+pi):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ft.__webglTexture,$),Ts?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Mn.__webglTexture,Be,ln+pi):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Mn.__webglTexture,Be),$!==0?z.blitFramebuffer(st,_t,st+Ze,_t+Ge,tt,It,tt+Ze,It+Ge,z.COLOR_BUFFER_BIT,z.NEAREST):Ts?z.copyTexSubImage3D(nt,Be,tt,It,ln+pi,st,_t,Ze,Ge):z.copyTexSubImage2D(nt,Be,tt,It,st,_t,Ze,Ge);Oe.bindFramebuffer(z.READ_FRAMEBUFFER,null),Oe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Ts?E.isDataTexture||E.isData3DTexture?z.texSubImage3D(nt,Be,tt,It,ln,Ze,Ge,je,Xt,An,Jt.data):k.isCompressedArrayTexture?z.compressedTexSubImage3D(nt,Be,tt,It,ln,Ze,Ge,je,Xt,Jt.data):z.texSubImage3D(nt,Be,tt,It,ln,Ze,Ge,je,Xt,An,Jt):E.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Be,tt,It,Ze,Ge,Xt,An,Jt.data):E.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Be,tt,It,Jt.width,Jt.height,Xt,Jt.data):z.texSubImage2D(z.TEXTURE_2D,Be,tt,It,Ze,Ge,Xt,An,Jt);Oe.pixelStorei(z.UNPACK_ROW_LENGTH,Nn),Oe.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Nt),Oe.pixelStorei(z.UNPACK_SKIP_PIXELS,Es),Oe.pixelStorei(z.UNPACK_SKIP_ROWS,Rn),Oe.pixelStorei(z.UNPACK_SKIP_IMAGES,Xa),Be===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&z.generateMipmap(nt),Oe.unbindTexture()},this.initRenderTarget=function(E){ae.get(E).__webglFramebuffer===void 0&&Ve.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ve.setTextureCube(E,0):E.isData3DTexture?Ve.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ve.setTexture2DArray(E,0):Ve.setTexture2D(E,0),Oe.unbindTexture()},this.resetState=function(){X=0,G=0,le=null,Oe.reset(),K.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Tt._getUnpackColorSpace()}};var zc=new Ke,Lu=new Ke,Du=new N,Hc=new N,li=new N,Fu=[new N,new N,new N,new N],Nu=[new N,new N,new N,new N],kr=[new N,new N,new N,new N,new N,new N,new N,new N],es=2,bv=.1,Gc=class extends ms{constructor(){super(new In(-5,5,5,-5,.5,500)),this.isSunLightShadow=!0,this.mapSize.set(1024,1024),this._cameras=[],this._matrices=[],this._frustums=[],this._cascadeSplits=new Array(es+1).fill(0),this._cascadeData=[],this._viewportCount=es,this._frameExtents.set(2,1);for(let e=0;e<es;e++)this._cameras.push(new In),this._matrices.push(new Ke),this._frustums.push(new ai),this._cascadeData.push(new vt);for(;this._viewports.length<es;)this._viewports.push(new vt)}getCamera(e=0){return this._cameras[e]}getMatrix(e=0){return this._matrices[e]}getFrustum(e=0){return this._frustums[e]}updateMatrices(e,t){if(t===void 0)return;let n=Math.min(.25,(Math.ceil(this.radius)+1)/this.mapSize.x),i=Math.min(.25,(Math.ceil(this.radius)+1)/this.mapSize.y);for(let m=0;m<es;m++)this._viewports[m].set(m+n,i,1-2*n,1-2*i);let r=this.mapSize.x*(1-2*n),a=this.mapSize.y*(1-2*i),o=Math.min(r,a),c=this.camera,l=t.near,u=Math.max(l+1e-6,Math.min(c.far,t.far)),h=this._cascadeSplits;h[0]=l;for(let m=1;m<es;m++){let p=m/es,x=l+(u-l)*p,y=l>0?l*Math.pow(u/l,p):x;h[m]=(x+y)*.5}h[es]=u,Du.setFromMatrixPosition(e.matrixWorld).negate().normalize(),Hc.set(0,1,0),Math.abs(Hc.dot(Du))>.99&&Hc.set(0,0,1),zc.lookAt(li.set(0,0,0),Du,Hc),Lu.copy(zc).transpose().multiply(t.matrixWorld);let f=t.reversedDepth?1:t.coordinateSystem===ds?0:-1,d=t.projectionMatrixInverse,g=-1/0;for(let m=0;m<4;m++){let p=m===0||m===1?1:-1,x=m===0||m===3?1:-1,y=Fu[m].set(p,x,f).applyMatrix4(d),_=Nu[m];t.isPerspectiveCamera===!0?_.copy(y).multiplyScalar(u/l):_.set(y.x,y.y,-u),y.applyMatrix4(Lu),_.applyMatrix4(Lu),g=Math.max(g,y.z,_.z)}g+=u;let v=c.near;for(let m=0;m<es;m++){let p=m===0?h[0]:this._cascadeData[m-1].z,x=h[m+1],y=x-bv*(x-h[m]);this._cascadeData[m].set(m===0?-1e10:p,x,y,0);let _=(p-l)/(u-l),S=(x-l)/(u-l);li.set(0,0,0);for(let C=0;C<4;C++)kr[C*2].lerpVectors(Fu[C],Nu[C],_),kr[C*2+1].lerpVectors(Fu[C],Nu[C],S),li.add(kr[C*2]).add(kr[C*2+1]);li.multiplyScalar(1/8);let w=0,b=1/0;for(let C=0;C<8;C++)w=Math.max(w,kr[C].distanceToSquared(li)),b=Math.min(b,kr[C].z);let T=Math.sqrt(w);if(o>1){T/=1-1/o;let C=2*T/r,A=2*T/a;li.x=Math.round(li.x/C)*C,li.y=Math.round(li.y/A)*A}li.z=g+v,li.applyMatrix4(zc);let F=this._cameras[m];F.position.copy(li),F.quaternion.setFromRotationMatrix(zc),F.left=-T,F.right=T,F.top=T,F.bottom=-T,F.near=v,F.far=g-b+2*v,F.coordinateSystem=c.coordinateSystem,F._reversedDepth=c.reversedDepth,F.updateProjectionMatrix(),F.updateMatrixWorld(),this._updateMatrix(F,this._matrices[m],this._frustums[m],this._viewports[m])}}};var Vc=class extends ps{constructor(e,t){super(e,t),this.isSunLight=!0,this.type="SunLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.shadow=new Gc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t}};function Vf(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,c=new Ot;c.morphTargetsRelative=o;let l=0;for(let u=0;u<s.length;++u){let h=s[u],f=0,d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in h.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(h.attributes[g]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in h.morphAttributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[g].length!==s[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(h.morphAttributes[g]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=h.index.count;else if(h.attributes.position!==void 0)g=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,g,u),l+=g}}if(t){let u=0,h=[];for(let f=0;f<s.length;++f){let d=s[f].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=s[f].attributes.position.count}c.setIndex(h)}for(let u in r){let h=Gf(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in a){let h=a[u][0].length;if(h!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let v=0;v<a[u].length;++v)d.push(a[u][v][f]);let g=Gf(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}}return c}function Gf(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){let u=s[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new Wt(a,t,n),c=0;for(let l=0;l<s.length;++l){let u=s[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let f=0,d=u.count;f<d;f++)for(let g=0;g<t;g++){let v=u.getComponent(f,g);o.setComponent(f+h,g,v)}}else a.set(u.array,c);c+=u.count*t}return i!==void 0&&(o.gpuType=i),o}function Uu(s,e){if(e===ou)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Fr||e===Da){let t=s.getIndex();if(t===null){let r=[],a=s.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Fr)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var q=(s,e,t)=>new N(s,e,t),Yt=(s,e=0,t=1)=>Math.min(t,Math.max(e,s)),it=(s,e,t)=>s+(e-s)*t,dt=(s,e,t)=>{let n=Yt((t-s)/(e-s));return n*n*(3-2*n)},Ue=.6,Hn={x0:346,step:26,n:9,skip:1,z:1.25,y:Ue+7.4},jf=(s,e)=>{let t=.12+.36*Yt((s-400)/170)+.09*((s*.1373%1+1)%1);return dt(t,t+.22,e)},Ba=s=>()=>(s=s*16807%2147483647)/2147483647,Wf=new Float64Array(1<<22),qf=(s,e)=>{let t=Math.sin(s*127.1+e*311.7)*43758.5453;return t-Math.floor(t)},Wc=(s,e)=>{let t=s+1024,n=e+1024;if(t<0||n<0||t>2047||n>2047)return qf(s,e);let i=t*2048+n;return Wf[i]||(Wf[i]=qf(s,e))},qc=(s,e)=>{let t=Math.floor(s),n=Math.floor(e),i=s-t,r=e-n,a=i*i*(3-2*i),o=r*r*(3-2*r);return it(it(Wc(t,n),Wc(t+1,n),a),it(Wc(t,n+1),Wc(t+1,n+1),a),o)},ts=(s,e)=>qc(s,e)*.53+qc(s*2.1+7,e*2.1+3)*.27+qc(s*4.3+1,e*4.3+9)*.13+qc(s*8.7+5,e*8.7+2)*.07,ei=q(664,27,-24),Tn=q(560,0,-250),Xc=-.75,vs=s=>150+17*Math.sin(s/34)+9*Math.sin(s/13+1),Oa=[[80,-8],[92,-2],[105,5],[117,9.5],[130,11.6],[145,11.2]],Ou=(s,e)=>{let t=1e9;for(let n=1;n<Oa.length;n++){let[i,r]=Oa[n-1],[a,o]=Oa[n],c=a-i,l=o-r,u=Yt(((s-i)*c+(e-r)*l)/(c*c+l*l));t=Math.min(t,Math.hypot(s-i-c*u,e-r-l*u))}return t},Kf=[[-36,36,-27,25,26],[312,616,-86,38,34]],jc=(s,e,t)=>{let[n,i,r,a]=Kf[t];return Math.max(n-s,s-i,r-e,e-a,0)};function Gn(s,e){let t=Math.max(0,-e-44),n=Math.max(0,e-64),i=1.3+ts(s/75,e/75)*8*dt(20,90,Math.abs(e+4)+Math.max(0,Math.abs(s-175)<118?38:0));i+=ts(s/120+4,e/120)*it(33,42,dt(380,560,s))*dt(0,150,t),i+=Math.pow(1-Math.abs(ts(s/260+9,e/260)*2-1),1.7)*it(68,165,dt(380,560,s))*dt(110,350,t)*(.8+.35*ts(s/46,e/46)),i+=ts(s/90,e/90+20)*11*dt(0,120,n);let r=Math.abs(s-vs(e)),a=1-dt(-90,-190,e);i=it(i,it(-2.7+r*.09,i,dt(11,33,r)),a),Kf.forEach((c,l)=>{i=it(Ue,i,dt(0,c[4],jc(s,e,l)))});let o=(c,l,u)=>{let h=Math.hypot(s-c.x,e-c.z);i=it(Math.max(i,l),i,dt(12,u,h))};return o(ei,ei.y,66),o(Tn,74,120),i}var Bu=q(0,1,0),Xf=(s,e,t,n)=>{let i=e.clone().sub(s),r=i.length()||1e-4;return new Ke().compose(s.clone().add(e).multiplyScalar(.5),new Ut().setFromUnitVectors(Bu,i.divideScalar(r)),q(t,r,n??t))},ui=(s,e,t,n=0,i=1)=>new Ke().compose(q(s,e,t),new Ut().setFromAxisAngle(Bu,n),q(i,i,i)),vv=()=>{let e=new Sn(1,1,.13).translate(0,0,-.435),t=new Sn(.13,1,1).translate(-.5+.13/2,0,0);for(let n of[e,t])n.setIndex([...n.index.array].filter((i,r)=>r<12||r>=24));return Vf([e,t])},_v=s=>new zs((s?[[.05,0],[.09,.055],[.13,.095],[.045,.12],[.04,.16]]:[[0,0],[.05,0],[.055,.05],[.09,.055],[.128,.085],[.13,.1],[.09,.115],[.045,.12],[.04,.16],[0,.16]]).map(([e,t])=>new Je(e,t)),s?10:16),$s=class{constructor(e,t){let n=e,i=r=>r;this.B={angle:[i(vv()),n.acero],round:[new Ai(1,1,1,t?8:12,1,t),n.acero],plate:[new Sn(1,1,1),n.acero],disc:[_v(t),n.aislador],block:[new Sn(1,1,1),n.concreto]},this.L={}}put(e,t,n="#ffffff"){let i=(this.L[e]||={})[Math.floor(t.elements[12]/70)]||=[[],[]];i[0].push(t),i[1].push(n)}bar(e,t,n,i){this.put("angle",Xf(e,t,n),i)}rod(e,t,n,i){this.put("round",Xf(e,t,n),i)}box(e,t,n,i,r,a,o,c="plate"){this.put(c,new Ke().compose(q(e,t+r/2,n),new Ut,q(i,r,a)),o)}lattice(e,t,n,i,r=()=>"#ffffff",{plates:a=!0,k:o=!1}={}){let c=([l,u],h)=>q(e.x+(h===0||h===3?-u:u),e.y+l,e.z+(h<2?u:-u));for(let l=0;l<t.length-1;l++){let u=t[l],h=t[l+1],f=r((u[0]+h[0])/2);for(let d=0;d<4;d++){let g=(d+1)%4,v=c(u,d),m=c(h,d),p=c(u,g),x=c(h,g);if(this.bar(v,m,n,f),o){let y=p.clone().add(v).multiplyScalar(.5);this.bar(y,m,i,f),this.bar(y,x,i,f)}else this.bar(v,x,i,f),this.bar(p,m,i,f);if(this.bar(m,x,i,f),a){let y=Math.min(.42,n*2.1),_=x.clone().sub(m).normalize();for(let[S,w]of[[m,1],[x,-1]]){let b=S.clone().addScaledVector(_,w*y*.5);this.put("plate",new Ke().compose(b,new Ut,d%2?q(.025,y,y):q(y,y,.025)),f)}}}}}string(e,t){let n=Math.max(2,Math.round(e.distanceTo(t)/.15)),i=t.clone().sub(e),r=new Ut().setFromUnitVectors(Bu,e.clone().sub(t).normalize());for(let a=0;a<n;a++)this.put("disc",new Ke().compose(e.clone().addScaledVector(i,(a+1)/n),r,q(1,1,1)))}build(e){let t=new ke;for(let n in this.L)for(let[i,r]of Object.values(this.L[n])){let[a,o]=this.B[n],c=new pn(a,o,i.length);i.forEach((l,u)=>{c.setMatrixAt(u,l),c.setColorAt(u,t.set(r[u]))}),c.castShadow=!0,c.receiveShadow=n==="block",c.computeBoundingSphere(),e.add(c)}}};function Kc(s){let e=[],t=[],n=[],i=[],r=[],a=[];return{add:(l,u,h=2,f=.02,d=22,g=1)=>{let v=p=>{let x=p/d;return q(it(l.x,u.x,x),it(l.y,u.y,x)-h*4*x*(1-x),it(l.z,u.z,x))},m=e.length/3;for(let p=0;p<=d;p++){let x=v(p),y=v(Math.min(d,p+.5)).sub(v(Math.max(0,p-.5))).normalize();for(let _ of[-1,1])e.push(x.x,x.y,x.z),t.push(y.x,y.y,y.z),n.push(_),i.push(x.x+x.y*.2),r.push(g?f:-f);if(p<d){let _=m+p*2;a.push(_,_+1,_+2,_+1,_+3,_+2)}}},build:l=>{let u=new Ot;for(let[f,d,g]of[["position",e,3],["aTan",t,3],["aSide",n,1],["aRun",i,1],["aW",r,1]])u.setAttribute(f,new yt(d,g));u.setIndex(a);let h=new ut(u,new Lt({uniforms:s,side:jt,transparent:!0,depthWrite:!0,vertexShader:`attribute vec3 aTan; attribute float aSide, aRun, aW; uniform vec2 uRes; uniform float uT, uMin; varying float vK, vA, vS, vH;
        void main(){ vec4 p = projectionMatrix * modelViewMatrix * vec4( position, 1. ), q = projectionMatrix * modelViewMatrix * vec4( position + aTan * .2, 1. );
          float w = max( p.w, .05 ); vec2 d = ( q.xy / max( q.w, .05 ) - p.xy / w ) * uRes; d = length( d ) > 1e-5 ? normalize( d ) : vec2( 1., 0. );
          float f = fract( aRun / 88. - uT * .5 ); vK = aW > 0. ? pow( smoothstep( .72, .985, f ), 2.2 ) * ( 1. - smoothstep( .985, 1., f ) ) : 0.; vH = smoothstep( .95, .985, f ) * step( 0., aW );
          float px = abs( aW ) * uRes.y * projectionMatrix[1][1] / w; vA = clamp( px / uMin, .4, 1. ); px = max( px, uMin ) * ( 1. + vK * 1.1 );
          p.xy += vec2( -d.y, d.x ) * aSide * px / uRes * w; vS = aSide; gl_Position = p; }`,fragmentShader:`uniform vec3 uWire, uSky, uPulse; uniform float uPower; varying float vK, vA, vS, vH;
        void main(){ vec3 c = mix( uWire, uSky, .35 * smoothstep( -.2, 1., -vS ) ); c = mix( c, uPulse * uPower * ( .35 + vH * 1.6 ) + vec3( vH * vK * uPower * .55 ), clamp( vK * 1.4, 0., 1. ) ); gl_FragColor = vec4( c, mix( vA, 1., vK ) ); }`}));return h.frustumCulled=!1,h.renderOrder=2,l.add(h),h}}}function Jc(s){let e=new Map,t=new Map,n=s.clone();return Jf(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,a=e.get(i),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Jf(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)Jf(s.children[n],e.children[n],t)}var Yc=class extends Ci{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new qu(t)}),this.register(function(t){return new Xu(t)}),this.register(function(t){return new ju(t)}),this.register(function(t){return new nh(t)}),this.register(function(t){return new ih(t)}),this.register(function(t){return new sh(t)}),this.register(function(t){return new Ju(t)}),this.register(function(t){return new Yu(t)}),this.register(function(t){return new Zu(t)}),this.register(function(t){return new $u(t)}),this.register(function(t){return new Wu(t)}),this.register(function(t){return new Qu(t)}),this.register(function(t){return new Ku(t)}),this.register(function(t){return new th(t)}),this.register(function(t){return new eh(t)}),this.register(function(t){return new Gu(t)}),this.register(function(t){return new Zc(t,At.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Zc(t,At.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new rh(t)})}load(e,t,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Zi.extractUrlBase(e);a=Zi.resolveURL(l,this.path)}else a=Zi.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Rr(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===ep){try{a[At.KHR_BINARY_GLTF]=new ah(e)}catch(h){i&&i(h);return}r=JSON.parse(a[At.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new fh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case At.KHR_MATERIALS_UNLIT:a[h]=new Vu;break;case At.KHR_DRACO_MESH_COMPRESSION:a[h]=new oh(r,this.dracoLoader);break;case At.KHR_TEXTURE_TRANSFORM:a[h]=new ch;break;case At.KHR_MESH_QUANTIZATION:a[h]=new lh;break;default:f.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function yv(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function nn(s,e,t){let n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var At={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Gu=class{constructor(e){this.parser=e,this.name=At.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new ke(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],On);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Ws(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new gs(u),l.distance=h;break;case"spot":l=new Vs(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Fi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},Vu=class{constructor(){this.name=At.KHR_MATERIALS_UNLIT}getMaterialType(){return Ti}extendParams(e,t,n){let i=[];e.color=new ke(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],On),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,$t))}return Promise.all(i)}},Wu=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},qu=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return nn(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Je(r,r)}return Promise.all(i)}},Xu=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return nn(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},ju=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_DISPERSION}getMaterialType(e){return nn(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Ku=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return nn(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},Ju=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_SHEEN}getMaterialType(e){return nn(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new ke(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],On)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,$t)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},Yu=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return nn(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},Zu=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_VOLUME}getMaterialType(e){return nn(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new ke().setRGB(r[0],r[1],r[2],On),Promise.all(i)}},$u=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_IOR}getMaterialType(e){return nn(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Qu=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_SPECULAR}getMaterialType(e){return nn(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new ke().setRGB(r[0],r[1],r[2],On),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,$t)),Promise.all(i)}},eh=class{constructor(e){this.parser=e,this.name=At.EXT_MATERIALS_BUMP}getMaterialType(e){return nn(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},th=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return nn(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},nh=class{constructor(e){this.parser=e,this.name=At.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},ih=class{constructor(e){this.parser=e,this.name=At.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},sh=class{constructor(e){this.parser=e,this.name=At.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Zc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=i.byteOffset||0,l=i.byteLength||0,u=i.count,h=i.byteStride,f=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,f,i.mode,i.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(d),u,h,f,i.mode,i.filter),d})})}else return null}},rh=class{constructor(e){this.name=At.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==hi.TRIANGLES&&l.mode!==hi.TRIANGLE_STRIP&&l.mode!==hi.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(u=>(c[l]=u,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,d=[];for(let g of h){let v=new Ke,m=new N,p=new Ut,x=new N(1,1,1),y=new pn(g.geometry,g.material,f);for(let S=0;S<f;S++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,S),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,S),c.SCALE&&x.fromBufferAttribute(c.SCALE,S),y.setMatrixAt(S,v.compose(m,p,x));let _=null;for(let S in c)if(S==="_COLOR_0"){let w=c[S];y.instanceColor=new fn(w.array,w.itemSize,w.normalized)}else if(S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE"){if(_===null){let b=y.geometry;_=new Ot,_.name=b.name;for(let T in b.attributes)_.setAttribute(T,b.attributes[T]);for(let T in b.morphAttributes)_.morphAttributes[T]=b.morphAttributes[T];b.index!==null&&_.setIndex(b.index),_.morphTargetsRelative=b.morphTargetsRelative;for(let T of b.groups)_.addGroup(T.start,T.count,T.materialIndex);b.boundingBox!==null&&(_.boundingBox=b.boundingBox.clone()),b.boundingSphere!==null&&(_.boundingSphere=b.boundingSphere.clone()),_.drawRange.start=b.drawRange.start,_.drawRange.count=b.drawRange.count,_.userData=Object.assign({},b.userData),y.geometry=_}let w=c[S];_.setAttribute(S,new fn(w.array,w.itemSize,w.normalized))}Zt.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),d.push(y)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},ep="glTF",ka=12,Yf={JSON:1313821514,BIN:5130562},ah=class{constructor(e){this.name=At.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ka),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ep)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-ka,r=new DataView(e,ka),a=0;for(;a<i;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===Yf.JSON){let l=new Uint8Array(e,ka+a,o);this.content=n.decode(l)}else if(c===Yf.BIN){let l=ka+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},oh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=At.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let u in a){let h=hh[u]||u.toLowerCase();o[h]=a[u]}for(let u in e.attributes){let h=hh[u]||u.toLowerCase();if(a[u]!==void 0){let f=n.accessors[e.attributes[u]],d=zr[f.componentType];l[h]=d.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){i.decodeDracoFile(u,function(d){for(let g in d.attributes){let v=d.attributes[g],m=c[g];m!==void 0&&(v.normalized=m)}h(d)},o,l,On,f)})})}},ch=class{constructor(){this.name=At.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},lh=class{constructor(){this.name=At.KHR_MESH_QUANTIZATION}},$c=class extends Ri{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,u=i-t,h=(n-t)/u,f=h*h,d=f*h,g=e*l,v=g-l,m=-2*d+3*f,p=d-f,x=1-m,y=p-f+h;for(let _=0;_!==o;_++){let S=a[v+_+o],w=a[v+_+c]*u,b=a[g+_+o],T=a[g+_]*u;r[_]=x*S+y*w+m*b+p*T}return r}},Mv=new Ut,uh=class extends $c{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return Mv.fromArray(r).normalize().toArray(r),r}},hi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},zr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Zf={9728:an,9729:rn,9984:Ko,9985:Lr,9986:Ks,9987:Ln},$f={33071:si,33648:gr,10497:bi},ku={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},hh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},_s={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Sv={CUBICSPLINE:void 0,LINEAR:Ns,STEP:Fs},zu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function wv(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Rt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ii})),s.DefaultMaterial}function Qs(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Fi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Ev(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],o=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;a.push(f)}if(i){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;o.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;c.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],f=l[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function Tv(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Av(s){let e,t=s.extensions&&s.extensions[At.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Hu(t.attributes):e=s.indices+":"+Hu(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Hu(s.targets[n]);return e}function Hu(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function dh(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Rv(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Cv=new Ke,fh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new yv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?(this.textureLoader=new Sa(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Ea(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Rr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Qs(r,o,i),Fi(o,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,u]of a.children.entries())r(u,o.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[At.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(Zi.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=ku[i.type],o=zr[i.componentType],c=i.normalized===!0,l=new o(i.count*a);return Promise.resolve(new Wt(l,a,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=ku[i.type],l=zr[i.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,v,m;if(d&&d!==h){let p=Math.floor(f/d),x="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,y=t.cache.get(x);y||(v=new l(o,p*d,i.count*d/u),y=new yr(v,d/u),t.cache.add(x,y)),m=new Mr(y,c,f%d/u,g)}else o===null?v=new l(i.count*c):v=new l(o,f,i.count*c),m=new Wt(v,c,g);if(i.sparse!==void 0){let p=ku.SCALAR,x=zr[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,S=new x(a[1],y,i.sparse.count*p),w=new l(a[2],_,i.sparse.count*c);o!==null&&(m=new Wt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let b=0,T=S.length;b<T;b++){let F=S[b];if(m.setX(F,w[b*c]),c>=2&&m.setY(F,w[b*c+1]),c>=3&&m.setZ(F,w[b*c+2]),c>=4&&m.setW(F,w[b*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let i=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return u.magFilter=Zf[f.magFilter]||rn,u.minFilter=Zf[f.minFilter]||Ln,u.wrapS=$f[f.wrapS]||bi,u.wrapT=$f[f.wrapT]||bi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==an&&u.minFilter!==rn,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let a=i.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(d,g){t.parse(f,d,g)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(f){l=!0;let d=new Blob([f],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(c).then(function(f){return new Promise(function(d,g){let v=d;t.isImageBitmapLoader===!0&&(v=function(m){let p=new on(m);p.needsUpdate=!0,d(p)}),t.load(Zi.resolveURL(f,r.path),v,void 0,g)})})}let h=u.then(function(f){return l===!0&&o.revokeObjectURL(c),Fi(f,a),f.userData.mimeType=a.mimeType||Rv(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[At.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[At.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[At.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Tr,Bn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Er,Bn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Rt}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[At.KHR_MATERIALS_UNLIT]){let h=i[At.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),l.push(h.extendParams(o,r,t))}else{let h=r.pbrMetallicRoughness||{};if(o.color=new ke(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],On),o.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",h.baseColorTexture,$t)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=jt);let u=r.alphaMode||zu.OPAQUE;if(u===zu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===zu.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Ti&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Je(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==Ti&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Ti){let h=r.emissiveFactor;o.emissive=new ke().setRGB(h[0],h[1],h[2],On)}return r.emissiveTexture!==void 0&&a!==Ti&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,$t)),Promise.all(l).then(function(){let h=new a(o);return r.name&&(h.name=r.name),Fi(h,r),t.associations.set(h,{materials:e}),r.extensions&&Qs(i,h,r),h})}createUniqueName(e){let t=Vt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[At.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Qf(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],u=Av(l),h=i[u];if(h)a.push(h.promise);else{let f;l.extensions&&l.extensions[At.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Qf(new Ot,l,t),l.mode===hi.TRIANGLE_STRIP?f=f.then(d=>Uu(d,Da)):l.mode===hi.TRIANGLE_FAN&&(f=f.then(d=>Uu(d,Fr))),i[u]={primitive:l,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let u=a[c].material===void 0?wv(this.cache):this.getDependency("material",a[c].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let d=0,g=u.length;d<g;d++){let v=u[d],m=a[d],p,x=l[d];if(m.mode===hi.TRIANGLES||m.mode===hi.TRIANGLE_STRIP||m.mode===hi.TRIANGLE_FAN||m.mode===void 0){let y=r.isSkinnedMesh===!0,_=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");y&&_===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=y&&_?new ua(v,x):new ut(v,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(m.mode===hi.LINES)p=new da(v,x);else if(m.mode===hi.LINE_STRIP)p=new Bs(v,x);else if(m.mode===hi.LINE_LOOP)p=new fa(v,x);else if(m.mode===hi.POINTS)p=new pa(v,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Tv(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Fi(p,r),m.extensions&&Qs(i,p,m),t.assignFinalMaterial(p),h.push(p)}for(let d=0,g=h.length;d<g;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&Qs(i,h[0],r),h[0];let f=new Mt;r.extensions&&Qs(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=h.length;d<g;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new tn(Nr.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new In(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Fi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,o=[],c=[];for(let l=0,u=a.length;l<u;l++){let h=a[l];if(h){o.push(h);let f=new Ke;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new ha(o,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],c=[],l=[],u=[];for(let h=0,f=i.channels.length;h<f;h++){let d=i.channels[h],g=i.samplers[d.sampler],v=d.target,m=v.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,x=i.parameters!==void 0?i.parameters[g.output]:g.output;v.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",x)),l.push(g),u.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],g=h[2],v=h[3],m=h[4],p=[];for(let y=0,_=f.length;y<_;y++){let S=f[y],w=d[y],b=g[y],T=v[y],F=m[y];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let C=n._createAnimationTracks(S,w,b,T,F);if(C)for(let A=0;A<C.length;A++)p.push(C[A])}let x=new Gs(r,void 0,p);return Fi(x,i),x})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=i.weights.length;c<l;c++)o.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let l=0,u=o.length;l<u;l++)a.push(n.getDependency("node",o[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Cv)});for(let d=0,g=h.length;d<g;d++)u.add(h[d]);if(u.userData.pivot!==void 0&&h.length>0){let d=u.userData.pivot,g=h[0];u.pivot=new N().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],g.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let u;if(r.isBone===!0?u=new Sr:l.length>1?u=new Mt:l.length===1?u=l[0]:u=new Zt,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=a),Fi(u,r),r.extensions&&Qs(n,u,r),r.matrix!==void 0){let h=new Ke;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let h=i.associations.get(u);i.associations.set(u,{...h})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Mt;n.name&&(r.name=i.createUniqueName(n.name)),Fi(r,n),n.extensions&&Qs(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(i.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let u=0,h=c.length;u<h;u++){let f=c[u];f.parent!==null?r.add(Jc(f)):r.add(f)}let l=u=>{let h=new Map;for(let[f,d]of i.associations)(f instanceof Bn||f instanceof on)&&h.set(f,d);return u.traverse(f=>{let d=i.associations.get(f);d!=null&&h.set(f,d)}),h};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let a=[],o=e.name?e.name:e.uuid,c=[];function l(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}_s[r.path]===_s.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let u;switch(_s[r.path]){case _s.weights:u=Ki;break;case _s.rotation:u=Ji;break;case _s.translation:case _s.scale:u=fs;break;default:n.itemSize===1?u=Ki:u=fs;break}let h=i.interpolation!==void 0?Sv[i.interpolation]:Ns,f=this._getArrayFromAccessor(n);for(let d=0,g=c.length;d<g;d++){let v=new u(c[d]+"."+_s[r.path],t.array,f,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),a.push(v)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=dh(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Ji?uh:$c;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Pv(s,e,t){let n=e.attributes,i=new Kn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new N(c[0],c[1],c[2]),new N(l[0],l[1],l[2])),o.normalized){let u=dh(zr[o.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new N,c=new N;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let v=dh(zr[f.componentType]);c.multiplyScalar(v)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;let a=new cn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function Qf(s,e,t){let n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){s.setAttribute(o,c)})}for(let a in n){let o=hh[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return Tt.workingColorSpace!==On&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Tt.workingColorSpace}" not supported.`),Fi(s,e),Pv(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Ev(s,e.targets,t):s})}var Hr=(function(){var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?o(e):o(s),r,a=WebAssembly.instantiate(i,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var x=new Uint8Array(p.length),y=0;y<p.length;++y){var _=p.charCodeAt(y);x[y]=_>96?_-97:_>64?_-39:_+4}for(var S=0,y=0;y<p.length;++y)x[S++]=x[y]<60?n[x[y]]:(x[y]-60)*64+x[++y];return x.buffer.slice(0,S)}function c(p,x,y,_,S,w,b){var T=p.exports.sbrk,F=_+3&-4,C=T(F*S),A=T(w.length),P=new Uint8Array(p.exports.memory.buffer);P.set(w,A);var B=x(C,_,S,A,w.length);if(B==0&&b&&b(C,F,S),y.set(P.subarray(C,C+_*S)),T(C-T(0)),B!=0)throw new Error("Malformed buffer data: "+B)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],f=0;function d(p){var x={object:new Worker(p),pending:0,requests:{}};return x.object.onmessage=function(y){var _=y.data;x.pending-=_.count,x.requests[_.id][_.action](_.value),delete x.requests[_.id]},x}function g(p){for(var x="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),y=new Blob([x],{type:"text/javascript"}),_=URL.createObjectURL(y),S=h.length;S<p;++S)h[S]=d(_);for(var S=p;S<h.length;++S)h[S].object.postMessage({});h.length=p,URL.revokeObjectURL(_)}function v(p,x,y,_,S){for(var w=h[0],b=1;b<h.length;++b)h[b].pending<w.pending&&(w=h[b]);return new Promise(function(T,F){var C=new Uint8Array(y),A=++f;w.pending+=p,w.requests[A]={resolve:T,reject:F},w.object.postMessage({id:A,count:p,size:x,source:C,mode:_,filter:S},[C.buffer])})}function m(p){var x=p.data;self.ready.then(function(y){if(!x.id)return self.close();try{var _=new Uint8Array(x.count*x.size);c(y,y.exports[x.mode],_,x.count,x.size,x.source,y.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:_},[_.buffer])}catch(S){self.postMessage({id:x.id,count:x.count,action:"reject",value:S})}})}return{ready:a,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,x,y,_,S){c(r,r.exports.meshopt_decodeVertexBuffer,p,x,y,_,r.exports[l[S]])},decodeIndexBuffer:function(p,x,y,_){c(r,r.exports.meshopt_decodeIndexBuffer,p,x,y,_)},decodeIndexSequence:function(p,x,y,_){c(r,r.exports.meshopt_decodeIndexSequence,p,x,y,_)},decodeGltfBuffer:function(p,x,y,_,S,w){c(r,r.exports[u[S]],p,x,y,_,r.exports[l[w]])},decodeGltfBufferAsync:function(p,x,y,_,S){return h.length>0?v(p,x,y,u[_],l[S]):a.then(function(){var w=new Uint8Array(p*x);return c(r,r.exports[u[_]],w,p,x,y,r.exports[l[S]]),w})}}})();async function ph(s,e,t=4){for(let n=1;;n++)try{let i=await fetch(s,e);if(!i.ok)throw new Error(`${i.status} ${s}`);return await i.arrayBuffer()}catch(i){if(n===t)throw i;await new Promise(r=>setTimeout(r,350*n*n))}}async function mh(s){let e=new Uint8Array(await ph(s));return e[0]===31&&e[1]===139?new Uint8Array(await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()):e}async function tp(s){let[e]=await Promise.all([mh(s),Hr.ready]),t=new DataView(e.buffer).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(e.subarray(4,4+t))),i=4+t,r={},a=([c,l])=>e.subarray(i+c,i+c+l),o=(c,l,u,h)=>{let f=new Uint8Array(u*h);return Hr.decodeVertexBuffer(f,u,h,a(l)),new c(f.buffer)};for(let c in n){let{s:l,o:u,e:h,p:f}=n[c],d=l*65535,g=new Ke().makeScale(d,d,d).setPosition(...u);r[c]=f.map(v=>{let m=v.n,p=o(Uint16Array,v.v,m,8),x=new Ot,y;if(v.c){let w=new Uint8Array(m*2);for(let b=0;b<m;b++)w[b*2]=p[b*4+3]&255,w[b*2+1]=p[b*4+3]>>8;x.setAttribute("aWin",new Wt(w,2,!0))}if(v.u)y=o(Float32Array,v.u,m,8);else{y=new Float32Array(m*2);for(let w=0;w<m;w++){let b=p[w*4]*l+u[0],T=p[w*4+1]*l+u[1],F=p[w*4+2]*l+u[2],C=p[w*4+3];y[w*2]=C?b:-F,y[w*2+1]=C===2?1+F:1-T}}x.setAttribute("position",new Wt(p,4,!0)),x.setAttribute("normal",new Wt(o(Int8Array,v.k,m,4),4,!0)),x.setAttribute("uv",new Wt(y,2));let _=m>65535,S=v.i.map(([w,...b])=>{let T=new Uint8Array(w*(_?4:2));return w&&Hr.decodeIndexBuffer(T,w,_?4:2,a(b)),new Wt(new(_?Uint32Array:Uint16Array)(T.buffer),1)});return x.setIndex(S[0]),{geometry:x,matrix:g,material:v.m,levels:S}}),r[c].errors=[0,...h]}return r}function za(s,e,t,n,i){let r=new N,a=-1,o=0,c=()=>{if(a!==i.frame){a=i.frame,o=1/0;for(let u of e)o=Math.min(o,r.copy(u).distanceToSquared(i.eye));o=Math.max(.5,Math.sqrt(o)-t)}return o},l=u=>{let h=c();for(let f=n.length-1;f>0;f--)if(n[f]*i.focal*u/h<i.px)return f;return 0};for(let[u,h]of s){let f=d=>{u.geometry.index=h[Math.min(d,h.length-1)]};u.onBeforeRender=(d,g,v)=>f(l(v===i.mirror?i.mirrorScale:1)),u.onBeforeShadow=()=>f(c()<60?1:2)}}var Ni={x0:405,w:13.2,n:12},Ha=4,Qc=3,di={state:new Float32Array(4),porch:new Float32Array((Ni.n*Ha+1)*4),foco:new Float32Array(Qc*12)},Gr="float townOn( float x, float lit ){ float a = .12 + .36 * clamp( ( x - 400. ) / 170., 0., 1. ) + .09 * fract( x * .1373 ); return smoothstep( a, a + .22, lit ); }",Mi=s=>Number(s).toFixed(3),np=`uniform vec4 uTown; uniform vec4 uPorch[ ${Ni.n*Ha+1} ]; uniform vec4 uFoco[ ${Qc*3} ]; ${Gr}
  vec4 focus( vec3 p, int i ){ vec4 a = uFoco[ i * 3 ], b = uFoco[ i * 3 + 1 ]; if( a.w <= 0. ) return vec4( 0. ); vec3 L = a.xyz - p; float d = length( L ), w = clamp( 1. - pow( d / 80., 4. ), 0., 1. ); L /= d; return vec4( L, a.w * smoothstep( b.w, uFoco[ i * 3 + 2 ].w, -dot( L, b.xyz ) ) * w * w * pow( max( d, .5 ), -1.8 ) ); }
  bool inTown( vec3 p ){ return uTown.x > .02 && p.x > 326. && p.x < 625. && p.z > -96. && p.z < 46.; }
  vec4 streetLamp( vec3 p, int i ){ float k = floor( ( p.x - ${Mi(Hn.x0)} ) / ${Mi(Hn.step)} ) + float( i ); if( k < 0. || k > ${Mi(Hn.n-1)} || k == ${Mi(Hn.skip)} ) return vec4( 0. ); float x = ${Mi(Hn.x0)} + k * ${Mi(Hn.step)}; vec3 L = vec3( x, ${Mi(Hn.y)}, ${Mi(Hn.z)} ) - p; float d2 = dot( L, L ), w = clamp( 1. - d2 / 1100., 0., 1. ); L /= sqrt( d2 ); return vec4( L, townOn( x, uTown.x ) * uTown.y * smoothstep( .0, .42, L.y ) * w * w / ( d2 + 2. ) ); }
  vec4 porchLamp( vec3 p, int i ){ int k; if( i == 2 ) k = ${Ni.n*Ha}; else { int r = p.z > -21.3 ? 0 : p.z > -41.5 ? 1 : p.z > -64. ? 2 : 3, c = int( floor( ( p.x - ${Mi(Ni.x0+1)} ) / ${Mi(Ni.w)} ) ) + i; if( c < 0 || c > ${Ni.n-1} ) return vec4( 0. ); k = r * ${Ni.n} + c; } vec4 q = uPorch[ k ]; if( q.w < .5 ) return vec4( 0. ); vec3 L = vec3( q.x, ${Mi(Ue+2.5)}, q.y ) - p; float d2 = dot( L, L ), w = clamp( 1. - d2 / 90., 0., 1. ); L /= sqrt( d2 ); return vec4( L, townOn( q.z + 4., uTown.x ) * uTown.z * w * w / ( d2 + .7 ) ); }
  const vec3 LAMP = vec3( 1., .76, .50 ), PORCH = vec3( 1., .66, .36 );`,ip=np+` vec3 townLight( vec3 p ){ vec3 c = vec3( 0. ); if( uTown.w > .5 ) for( int i = 0; i < ${Qc}; i ++ ) c += uFoco[ i * 3 + 2 ].rgb * focus( p, i ).w * .6; if( ! inTown( p ) ) return c; for( int i = 0; i < 2; i ++ ) c += LAMP * streetLamp( p, i ).w; for( int i = 0; i < 2; i ++ ) c += PORCH * porchLamp( p, i ).w; return c; }`,el={uTown:{value:di.state},uPorch:{value:di.porch},uFoco:{value:di.foco}};Object.assign($n.physical.uniforms,el);Object.assign($n.standard.uniforms,el);bt.lights_physical_pars_fragment+=`
`+np;{let s=bt.lights_fragment_begin,e=s.indexOf("#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )"),t=s.indexOf("RE_Direct( directLight,",e);e>0&&t>0&&(bt.lights_fragment_begin=s.slice(0,t)+"if ( directLight.visible ) "+s.slice(t))}bt.lights_fragment_end=`
  #ifdef RE_Direct
  { vec3 wp = cameraPosition + ( vec4( - vViewPosition, 0. ) * viewMatrix ).xyz; bool near = inTown( wp ); if( near || uTown.w > .5 ) for( int i = 0; i < ${5+Qc}; i ++ ){ vec4 q = i > 4 ? focus( wp, i - 5 ) : ! near ? vec4( 0. ) : i < 2 ? streetLamp( wp, i ) : porchLamp( wp, i - 2 ); if( q.w < .0004 ) continue;
      directLight.color = ( i > 4 ? uFoco[ ( i - 5 ) * 3 + 2 ].rgb : i < 2 ? LAMP : PORCH ) * q.w; directLight.direction = normalize( ( viewMatrix * vec4( q.xyz, 0. ) ).xyz ); directLight.visible = true; RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight ); } }
  #endif
`+bt.lights_fragment_end;var gh=new URL("../3d/",import.meta.url).href;function sp(s,e,t=()=>{}){let n=(x,y)=>ph(x,y).then(_=>createImageBitmap(new Blob([_],{type:"image/avif"}),{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"})),i=new Yc().setMeshoptDecoder(Hr),r=Math.min(e.lite?4:8,s.capabilities.getMaxAnisotropy()),a=e.lite?"m/":"tex/",o={},c=[],l=[],u=0,h=0,f=x=>(h++,x.then(y=>(t(++u/h),y))),d=(x,y,_=!0)=>{let S=o[x]=new on,w=/^(zinc|teja|asfalto|acera)_/.test(x);y&&(S.colorSpace=$t),_&&(S.wrapS=S.wrapT=bi),S.anisotropy=r;let b=n(gh+a+x+".avif",w?{priority:"low"}:{}).then(T=>{S.image=T,S.needsUpdate=!0});w?l.push(b):c.push(f(b))},g=f(tp(gh+"kit.bin")),v=f(mh(gh+"obreros.bin").then(x=>i.parseAsync(x.buffer,"")));for(let x of["zacate","monte","tierra","grava","concreto","repello","bloque","madera","asfalto","zinc","teja","acera"])for(let y of["d","n","a"])!(y==="a"&&["zacate","monte","tierra","grava"].includes(x))&&!(y==="n"&&x==="monte")&&d(x+"_"+y,y==="d");for(let x of["pintura_a","pintura_n","acero_a","ruido"])d(x,!1);d("acero_d",!0);for(let x of["jacaranda","arbol","mango","laurel","guanacaste","ocote"])d("p_"+x,!0,!1),d("p_"+x+"_n",!1,!1);d("p_follaje",!0,!1),d("corteza_d",!0),d("corteza_n",!1),d("nubes",!1,!1);let m=Promise.all(l),p=x=>(x.catch(()=>{}),x);return{T:o,kit:p(g),men:p(v),early:p(Promise.all(c)),late:p(m)}}async function xh(s,e,t){let n=performance.now();for(let i in e)!e[i].image||e[i].userData.up||(e[i].userData.up=!0,s.initTexture(e[i]),performance.now()-n>9&&(await t(),n=performance.now()))}var rp=s=>{for(let e in s)s[e].source.data?.close?.()};function ap(s,e){let t=(d,g)=>{let v=d.clone();return v.repeat.set(1/g,1/g),v},n={},i=(d,g)=>n[d]=new Rt(g),r=(d,g,v,m={})=>{let p=t(s[g+"_a"],v);return i(d,{map:t(s[g+"_d"],v),normalMap:t(s[g+"_n"],v),roughnessMap:p,aoMap:p,roughness:1,metalness:0,...m})},a=t(s.pintura_a,1.6),o=t(s.pintura_n,.5),c=(d,g,v=.55,m={})=>i(d,{color:g,roughness:v*1.7,roughnessMap:a,normalMap:o,normalScale:new Je(.12,.12),...m}),l=(d,g,v,m=0,p={})=>i(d,{color:g,roughness:v,metalness:m,...p});i("corteza",{map:s.corteza_d,normalMap:s.corteza_n,roughness:.95,color:new ke(1.3,1.12,.95)}),i("follaje",{map:s.p_follaje,alphaTest:.42,alphaToCoverage:!0,side:jt,roughness:.72,envMapIntensity:.7,color:new ke(2.1,2.2,1.75)}),n.follaje.onBeforeCompile=d=>{Object.assign(d.uniforms,{uT:e.t,uSunW:e.sunDir,uSunC:e.sunCol}),d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aWin; varying vec2 vC; varying vec3 vWn; uniform float uT; uniform vec3 uSunW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vC = aWin; vWn = normal;
      #ifdef USE_INSTANCING
      vWn = normalize( mat3( instanceMatrix ) * normal ); { float a = uT * 1.5 + aWin.y * 6.28 + instanceMatrix[3].x; transformed += vec3( sin( a ), sin( a * 1.7 ) * .5, cos( a * .8 ) ) * .035 * uv.y / length( instanceMatrix[0].xyz ); }
      #endif`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
worldPosition.xyz += uSunW * 2.2;`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vC; varying vec3 vWn; uniform vec3 uSunW, uSunC;`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb *= mix( vec3( .84, .95, .9 ), vec3( 1.18, 1.06, .82 ), vC.y );`).replace("#include <normal_fragment_begin>","vec3 normal = normalize( vNormal ); vec3 nonPerturbedNormal = normal;").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
{ float back = max( dot( -normalize( vWn ), uSunW ), 0. ); reflectedLight.directDiffuse *= .5 + .5 * vC.x; reflectedLight.directDiffuse += diffuseColor.rgb * uSunC * ( .4 + .6 * vC.x ) * ( .07 + .15 * back ); reflectedLight.indirectDiffuse *= .85 + .45 * vC.x; }`)},i("carro",{color:"#ffffff",roughness:.24,metalness:.15,envMapIntensity:1.25}),i("acero",{color:"#c3c9cd",map:t(s.acero_d,.34),roughnessMap:t(s.acero_a,.34),roughness:1,metalness:.78}),c("pintura","#9ea8ab",.52),c("blanco","#e4e7e8",.45),c("amarillo","#e09a10",.4),c("azul","#0b1e66",.4),c("naranja","#c8401a",.5),c("cartel","#e8ebee",.6),l("negro","#15171b",.55,.15),l("goma","#141416",.88),l("cromo","#dfe3e6",.16,1),l("plastico","#23272d",.5),l("polimero","#77858f",.5),l("ceramica","#4a2015",.14,0,{envMapIntensity:1.3}),l("cobre","#b8693c",.38,.95),l("rojo","#a50e0e",.3),l("varilla","#6b3a22",.75,.5),l("vidrio","#0a0f14",.08),l("cortina","#d8cfb8",.9),r("concreto","concreto",2.6,{color:new ke(1.5,1.47,1.4)}),r("bloque","bloque",1.2,{color:"#cfcac0"}),r("repello","repello",2.4,{color:"#ffffff",normalScale:new Je(.8,.8)}),r("teja","teja",2.1),r("madera","madera",1.4,{color:"#e2c4a0"}),r("zinc","zinc",1.5,{metalness:.55,color:"#dfe5ea"}),i("tierra",{map:t(s.tierra_d,2.4),normalMap:t(s.tierra_n,2.4),roughness:.96}),i("aislador",{color:"#5f8f86",roughness:.08,metalness:.05,envMapIntensity:1.6}),l("aluminio","#c4cacf",.36,.88,{envMapIntensity:1.15}),l("luz","#fff4dd",.4,0,{emissive:"#ffd9a0",emissiveIntensity:0}),n.luz.onBeforeCompile=d=>{d.uniforms.uLit=e.lit,d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
varying float vOn; uniform float uLit; `+Gr).replace("#include <begin_vertex>",`#include <begin_vertex>
      vOn = smoothstep( .3, .5, uLit );
      #ifdef USE_INSTANCING
      vOn = townOn( instanceMatrix[3].x, uLit );
      #endif`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
varying float vOn;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance *= vOn;`)},n.cristal=new wn({color:"#dfeaf5",roughness:.03,metalness:0,transparent:!0,opacity:.2,envMapIntensity:2.4,clearcoat:1,clearcoatRoughness:.03,depthWrite:!1});let u=(d,g,v)=>{let m=document.createElement("canvas");m.width=d,m.height=g,v(m.getContext("2d"));let p=new ks(m);return p.flipY=!1,p.anisotropy=8,p.colorSpace=$t,p},h="M36 0H11C5 0 0 4 0 8V24H36V18H8.200V15.600H36V9H8.200C8.400 7.600 10.500 6.200 14 6.200H36ZM37.300 9H39.500C45 9 48 11.600 51 14.900V9H55V21H51C47.500 17.800 45 14.200 41 13.900V21H37.300ZM74.700 9H62.500C59.200 9 57 11.500 57 14V21H74.700V18H61V16.300H74.700V14H61.300C61.600 12.800 62.600 12 64 12H74.700ZM76.900 9H94.600V13C94.600 16 93 17.900 90.300 17.900L92.900 21H88.300L85.800 17.900H81.900V15H89C90.200 15 90.700 14.200 90.700 13.300V12H80.500V21H76.900ZM114 9H102C98.500 9 96 11.200 96 14V21H114V14H110V18H100.300V15C100.300 13 101.500 12 103.500 12H114ZM116 9H119.800V12C119.800 13.300 120.600 13.900 122 13.900H127.500C129 13.900 130 13.300 130 12V9H133.800V13.500C133.800 15.400 132.300 16.900 130 16.900H126.700V21H123V16.900H120C117.500 16.900 116 15.300 116 13.500ZM123 7.800H126V11H123Z";n.logo=new Rt({map:u(1024,192,d=>{d.scale(1024/133.8,192/24),d.fillStyle="#0b1e66",d.fill(new Path2D(h))}),transparent:!0,roughness:.5,polygonOffset:!0,polygonOffsetFactor:-2,depthWrite:!1}),n.logoB=n.logo.clone(),n.logoB.map=u(1024,192,d=>{d.scale(1024/133.8,192/24),d.fillStyle="#ffffff",d.fill(new Path2D(h))});let f=u(256,256,d=>{d.strokeStyle="#c9ced2",d.lineWidth=9;for(let g=-4;g<8;g++)d.beginPath(),d.moveTo(g*64,0),d.lineTo(g*64+256,256),d.moveTo(g*64+256,0),d.lineTo(g*64,256),d.stroke()});return f.wrapS=f.wrapT=bi,f.repeat.set(.5,.5),n.parabrisas=new Rt({color:"#0b1217",roughness:.05,metalness:0,envMapIntensity:1.7}),n.aviso=new Rt({roughness:.5,map:u(768,560,d=>{d.fillStyle="#f2b90c",d.fillRect(0,0,768,560),d.strokeStyle="#14161a",d.lineWidth=16,d.strokeRect(20,20,728,520),d.fillStyle="#14161a",d.beginPath(),d.moveTo(384,60),d.lineTo(560,340),d.lineTo(208,340),d.closePath(),d.fill(),d.fillStyle="#f2b90c",d.beginPath(),d.moveTo(384,104),d.lineTo(524,320),d.lineTo(244,320),d.closePath(),d.fill(),d.fillStyle="#14161a",d.beginPath(),d.moveTo(400,150),d.lineTo(344,236),d.lineTo(380,236),d.lineTo(362,306),d.lineTo(424,214),d.lineTo(388,214),d.closePath(),d.fill(),d.textAlign="center",d.font="700 74px Saira, sans-serif",d.fillText("PELIGRO",384,430),d.font="600 42px Saira, sans-serif",d.fillText("RIESGO EL\xC9CTRICO",384,492)})}),n.rotulo=new Rt({roughness:.5,transparent:!0,polygonOffset:!0,polygonOffsetFactor:-2,map:u(768,100,d=>{d.fillStyle="#ffffff",d.textAlign="center",d.font="700 74px Saira, sans-serif",d.fillText("PULPER\xCDA",384,78)})}),n.placa=new Rt({roughness:.4,metalness:.3,map:u(512,300,d=>{d.fillStyle="#d6dade",d.fillRect(0,0,512,300),d.strokeStyle="#0b1e66",d.lineWidth=8,d.strokeRect(12,12,488,276),d.fillStyle="#0b1e66",d.font="700 44px Saira, sans-serif",d.fillText("SERVICIO 240 V",36,78),d.font="500 34px Saira, sans-serif",d.fillText("Monof\xE1sico, 3 hilos",36,132),d.fillText("200 A, NEMA 3R",36,180),d.fillText("N.\xBA 9724-0293",36,236)})}),n.malla=new Rt({map:f,transparent:!0,side:jt,roughness:.5,metalness:.6,depthWrite:!1}),n.ventana=new Rt({color:"#0a1016",roughness:.07,metalness:0,envMapIntensity:1.5}),n.ventana.onBeforeCompile=d=>{d.uniforms.uLit=e.lit,d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aWin; varying vec2 vWin; varying vec2 vU; varying float vOn; uniform float uLit; `+Gr).replace("#include <begin_vertex>",`#include <begin_vertex>
      vU = uv; vWin = aWin; vOn = 0.;
      #ifdef USE_INSTANCING
      { float h = fract( sin( dot( instanceMatrix[3].xz, vec2( 12.7, 41.3 ) ) ) * 4375.5 ); vWin.x = fract( aWin.x + h ); vWin.y = fract( aWin.y + h * 1.7 ); vOn = townOn( instanceMatrix[3].x, uLit - vWin.x * .16 ); }      // cada casa enciende sus cuartos uno tras otro
      #endif`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vWin; varying vec2 vU; varying float vOn;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      { float on = vOn * step( vWin.x, .66 ), gap = .12 + vWin.y * .5, x = abs( vU.x - .5 ) * 2.; float fold = .72 + .28 * sin( vU.x * 74. + vWin.y * 9. ), cur = smoothstep( gap, gap + .04, x );
        vec3 warm = mix( vec3( 1., .47, .14 ), vec3( 1., .66, .32 ), vWin.y ); warm = mix( warm, vec3( .62, .78, 1. ), step( .9, vWin.y ) ); float lamp = .45 + .9 * exp( -length( vec2( ( vU.x - .5 ) * 1.4, vU.y - .92 ) ) * 2.6 ); vec3 room = warm * lamp * ( .5 + .5 * step( .34, vU.y + .1 * sin( vU.x * 9. + vWin.y * 20. ) ) );
        totalEmissiveRadiance += mix( room * 1.5, warm * fold * lamp * .95, cur ) * on * 1.05; diffuseColor.rgb = mix( diffuseColor.rgb, vec3( .42, .4, .36 ) * fold, cur * .30 ); }`)},n}var vh="uniform sampler2D tN;",op="smoothstep( .84, .95, dot( uSunW, vec3( -.8297, .5531, .0790 ) ) )";function cp(s,e){let n=((i,r,a,o,c)=>1-dt(0,c,Math.max(i-s,s-r,a-e,e-o,0)))(562,608,-36,-2,12);for(let i of[66,123,180,237,292])n=Math.max(n,.85*(1-dt(5,15,Math.hypot(s-i,e+5))));if(n=Math.max(n,.9*(1-dt(13,20,Math.abs(s-vs(e))))*(1-dt(-100,-190,e))),s>596&&s<674&&e>-32&&e<20)for(let i of Lv)n=Math.max(n,.95*(1-dt(2.2,5.5,Math.hypot(s-i.x,e-i.z))));return n=Math.max(n,.8*(1-dt(1.6,3.4,Ou(s,e)))),Math.max(n,.9*(1-dt(11,19,Math.hypot(s-ei.x,e-ei.z))),.5*(1-dt(0,14,Math.abs(e-7.5)-3))*dt(300,330,s)*(1-dt(606,625,s)))}var bh=(s,e)=>ts(s/52,e/52)-it(.52,.04,dt(-46,-140,e)),Iv=s=>{let e=it(604,ei.x+1,s),t=it(6,ei.z+10,Math.pow(s,1.4))+Math.sin(s*6.3)*6;return q(e,0,t)},Lv=[...Array(21)].map((s,e)=>Iv(e/20)),tl=q(-.84,.56,.08).normalize();async function lp(s,e,t,n){let i=new Mt,r,a;{let V=t.low?7.5:t.lite?6:4,X=Math.round(1400/V),G=Math.round(780/V),le=new qt(1400,780,X,G).rotateX(-Math.PI/2).translate(680/2,0,-420/2),J=le.attributes.position,j=new Float32Array(J.count*4);for(let H=0;H<J.count;H++){H%9e3===8999&&await n();let se=J.getX(H),we=J.getZ(H);J.setY(H,Gn(se,we)),j[H*4]=cp(se,we),j[H*4+3]=we<-34?Math.max(dt(-.1,.1,bh(se,we)),dt(26,40,J.getY(H))*dt(-100,-130,we))*dt(-40,-62,we):0,j[H*4+1]=Math.max(1-dt(-1,3,Math.max(Math.abs(se+1)-34,Math.abs(we+1.5)-23.5)),1-dt(-1,3,Math.max(Math.abs(se-327)-15.5,Math.abs(we-4)-15.5)),1-dt(9,12,Math.max(Math.abs(se-ei.x),Math.abs(we-ei.z)))),j[H*4+2]=dt(70,190,-we)}le.setAttribute("aS",new Wt(j,4)),le.computeVertexNormals();let Z=J.array,Pe=le.attributes.normal.array,We=X+1,re=new Float32Array(J.count),Ae=tl.x,he=tl.z,O=Math.hypot(Ae,he),U=tl.y/O;await n();for(let H=0;H<=G;H++)for(let se=0;se<=X;se++){let we=H*We+se,Ce=Z[we*3+1]+1.5,Te=1;if(-600+H*V<-30)for(let rt=V*1.5;rt<260;rt*=1.16){let $e=Math.round(se+Ae/O*rt/V),pt=Math.round(H+he/O*rt/V);if($e<0||pt<0||$e>X||pt>G||(Te=Math.min(Te,1-(Z[(pt*We+$e)*3+1]-Ce-U*rt)/(2+rt*.1)),Te<=0))break}let ze=Pe[we*3]*Ae+Pe[we*3+1]*tl.y+Pe[we*3+2]*he;re[we]=Yt(Te)*dt(-.05,.62,ze)}le.setAttribute("aV",new Wt(re,1));let ee=(H,se,we,Ce,Te)=>{let ze=Yt((H- -360)/V,0,X-.001),rt=Yt((se- -600)/V,0,G-.001),$e=Math.floor(ze),pt=Math.floor(rt),Ct=ze-$e,Kt=rt-pt,z=(Ht,St)=>we[(Ht*We+St)*Ce+Te];return it(it(z(pt,$e),z(pt,$e+1),Ct),it(z(pt+1,$e),z(pt+1,$e+1),Ct),Kt)};r=(H,se)=>ee(H,se,Z,3,1),a=(H,se)=>ee(H,se,re,1,0);let fe=new Rt({roughness:1,metalness:0});fe.onBeforeCompile=H=>{Object.assign(H.uniforms,{gD:{value:s.zacate_d},gN:{value:s.zacate_n},mD:{value:s.monte_d},tD:{value:s.tierra_d},tNn:{value:s.tierra_n},rD:{value:s.grava_d},rN:{value:s.grava_n},tN:{value:s.ruido},uSunW:e.sunDir}),H.vertexShader=H.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aS; attribute float aV; varying vec4 vS; varying vec3 vW, vNW; varying float vV;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vS = aS; vW = position; vNW = normal; vV = aV;`),H.fragmentShader=H.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vS; varying vec3 vW, vNW; varying float vV; uniform vec3 uSunW; uniform sampler2D gD, gN, mD, tD, tNn, rD, rN; ${vh} vec3 gBump; float gRough;`).replace("#include <map_fragment>",`{ vec2 p = vW.xz; float far = smoothstep( 30., 190., vViewPosition.z ); vec3 n1 = texture2D( tN, p * .0041 ).rgb, n2 = texture2D( tN, p * .031 ).rgb, n3 = texture2D( tN, p * .19 ).rgb; float br = n2.r * .6 + n3.g * .4 - .5;
          vec3 g = ${t.lite?"texture2D( gD, p * .21 ).rgb":"mix( texture2D( gD, p * .34 ).rgb, texture2D( gD, p * .071 + .3 ).rgb, .35 + .4 * far )"}; float lum = dot( g, vec3( .33 ) ); g = mix( vec3( lum ), g, .55 ) * mix( vec3( .60, .98, .28 ), vec3( 1.02, 1.12, .42 ), smoothstep( .38, .68, n1.g * .6 + n2.b * .4 ) ) * ( .78 + .5 * n2.g );
          vec3 mo = texture2D( mD, p * .021 ).rgb * vec3( .27, .50, .19 ) * ( .55 + .8 * n1.b ); g = mix( g, mo, clamp( vS.z * 1.1 + smoothstep( .72, .5, vNW.y ), 0., 1. ) * .85 );
          float d = smoothstep( .36, .62, vS.x + br * .75 ), r = smoothstep( .42, .56, vS.y + br * .35 ), rock = smoothstep( .70, .56, vNW.y + br * .25 );
          vec3 so = ${t.lite?"texture2D( tD, p * .2 ).rgb":"mix( texture2D( tD, p * .29 ).rgb, texture2D( tD, p * .063 ).rgb, .4 )"} * vec3( 1.12, 1.22, 1.05 ); so = mix( so, so * vec3( .52, .47, .44 ), smoothstep( .7, -.4, vW.y ) ); vec3 gr = ${t.lite?"texture2D( rD, p * .36 ).rgb":"mix( texture2D( rD, p * .42 ).rgb, texture2D( rD, p * .09 ).rgb, .3 )"} * vec3( .86, .87, .88 );
          vec3 c = mix( g, so, max( d, rock * .8 * ( 1. - vS.z ) ) ); c = mix( c, gr, r ); c = mix( c, vec3( .040, .072, .020 ) * ( .6 + .9 * n2.g ), vS.w * .82 ); diffuseColor.rgb = c;
          vec3 a = ${t.lite?"vec3( 0., 0., 1. )":"texture2D( gN, p * .34 ).rgb * 2. - 1."}, b = texture2D( tNn, p * .29 ).rgb * 2. - 1., e = texture2D( rN, p * .42 ).rgb * 2. - 1.; gBump = mix( mix( a, b, d ), e, r ) * ( 1. - far * .7 ); gRough = mix( .95, .86, r ); }`).replace("#include <lights_fragment_end>",`reflectedLight.directDiffuse *= mix( 1., .25 + .75 * vV, ${op} * smoothstep( 60., 190., vViewPosition.z ) );
#include <lights_fragment_end>`).replace("#include <roughnessmap_fragment>","float roughnessFactor = gRough;").replace("#include <normal_fragment_maps>","normal = normalize( normal + ( viewMatrix * vec4( gBump.x, 0., -gBump.y, 0. ) ).xyz * .95 );")};let te=le.index.array,pe=Math.ceil(X/7);for(let H=0;H<X;H+=pe){let se=Math.min(X,H+pe),we=new Uint32Array((se-H)*G*6),Ce=0;for(let pt=0;pt<G;pt++){let Ct=(pt*X+H)*6;we.set(te.subarray?te.subarray(Ct,Ct+(se-H)*6):te.slice(Ct,Ct+(se-H)*6),Ce),Ce+=(se-H)*6}let Te=new Ot;for(let pt in le.attributes)Te.setAttribute(pt,le.attributes[pt]);Te.setIndex(new Wt(we,1));let ze=-360+H*V,rt=-360+se*V;Te.boundingSphere=new cn(q((ze+rt)/2,60,-420/2),Math.hypot((rt-ze)/2,110,780/2));let $e=new ut(Te,fe);$e.receiveShadow=!0,$e.castShadow=!t.lite,$e.userData.noMirror=!0,$e.layers.enable(3),i.add($e)}}{let A=new qt(130,380,1,1).rotateX(-Math.PI/2).translate(150,Xc,-10),P=new Rt({color:"#16302a",roughness:.05,metalness:0});P.onBeforeCompile=I=>{Object.assign(I.uniforms,e.mirror,{tN:{value:s.ruido},uT:e.t}),I.vertexShader=I.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW = position;`),I.fragmentShader=I.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; uniform float uT, uMirror; uniform sampler2D tMirror; uniform mat4 uMM; ${vh} vec2 rip( vec2 p ){ vec2 e = vec2( .35, 0. ); float a = 0.; vec2 g = vec2( 0. ); for( int i = 0; i < 2; i ++ ){ float f = i == 0 ? .034 : .11, s = i == 0 ? .9 : .5; vec2 o = vec2( uT * .012, uT * .02 ) * ( i == 0 ? 1. : -1.3 ); float c = texture2D( tN, p * f + o ).g; g += vec2( texture2D( tN, ( p + e.xy ) * f + o ).g - c, texture2D( tN, ( p + e.yx ) * f + o ).g - c ) * s; } return g; }`).replace("#include <normal_fragment_maps>","vec2 rp = rip( vW.xz ); normal = normalize( ( viewMatrix * vec4( -rp.x * .5, 1., -rp.y * .5, 0. ) ).xyz );").replace("#include <opaque_fragment>",`{ vec4 k = uMM * vec4( vW, 1. ); float D = length( vViewPosition ); vec2 u = k.xy / k.w + rp * vec2( .035, .11 ) * clamp( 26. / D, .15, 1. ); vec3 R = textureLod( tMirror, clamp( u, .002, .998 ), .6 ).rgb; vec3 up = normalize( ( viewMatrix * vec4( 0., 1., 0., 0. ) ).xyz ); float F = .22 + .78 * pow( 1. - clamp( dot( up, normalize( vViewPosition ) ), 0., 1. ), 3. ); outgoingLight = mix( outgoingLight, R * vec3( .90, .96, .95 ), F * uMirror ); }
#include <opaque_fragment>`)};let B=new ut(A,P);B.receiveShadow=!0,B.name="agua",e.reflective.push(B),i.add(B)}let o=(A,P,B,I,{shadow:V=!0,cheap:X=!1,sway:G=.02,tint:le="#ffffff",layer:J=0,cut:j=.5,up:Z=.45}={})=>{let Pe=I.length;if(!Pe)return;let We=new Pi,re=new qt(1,1).translate(0,.5,0);We.index=re.index,We.setAttribute("position",re.attributes.position),We.setAttribute("uv",re.attributes.uv),We.setAttribute("normal",re.attributes.normal);let Ae=new Float32Array(Pe*4),he=new Float32Array(Pe*4);I.forEach(([H,se,we,Ce,Te,ze,rt],$e)=>{Ae.set([H,se,we,P*Ce],$e*4),he.set([Te,ze??1,rt??0,we<-34?a(H,we):1],$e*4)}),We.setAttribute("aP",new fn(Ae,4)),We.setAttribute("aR",new fn(he,4)),We.instanceCount=Pe;let O={uT:e.t,uSunW:e.sunDir,uSunC:e.sunCol,tN:{value:s.ruido},tNor:{value:s[`p_${A}_n`]}},U=(H,se)=>H.replace("#include <common>",`#include <common>
attribute vec4 aP, aR; uniform float uT; uniform vec3 uSunW; varying vec2 vA, vB; varying float vMix, vTone, vHue, vSun; varying vec3 vRi, vFw; varying vec2 vL;`).replace("#include <begin_vertex>",`vec3 F = ${se?"vec3( viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2] )":"cameraPosition - aP.xyz"}; F.y = 0.; F = normalize( F + vec3( 1e-5, 0., 0. ) ); vec3 Ri = normalize( cross( vec3( 0., 1., 0. ), F ) ); vRi = Ri; vFw = F; vL = position.xy; vTone = aR.y; vHue = aR.z; vSun = mix( 1., .22 + .78 * aR.w, ${op} );
        float w = sin( uT * 1.3 + aP.x * .7 + aP.z * .5 ) * .6 + sin( uT * 2.9 + aP.x * 1.9 ) * .4; vec3 transformed = aP.xyz + Ri * ( position.x + w * ${G.toFixed(3)} * position.y * position.y ) * aP.w + vec3( 0., position.y * aP.w, 0. );
        ${B>1?"float az = mod( ( atan( -F.z, F.x ) - aR.x ) / 1.5707963 + 8., 4. ), k0 = floor( az ), k1 = mod( k0 + 1., 4. ); vMix = smoothstep( .12, .88, az - k0 ); vA = vec2( ( mod( k0, 2. ) + uv.x ) * .5, 1. - ( floor( k0 / 2. ) + 1. - uv.y ) * .5 ); vB = vec2( ( mod( k1, 2. ) + uv.x ) * .5, 1. - ( floor( k1 / 2. ) + 1. - uv.y ) * .5 );":"vMix = 0.; vA = vB = vec2( aR.x > 3.14 ? uv.x : 1. - uv.x, uv.y );"}`),ee="float nz = smoothstep( .30, .70, texture2D( tN, vL * vec2( .85, .85 ) + vTone * 7.3 ).g ), sel = smoothstep( nz - .05, nz + .05, vMix * 1.12 - .06 ); vec2 tz = vec2( textureSize( map, 0 ) ), dA = dFdx( vA * tz ), dB = dFdy( vA * tz ); float mp = max( 0., .5 * log2( max( dot( dA, dA ), dot( dB, dB ) ) ) ); vec4 pc = mix( texture2D( map, vA ), texture2D( map, vB ), sel ); pc.a = min( 1., pc.a * ( 1. + .20 * mp ) );",fe=H=>{H.castShadow=!0;let se=new Ar({map:s["p_"+A],alphaTest:.5,side:jt});se.onBeforeCompile=we=>{Object.assign(we.uniforms,O),we.vertexShader=U(we.vertexShader,!0),we.fragmentShader=we.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vA, vB, vL; varying float vMix, vTone; uniform sampler2D tN;`).replace("#include <map_fragment>",`${ee} diffuseColor *= pc;`)},H.customDepthMaterial=se};if(X){let H=new Lt({uniforms:{...O,...el,map:{value:s["p_"+A]},uAmb:e.amb,uTint:{value:new ke(...le)}},alphaToCoverage:t.msaa>0,vertexShader:U(`#include <common>
varying vec3 vTown; ${ip}
void main(){
#include <begin_vertex>
vTown = townLight( vec3( aP.x, aP.y + position.y * aP.w, aP.z ) ); gl_Position = projectionMatrix * viewMatrix * vec4( transformed, 1. ); }`,!1),fragmentShader:`varying vec2 vA, vB; varying float vMix, vTone, vHue, vSun; varying vec3 vRi, vFw, vTown; varying vec2 vL; uniform sampler2D map, tNor, tN; uniform vec3 uSunW, uSunC, uAmb, uTint;
          void main(){ ${ee} vec4 c = pc; float a = clamp( ( c.a - .42 ) / max( fwidth( c.a ), .10 ) + .5, 0., 1. ); if( a < .06 ) discard; vec3 tn = texture2D( tNor, sel < .5 ? vA : vB ).xyz * 2. - 1., n = normalize( vRi * ( tn.x * .75 + vL.x * 1.9 ) + vec3( 0., tn.y * .7 + ( vL.y - .42 ) * 1.7, 0. ) + vFw * ( tn.z * .45 + .12 ) );
            vec3 al = c.rgb * uTint * vTone * mix( vec3( .9, 1.03, .92 ), vec3( 1.14, 1.02, .66 ), vHue ); float d = max( dot( n, uSunW ), 0. ), ao = mix( .30, 1., smoothstep( .12, .80, vL.y ) ) * ( .62 + .38 * tn.z ); d = smoothstep( .02, .95, d ) * mix( .40, 1., ao ) * vSun; gl_FragColor = vec4( al * ( uSunC * ( d * .44 + .012 * vSun ) + uAmb * ao * ( .46 + .30 * n.y ) + uSunC * vSun * ao * .055 * pow( max( dot( -vFw, uSunW ), 0. ), 2. ) + vTown * ao * .30 ), a ); }`});H.map=s["p_"+A],H.alphaTest=.5;let se=new ut(We,H);return se.frustumCulled=!1,se.userData.noMirror=!0,se.layers.enable(3),V&&fe(se),i.add(se),se}let te=new Rt({map:s["p_"+A],roughness:.82,metalness:0,alphaTest:j,alphaToCoverage:t.msaa>0,color:new ke(...Array.isArray(le)?le:[1,1,1]),envMapIntensity:.75});te.onBeforeCompile=H=>{Object.assign(H.uniforms,O),H.vertexShader=U(H.vertexShader,!1).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
worldPosition.xyz = vec3( aP.x, aP.y + position.y * aP.w, aP.z ) + uSunW * aP.w * .42;`),H.fragmentShader=H.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vA, vB; varying float vMix, vTone, vHue, vSun; varying vec3 vRi, vFw; varying vec2 vL; uniform sampler2D tNor, tN; uniform vec3 uSunW, uSunC; float gAo;`).replace("#include <map_fragment>",`${ee} diffuseColor *= pc; diffuseColor.rgb *= vTone * mix( vec3( .9, 1.03, .92 ), vec3( 1.14, 1.02, .66 ), vHue );`).replace("#include <normal_fragment_maps>",`vec3 tn = texture2D( tNor, sel < .5 ? vA : vB ).xyz * 2. - 1.; vec3 nW = normalize( vRi * ( tn.x * .8 + vL.x * 1.3 ) + vec3( 0., tn.y * .8 + ${Z.toFixed(2)} * .5 + ( vL.y - .42 ) * 1.1, 0. ) + vFw * ( tn.z * .55 + .1 ) ); gAo = mix( .38, 1., smoothstep( .10, .72, vL.y ) ) * ( .66 + .34 * tn.z ); normal = normalize( ( viewMatrix * vec4( nW, 0. ) ).xyz );`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.directDiffuse += diffuseColor.rgb * uSunC * gAo * ( .035 + .26 * pow( max( dot( -vFw, uSunW ), 0. ), 2. ) ); reflectedLight.indirectDiffuse *= gAo;`)};let pe=new ut(We,te);return pe.frustumCulled=!1,pe.receiveShadow=!0,pe.layers.set(J),V&&fe(pe),i.add(pe),pe},c=(A,[P,B,I])=>{if(!A.length)return;let V=[],X=[],G=[],le=Ba(3),J=A.length;for(let Ae=0;Ae<9;Ae++){let he=le()*6.28,O=le()*.16,U=Math.cos(he)*O,ee=Math.sin(he)*O,fe=.55+le()*.45,te=.1+le()*.34,pe=.01+le()*.007,H=Math.cos(he+le()),se=Math.sin(he+le()),we=V.length/3;[[0,1],[.5,.8],[1,0]].forEach(([Ce,Te])=>{let ze=fe*Ce*(1-.18*Ce),rt=te*Ce*Ce;for(let $e of Te?[-1,1]:[0])V.push(U+H*rt-se*pe*$e*Te,ze,ee+se*rt+H*pe*$e*Te),X.push(Ce)}),G.push(we,we+1,we+2,we+1,we+3,we+2,we+2,we+3,we+4)}let j=new Pi;j.setIndex(G),j.setAttribute("position",new yt(V,3)),j.setAttribute("aH",new yt(X,1)),j.setAttribute("normal",new yt(V.map((Ae,he)=>he%3===1?1:0),3));let Z=new Float32Array(J*4),Pe=new Float32Array(J*3);A.forEach(([Ae,he,O,U,ee,fe,te],pe)=>{Z.set([Ae,he,O,U*.36],pe*4),Pe.set([ee,fe,te],pe*3)}),j.setAttribute("aP",new fn(Z,4)),j.setAttribute("aR",new fn(Pe,3)),j.instanceCount=J;let We=new Rt({roughness:.75,side:jt,envMapIntensity:.8});We.onBeforeCompile=Ae=>{Object.assign(Ae.uniforms,{uT:e.t,uSunW:e.sunDir,uSunC:e.sunCol}),Ae.vertexShader=Ae.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aP; attribute vec3 aR; attribute float aH; uniform float uT; varying vec3 vC; varying float vH;`).replace("#include <begin_vertex>","float c = cos( aR.x ), sn = sin( aR.x ); vec3 q = position; q.xz = mat2( c, sn, -sn, c ) * q.xz; float w = sin( uT * 1.7 + aP.x * .45 + aP.z * .6 ) * .6 + sin( uT * 3.3 + aP.x * 1.7 ) * .3; q.x += w * .10 * aH * aH; vec3 transformed = aP.xyz + q * aP.w * vec3( 1.15, 1., 1.15 ); vH = aH; vC = mix( vec3( .055, .105, .018 ), vec3( .16, .23, .045 ), aH ) * aR.y; vC = mix( vC, vC * vec3( 1.7, 1.2, .8 ), aR.z * .7 );"),Ae.fragmentShader=Ae.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vC; varying float vH; uniform vec3 uSunW, uSunC;`).replace("#include <map_fragment>","diffuseColor.rgb = vC;").replace("#include <normal_fragment_begin>","vec3 normal = normalize( ( viewMatrix * vec4( .0, 1., .0, 0. ) ).xyz ); vec3 nonPerturbedNormal = normal;").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.directDiffuse += diffuseColor.rgb * uSunC * .10 * vH; reflectedLight.indirectDiffuse *= .45 + .55 * vH;`)},j.boundingSphere=new cn(q(P,Gn(P,B),B),I+6);let re=new ut(j,We);re.receiveShadow=!0,re.layers.set(1),i.add(re),e.grass.push({mesh:re,x:P,z:B,r:I})},l=Ba(9),u=[],h=t.plants,f=(A,P)=>jc(A,P,0)<5||A>306&&A<618&&P>-92&&P<44||Math.abs(P+5)<21&&A>20&&A<330||Math.hypot(A-ei.x,P-ei.z)<22||Math.hypot(A-Tn.x,P-Tn.z)<14||Math.abs(A-vs(P))<17&&P>-170||Ou(A,P)<6||A>600&&A<680&&P>-26&&P<20||P>17&&A>-80&&A<330,d={jacaranda:24.83,arbol:4.68,mango:10.84,laurel:14.53,guanacaste:18.49,ocote:19.01},g={jacaranda:[.36,.6],arbol:[1.3,2.3],mango:[.78,1.2],laurel:[.7,1.08],guanacaste:[.56,.9],ocote:[.66,1.08]},v={},m=e.close=[],p=["mango","jacaranda","laurel","arbol","mango","guanacaste","jacaranda","laurel"],x=["mango","laurel","guanacaste","mango"],y=t.low?30:t.lite?34:48,_=Float32Array.from(e.path,A=>A.x),S=Float32Array.from(e.path,A=>A.z),w=(A,P,B,I,V=9)=>{let X=1e18;if(B>-110)for(let G=0;G<_.length;G++){let le=_[G]-P,J=S[G]-B,j=le*le+J*J;j<X&&(X=j)}if(X=Math.sqrt(X),!(X<V)){if(I??=it(...g[A],l()),X<y){(!d[A]||A==="jacaranda"||A==="arbol")&&(A=x[Math.floor(l()*4)],I=it(...g[A],l())),m.push([A,P,Gn(P,B)-.12,B,l()*6.28,I]);return}(v[A]||=[]).push([P,r(P,B)-.25,B,I,l()*6.28,.74+l()*.5,l()*.55])}},b=(A,P)=>{let B=ts(A/44+11,P/44+5),I=r(A,P);return I>30&&B*.8+l()*.45+(I-30)/260>.72?"ocote":p[Math.floor((B*9+l()*3.2)*2.3)%8]};for(let A=0;A<21e3*h;A++){A%3e3===2999&&await n();let P=it(-340,1020,l()),B=l()>.14?it(-410,-34,Math.pow(l(),.85)):it(-570,-400,l());f(P,B)||bh(P,B)<0||w(b(P,B),P,B)}for(let A=0,P=0;P<10500*Math.max(h,.72)&&A<6e4;A++){A%5e3===4999&&await n();let B=it(-340,1020,l()),I=it(-520,-110,l()),V=r(B,I);V<34||f(B,I)||(P++,(v[l()>.3?"ocote":"laurel"]||=[]).push([B,V-.5,I,it(.42,.92,l()),l()*6.28,.7+l()*.45,l()*.4]))}for(let A=0;A<9e3*h;A++){A%3e3===2999&&await n();let P=it(-340,1020,l()),B=it(-400,-70,l());if(f(P,B)||bh(P,B)<.03||Math.abs(P-vs(B))<60&&B>-200)continue;let I=l()>.5?"mango":"laurel";(v[I]||=[]).push([P,r(P,B)-.9,B,it(.26,.46,l()),l()*6.28,.55+l()*.4,l()*.4])}for(let A=0;A<1300*Math.max(h,.7);A++){let P=it(-215,-58,l()),B=vs(P)+(l()>.5?1:-1)*it(16,78,Math.pow(l(),.8));Math.abs(B-vs(P))<17||Math.hypot(B-Tn.x,P-Tn.z)<14||w(["laurel","mango","mango","guanacaste","laurel"][Math.floor(l()*5)],B,P,it(.5,.95,l()))}for(let A=0;A<260*h;A++){let P=it(-200,900,l()),B=it(20,150,l());f(P,B)||B<60&&l()>.3||w(p[Math.floor(l()*8)],P,B)}[[-48,-20],[-52,8],[-43,-34],[44,-36],[48,27],[378,-20],[391,-34],[334,-28],[318,-44],[352,-52],[606,-44],[616,14],[104,-40],[178,-44],[186,12],[184,-20],[92,-34],[372,-12],[386,-46],[345,-40],[360,-70],[399,26],[446,27],[523,29],[556,-52],[560,-78],[622,-12]].forEach(([A,P],B)=>w(["guanacaste","mango","laurel","mango","ocote"][B%5],A,P,void 0,11)),[[405,-31],[431,-30.5],[470,-31],[509,-31],[548,-30],[418,-7.8],[457.5,-7.5],[496,-7.5],[533,-7.6]].forEach(([A,P],B)=>w(B%2?"mango":"laurel",A,P,P>-10?.42:.62,4));let T=[[148,30,34],[132,4,30],[352,8,34],[486,14,26],[574,2,34],[-40,32,40],[30,30,30],[650,-16,26]];for(let A=0;A<t.grass;A++){A%6e3===5999&&await n();let[P,B,I]=T[A%T.length],V=l()*6.28,X=I*Math.sqrt(l()),G=P+Math.cos(V)*X,le=B+Math.sin(V)*X;jc(G,le,0)<1||G>306&&le>.8&&le<12.7||Math.abs(G-vs(le))<9||G>398&&G<566&&le<.8||Math.abs(G-484)<2.2&&Math.abs(le-13.8)<1.5||G>312&&G<343&&le>-4&&le<20||cp(G,le)>.42||ts(G/6,le/6)<.4||(u[A%T.length]||=[]).push([G,Gn(G,le)-.03,le,it(1.2,2.7,l()*l()),l()*6.28,.75+l()*.6,l()*.8])}let F=A=>A[2]>-96&&!(A[0]>300&&A[2]<-84),C={jacaranda:[1.18,1.42,.95],arbol:[1.05,1.3,.9],mango:[1.5,1.62,1.3],laurel:[1.5,1.55,1.25],guanacaste:[1.55,1.6,1.2],ocote:[1.5,1.55,1.55]};for(let A in v){let P=v[A].sort((B,I)=>I[2]-B[2]);o(A,d[A],4,P.filter(F),{sway:.004,tint:C[A],cheap:t.lite}),o(A,d[A],4,P.filter(B=>!F(B)),{sway:.004,tint:C[A],cheap:!0,shadow:!1})}return T.forEach((A,P)=>c(u[P]||[],A)),i}function up(s,e,t){let n=new Mt,i=(x,y)=>{let _=x.clone();return _.repeat.set(1/y,1/y),_},r=i(s.asfalto_a,3.2),a=new Rt({map:i(s.asfalto_d,3.2),normalMap:i(s.asfalto_n,3.2),roughnessMap:r,aoMap:r,color:"#b9bcc0",roughness:1});a.onBeforeCompile=x=>{Object.assign(x.uniforms,e.mirror,{tN:{value:s.ruido},uWet:e.wet}),x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW = position;`),x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; uniform float uWet, uMirror; uniform sampler2D tMirror; uniform mat4 uMM; ${vh} float gP;`).replace("#include <map_fragment>",`#include <map_fragment>
{ float a = texture2D( tN, vW.xz * vec2( .021, .06 ) ).r * .62 + texture2D( tN, vW.xz * .17 ).g * .38; gP = smoothstep( .52, .72, a ) * uWet; diffuseColor.rgb *= 1. - .45 * uWet * ( .5 + .5 * gP ); diffuseColor.rgb *= .8 + .4 * texture2D( tN, vW.xz * .043 ).b; }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix( roughnessFactor, .34, uWet * .5 ); roughnessFactor = mix( roughnessFactor, .10, gP );`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
vec3 up = normalize( ( viewMatrix * vec4( 0., 1., 0., 0. ) ).xyz ); vec3 dn = normal - up; normal = normalize( mix( normal, up, gP * .94 ) );`).replace("#include <opaque_fragment>",`{ vec4 k = uMM * vec4( vW, 1. ); float near = clamp( 14. / length( vViewPosition ), .1, 1. ), lod = mix( 4.2, 1.6, gP ); vec2 u = k.xy / k.w + dn.xy * mix( .035, .004, gP ) * near, st = vec2( 0., mix( .050, .012, gP ) * near ); vec3 R = vec3( 0. ); float W = 0.; for( int i = -2; i <= 2; i ++ ){ float w = 1. - abs( float( i ) ) * .28; R += min( textureLod( tMirror, clamp( u + st * float( i ), .002, .998 ), lod ).rgb, vec3( 5. ) ) * w; W += w; } R /= W; vec3 up2 = normalize( ( viewMatrix * vec4( 0., 1., 0., 0. ) ).xyz ); float F = .03 + .97 * pow( 1. - clamp( dot( up2, normalize( vViewPosition ) ), 0., 1. ), 5. ); outgoingLight = mix( outgoingLight, R, clamp( F * 1.15, 0., .82 ) * uMirror * uWet * mix( .42, 1., gP ) ); }
#include <opaque_fragment>`)};let o=(x,y,_,S,w,b)=>{let T=new qt(y-x,S-_,Math.ceil((y-x)/8),1).rotateX(-Math.PI/2).translate((x+y)/2,w,(_+S)/2),F=T.attributes.position,C=T.attributes.uv;for(let P=0;P<F.count;P++)C.setXY(P,F.getX(P),F.getZ(P));let A=new ut(T,b);return A.receiveShadow=!0,n.add(A),A},c=o(300,612,4.3,10.7,Ue+.06,a);c.name="calle",e.reflective.push(c);let l=o(396,572,-43,-37,Ue+.05,a);e.reflective.push(l);let u=o(566,572,-90,4.3,Ue+.045,a);e.reflective.push(u);let h=i(s.acera_a,1.8),f=new Rt({map:i(s.acera_d,1.8),normalMap:i(s.acera_n,1.8),roughnessMap:h,aoMap:h,color:"#d8d5ce",roughness:1});o(340,566,2.2,4.1,Ue+.2,f).name="acera",o(340,612,10.9,12.6,Ue+.2,f);let d=new Sn(1,1,1),g=(x,y,_,S,w,b,T)=>{let F=Math.round((y-x)/3),C=new pn(d,T,F),A=new Ke;for(let P=0;P<F;P++)C.setMatrixAt(P,A.compose(q(x+(P+.5)*3,b,_),new Ut,q(2.975,w,S)));C.castShadow=C.receiveShadow=!0,n.add(C)};g(340,566,4.2,.2,.32,Ue+.05,t.concreto),g(340,612,10.8,.2,.32,Ue+.05,t.concreto),g(340,566,2.15,.1,.22,Ue+.1,t.concreto),g(340,612,12.65,.1,.22,Ue+.1,t.concreto);let v=new Rt({color:"#d9d6c8",roughness:.7,polygonOffset:!0,polygonOffsetFactor:-3}),m=new pn(new qt(2.6,.13).rotateX(-Math.PI/2),v,44),p=new Ke;for(let x=0;x<44;x++)m.setMatrixAt(x,p.makeTranslation(304+x*7,Ue+.072,7.5));return m.receiveShadow=!0,n.add(m),n}var Dv=s=>Math.atan2(Math.sin(s),Math.cos(s)),ns=new N,ys=new N,Ms=new N,fi=new N,Ga=new N,nl=new N,hp=new Ut,Sh=new Ut,il=new Ut,Fv=new Ke,Nv=new Ke,_h=new Ut,yh=new N,wh=(s,e,t)=>{hp.setFromUnitVectors(e.normalize(),t.normalize()),s.getWorldQuaternion(Sh).premultiply(hp),s.parent.getWorldQuaternion(il).invert(),s.quaternion.copy(il.multiply(Sh)),s.updateWorldMatrix(!1,!0)},dp=(s,e,t)=>(fi.copy(e).normalize(),Ga.copy(t).addScaledVector(fi,-t.dot(fi)).normalize(),nl.crossVectors(fi,Ga),s.makeBasis(fi,Ga,nl));function Uv(s,e){s.updateWorldMatrix(!0,!0);let t=s.getWorldQuaternion(new Ut).invert(),n=s.getWorldPosition(new N),i=d=>d.getWorldPosition(new N).sub(n).applyQuaternion(t),r=e.map(i),a=r.reduce((d,g)=>d.add(g),new N).multiplyScalar(1/r.length),o=a.clone().normalize(),c=r[0].clone().sub(r.at(-1));c.addScaledVector(o,-c.dot(o)).normalize();let l=[],u=[];e.forEach(d=>d.traverse(g=>u.push(g))),u.forEach(d=>{l.push(d.quaternion.clone()),d.rotateZ(.8)}),s.updateWorldMatrix(!0,!0);let h=new N;e.forEach((d,g)=>{let v=d;for(;v.children[0];)v=v.children[0];h.add(i(v).sub(r[g]))}),u.forEach((d,g)=>d.quaternion.copy(l[g])),s.updateWorldMatrix(!0,!0);let f=h.addScaledVector(o,-h.dot(o));return f.addScaledVector(c,-f.dot(c)).normalize(),{finger:o,palm:f,side:c,grip:o.clone().multiplyScalar(.62).addScaledVector(c,.78).normalize(),hold:a.clone().multiplyScalar(.95).addScaledVector(f,.024).addScaledVector(c,-.004)}}function Ov([s,e,t],n,{goal:i,hold:r,pole:a,finger:o,grip:c,palm:l}){_h.setFromRotationMatrix(dp(Fv,c||o,l).multiply(dp(Nv,c?n.grip:n.finger,n.palm).transpose())),yh.copy(i||r),r&&yh.sub(Ms.copy(n.hold).applyQuaternion(_h)),s.getWorldPosition(ns),e.getWorldPosition(ys),t.getWorldPosition(Ms);let u=ns.distanceTo(ys),h=ys.distanceTo(Ms);fi.copy(yh).sub(ns);let f=Math.min(fi.length(),(u+h)*.995);fi.normalize(),Ga.copy(a).addScaledVector(fi,-a.dot(fi)).normalize();let d=Nr.clamp((u*u+f*f-h*h)/(2*u*f),-1,1);nl.copy(ns).addScaledVector(fi,u*d).addScaledVector(Ga,u*Math.sqrt(1-d*d)),Ms.copy(ns).addScaledVector(fi,f);let g=Ms.clone();wh(s,ys.sub(ns),nl.clone().sub(ns)),e.getWorldPosition(ys),t.getWorldPosition(Ms),wh(e,Ms.sub(ys),g.sub(ys)),e.getWorldQuaternion(il).invert(),t.quaternion.copy(il.multiply(_h)),t.updateWorldMatrix(!1,!0)}var Mh=new Map,_M=new N(0,0,1);function Bv(s){if(Mh.has(s.geometry))return Mh.get(s.geometry);let e=v=>{let m=s.skeleton.bones.findIndex(p=>p.name==="Bip01_"+v);return new N().setFromMatrixPosition(s.skeleton.boneInverses[m].clone().invert())},t=e("L_Foot").add(e("R_Foot")).multiplyScalar(.5),n=e("Head"),i=e("L_Hand"),r=e("R_Hand"),a=n.clone().sub(t),o=a.length();a.divideScalar(o);let c=i.clone().sub(r);c.addScaledVector(a,-c.dot(a));let l=c.length()/2;c.normalize();let u=new N().crossVectors(c,a);e("L_Toe0").sub(e("L_Foot")).dot(u)<0&&u.negate();let f=i.clone().add(r).multiplyScalar(.5),d=(v,m,p)=>new vt(v.x/m,v.y/m,v.z/m,-v.dot(p)/m),g={up:d(a,o,t),side:d(c,l,f),front:d(u,o,n),waist:e("Pelvis").sub(t).dot(a)/o+.055,elbow:Math.abs(e("L_Forearm").sub(f).dot(c))/l};return Mh.set(s.geometry,g),g}function kv(s,e){s.traverse(t=>{if(!t.isMesh)return;let n=t.material.name.split("_").pop();if(n==="helmet"||n==="tools"){t.visible=!1;return}if(n!=="body"&&!(n==="head"&&e.hair))return;let i=Bv(t),r=t.material=t.material.clone(),a=c=>({value:new ke(c)}),o=n==="head";r.onBeforeCompile=c=>{Object.assign(c.uniforms,{uUp:{value:i.up},uSide:{value:i.side},uFront:{value:i.front},uCut:{value:new Je(i.waist,i.elbow*(e.long?3:.92))},uShirt:a(e.shirt),uPants:a(e.pants),uSkin:a(e.skin),uHair:a(e.hair||"#000"),uBand:{value:e.band||0}}),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
uniform vec4 uUp, uSide, uFront; varying vec3 vR;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vR = vec3( dot( position, uUp.xyz ) + uUp.w, abs( dot( position, uSide.xyz ) + uSide.w ), dot( position, uFront.xyz ) + uFront.w );`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vR; uniform vec2 uCut; uniform vec3 uShirt, uPants, uSkin, uHair; uniform float uBand;`).replace("#include <map_fragment>",o?`#include <map_fragment>
{ float k = clamp( smoothstep( .012, -.004, vR.z ) + smoothstep( 1.075, 1.095, vR.x ), 0., 1. ); float L = dot( diffuseColor.rgb, vec3( .3, .5, .2 ) ); diffuseColor.rgb = mix( diffuseColor.rgb, uHair * ( .35 + 1.6 * L ), k ); }`:`#include <map_fragment>
{ vec3 g = vec3( .3, .5, .2 ); float L = clamp( dot( diffuseColor.rgb, g ) / max( dot( textureLod( map, vMapUv, 5. ).rgb, g ), .01 ), .55, 1.35 ), arm = smoothstep( uCut.y - .01, uCut.y + .01, vR.y ), top = smoothstep( uCut.x - .004, uCut.x + .004, vR.x ); vec3 sh = uShirt * ( 1. - uBand * .55 * step( .5, fract( vR.x * 34. ) ) ), c = mix( uPants, sh, top ) * L; c = mix( c, uSkin * mix( 1., L, .3 ), arm * step( .3, vR.x ) ); diffuseColor.rgb = vR.x < .035 ? diffuseColor.rgb * .8 : c; }`)},r.customProgramCacheKey=()=>"vecino"+o})}function fp(s,e,t={}){let n={},i={},r=[],a=1.36;s.scene.children.forEach(m=>{n[m.name]=m,m.traverse(p=>{/^Bip01/.test(p.name)&&(p.name=p.name.replace(/_[12]$/,""))})}),s.animations.forEach(m=>{let p=new Set;m.tracks.forEach(x=>x.name=x.name.replace(/_[12](?=\.\w+$)/,"")),m.tracks=m.tracks.filter(x=>!p.has(x.name)&&p.add(x.name)&&!/scale$/.test(x.name)&&!(/position$/.test(x.name)&&!/Pelvis/.test(x.name))),i[m.name]=m});{let m=i.camina.tracks.find(S=>/Pelvis\.position$/.test(S.name)),p=m.times.length,x=m.values,y=m.times[p-1]-m.times[0],_=[0,1,2].map(S=>x[(p-1)*3+S]-x[S]);x.set(Float32Array.from(x,(S,w)=>S-_[w%3]*(m.times[w/3|0]-m.times[0])/y)),a=Math.hypot(..._)*.01/y}s.scene.traverse(m=>{m.isMesh&&(m.castShadow=m.receiveShadow=!0,m.material.envMapIntensity=.9,m.material.map&&(m.material.map.anisotropy=4))});let o=({who:m="obrero",clip:p="mira",x=0,y,z:_=0,ry:S=0,s:w=1,t:b=Math.random()*9,walk:T,hold:F,parent:C=e,speed:A=1,work:P,look:B,dress:I,hat:V})=>{let X=new Mt,G=Jc(n[m]);X.add(G),X.position.set(x,y,_),X.rotation.y=S,X.scale.setScalar(w),C.add(X);let le=new Ta(G),J=le.clipAction(i[p]);J.play(),le.setTime(b),J.timeScale=A,G.traverse(Z=>{Z.isMesh&&(Z.frustumCulled=!1)}),I&&(kv(G,I),G.traverse(Z=>{Z.isMesh&&(Z.userData.noMirror=!0)})),V&&t[V]&&G.getObjectByName("Bip01_Head")?.add(t[V].make());let j={g:X,mixer:le,a:J,body:G,work:P,look:B,dress:I};if(F&&t[F]){let Z=t[F];G.getObjectByName(Z.bone)?.add(Z.make())}return T&&(j.path=new Xi(T.map(([Z,Pe])=>new N(Z,y,Pe)),!0,"centripetal"),j.path.arcLengthDivisions=400,j.len=j.path.getLength(),j.d=b*1.2),P&&(j.arm=Object.fromEntries(["L","R"].map(Z=>[Z,["UpperArm","Forearm","Hand"].map(Pe=>G.getObjectByName(`Bip01_${Z}_${Pe}`))])),j.grip=["L","R"].map(Z=>[Z,G.getObjectByName(`Bip01_${Z}_Hand`)?.children.flatMap(Pe=>{let We=[];return Pe.traverse(re=>We.push(re)),/Finger0/.test(Pe.name)?[]:We})])),P&&(j.base=[...j.arm.L,...j.arm.R,...j.grip.flatMap(Z=>Z[1])].map(Z=>[Z,Z.quaternion.clone()]),j.spine=G.getObjectByName("Bip01_Spine1"),j.base.push([j.spine,j.spine.quaternion.clone()]),j.head=G.getObjectByName("Bip01_Head"),X.updateWorldMatrix(!0,!0),j.shape=Object.fromEntries(["L","R"].map(Z=>[Z,Uv(j.arm[Z][2],[1,2,3,4].map(Pe=>G.getObjectByName(`Bip01_${Z}_Finger${Pe}`)))])),j.ahead=new N(Math.sin(S),0,Math.cos(S)).applyQuaternion(j.head.getWorldQuaternion(new Ut).invert())),r.push(j),j},c=new cn(new N,5),l=new ai,u=new Ke,h=new N,f=new N,d=new N,g=0;return{add:o,update:(m,p)=>{g+=m,l.setFromProjectionMatrix(u.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse));for(let x of r){x.g.getWorldPosition(c.center);let y=c.center.distanceTo(p.position);if(x.g.visible=y<(x.dress?85:200)&&l.intersectsSphere(c),x.dress&&x.near!==y<40&&(x.near=y<40,x.body.traverse(_=>{_.isMesh&&(_.castShadow=x.near)})),x.path){x.path.getTangentAt(x.d%x.len/x.len,f),x.path.getTangentAt((x.d+.5)%x.len/x.len,d);let _=Math.abs(Dv(Math.atan2(d.x,d.z)-Math.atan2(f.x,f.z))),S=1/(1+_*.8);x.a.timeScale=S,x.d=(x.d+m*a*S)%x.len,x.path.getPointAt(x.d/x.len,h),x.g.position.x=h.x,x.g.position.z=h.z,x.g.rotation.y=Math.atan2(f.x+d.x,f.z+d.z)}if(x.g.visible&&(x.mixer.update(m),x.work&&y<40)){x.g.updateWorldMatrix(!0,!0);for(let[_,S]of x.base)_.quaternion.copy(S);x.spine.rotateZ(Math.sin(g*1.5)*.012),x.spine.rotateX(Math.sin(g*.6)*.014),x.head.updateWorldMatrix(!0,!0),x.look&&(x.head.getWorldPosition(ns),wh(x.head,ys.copy(x.ahead).applyQuaternion(x.head.getWorldQuaternion(Sh)),Ms.copy(x.look).sub(ns).normalize())),x.work(g,(_,S)=>{for(let[w,b]of x.grip)if(w===_)for(let T of b)T.rotateZ(S.curl);Ov(x.arm[_],x.shape[_],S)})}}},list:r,stride:()=>a}}var xn=s=>({value:s}),pp="float h1( float n ){ return fract( sin( n * 91.345 ) * 47453.545 ); } vec3 h3( float n ){ return vec3( h1( n ), h1( n + 17.3 ), h1( n + 41.9 ) ); }",Va=s=>({transparent:!0,depthWrite:!1,side:jt,blending:s?xs:Jn}),Wa=(s,e,t,n=4)=>{let i=new ut(s,e);return i.frustumCulled=!1,i.renderOrder=n,i.userData.noMirror=!0,t.add(i),i},mp=(s,e)=>{let t=new Pi,n=new qt(2,2),i=new Float32Array(s*4);t.index=n.index,t.setAttribute("position",n.attributes.position);for(let r=0;r<i.length;r++)i[r]=Math.sin((r+1)*12.9898+e)*43758.5453%1;for(let r=0;r<i.length;r++)i[r]=Math.abs(i[r]);return t.setAttribute("aS",new fn(i,4)),t.instanceCount=s,t};function Vr(s,{uT:e,uRes:t},{at:n,dir:i=[0,1,0],n:r=60,spread:a=.9,speed:o=4,life:c=.9,period:l=2.6,burst:u=.5,chance:h=.75,gravity:f=9.8,floor:d=0,width:g=.012,px:v=1.2,hot:m="#ffb45a",core:p="#dbe9ff",power:x=9,flare:y=.5,day:_=!1}){let S={uT:e,uRes:t,uO:xn(new N(...n)),uD:xn(new N(...i).normalize()),uA:xn(new vt(a,o,c,f)),uB:xn(new vt(l,u,h,d)),uW:xn(new Je(g,v)),uHot:xn(new ke(m)),uCore:xn(new ke(p)),uP:xn(_?1:x),uF:xn(y)},w=new Mt;s.add(w);let b=`uniform float uT, uP, uF; uniform vec2 uRes, uW; uniform vec3 uO, uD, uHot, uCore; uniform vec4 uA, uB; ${pp}`;return Wa(mp(r,1),new Lt({...Va(_),uniforms:S,vertexShader:`${b} attribute vec4 aS; varying vec2 u; varying float vE; varying float vK;
    void main(){ u = position.xy; float b = aS.x * uB.y, c = floor( ( uT - b ) / uB.x ), age = uT - b - c * uB.x, s = aS.y * 53. + c * 7.13; vec3 r = h3( s ), q = h3( s + 5.7 ); float life = uA.z * ( .35 + .65 * r.x ), on = step( h1( c * 3.7 + 1.3 ), uB.z );
      vE = age / life; vK = r.y; vec3 v = normalize( uD + ( q * 2. - 1. ) * uA.x ) * uA.y * ( .35 + .65 * r.z ); float e = exp( -1.6 * age ); vec3 p = uO + v * ( 1. - e ) / 1.6 - vec3( 0., .5 * uA.w * age * age, 0. ), w = v * e - vec3( 0., uA.w * age, 0. );
      if( p.y < uB.w ){ float back = uB.w - p.y; p.y = uB.w + .02 + back * .12 * step( back, .7 ); w.y *= -.2; if( back > .7 ) vE = 2.; }
      vec4 a = projectionMatrix * modelViewMatrix * vec4( p, 1. ), z = projectionMatrix * modelViewMatrix * vec4( p - w * .05, 1. ); vec2 d = ( a.xy / a.w - z.xy / z.w ) * uRes; float l = length( d ); d = l > 1e-4 ? d / l : vec2( 1., 0. );
      float t = max( uW.x * uRes.y * projectionMatrix[1][1] / a.w, uW.y ) * ( 1. - .6 * clamp( vE, 0., 1. ) ); vec4 o = mix( z, a, position.y * .5 + .5 ); o.xy += ( vec2( -d.y, d.x ) * position.x + d * position.y ) * t / uRes * o.w; gl_Position = vE < 1. && on > .5 ? o : vec4( 2., 2., 2., 1. ); }`,fragmentShader:`${b} varying vec2 u; varying float vE, vK; void main(){ float k = ( 1. - abs( u.x ) ) * ( .4 + .6 * smoothstep( -1., 1., u.y ) ), f = 1. - vE * vE; vec3 c = mix( uCore, uHot, smoothstep( 0., .35, vE + vK * .3 ) ); gl_FragColor = vec4( c * uP * ${_?"1.":"f"}, clamp( k * ${_?"1.8 * f":"1."}, 0., 1. ) ); }`}),w,6),y&&Wa(new qt(2,2),new Lt({...Va(_),uniforms:S,vertexShader:`${b} varying vec2 u; varying float vF; void main(){ u = position.xy; float c = floor( uT / uB.x ), a = uT - c * uB.x, w = uB.y + .12; vF = step( h1( c * 3.7 + 1.3 ), uB.z ) * smoothstep( 0., .03, a ) * ( 1. - smoothstep( w * .7, w, a ) ) * ( .35 + .65 * h1( floor( uT * 26. ) ) ); vec4 p = modelViewMatrix * vec4( uO, 1. ); p.xy += position.xy * uF * ( .6 + .4 * vF ); gl_Position = projectionMatrix * p; }`,fragmentShader:`${b} varying vec2 u; varying float vF; void main(){ float r = length( u ), k = pow( max( 1. - r, 0. ), 3. ) + .5 * pow( max( 1. - r, 0. ), 1.2 ) * exp( -26. * min( abs( u.x ), abs( u.y ) ) ); gl_FragColor = vec4( uCore * uP, clamp( k * vF, 0., 1. ) ); }`}),w,7),w}function gp(s,{uT:e,uRes:t},n,{amp:i=.35,period:r=1.7,on:a=.42,px:o=1.5,color:c="#2f7dff",power:l=9,day:u=!1}={}){let f=[],d=[],g=[],v=[];n.forEach(([p,x],y)=>{for(let _=0;_<2;_++){let S=f.length/3;for(let w=0;w<=14;w++)for(let b of[-1,1])f.push(w/14,b,y*5.3+_*2.1+.7),d.push(...p),g.push(...x);for(let w=0;w<14;w++){let b=S+w*2;v.push(b,b+1,b+2,b+1,b+3,b+2)}}});let m=new Ot;return m.setAttribute("position",new yt(f,3)),m.setAttribute("aA",new yt(d,3)),m.setAttribute("aB",new yt(g,3)),m.setIndex(v),Wa(m,new Lt({...Va(u),uniforms:{uT:e,uRes:t,uC:xn(new ke(c).multiplyScalar(u?1:l)),uK:xn(new vt(i,r,a,o))},vertexShader:`${pp} attribute vec3 aA, aB; uniform float uT; uniform vec2 uRes; uniform vec4 uK; varying float vS, vF; vec3 way( float t, float k, float f ){ float i = floor( t * 14. + .5 ); return mix( aA, aB, t ) + ( h3( i * 3.1 + k * 11. + f * 1.7 ) - .5 ) * 2. * uK.x * sin( 3.1416 * t ) + vec3( 0., uK.x * 1.5 * sin( 3.1416 * t ), 0. ); }
      void main(){ float t = position.x, k = position.z, z = uT + k * uK.y * .37, c = floor( z / uK.y ), q = z - c * uK.y, f = floor( uT * 17. ); vS = position.y; vF = step( q, uK.z ) * step( h1( c + k * 9.1 ), .8 ) * ( .45 + .55 * h1( f + k ) );
        vec4 p = projectionMatrix * modelViewMatrix * vec4( way( t, k, f ), 1. ), n = projectionMatrix * modelViewMatrix * vec4( way( min( t + ${(1/14).toFixed(4)}, 1. ), k, f ) + ( aB - aA ) * .001, 1. ); vec2 d = ( n.xy / n.w - p.xy / p.w ) * uRes; float l = length( d ); d = l > 1e-4 ? d / l : vec2( 1., 0. ); p.xy += vec2( -d.y, d.x ) * position.y * uK.w * ( 1. + fract( k ) ) / uRes * p.w; gl_Position = vF > .01 ? p : vec4( 2., 2., 2., 1. ); }`,fragmentShader:"uniform vec3 uC; varying float vS, vF; void main(){ gl_FragColor = vec4( uC, vF * ( 1. - vS * vS * .7 ) ); }"}),s,6)}function Eh(s,{uT:e},{at:t,size:n=3.4,color:i="#2f7dff",power:r=3,day:a=!1,speed:o=.55,rings:c=3}){return Wa(new qt(2,2),new Lt({...Va(a),uniforms:{uT:e,uO:xn(new N(...t)),uC:xn(new ke(i).multiplyScalar(a?1:r)),uS:xn(n)},vertexShader:"uniform vec3 uO; uniform float uS; varying vec2 u; void main(){ u = position.xy; vec4 p = modelViewMatrix * vec4( uO, 1. ); p.xy += position.xy * uS; gl_Position = projectionMatrix * p; }",fragmentShader:`uniform float uT; uniform vec3 uC; varying vec2 u; void main(){ float r = length( u ), a = abs( u.x ) / max( r, 1e-4 ), side = smoothstep( .70, .80, a ), f = fract( r * ${c.toFixed(1)} - uT * ${o.toFixed(3)} ), w = fwidth( r * ${c.toFixed(1)} ) + .03, k = smoothstep( .5 - .10 - w, .5 - .10, f ) * ( 1. - smoothstep( .5 + .10, .5 + .10 + w, f ) ); k *= smoothstep( .14, .24, r ) * ( 1. - smoothstep( .45, 1., r ) ); gl_FragColor = vec4( uC, k * side ); }`}),s,5)}function Th(s,{uT:e,uRes:t},{at:n,size:i,n:r=50,color:a="#fff2d0",power:o=1.6,r:c=.018,px:l=.8,drift:u=.35,uK:h=xn(1)}){return Wa(mp(r,3),new Lt({...Va(!1),uniforms:{uT:e,uRes:t,uK:h,uO:xn(new N(...n)),uB:xn(new N(...i)),uC:xn(new ke(a).multiplyScalar(o)),uR:xn(new N(c,l,u))},vertexShader:`attribute vec4 aS; uniform float uT; uniform vec2 uRes; uniform vec3 uO, uB, uR; varying vec2 u; varying float vA; void main(){ u = position.xy; vec3 q = fract( aS.xyz + vec3( uT * uR.z * ( .5 + aS.w ), uT * uR.z * .16 * ( aS.x - .35 ), uT * uR.z * .3 * ( aS.y - .5 ) ) / uB ); vec3 e = smoothstep( 0., .12, q ) * smoothstep( 1., .88, q ); vA = e.x * e.y * e.z * ( .35 + .65 * pow( .5 + .5 * sin( uT * ( .7 + aS.w * 1.6 ) + aS.z * 40. ), 2. ) );
      vec3 p = uO + ( q - .5 ) * uB + vec3( sin( uT * .7 + aS.w * 30. ), sin( uT * .9 + aS.x * 30. ), cos( uT * .6 + aS.y * 30. ) ) * .12; vec4 c = projectionMatrix * modelViewMatrix * vec4( p, 1. ); float t = max( uR.x * ( .6 + aS.w ) * uRes.y * projectionMatrix[1][1] / c.w, uR.y ); c.xy += position.xy * t / uRes * c.w; gl_Position = c; }`,fragmentShader:"uniform vec3 uC; uniform float uK; varying vec2 u; varying float vA; void main(){ float k = max( 1. - dot( u, u ), 0. ); gl_FragColor = vec4( uC, k * vA * uK ); }"}),s,4)}var Ah={pickup:{fx:1.66,rx:-1.62,w:.8,k:1},sedan:{fx:1.36,rx:-1.34,w:.765,k:.842}},qa=.38,Ss=(s,e)=>{let t=new Lt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,vertexShader:`varying vec2 u; void main(){ u = uv * 2. - 1.; vec4 p = vec4( position, 1. );
#ifdef USE_INSTANCING
p = instanceMatrix * p;
#endif
gl_Position = projectionMatrix * modelViewMatrix * p; }`,fragmentShader:"varying vec2 u; void main(){ vec2 q = abs( u ); float a = ( 1. - smoothstep( .55, 1., q.x ) ) * ( 1. - smoothstep( .40, 1., q.y ) ); gl_FragColor = vec4( 0., 0., 0., a * .72 ); }"}),n=new qt(5.7,2.6).rotateX(-Math.PI/2),i=new pn(n,t,s.length);return s.forEach((r,a)=>i.setMatrixAt(a,r)),i.renderOrder=1,i.userData.noMirror=!0,i.computeBoundingSphere(),e.add(i),i};function xp(s,e,t,n,{x0:i,x1:r,y:a,z:o,speed:c,paint:l}){let u=Ah.sedan,h=new Mt,f=[q(0,0,0)],d=Math.sign(r-i),g=[],v=i;h.rotation.y=d>0?0:Math.PI;let m=e.carro.clone();m.color.set(l);let p=(y,_)=>za(s[y].map(S=>{let w=new ut(S.geometry,S.material==="carro"?m:S.material==="luz"?new Rt({color:"#fff",emissive:"#ffe6b8",emissiveIntensity:7}):S.material==="rojo"?new Rt({color:"#7a0808",emissive:"#ff1a10",emissiveIntensity:1.6}):e[S.material]||e.acero);return w.matrixAutoUpdate=!1,w.matrix.copy(S.matrix),w.castShadow=!0,w.receiveShadow=!0,_.add(w),[w,S.levels]}),f,2.6,s[y].errors,n);p("sedan",h);for(let y of[u.fx,u.rx])for(let _ of[-1,1]){let S=new Mt,w=new Mt;S.position.set(y,qa*u.k,_*u.w),S.rotation.y=_>0?0:Math.PI,S.scale.setScalar(u.k),S.add(w),p("rueda",w),h.add(S),g.push([w,_])}Ss([ui(0,.012,0,0,.86)],h).frustumCulled=!1;let x=new ut(new qt(13,5.4).rotateX(-Math.PI/2).translate(8.6,.03,0),new Lt({transparent:!0,depthWrite:!1,blending:Jn,polygonOffset:!0,polygonOffsetFactor:-3,vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1. ); }",fragmentShader:"varying vec2 u; void main(){ float w = mix( .16, .46, u.x ), a = 0.; for( int i = 0; i < 2; i ++ ){ float c = .5 + ( i == 0 ? -.13 : .13 ); a += smoothstep( w, 0., abs( u.y - c ) ); } a *= smoothstep( 0., .12, u.x ) * pow( 1. - u.x, 1.6 ); gl_FragColor = vec4( vec3( 1., .82, .56 ) * a * .5, 1. ); }"}));return x.userData.noMirror=!0,h.add(x),t.add(h),(y,_)=>{if(h.visible=y>2.95&&y<4.3,!h.visible){v=i;return}v+=d*c*_,(r-v)*d<0&&(v=i),h.position.set(v,a,o),f[0].set(v,a+.7,o);for(let[S,w]of g)S.rotation.z=-(v-i)*d/(qa*u.k)*w}}var bp=(s,e)=>(t,n,i,r,a=0,o)=>{e.push(ui(n,i+.012,r,a,t==="sedan"?.86:1));let c=Ah[t],l=Math.cos(a),u=Math.sin(a);s(t,n,i,r,a,1,o);for(let h of[c.fx,c.rx])for(let f of[-1,1])s("rueda",n+h*l+f*c.w*u,i+qa*c.k,r-h*u+f*c.w*l,a+(f>0?0:Math.PI),c.k)};function vp(s,e,t,n){let i=Ah.pickup,r=new Mt,a=new Mt,o=new Xi(Oa.map(([he,O])=>q(he,0,O)),!1,"centripetal"),c=o.getLength(),l=c-5.4,u=l-27,h=8.8,f=3.3,d=[q(0,0,0)],g=(he,O)=>{let U=s[he].map(ee=>{let fe=new ut(ee.geometry,e[ee.material]||e.acero);return fe.matrixAutoUpdate=!1,fe.matrix.copy(ee.matrix),fe.castShadow=ee.material!=="logo",fe.receiveShadow=!0,O.add(fe),[fe,ee.levels]});za(U,d,2.6,s[he].errors,n)};r.add(a),g("pickup",a);let v=Ss([ui(0,0,0)],r);v.frustumCulled=!1,t.add(r);let m=[[i.fx,-1],[i.fx,1],[i.rx,-1],[i.rx,1]].map(([he,O])=>{let U=new Mt,ee=new Mt;return U.add(ee),g("rueda",ee),r.add(U),{x:he,s:O,g:U,spin:ee,y:0}}),p=q(0,0,0),x=q(0,0,0),y=q(0,0,0),_=l,S=0,w=!1,b=0,T=0,F=0,C=0,A=0,P={y:0,vy:0,p:0,vp:0,r:0,vr:0},B=(he,O)=>Gn(he,O)+.015+(Math.sin(he*1.5+O*.7)+Math.sin(he*3.1+O*1.7)*.6+Math.sin(he*6.1-O*4.1)*.3)*.026,I=he=>{let O=l-_,U=O<=0?0:O<h*h/(2*f)?-Math.min(S*S/(2*Math.max(O,.05)),5):Math.min(1.5,(h-S)*2);S=Math.max(0,S+U*he),(O<.02||S<.04&&O<1)&&(S=0),_=Math.min(l,_+S*he),o.getPointAt(Yt(_/c),p),o.getTangentAt(Yt(_/c),y),o.getTangentAt(Yt((_+3)/c),x),b=Math.atan2(-y.z,y.x),T=Math.asin(Yt(y.z*x.x-y.x*x.z,-1,1))*.9;let ee=Math.cos(b),fe=Math.sin(b),te=m.map(Te=>Te.y=B(p.x+Te.x*ee+Te.s*i.w*fe,p.z-Te.x*fe+Te.s*i.w*ee)),pe=i.fx-i.rx,H=(te[0]+te[1]+te[2]+te[3])/4,se=Math.atan((te[0]+te[1]-te[2]-te[3])/2/pe)+Yt(U,-4.5,2)*.017,we=Math.atan((te[1]+te[3]-te[0]-te[2])/2/(2*i.w))+Yt(T*S*S*.02,-.075,.075),Ce=(Te,ze,rt,$e,pt)=>(rt-Te)*$e-ze*pt;if(P.vy+=Ce(P.y,P.vy,H,88,4.4)*he,P.y+=P.vy*he,P.vp+=Ce(P.p,P.vp,se,62,3.6)*he,P.p+=P.vp*he,P.vr+=Ce(P.r,P.vr,we,62,3.6)*he,P.r+=P.vr*he,F=U<-.6?1:0,S>1.2)for(A+=S*he;A>.42;A-=.42){let Te=m[2+(C&1)],ze=X[C++%V];ze.x=p.x+(Te.x-.2)*ee+Te.s*i.w*fe,ze.z=p.z-(Te.x-.2)*fe+Te.s*i.w*ee,ze.y=Te.y+.12,ze.t=0,ze.k=Yt(S/7)*(1+F*.5)}},V=46,X=[...Array(V)].map((he,O)=>({x:0,y:-50,z:0,t:9,k:0,r:O*.618%1})),G=new fn(new Float32Array(V*4),4),le=new fn(new Float32Array(V*2),2),J=new Pi,j=new qt(1,1);J.index=j.index,J.setAttribute("position",j.attributes.position),J.setAttribute("aD",G),J.setAttribute("aK",le),J.instanceCount=V;let Z=new ut(J,new Lt({transparent:!0,depthWrite:!1,uniforms:{uSunC:n.sunC,uAmb:n.amb},vertexShader:"attribute vec4 aD; attribute vec2 aK; varying vec2 u; varying vec2 k; void main(){ u = position.xy * 2.; k = aK; vec4 p = viewMatrix * vec4( aD.xyz, 1. ); p.xy += position.xy * aD.w; gl_Position = projectionMatrix * p; }",fragmentShader:"varying vec2 u; varying vec2 k; uniform vec3 uSunC, uAmb; void main(){ vec2 q = u * ( 1. + .18 * sin( u.yx * 5. + k.y * 40. ) ); float a = smoothstep( 1., .1, length( q ) ) * k.x; if( a < .004 ) discard; gl_FragColor = vec4( vec3( .56, .40, .28 ) * ( uSunC * .13 + uAmb * .55 ), a ); }"}));Z.frustumCulled=!1,Z.renderOrder=3,Z.userData.noMirror=!0,t.add(Z);let Pe=he=>{let O=!1;X.forEach((U,ee)=>{U.t+=he;let fe=U.t/1.9;fe<1&&(O=!0),G.setXYZW(ee,U.x+U.t*.35,U.y+U.t*.42,U.z-U.t*.2,fe<1?.5+fe*2.3:0),le.setXY(ee,fe<1?U.k*.34*Math.min(1,fe*7)*(1-fe)**1.4:0,U.r)}),G.needsUpdate=le.needsUpdate=!0,Z.visible=O&&r.visible},We=()=>{r.position.set(p.x,0,p.z),r.rotation.y=b,a.position.y=P.y,a.rotation.set(-P.r,0,P.p),v.position.y=(m[0].y+m[1].y+m[2].y+m[3].y)/4+.03,v.rotation.copy(a.rotation),d[0].set(p.x,P.y+.9,p.z);for(let he of m)he.g.position.set(he.x,he.y+qa,he.s*i.w),he.g.rotation.y=(he.x>0?T:0)+(he.s>0?0:Math.PI),he.spin.rotation.z=-_/qa*he.s},re=he=>{_=he,S=he<l?h:0,I(1e-4),P.y=(m[0].y+m[1].y+m[2].y+m[3].y)/4,P.vy=P.vp=P.vr=0,P.p=Math.atan((m[0].y+m[1].y-m[2].y-m[3].y)/2/(i.fx-i.rx)),P.r=Math.atan((m[1].y+m[3].y-m[0].y-m[2].y)/2/(2*i.w)),We()};return re(l),{update:(he,O,U)=>{if(r.visible=he>1.05&&he<2.9,Pe(O),he<1.28&&!U){w||(w=!0,re(u));return}if(U||he>2.5){_<l&&re(l),w=!1,Z.visible=!1;return}if(w=!1,O>0&&(S>0||_<l||Math.abs(P.vy)+Math.abs(P.vp)>1e-4)){for(let ee=Math.min(O,.1);ee>1e-6;ee-=1/120)I(Math.min(ee,1/120));We()}},state:()=>({s:_,STOP:l,v:S,body:P.y,wheels:m.map(he=>he.y),ground:m.map(he=>{let O=Math.cos(b),U=Math.sin(b);return B(p.x+he.x*O+he.s*i.w*U,p.z-he.x*U+he.s*i.w*O)})})}}var zv=(s,e,t)=>{let n=q(s+.19,Ue+1.285,e+.369),i=q(.46,.02,.88).normalize(),r=i.clone().negate(),a=q(0,0,0),o=q(0,1,0),c=d=>d*d*(3-2*d),l=q(0,0,0),u=.222,h={goal:q(s+.262,Ue+1.655,e+.425),pole:q(.25,-1,.35),finger:q(-.62,.75,-.08),palm:q(-.08,-.12,-1),curl:.12},f={hold:a,pole:q(.9,-1,.5),grip:r,palm:l,curl:.82};return{who:"electricista",clip:"mira",x:s+.56,y:Ue+.1,z:e+.8,ry:Math.PI+.66,t:.35,speed:0,look:q(s+.15,Ue+1.34,e+.3),work:(d,g)=>{let v=d%2.4/2.4,m=v<.62?c(v/.62):v<.72?1:1-c((v-.72)/.28),p=(m-.5)*.8,x=v>.72?.003:0;a.copy(n).addScaledVector(i,u+x),l.set(-.84,-.18,.5).applyAxisAngle(r,p),g("L",h),g("R",f),t.position.copy(n).addScaledVector(i,x),t.quaternion.setFromUnitVectors(o,i),t.rotateY(-p)}}};async function _p(s,e,t,n){let i=s.T,r=await lp(i,e,t,n);performance.mark("3d paisaje");let a=await s.kit,o=await s.men,c=new Mt,l=ap(i,e),u=a,h=new $s(l,t.lite),f=Kc(e.wire),d=Ba(7),g=Math.PI,v=g/2;await n(),c.add(r,up(i,e,l)),await n();let m={},p="sub",x=(L,ie,be,Me,Le=0,ge=1,lt)=>{((m[p]||={})[L]||=[]).push([ui(ie,be,Me,Le,ge),lt])},y=[],_=bp(x,y),S=new Set(["negro","cromo","plastico","cartel","cobre","luz","rojo","ventana","parabrisas","aviso","placa","caratula"]),w=/^(casa|edificio|cerca|caseta|pulperia)/,b=(L,ie,be=!0,Me=!1)=>{let Le=new ke;for(let ge in ie){if(!u[ge]){console.warn("falta",ge);continue}let lt={};for(let at of ie[ge])(lt[Math.floor(at[0].elements[12]/55)]||=[]).push(at);for(let at of Object.values(lt)){let He=[];for(let Ye of u[ge]){if((Me||t.low&&w.test(ge))&&["negro","cromo","plastico","acero"].includes(Ye.material))continue;let Qe=new pn(Ye.geometry,ge==="murete"&&Ye.material==="logo"?l.logoB:l[Ye.material]||l.acero,at.length),et=["cristal","logo","malla"].includes(Ye.material);at.forEach(([ht,Fn],Et)=>{Qe.setMatrixAt(Et,ht.clone().multiply(Ye.matrix)),(Ye.material==="repello"||Ye.material==="carro")&&Qe.setColorAt(Et,Le.set(Fn||"#e9e4d8"))}),Qe.castShadow=be&&!et&&!(S.has(Ye.material)&&(t.lite||w.test(ge))),Qe.receiveShadow=!0,Qe.computeBoundingSphere(),Qe.userData.noMirror=t.lite&&S.has(Ye.material)&&!["ventana","luz"].includes(Ye.material),Qe.name=ge,L.add(Qe),He.push([Qe,Ye.levels])}if(L.isWorld){let Ye=0,Qe=new cn,et=new N;for(let ht of u[ge])ht.geometry.boundingSphere||ht.geometry.computeBoundingSphere(),Qe.copy(ht.geometry.boundingSphere).applyMatrix4(ht.matrix),Ye=Math.max(Ye,Qe.center.length()+Qe.radius),et.y=Math.max(et.y,Qe.center.y);Ye=Math.max(1,Ye-et.y),za(He,at.map(([ht])=>et.clone().applyMatrix4(ht)),Ye*at[0][0].getMaxScaleOnAxis(),u[ge].errors,e.view)}}delete ie[ge]}};p="bosque";for(let[L,ie,be,Me,Le,ge]of e.close)x("arbol_"+L,ie,be,Me,Le,ge);p="sub";let T=[-3,0,3],F=[-9,7],C=Ue+.02,A=[],P=(L,ie,be=.35,Me=10)=>f.add(L,ie,be,.017,Me),B=(L,ie,be,Me=C)=>{ie.forEach(at=>{h.lattice(q(L,Me,at),[[.3,.62],[2.4,.56],[4.4,.5],[6.4,.45],[8.4,.4],[be,.36]],.1,.055),h.box(L,Me-.3,at,1.9,.62,1.9,"#ffffff","block")});let Le=ie[0],ge=ie.at(-1),lt=Math.round((ge-Le)/1.05);for(let at of[0,.72])for(let He of[-.36,.36])h.bar(q(L+He,Me+be-at,Le),q(L+He,Me+be-at,ge),.09);for(let at=0;at<lt;at++){let He=it(Le,ge,at/lt),Ye=it(Le,ge,(at+1)/lt);for(let Qe of[-.36,.36])h.bar(q(L+Qe,Me+be-(at%2?.72:0),He),q(L+Qe,Me+be-(at%2?0:.72),Ye),.05);h.bar(q(L-.36,Me+be,He),q(L+.36,Me+be,Ye),.045)}ie.forEach(at=>{h.lattice(q(L,Me+be,at),[[0,.36],[1.4,.2],[2.8,.03]],.07,.04,void 0,{plates:!1})})};B(23,[-13.5,-1,11.5],11.6),F.forEach((L,ie)=>{x("trafo",-14,C-.3,L,v),x("interruptor",7,C,L,v),h.box(3,C,L,34,.06,.5,"#8d9399","block"),T.forEach((Me,Le)=>{let ge=L+Me,lt=q(-14+1.05+.06,C-.3+6.42,L-[-1.75,0,1.75][Le]*-1.22);lt.x=-12.8,[-9,-2.5].forEach(Ye=>x("apoyo_barra",Ye,C,ge)),x("seccionador",1.8,C,ge,v),x("tc",11.5,C,ge,v),x("seccionador",15.2,C,ge,v),x("pararrayos",19.2,C,ge),h.rod(q(-10,C+5.28,ge),q(-1.6,C+5.28,ge),.05,"#dfe5ea"),P(lt,q(-10,C+5.28,ge),.5),P(q(-1.6,C+5.28,ge),q(.75,C+4.44,ge),.25),P(q(2.85,C+4.44,ge),q(6.66,C+4.46,ge),.3),P(q(7.34,C+5.84,ge),q(11.02,C+4.62,ge),.3),P(q(11.98,C+4.62,ge),q(14.15,C+4.44,ge),.2),P(q(16.25,C+4.44,ge),q(19.2,C+4.36,ge),.3);let at=q(23.36,C+11.1,ge),He=q(24.9,C+10.5,ge);h.string(at,He),A.push(He),P(q(19.2,C+4.36,ge),He,-.5,14)});let be=q(23,C+14.4,L+(ie?4.5:-4.5));A[`g${ie}`]=be}),x("caseta",-25,C,-17.5,0,1,"#e8e6e0"),_("pickup",-27,C,14.5,.55),x("materiales",-20,C,18,.3);{let Me=(Le,ge)=>x(Le,-22.8+ge*Math.cos(1.15),C+1.13,4.2-ge*Math.sin(1.15),1.15);x("camion_plataforma",-22.8,C,4.2,1.15),y.push(ui(-22.8-.6*Math.cos(1.15),C+.012,4.2+.6*Math.sin(1.15),1.15,1.32)),Me("tarima_sacos",.3),Me("tarima_bloque",-1.05),Me("tarima_bloque",-2.4),Me("tarima_cajas",-3.6)}[["tarima_bloque",-13.2,17.6,.1],["tarima_bloque",-11.7,17.8,.04],["tarima_sacos",-13.1,19.1,.12],["tarima_sacos",-11.6,19.3,-.05],["tarima_cajas",-10,18.1,.2],["tarima_bloque",-4.6,18.6,-.08],["tarima_cajas",-3,18.7,.1]].forEach(([L,ie,be,Me])=>x(L,ie,C,be,Me)),x("carrete",-7.6,C,18.7,.5),x("carrete",-6.9,C,17.2,1,.82);let I=(L,ie,be,Me,Le)=>{let ge=(He,Ye)=>{for(let Qe=0;Qe<He;Qe++)Ye(Qe)},lt=Math.round((ie-L)/3),at=Math.round((Me-be)/3);ge(lt,He=>{x("cerca",L+He*3,Le,Me),x("cerca",ie-He*3,Le,be,g)}),ge(at,He=>{x("cerca",ie,Le,Me-He*3,v),x("cerca",L,Le,be+He*3,-v)})};I(-34,32,-24,21,C),[[-33,-23],[31,-23],[31,20]].forEach(([L,ie],be)=>{h.rod(q(L,C,ie),q(L,C+8.5,ie),.07),x("luminaria",L,C+8.4,ie,be<2?0:g)}),p="lin";let V=[66,123,180,237,292],X=V.map((L,ie)=>{let be=[-3,-7,-5,-9,-4][ie],Me=Gn(L,be)-.1,Le=q(L,Me,be),ge=.95+ie%2*.06,lt=[[0,3.6],[6,2.9],[11,2.32],[15.2,1.83],[18.6,1.44],[21.4,1.12],[23.6,1.08],[25.8,1.03],[28,.98],[30.2,.93],[32.4,.86],[36.2,.05]].map(([He,Ye])=>[He*ge,Ye]);h.lattice(Le,lt.slice(0,4),.2,.1,void 0,{k:!1}),h.lattice(Le,lt.slice(3),.15,.075);for(let He of[-3.6,3.6])for(let Ye of[-3.6,3.6]){let Qe=Gn(L+He,be+Ye);h.box(L+He,Qe-.8,be+Ye,.95,1.3,.95,"#ffffff","block"),Me>Qe+.4&&h.bar(q(L+He,Qe+.4,be+Ye),q(L+He,Me+.15,be+Ye),.2)}let at=[];return[[21.4,6.2],[25.8,7.4],[30.2,5.4]].forEach(([He,Ye])=>{He*=ge;for(let Qe of[-1,1]){let et=q(L,Me+He,be+Qe*Ye),ht=1.05;for(let ot of[-ht,ht]){h.bar(q(L+ot,Me+He,be+Qe*ht),et,.11),h.bar(q(L+ot*.92,Me+He+1.85,be+Qe*ht*.95),et,.085);for(let zt of[.3,.55,.78]){let yn=q(L+ot*(1-zt),Me+He,be+Qe*it(ht,Ye,zt)),sn=q(L+ot*.92*(1-zt),Me+He+1.85*(1-zt),be+Qe*it(ht*.95,Ye,zt));h.bar(yn,sn,.05)}}for(let ot of[.3,.55,.78])h.bar(q(L+ht*(1-ot),Me+He,be+Qe*it(ht,Ye,ot)),q(L-ht*(1-ot),Me+He,be+Qe*it(ht,Ye,ot)),.05);let Fn=et.clone().setY(et.y-.2),Et=et.clone().setY(et.y-1.9);h.rod(et,Fn,.02),h.string(Fn,Et),h.box(Et.x,Et.y-.12,Et.z,.5,.06,.06),at.push(Et.setY(Et.y-.1));for(let ot of[-1.5,1.5])h.rod(q(Et.x+ot-.16,Et.y-.1,Et.z),q(Et.x+ot+.16,Et.y-.1,Et.z),.012),h.rod(q(Et.x+ot-.2,Et.y-.1,Et.z),q(Et.x+ot-.11,Et.y-.1,Et.z),.035),h.rod(q(Et.x+ot+.11,Et.y-.1,Et.z),q(Et.x+ot+.2,Et.y-.1,Et.z),.035)}}),at.push(q(L,Me+36.2*ge,be)),h.box(L,Me+3,be+3.3,.5,.4,.03,"#ffffff"),at}),G=[[0,2,4],[1,3,5]];F.forEach((L,ie)=>T.forEach((be,Me)=>f.add(A[ie*3+Me],X[0][G[ie][Me]],1.4,.02,26))),[0,1].forEach(L=>f.add(A[`g${L}`],X[0][6],1,.009,20,0));for(let L=0;L<X.length-1;L++)for(let ie=0;ie<7;ie++)f.add(X[L][ie],X[L+1][ie],ie===6?1.8:3.2,ie===6?.009:.02,32,ie!==6);let le=vp(u,l,c,e.view);B(318,[-7,7],9.6,Ue);let J=[-3,0,3].map(L=>{let ie=q(318.36,Ue+9.1,L),be=q(319.8,Ue+8.6,L);h.string(ie,be);let Me=q(317.64,Ue+9.1,L),Le=q(316.2,Ue+8.7,L);return h.string(Me,Le),f.add(Le,be,.9,.017,12),[Le,be]});x("trafo",330,Ue-.3,11.5,0,.74);for(let L=0;L<6;L++)f.add(X[4][L],J[[0,2,0,2,1,1][L]][0],1.2,.02,22);[-1.75,0,1.75].forEach((L,ie)=>f.add(J[ie][1],q(330+L*1.22*.74,Ue+4.6,11.5+1.05*.74),.9,.015,14)),I(312,342,-11,19,Ue);let j=[];for(let L=0;L<9;L++)j.push(Hn.x0+L*Hn.step);let Z=j.map((L,ie)=>(x(ie%2?"poste_trafo":"poste",L,Ue,-1),[1.12,-.42,-1.12].map(be=>q(L+.17,Ue+11.2,-1+be)).concat(q(L+.26,Ue+7.6,-1))));for(let L=0;L<3;L++)f.add(J[2-L][1],Z[0][L],.7,.012,18);for(let L=0;L<Z.length-1;L++)for(let ie=0;ie<4;ie++)f.add(Z[L][ie],Z[L+1][ie],ie===3?.8:.6,ie===3?.022:.011,18);for(let L=0;L<Z.length-1;L++)f.add(q(j[L],Ue+6.38,-.8),q(j[L+1],Ue+6.38,-.8),.9,.02,16,0);j.forEach((L,ie)=>{ie!==1&&(x("luminaria",L,Ue+7.05,-.82,0),e.lamps.push(q(L,Hn.y+.05,Hn.z)))}),p="pue";let Pe=["#f0e6d0","#e9d2a8","#d9e3ea","#e8c9b4","#cfe0d4","#f3efe6","#b9cfe2","#ecdca6","#e3b8a0","#c9d6c0"],We=["casa_a","casa_b","casa_c","casa_d"],re=0,Ae=0,he=(L,ie,be,Me)=>di.porch.set([ie,be,Me,1],L*4),O=(L,ie,be,Me,Le=[])=>{for(let ge=be,lt=0;ge<Me;ge+=13.2,lt++){let He=Le[lt]||We[(re*7+lt*3+(lt>>1))%4],Ye=Math.cos(ie);x(He,ge,Ue,L,ie,1,Pe[(re*3+lt*7)%10]),re++;let Qe={casa_a:[-.125,3.95],casa_b:[.925,4.25],casa_c:[1.7,4.35],casa_d:[1.075,4.75]}[He];Qe&&he(Ae*Ni.n+lt,ge+Qe[0]*Ye,L+(Qe[1]-.1)*Ye,ge)}Ae++};O(-14.5,0,405,560),O(-28,g,405,560),t.lite&&(p="pue2"),O(-55,0,403,560,[,"edificio_a",,,"edificio_b",,,"edificio_a",,,,"edificio_b"]),O(-73,g,405,560,[,,,"edificio_b",,,,,"edificio_a"]),p="pue",[0,2,4,6,8,10].forEach((L,ie)=>{let be=405+L*13.2,Me=Z[Math.min(8,Math.max(2,Math.round((be-346)/26)))][3];f.add(Me,q(be+1.5,Ue+3.3,-10.3),.5,.012,12)}),_("sedan",446,Ue+.06,6,0,"#3c5a86"),_("pickup",522,Ue+.06,5.6,0),x("pulperia",500,Ue,-2.6,0,1,"#7fc4d6"),he(Ha*Ni.n,500,-.75,500),_("sedan",424,Ue+.05,-38.5,g,"#9aa3ab"),_("pickup",520,Ue+.05,-41.5,0);let U=j[1];x("camion_canasta",U-.6,Ue+.06,4.95,0),x("canasta_brazo",U-1.7,Ue+1.11,4.95,1.27);for(let L=0;L<6;L++)x("cono",U-6+L*2.6,Ue+.065,6.7+(L===0||L===5?-.9:0));let ee=484,fe=13.9;x("murete",ee,Ue,fe),x("medidor_cara",ee,Ue,fe),x("medidor_vidrio",ee,Ue,fe);{let L=q(ee+.02,Ue+5.42,fe+.55);f.add(Z[5][3],L,.9,.014,20)}let te=document.createElement("canvas");te.width=te.height=t.lite?512:1024;let pe=new ks(te);pe.flipY=!1,pe.colorSpace=$t,pe.anisotropy=8,l.caratula=new Rt({map:pe,emissiveMap:pe,emissive:"#ffffff",emissiveIntensity:.05,roughness:.5,color:"#a9aeb6"}),e.face=l.caratula;let H=te.getContext("2d");H.scale(te.width/1024,te.width/1024);let se=48213.4,we=0,Ce=()=>{se+=.1,we++;let L=(Le,ge)=>H.font=`${Le} ${ge}px Saira, sans-serif`;H.fillStyle="#e9edf2",H.fillRect(0,0,1024,1024),H.strokeStyle="#c3cad3",H.lineWidth=6,H.beginPath(),H.arc(512,512,488,0,7),H.stroke(),H.textAlign="center",H.fillStyle="#0b1e66",L(700,74),H.fillText("ENERGY",512,180),L(500,28),H.fillText("MEDIDOR ELECTR\xD3NICO MULTIFUNCI\xD3N",512,222),H.fillStyle="#23282f",H.beginPath(),H.roundRect(206,258,612,282,22),H.fill();let ie=H.createLinearGradient(0,280,0,520);ie.addColorStop(0,"#b9c8a4"),ie.addColorStop(1,"#a5b58f"),H.fillStyle=ie,H.beginPath(),H.roundRect(232,282,560,234,10),H.fill();let be=(Le,ge,lt,at,He,Ye)=>{let Qe=[[1,1,1,1,1,1,0],[0,1,1,0,0,0,0],[1,1,0,1,1,0,1],[1,1,1,1,0,0,1],[0,1,1,0,0,1,1],[1,0,1,1,0,1,1],[1,0,1,1,1,1,1],[1,1,1,0,0,0,0],[1,1,1,1,1,1,1],[1,1,1,1,0,1,1]][Le],et=at*.17,ht=He/2;[[et,0,at-2*et,et],[at-et,et,et,ht-et*1.2],[at-et,ht+et*.2,et,ht-et*1.2],[et,He-et,at-2*et,et],[0,ht+et*.2,et,ht-et*1.2],[0,et,et,ht-et*1.2],[et,ht-et/2,at-2*et,et]].forEach(([Fn,Et,ot,zt],yn)=>{H.fillStyle=Qe[yn]?"#1c2418":"rgba(28,36,24,.07)",H.fillRect(ge+Fn,lt+Et,ot,zt)})};[...se.toFixed(1).replace(".","")].forEach((Le,ge)=>be(+Le,262+ge*80+(ge===5?12:0),336,60,118)),H.fillStyle="#1c2418",H.fillRect(664,444,11,11),L(600,34),H.textAlign="right",H.fillText("kWh",780,500),H.textAlign="left",L(600,26),H.fillText("240 V",256,318),H.fillText("A  B  N",400,318),H.fillText(["\u25B8","\u25B8\u25B8","\u25B8\u25B8\u25B8"][we%3],690,318),H.fillText("01  ENERG\xCDA ACTIVA",256,500),H.fillStyle="#0b1e66",H.textAlign="center",L(600,34),H.fillText("CL200   240 V   3W   60 Hz",512,606),L(500,27),H.fillText("TIPO 2S   TA 30   Kh 1",512,646),H.fillStyle="#fff",H.fillRect(300,676,424,122),H.fillStyle="#14161a";let Me=322;for(let Le=0;Me<700;Le++){let ge=[3,6,3,9,4,3,7][Le*5%7];Le%2===0&&H.fillRect(Me,690,ge,66),Me+=ge}L(500,26),H.fillText("504  2564  9918",512,786),H.fillStyle=we%2?"#d11a1a":"#5a1212",H.beginPath(),H.arc(250,736,13,0,7),H.fill(),H.fillStyle="#2c333b",H.beginPath(),H.arc(774,736,24,0,7),H.fill(),H.fillStyle="#0c0f12",H.beginPath(),H.arc(774,736,15,0,7),H.fill(),pe.needsUpdate=!0};Ce(),document.fonts?.load("600 40px Saira").then(Ce).catch(()=>{}),await n(),p="tel";let Te=586,ze=-20,rt=(L,ie=6)=>be=>Math.floor(be/L*ie)%2?"#f1f2f2":"#c43d16";x("cimiento",Te,Ue,ze),x("armado",571,Ue,-28),x("materiales",597,Ue,-3.5,.4),x("reflector",578.5,Ue,-11.5,2.35),x("reflector",597.5,Ue,-28,-.9),x("materiales",604,Ue,-24,1.9);let $e="#c43d16",pt="#f1f2f2",Ct=(L,ie,be,Me)=>{let Le=([He,Ye],Qe)=>q(ie.x+(Qe===0||Qe===3?-Ye:Ye),ie.y+He,ie.z+(Qe<2?Ye:-Ye)),ge=(He,Ye,Qe=.5)=>He.clone().lerp(Ye,Qe),lt=be.length-1,at=(He,Ye,Qe)=>{L.rod(He.clone().add(q(0,-.035*Qe,0)),He.clone().add(q(0,.02*Qe,0)),.23,Ye);for(let et=0;et<8;et++){let ht=et*g/4;L.rod(q(He.x+Math.cos(ht)*.185,He.y-.06,He.z+Math.sin(ht)*.185),q(He.x+Math.cos(ht)*.185,He.y+.06,He.z+Math.sin(ht)*.185),.018,"#9aa2a8")}};for(let He=0;He<lt;He++){let Ye=be[He],Qe=be[He+1],et=Me(He);for(let ot=0;ot<4;ot++){let zt=(ot+1)%4,yn=Le(Ye,ot),sn=Le(Qe,ot),mt=Le(Ye,zt),E=Le(Qe,zt),k=ge(sn,E),oe=ot%2?[.03,.46,.46]:[.46,.46,.03];L.rod(yn,sn,.115,et),at(yn,et,1),at(sn,et,-1),L.bar(yn,k,.13,et),L.bar(mt,k,.13,et),L.bar(sn,E,.12,et);for(let[Y,$]of[[yn,sn],[mt,E]]){let Be=ge(Y,k,.5),Ze=ge(Y,k,.75);L.bar(ge(Y,$,.5),Be,.07,et),L.bar($,Be,.07,et),L.bar(ge($,k,.5),Ze,.06,et)}L.box(k.x,k.y-.3,k.z,...oe,et);for(let[Y,$]of[[yn,.16],[mt,.16],[sn,-.62],[E,-.62]])L.box(it(Y.x,k.x,.06),Y.y+$,it(Y.z,k.z,.06),oe[0]*(ot%2?1:.85),.42,oe[2]*(ot%2?.85:1),et);L.bar(k,ge(Le(Qe,zt),Le(Qe,(zt+1)%4)),.075,et)}let ht=q(ie.x,ie.y+Ye[0],ie.z+Ye[1]-.28),Fn=q(ie.x,ie.y+Qe[0],ie.z+Qe[1]-.28),Et=Math.round((Qe[0]-Ye[0])/.3);for(let ot of[-.22,.22])L.rod(ht.clone().add(q(ot,0,0)),Fn.clone().add(q(ot,0,0)),.022,"#d6dbdf");for(let ot=0;ot<Et;ot++){let zt=ge(ht,Fn,(ot+.5)/Et);L.rod(zt.clone().add(q(-.22,0,0)),zt.clone().add(q(.22,0,0)),.014,"#d6dbdf")}for(let ot=0;ot<3;ot++){let zt=ge(ht,Fn,(ot+.5)/3),yn=[];for(let sn=0;sn<=6;sn++){let mt=g*sn/6;yn.push(q(zt.x+Math.cos(mt)*.36,zt.y,zt.z-Math.sin(mt)*.62))}for(let sn=0;sn<6;sn++)L.rod(yn[sn],yn[sn+1],.013,"#d6dbdf")}for(let ot of[.3,.5,.7]){let zt=q(Math.cos(g*ot)*.36,0,-Math.sin(g*ot)*.62);L.rod(ht.clone().add(zt),Fn.clone().add(zt),.011,"#d6dbdf")}for(let ot=0;ot<4;ot++)L.rod(q(ie.x+.42+ot*.06,ie.y+Ye[0],ie.z+Ye[1]-.2),q(ie.x+.42+ot*.06,ie.y+Qe[0],ie.z+Qe[1]-.2),.02,"#1b1d21")}},Kt=q(Te,Ue+1.42,ze);Ct(h,Kt,[[0,3],[3.2,2.74],[6.4,2.48]],L=>L?pt:$e);{let L=Kt.y+6.4,ie=2.3;for(let be=0;be<13;be++)h.box(Te-ie+.18+be*.355,L+.02,ze+1.05,.33,.04,1.7,"#8f979d");for(let be of[-ie,0,ie])for(let Me of[.25,1.9])h.rod(q(Te+be,L,ze+Me),q(Te+be,L+1.05,ze+Me),.024,"#e0a51c");for(let be of[.55,1.05]){h.rod(q(Te-ie,L+be,ze+1.9),q(Te+ie,L+be,ze+1.9),.02,"#e0a51c");for(let Me of[-ie,ie])h.rod(q(Te+Me,L+be,ze+.25),q(Te+Me,L+be,ze+1.9),.02,"#e0a51c")}}let z=q(Te+7.81,0,ze+7.81),Ht=q(.55,0,.835);x("grua_base",z.x+Ht.x*1.55,Ue,z.z+Ht.z*1.55,Math.atan2(-Ht.z,Ht.x)),x("grua_torre",z.x,Ue+1.5,z.z,g*.75);let St=new Mt,Dt=new $s(l),Oe=Ue+1.5+e.tip[1];St.position.set(Te,Oe,ze),c.add(St),Ct(Dt,q(0,10.9-Oe,0),[[0,2.46],[2.5,2.26],[5,2.06]],L=>L?pt:$e);let Gt=18.4-Oe;for(let L of[-2.05,2.05])for(let ie of[-2.05,2.05])Dt.rod(q(0,Gt-.85,0),q(L,15.9-Oe,ie),.016,"#4a4f55");for(let L of[-.09,.09])Dt.rod(q(L,Gt+.1,0),q(L,-.2,0),.011,"#4a4f55");Dt.build(St);{let L={grua_gancho:[[ui(0,Gt,0,.4)]]};b(St,L)}_("pickup",577,Ue,-41,.32);for(let L=0;L<5;L++)x("cono",566+L*4.2,Ue,1.5);let ae=ei,Ve=ae.y+.25,R=46;h.box(ae.x,ae.y-.8,ae.z,20,1.02,18,"#ffffff","block"),I(ae.x-9,ae.x+9,ae.z-9,ae.z+9,ae.y+.2);let M=[];for(let L=0;L<=15;L++){let ie=L/15;M.push([R*(1-Math.pow(1-ie,1.14)),it(2.7,.62,Math.pow(ie,.82))])}h.lattice(q(ae.x,Ve,ae.z),M,.17,.078,rt(R,7));for(let L of[-2.7,2.7])for(let ie of[-2.7,2.7])h.box(ae.x+L,ae.y+.1,ae.z+ie,.9,.4,.9,"#ffffff","block");let W=L=>{let ie=1-Math.pow(1-Yt(L/R),.8771929824561404);return it(2.7,.62,Math.pow(ie,.82))};for(let L=0;L<40;L++){let ie=L*R/40,be=W(ie)+.12,Me=W(ie+R/40)+.12;for(let Le of[-.2,.2])h.rod(q(ae.x+Le,Ve+ie,ae.z+be),q(ae.x+Le,Ve+ie+R/40,ae.z+Me),.02,"#9aa2a8");for(let Le=0;Le<4;Le++){let ge=Le/4,lt=it(be,Me,ge);h.rod(q(ae.x-.2,Ve+ie+ge*R/40,ae.z+lt),q(ae.x+.2,Ve+ie+ge*R/40,ae.z+lt),.011,"#9aa2a8")}for(let Le=0;Le<6;Le++)h.rod(q(ae.x-.5-Le*.055,Ve+ie,ae.z+be-.08),q(ae.x-.5-Le*.055,Ve+ie+R/40,ae.z+Me-.08),.02,"#1b1d21");h.bar(q(ae.x-.86,Ve+ie,ae.z+be-.11),q(ae.x+.25,Ve+ie,ae.z+be-.11),.04,"#9aa2a8")}for(let L of[R-1.9,R-8.4])for(let ie=0;ie<3;ie++){let be=ie*g*2/3+.5,Me=Math.sin(be),Le=Math.cos(be),ge=1.75;for(let lt of[-.75,.75]){h.rod(q(ae.x+Me*.4,Ve+L+lt,ae.z+Le*.4),q(ae.x+Me*ge,Ve+L+lt,ae.z+Le*ge),.045),h.rod(q(ae.x+Me*ge+Le*1.55,Ve+L+lt,ae.z+Le*ge-Me*1.55),q(ae.x+Me*ge-Le*1.55,Ve+L+lt,ae.z+Le*ge+Me*1.55),.042);for(let at of[-1,1])h.rod(q(ae.x+Me*.5,Ve+L+lt,ae.z+Le*.5),q(ae.x+Me*ge+Le*at*1.2,Ve+L+lt,ae.z+Le*ge-Me*at*1.2),.03)}for(let lt of[-1,0,1])x("antena",ae.x+Me*(ge+.06)+Le*lt*1.32,Ve+L,ae.z+Le*(ge+.06)-Me*lt*1.32,be)}let ye=Gn(Tn.x,Tn.z),de=q(Tn.x,ye+26,Tn.z),Re=q(ae.x,Ve+32,ae.z),Ie=de.clone().sub(Re).setY(0).normalize(),ce=(L,ie,be)=>{let Me=W(L)+.55,Le=Math.sin(ie),ge=Math.cos(ie);return x("parabola",ae.x+Le*Me,Ve+L,ae.z+ge*Me,ie,be),h.rod(q(ae.x+Le*(Me-.5),Ve+L+.4,ae.z+ge*(Me-.5)),q(ae.x+Le*Me,Ve+L+.4,ae.z+ge*Me),.04),h.rod(q(ae.x+Le*(Me-.5),Ve+L-.4,ae.z+ge*(Me-.5)),q(ae.x+Le*Me,Ve+L-.4,ae.z+ge*Me),.04),q(ae.x+Le*(Me+1.05*be),Ve+L,ae.z+ge*(Me+1.05*be))},ue=ce(32,Math.atan2(Ie.x,Ie.z),1.45);ce(27,-1.45,1),ce(34.5,1.05,1.1),ce(24,-.45,1.15),ce(29.5,.25,.85),h.lattice(q(Tn.x,ye-.3,Tn.z),[[0,2],[5,1.7],[10,1.4],[15,1.1],[20,.85],[25,.7],[28,.6]],.2,.1,rt(28,4));let Ee=Math.atan2(-Ie.x,-Ie.z),D=q(Tn.x+Math.sin(Ee)*2,de.y,Tn.z+Math.cos(Ee)*2);x("parabola",Tn.x+Math.sin(Ee)*1.1,de.y,Tn.z+Math.cos(Ee)*1.1,Ee,1.8);for(let L=0;L<4;L++)x("gabinete",ae.x-6.2+L*1.35,ae.y+.22,ae.z+5.6,0,1.25);x("planta",ae.x+5.8,ae.y+.22,ae.z-5.8,0),x("bastidor",ae.x-4.2,ae.y+.22,ae.z+3.9,0),h.rod(q(ae.x,Ve+R,ae.z),q(ae.x,Ve+R+3.4,ae.z),.025),e.beacons.push(q(ae.x+.55,Ve+R+.35,ae.z+.55),q(de.x,de.y+2.6,de.z),q(ae.x-W(23)-.1,Ve+23,ae.z+W(23)+.1)),h.rod(q(ae.x+.55,Ve+R,ae.z+.55),q(ae.x+.55,Ve+R+.25,ae.z+.55),.04);let Q={};for(let L in m)Q[L]=new Mt,Q[L].isWorld=!0,c.add(Q[L]),await n(),b(Q[L],m[L],!0,L==="pue2");await n(),h.build(c),f.build(c),Ss(y,c);let ne=L=>{Q.sub.visible=L<2.3,Q.pue.visible=L>1.95,Q.pue2&&(Q.pue2.visible=L>1.95),Q.tel.visible=L>2.4};await n();let Se=fp(o,c,{sombrero:{bone:"Bip01_Head",make:()=>{let L=new ut(new zs([[0,12.5],[6,12.3],[8.6,10],[9.6,4.2],[10,3.4],[17,2.4],[20.5,4.4],[20.7,4],[17,1.8],[9.8,2.6]].map(([be,Me])=>new Je(be,Me)),26),new Rt({color:"#cbb078",roughness:.9,side:jt})),ie=new Mt;return L.castShadow=!0,L.rotation.z=-v,L.position.set(9.5,0,0),ie.add(L),ie}},bolsa:{bone:"Bip01_R_Hand",make:()=>{let L=new Mt,ie=new Rt({color:"#d9dde2",roughness:.6}),be=new ut(new Sn(24,13,26),ie);be.castShadow=!0,be.position.set(30,0,0),L.add(be);for(let Me of[-1,1]){let Le=new ut(new va(7,.5,5,12,Math.PI),ie);Le.rotation.set(v,0,-v),Le.position.set(18,Me*5,0),L.add(Le)}return L}},tablilla:{bone:"Bip01_L_Hand",make:()=>{let L=new Mt;return u.tablilla.forEach(ie=>{let be=new ut(ie.geometry,l[ie.material]);be.applyMatrix4(ie.matrix),L.add(be)}),L.scale.setScalar(100),L.rotation.set(...e.board.r),L.position.set(...e.board.p),L.traverse(ie=>ie.castShadow=!0),L}}}),ve=Se.add,K=q(U-1.7,0,4.95);ve({who:"ingeniera",clip:"revisa",x:-7.2,y:C,z:13.4,ry:-1.9,hold:"tablilla",t:2}),ve({who:"obrero",clip:"senala",x:-8.7,y:C,z:12.7,ry:1,t:4}),ve({who:"electricista",clip:"trabaja",x:6.1,y:C,z:7,ry:v,t:1}),ve({who:"obrero",clip:"camina",x:0,y:C,z:16,walk:[[-12,14.6],[14,14.6],[15.4,15.4],[14,16.2],[-12,16.2],[-13.4,15.4]],t:4}),ve({who:"electricista",clip:"camina",x:0,y:C,z:-1,walk:[[14,.4],[-6,.4],[-7.6,-.9],[-6,-2.2],[14,-2.2],[15.6,-.9]],t:1});{let L=(ie,be)=>Gn(ie,be);ve({who:"obrero",clip:"habla",x:146.2,y:L(146.2,7.4),z:7.4,ry:-1.1,t:3}),ve({who:"electricista",clip:"escucha",x:144.9,y:L(144.9,8.1),z:8.1,ry:1.9,t:7}),ve({who:"ingeniera",clip:"mira",x:144.8,y:L(144.8,6),z:6,ry:.8,t:1})}let _e=e.bucket,De=1.27;ve({who:"electricista",clip:"trabaja",x:K.x+Math.cos(De)*_e[0],y:Ue+1.11+_e[2],z:K.z-Math.sin(De)*_e[0],ry:g-.3,t:5}),ve({who:"obrero",clip:"senala",x:U-5.2,y:Ue+.06,z:6.6,ry:2.3,t:9}),ve({who:"ingeniera",clip:"revisa",x:U-6.6,y:Ue+.06,z:6,ry:1.9,hold:"tablilla",t:6});let me=xp(u,l,c,e.view,{x0:590,x1:335,y:Ue+.06,z:9,speed:10.5,paint:"#8c2f2a"});{let L=new Mt,ie=(be,Me,Le,ge)=>{let lt=new ut(new Ai(be,be,Me,12).translate(0,Le+Me/2,0),ge);lt.castShadow=!0,L.add(lt)};ie(.0034,.165,0,l.cromo),ie(.0105,.014,.158,l.negro),ie(.0148,.098,.17,l.amarillo),ie(.0158,.02,.196,l.negro),ie(.0128,.012,.266,l.negro),L.traverse(be=>{be.userData.noMirror=!0}),c.add(L),ve(zv(ee,fe,L))}{let L=(ge,lt,at,He)=>{let Ye={obrero:"#8a5a3c",electricista:"#4a2c1e",ingeniera:"#b98262"}[ge];ve({who:ge,y:Ue+.2,dress:{shirt:lt,pants:at,skin:Ye,hair:ge==="ingeniera"?"#1d120c":"",band:He.band,long:He.long},...He})},ie=(ge,lt,at,He=.42)=>[[ge,at-He],[lt,at-He],[lt+.8,at],[lt,at+He],[ge,at+He],[ge-.8,at]],be="#2f466e",Me="#4b4438",Le="#1f242c";L("electricista","#c9402f",be,{clip:"camina",walk:ie(392,452,3.15),t:20}),L("ingeniera","#e7d9c4",be,{clip:"camina",walk:ie(392,452,3.15,.2),t:20.4,s:.94}),L("obrero","#3f7a5a",Me,{clip:"camina",walk:ie(430,512,3.1),t:66,hat:"sombrero",long:1,s:.97}),L("ingeniera","#b5495b",Le,{clip:"camina",walk:ie(404,470,11.75),t:30,hold:"bolsa",s:.93}),L("electricista","#e9ecef",Le,{clip:"camina",walk:ie(462,556,3.2),t:14,band:1}),L("obrero","#d8b13a",be,{clip:"camina",walk:ie(520,562,3),t:6,s:.96}),L("ingeniera","#4f7fb8",be,{clip:"habla",x:455.6,y:Ue,z:.4,ry:1.9,t:3,s:.94}),L("obrero","#ece7dc",Me,{clip:"escucha",x:456.9,y:Ue,z:-.1,ry:-1.3,t:5,hat:"sombrero"}),L("electricista","#2f6f73",Le,{clip:"escucha",x:456.2,y:Ue,z:-1.1,ry:.1,t:9,band:1}),L("ingeniera","#d98a4a",Le,{clip:"habla",x:412.4,y:Ue,z:-.6,ry:1.2,t:8,s:.92}),L("ingeniera","#6b4d86",be,{clip:"escucha",x:413.6,y:Ue,z:-.2,ry:-1.8,t:2,s:.95}),L("obrero","#b9c7d6",be,{clip:"mira",x:499.2,y:Ue,z:-.1,ry:3,t:1,s:.97}),L("ingeniera","#cf5f6d",be,{clip:"habla",x:500.5,y:Ue,z:.1,ry:3.4,t:6,s:.93}),L("electricista","#f0efe8",Le,{clip:"escucha",x:500,y:Ue+.1,z:-3,ry:0,t:4}),L("obrero","#7d8b4e",Me,{clip:"habla",x:538.5,y:Ue,z:.3,ry:.9,t:7}),L("electricista","#d5533f",be,{clip:"escucha",x:539.7,y:Ue,z:.9,ry:-2.2,t:3})}ve({who:"obrero",clip:"senala",x:Te-6.2,y:Ue,z:ze+9,ry:2.6,t:12}),ve({who:"ingeniera",clip:"revisa",x:Te-7.7,y:Ue,z:ze+8.3,ry:2.2,hold:"tablilla",t:3}),ve({who:"electricista",clip:"agachado",x:Te-3,y:Ue+.33,z:ze+4.5,ry:g,t:2}),ve({who:"obrero",clip:"trabaja",x:571.5,y:Ue+.02,z:-23.3,ry:g,t:6}),ve({who:"electricista",clip:"camina",x:575,y:Ue,z:-12,walk:[[566,-13.4],[575,-11.4],[589,-10.6],[591,-9.2],[589,-7.8],[575,-7.6],[566,-9.4],[564,-11.4]],t:2}),ve({who:"electricista",clip:"trabaja",x:ae.x-3.5,y:ae.y+.22,z:ae.z+6.9,ry:g,t:3}),ve({who:"obrero",clip:"mira",x:ae.x+1.5,y:ae.y+.22,z:ae.z+6.5,ry:.4}),ve({who:"electricista",clip:"senala",x:Te-1.3,y:Ue+1.42+6.45,z:ze+1.1,ry:.5,t:5});let Ne={uT:e.t,uRes:e.wire.uRes},Xe=t.lite?.6:1,xe=[[2.35,3.62,Vr(c,Ne,{at:[U-.02,Ue+11.02,-.12],dir:[-.1,.55,.5],n:Math.round(210*Xe),speed:5,spread:.95,life:1.9,period:2.3,burst:.7,chance:.8,floor:Ue+.1,width:.03,px:1.4,power:24,hot:"#ff7a1c",core:"#ffe9c4",flare:.8})],[4.3,5.75,Vr(c,Ne,{at:[Te-3,Ue+1.3,ze+3.45],dir:[.45,.8,.75],n:Math.round(260*Xe),speed:5.4,spread:.75,life:1.3,period:1.9,burst:1.3,chance:.88,floor:Ue+.32,width:.026,px:1.3,power:20,hot:"#ff7a1c",core:"#ffe9c4",flare:.75})],[1.3,2.75,Th(c,Ne,{at:[149,6.2,22],size:[34,9,26],n:Math.round(80*Xe),color:"#fff3cf",power:1.5,r:.03,px:.9,drift:.9})],[3.4,4.6,Th(c,Ne,{at:[484,2.2,15],size:[6,3.2,4],n:Math.round(54*Xe),color:"#ffd9a0",power:1.5,r:.007,px:.7,drift:.16})]];return{root:c,P:u,sparks:(L,ie)=>{for(let[be,Me,Le]of xe)Le.visible=!ie&&L>be&&L<Me},read:Ce,crew:Se,wind:L=>{St.rotation.set(Math.sin(L*.62)*.012,Math.sin(L*.31)*.1,Math.sin(L*.5+1)*.012)},zone:ne,drive:le,cars:(L,ie)=>me(L,ie),M:l,link:{from:ue,to:D}}}function yp(s,e,t){let n=m=>({value:new ke(m)}),i={uTop:n("#fff"),uHor:n("#fff"),uLow:n("#444"),uSun:n("#fff"),uDusk:n("#000"),uDir:{value:new N(0,1,0)},uDisc:{value:1},uStar:{value:0},uCloud:{value:.5},uT:{value:0},tN:{value:e},tC:{value:t}},r=m=>new ut(new Hs(1600,40,28),new Lt({side:En,depthWrite:!1,uniforms:i,vertexShader:"varying vec3 d; void main(){ d = position; vec4 p = projectionMatrix * vec4( mat3( modelViewMatrix ) * position, 1. ); gl_Position = p.xyww; gl_Position.z = p.w * .999999; }",fragmentShader:`varying vec3 d; uniform vec3 uTop, uHor, uLow, uSun, uDir, uDusk; uniform float uDisc, uStar, uCloud, uT; uniform sampler2D tN, tC; float h( vec3 p ){ return fract( sin( dot( p, vec3( 12.99, 78.23, 37.72 ) ) ) * 43758.5453 ); }
      void main(){ vec3 n = normalize( d ); float y = n.y, s = max( dot( n, uDir ), 0. ); vec3 c = mix( uHor, uTop, pow( smoothstep( -.02, .75, y ), .58 ) );
        c += uDusk * pow( max( dot( normalize( n.xz + 1e-5 ), normalize( uDir.xz + 1e-5 ) ) * .5 + .5, 0. ), 3. ) * exp( -max( y, 0. ) * 4.2 );
        c += uSun * ( pow( s, 5. ) * .10 + pow( s, 40. ) * .22 ) * ( .35 + .65 * exp( -max( y, 0. ) * 5. ) );
        ${m?"":`vec3 g = n * 210., i = floor( g ); float st = step( .9972, h( i ) ) * smoothstep( .42, .05, length( fract( g ) - .5 ) ) * smoothstep( .03, .3, y ); c += st * uStar * ( .5 + 2. * h( i + 3. ) );
        c += uSun * uDisc * ( smoothstep( .99955, .99975, s ) * 26. + pow( s, 900. ) * 1.2 );
        if( y > .005 && uCloud > .01 ){ vec2 q = n.xz / ( 1. + y ); q.y = -abs( q.y ); vec2 t = vec2( atan( abs( n.z ), -n.x ) / 3.14159265, pow( asin( y ) / 1.3, .66667 ) ), e = ( texture2D( tN, t * vec2( 9., 3.4 ) + uT * .0011 ).rg - .5 ) * vec2( .0016, .0045 ); t += e; t.x = .5 + ( t.x - .5 ) * .985 + sin( uT * .011 ) * .006; t = clamp( t, vec2( .0005 ), vec2( .9995 ) );
          float L = texture2D( tC, vec2( t.x, clamp( t.y, .002, .998 ) * .5 + .5 ) ).r, A = smoothstep( .03, .80, texture2D( tC, vec2( t.x, clamp( t.y, .002, .998 ) * .5 ) ).r ) * uCloud; vec3 amb = uHor * .72 + uTop * .30, cl = mix( amb * .70, amb * .80 + uSun * .46, smoothstep( .24, .80, L ) ) + uDusk * .55 * smoothstep( .3, .9, L ) + uSun * pow( s, 7. ) * .45 * ( 1. - A * .5 ); cl = mix( cl, uHor, .42 * exp( -y * 11. ) );
          float ci = texture2D( tN, vec2( q.x * .9 + q.y * .5, q.y * 2.6 ) + uT * .0004 ).r * .6 + texture2D( tN, q * 3.1 ).g * .4; c = mix( c, amb + uSun * .16, smoothstep( .52, .86, ci ) * .34 * smoothstep( .10, .45, y ) * uCloud ); c = mix( c, cl, A ); }`}
        c = mix( c, uLow, smoothstep( .0, -.12, y ) * ${m?"1.":".0"} ); gl_FragColor = vec4( c, 1. ); }`})),a=r(!1);a.renderOrder=-10,a.frustumCulled=!1;let o=new jn,c=r(!0);o.add(c);let l=new Or(s),u=()=>l.fromScene(o,0,.1,4e3).texture,h=null,f=new ut(new qt(2,2),new Lt({depthTest:!1,depthWrite:!1,blending:yi,uniforms:{a:{value:null},b:{value:null},k:{value:0},f:{value:0},l:{value:0}},vertexShader:"varying vec2 u; void main(){ u = position.xy; gl_Position = vec4( position.xy, 0., 1. ); }",fragmentShader:"varying vec2 u; uniform samplerCube a, b; uniform float k, l; uniform int f; void main(){ vec3 d = f == 0 ? vec3( 1., -u.y, -u.x ) : f == 1 ? vec3( -1., -u.y, u.x ) : f == 2 ? vec3( u.x, 1., u.y ) : f == 3 ? vec3( u.x, -1., -u.y ) : f == 4 ? vec3( u.x, -u.y, 1. ) : vec3( -u.x, -u.y, -1. ); gl_FragColor = mix( textureLod( a, d, l ), textureLod( b, d, l ), k ); }"})),d=new jn,g=new In(-1,1,1,-1,0,1);return f.frustumCulled=!1,d.add(f),{mesh:a,U:i,bake:u,blend:(m,p,x)=>{h||(h=new Zs(m.mipmaps[0].width,{type:dn,minFilter:Ln,generateMipmaps:!1,depthBuffer:!1}),h.texture.mipmaps=m.mipmaps.map(_=>({..._})),h.texture.isPMREMTexture=!0);let y=f.material.uniforms;return y.a.value=m,y.b.value=p,y.k.value=x,h.texture.mipmaps.forEach((_,S)=>{y.l.value=S,h.viewport.set(0,0,_.width,_.width);for(let w=0;w<6;w++)y.f.value=w,s.setRenderTarget(h,w,S),s.render(d,g)}),s.setRenderTarget(null),h.texture}}}var Mp=new Ot;Mp.setAttribute("position",new yt([-1,-1,0,3,-1,0,-1,3,0],3));var Hv="varying vec2 vUv; void main(){ vUv = position.xy * .5 + .5; gl_Position = vec4( position.xy, 0., 1. ); }",Wr=14,qr=(s,e,t={})=>{let n=new ut(Mp,new Lt({uniforms:s,vertexShader:Hv,fragmentShader:e,depthTest:!1,depthWrite:!1,...t}));n.frustumCulled=!1;let i=new jn;return i.add(n),{s:i,u:s,m:n.material}},Rh=`uniform sampler2D tDepth; uniform mat4 uPI; vec3 viewAt( vec2 uv ){ float d = texture2D( tDepth, uv ).x; vec4 p = uPI * vec4( uv * 2. - 1., d * 2. - 1., 1. ); return p.xyz / p.w; }
  float ign( vec2 p ){ return fract( 52.9829189 * fract( dot( p, vec2( .06711056, .00583715 ) ) ) ); }`;function Sp(s,e){let t=new In(-1,1,1,-1,0,1),n=dn,i=(A={})=>new hn(4,4,{type:n,depthBuffer:!1,minFilter:rn,magFilter:rn,...A}),r=A=>({value:A}),a=i({depthBuffer:!0,samples:e.msaa});a.depthTexture=new _i(4,4,Yn);let o=i(),c=i(),l=i(),u=e.lite?5:6,h=[...Array(u)].map(()=>i()),f=[...Array(u-1)].map(()=>i()),d={tDepth:r(a.depthTexture),uPI:r(new Ke),uVI:r(new Ke)},g=qr({...d,tCol:r(a.texture),uRes:r(new Je),uP:r(new Je),uSh:r(new Je),uT:r(0),uAO:r(1),tShadow:r(null),uSM:r(new Ke),uHas:r(0),uSunDir:r(new N(0,1,0)),uSunCol:r(new ke),uVol:r(.5),uFar:r(120),uLamp:r([...Array(Wr)].map(()=>new vt)),uLampC:r([...Array(Wr)].map(()=>new N))},`precision highp sampler2DShadow; varying vec2 vUv; ${Rh} uniform mat4 uVI, uSM; uniform vec2 uRes, uP, uSh; uniform float uT, uAO, uVol, uFar, uHas; uniform sampler2D tCol; uniform sampler2DShadow tShadow; uniform vec3 uSunDir, uSunCol; uniform vec4 uLamp[ ${Wr} ]; uniform vec3 uLampC[ ${Wr} ];
    void main(){
      vec3 p = viewAt( vUv ); float n = ign( gl_FragCoord.xy ), z = -p.z; float ao = 1.;
      if( z < 380. ){ vec3 N = normalize( cross( dFdx( p ), dFdy( p ) ) ); float R = mix( .55, 2.6, smoothstep( 4., 90., z ) ), occ = 0.; vec2 s = R * uP / z * .5; s = min( s, vec2( .12 ) );
        for( int i = 0; i < ${e.lite?6:11}; i ++ ){ float f = ( float( i ) + .5 ) / ${e.lite?"6.":"11."}, a = ( float( i ) + n ) * 2.399963; vec3 q = viewAt( vUv + vec2( cos( a ), sin( a ) ) * sqrt( f ) * s ) - p; float l = length( q ); occ += max( 0., dot( N, q ) / max( l, 1e-3 ) - .09 ) * smoothstep( R * 1.7, R * .4, l ); }
        ao = 1. - clamp( occ / ${e.lite?"6.":"11."} * 2.1, 0., 1. ) * uAO * ( 1. - smoothstep( 220., 380., z ) ); }
      vec3 gi = vec3( 0. );
      ${e.lite?"":`if( z < 160. ){ vec3 N = normalize( cross( dFdx( p ), dFdy( p ) ) ), S = normalize( ( vec4( uSunDir, 0. ) * uVI ).xyz );
        // luz que rebota de lo que est\xE1 cerca: el color de una pared o del zacate ti\xF1e lo de al lado
        float R = mix( 2.2, 9., smoothstep( 4., 90., z ) ); vec2 s = min( R * uP / z * .5, vec2( .22 ) ); for( int i = 0; i < 12; i ++ ){ float a = ( float( i ) + n ) * 2.399963, f = ( float( i ) + .5 ) / 12.; vec2 u = vUv + vec2( cos( a ), sin( a ) ) * sqrt( f ) * s; if( u.x < 0. || u.y < 0. || u.x > 1. || u.y > 1. ) continue; vec3 q = viewAt( u ) - p; float l = length( q ); gi += min( texture2D( tCol, u ).rgb, vec3( 3. ) ) * max( 0., dot( N, q ) / max( l, 1e-3 ) - .05 ) * smoothstep( R * 1.6, R * .2, l ); }
        vec3 own = texture2D( tCol, vUv ).rgb; gi *= own / ( max( own.r, max( own.g, own.b ) ) + .30 ) * .11;
        // sombra de contacto: un rayo corto hacia el sol alcanza lo que la rejilla de sombras no ve
        float sl = dot( uSunCol, vec3( .33 ) ); if( sl > .4 && dot( N, S ) > .04 && z < 90. ){ float len = .22 + z * .022, hit = 0.; for( int i = 0; i < 9; i ++ ){ vec3 q = p + N * z * .0016 + S * len * ( float( i ) + .3 + n * .7 ) / 9.; vec2 u = vec2( q.x * uP.x, q.y * uP.y ) / -q.z; u = ( u - vec2( uSh.x, uSh.y ) ) * .5 + .5; if( u.x < 0. || u.y < 0. || u.x > 1. || u.y > 1. ) break; float e = viewAt( u ).z - q.z; if( e > .012 * z * .25 && e < len * .7 ){ hit = 1. - float( i ) / 11.; break; } } ao *= 1. - .42 * hit * smoothstep( .4, 1.6, sl ) * ( 1. - smoothstep( 60., 90., z ) ); } }`}
      vec3 ro = uVI[3].xyz, wp = ( uVI * vec4( p, 1. ) ).xyz, rd = wp - ro; float D = length( rd ); rd /= D; vec3 vol = vec3( 0. );
      if( uHas > .5 && uVol > .001 ){ float L = min( D, uFar ), dt = L / ${e.lite?"9.":"20."}, t = dt * n, acc = 0.; float g = .62, c = dot( rd, uSunDir ), ph = .28 + ( 1. - g * g ) / pow( 1. + g * g - 2. * g * c, 1.5 ) * .22;
        for( int i = 0; i < ${e.lite?9:20}; i ++ ){ vec3 q = ro + rd * t; vec4 s = uSM * vec4( q, 1. ); vec3 k = s.xyz / s.w; float lit = all( greaterThan( k, vec3( .502, .004, 0. ) ) ) && all( lessThan( k, vec3( .996, .996, 1. ) ) ) ? texture( tShadow, k ) : 1.; acc += lit * exp( -max( q.y, 0. ) * .035 ); t += dt; }
        vol += uSunCol * acc * dt * ph * uVol * .0006; }
      for( int i = 0; i < ${Wr}; i ++ ){ vec4 l = uLamp[ i ]; if( l.w <= 0. ) continue; vec3 q = ro - l.xyz; float b = dot( rd, q ), c2 = dot( q, q ), s = 1. / sqrt( max( c2 - b * b, .012 ) ); vol += uLampC[ i ] * l.w * s * ( atan( ( D + b ) * s ) - atan( b * s ) ); }
      gl_FragColor = vec4( vol + gi, ao ); }`),v=qr({...d,t:r(o.texture),uPx:r(new Je)},`varying vec2 vUv; ${Rh} uniform sampler2D t; uniform vec2 uPx; void main(){ float z = viewAt( vUv ).z, W = 0.; vec4 s = vec4( 0. ); for( int x = -2; x <= 2; x ++ ) for( int y = -2; y <= 2; y ++ ){ vec2 u = vUv + vec2( x, y ) * uPx; float w = 1. / ( 1. + abs( viewAt( u ).z - z ) * 6. / max( -z * .06, .25 ) ); s += texture2D( t, u ) * w; W += w; } gl_FragColor = s / W; }`),m=qr({...d,t:r(a.texture),tL:r(c.texture),uFog:r(new ke),uGlow:r(new ke),uSunDir:g.u.uSunDir,uDens:r(.0011),uFall:r(.012)},`varying vec2 vUv; ${Rh} uniform mat4 uVI; uniform sampler2D t, tL; uniform vec3 uFog, uGlow, uSunDir; uniform float uDens, uFall;
    void main(){ vec3 c = texture2D( t, vUv ).rgb; vec4 l = texture2D( tL, vUv ); float d = texture2D( tDepth, vUv ).x; vec3 p = viewAt( vUv ), ro = uVI[3].xyz, rd = ( uVI * vec4( normalize( p ), 0. ) ).xyz; float D = length( p );
      c *= mix( l.a, 1., smoothstep( 1.2, 3., max( c.r, max( c.g, c.b ) ) ) );
      if( d < .99999 ){ float k = rd.y * uFall, od = uDens * exp( -max( ro.y, 0. ) * uFall ) * ( abs( k ) > 1e-4 ? ( 1. - exp( -D * k ) ) / k : D ); float s = pow( max( dot( rd, uSunDir ), 0. ), 6. ); c = mix( c, uFog + uGlow * s, 1. - exp( -max( od, 0. ) ) ); }
      c = min( max( c + l.rgb, vec3( 0. ) ), vec3( 60. ) ); gl_FragColor = vec4( c.r + c.g + c.b >= 0. ? c : vec3( 0. ), 1. ); }`),p=qr({t:r(null),uPx:r(new Je),uFirst:r(0)},`varying vec2 vUv; uniform sampler2D t; uniform vec2 uPx; uniform float uFirst; vec3 s( float x, float y ){ return texture2D( t, vUv + vec2( x, y ) * uPx ).rgb; }
    vec3 k( vec3 c ){ float b = max( c.r, max( c.g, c.b ) ); return c * mix( 1., max( b - 1.15, 0. ) / max( b, 1e-3 ), uFirst ); }
    void main(){ vec3 a = k( s( 0., 0. ) ) * .125 + ( k( s( -1., -1. ) ) + k( s( 1., -1. ) ) + k( s( -1., 1. ) ) + k( s( 1., 1. ) ) ) * .125 + ( k( s( -2., 0. ) ) + k( s( 2., 0. ) ) + k( s( 0., -2. ) ) + k( s( 0., 2. ) ) ) * .0625 + ( k( s( -2., -2. ) ) + k( s( 2., -2. ) ) + k( s( -2., 2. ) ) + k( s( 2., 2. ) ) ) * .03125; gl_FragColor = vec4( min( a, vec3( 24. ) ), 1. ); }`),x=qr({t:r(null),tB:r(null),uPx:r(new Je),uK:r(.8)},"varying vec2 vUv; uniform sampler2D t, tB; uniform vec2 uPx; uniform float uK; vec3 s( float x, float y ){ return texture2D( t, vUv + vec2( x, y ) * uPx ).rgb; } void main(){ vec3 a = s( 0., 0. ) * .25 + ( s( -1., 0. ) + s( 1., 0. ) + s( 0., -1. ) + s( 0., 1. ) ) * .125 + ( s( -1., -1. ) + s( 1., -1. ) + s( -1., 1. ) + s( 1., 1. ) ) * .0625; gl_FragColor = vec4( texture2D( tB, vUv ).rgb + a * uK, 1. ); }"),y=qr({t:r(l.texture),tB:r(f[0].texture),uBloom:r(.16),toneMappingExposure:r(1),uLift:r(new N),uGain:r(new N(1,1,1)),uSat:r(1.15),uCon:r(1.08),uVig:r(.25),uT:r(0),uPx:r(new Je),uSharp:r(0)},`varying vec2 vUv; uniform sampler2D t, tB; uniform float uBloom, uSat, uCon, uVig, uT; uniform vec3 uLift, uGain; uniform vec2 uPx; uniform float uSharp;
    #include <tonemapping_pars_fragment>
    float ign( vec2 p ){ return fract( 52.9829189 * fract( dot( p, vec2( .06711056, .00583715 ) ) ) ); }
    void main(){ vec3 c = texture2D( t, vUv ).rgb;
      if( uSharp > .01 ){ vec3 a = texture2D( t, vUv + vec2( uPx.x, 0. ) ).rgb, b = texture2D( t, vUv - vec2( uPx.x, 0. ) ).rgb, d = texture2D( t, vUv + vec2( 0., uPx.y ) ).rgb, e = texture2D( t, vUv - vec2( 0., uPx.y ) ).rgb; vec3 lo = min( c, min( min( a, b ), min( d, e ) ) ), hi = max( c, max( max( a, b ), max( d, e ) ) ); c = clamp( c + ( c - ( a + b + d + e ) * .25 ) * uSharp, mix( lo, c, .35 ), mix( hi, c, .35 ) ); }
      c += texture2D( tB, vUv ).rgb * uBloom; vec2 q = vUv - .5; c *= 1. - uVig * smoothstep( .15, .75, dot( q, q ) * 1.6 ); c = AgXToneMapping( c );
      c = pow( max( c, 0. ), vec3( 1. / 2.2 ) ); c = c * uGain + uLift * ( 1. - c ); c = ( c - .5 ) * uCon + .5; float l = dot( c, vec3( .2126, .7152, .0722 ) ); c = mix( vec3( l ), c, uSat ); c = pow( clamp( c, 0., 1. ), vec3( 2.2 ) );
      gl_FragColor = vec4( c, 1. );
      #include <colorspace_fragment>
      gl_FragColor.rgb += ( ign( gl_FragCoord.xy + fract( uT ) * 60. ) - .5 ) / 160.; }`,{toneMapped:!1}),_=0,S=0,w=new Je,b=(A,P)=>{if(A===_&&P===S)return;_=A,S=P,a.setSize(A,P),l.setSize(A,P);let B=Math.max(2,A>>1),I=Math.max(2,P>>1);o.setSize(B,I),c.setSize(B,I),g.u.uRes.value.set(B,I),v.u.uPx.value.set(1/B,1/I),h.forEach((V,X)=>V.setSize(Math.max(2,A>>X+1),Math.max(2,P>>X+1))),f.forEach((V,X)=>V.setSize(h[X].width,h[X].height))},T=(A,P)=>{s.setRenderTarget(P),s.render(A.s,t)};return{size:b,render:(A,P,B)=>{s.setRenderTarget(a),s.clear(),s.render(A,P),d.uPI.value.copy(P.projectionMatrixInverse),d.uVI.value.copy(P.matrixWorld),g.u.uP.value.set(P.projectionMatrix.elements[0],P.projectionMatrix.elements[5]),g.u.uSh.value.set(P.projectionMatrix.elements[8],P.projectionMatrix.elements[9]);let I=B.shadow.map;g.u.uHas.value=I?.depthTexture?1:0,I?.depthTexture&&(g.u.tShadow.value=I.depthTexture,g.u.uSM.value.copy(B.shadow.getMatrix(1))),T(g,o),T(v,c),T(m,l),h.forEach((V,X)=>{let G=X?h[X-1]:l;p.u.t.value=G.texture,p.u.uPx.value.set(1/G.width,1/G.height),p.u.uFirst.value=X?0:1,T(p,V)});for(let V=u-2;V>=0;V--){let X=V===u-2?h[u-1]:f[V+1];x.u.t.value=X.texture,x.u.tB.value=h[V].texture,x.u.uPx.value.set(1/X.width,1/X.height),T(x,f[V])}T(y,null)},compile:()=>[g,v,m,p,x,y].map(A=>{s.setRenderTarget(A===y?null:o);let P=s.compileAsync(A.s,t);return s.setRenderTarget(null),P}),light:g.u,mix:m.u,out:y.u,LAMPS:Wr,target:a}}var ti=Math.PI,wp=13,Ep=.38,Gv={pickup:{fx:1.66,rx:-1.62,w:.8,k:1},sedan:{fx:1.36,rx:-1.34,w:.765,k:.842}},ni=s=>({value:s});function Vv(s,e,t){let{renderer:n,world:i,envs:r,tier:a}=s,{P:o,M:c,crew:l}=i,u=[],h=s.bakeAt(4.46),f=i.root.getObjectByName("calle").material,d=i.root.getObjectByName("acera").material,g=O=>{let U={};return ee=>U[ee]||=(()=>{let fe=c[ee]||c.acero,te=fe.clone(),pe=fe.onBeforeCompile;return/^(luz|ventana|follaje)$/.test(ee)&&(te.onBeforeCompile=(H,se)=>{pe.call(te,H,se),H.uniforms.uLit&&(H.uniforms.uLit=ni(O))},te.customProgramCacheKey=()=>"mini-"+ee),ee==="luz"&&(te.emissiveIntensity=O*7),te})()},v=new Map,m=O=>(v.has(O)||v.set(O,O.clone()),v.get(O));function p(O,{H:U,foot:ee=1.2,tilt:fe=.085,night:te=!1},pe){let H=document.getElementById(O);if(!H)return;let se=new jn,we=new tn(wp,2,1,400),Ce=g(te?1:0),Te=[],ze={uRes:ni(new Je(1,1)),uT:ni(.35),uMin:ni(1.3),uWire:ni(new ke(te?"#5d6f9e":"#2a3350")),uSky:ni(new ke("#8fa3b8")),uPulse:ni(new ke("#2f7dff")),uPower:ni(te?7:1.1)};se.environment=te?h:r[0][1],se.environmentIntensity=te?1.5:.85;let rt=new Ws(te?"#a9c0ff":"#ffeacb",te?1.5:4.4);rt.position.set(te?22:-24,34,26),rt.castShadow=!0,rt.shadow.mapSize.set(a.low?1024:2048,a.low?512:1024),rt.shadow.bias=-6e-4,rt.shadow.normalBias=.03,rt.shadow.radius=2.5,se.add(rt,rt.target);let $e=new ut(new qt(260,34).rotateX(-ti/2),new _a({color:"#050e33",opacity:te?.55:.24}));$e.receiveShadow=!0,se.add($e);let pt={canvas:H,ctx:H.getContext("2d"),scene:se,cam:we,sun:rt,H:U,own:ze,ticks:Te,foot:ee,tilt:fe,night:te,on:!1,dirty:!0,half:40,w:0,h:0,t:0},Ct=(R,{x:M=0,y:W=0,z:ye=0,ry:de=0,s:Re=1,tint:Ie,cut:ce,parent:ue=se}={})=>{let Ee=new Mt;Ee.position.set(M,W,ye),Ee.rotation.y=de,Ee.scale.setScalar(Re);for(let D of o[R]){let Q=Ce(D.material);Ie&&/^(repello|carro)$/.test(D.material)&&(Q=Q.clone(),Q.color.set(Ie));let ne=ce?x(D,ce):D.geometry,Se=/^(luz|ventana)$/.test(D.material)?new pn(ne,Q,1):new ut(ne,Q);Se.isInstancedMesh?(Se.setMatrixAt(0,D.matrix),Se.frustumCulled=!1):(Se.matrixAutoUpdate=!1,Se.matrix.copy(D.matrix));let ve=K=>{ne.index=D.levels[Math.min(K,D.levels.length-1)],ne.index.count||(ne.index=D.levels[0])};Se.onBeforeRender=()=>ve(U<7?0:1),Se.onBeforeShadow=()=>ve(1),Se.castShadow=!/^(logo|cristal|malla)$/.test(D.material),Se.receiveShadow=D.material!=="cristal",Ee.add(Se)}return ue.add(Ee),Ee},Kt=({dress:R,...M})=>{let W=l.add({y:0,parent:se,dress:R,...M});return l.list.splice(l.list.indexOf(W),1),W.g.traverse(ye=>{ye.isMesh&&(ye.frustumCulled=!1,ye.castShadow=!0,R||(ye.material=m(ye.material)))}),W.mixer.update(0),Te.push(ye=>W.mixer.update(ye)),W},z=(R,M,W,ye)=>Te.push(de=>{let Re=pt.half+ye;R.position.x+=M*W*de,R.position.x*M>Re&&(R.position.x=-M*Re)}),Ht=R=>{let M=R.dir||1,W=Kt({clip:"camina",...R,ry:M*ti/2});return z(W.g,M,l.stride()*(R.s||1),2),W},St=(R,{x:M=0,z:W=0,dir:ye=1,ry:de=ye>0?0:ti,speed:Re=0,tint:Ie}={})=>{let ce=Gv[R],ue=new Mt,Ee=Ct(R,{tint:Ie,parent:ue}),D=[];ue.position.set(M,0,W),ue.rotation.y=de,se.add(ue);for(let Q of[ce.fx,ce.rx])for(let ne of[-1,1]){let Se=new Mt;Se.position.set(Q,Ep*ce.k,ne*ce.w),Se.rotation.y=ne>0?0:ti,Se.scale.setScalar(ce.k),D.push([Ct("rueda",{parent:Se}),ne]),ue.add(Se)}if(Ss([ui(0,.012,0,0,R==="sedan"?.86:1)],ue).frustumCulled=!1,te){let Q=new ut(new qt(11,4.4).rotateX(-ti/2).translate(7.6,.03,0),new Lt({transparent:!0,depthWrite:!1,blending:Jn,vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1. ); }",fragmentShader:"varying vec2 u; void main(){ float k = pow( 1. - u.x, 1.6 ) * smoothstep( 0., .06, u.x ) * smoothstep( .5, .12, abs( u.y - .5 ) ); gl_FragColor = vec4( vec3( 1., .86, .62 ) * 1.4, k * .5 ); }"}));ue.add(Q)}if(Re){z(ue,ye,Re,9);let Q=0;Te.push((ne,Se)=>{Q+=Re*ne;for(let[ve,K]of D)ve.rotation.z=-Q/(Ep*ce.k)*K;Ee.position.y=Math.sin(Se*7)*.008,Ee.rotation.z=Math.sin(Se*2.3)*.004})}return ue},Dt=new Lt({transparent:!0,depthWrite:!1,blending:Jn,vertexShader:"varying vec2 u; void main(){ u = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1. ); }",fragmentShader:"varying vec2 u; void main(){ float d = 1. - smoothstep( 0., 1., length( u ) ); gl_FragColor = vec4( vec3( 1., .72, .4 ), d * d * .55 ); }"}),Oe=(R,M,W,ye)=>{if(Ct("luminaria",{x:R,y:M,z:W}),!te)return;let de=new ut(new qt(13,8).rotateX(-ti/2),Dt);if(de.position.set(R,.02,W+2),se.add(de),ye){let Re=new gs("#ffc182",90,17,1.7);Re.position.set(R,M-.3,W+2.4),se.add(Re)}},Gt=({walk:R=!0,near:M=!0}={})=>{let W=(Q,ne)=>new Rt({map:Q.map,normalMap:Q.normalMap,roughnessMap:Q.roughnessMap,aoMap:Q.aoMap,roughness:1,color:ne}),de=(Q,ne,Se,ve)=>{let K=new qt(260,ne-Q).rotateX(-ti/2).translate(0,Se,(Q+ne)/2),_e=K.attributes.position,De=K.attributes.uv;for(let Ne=0;Ne<_e.count;Ne++)De.setXY(Ne,_e.getX(Ne),_e.getZ(Ne));let me=new ut(K,ve);me.receiveShadow=!0,se.add(me)},Re=W(d,te?"#c2c6cf":"#e6e3dc"),Ie=(Q,ne=.2,Se=.18)=>{let ve=new ut(new Sn(260,ne,Se).translate(0,ne/2-.04,Q),Ce("concreto"));ve.receiveShadow=ve.castShadow=!0,se.add(ve)};de(3.1,9.8,0,W(f,te?"#a4a9b4":"#b9bcc0")),R&&(de(-1.3,3,.14,Re),Ie(-1.35,.2,.1)),Ie(3.05),M&&(Ie(9.85),de(9.9,30,.14,Re));let ce=new Rt({color:"#e9e6da",roughness:.7,polygonOffset:!0,polygonOffsetFactor:-3}),ue=38,Ee=new pn(new qt(2.6,.15).rotateX(-ti/2),ce,ue),D=new Ke;for(let Q=0;Q<ue;Q++)Ee.setMatrixAt(Q,D.makeTranslation((Q-ue/2)*6.8,.012,6.45));Ee.receiveShadow=!0,Ee.frustumCulled=!1,se.add(Ee)},ae={uT:ni(0),uRes:ze.uRes};return e||Te.push((R,M)=>{ae.uT.value=M}),pt.clock=ae,pe({s:pt,scene:se,model:Ct,person:Kt,walker:Ht,vehicle:St,lamp:Oe,street:Gt,steel:()=>new $s({acero:Ce("acero"),aislador:Ce("aislador"),concreto:Ce("concreto")},!0),mat:Ce,clock:ae,wires:()=>Kc(ze),tick:R=>Te.push(R)}),u.push(pt),pt}function x(O,[U,ee,fe]){let te=O.geometry.clone(),pe=te.attributes.position,H=O.matrix.elements[5],se=O.matrix.elements[13];for(let we=0;we<pe.count;we++){let Ce=pe.getY(we)*H+se;Ce>U&&pe.setY(we,((Ce<ee?U+(Ce-U)*fe:Ce-(ee-U)*(1-fe))-se)/H)}return te.computeBoundingSphere(),te.computeBoundingBox(),te}let y=(O,U)=>ee=>Math.floor(ee/O*U)%2?"#f1f2f2":"#c43d16",_=(O,U,ee,fe=10.5)=>{let te=O.steel(),pe=Ce=>it(1.15,.34,Math.pow(Ce/fe,.85)),H=[...Array(9)].map((Ce,Te)=>[fe*Te/8,pe(fe*Te/8)]);te.lattice(q(U,0,ee),H,.11,.05,y(fe,7),{plates:!1}),te.rod(q(U,fe,ee),q(U,fe+1.4,ee),.025),te.build(O.scene);for(let Ce=0;Ce<3;Ce++){let Te=Ce*ti*2/3+.5;O.model("antena",{x:U+Math.sin(Te)*.85,y:fe-.9,z:ee+Math.cos(Te)*.85,ry:Te,s:.75})}[[6.4,.7,.8],[7.6,-.9,.62],[4.9,-.35,.7]].forEach(([Ce,Te,ze])=>O.model("parabola",{x:U+Math.sin(Te)*(pe(Ce)+.3),y:Ce,z:ee+Math.cos(Te)*(pe(Ce)+.3),ry:Te,s:ze}));let se=new Rt({color:"#5a0806",emissive:"#ff2a12"}),we=new ut(new Hs(.13,12,8),se);we.position.set(U,fe+.2,ee),O.scene.add(we),O.tick((Ce,Te)=>{se.emissiveIntensity=.4+9*Math.pow(.5+.5*Math.sin(Te*4.4),2)}),e||(Eh(O.scene,O.clock,{at:[U,fe-.6,ee+1.4],size:3.8,day:!O.s.night,power:2.4}),Eh(O.scene,O.clock,{at:[U,5.6,ee+1.5],size:2.7,day:!O.s.night,power:1.8,speed:.8,rings:2}))},S=(O,U)=>{let ee=new Mt;ee.position.set(U,0,2.2),O.scene.add(ee),O.model("poste_trafo",{y:.1,parent:ee}),O.model("camion_canasta",{x:-4.6,z:2.6,parent:ee}),Ss([ui(-4.9,.012,2.6,0,1.25)],ee).frustumCulled=!1;let fe=O.model("canasta_brazo",{x:-5.7,y:1.05,z:2.6,ry:.42,parent:ee});O.person({who:"electricista",clip:"trabaja",x:4.8,y:8.1,ry:ti/2-.1,t:5,parent:fe}),e||O.tick((te,pe)=>{fe.rotation.y=.42+Math.sin(pe*.35)*.05}),[-10.4,-8.8,.4,2].forEach((te,pe)=>O.model("cono",{x:te,z:3.9+(pe%3?.1:-.6),parent:ee})),e||Vr(ee,O.clock,{at:[-.25,10.75,.35],dir:[-.2,.5,.5],n:120,speed:4.4,life:1.6,period:2.6,burst:.6,chance:.8,floor:.05,width:O.s.night?.03:.05,px:O.s.night?1.1:1.7,flare:1,day:!O.s.night,hot:O.s.night?"#ff8a2c":"#2f7dff",core:O.s.night?"#dbe9ff":"#0b46d8"})},w="#2b3a55",b="#6b6048",T={obrero:"#8a5a3c",electricista:"#4a2c1e",ingeniera:"#b98262"},F=(O,U,ee=w)=>({who:O,y:.14,dress:{shirt:U,pants:ee,skin:T[O],hair:O==="ingeniera"?"#1d120c":""}}),C={"mini-calle":O=>p(O,{H:15.9,foot:3.45,tilt:.185,night:!0},U=>{U.street();let ee=U.wires(),fe=[-78,-52,-26,0,26,52,78].map(pe=>pe+14);fe.forEach((pe,H)=>{pe!==14&&(U.model(H%2?"poste":"poste_trafo",{x:pe,y:.1,z:2.2}),U.lamp(pe,7.05,2.4,Math.abs(pe)<45))});for(let pe=0;pe<fe.length-1;pe++)for(let[H,se,we]of[[11.3,3.32,.02],[11.3,1.78,.02],[11.3,1.08,.02],[7.7,2.2,.03]])ee.add(q(fe[pe]+.17,H,se),q(fe[pe+1]+.17,H,se),.7,we,18);ee.build(U.scene),S(U,14);let te=new gs("#ffe2b8",160,22,1.6);te.position.set(8,6,10),U.scene.add(te),U.person({who:"obrero",clip:"senala",x:17.4,y:.14,z:1.6,ry:-2.2,t:9}),U.person({who:"ingeniera",clip:"revisa",hold:"tablilla",x:18.8,y:.14,z:1.9,ry:-1.6,t:3}),U.walker({...F("obrero","#3f7a5a",b),x:-14,z:.6,t:2}),U.vehicle("sedan",{x:-20,z:8.2,speed:6.4,tint:"#a12a26"}),U.vehicle("sedan",{x:22,z:8.2,speed:6.4,tint:"#dfe4ea"})}),"mini-tres":O=>p(O,{H:13.2,foot:1.25},U=>{_(U,-9.6,-.6,9.4),U.model("gabinete",{x:-7.5,z:.6}),U.model("gabinete",{x:-6.4,z:.6}),U.person({who:"electricista",clip:"trabaja",x:-7,z:1.75,ry:ti,t:3});let ee=U.model("trafo",{x:0,y:-.32,z:-1.6,ry:.28,s:.86}),fe=[-2.135,0,2.135].map(se=>[se,6.36,1.1]);U.person({who:"ingeniera",clip:"revisa",hold:"tablilla",x:-2.2,z:3.2,ry:.6,t:2}),U.person({who:"obrero",clip:"senala",x:-.7,z:3.3,ry:-1.2,t:4}),e||(gp(ee,U.clock,[[fe[0],fe[1]],[fe[1],fe[2]]],{day:!0,amp:.34,px:2.1,on:.7,period:1.5,color:"#1f6bff"}),fe.forEach((se,we)=>Vr(ee,U.clock,{at:se,dir:[0,1,.3],n:46,speed:3.6,life:1.1,period:1.5+we*.37,burst:.5,chance:.85,floor:.4,width:.055,px:1.7,flare:.9,day:!0,hot:"#2f7dff",core:"#0b46d8"})));let te=.52,pe=new Mt;pe.position.set(10.2,0,-1),pe.scale.setScalar(te),U.scene.add(pe),U.model("grua_base",{x:1.55,parent:pe}),Ss([ui(0,.02,0,0,2)],pe).frustumCulled=!1;let H=U.model("grua_torre",{y:1.5,ry:2.5,parent:pe});e||U.tick((se,we)=>{H.rotation.y=2.55+Math.sin(we*.3)*.55}),U.model("tarima_bloque",{x:7,z:2.6}),U.model("tarima_sacos",{x:8.5,z:2.7,ry:.1}),U.person({who:"obrero",clip:"habla",x:10.4,z:2.9,ry:1,t:6}),U.person({who:"electricista",clip:"escucha",x:11.8,z:2.7,ry:-1.3,t:1})}),"mini-linea":O=>p(O,{H:16.2,foot:3.45,tilt:.185},U=>{U.street();let ee=.3,fe=new Mt;fe.scale.setScalar(ee),fe.position.z=-7,U.scene.add(fe);let te=U.steel(),pe=U.wires(),H=[-300,-210,-120,-30,60,150,240,330],se=H.map(we=>{let Ce=q(we,0,0),Te=[[0,3.6],[6,2.9],[11,2.32],[15.2,1.83],[18.6,1.44],[21.4,1.12],[25.8,1.03],[30.2,.93],[32.4,.86],[36.2,.05]];te.lattice(Ce,Te,.26,.13,void 0,{plates:!1});let ze=[];for(let[rt,$e]of[[21.4,6.2],[25.8,7.4],[30.2,5.4]])for(let pt of[-1,1]){let Ct=q(we+pt*$e*.55,rt,pt*$e*.6);for(let z of[-1.05,1.05])te.bar(q(we+z,rt,pt),Ct,.15),te.bar(q(we+z*.9,rt+1.85,pt),Ct,.12);let Kt=Ct.clone().setY(rt-2);te.string(Ct,Kt),ze.push(Kt)}return ze.push(q(we,36.2,0)),ze});for(let we=0;we<H.length-1;we++)for(let Ce=0;Ce<7;Ce++)pe.add(se[we][Ce],se[we+1][Ce],Ce===6?2:4,Ce===6?.02:.03,26,Ce!==6);te.build(fe),pe.build(fe),[[-62,"ocote",.42],[-54,"mango",.36],[-47,"laurel",.4],[-33.5,"mango",.42],[-22,"ocote",.36],[-15,"laurel",.34],[-4,"guanacaste",.4],[8,"laurel",.36],[25,"ocote",.44],[31,"laurel",.34],[37,"mango",.4],[52,"guanacaste",.42],[66,"ocote",.4]].forEach(([we,Ce,Te],ze)=>U.model("arbol_"+Ce,{x:we,z:-8+ze%3*1.7,s:Te,ry:ze*1.7})),U.vehicle("pickup",{x:-16,z:8.2,speed:6}),U.vehicle("sedan",{x:24,z:4.75,dir:-1,speed:7,tint:"#3c5a86"}),U.person({who:"obrero",clip:"senala",x:13.6,y:.14,z:1.4,ry:-.9,t:2}),U.person({who:"electricista",clip:"mira",x:15,y:.14,z:1.1,ry:-.5,t:5}),U.model("carrete",{x:17.2,y:.14,z:.8,ry:.4}),U.model("materiales",{x:18.8,y:.14,z:.6})}),"mini-poste":O=>p(O,{H:16.6,foot:4.1,tilt:.185},U=>{U.street({near:!1}),S(U,3);let ee=U.wires();for(let fe of[-1,1])for(let[te,pe,H]of[[11.3,3.3,.02],[11.3,1.1,.02],[7.7,2.2,.03]])ee.add(q(3.17,te,pe),q(3.17+fe*46,te,pe),1.6,H,24);ee.build(U.scene),U.person({who:"ingeniera",clip:"revisa",hold:"tablilla",x:7.4,y:.14,z:1.7,ry:-1,t:3}),U.person({who:"obrero",clip:"senala",x:6,y:.14,z:1.9,ry:-1.8,t:9}),U.model("carrete",{x:9.2,y:.14,z:.8,ry:.5}),U.walker({who:"obrero",x:-14,y:.14,z:.3}),U.vehicle("sedan",{x:-14,z:8.1,speed:6,tint:"#dfe4ea"})}),"mini-equipo":O=>p(O,{H:4.75,foot:.62},U=>{for(let ee of["murete","medidor_cara","medidor_vidrio"])U.model(ee,{x:3.4,z:-.4,ry:-.18,cut:ee==="murete"?[2.75,5.05,.2]:void 0});U.person({who:"electricista",clip:"trabaja",x:3.55,z:.85,ry:ti-.1,t:1}),U.vehicle("pickup",{x:-3.1,z:-1.2,ry:.22}),U.person({who:"ingeniera",clip:"habla",x:.3,z:1.3,ry:1.2,t:4}),U.person({who:"obrero",clip:"escucha",x:1.5,z:1.2,ry:-1.3,t:7}),U.model("cono",{x:5.2,z:1.2})}),"mini-barrio":O=>p(O,{H:16.2,foot:3.45,tilt:.185,night:!0},U=>{U.street();let ee=["casa_a","casa_c","casa_b","casa_d"],fe=["#f0e6d0","#d9e3ea","#e9d2a8","#cfe0d4","#e8c9b4","#f3efe6"];for(let H=-5;H<=5;H++)H!==1&&U.model(ee[(H+8)%4],{x:H*14,z:-9.6,tint:fe[(H+12)%6]});_(U,14,-8.6,10.4),[[-63,"mango",.62,-3.4],[-49,"laurel",.5,-3],[-35,"mango",.66,-17],[-21,"laurel",.52,-3],[-7,"mango",.5,-3.2],[-13,"guanacaste",.8,-18],[7.4,"laurel",.54,-3.2],[10.4,"mango",.62,-14],[18.6,"ocote",.5,-12],[20.6,"mango",.52,-4],[26,"guanacaste",.8,-18],[35,"mango",.55,-3.2],[42,"ocote",.6,-17],[49,"laurel",.5,-3],[62,"mango",.6,-3.4]].forEach(([H,se,we,Ce],Te)=>U.model("arbol_"+se,{x:H,z:Ce,s:we,ry:Te*1.3}));let te=U.wires(),pe=[-75,-49,-23,3,29,55,81];pe.forEach((H,se)=>{U.model(se%2?"poste_trafo":"poste",{x:H,y:.1,z:2.2}),U.lamp(H,7.05,2.4,Math.abs(H)<50)});for(let H=0;H<pe.length-1;H++)for(let[se,we,Ce]of[[11.3,3.3,.02],[11.3,1.1,.02],[7.7,2.2,.03]])te.add(q(pe[H]+.17,se,we),q(pe[H+1]+.17,se,we),.7,Ce,18);te.build(U.scene),U.walker({...F("electricista","#c9402f"),x:-12,z:1.3,t:3}),U.walker({...F("ingeniera","#e7d9c4"),x:16,z:.5,dir:-1,t:6,s:.94}),U.person({...F("obrero","#3f7a5a",b),clip:"habla",x:-5.6,z:.4,ry:1.3,t:3}),U.person({...F("ingeniera","#4f7fb8"),clip:"escucha",x:-4.4,z:.4,ry:-1.4,t:5,s:.94}),U.vehicle("sedan",{x:6,z:8.2,speed:6,tint:"#3c5a86"}),U.vehicle("pickup",{x:-14,z:4.75,dir:-1,speed:5}),U.vehicle("sedan",{x:-30,z:8.2,speed:6,tint:"#b7bcc4"})})},A=new hn(4,4,{type:dn,samples:4}),P=n.domElement,B=new In(-1,1,1,-1,0,1),I=new jn,V=new Lt({depthTest:!1,depthWrite:!1,blending:yi,toneMapped:!1,uniforms:{t:ni(A.texture),uBox:ni(new vt),toneMappingExposure:ni(1.15),uNight:ni(0)},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = vec4( position.xy, 0., 1. ); }",fragmentShader:`varying vec2 u; uniform sampler2D t; uniform vec4 uBox; uniform float uNight;
    #include <tonemapping_pars_fragment>
    void main(){ vec4 p = texture2D( t, uBox.xy + u * uBox.zw ); float a = clamp( p.a, 0., 1. ); vec3 c = AgXToneMapping( max( p.rgb, 0. ) / max( a, 1e-3 ) );
      c = pow( max( c, 0. ), vec3( 1. / 2.2 ) ); c = ( c - .5 ) * mix( 1.34, 1.2, uNight ) + .5 + uNight * vec3( 0., .004, .02 ); float l = dot( c, vec3( .2126, .7152, .0722 ) ); c = pow( clamp( mix( vec3( l ), c, 1.3 ), 0., 1. ), vec3( 2.2 ) );
      gl_FragColor = vec4( c, 1. );
      #include <colorspace_fragment>
      gl_FragColor = vec4( gl_FragColor.rgb * a, a ); }`});I.add(new ut(new qt(2,2),V)),I.children[0].frustumCulled=!1;let X=new ke,G={x:0,to:0};!e&&matchMedia("(hover: hover)").matches&&addEventListener("pointermove",O=>{G.to=O.clientX/innerWidth-.5},{passive:!0});function le(O){let U=O.canvas.getBoundingClientRect(),ee=Math.min(devicePixelRatio||1,a.low?2:a.lite?1.5:2),fe=Math.round(U.width*ee),te=Math.round(U.height*ee);if(!fe||!te)return!1;if(fe===O.w&&te===O.h)return U;O.w=O.canvas.width=fe,O.h=O.canvas.height=te,O.dirty=!0,O.own.uRes.value.set(fe,te),O.own.uMin.value=1.1*ee;let pe=[Math.max(A.width,fe),Math.max(A.height,te)];(pe[0]!==A.width||pe[1]!==A.height)&&A.setSize(...pe);let H=+O.canvas.dataset.span||0;O.view=Math.max(O.H,H*te/fe),O.half=O.view*fe/te/2,O.cam.aspect=fe/te,O.pan=O.half<22&&+O.canvas.dataset.pan||0;let se=O.sun.shadow.camera,we=Math.min(O.half+5,62);return se.left=-we,se.right=we,se.top=24,se.bottom=-16,se.near=1,se.far=110,se.updateProjectionMatrix(),U}function J(O,U){let ee=O.view/2/Math.tan(wp*ti/360),fe=e?0:(U.top+U.height/2)/innerHeight-.5,te=fe*.09+G.x*.1,pe=(O.view/2-O.foot*O.view/O.H)/Math.cos(O.tilt);O.cam.position.set(O.pan+Math.sin(te)*ee,pe+Math.sin(O.tilt)*ee,Math.cos(te)*Math.cos(O.tilt)*ee),O.cam.lookAt(O.pan,pe,0),O.cam.far=ee+60,O.cam.near=Math.max(1,ee-40),O.cam.updateProjectionMatrix(),O.own.uT.value=e?.35:O.t;let H=n.getClearAlpha();n.getClearColor(X),n.setClearColor(0,0),A.viewport.set(0,0,O.w,O.h),A.scissor.set(0,0,O.w,O.h),A.scissorTest=!0,n.shadowMap.needsUpdate=!0,n.setRenderTarget(A),n.clear(),n.render(O.scene,O.cam),n.setRenderTarget(null),V.uniforms.uNight.value=O.night?1:0,O.ctx.clearRect(0,0,O.w,O.h);let se=P.width,we=P.height,Ce=n.getPixelRatio();for(let Te=0;Te<O.h;Te+=we)for(let ze=0;ze<O.w;ze+=se){let rt=Math.min(se,O.w-ze),$e=Math.min(we,O.h-Te);V.uniforms.uBox.value.set(ze/A.width,(O.h-Te-$e)/A.height,rt/A.width,$e/A.height),n.setViewport(0,0,rt/Ce,$e/Ce),n.render(I,B),O.ctx.drawImage(P,0,we-$e,rt,$e,ze,Te,rt,$e)}n.setViewport(0,0,se/Ce,we/Ce),n.setClearColor(X,H),O.live||(O.live=!0,O.canvas.classList.add("is-live"))}let j=new IntersectionObserver(O=>O.forEach(U=>{let ee=u.find(fe=>fe.canvas===U.target);ee.on=U.isIntersecting,ee.dirty=!0}),{rootMargin:"60px 0px"}),Z=async O=>{let U=[],ee=new Map;O.scene.traverse(te=>{te.isMesh&&U.push(te)});for(let te of U){let pe=[te.material.uuid,!!te.isInstancedMesh,!!te.isSkinnedMesh,te.receiveShadow,Object.keys(te.geometry.attributes)].join();ee.has(pe)||ee.set(pe,te)}let fe=[...ee.values()];for(;fe.length;){await t();let te=performance.now(),pe=U.map(se=>se.visible),H=U.map(se=>se.frustumCulled);for(U.forEach(se=>{se.visible=!1});fe.length&&performance.now()-te<7;){let se=fe.shift();se.visible=!0,se.frustumCulled=!1,n.shadowMap.needsUpdate=!0,A.viewport.set(0,0,8,8),n.setRenderTarget(A),n.render(O.scene,O.cam),n.getContext().finish(),se.visible=!1}n.setRenderTarget(null),U.forEach((se,we)=>{se.visible=pe[we],se.frustumCulled=H[we]})}await t()};addEventListener("resize",()=>u.forEach(O=>O.dirty=!0));let Pe=(async()=>{await s.late;let O=Object.keys(C).filter(U=>document.getElementById(U));for(;O.length;){let U=H=>{let se=document.getElementById(H).getBoundingClientRect();return Math.abs(se.top+se.height/2-innerHeight*.6)};O.sort((H,se)=>U(H)-U(se));let ee=O.shift();await t();let fe=C[ee](ee);await t(),le(fe),n.setRenderTarget(A);let te=n.compileAsync(fe.scene,fe.cam);n.setRenderTarget(null),await te,await Z(fe),fe.ticks.forEach(H=>H(0,fe.t));let pe=le(fe);pe&&J(fe,pe),j.observe(fe.canvas)}})(),We=0,re=0,Ae=0,he=a.low;return{list:u,render:J,ready:Pe,draw(O,U){if(O>.024&&O<.2?Ae++:Ae=Math.max(0,Ae-.5),Ae>40&&(he=!0,Ae=0),re+=O,We++,he&&We%2)return;let ee=Math.min(re,.1);re=0,G.x=it(G.x,G.to,1-Math.exp(-ee*3)),n.info.reset();for(let fe of u){if(!fe.on||!ee&&!fe.dirty)continue;let te=le(fe);te&&(fe.t+=ee,fe.dirty=!1,ee&&fe.ticks.forEach(pe=>pe(ee,fe.t)),J(fe,te))}}}}var Si=[{p:[-47,10.5,40],t:[12,9.6,-17],f:39},{p:[-25,4.6,24],t:[-7,4.4,4],f:40},{p:[146.5,6.6,42],t:[151,9,-14],f:47},{p:[357.5,3.2,15.5],t:[373,7.2,-2],f:43},{p:[482.6,1.95,16.35],t:[484.6,1.7,13.6],f:37},{p:[565.5,4.2,5],t:[588.5,8.4,-19],f:47},{p:[693,74,4],t:[660,66.5,-27],f:42}].map(s=>({p:q(...s.p),t:q(...s.t),f:s.f})),Wv=(s,e=.36)=>{let t=i=>i/2-e/(2*Math.PI)*Math.sin(Math.PI*i/e);return(s<e?t(s):s<1-e?e/2+s-e:1-e-t(1-s))/(1-e)},_n=Si.length-1,Ch=new Xi(Si.map(s=>s.p),!1,"centripetal"),qv=s=>s*s*s*(s*(s*6-15)+10),Xv=[1.5,13,16,2.5,5,0],jv=[0,.1,.13,0,.03,0],Kv=Si.slice(1).map((s,e)=>{let t=[0],n=Ch.getPoint(e/_n);for(let i=1;i<=120;i++){let r=Ch.getPoint((e+i/120)/_n);t.push(t[i-1]+n.distanceTo(r)),n=r}return t}),Jv=(s,e)=>{let t=e.clone().sub(s).normalize();return{yaw:Math.atan2(t.x,-t.z),pitch:Math.asin(t.y),far:s.distanceTo(e)}},sl=Si.map(s=>Jv(s.p,s.t)),Tp=s=>Math.atan2(Math.sin(s),Math.cos(s)),Yv=.84,Ap=[0,0,-.135,0,.055,0,0,0];function Rp(s,e){if(s>=_n){let u=Yt(s-_n),h=sl[_n],f=sl[0],d=u<.5,g=dt(0,.42,u)*(1-dt(.58,1,u));return e.pos.copy(d?Si[_n].p:Si[0].p),e.pos.y+=d?7*dt(0,.5,u):11*(1-dt(.5,1,u)),e.yaw=h.yaw+Tp(f.yaw-h.yaw)*qv(u),e.pitch=it(d?h.pitch:f.pitch,Yv,g),e.far=d?h.far:f.far,e.f=it(Si[_n].f,Si[0].f,u),e}let t=Math.min(_n-1,Math.floor(s)),n=s-t,i=Kv[t],r=n*i[120],a=0;for(;a<119&&i[a+1]<r;)a++;Ch.getPoint(Yt((t+(a+(r-i[a])/Math.max(1e-6,i[a+1]-i[a]))/120)/_n),e.pos);let o=Math.sin(Math.PI*n)**2,c=sl[t],l=sl[t+1];return e.pos.y+=Xv[t]*o,e.yaw=c.yaw+Tp(l.yaw-c.yaw)*n,e.pitch=it(c.pitch,l.pitch,n)-jv[t]*o,e.far=it(c.far,l.far,n),e.f=it(Si[t].f,Si[t+1].f,n),e}var Fe=s=>new ke(s),Vn=(s,e,t)=>q(s,e,t).normalize(),ws=[{k:0,dir:Vn(-.84,.56,.08),sunC:Fe("#ffe9c8"),sun:6.2,top:Fe("#1a58b4"),hor:Fe("#a5c6ea"),low:Fe("#6b6f55"),fog:Fe("#b4cde6"),glow:Fe("#1c160c"),dens:32e-5,env:.72,lit:0,wet:0,vol:.07,cloud:.96,star:0,exp:1.16,lift:[0,.002,.01],gain:[1.02,1.01,.99],sat:1.34,con:1.38},{k:2.1,dir:Vn(-.84,.56,.08),sunC:Fe("#fff0d6"),sun:6.3,top:Fe("#1853ae"),hor:Fe("#a2c5ec"),low:Fe("#6b6f55"),fog:Fe("#aecae6"),glow:Fe("#141008"),dens:3e-4,env:.72,lit:0,wet:0,vol:.06,cloud:.96,star:0,exp:1.14,lift:[0,.002,.01],gain:[1.02,1.01,.99],sat:1.34,con:1.38},{k:3,dir:Vn(-.88,.38,.05),sunC:Fe("#ffc684"),sun:5.2,top:Fe("#3a70ba"),hor:Fe("#efcfa8"),low:Fe("#6d5c45"),fog:Fe("#c8bcb2"),glow:Fe("#4a2c10"),dens:45e-5,env:.74,lit:0,wet:0,vol:.55,cloud:.92,star:0,dusk:.2,exp:1.17,lift:[.002,.002,.012],gain:[1.02,1,.97],sat:1.28,con:1.32},{k:3.28,dir:Vn(-.91,.22,.03),sunC:Fe("#ff9e52"),sun:3.9,top:Fe("#2b559f"),hor:Fe("#d9b196"),low:Fe("#4c4746"),fog:Fe("#a39aa6"),glow:Fe("#5c2f14"),dens:5e-4,env:.8,lit:.1,wet:.15,vol:.5,cloud:.92,star:0,dusk:.62,exp:1.16,lift:[.001,.003,.016],gain:[1.02,1,.99],sat:1.28,con:1.3},{k:3.5,dir:Vn(-.93,.1,.02),sunC:Fe("#ff7038"),sun:1.3,top:Fe("#1c3f88"),hor:Fe("#8f8aa6"),low:Fe("#2d3346"),fog:Fe("#646c96"),glow:Fe("#5a2c18"),dens:55e-5,env:.92,lit:.42,wet:.6,vol:.2,cloud:.88,star:.05,dusk:.8,exp:1.15,lift:[0,.004,.02],gain:[1,1,1.01],sat:1.26,con:1.26},{k:3.68,dir:Vn(-.94,.045,.01),sunC:Fe("#ff5a30"),sun:0,top:Fe("#132d70"),hor:Fe("#55689e"),low:Fe("#1e263a"),fog:Fe("#38477c"),glow:Fe("#38202a"),dens:6e-4,env:.98,lit:.74,wet:1,vol:0,cloud:.8,star:.15,dusk:.55,exp:1.16,lift:[0,.005,.026],gain:[.99,1,1.03],sat:1.12,con:1.24},{k:4,dir:Vn(-.94,.03,0),sunC:Fe("#ff5a30"),sun:0,top:Fe("#0d2158"),hor:Fe("#465480"),low:Fe("#1c2130"),fog:Fe("#2a3560"),glow:Fe("#1c1830"),dens:7e-4,env:.98,lit:.98,wet:1,vol:0,cloud:.64,star:.32,dusk:.2,exp:1.18,lift:[0,.004,.03],gain:[.99,.99,1.05],sat:1.06,con:1.2},{k:4.45,dir:Vn(-.9,.03,-.2),sunC:Fe("#ff7a50"),sun:0,top:Fe("#0a1846"),hor:Fe("#364470"),low:Fe("#181d2e"),fog:Fe("#212c54"),glow:Fe("#141a34"),dens:8e-4,env:1.02,lit:1,wet:1,vol:0,cloud:.55,star:.5,dusk:0,exp:1.2,lift:[0,.004,.03],gain:[.99,.99,1.04],sat:1.06,con:1.18},{k:4.46,dir:Vn(.45,.62,.55),sunC:Fe("#9db8ff"),sun:0,top:Fe("#0a1846"),hor:Fe("#364470"),low:Fe("#181d2e"),fog:Fe("#212c54"),glow:Fe("#141a34"),dens:8e-4,env:1.02,lit:1,wet:1,vol:0,cloud:.55,star:.5,dusk:0,exp:1.2,lift:[0,.004,.03],gain:[.99,.99,1.04],sat:1.06,con:1.18},{k:5,dir:Vn(.45,.62,.55),sunC:Fe("#9db8ff"),sun:1,top:Fe("#050d2a"),hor:Fe("#1b2858"),low:Fe("#12162a"),fog:Fe("#121b3e"),glow:Fe("#10183a"),dens:7e-4,env:1.1,lit:1,wet:1,vol:.5,cloud:.5,star:.8,exp:1.24,lift:[0,.005,.034],gain:[.98,.99,1.06],sat:1.12,con:1.16},{k:6,dir:Vn(.42,.6,.6),sunC:Fe("#a9c0ff"),sun:1.05,top:Fe("#030820"),hor:Fe("#101c46"),low:Fe("#0d1124"),fog:Fe("#0b1434"),glow:Fe("#0c1434"),dens:5e-4,env:.95,lit:1,wet:1,vol:.35,cloud:.46,star:1,exp:1.28,lift:[0,.005,.034],gain:[.98,.99,1.06],sat:1.12,con:1.16},{k:6.36,dir:Vn(.42,.6,.6),sunC:Fe("#a9c0ff"),sun:0,top:Fe("#0a1a4c"),hor:Fe("#3a4a86"),low:Fe("#1a2036"),fog:Fe("#2a3768"),glow:Fe("#1a1c34"),dens:5e-4,env:.95,lit:.8,wet:0,vol:0,cloud:.7,star:.7,exp:1.24,lift:[0,.005,.034],gain:[.98,.99,1.06],sat:1.12,con:1.16},{k:6.361,dir:Vn(-.84,.3,-.45),sunC:Fe("#ffb27a"),sun:0,top:Fe("#0a1a4c"),hor:Fe("#3a4a86"),low:Fe("#1a2036"),fog:Fe("#2a3768"),glow:Fe("#1a1c34"),dens:5e-4,env:.95,lit:.8,wet:0,vol:0,cloud:.7,star:.7,exp:1.24,lift:[0,.005,.034],gain:[.98,.99,1.06],sat:1.12,con:1.16},{k:6.56,dir:Vn(-.84,.42,-.2),sunC:Fe("#ffc48e"),sun:3,top:Fe("#5b86c0"),hor:Fe("#f3c4a4"),low:Fe("#5a5148"),fog:Fe("#b8a8a8"),glow:Fe("#3a2010"),dens:5e-4,env:.8,lit:0,wet:0,vol:.1,cloud:.92,star:0,exp:1.18,lift:[0,.003,.014],gain:[1.02,1,.98],sat:1.02,con:1.16}];ws.push({...ws[0],k:7});ws.forEach(s=>s.dusk??=0);var Zv=Fe("#ff8a4a"),$v=s=>{try{let e=s.getExtension("WEBGL_debug_renderer_info");return String(s.getParameter(e?e.UNMASKED_RENDERER_WEBGL:s.RENDERER))}catch{return""}},Qv=s=>/SwiftShader|llvmpipe|softpipe|Basic Render|Software/i.test(s)?"cpu":/Vega \d+ Graphics|\bMX ?\d{3}|GeForce (GT )?\d{3}M|GeForce GT /i.test(s)?"modest":/NVIDIA|GeForce|Quadro|Radeon (RX|Pro|R9|VII)|Arc(\(TM\))? [AB]\d{3}|Apple (M\d|GPU)/i.test(s)?"dedicated":"modest",is=s=>performance.mark("3d "+s);async function YM(s,e,t){is("inicio");let n=matchMedia("(pointer: coarse)").matches||Math.min(innerWidth,screen.width)<760,i=new Oc({canvas:s,alpha:!0,antialias:!1,powerPreference:"high-performance",stencil:!1}),r=i.getContext(),a=$v(r),o=Qv(a);if(o==="cpu")throw i.dispose(),i.forceContextLoss(),new Error("Sin aceleraci\xF3n gr\xE1fica: "+a);let c=n?{low:!0,lite:!0,msaa:4,dpr:1.15,shadow:1024,mirror:.3,plants:.45,grass:9e3}:o==="dedicated"?{low:!1,lite:!1,msaa:4,dpr:1.5,shadow:3072,mirror:.5,plants:1,grass:8e4}:{low:!1,lite:!0,msaa:2,dpr:1,shadow:1024,mirror:.35,plants:.8,grass:26e3};i.shadowMap.enabled=!0,i.shadowMap.type=qs,i.toneMapping=oi,i.info.autoReset=!1,i.shadowMap.autoUpdate=!1;let l=()=>globalThis.scheduler?.yield?scheduler.yield():new Promise(K=>setTimeout(K)),u=sp(i,c,t),h=K=>({value:K}),f={lamps:[],beacons:[],reflective:[],grass:[],view:{frame:0,eye:q(0,0,0),focal:1e3,px:c.lite?.9:.55,mirror:null,mirrorScale:c.mirror},t:h(0),lit:h(0),wet:h(0),sunDir:h(q(0,1,0)),sunCol:h(Fe("#fff")),amb:h(Fe("#fff")),mirror:{tMirror:h(null),uMirror:h(0),uMM:h(new Ke)},path:[...Array(420)].map((K,_e)=>Rp(_e/420*_n,{pos:q(0,0,0)}).pos.clone()),tip:[11.05,19.2],bucket:[4.8,0,8.1],board:{p:[6,3,4],r:[0,0,0]},wire:{uRes:h(new Je),uT:h(0),uMin:h(1.2),uWire:h(Fe("#2a2d31")),uSky:h(Fe("#8fa3b8")),uPulse:h(Fe("#2f7dff")),uPower:h(6)}};f.view.sunC=f.sunCol,f.view.amb=f.amb;let d=await _p(u,f,c,l);is("escena");let g=new jn;g.add(d.root);let v=new tn(40,1,.25,2600),m=new tn;v.layers.enable(1),f.view.mirror=m;let p=new Vc("#fff",3);p.castShadow=!0,p.shadow.mapSize.set(c.shadow,c.shadow),p.shadow.bias=-35e-5,p.shadow.normalBias=.045,p.shadow.radius=2.4,g.add(p);let x=new tn,y=p.shadow.updateMatrices.bind(p.shadow),_=q(0,0,0);x.near=.3,p.shadow.updateMatrices=(K,_e)=>{_e===v&&(x.fov=We?74:54,x.aspect=v.aspect*1.32,x.far=c.low?95:c.lite?125:175,x.updateProjectionMatrix(),x.matrixWorld.copy(_e.matrixWorld),x.matrixWorldInverse.copy(_e.matrixWorldInverse),p.shadow.camera.far=x.far),y(K,_e===v?x:_e)};let S=yp(i,u.T.ruido,u.T.nubes);g.add(S.mesh),S.mesh.layers.enable(2),g.traverse(K=>{K.isMesh&&!K.layers.isEnabled(1)&&!K.userData.noMirror&&K.layers.enable(2),K.isLight&&K.layers.enableAll()});let w=Sp(i,c),b=new Vs("#ffdcb0",0,22,.6,.85,1.8);b.position.set(480.9,6.4,19.4),b.target.position.set(484.4,1.3,13.6),b.castShadow=!0,b.shadow.mapSize.set(2048,2048),b.shadow.bias=-9e-4,b.shadow.normalBias=.03,b.shadow.camera.near=.5,b.shadow.radius=2.2,g.add(b,b.target);let T=q(578.5,4.2,-11.5),F=[[[578.5,4.2,-11.5],[586,5,-20],"#fff0d8",1250,.85,.8],[[582,7,4],[596,5,-12],"#ffe9cc",1500,.7,.9],[[668,29,-12],[664,60,-24],"#cfdcff",5200,.42,.9]];F.forEach(([K,_e,De,,me,Ne],Xe)=>{let xe=q(..._e).sub(q(...K)).normalize(),ft=Fe(De);di.foco.set([...K,0,xe.x,xe.y,xe.z,Math.cos(me),ft.r,ft.g,ft.b,Math.cos(me*(1-Ne))],Xe*12)});let A=((K,_e)=>new Lt({transparent:!0,depthWrite:!1,blending:Jn,side:jt,uniforms:{uC:h(Fe(K)),uK:h(0),uLit:f.lit},vertexShader:"varying vec2 vUv; varying vec3 n, v; void main(){ vUv = uv; vec4 p = modelViewMatrix * vec4( position, 1. ); n = normalize( normalMatrix * normal ); v = normalize( -p.xyz ); gl_Position = projectionMatrix * p; }",fragmentShader:`varying vec2 vUv; varying vec3 n, v; uniform vec3 uC; uniform float uK; void main(){ float f = pow( clamp( abs( dot( normalize( n ), normalize( v ) ) ), 0., 1. ), 2.4 ); gl_FragColor = vec4( uC * uK * f * ${_e}, 1. ); }`}))("#ffcf94","pow( max( vUv.y, 0. ), 2.2 ) * .55"),P=new Ai(.16,3.3,7.2,28,1,!0).translate(0,-3.6,0),B=new pn(P,A,f.lamps.length);A.vertexShader=A.vertexShader.replace("modelViewMatrix * vec4","modelViewMatrix * instanceMatrix * vec4").replace("varying vec2 vUv;",`uniform float uLit; varying float vOn; ${Gr} varying vec2 vUv;`).replace("vUv = uv;","vUv = uv; vOn = townOn( instanceMatrix[3].x, uLit );"),A.fragmentShader=A.fragmentShader.replace("varying vec2 vUv;","varying vec2 vUv; varying float vOn;").replace("uC * uK","uC * uK * vOn"),f.lamps.forEach((K,_e)=>B.setMatrixAt(_e,new Ke().makeTranslation(K.x,K.y-.06,K.z))),B.frustumCulled=!1,B.renderOrder=4,g.add(B);let I=f.beacons.map((K,_e)=>{let De=new ut(new ba(_e===1?.5:.11,_e===1?.4:.16,6,16),new Rt({color:"#5a0806",roughness:.2,emissive:"#ff2a12",emissiveIntensity:0}));return De.position.copy(K),g.add(De),De}),{from:V,to:X}=d.link,G=X.clone().sub(V),le=G.length(),J=new ut(new Ai(1.1,.3,le,40,1,!0).rotateX(Math.PI/2).translate(0,0,le/2),new Lt({transparent:!0,depthWrite:!1,blending:Jn,side:jt,uniforms:{uT:f.t,uK:h(0)},vertexShader:"varying float z; varying vec3 n, v; void main(){ z = position.z; vec4 p = modelViewMatrix * vec4( position, 1. ); n = normalize( normalMatrix * normal ); v = normalize( -p.xyz ); gl_Position = projectionMatrix * p; }",fragmentShader:"varying float z; varying vec3 n, v; uniform float uT, uK; void main(){ float f = pow( abs( dot( normalize( n ), normalize( v ) ) ), 3. ), a = fract( z / 44. - uT * .5 ), pk = pow( smoothstep( .35, .985, a ), 4. ) * smoothstep( 1., .985, a ), wv = .6 + .4 * sin( z * 1.1 - uT * 9. ); float e = smoothstep( 0., 3., z ); gl_FragColor = vec4( vec3( .16, .42, 1.6 ) * f * e * uK * ( .05 * wv + pk * 1.3 ) + vec3( .8, .95, 1.2 ) * pk * pow( f, 4. ) * uK * 3., 1. ); }"}));J.position.copy(V),J.lookAt(X),J.frustumCulled=!1,J.renderOrder=5,g.add(J),g.traverse(K=>{K.isLight&&K.layers.enableAll()});let j=0,Z=0,Pe=Math.min(Math.max(1,devicePixelRatio),c.dpr),We=!1,re=new hn(4,4,{type:dn,samples:0,generateMipmaps:!0,minFilter:Ln});f.mirror.tMirror.value=re.texture;function Ae(){let K=s.getBoundingClientRect();if(Math.abs(K.width-j)<1&&Math.abs(K.height-Z)<1||(j=K.width,Z=K.height,!j||!Z))return;i.setPixelRatio(Pe),i.setSize(j,Z,!1);let _e=i.getDrawingBufferSize(f.wire.uRes.value);f.wire.uMin.value=.95*Pe,w.size(_e.x,_e.y),re.setSize(Math.round(_e.x*c.mirror),Math.round(_e.y*c.mirror)),We=j/Z<.95,v.aspect=j/Z}let he=new Xn,O=new vt,U=new vt,ee=q(),fe=q();function te(K,_e){m.position.set(v.position.x,2*K-v.position.y,v.position.z),v.getWorldDirection(ee),ee.y*=-1,m.layers.set(2),_e&&m.layers.enable(3),fe.set(0,1,0).applyQuaternion(v.quaternion),fe.y*=-1,m.up.copy(fe),m.lookAt(ee.add(m.position)),m.near=v.near,m.far=v.far,m.updateMatrixWorld(),m.projectionMatrix.copy(v.projectionMatrix),f.mirror.uMM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(m.projectionMatrix).multiply(m.matrixWorldInverse),he.setComponents(0,1,0,-K-.01).applyMatrix4(m.matrixWorldInverse),O.set(he.normal.x,he.normal.y,he.normal.z,he.constant);let De=m.projectionMatrix.elements;U.set((Math.sign(O.x)+De[8])/De[0],(Math.sign(O.y)+De[9])/De[5],-1,(1+De[10])/De[14]),O.multiplyScalar(2/O.dot(U)),De[2]=O.x,De[6]=O.y,De[10]=O.z+1,De[14]=O.w,m.projectionMatrixInverse.copy(m.projectionMatrix).invert(),f.reflective.forEach(me=>me.visible=!1),i.setRenderTarget(re),i.clear(),i.render(g,m),f.reflective.forEach(me=>me.visible=!0)}let pe=q(),H=q(),se=q(),we=q(),Ce={pos:q(0,0,0)},Te={x:0,y:0,tx:0,ty:0},ze=q(),rt=null,$e=!1,pt=0,Ct=-1,Kt=-1,z=!1;!e&&matchMedia("(hover: hover)").matches&&addEventListener("pointermove",K=>{Te.tx=K.clientX/innerWidth*2-1,Te.ty=K.clientY/innerHeight*2-1},{passive:!0});function Ht(K){let _e=0;for(;_e<ws.length-2&&K>ws[_e+1].k;)_e++;let De=ws[_e],me=ws[_e+1],Ne=Yt((K-De.k)/(me.k-De.k)),Xe=L=>it(De[L],me[L],Ne),xe=(L,ie)=>ie.copy(De[L]).lerp(me[L],Ne),ft=Xe("lit"),kt=f.sunDir.value.copy(De.dir).lerp(me.dir,Ne).normalize(),Qt=S.U;return _.dot(kt)<.99999&&_.copy(kt),p.position.copy(_),xe("sunC",p.color),p.intensity=Xe("sun"),f.sunCol.value.copy(p.color).multiplyScalar(p.intensity),f.amb.value.copy(Dt.copy(De.hor).lerp(me.hor,Ne)).lerp(Oe.copy(De.top).lerp(me.top,Ne),.45).multiplyScalar(Xe("env")*.85),xe("top",Qt.uTop.value),xe("hor",Qt.uHor.value).multiplyScalar(1.12),xe("low",Qt.uLow.value),Qt.uDusk.value.copy(Zv).multiplyScalar(Xe("dusk")),Qt.uSun.value.copy(p.color).multiplyScalar(Yt(p.intensity/4)*(1-.8*dt(4.45,5,K)*(1-dt(6.3,6.36,K)))),Qt.uDir.value.copy(kt),Qt.uDisc.value=K>4.46&&K<6.36?.12:1,Qt.uStar.value=Xe("star"),Qt.uCloud.value=Xe("cloud"),{A:De,B:me,k:Ne,n:Xe,col:xe,lit:ft,dir:kt,S:Qt}}function St(K,_e,De){if(Ae(),!j||!Z)return;i.info.reset();let me=Math.min(_n,Math.floor(K)),Ne=K-me,Xe=me===_n?_n+Ne:me+(Ne<=0?0:Wv(Ne)),xe=Xe>_n+.5?0:Math.min(_n,Xe);Rp(Xe,Ce),pe.copy(Ce.pos),We&&(Ce.yaw+=it(Ap[me],Ap[me+1],Xe-me));let ft=Ce.far,kt=me===_n&&Ne>0?0:1;Te.x=it(Te.x,Te.tx,1-Math.exp(-De*3)),Te.y=it(Te.y,Te.ty,1-Math.exp(-De*3)),se.set(Math.sin(Ce.yaw)*Math.cos(Ce.pitch),Math.sin(Ce.pitch),-Math.cos(Ce.yaw)*Math.cos(Ce.pitch)),H.copy(pe).addScaledVector(se,ft);let Qt=ft*.022;e||(pe.x+=Math.sin(_e*.23)*ft*.009*kt,pe.y+=Math.sin(_e*.17+1)*ft*.004*kt),pe.x+=Te.x*Qt,pe.y-=Te.y*Qt*.5,We&&pe.addScaledVector(se,-.12*ft*(kt||1)),pe.y=Math.max(pe.y,Gn(pe.x,pe.z)+1.5),v.position.copy(pe),v.lookAt(kt?H:we.copy(pe).add(se)),We?v.setViewOffset(j,Z,0,Z*(.17+.09*(1-Yt(xe))),j,Z):v.setViewOffset(j,Z,-j*Yt((j-700)/5200,.04,.12),0,j,Z),v.fov=We?Math.min(66,Ce.f*1.42):Ce.f,v.updateProjectionMatrix(),v.updateMatrixWorld(),f.view.frame++,f.view.eye.copy(pe),f.view.focal=v.projectionMatrix.elements[5]*Z*Pe/2;for(let mt of f.grass)mt.mesh.visible=Math.hypot(mt.x-pe.x,mt.z-pe.z)-mt.r<(c.lite?70:130);rt=Xe;let{A:L,B:ie,k:be,n:Me,col:Le,lit:ge,dir:lt,S:at}=Ht(Xe);at.uT.value=_e,S.mesh.position.copy(pe);{let mt=0;for(;mt<ae.length-2&&Xe>ae[mt+1][0];)mt++;let E=Yt((Xe-ae[mt][0])/(ae[mt+1][0]-ae[mt][0])),k=mt+E;Math.abs(k-Ct)>.012&&(g.environment=S.blend(ae[mt][1],ae[mt+1][1],E),Ct=k),g.environmentIntensity=Me("env")}f.t.value=e?3:_e,f.lit.value=ge,f.wet.value=Me("wet");let He=dt(.3,.85,ge),Ye=mt=>jf(mt.x,ge);d.M.luz.emissiveIntensity=9*(1-.75*dt(4.8,5.6,xe)),f.face.emissiveIntensity=.05+He*.22,f.wire.uT.value=e?.35:_e,f.wire.uPower.value=it(10,7,He),f.wire.uWire.value.set("#25282c").lerp(Dt.set("#12161f"),He),f.wire.uSky.value.copy(at.uHor.value).multiplyScalar(.6),p.shadow.intensity=1,p.shadow.autoUpdate=p.intensity>.01;{let mt=dt(3.4,3.85,xe)*(1-dt(4.3,4.6,xe)),E=dt(4.3,4.7,xe)*(1-dt(5.6,5.9,xe)),k=dt(5.1,5.75,xe);b.intensity=235*mt*He,b.shadow.autoUpdate=mt>0,[E,E,k].forEach((oe,Y)=>di.foco[Y*12+3]=F[Y][3]*oe*He),di.state[3]=xe>4.3?1:0}ze.copy(pe).lerp(H,.55),di.state[0]=xe>2.9?ge:0,di.state[1]=290,di.state[2]=26,A.uniforms.uK.value=.085*(1-dt(4.6,5.2,xe)),B.visible=ge>.1;let Qe=e?1:.3+.7*Math.pow(.5+.5*Math.sin(_e*2.1),3);I.forEach(mt=>{mt.material.emissiveIntensity=(.15+He*14)*Qe});let et=dt(5.1,5.8,xe)*(1-dt(6,6.3,Xe));J.material.uniforms.uK.value=et,J.visible=et>.01,d.zone(xe),d.drive.update(xe,De,e),d.cars(xe,e?0:De),d.sparks(xe,e),d.crew.update(e?0:De,v),e||d.wind(_e);let ht=w.light,Fn=[...f.lamps.map(mt=>({q:mt,c:[1,.72,.42],k:.017*Ye(mt)})),{q:T,c:[1,.9,.74],k:.025},...f.beacons.map((mt,E)=>({q:mt,c:[1,.1,.05],k:(E===1?.03:.007)*Qe}))].map(mt=>({...mt,e:mt.q.distanceTo(ze)})).sort((mt,E)=>mt.e-E.e);for(let mt=0;mt<w.LAMPS;mt++){let E=Fn[mt];E&&ge>.06?(ht.uLamp.value[mt].set(E.q.x,E.q.y,E.q.z,E.k*(E.c[0]===1&&E.c[1]===.72?1:He)*(E.c[1]>.5&&E.k>.02?1-.85*dt(4.7,5.4,xe):1)),ht.uLampC.value[mt].set(...E.c)):ht.uLamp.value[mt].w=0}ht.uSunDir.value.copy(lt),ht.uSunCol.value.copy(f.sunCol.value),ht.uVol.value=Me("vol"),ht.uFar.value=Math.min(p.shadow.camera.far*.95,190),ht.uT.value=e?0:_e,ht.uAO.value=1;let Et=w.mix;Le("fog",Et.uFog.value),Le("glow",Et.uGlow.value),Et.uDens.value=Me("dens");let ot=w.out;ot.toneMappingExposure.value=Me("exp"),ot.uLift.value.fromArray(L.lift).lerp(Gt.fromArray(ie.lift),be),ot.uGain.value.fromArray(L.gain).lerp(Gt.fromArray(ie.gain),be),ot.uSat.value=Me("sat"),ot.uCon.value=Me("con"),ot.uT.value=e?0:_e,ot.uPx.value.set(1/f.wire.uRes.value.x,1/f.wire.uRes.value.y),ot.uSharp.value=Yt((devicePixelRatio-Pe)*.9,0,.75),ot.uBloom.value=it(.2,.2,He);let zt=xe>1.1&&xe<2.95,yn=f.wet.value;f.mirror.uMirror.value=0,pt++;let sn=Math.abs(Xe-Kt)>2e-4;Kt=Xe,z&&!$e&&(zt||yn>.02&&xe<5.4)&&((!c.lite||sn||pt%2===1)&&te(zt?Xc:Ue+.06,zt),f.mirror.uMirror.value=zt?dt(1.1,1.3,xe)*(1-dt(2.75,2.95,xe)):1),i.shadowMap.needsUpdate=!z||pt%(c.lite?sn?2:4:1)===0,w.render(g,v,p),z=!0}let Dt=new ke,Oe=new ke,Gt=q(),ae=[],Ve=K=>{Ht(K),ae.push([K,S.bake()])},R=K=>{Ht(K);let _e=S.bake();return rt!==null&&Ht(rt),_e};Ve(0),await l(),Ve(2.3),await l(),is("cielos"),await u.early,is("texturas"),await xh(i,u.T,l),is("subidas");let M=new Set,W=async(K,_e=l)=>{g.environment||=ae[0][1];let De=[],me=performance.now();for(let Ne of K){let Xe=Ne.material.uuid+!!Ne.isInstancedMesh+!!Ne.instanceColor+Ne.receiveShadow;M.has(Xe)||(M.add(Xe),i.setRenderTarget(w.target),De.push(i.compileAsync(Ne,v,g)),i.setRenderTarget(null),performance.now()-me>7&&(await _e(),me=performance.now()))}await Promise.all(De)},ye=()=>{let K=[];return g.traverse(_e=>{_e.isMesh&&K.push(_e)}),K},de=K=>{for(;K;K=K.parent)if(!K.visible)return!1;return!0},Re=new hn(4,4,{type:dn,samples:c.msaa}),Ie=K=>{let _e=ye(),De=_e.map(xe=>[xe.visible,xe.frustumCulled]),me=new Set(K),Ne=[];for(let xe of K)for(let ft=xe.parent;ft;ft=ft.parent)ft.visible||(Ne.push(ft),ft.visible=!0);_e.forEach(xe=>{xe.visible=me.has(xe),xe.frustumCulled=!1});let Xe=i.shadowMap.needsUpdate;i.shadowMap.needsUpdate=!1,i.setRenderTarget(Re),i.render(g,v),i.setRenderTarget(null),i.shadowMap.needsUpdate=Xe,Ne.forEach(xe=>xe.visible=!1),_e.forEach((xe,ft)=>{[xe.visible,xe.frustumCulled]=De[ft]})},ce=null,ue=async()=>{Ht(0),d.zone(0),d.drive.update(1.1,.016,e);let K=ye().filter(de),_e=Promise.all(w.compile());ce=new Set(K),await W(K),await _e,is("compilado"),St(0,0,.016),is("primer cuadro"),await l();for(let De of[1.5,1,.5,0,0])St(De,0,.016),await l();z=!1,St(0,0,.016),St(0,0,.016),is("listo")},Ee=0,D=()=>new Promise(K=>requestAnimationFrame(()=>setTimeout(K))),Q=async()=>{let K=ye(),_e=c.low?4:6;K.sort((De,me)=>ce.has(me)-ce.has(De)),await W(K,D);for(let De=0;De<K.length;De+=_e)De%(_e*4)===0&&ce.has(K[De])===!1&&(Ee=1),Ie(K.slice(De,De+_e)),await D();Ee=1,await u.late,await xh(i,u.T,D),Ee=2;for(let De of[2.7,3,3.14,3.28,3.4,3.5,3.6,3.68,3.8,4,4.2,4.46,4.75,5.1,6,6.36,6.46,6.56,7])await D(),Ve(De),rt!==null&&Ht(rt);rp(u.T),Ee=_n+1,is("completo")},ne=0,Se=0;return{draw:St,pace:K=>{if(Ee<=_n||Se<150){Se++;return}K>.036&&K<.2?ne++:ne=Math.max(0,ne-.5),!(ne<50)&&(ne=0,Pe>.8?(Pe=Math.max(.75,Pe-.12),j=0):$e||($e=!0,v.layers.disable(1),p.shadow.mapSize.set(1024,1024),p.shadow.map?.dispose(),p.shadow.map=null))},envs:ae,bakeAt:R,late:u.late,read:d.read,tier:c,gpu:a,kind:o,prepare:ue,finish:Q,get open(){return Ee},SHOTS:Si,renderer:i,scene:g,cam:v,U:f,world:d,DAY:ws,info:()=>i.info.render,size:()=>[j,Z,Pe,$e],setScale:K=>{Pe=K,j=0,$e=!1,v.layers.enable(1)}}}export{Si as SHOTS,Rp as fly,Qv as gpuKind,Vv as makeMinis,YM as startLine};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
