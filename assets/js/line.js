var xd=0,Hl=1,bd=2;var qs=1,vd=2,Pr=3,Ii=0,En=1,Kt=2,yi=0,xs=1,Jn=2,Gl=3,Vl=4,_d=5;var Xs=100,yd=101,Md=102,Sd=103,wd=104,Ed=200,Td=201,Ad=202,Rd=203,Wl=204,ql=205,Cd=206,Pd=207,Id=208,Ld=209,Dd=210,Fd=211,Nd=212,Ud=213,Od=214,yo=0,Mo=1,So=2,mr=3,wo=4,Eo=5,To=6,Ao=7,Xl=0,Bd=1,kd=2,oi=0,jl=1,Kl=2,Jl=3,Yl=4,Zl=5,$l=6,Ql=7,Ll="attached",zd="detached",eu=300,js=301,Ir=302,Xo=303,jo=304,bi=1e3,si=1001,gr=1002,an=1003,Ko=1004;var Ks=1005;var rn=1006,Lr=1007;var Ln=1008;var zn=1009,tu=1010,nu=1011,Dr=1012,Jo=1013,Yn=1014,Zn=1015,dn=1016,Yo=1017,Zo=1018,Js=1020,iu=35902,su=35899,ru=1021,au=1022,ci=1023,Wi=1026,$i=1027,$o=1028,Qo=1029,bs=1030,ec=1031;var tc=1033,Aa=33776,Ra=33777,Ca=33778,Pa=33779,nc=35840,ic=35841,sc=35842,rc=35843,ac=36196,oc=37492,cc=37496,lc=37488,uc=37489,Ia=37490,hc=37491,dc=37808,fc=37809,pc=37810,mc=37811,gc=37812,xc=37813,bc=37814,vc=37815,_c=37816,yc=37817,Mc=37818,Sc=37819,wc=37820,Ec=37821,Tc=36492,Ac=36494,Rc=36495,Cc=36283,Pc=36284,La=36285,Ic=36286,Hd=2200,Gd=2201,Vd=2202,Fs=2300,Ns=2301,vo=2302,Dl=2303,Is=2400,Ls=2401,ia=2402,Lc=2500,Wd=2501,ou=0,Da=1,Fr=2,qd=3200;var Dc=0,Xd=1,Qi="",$t="srgb",On="srgb-linear",sa="linear",zt="srgb";var _o=7680;var jd=519,Kd=512,Jd=513,Yd=514,cu=515,Zd=516,$d=517,lu=518,uu=519,hu=35044;var du="300 es",ri=2e3,ds=2001;function Cp(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Pp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function xr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Qd(){let s=xr("canvas");return s.style.display="block",s}var Ch={},br=null;function ra(...s){let e="THREE."+s.shift();br?br("log",e,...s):console.log(e,...s)}function ef(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ct(...s){s=ef(s);let e="THREE."+s.shift();if(br)br("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function gt(...s){s=ef(s);let e="THREE."+s.shift();if(br)br("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Ds(...s){let e=s.join(" ");e in Ch||(Ch[e]=!0,ct(...s))}function tf(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var nf={[yo]:yo,[So]:To,[wo]:wo,[mr]:Eo,[Mo]:Mo,[To]:So,[Ao]:Ao,[Eo]:mr},vi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ph=1234567,ta=Math.PI/180,Us=180/Math.PI;function Li(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Cn[s&255]+Cn[s>>8&255]+Cn[s>>16&255]+Cn[s>>24&255]+"-"+Cn[e&255]+Cn[e>>8&255]+"-"+Cn[e>>16&15|64]+Cn[e>>24&255]+"-"+Cn[t&63|128]+Cn[t>>8&255]+"-"+Cn[t>>16&255]+Cn[t>>24&255]+Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]).toLowerCase()}function Et(s,e,t){return Math.max(e,Math.min(t,s))}function fu(s,e){return(s%e+e)%e}function Ip(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Lp(s,e,t){return s!==e?(t-s)/(e-s):0}function na(s,e,t){return(1-t)*s+t*e}function Dp(s,e,t,n){return na(s,e,1-Math.exp(-t*n))}function Fp(s,e=1){return e-Math.abs(fu(s,e*2)-e)}function Np(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Up(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Op(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Bp(s,e){return s+Math.random()*(e-s)}function kp(s){return s*(.5-Math.random())}function zp(s){s!==void 0&&(Ph=s);let e=Ph+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Hp(s){return s*ta}function Gp(s){return s*Us}function Vp(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Wp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function pu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function qp(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":s.set(o*u,c*h,c*f,o*l);break;case"YZY":s.set(c*f,o*u,c*h,o*l);break;case"ZXZ":s.set(c*h,c*f,o*u,o*l);break;case"XZX":s.set(o*u,c*g,c*d,o*l);break;case"YXY":s.set(c*d,o*u,c*g,o*l);break;case"ZYZ":s.set(c*g,c*d,o*u,o*l);break;default:ct("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Fc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function mu(s,e){if(e.constructor===Float32Array)return s;let t=Fc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function gu(s,e){if(e.constructor===Float32Array)return s;let t=Fc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var Nr={DEG2RAD:ta,RAD2DEG:Us,generateUUID:Li,clamp:Et,euclideanModulo:fu,mapLinear:Ip,inverseLerp:Lp,lerp:na,damp:Dp,pingpong:Fp,smoothstep:Np,smootherstep:Up,randInt:Op,randFloat:Bp,randFloatSpread:kp,seededRandom:zp,degToRad:Hp,radToDeg:Gp,isPowerOfTwo:Vp,ceilPowerOfTwo:Wp,floorPowerOfTwo:pu,setQuaternionFromProperEuler:qp,normalize:gu,denormalize:mu},Ze=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Bt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let c=n[i+0],l=n[i+1],u=n[i+2],h=n[i+3],f=r[a+0],d=r[a+1],g=r[a+2],v=r[a+3];if(h!==v||c!==f||l!==d||u!==g){let m=c*f+l*d+u*g+h*v;m<0&&(f=-f,d=-d,g=-g,v=-v,m=-m);let p=1-o;if(m<.9995){let x=Math.acos(m),y=Math.sin(x);p=Math.sin(p*x)/y,o=Math.sin(o*x)/y,c=c*p+f*o,l=l*p+d*o,u=u*p+g*o,h=h*p+v*o}else{c=c*p+f*o,l=l*p+d*o,u=u*p+g*o,h=h*p+v*o;let x=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=x,l*=x,u*=x,h*=x}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],c=n[i+1],l=n[i+2],u=n[i+3],h=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+u*h+c*d-l*f,e[t+1]=c*g+u*f+l*h-o*d,e[t+2]=l*g+u*d+o*f-c*h,e[t+3]=u*g-o*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(i/2),h=o(r/2),f=c(n/2),d=c(i/2),g=c(r/2);switch(a){case"XYZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"YZX":this._x=f*u*h+l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h-f*d*g;break;case"XZY":this._x=f*u*h-l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h+f*d*g;break;default:ct("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+o+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(a-i)*d}else if(n>o&&n>h){let d=2*Math.sqrt(1+n-o-h);this._w=(u-c)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+l)/d}else if(o>h){let d=2*Math.sqrt(1+o-n-h);this._w=(r-l)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-n-o);this._w=(a-i)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+i*l-r*c,this._y=i*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-i*o,this._w=a*u-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ih.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ih.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),u=2*(o*t-r*i),h=2*(r*n-a*t);return this.x=t+c*l+a*h-o*u,this.y=n+c*u+o*l-r*h,this.z=i+c*h+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return rl.copy(this).projectOnVector(e),this.sub(rl)}reflect(e){return this.sub(rl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rl=new F,Ih=new Bt,bt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l)}set(e,t,n,i,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=i,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],v=i[0],m=i[3],p=i[6],x=i[1],y=i[4],_=i[7],M=i[2],S=i[5],b=i[8];return r[0]=a*v+o*x+c*M,r[3]=a*m+o*y+c*S,r[6]=a*p+o*_+c*b,r[1]=l*v+u*x+h*M,r[4]=l*m+u*y+h*S,r[7]=l*p+u*_+h*b,r[2]=f*v+d*x+g*M,r[5]=f*m+d*y+g*S,r[8]=f*p+d*_+g*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*r*u+n*o*c+i*r*l-i*a*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,f=o*c-u*r,d=l*r-a*c,g=t*h+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=h*v,e[1]=(i*l-u*n)*v,e[2]=(o*n-i*a)*v,e[3]=f*v,e[4]=(u*t-i*c)*v,e[5]=(i*r-o*t)*v,e[6]=d*v,e[7]=(n*c-l*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Ds("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(al.makeScale(e,t)),this}rotate(e){return Ds("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(al.makeRotation(-e)),this}translate(e,t){return Ds("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(al.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},al=new bt,Lh=new bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dh=new bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xp(){let s={enabled:!0,workingColorSpace:On,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===zt&&(i.r=Vi(i.r),i.g=Vi(i.g),i.b=Vi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===zt&&(i.r=pr(i.r),i.g=pr(i.g),i.b=pr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Qi?sa:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[On]:{primaries:e,whitePoint:n,transfer:sa,toXYZ:Lh,fromXYZ:Dh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:$t},outputColorSpaceConfig:{drawingBufferColorSpace:$t}},[$t]:{primaries:e,whitePoint:n,transfer:zt,toXYZ:Lh,fromXYZ:Dh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:$t}}}),s}var At=Xp();function Vi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function pr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var er,Ro=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{er===void 0&&(er=xr("canvas")),er.width=e.width,er.height=e.height;let i=er.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=er}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Vi(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Vi(t[n]/255)*255):t[n]=Vi(t[n]);return{data:t,width:e.width,height:e.height}}else return ct("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},jp=0,vr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=Li(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(ol(i[a].image)):r.push(ol(i[a]))}else r=ol(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function ol(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ro.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ct("Texture: Unable to serialize Texture."),{})}var Kp=0,cl=new F,on=class s extends vi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=si,i=si,r=rn,a=Ln,o=ci,c=zn,l=s.DEFAULT_ANISOTROPY,u=Qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=Li(),this.name="",this.source=new vr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ze(0,0),this.repeat=new Ze(1,1),this.center=new Ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new bt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(cl).x}get height(){return this.source.getSize(cl).y}get depth(){return this.source.getSize(cl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ct(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){ct(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==eu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case bi:e.x=e.x-Math.floor(e.x);break;case si:e.x=e.x<0?0:1;break;case gr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case bi:e.y=e.y-Math.floor(e.y);break;case si:e.y=e.y<0?0:1;break;case gr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=eu;on.DEFAULT_ANISOTROPY=1;var _t=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,_=(d+1)/2,M=(p+1)/2,S=(u+f)/4,b=(h+v)/4,T=(g+m)/4;return y>_&&y>M?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=S/n,r=b/n):_>M?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=S/i,r=T/i):M<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(M),n=b/r,i=T/r),this.set(n,i,r,t),this}let x=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(h-v)/x,this.z=(f-u)/x,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this.w=Et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this.w=Et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Co=class extends vi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new on({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:rn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new vr(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends Co{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},aa=class extends on{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=an,this.minFilter=an,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Po=class extends on{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=an,this.minFilter=an,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ye=class s{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,a,o,c,l,u,h,f,d,g,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l,u,h,f,d,g,v,m)}set(e,t,n,i,r,a,o,c,l,u,h,f,d,g,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/tr.setFromMatrixColumn(e,0).length(),r=1/tr.setFromMatrixColumn(e,1).length(),a=1/tr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=a*u,d=a*h,g=o*u,v=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+g*l,t[5]=f-v*l,t[9]=-o*c,t[2]=v-f*l,t[6]=g+d*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,g=l*u,v=l*h;t[0]=f+v*o,t[4]=g*o-d,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=d*o-g,t[6]=v+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,g=l*u,v=l*h;t[0]=f-v*o,t[4]=-a*h,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*u,t[9]=v-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*u,d=a*h,g=o*u,v=o*h;t[0]=c*u,t[4]=g*l-d,t[8]=f*l+v,t[1]=c*h,t[5]=v*l+f,t[9]=d*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,d=a*l,g=o*c,v=o*l;t[0]=c*u,t[4]=v-f*h,t[8]=g*h+d,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=d*h+g,t[10]=f-v*h}else if(e.order==="XZY"){let f=a*c,d=a*l,g=o*c,v=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+v,t[5]=a*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=o*u,t[10]=v*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jp,e,Yp)}lookAt(e,t,n){let i=this.elements;return Wn.subVectors(e,t),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),rs.crossVectors(n,Wn),rs.lengthSq()===0&&(Math.abs(n.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),rs.crossVectors(n,Wn)),rs.normalize(),ja.crossVectors(Wn,rs),i[0]=rs.x,i[4]=ja.x,i[8]=Wn.x,i[1]=rs.y,i[5]=ja.y,i[9]=Wn.y,i[2]=rs.z,i[6]=ja.z,i[10]=Wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],v=n[6],m=n[10],p=n[14],x=n[3],y=n[7],_=n[11],M=n[15],S=i[0],b=i[4],T=i[8],N=i[12],C=i[1],A=i[5],R=i[9],O=i[13],L=i[2],G=i[6],q=i[10],H=i[14],ae=i[3],K=i[7],j=i[11],Z=i[15];return r[0]=a*S+o*C+c*L+l*ae,r[4]=a*b+o*A+c*G+l*K,r[8]=a*T+o*R+c*q+l*j,r[12]=a*N+o*O+c*H+l*Z,r[1]=u*S+h*C+f*L+d*ae,r[5]=u*b+h*A+f*G+d*K,r[9]=u*T+h*R+f*q+d*j,r[13]=u*N+h*O+f*H+d*Z,r[2]=g*S+v*C+m*L+p*ae,r[6]=g*b+v*A+m*G+p*K,r[10]=g*T+v*R+m*q+p*j,r[14]=g*N+v*O+m*H+p*Z,r[3]=x*S+y*C+_*L+M*ae,r[7]=x*b+y*A+_*G+M*K,r[11]=x*T+y*R+_*q+M*j,r[15]=x*N+y*O+_*H+M*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],v=e[7],m=e[11],p=e[15],x=c*d-l*f,y=o*d-l*h,_=o*f-c*h,M=a*d-l*u,S=a*f-c*u,b=a*h-o*u;return t*(v*x-m*y+p*_)-n*(g*x-m*M+p*S)+i*(g*y-v*M+p*b)-r*(g*_-v*S+m*b)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-n*(r*u-o*c)+i*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],v=e[13],m=e[14],p=e[15],x=t*o-n*a,y=t*c-i*a,_=t*l-r*a,M=n*c-i*o,S=n*l-r*o,b=i*l-r*c,T=u*v-h*g,N=u*m-f*g,C=u*p-d*g,A=h*m-f*v,R=h*p-d*v,O=f*p-d*m,L=x*O-y*R+_*A+M*C-S*N+b*T;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/L;return e[0]=(o*O-c*R+l*A)*G,e[1]=(i*R-n*O-r*A)*G,e[2]=(v*b-m*S+p*M)*G,e[3]=(f*S-h*b-d*M)*G,e[4]=(c*C-a*O-l*N)*G,e[5]=(t*O-i*C+r*N)*G,e[6]=(m*_-g*b-p*y)*G,e[7]=(u*b-f*_+d*y)*G,e[8]=(a*R-o*C+l*T)*G,e[9]=(n*C-t*R-r*T)*G,e[10]=(g*S-v*_+p*x)*G,e[11]=(h*_-u*S-d*x)*G,e[12]=(o*N-a*A-c*T)*G,e[13]=(t*A-n*N+i*T)*G,e[14]=(v*y-g*M-m*x)*G,e[15]=(u*M-h*y+f*x)*G,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,u*o+n,u*c-i*a,0,l*c-i*o,u*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,h=o+o,f=r*l,d=r*u,g=r*h,v=a*u,m=a*h,p=o*h,x=c*l,y=c*u,_=c*h,M=n.x,S=n.y,b=n.z;return i[0]=(1-(v+p))*M,i[1]=(d+_)*M,i[2]=(g-y)*M,i[3]=0,i[4]=(d-_)*S,i[5]=(1-(f+p))*S,i[6]=(m+x)*S,i[7]=0,i[8]=(g+y)*b,i[9]=(m-x)*b,i[10]=(1-(f+v))*b,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=tr.set(i[0],i[1],i[2]).length(),o=tr.set(i[4],i[5],i[6]).length(),c=tr.set(i[8],i[9],i[10]).length();r<0&&(a=-a),mi.copy(this);let l=1/a,u=1/o,h=1/c;return mi.elements[0]*=l,mi.elements[1]*=l,mi.elements[2]*=l,mi.elements[4]*=u,mi.elements[5]*=u,mi.elements[6]*=u,mi.elements[8]*=h,mi.elements[9]*=h,mi.elements[10]*=h,t.setFromRotationMatrix(mi),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,i,r,a,o=ri,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),g,v;if(c)g=r/(a-r),v=a*r/(a-r);else if(o===ri)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===ds)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=ri,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i),g,v;if(c)g=1/(a-r),v=a/(a-r);else if(o===ri)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===ds)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},tr=new F,mi=new Ye,Jp=new F(0,0,0),Yp=new F(1,1,1),rs=new F,ja=new F,Wn=new F,Fh=new Ye,Nh=new Bt,qi=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],u=i[9],h=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(Et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Et(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Et(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Et(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:ct("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Fh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Fh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Nh.setFromEuler(this),this.setFromQuaternion(Nh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qi.DEFAULT_ORDER="XYZ";var oa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Zp=0,Uh=new F,nr=new Bt,Oi=new Ye,Ka=new F,Xr=new F,$p=new F,Qp=new Bt,Oh=new F(1,0,0),Bh=new F(0,1,0),kh=new F(0,0,1),zh={type:"added"},em={type:"removed"},ir={type:"childadded",child:null},ll={type:"childremoved",child:null},Zt=class s extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=Li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new F,t=new qi,n=new Bt,i=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ye},normalMatrix:{value:new bt}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return nr.setFromAxisAngle(e,t),this.quaternion.multiply(nr),this}rotateOnWorldAxis(e,t){return nr.setFromAxisAngle(e,t),this.quaternion.premultiply(nr),this}rotateX(e){return this.rotateOnAxis(Oh,e)}rotateY(e){return this.rotateOnAxis(Bh,e)}rotateZ(e){return this.rotateOnAxis(kh,e)}translateOnAxis(e,t){return Uh.copy(e).applyQuaternion(this.quaternion),this.position.add(Uh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Oh,e)}translateY(e){return this.translateOnAxis(Bh,e)}translateZ(e){return this.translateOnAxis(kh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ka.copy(e):Ka.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(Xr,Ka,this.up):Oi.lookAt(Ka,Xr,this.up),this.quaternion.setFromRotationMatrix(Oi),i&&(Oi.extractRotation(i.matrixWorld),nr.setFromRotationMatrix(Oi),this.quaternion.premultiply(nr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(gt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zh),ir.child=e,this.dispatchEvent(ir),ir.child=null):gt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(em),ll.child=e,this.dispatchEvent(ll),ll.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zh),ir.child=e,this.dispatchEvent(ir),ir.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,e,$p),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,Qp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Zt.DEFAULT_UP=new F(0,1,0);Zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wt=class extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},tm={type:"move"},_r=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(tm)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new wt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},sf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},as={h:0,s:0,l:0},Ja={h:0,s:0,l:0};function ul(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var He=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=At.workingColorSpace){return this.r=e,this.g=t,this.b=n,At.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=At.workingColorSpace){if(e=fu(e,1),t=Et(t,0,1),n=Et(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ul(a,r,e+1/3),this.g=ul(a,r,e),this.b=ul(a,r,e-1/3)}return At.colorSpaceToWorking(this,i),this}setStyle(e,t=$t){function n(r){r!==void 0&&parseFloat(r)<1&&ct("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ct("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ct("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$t){let n=sf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ct("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vi(e.r),this.g=Vi(e.g),this.b=Vi(e.b),this}copyLinearToSRGB(e){return this.r=pr(e.r),this.g=pr(e.g),this.b=pr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$t){return At.workingToColorSpace(Pn.copy(this),e),Math.round(Et(Pn.r*255,0,255))*65536+Math.round(Et(Pn.g*255,0,255))*256+Math.round(Et(Pn.b*255,0,255))}getHexString(e=$t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.workingToColorSpace(Pn.copy(this),t);let n=Pn.r,i=Pn.g,r=Pn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case n:c=(i-r)/h+(i<r?6:0);break;case i:c=(r-n)/h+2;break;case r:c=(n-i)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=At.workingColorSpace){return At.workingToColorSpace(Pn.copy(this),t),e.r=Pn.r,e.g=Pn.g,e.b=Pn.b,e}getStyle(e=$t){At.workingToColorSpace(Pn.copy(this),e);let t=Pn.r,n=Pn.g,i=Pn.b;return e!==$t?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(as),this.setHSL(as.h+e,as.s+t,as.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(as),e.getHSL(Ja);let n=na(as.h,Ja.h,t),i=na(as.s,Ja.s,t),r=na(as.l,Ja.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pn=new He;He.NAMES=sf;var jn=class extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qi,this.environmentIntensity=1,this.environmentRotation=new qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},gi=new F,Bi=new F,hl=new F,ki=new F,sr=new F,rr=new F,Hh=new F,dl=new F,fl=new F,pl=new F,ml=new _t,gl=new _t,xl=new _t,hs=class s{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),gi.subVectors(e,t),i.cross(gi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){gi.subVectors(i,t),Bi.subVectors(n,t),hl.subVectors(e,t);let a=gi.dot(gi),o=gi.dot(Bi),c=gi.dot(hl),l=Bi.dot(Bi),u=Bi.dot(hl),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-o*u)*f,g=(a*u-o*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(e,t,n,i,r,a,o,c){return this.getBarycoord(e,t,n,i,ki)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ki.x),c.addScaledVector(a,ki.y),c.addScaledVector(o,ki.z),c)}static getInterpolatedAttribute(e,t,n,i,r,a){return ml.setScalar(0),gl.setScalar(0),xl.setScalar(0),ml.fromBufferAttribute(e,t),gl.fromBufferAttribute(e,n),xl.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(ml,r.x),a.addScaledVector(gl,r.y),a.addScaledVector(xl,r.z),a}static isFrontFacing(e,t,n,i){return gi.subVectors(n,t),Bi.subVectors(e,t),gi.cross(Bi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gi.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),gi.cross(Bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;sr.subVectors(i,n),rr.subVectors(r,n),dl.subVectors(e,n);let c=sr.dot(dl),l=rr.dot(dl);if(c<=0&&l<=0)return t.copy(n);fl.subVectors(e,i);let u=sr.dot(fl),h=rr.dot(fl);if(u>=0&&h<=u)return t.copy(i);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),t.copy(n).addScaledVector(sr,a);pl.subVectors(e,r);let d=sr.dot(pl),g=rr.dot(pl);if(g>=0&&d<=g)return t.copy(r);let v=d*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(rr,o);let m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return Hh.subVectors(r,i),o=(h-u)/(h-u+(d-g)),t.copy(i).addScaledVector(Hh,o);let p=1/(m+v+f);return a=v*p,o=f*p,t.copy(n).addScaledVector(sr,a).addScaledVector(rr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Kn=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(xi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(xi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=xi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,xi):xi.fromBufferAttribute(r,a),xi.applyMatrix4(e.matrixWorld),this.expandByPoint(xi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ya.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ya.copy(n.boundingBox)),Ya.applyMatrix4(e.matrixWorld),this.union(Ya)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xi),xi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(jr),Za.subVectors(this.max,jr),ar.subVectors(e.a,jr),or.subVectors(e.b,jr),cr.subVectors(e.c,jr),os.subVectors(or,ar),cs.subVectors(cr,or),As.subVectors(ar,cr);let t=[0,-os.z,os.y,0,-cs.z,cs.y,0,-As.z,As.y,os.z,0,-os.x,cs.z,0,-cs.x,As.z,0,-As.x,-os.y,os.x,0,-cs.y,cs.x,0,-As.y,As.x,0];return!bl(t,ar,or,cr,Za)||(t=[1,0,0,0,1,0,0,0,1],!bl(t,ar,or,cr,Za))?!1:($a.crossVectors(os,cs),t=[$a.x,$a.y,$a.z],bl(t,ar,or,cr,Za))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},zi=[new F,new F,new F,new F,new F,new F,new F,new F],xi=new F,Ya=new Kn,ar=new F,or=new F,cr=new F,os=new F,cs=new F,As=new F,jr=new F,Za=new F,$a=new F,Rs=new F;function bl(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Rs.fromArray(s,r);let o=i.x*Math.abs(Rs.x)+i.y*Math.abs(Rs.y)+i.z*Math.abs(Rs.z),c=e.dot(Rs),l=t.dot(Rs),u=n.dot(Rs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var un=new F,Qa=new Ze,nm=0,qt=class extends vi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=hu,this.updateRanges=[],this.gpuType=Zn,this.version=0,this._normalizationScale=e!==void 0?Fc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Qa.fromBufferAttribute(this,t),Qa.applyMatrix3(e),this.setXY(t,Qa.x,Qa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyMatrix3(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):mu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):gu(e,this.array)}};var ca=class extends qt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var la=class extends qt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var St=class extends qt{constructor(e,t,n){super(new Float32Array(e),t,n)}},im=new Kn,Kr=new F,vl=new F,cn=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):im.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Kr.subVectors(e,this.center);let t=Kr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Kr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Kr.copy(e.center).add(vl)),this.expandByPoint(Kr.copy(e.center).sub(vl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},sm=0,ii=new Ye,_l=new Zt,lr=new F,qn=new Kn,Jr=new Kn,bn=new F,kt=class s extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=Li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Cp(e)?la:ca)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new bt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ii.makeRotationFromQuaternion(e),this.applyMatrix4(ii),this}rotateX(e){return ii.makeRotationX(e),this.applyMatrix4(ii),this}rotateY(e){return ii.makeRotationY(e),this.applyMatrix4(ii),this}rotateZ(e){return ii.makeRotationZ(e),this.applyMatrix4(ii),this}translate(e,t,n){return ii.makeTranslation(e,t,n),this.applyMatrix4(ii),this}scale(e,t,n){return ii.makeScale(e,t,n),this.applyMatrix4(ii),this}lookAt(e){return _l.lookAt(e),_l.updateMatrix(),this.applyMatrix4(_l.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lr).negate(),this.translate(lr.x,lr.y,lr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new St(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&ct("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];qn.setFromBufferAttribute(r),this.morphTargetsRelative?(bn.addVectors(this.boundingBox.min,qn.min),this.boundingBox.expandByPoint(bn),bn.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(bn)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(qn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Jr.setFromBufferAttribute(o),this.morphTargetsRelative?(bn.addVectors(qn.min,Jr.min),qn.expandByPoint(bn),bn.addVectors(qn.max,Jr.max),qn.expandByPoint(bn)):(qn.expandByPoint(Jr.min),qn.expandByPoint(Jr.max))}qn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)bn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(bn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)bn.fromBufferAttribute(o,l),c&&(lr.fromBufferAttribute(e,l),bn.add(lr)),i=Math.max(i,n.distanceToSquared(bn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new qt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new F,c[N]=new F;let u=new F,h=new F,f=new F,d=new Ze,g=new Ze,v=new Ze,m=new F,p=new F;function x(N,C,A){l[N]=l[C]=l[A]=1,u.fromBufferAttribute(n,N),h.fromBufferAttribute(n,C),f.fromBufferAttribute(n,A),d.fromBufferAttribute(r,N),g.fromBufferAttribute(r,C),v.fromBufferAttribute(r,A),h.sub(u),f.sub(u),g.sub(d),v.sub(d);let R=1/(g.x*v.y-v.x*g.y);isFinite(R)&&(m.copy(h).multiplyScalar(v.y).addScaledVector(f,-g.y).multiplyScalar(R),p.copy(f).multiplyScalar(g.x).addScaledVector(h,-v.x).multiplyScalar(R),o[N].add(m),o[C].add(m),o[A].add(m),c[N].add(p),c[C].add(p),c[A].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let N=0,C=y.length;N<C;++N){let A=y[N],R=A.start,O=A.count;for(let L=R,G=R+O;L<G;L+=3)x(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let _=new F,M=new F,S=new F,b=new F;function T(N){S.fromBufferAttribute(i,N),b.copy(S);let C=o[N];_.copy(C),_.sub(S.multiplyScalar(S.dot(C))).normalize(),M.crossVectors(b,C);let R=M.dot(c[N])<0?-1:1;a.setXYZW(N,_.x,_.y,_.z,R)}for(let N=0,C=n.count;N<C;++N)l[N]&&T(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new qt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new F,r=new F,a=new F,o=new F,c=new F,l=new F,u=new F,h=new F;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(i,r),u.cross(h),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),o.add(u),c.add(u),l.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),h.subVectors(i,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)bn.fromBufferAttribute(e,t),bn.normalize(),e.setXYZ(t,bn.x,bn.y,bn.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,h=o.normalized,f=new l.constructor(c.length*u),d=0,g=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?d=c[v]*o.data.stride+o.offset:d=c[v]*u;for(let p=0;p<u;p++)f[g++]=l[d++]}return new qt(f,u,h)}if(this.index===null)return ct("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let c=i[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(i[c]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let u=i[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},yr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=hu,this.updateRanges=[],this.version=0,this.uuid=Li()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Gh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Gh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Gh(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Li()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Un=new F,Mr=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Fc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.applyMatrix4(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.applyNormalMatrix(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.transformDirection(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ra("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new qt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ra("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):mu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):gu(e,this.data.array)}},yl=new F,rm=new F,am=new bt,Xn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=yl.subVectors(n,t).cross(rm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(yl),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||am.getNormalMatrix(e),i=this.coplanarPoint(yl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},om=0,Bn=class extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=Li(),this.name="",this.type="Material",this.blending=xs,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wl,this.blendDst=ql,this.blendEquation=Xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_o,this.stencilZFail=_o,this.stencilZPass=_o,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ct(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){ct(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new He().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Xn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ze().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ze().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Hi=new F,Ml=new F,eo=new F,to=new F,Os=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hi.copy(this.origin).addScaledVector(this.direction,t),Hi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Ml.copy(e).add(t).multiplyScalar(.5),eo.copy(t).sub(e).normalize(),to.copy(this.origin).sub(Ml);let r=e.distanceTo(t)*.5,a=-this.direction.dot(eo),o=to.dot(this.direction),c=-to.dot(eo),l=to.lengthSq(),u=Math.abs(1-a*a),h,f,d,g;if(u>0)if(h=a*c-o,f=a*o-c,g=r*u,h>=0)if(f>=-g)if(f<=g){let v=1/u;h*=v,f*=v,d=h*(h+a*f+2*o)+f*(a*h+f+2*c)+l}else f=r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Ml).addScaledVector(eo,f),d}intersectSphere(e,t){if(e.radius<0)return null;Hi.subVectors(e.center,this.origin);let n=Hi.dot(this.direction),i=Hi.dot(Hi)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),h>=0?(o=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Hi)!==null}intersectTriangle(e,t,n,i,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,h=e.x-a.x,f=e.y-a.y,d=e.z-a.z,g=t.x-a.x,v=t.y-a.y,m=t.z-a.z,p=n.x-a.x,x=n.y-a.y,y=n.z-a.z,_=Math.abs(c),M=Math.abs(l),S=Math.abs(u),b,T,N,C,A,R,O,L,G,q,H,ae;if(_>=M&&_>=S?(N=c,R=h,G=g,ae=p,c>=0?(b=l,T=u,C=f,A=d,O=v,L=m,q=x,H=y):(b=u,T=l,C=d,A=f,O=m,L=v,q=y,H=x)):M>=S?(N=l,R=f,G=v,ae=x,l>=0?(b=u,T=c,C=d,A=h,O=m,L=g,q=y,H=p):(b=c,T=u,C=h,A=d,O=g,L=m,q=p,H=y)):(N=u,R=d,G=m,ae=y,u>=0?(b=c,T=l,C=h,A=f,O=g,L=v,q=p,H=x):(b=l,T=c,C=f,A=h,O=v,L=g,q=x,H=p)),N===0)return null;let K=b/N,j=T/N,Z=1/N,Le=C-K*R,Xe=A-j*R,ne=O-K*G,Pe=L-j*G,ue=q-K*ae,Se=H-j*ae,be=ue*Pe-Se*ne,Ne=Le*Se-Xe*ue,V=ne*Xe-Pe*Le;if(i){if(be<0||Ne<0||V<0)return null}else if((be<0||Ne<0||V<0)&&(be>0||Ne>0||V>0))return null;let z=be+Ne+V;if(z===0)return null;let fe=Z*(be*R+Ne*G+V*ae);return(z>0?fe<0:fe>0)?null:this.at(fe/z,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ti=class extends Bn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.combine=Xl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Vh=new Ye,Cs=new Os,no=new cn,Wh=new F,io=new F,so=new F,ro=new F,Sl=new F,ao=new F,qh=new F,oo=new F,ht=class extends Zt{constructor(e=new kt,t=new Ti){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){ao.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],h=r[c];u!==0&&(Sl.fromBufferAttribute(h,e),a?ao.addScaledVector(Sl,u):ao.addScaledVector(Sl.sub(t),u))}t.add(ao)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),no.copy(n.boundingSphere),no.applyMatrix4(r),Cs.copy(e.ray).recast(e.near),!(no.containsPoint(Cs.origin)===!1&&(Cs.intersectSphere(no,Wh)===null||Cs.origin.distanceToSquared(Wh)>(e.far-e.near)**2))&&(Vh.copy(r).invert(),Cs.copy(e.ray).applyMatrix4(Vh),!(n.boundingBox!==null&&Cs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Cs)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=a[m.materialIndex],x=Math.max(m.start,d.start),y=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let _=x,M=y;_<M;_+=3){let S=o.getX(_),b=o.getX(_+1),T=o.getX(_+2);i=co(this,p,e,n,l,u,h,S,b,T),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let x=o.getX(m),y=o.getX(m+1),_=o.getX(m+2);i=co(this,a,e,n,l,u,h,x,y,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=a[m.materialIndex],x=Math.max(m.start,d.start),y=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=x,M=y;_<M;_+=3){let S=_,b=_+1,T=_+2;i=co(this,p,e,n,l,u,h,S,b,T),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let x=m,y=m+1,_=m+2;i=co(this,a,e,n,l,u,h,x,y,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function cm(s,e,t,n,i,r,a,o){let c;if(e.side===En?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,e.side===Ii,o),c===null)return null;oo.copy(o),oo.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(oo);return l<t.near||l>t.far?null:{distance:l,point:oo.clone(),object:s}}function co(s,e,t,n,i,r,a,o,c,l){s.getVertexPosition(o,io),s.getVertexPosition(c,so),s.getVertexPosition(l,ro);let u=cm(s,e,t,n,io,so,ro,qh);if(u){let h=new F;hs.getBarycoord(qh,io,so,ro,h),i&&(u.uv=hs.getInterpolatedAttribute(i,o,c,l,h,new Ze)),r&&(u.uv1=hs.getInterpolatedAttribute(r,o,c,l,h,new Ze)),a&&(u.normal=hs.getInterpolatedAttribute(a,o,c,l,h,new F),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new F,materialIndex:0};hs.getNormal(io,so,ro,f.normal),u.face=f,u.barycoord=h}return u}var Yr=new _t,Xh=new _t,jh=new _t,lm=new _t,Kh=new Ye,lo=new F,wl=new cn,Jh=new Ye,El=new Os,ua=class extends ht{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ll,this.bindMatrix=new Ye,this.bindMatrixInverse=new Ye,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Kn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,lo),this.boundingBox.expandByPoint(lo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new cn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,lo),this.boundingSphere.expandByPoint(lo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wl.copy(this.boundingSphere),wl.applyMatrix4(i),e.ray.intersectsSphere(wl)!==!1&&(Jh.copy(i).invert(),El.copy(e.ray).applyMatrix4(Jh),!(this.boundingBox!==null&&El.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,El)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new _t,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ll?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===zd?this.bindMatrixInverse.copy(this.bindMatrix).invert():ct("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Xh.fromBufferAttribute(i.attributes.skinIndex,e),jh.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(Yr.copy(t),t.set(0,0,0,0)):(Yr.set(t.x,t.y,t.z,1),t.set(0,0,0)),Yr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=jh.getComponent(r);if(a!==0){let o=Xh.getComponent(r);Kh.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(lm.copy(Yr).applyMatrix4(Kh),a)}}return t.isVector4&&(t.w=Yr.w),t.applyMatrix4(this.bindMatrixInverse)}},Sr=class extends Zt{constructor(){super(),this.isBone=!0,this.type="Bone"}},wr=class extends on{constructor(e=null,t=1,n=1,i,r,a,o,c,l=an,u=an,h,f){super(null,a,o,c,l,u,i,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Yh=new Ye,um=new Ye,ha=class s{constructor(e=[],t=[]){this.uuid=Li(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ct("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ye)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ye;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:um;Yh.multiplyMatrices(o,t[r]),Yh.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new wr(t,e,e,ci,Zn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(ct("Skeleton: No bone found with UUID:",r),a=new Sr),this.bones.push(a),this.boneInverses.push(new Ye().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},fn=class extends qt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ur=new Ye,Zh=new Ye,uo=[],$h=new Kn,hm=new Ye,Zr=new ht,$r=new cn,pn=class extends ht{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new fn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,hm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Kn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ur),$h.copy(e.boundingBox).applyMatrix4(ur),this.boundingBox.union($h)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new cn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ur),$r.copy(e.boundingSphere).applyMatrix4(ur),this.boundingSphere.union($r)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Zr.geometry=this.geometry,Zr.material=this.material,Zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$r.copy(this.boundingSphere),$r.applyMatrix4(n),e.ray.intersectsSphere($r)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ur),Zh.multiplyMatrices(n,ur),Zr.matrixWorld=Zh,Zr.raycast(e,uo);for(let a=0,o=uo.length;a<o;a++){let c=uo[a];c.instanceId=r,c.object=this,t.push(c)}uo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new fn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new wr(new Float32Array(i*this.count),i,this.count,$o,Zn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=i*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ps=new cn,dm=new Ze(.5,.5),ho=new F,ai=class{constructor(e=new Xn,t=new Xn,n=new Xn,i=new Xn,r=new Xn,a=new Xn){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ri,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],g=r[8],v=r[9],m=r[10],p=r[11],x=r[12],y=r[13],_=r[14],M=r[15];if(i[0].setComponents(l-a,d-u,p-g,M-x).normalize(),i[1].setComponents(l+a,d+u,p+g,M+x).normalize(),i[2].setComponents(l+o,d+h,p+v,M+y).normalize(),i[3].setComponents(l-o,d-h,p-v,M-y).normalize(),n)i[4].setComponents(c,f,m,_).normalize(),i[5].setComponents(l-c,d-f,p-m,M-_).normalize();else if(i[4].setComponents(l-c,d-f,p-m,M-_).normalize(),t===ri)i[5].setComponents(l+c,d+f,p+m,M+_).normalize();else if(t===ds)i[5].setComponents(c,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ps.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ps.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ps)}intersectsSprite(e){Ps.center.set(0,0,0);let t=dm.distanceTo(e.center);return Ps.radius=.7071067811865476+t,Ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ps)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(ho.x=i.normal.x>0?e.max.x:e.min.x,ho.y=i.normal.y>0?e.max.y:e.min.y,ho.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(ho)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Qh=new Ye,Io=class s{constructor(){this.coordinateSystem=ri,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];Qh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new ai),n[i].setFromProjectionMatrix(Qh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new ai),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var Er=class extends Bn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new He(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Lo=new F,Do=new F,ed=new Ye,Qr=new Os,fo=new cn,Tl=new F,td=new F,Bs=class extends Zt{constructor(e=new kt,t=new Er){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Lo.fromBufferAttribute(t,i-1),Do.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Lo.distanceTo(Do);e.setAttribute("lineDistance",new St(n,1))}else ct("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fo.copy(n.boundingSphere),fo.applyMatrix4(i),fo.radius+=r,e.ray.intersectsSphere(fo)===!1)return;ed.copy(i).invert(),Qr.copy(e.ray).applyMatrix4(ed);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let v=d,m=g-1;v<m;v+=l){let p=u.getX(v),x=u.getX(v+1),y=po(this,e,Qr,c,p,x,v);y&&t.push(y)}if(this.isLineLoop){let v=u.getX(g-1),m=u.getX(d),p=po(this,e,Qr,c,v,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let v=d,m=g-1;v<m;v+=l){let p=po(this,e,Qr,c,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){let v=po(this,e,Qr,c,g-1,d,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function po(s,e,t,n,i,r,a){let o=s.geometry.attributes.position;if(Lo.fromBufferAttribute(o,i),Do.fromBufferAttribute(o,r),t.distanceSqToSegment(Lo,Do,Tl,td)>n)return;Tl.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Tl);if(!(l<e.near||l>e.far))return{distance:l,point:td.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var nd=new F,id=new F,da=class extends Bs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)nd.fromBufferAttribute(t,i),id.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+nd.distanceTo(id);e.setAttribute("lineDistance",new St(n,1))}else ct("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},fa=class extends Bs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Tr=class extends Bn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},sd=new Ye,Fl=new Os,mo=new cn,go=new F,pa=class extends Zt{constructor(e=new kt,t=new Tr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),mo.copy(n.boundingSphere),mo.applyMatrix4(i),mo.radius+=r,e.ray.intersectsSphere(mo)===!1)return;sd.copy(i).invert(),Fl.copy(e.ray).applyMatrix4(sd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,h=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let g=f,v=d;g<v;g++){let m=l.getX(g);go.fromBufferAttribute(h,m),rd(go,m,c,i,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let g=f,v=d;g<v;g++)go.fromBufferAttribute(h,g),rd(go,g,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function rd(s,e,t,n,i,r,a){let o=Fl.distanceSqToPoint(s);if(o<t){let c=new F;Fl.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ma=class extends on{constructor(e=[],t=js,n,i,r,a,o,c,l,u){super(e,t,n,i,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ks=class extends on{constructor(e,t,n,i,r,a,o,c,l){super(e,t,n,i,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var _i=class extends on{constructor(e,t,n=Yn,i,r,a,o=an,c=an,l,u=Wi,h=1){if(u!==Wi&&u!==$i)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,i,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new vr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ga=class extends _i{constructor(e,t=Yn,n=js,i,r,a=an,o=an,c,l=Wi){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,i,r,a,o,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},xa=class extends on{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Sn=class s extends kt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new St(l,3)),this.setAttribute("normal",new St(u,3)),this.setAttribute("uv",new St(h,2));function g(v,m,p,x,y,_,M,S,b,T,N){let C=_/b,A=M/T,R=_/2,O=M/2,L=S/2,G=b+1,q=T+1,H=0,ae=0,K=new F;for(let j=0;j<q;j++){let Z=j*A-O;for(let Le=0;Le<G;Le++){let Xe=Le*C-R;K[v]=Xe*x,K[m]=Z*y,K[p]=L,l.push(K.x,K.y,K.z),K[v]=0,K[m]=0,K[p]=S>0?1:-1,u.push(K.x,K.y,K.z),h.push(Le/b),h.push(1-j/T),H+=1}}for(let j=0;j<T;j++)for(let Z=0;Z<b;Z++){let Le=f+Z+G*j,Xe=f+Z+G*(j+1),ne=f+(Z+1)+G*(j+1),Pe=f+(Z+1)+G*j;c.push(Le,Xe,Pe),c.push(Xe,ne,Pe),ae+=6}o.addGroup(d,ae,N),d+=ae,f+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},ba=class s extends kt{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],u=t/2,h=Math.PI/2*e,f=t,d=2*h+f,g=n*2+r,v=i+1,m=new F,p=new F;for(let x=0;x<=g;x++){let y=0,_=0,M=0,S=0;if(x<=n){let N=x/n,C=N*Math.PI/2;_=-u-e*Math.cos(C),M=e*Math.sin(C),S=-e*Math.cos(C),y=N*h}else if(x<=n+r){let N=(x-n)/r;_=-u+N*t,M=e,S=0,y=h+N*f}else{let N=(x-n-r)/n,C=N*Math.PI/2;_=u+e*Math.sin(C),M=e*Math.cos(C),S=e*Math.sin(C),y=h+f+N*h}let b=Math.max(0,Math.min(1,y/d)),T=0;x===0?T=.5/i:x===g&&(T=-.5/i);for(let N=0;N<=i;N++){let C=N/i,A=C*Math.PI*2,R=Math.sin(A),O=Math.cos(A);p.x=-M*O,p.y=_,p.z=M*R,o.push(p.x,p.y,p.z),m.set(-M*O,S,M*R),m.normalize(),c.push(m.x,m.y,m.z),l.push(C+T,b)}if(x>0){let N=(x-1)*v;for(let C=0;C<i;C++){let A=N+C,R=N+C+1,O=x*v+C,L=x*v+C+1;a.push(A,R,O),a.push(R,L,O)}}}this.setIndex(a),this.setAttribute("position",new St(o,3)),this.setAttribute("normal",new St(c,3)),this.setAttribute("uv",new St(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var Ai=class s extends kt{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let u=[],h=[],f=[],d=[],g=0,v=[],m=n/2,p=0;x(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new St(h,3)),this.setAttribute("normal",new St(f,3)),this.setAttribute("uv",new St(d,2));function x(){let _=new F,M=new F,S=0,b=(t-e)/n;for(let T=0;T<=r;T++){let N=[],C=T/r,A=C*(t-e)+e;for(let R=0;R<=i;R++){let O=R/i,L=O*c+o,G=Math.sin(L),q=Math.cos(L);M.x=A*G,M.y=-C*n+m,M.z=A*q,h.push(M.x,M.y,M.z),_.set(G,b,q).normalize(),f.push(_.x,_.y,_.z),d.push(O,1-C),N.push(g++)}v.push(N)}for(let T=0;T<i;T++)for(let N=0;N<r;N++){let C=v[N][T],A=v[N+1][T],R=v[N+1][T+1],O=v[N][T+1];(e>0||N!==0)&&(u.push(C,A,O),S+=3),(t>0||N!==r-1)&&(u.push(A,R,O),S+=3)}l.addGroup(p,S,0),p+=S}function y(_){let M=g,S=new Ze,b=new F,T=0,N=_===!0?e:t,C=_===!0?1:-1;for(let R=1;R<=i;R++)h.push(0,m*C,0),f.push(0,C,0),d.push(.5,.5),g++;let A=g;for(let R=0;R<=i;R++){let L=R/i*c+o,G=Math.cos(L),q=Math.sin(L);b.x=N*q,b.y=m*C,b.z=N*G,h.push(b.x,b.y,b.z),f.push(0,C,0),S.x=G*.5+.5,S.y=q*.5*C+.5,d.push(S.x,S.y),g++}for(let R=0;R<i;R++){let O=M+R,L=A+R;_===!0?u.push(L,L+1,O):u.push(L+1,L,O),T+=3}l.addGroup(p,T,_===!0?1:2),p+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Fo=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ct("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),l=n[i]-a,l<0)o=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===a)return i/(r-1);let u=n[i],f=n[i+1]-u,d=(a-u)/f;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),c=t||(a.isVector2?new Ze:new F);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,i=[],r=[],a=[],o=new F,c=new Ye;for(let d=0;d<=e;d++){let g=d/e;i[d]=this.getTangentAt(g,new F)}r[0]=new F,a[0]=new F;let l=Number.MAX_VALUE,u=Math.abs(i[0].x),h=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Et(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,g))}a[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(Et(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],d*g)),a[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function xu(){let s=0,e=0,t=0,n=0;function i(r,a,o,c){s=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){i(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,h){let f=(a-r)/l-(o-r)/(l+u)+(o-a)/u,d=(o-a)/u-(c-a)/(u+h)+(c-o)/h;f*=u,d*=u,i(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+n*o}}}var ad=new F,od=new F,Al=new xu,Rl=new xu,Cl=new xu,Xi=class extends Fo{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new F){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=i[(o-1)%r]:(od.subVectors(i[0],i[1]).add(i[0]),l=od);let h=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?u=i[(o+2)%r]:(ad.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=ad),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Al.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,g,v,m),Rl.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,g,v,m),Cl.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&(Al.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),Rl.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Cl.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(Al.calc(c),Rl.calc(c),Cl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new F().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var zs=class s extends kt{constructor(e=[new Ze(0,-.5),new Ze(.5,0),new Ze(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Et(i,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],u=1/t,h=new F,f=new Ze,d=new F,g=new F,v=new F,m=0,p=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,d.x=p*1,d.y=-m,d.z=p*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:v.normalize(),c.push(v.x,v.y,v.z);break;default:m=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(g)}for(let x=0;x<=t;x++){let y=n+x*u*i,_=Math.sin(y),M=Math.cos(y);for(let S=0;S<=e.length-1;S++){h.x=e[S].x*_,h.y=e[S].y,h.z=e[S].x*M,a.push(h.x,h.y,h.z),f.x=x/t,f.y=S/(e.length-1),o.push(f.x,f.y);let b=c[3*S+0]*_,T=c[3*S+1],N=c[3*S+0]*M;l.push(b,T,N)}}for(let x=0;x<t;x++)for(let y=0;y<e.length-1;y++){let _=y+x*e.length,M=_,S=_+e.length,b=_+e.length+1,T=_+1;r.push(M,S,T),r.push(b,T,S)}this.setIndex(r),this.setAttribute("position",new St(a,3)),this.setAttribute("uv",new St(o,2)),this.setAttribute("normal",new St(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var Xt=class s extends kt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,u=c+1,h=e/o,f=t/c,d=[],g=[],v=[],m=[];for(let p=0;p<u;p++){let x=p*f-a;for(let y=0;y<l;y++){let _=y*h-r;g.push(_,-x,0),v.push(0,0,1),m.push(y/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<o;x++){let y=x+l*p,_=x+l*(p+1),M=x+1+l*(p+1),S=x+1+l*p;d.push(y,_,S),d.push(_,M,S)}this.setIndex(d),this.setAttribute("position",new St(g,3)),this.setAttribute("normal",new St(v,3)),this.setAttribute("uv",new St(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var Hs=class s extends kt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,u=[],h=new F,f=new F,d=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){let x=[],y=p/n,_=a+y*o,M=e*Math.cos(_),S=Math.sqrt(e*e-M*M),b=0;p===0&&a===0?b=.5/t:p===n&&c===Math.PI&&(b=-.5/t);for(let T=0;T<=t;T++){let N=T/t,C=i+N*r;h.x=-S*Math.cos(C),h.y=M,h.z=S*Math.sin(C),g.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),m.push(N+b,1-y),x.push(l++)}u.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){let y=u[p][x+1],_=u[p][x],M=u[p+1][x],S=u[p+1][x+1];(p!==0||a>0)&&d.push(y,_,S),(p!==n-1||c<Math.PI)&&d.push(_,M,S)}this.setIndex(d),this.setAttribute("position",new St(g,3)),this.setAttribute("normal",new St(v,3)),this.setAttribute("uv",new St(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var va=class s extends kt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let c=[],l=[],u=[],h=[],f=new F,d=new F,g=new F;for(let v=0;v<=n;v++){let m=a+v/n*o;for(let p=0;p<=i;p++){let x=p/i*r;d.x=(e+t*Math.cos(m))*Math.cos(x),d.y=(e+t*Math.cos(m))*Math.sin(x),d.z=t*Math.sin(m),l.push(d.x,d.y,d.z),f.x=e*Math.cos(x),f.y=e*Math.sin(x),g.subVectors(d,f).normalize(),u.push(g.x,g.y,g.z),h.push(p/i),h.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=i;m++){let p=(i+1)*v+m-1,x=(i+1)*(v-1)+m-1,y=(i+1)*(v-1)+m,_=(i+1)*v+m;c.push(p,x,_),c.push(x,y,_)}this.setIndex(c),this.setAttribute("position",new St(l,3)),this.setAttribute("normal",new St(u,3)),this.setAttribute("uv",new St(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var _a=class extends Bn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new He(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Ys(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(cd(i))i.isRenderTargetTexture?(ct("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(cd(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Dn(s){let e={};for(let t=0;t<s.length;t++){let n=Ys(s[t]);for(let i in n)e[i]=n[i]}return e}function cd(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function fm(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function bu(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}var rf={clone:Ys,merge:Dn},pm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ft=class extends Bn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pm,this.fragmentShader=mm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ys(e.uniforms),this.uniformsGroups=fm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new He().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ze().fromArray(i.value);break;case"v3":this.uniforms[n].value=new F().fromArray(i.value);break;case"v4":this.uniforms[n].value=new _t().fromArray(i.value);break;case"m3":this.uniforms[n].value=new bt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ye().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},No=class extends Ft{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Pt=class extends Bn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dc,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},wn=class extends Pt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ze(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Et(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new He(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new He(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new He(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ds('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ds('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ar=class extends Bn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Uo=class extends Bn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function us(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function ea(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function gm(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function ld(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)i[a++]=s[o+c]}return i}function xm(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}var Ri=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Oo=class extends Ri{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Is,endingEnd:Is}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ls:r=e,o=2*t-n;break;case ia:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ls:a=e,c=2*n-t;break;case ia:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(i-t),v=g*g,m=v*g,p=-f*m+2*f*v-f*g,x=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,y=(-1-d)*m+(1.5+d)*v+.5*g,_=d*m-d*v;for(let M=0;M!==o;++M)r[M]=p*a[u+M]+x*a[l+M]+y*a[c+M]+_*a[h+M];return r}},ya=class extends Ri{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(i-t),h=1-u;for(let f=0;f!==o;++f)r[f]=a[l+f]*h+a[c+f]*u;return r}},Bo=class extends Ri{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},ko=class extends Ri{interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let g=(n-t)/(i-t),v=1-g;for(let m=0;m!==o;++m)r[m]=a[l+m]*v+a[c+m]*g;return r}let f=o*2,d=e-1;for(let g=0;g!==o;++g){let v=a[l+g],m=a[c+g],p=d*f+g*2,x=h[p],y=h[p+1],_=e*f+g*2,M=u[_],S=u[_+1],b=vm(n,t,x,M,i);r[g]=af(b,v,y,S,m)}return r}};function af(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function bm(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function vm(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){let o=af(r,e,t,n,i)-s;if(Math.abs(o)<1e-10)break;let c=bm(r,e,t,n,i);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var kn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=us(t,this.TimeBufferType),this.values=us(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:us(e.times,Array),values:us(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),ea(e.settings)&&(n.settings={inTangents:us(e.settings.inTangents,Array),outTangents:us(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Bo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ya(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Oo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ko(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Fs:t=this.InterpolantFactoryMethodDiscrete;break;case Ns:t=this.InterpolantFactoryMethodLinear;break;case vo:t=this.InterpolantFactoryMethodSmooth;break;case Dl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ct("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fs;case this.InterpolantFactoryMethodLinear:return Ns;case this.InterpolantFactoryMethodSmooth:return vo;case this.InterpolantFactoryMethodBezier:return Dl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;ea(this.settings)&&(ud(this.settings.inTangents,e),ud(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;ea(this.settings)&&(hd(this.settings.inTangents,e),hd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(gt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(gt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){gt("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){gt("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&Pp(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){gt("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===vo,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(i)c=!0;else{let h=o*n,f=h-n,d=h+n;for(let g=0;g!==n;++g){let v=t[h+g];if(v!==t[f+g]||v!==t[d+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,ea(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function ud(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function hd(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}kn.prototype.ValueTypeName="";kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=Ns;var ji=class extends kn{constructor(e,t,n){super(e,t,n)}};ji.prototype.ValueTypeName="bool";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=Fs;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Ma=class extends kn{constructor(e,t,n,i){super(e,t,n,i)}};Ma.prototype.ValueTypeName="color";var Ki=class extends kn{constructor(e,t,n,i){super(e,t,n,i)}};Ki.prototype.ValueTypeName="number";var zo=class extends Ri{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t),l=e*o;for(let u=l+o;l!==u;l+=4)Bt.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ji=class extends kn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new zo(this.times,this.values,this.getValueSize(),e)}};Ji.prototype.ValueTypeName="quaternion";Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends kn{constructor(e,t,n){super(e,t,n)}};Yi.prototype.ValueTypeName="string";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Fs;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var fs=class extends kn{constructor(e,t,n,i){super(e,t,n,i)}};fs.prototype.ValueTypeName="vector";var Gs=class{constructor(e="",t=-1,n=[],i=Lc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Li(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(ym(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(kn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let u=gm(c);c=ld(c,1,u),l=ld(l,1,u),!i&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Ki(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],u=l.name.match(r);if(u&&u.length>1){let h=u[1],f=i[h];f||(i[h]=f=[]),f.push(l)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function _m(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ki;case"vector":case"vector2":case"vector3":case"vector4":return fs;case"color":return Ma;case"quaternion":return Ji;case"bool":case"boolean":return ji;case"string":return Yi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function ym(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=_m(s.type);if(s.times===void 0){let n=[],i=[];xm(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),ea(s.settings)&&(t.settings={inTangents:us(s.settings.inTangents,Float32Array),outTangents:us(s.settings.outTangents,Float32Array)}),t}var Ei={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(dd(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!dd(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function dd(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Ho=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&i.onStart!==void 0&&i.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],g=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},of=new Ho,Ci=class{constructor(e){this.manager=e!==void 0?e:of,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ci.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gi={},Nl=class extends Error{constructor(e,t){super(e),this.response=t}},Rr=class extends Ci{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ei.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Gi[e]!==void 0){Gi[e].push({onLoad:t,onProgress:n,onError:i});return}Gi[e]=[],Gi[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&ct("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=Gi[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,v=0,m=new ReadableStream({start(p){x();function x(){h.read().then(({done:y,value:_})=>{if(y)p.close();else{v+=_.byteLength;let M=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:d});for(let S=0,b=u.length;S<b;S++){let T=u[S];T.onProgress&&T.onProgress(M)}p.enqueue(_),x()}},y=>{p.error(y)})}}});return new Response(m)}else throw new Nl(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{Ei.add(`file:${e}`,l);let u=Gi[e];delete Gi[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(l)}}).catch(l=>{let u=Gi[e];if(u===void 0)throw this.manager.itemError(e),l;delete Gi[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var hr=new WeakMap,Go=class extends Ci{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ei.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=hr.get(a);h===void 0&&(h=[],hr.set(a,h)),h.push({onLoad:t,onError:i})}return a}let o=xr("img");function c(){u(),t&&t(this);let h=hr.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}hr.delete(this),r.manager.itemEnd(e)}function l(h){u(),i&&i(h),Ei.remove(`image:${e}`);let f=hr.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(h)}hr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ei.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Sa=class extends Ci{constructor(e){super(e)}load(e,t,n,i){let r=new on,a=new Go(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},ps=class extends Zt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Pl=new Ye,fd=new F,pd=new F,ms=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ze(512,512),this.mapType=zn,this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ai,this._frameExtents=new Ze(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;fd.setFromMatrixPosition(e.matrixWorld),t.position.copy(fd),pd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(pd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Pl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Pl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,c=i?i.x/r.x:0,l=i?i.y/r.y:0;e.coordinateSystem===ds||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Pl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},xo=new F,bo=new Bt,wi=new F,wa=class extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(xo,bo,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xo,bo,wi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(xo,bo,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xo,bo,wi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ls=new F,md=new Ze,gd=new Ze,tn=class extends wa{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Us*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ta*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Us*2*Math.atan(Math.tan(ta*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ls.x,ls.y).multiplyScalar(-e/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ls.x,ls.y).multiplyScalar(-e/ls.z)}getViewSize(e,t){return this.getViewBounds(e,md,gd),t.subVectors(gd,md)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ta*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ul=class extends ms{constructor(){super(new tn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Us*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Vs=class extends ps{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Ul}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Ol=class extends ms{constructor(){super(new tn(90,1,.5,500)),this.isPointLightShadow=!0}},gs=class extends ps{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Ol}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},In=class extends wa{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Bl=class extends ms{constructor(){super(new In(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ws=class extends ps{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new Bl}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Zi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Pi=class extends kt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Il=new WeakMap,Ea=class extends Ci{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&ct("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&ct("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ei.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{Il.has(a)===!0?(i&&i(Il.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Ei.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Il.set(c,l),Ei.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ei.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var dr=-90,fr=1,Cr=class extends Zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new tn(dr,fr,e,t);i.layers=this.layers,this.add(i);let r=new tn(dr,fr,e,t);r.layers=this.layers,this.add(r);let a=new tn(dr,fr,e,t);a.layers=this.layers,this.add(a);let o=new tn(dr,fr,e,t);o.layers=this.layers,this.add(o);let c=new tn(dr,fr,e,t);c.layers=this.layers,this.add(c);let l=new tn(dr,fr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===ri)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ds)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Vo=class extends tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Wo=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,a;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,i,c,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){o.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,a=i;r!==a;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,i){Bt.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let a=this._workIndex*r;Bt.multiplyQuaternionsFlat(e,a,e,t,e,n),Bt.slerpFlat(e,t,e,t,e,a,i)}_lerp(e,t,n,i,r){let a=1-i;for(let o=0;o!==r;++o){let c=t+o;e[c]=e[c]*a+e[n+o]*i}}_lerpAdditive(e,t,n,i,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*i}}},vu="\\[\\]\\.:\\/",Mm=new RegExp("["+vu+"]","g"),_u="[^"+vu+"]",Sm="[^"+vu.replace("\\.","")+"]",wm=/((?:WC+[\/:])*)/.source.replace("WC",_u),Em=/(WCOD+)?/.source.replace("WCOD",Sm),Tm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_u),Am=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_u),Rm=new RegExp("^"+wm+Em+Tm+Am+"$"),Cm=["material","materials","bones","map"],kl=class{constructor(e,t,n){let i=n||Wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Wt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Mm,"")}static parseTrackName(e){let t=Rm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Cm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ct("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[i];if(a===void 0){let l=t.nodeName;gt("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Wt.Composite=kl;Wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Wt.prototype.GetterByBindingType=[Wt.prototype._getValue_direct,Wt.prototype._getValue_array,Wt.prototype._getValue_arrayElement,Wt.prototype._getValue_toArray];Wt.prototype.SetterByBindingTypeAndVersioning=[[Wt.prototype._setValue_direct,Wt.prototype._setValue_direct_setNeedsUpdate,Wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_array,Wt.prototype._setValue_array_setNeedsUpdate,Wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_arrayElement,Wt.prototype._setValue_arrayElement_setNeedsUpdate,Wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_fromArray,Wt.prototype._setValue_fromArray_setNeedsUpdate,Wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qo=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,a=r.length,o=new Array(a),c={endingStart:Is,endingEnd:Is};for(let l=0;l!==a;++l){let u=r[l].createInterpolant(null);o[l]=u,u.settings=c}this._interpolantSettings=c,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Gd,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,r=e._clip.duration,a=r/i,o=i/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);let c=o.parameterPositions,l=o.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/a,l[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Wd:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(a),l[u].accumulateAdditive(o);break;case Lc:default:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(a),l[u].accumulate(i,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,a=n===Vd;if(e===0)return r===-1?i:a&&(r&1)===1?t-i:i;if(n===Hd){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=t||i<0){let o=Math.floor(i/t);i-=t*o,r+=Math.abs(o);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=i;if(a&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=Ls,i.endingEnd=Ls):(e?i.endingStart=this.zeroSlopeAtStart?Ls:Is:i.endingStart=ia,t?i.endingEnd=this.zeroSlopeAtEnd?Ls:Is:i.endingEnd=ia)}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,c=a.sampleValues;return o[0]=r,c[0]=t,o[1]=r+e,c[1]=n,this}},Pm=new Float32Array(1),Ta=class extends vi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,a=e._propertyBindings,o=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,u=l[c];u===void 0&&(u={},l[c]=u);for(let h=0;h!==r;++h){let f=i[h],d=f.name,g=u[d];if(g!==void 0)++g.referenceCount,a[h]=g;else{if(g=a[h],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,c,d));continue}let v=t&&t._propertyBindings[h].binding.parsedPath;g=new Wo(Wt.create(n,d,v),f.ValueTypeName,f.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,c,d),a[h]=g}o[h].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=i.length,i.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a[r],c=o.knownActions,l=c[c.length-1],u=e._byClipCacheIndex;l._byClipCacheIndex=u,c[u]=l,c.pop(),e._byClipCacheIndex=null;let h=o.actionByRoot,f=(e._localRoot||this._root).uuid;delete h[f],c.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,a=i[t];a===void 0&&(a={},i[t]=a),a[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[i],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new ya(new Float32Array(2),new Float32Array(2),1,Pm),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,a=typeof e=="string"?Gs.findByName(i,e):e,o=a!==null?a.uuid:e,c=this._actionsByClip[o],l=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Lc),c!==void 0){let h=c.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;l=c.knownActions[0],a===null&&(a=l._clip)}if(a===null)return null;let u=new qo(this,a,t,n);return this._bindAction(u,l),this._addInactiveAction(u,o,r),u}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?Gs.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(i,e,r,a);let o=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)o[l].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let a=r.knownActions;for(let o=0,c=a.length;o!==c;++o){let l=a[o];this._deactivateAction(l);let u=l._cacheIndex,h=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a in n){let o=n[a].actionByRoot,c=o[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var zl=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};function yu(s,e,t,n){let i=Im(n);switch(t){case ru:return s*e;case $o:return s*e/i.components*i.byteLength;case Qo:return s*e/i.components*i.byteLength;case bs:return s*e*2/i.components*i.byteLength;case ec:return s*e*2/i.components*i.byteLength;case au:return s*e*3/i.components*i.byteLength;case ci:return s*e*4/i.components*i.byteLength;case tc:return s*e*4/i.components*i.byteLength;case Aa:case Ra:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ca:case Pa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ic:case rc:return Math.max(s,16)*Math.max(e,8)/4;case nc:case sc:return Math.max(s,8)*Math.max(e,8)/2;case ac:case oc:case lc:case uc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case cc:case Ia:case hc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case dc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case fc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case pc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case mc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case gc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case xc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case bc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case vc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case _c:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case yc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Mc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Sc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case wc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Ec:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Tc:case Ac:case Rc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Cc:case Pc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case La:case Ic:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Im(s){switch(s){case zn:case tu:return{byteLength:1,components:1};case Dr:case nu:case dn:return{byteLength:2,components:1};case Yo:case Zo:return{byteLength:2,components:4};case Yn:case Jo:case Zn:return{byteLength:4,components:1};case iu:case su:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ct("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Cf(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Dm(s){let e=new WeakMap;function t(o,c){let l=o.array,u=o.usage,h=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,u),o.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=s.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,l){let u=c.array,h=c.updateRanges;if(s.bindBuffer(l,o),h.length===0)s.bufferSubData(l,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){let g=h[f],v=h[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,h[f]=v)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){let v=h[d];s.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(s.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:r,update:a}}var Fm=`#ifdef USE_ALPHAHASH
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
}`,vt={alphahash_fragment:Fm,alphahash_pars_fragment:Nm,alphamap_fragment:Um,alphamap_pars_fragment:Om,alphatest_fragment:Bm,alphatest_pars_fragment:km,aomap_fragment:zm,aomap_pars_fragment:Hm,batching_pars_vertex:Gm,batching_vertex:Vm,begin_vertex:Wm,beginnormal_vertex:qm,bsdfs:Xm,iridescence_fragment:jm,bumpmap_pars_fragment:Km,clipping_planes_fragment:Jm,clipping_planes_pars_fragment:Ym,clipping_planes_pars_vertex:Zm,clipping_planes_vertex:$m,color_fragment:Qm,color_pars_fragment:eg,color_pars_vertex:tg,color_vertex:ng,common:ig,defaultnormal_vertex:sg,displacementmap_pars_vertex:rg,displacementmap_vertex:ag,emissivemap_fragment:og,emissivemap_pars_fragment:cg,colorspace_fragment:lg,colorspace_pars_fragment:ug,envmap_fragment:hg,envmap_common_pars_fragment:dg,envmap_pars_fragment:fg,envmap_pars_vertex:pg,envmap_physical_pars_fragment:Eg,envmap_vertex:mg,fog_vertex:gg,fog_pars_vertex:xg,fog_fragment:bg,fog_pars_fragment:vg,gradientmap_pars_fragment:_g,lightmap_pars_fragment:yg,lights_lambert_fragment:Mg,lights_lambert_pars_fragment:Sg,lights_pars_begin:wg,lights_toon_fragment:Tg,lights_toon_pars_fragment:Ag,lights_phong_fragment:Rg,lights_phong_pars_fragment:Cg,lights_physical_fragment:Pg,lights_physical_pars_fragment:Ig,lights_fragment_begin:Lg,lights_fragment_maps:Dg,lights_fragment_end:Fg,lightprobes_pars_fragment:Ng,logdepthbuf_fragment:Ug,logdepthbuf_pars_fragment:Og,logdepthbuf_pars_vertex:Bg,logdepthbuf_vertex:kg,map_fragment:zg,map_pars_fragment:Hg,map_particle_fragment:Gg,map_particle_pars_fragment:Vg,metalnessmap_fragment:Wg,metalnessmap_pars_fragment:qg,morphinstance_vertex:Xg,morphcolor_vertex:jg,morphnormal_vertex:Kg,morphtarget_pars_vertex:Jg,morphtarget_vertex:Yg,normal_fragment_begin:Zg,normal_fragment_maps:$g,normal_pars_fragment:Qg,normal_pars_vertex:e0,normal_vertex:t0,normalmap_pars_fragment:n0,clearcoat_normal_fragment_begin:i0,clearcoat_normal_fragment_maps:s0,clearcoat_pars_fragment:r0,iridescence_pars_fragment:a0,opaque_fragment:o0,packing:c0,premultiplied_alpha_fragment:l0,project_vertex:u0,dithering_fragment:h0,dithering_pars_fragment:d0,roughnessmap_fragment:f0,roughnessmap_pars_fragment:p0,shadowmap_pars_fragment:m0,shadowmap_pars_vertex:g0,shadowmap_vertex:x0,shadowmask_pars_fragment:b0,skinbase_vertex:v0,skinning_pars_vertex:_0,skinning_vertex:y0,skinnormal_vertex:M0,specularmap_fragment:S0,specularmap_pars_fragment:w0,tonemapping_fragment:E0,tonemapping_pars_fragment:T0,transmission_fragment:A0,transmission_pars_fragment:R0,uv_pars_fragment:C0,uv_pars_vertex:P0,uv_vertex:I0,worldpos_vertex:L0,background_vert:D0,background_frag:F0,backgroundCube_vert:N0,backgroundCube_frag:U0,cube_vert:O0,cube_frag:B0,depth_vert:k0,depth_frag:z0,distance_vert:H0,distance_frag:G0,equirect_vert:V0,equirect_frag:W0,linedashed_vert:q0,linedashed_frag:X0,meshbasic_vert:j0,meshbasic_frag:K0,meshlambert_vert:J0,meshlambert_frag:Y0,meshmatcap_vert:Z0,meshmatcap_frag:$0,meshnormal_vert:Q0,meshnormal_frag:ex,meshphong_vert:tx,meshphong_frag:nx,meshphysical_vert:ix,meshphysical_frag:sx,meshtoon_vert:rx,meshtoon_frag:ax,points_vert:ox,points_frag:cx,shadow_vert:lx,shadow_frag:ux,sprite_vert:hx,sprite_frag:dx},Ke={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new bt}},envmap:{envMap:{value:null},envMapRotation:{value:new bt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new bt},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0},uvTransform:{value:new bt}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new Ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}}},$n={basic:{uniforms:Dn([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.fog]),vertexShader:vt.meshbasic_vert,fragmentShader:vt.meshbasic_frag},lambert:{uniforms:Dn([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,Ke.lights,{emissive:{value:new He(0)},envMapIntensity:{value:1}}]),vertexShader:vt.meshlambert_vert,fragmentShader:vt.meshlambert_frag},phong:{uniforms:Dn([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,Ke.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:vt.meshphong_vert,fragmentShader:vt.meshphong_frag},standard:{uniforms:Dn([Ke.common,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.roughnessmap,Ke.metalnessmap,Ke.fog,Ke.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag},toon:{uniforms:Dn([Ke.common,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.gradientmap,Ke.fog,Ke.lights,{emissive:{value:new He(0)}}]),vertexShader:vt.meshtoon_vert,fragmentShader:vt.meshtoon_frag},matcap:{uniforms:Dn([Ke.common,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,{matcap:{value:null}}]),vertexShader:vt.meshmatcap_vert,fragmentShader:vt.meshmatcap_frag},points:{uniforms:Dn([Ke.points,Ke.fog]),vertexShader:vt.points_vert,fragmentShader:vt.points_frag},dashed:{uniforms:Dn([Ke.common,Ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:vt.linedashed_vert,fragmentShader:vt.linedashed_frag},depth:{uniforms:Dn([Ke.common,Ke.displacementmap]),vertexShader:vt.depth_vert,fragmentShader:vt.depth_frag},normal:{uniforms:Dn([Ke.common,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,{opacity:{value:1}}]),vertexShader:vt.meshnormal_vert,fragmentShader:vt.meshnormal_frag},sprite:{uniforms:Dn([Ke.sprite,Ke.fog]),vertexShader:vt.sprite_vert,fragmentShader:vt.sprite_frag},background:{uniforms:{uvTransform:{value:new bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:vt.background_vert,fragmentShader:vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new bt}},vertexShader:vt.backgroundCube_vert,fragmentShader:vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:vt.cube_vert,fragmentShader:vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:vt.equirect_vert,fragmentShader:vt.equirect_frag},distance:{uniforms:Dn([Ke.common,Ke.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:vt.distance_vert,fragmentShader:vt.distance_frag},shadow:{uniforms:Dn([Ke.lights,Ke.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:vt.shadow_vert,fragmentShader:vt.shadow_frag}};$n.physical={uniforms:Dn([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new bt},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new bt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new bt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new bt},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new bt},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new bt},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new bt},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new bt}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag};var Nc={r:0,b:0,g:0},fx=new Ye,Pf=new bt;Pf.set(-1,0,0,0,1,0,0,0,1);function px(s,e,t,n,i,r){let a=new He(0),o=i===!0?0:1,c,l,u=null,h=0,f=null;function d(x){let y=x.isScene===!0?x.background:null;if(y&&y.isTexture){let _=x.backgroundBlurriness>0;y=e.get(y,_)}return y}function g(x){let y=!1,_=d(x);_===null?m(a,o):_&&_.isColor&&(m(_,1),y=!0);let M=s.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(x,y){let _=d(y);_&&_.isCubeTexture?(l===void 0&&(l=new ht(new Sn(1,1,1),new Ft({name:"BackgroundCubeMaterial",uniforms:Ys($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,S,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(fx.makeRotationFromEuler(y.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Pf),l.material.toneMapped=At.getTransfer(_.colorSpace)!==zt,(u!==_||h!==_.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=_,h=_.version,f=s.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new ht(new Xt(2,2),new Ft({name:"BackgroundMaterial",uniforms:Ys($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=At.getTransfer(_.colorSpace)!==zt,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||h!==_.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=_,h=_.version,f=s.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function m(x,y){x.getRGB(Nc,bu(s)),t.buffers.color.setClear(Nc.r,Nc.g,Nc.b,y,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,y=1){a.set(x),o=y,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,m(a,o)},render:g,addToRenderList:v,dispose:p}}function mx(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,a=!1;function o(A,R,O,L,G){let q=!1,H=h(A,L,O,R);r!==H&&(r=H,l(r.object)),q=d(A,L,O,G),q&&g(A,L,O,G),G!==null&&e.update(G,s.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,_(A,R,O,L),G!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function c(){return s.createVertexArray()}function l(A){return s.bindVertexArray(A)}function u(A){return s.deleteVertexArray(A)}function h(A,R,O,L){let G=L.wireframe===!0,q=n[R.id];q===void 0&&(q={},n[R.id]=q);let H=A.isInstancedMesh===!0?A.id:0,ae=q[H];ae===void 0&&(ae={},q[H]=ae);let K=ae[O.id];K===void 0&&(K={},ae[O.id]=K);let j=K[G];return j===void 0&&(j=f(c()),K[G]=j),j}function f(A){let R=[],O=[],L=[];for(let G=0;G<t;G++)R[G]=0,O[G]=0,L[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:O,attributeDivisors:L,object:A,attributes:{},index:null}}function d(A,R,O,L){let G=r.attributes,q=R.attributes,H=0,ae=O.getAttributes();for(let K in ae)if(ae[K].location>=0){let Z=G[K],Le=q[K];if(Le===void 0&&(K==="instanceMatrix"&&A.instanceMatrix&&(Le=A.instanceMatrix),K==="instanceColor"&&A.instanceColor&&(Le=A.instanceColor)),Z===void 0||Z.attribute!==Le||Le&&Z.data!==Le.data)return!0;H++}return r.attributesNum!==H||r.index!==L}function g(A,R,O,L){let G={},q=R.attributes,H=0,ae=O.getAttributes();for(let K in ae)if(ae[K].location>=0){let Z=q[K];Z===void 0&&(K==="instanceMatrix"&&A.instanceMatrix&&(Z=A.instanceMatrix),K==="instanceColor"&&A.instanceColor&&(Z=A.instanceColor));let Le={};Le.attribute=Z,Z&&Z.data&&(Le.data=Z.data),G[K]=Le,H++}r.attributes=G,r.attributesNum=H,r.index=L}function v(){let A=r.newAttributes;for(let R=0,O=A.length;R<O;R++)A[R]=0}function m(A){p(A,0)}function p(A,R){let O=r.newAttributes,L=r.enabledAttributes,G=r.attributeDivisors;O[A]=1,L[A]===0&&(s.enableVertexAttribArray(A),L[A]=1),G[A]!==R&&(s.vertexAttribDivisor(A,R),G[A]=R)}function x(){let A=r.newAttributes,R=r.enabledAttributes;for(let O=0,L=R.length;O<L;O++)R[O]!==A[O]&&(s.disableVertexAttribArray(O),R[O]=0)}function y(A,R,O,L,G,q,H){H===!0?s.vertexAttribIPointer(A,R,O,G,q):s.vertexAttribPointer(A,R,O,L,G,q)}function _(A,R,O,L){v();let G=L.attributes,q=O.getAttributes(),H=R.defaultAttributeValues;for(let ae in q){let K=q[ae];if(K.location>=0){let j=G[ae];if(j===void 0&&(ae==="instanceMatrix"&&A.instanceMatrix&&(j=A.instanceMatrix),ae==="instanceColor"&&A.instanceColor&&(j=A.instanceColor)),j!==void 0){let Z=j.normalized,Le=j.itemSize,Xe=e.get(j);if(Xe===void 0)continue;let ne=Xe.buffer,Pe=Xe.type,ue=Xe.bytesPerElement,Se=Pe===s.INT||Pe===s.UNSIGNED_INT||j.gpuType===Jo;if(j.isInterleavedBufferAttribute){let be=j.data,Ne=be.isInterleavedBuffer===!0?be.stride:be.itemSize,V=j.offset;if(be.isInstancedInterleavedBuffer||be.isInstancedBufferAttribute){for(let z=0;z<K.locationSize;z++)p(K.location+z,be.meshPerAttribute);A.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let z=0;z<K.locationSize;z++)m(K.location+z);s.bindBuffer(s.ARRAY_BUFFER,ne);for(let z=0;z<K.locationSize;z++)y(K.location+z,Le/K.locationSize,Pe,Z,Ne*ue,(V+Le/K.locationSize*z)*ue,Se)}else{if(j.isInstancedBufferAttribute){for(let be=0;be<K.locationSize;be++)p(K.location+be,j.meshPerAttribute);A.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let be=0;be<K.locationSize;be++)m(K.location+be);s.bindBuffer(s.ARRAY_BUFFER,ne);for(let be=0;be<K.locationSize;be++)y(K.location+be,Le/K.locationSize,Pe,Z,Le*ue,Le/K.locationSize*be*ue,Se)}}else if(H!==void 0){let Z=H[ae];if(Z!==void 0)switch(Z.length){case 2:s.vertexAttrib2fv(K.location,Z);break;case 3:s.vertexAttrib3fv(K.location,Z);break;case 4:s.vertexAttrib4fv(K.location,Z);break;default:s.vertexAttrib1fv(K.location,Z)}}}}x()}function M(){N();for(let A in n){let R=n[A];for(let O in R){let L=R[O];for(let G in L){let q=L[G];for(let H in q)u(q[H].object),delete q[H];delete L[G]}}delete n[A]}}function S(A){if(n[A.id]===void 0)return;let R=n[A.id];for(let O in R){let L=R[O];for(let G in L){let q=L[G];for(let H in q)u(q[H].object),delete q[H];delete L[G]}}delete n[A.id]}function b(A){for(let R in n){let O=n[R];for(let L in O){let G=O[L];if(G[A.id]===void 0)continue;let q=G[A.id];for(let H in q)u(q[H].object),delete q[H];delete G[A.id]}}}function T(A){for(let R in n){let O=n[R],L=A.isInstancedMesh===!0?A.id:0,G=O[L];if(G!==void 0){for(let q in G){let H=G[q];for(let ae in H)u(H[ae].object),delete H[ae];delete G[q]}delete O[L],Object.keys(O).length===0&&delete n[R]}}}function N(){C(),a=!0,r!==i&&(r=i,l(r.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:N,resetDefaultState:C,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfObject:T,releaseStatesOfProgram:b,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function gx(s,e,t){let n;function i(c){n=c}function r(c,l){s.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,u){u!==0&&(s.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let f=0;for(let d=0;d<u;d++)f+=l[d];t.update(f,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function xx(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(b){return!(b!==ci&&n.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let T=b===dn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==zn&&b!==Zn&&!T&&n.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function c(b){if(b==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(ct("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&ct("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&ct("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),M=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:_,maxSamples:M,samples:S}}function bx(s){let e=this,t=null,n=0,i=!1,r=!1,a=new Xn,o=new bt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||i;return i=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,p=s.get(h);if(!i||g===null||g.length===0||r&&!m)r?u(null):l();else{let x=r?0:n,y=x*4,_=p.clippingState||null;c.value=_,_=u(g,f,y,d);for(let M=0;M!==y;++M)_[M]=t[M];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,g){let v=h!==null?h.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let p=d+v*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,_=d;y!==v;++y,_+=4)a.copy(h[y]).applyMatrix4(x,o),a.normal.toArray(m,_),m[_+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var Zs=class extends hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new ma(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Sn(5,5,5),r=new Ft({name:"CubemapFromEquirect",uniforms:Ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:En,blending:yi});r.uniforms.tEquirect.value=t;let a=new ht(i,r),o=t.minFilter;return t.minFilter===Ln&&(t.minFilter=rn),new Cr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},cf=256,vx=3,_x=20,If=256,Lf=16,yx=3,Mx=new F,Sx=new He,Or=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Cr(1,10,null),this._boxMesh=new ht(new Sn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=Mx}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,g=c.autoClearStencil,v=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(e.background=c.getClearColor(Sx));let m=new Cr(n,i,u);return m.position.copy(o),m.update(c,e),c.autoClear=h,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=g,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(cf,pu(e))}_fromTexture(e,t){e.mapping===js||e.mapping===Ir?this._setSize(e.image.length===0?cf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=lf(e,!1,!1),n=Math.log2(e)-vx;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=lf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===js||e.mapping===Ir?(this._cubemapMaterial===null&&(this._cubemapMaterial=hf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=uf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=wx(),this._integrationMaterial=Ex());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Lf);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-yx)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(If*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Tx());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(r,0,n)}};function lf(s,e,t){return new Zs(s,{minFilter:Ln,generateMipmaps:e,type:dn,colorSpace:On,depthBuffer:t})}function Ua(s,e,t){return new Ft({name:s,uniforms:e,vertexShader:vt.cube_vert,fragmentShader:t,side:En,blending:yi,depthTest:!1,depthWrite:!1})}function wx(){return Ua("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${If}u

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
	`)}function Ex(){return Ua("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Lf}},`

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
	`)}function uf(){return Ua("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function hf(){return Ua("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ax(s){let e=new WeakMap,t=new WeakMap,n=null;function i(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Xo||d===jo)if(e.has(f)){let g=e.get(f).texture;return o(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let v=new Zs(g.height);return v.fromEquirectangularTexture(s,f),e.set(f,v),f.addEventListener("dispose",l),o(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,g=d===Xo||d===jo,v=d===js||d===Ir;if(g||v){let m=t.get(f),p=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return n===null&&(n=new Or(s)),m=g?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let x=f.image;return g&&x&&x.height>0||v&&x&&c(x)?(n===null&&(n=new Or(s)),m=g?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function o(f,d){return d===Xo?f.mapping=js:d===jo&&(f.mapping=Ir),f}function c(f){let d=0,g=6;for(let v=0;v<g;v++)f[v]!==void 0&&d++;return d===g}function l(f){let d=f.target;d.removeEventListener("dispose",l);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:h}}function Rx(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Ds("WebGLRenderer: "+n+" extension not supported."),i}}}function Cx(s,e,t,n){let i={},r=new WeakMap,a=new FinalizationRegistry(g=>delete i[g]);function o(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete i[g.id],a.unregister(g);let v=r.get(g);v&&(e.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,v){return i[v.id]!==void 0||(v.addEventListener("dispose",o),i[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function u(g){let v=g.attributes;for(let m in v)e.update(v[m],s.ARRAY_BUFFER)}function h(g){let v=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let x=v!==null?v.array.length:m.array.length/3-1,y=m.count>=65535?la:ca,_=new y(Math.ceil(x/3)*6,1),M=_.array;if(v!==null){let b=v.array;p=v.version;for(let T=0,N=0;T<x;T+=3){let C=b[T+0],A=b[T+1],R=b[T+2];M[N++]=C,M[N++]=A,M[N++]=A,M[N++]=R,M[N++]=R,M[N++]=C}}else{p=m.version;for(let b=0,T=0;b<x;b+=3){let N=b+0,C=b+1,A=b+2;M[T++]=N,M[T++]=C,M[T++]=C,M[T++]=A,M[T++]=A,M[T++]=N}}_.version=p;let S=r.get(g);S&&e.remove(S),r.set(g,_)}function f(g){let v=r.get(g);if(v){let m=g.index;m!==null&&v.version<m.version&&h(g)}else h(g);return r.get(g)}function d(){for(let g in i){let v=i[g].deref();v!==void 0&&c(v)}}return{get:l,update:u,getWireframeAttribute:f,dispose:d}}function Px(s,e,t){let n;function i(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,f){s.drawElements(n,f,r,h*a),t.update(f,n,1)}function l(h,f,d){d!==0&&(s.drawElementsInstanced(n,f,r,h*a,d),t.update(f,n,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,d);let v=0;for(let m=0;m<d;m++)v+=f[m];t.update(v,n,1)}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Ix(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:gt("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Lx(s,e,t){let n=new WeakMap,i=new _t;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==h){let N=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",N)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],y=0;d===!0&&(y=1),g===!0&&(y=2),v===!0&&(y=3);let _=o.attributes.position.count*y,M=1;_>e.maxTextureSize&&(M=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let S=new Float32Array(_*M*4*h),b=new aa(S,_,M,h);b.type=Zn,b.needsUpdate=!0;let T=y*4;for(let C=0;C<h;C++){let A=m[C],R=p[C],O=x[C],L=_*M*4*C;for(let G=0;G<A.count;G++){let q=G*T;d===!0&&(i.fromBufferAttribute(A,G),S[L+q+0]=i.x,S[L+q+1]=i.y,S[L+q+2]=i.z,S[L+q+3]=0),g===!0&&(i.fromBufferAttribute(R,G),S[L+q+4]=i.x,S[L+q+5]=i.y,S[L+q+6]=i.z,S[L+q+7]=0),v===!0&&(i.fromBufferAttribute(O,G),S[L+q+8]=i.x,S[L+q+9]=i.y,S[L+q+10]=i.z,S[L+q+11]=O.itemSize===4?i.w:1)}}f={count:h,texture:b,size:new Ze(_,M)},n.set(o,f),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];let g=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Dx(s,e,t,n,i){let r=new WeakMap;function a(l){let u=i.render.frame,h=l.geometry,f=e.get(l,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function o(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var Fx={[jl]:"LINEAR_TONE_MAPPING",[Kl]:"REINHARD_TONE_MAPPING",[Jl]:"CINEON_TONE_MAPPING",[Yl]:"ACES_FILMIC_TONE_MAPPING",[$l]:"AGX_TONE_MAPPING",[Ql]:"NEUTRAL_TONE_MAPPING",[Zl]:"CUSTOM_TONE_MAPPING"};function Nx(s,e,t,n,i,r){let a=new hn(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new kt;u.setAttribute("position",new St([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new St([0,2,0,0,2,0],2));let h=new No({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ht(u,h),d=new In(-1,1,1,-1,0,1),g=null,v=null,m=!1,p,x=null,y=[],_=!1;this.setSize=function(M,S){a.setSize(M,S),o!==null&&o.setSize(M,S),c!==null&&c.setSize(M,S);for(let b=0;b<y.length;b++){let T=y[b];T.setSize&&T.setSize(M,S)}},this.setEffects=function(M){y=M,_=y.length>0&&y[0].isRenderPass===!0;let S=a.width,b=a.height;y.length>0&&o===null&&(o=new hn(S,b,{type:dn,depthBuffer:!1,stencilBuffer:!1}),c=new hn(S,b,{type:dn,depthBuffer:!1,stencilBuffer:!1}));let T=i===!0&&y.some(N=>N.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&l===null&&(l=new _i(S,b),r===!0&&(l.format=$i,l.type=Js)),a.dispose(),a.depthTexture=T?l:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let N=0;N<y.length;N++){let C=y[N];C.setSize&&C.setSize(S,b),T&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(l)}},this.begin=function(M,S){if(m||M.toneMapping===oi&&y.length===0)return!1;if(x=S,S!==null){let b=S.width,T=S.height;(a.width!==b||a.height!==T)&&this.setSize(b,T)}return _===!1&&M.setRenderTarget(a),p=M.toneMapping,M.toneMapping=oi,!0},this.hasRenderPass=function(){return _},this.end=function(M,S){M.toneMapping=p,m=!0;let b=a,T=o;for(let N=0;N<y.length;N++){let C=y[N];C.enabled!==!1&&(C.render(M,T,b,S),C.needsSwap!==!1&&(b=T,T=T===o?c:o))}if(g!==M.outputColorSpace||v!==M.toneMapping){g=M.outputColorSpace,v=M.toneMapping,h.defines={},At.getTransfer(g)===zt&&(h.defines.SRGB_TRANSFER="");let N=Fx[v];N&&(h.defines[N]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=b.texture,M.setRenderTarget(x),M.render(f,d),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var Df=new on,Ff=new _i(1,1),Nf=new ga(1),Uf=new aa,Of=new Po,Bf=new ma,df=[],ff=[],pf=new Float32Array(16),mf=new Float32Array(9),gf=new Float32Array(4);function Br(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=df[i];if(r===void 0&&(r=new Float32Array(i),df[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function mn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function gn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Bc(s,e){let t=ff[e];t===void 0&&(t=new Int32Array(e),ff[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Ux(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Ox(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;s.uniform2fv(this.addr,e),gn(t,e)}}function Bx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(mn(t,e))return;s.uniform3fv(this.addr,e),gn(t,e)}}function kx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;s.uniform4fv(this.addr,e),gn(t,e)}}function zx(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;gf.set(n),s.uniformMatrix2fv(this.addr,!1,gf),gn(t,n)}}function Hx(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;mf.set(n),s.uniformMatrix3fv(this.addr,!1,mf),gn(t,n)}}function Gx(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;pf.set(n),s.uniformMatrix4fv(this.addr,!1,pf),gn(t,n)}}function Vx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Wx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;s.uniform2iv(this.addr,e),gn(t,e)}}function qx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;s.uniform3iv(this.addr,e),gn(t,e)}}function Xx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;s.uniform4iv(this.addr,e),gn(t,e)}}function jx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Kx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;s.uniform2uiv(this.addr,e),gn(t,e)}}function Jx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;s.uniform3uiv(this.addr,e),gn(t,e)}}function Yx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;s.uniform4uiv(this.addr,e),gn(t,e)}}function kc(s){return s.version===0&&(s.compareFunction=uu,s.needsUpdate=!0),s}function Zx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=kc(Ff):r=Df,t.setTexture2D(e||r,i)}function $x(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Of,i)}function Qx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=kc(Nf):r=Bf,t.setTextureCube(e||r,i)}function eb(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Uf,i)}function tb(s){switch(s){case 5126:return Ux;case 35664:return Ox;case 35665:return Bx;case 35666:return kx;case 35674:return zx;case 35675:return Hx;case 35676:return Gx;case 5124:case 35670:return Vx;case 35667:case 35671:return Wx;case 35668:case 35672:return qx;case 35669:case 35673:return Xx;case 5125:return jx;case 36294:return Kx;case 36295:return Jx;case 36296:return Yx;case 35678:case 36198:case 36298:case 36306:case 35682:return Zx;case 35679:case 36299:case 36307:return $x;case 35680:case 36300:case 36308:case 36293:return Qx;case 36289:case 36303:case 36311:case 36292:return eb}}function nb(s,e){s.uniform1fv(this.addr,e)}function ib(s,e){let t=Br(e,this.size,2);s.uniform2fv(this.addr,t)}function sb(s,e){let t=Br(e,this.size,3);s.uniform3fv(this.addr,t)}function rb(s,e){let t=Br(e,this.size,4);s.uniform4fv(this.addr,t)}function ab(s,e){let t=Br(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function ob(s,e){let t=Br(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function cb(s,e){let t=Br(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function lb(s,e){s.uniform1iv(this.addr,e)}function ub(s,e){s.uniform2iv(this.addr,e)}function hb(s,e){s.uniform3iv(this.addr,e)}function db(s,e){s.uniform4iv(this.addr,e)}function fb(s,e){s.uniform1uiv(this.addr,e)}function pb(s,e){s.uniform2uiv(this.addr,e)}function mb(s,e){s.uniform3uiv(this.addr,e)}function gb(s,e){s.uniform4uiv(this.addr,e)}function xb(s,e,t){let n=this.cache,i=e.length,r=Bc(t,i);mn(n,r)||(s.uniform1iv(this.addr,r),gn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=kc(Ff):a=Df;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function bb(s,e,t){let n=this.cache,i=e.length,r=Bc(t,i);mn(n,r)||(s.uniform1iv(this.addr,r),gn(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Of,r[a])}function vb(s,e,t){let n=this.cache,i=e.length,r=Bc(t,i);mn(n,r)||(s.uniform1iv(this.addr,r),gn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=kc(Nf):a=Bf;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,r[o])}function _b(s,e,t){let n=this.cache,i=e.length,r=Bc(t,i);mn(n,r)||(s.uniform1iv(this.addr,r),gn(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Uf,r[a])}function yb(s){switch(s){case 5126:return nb;case 35664:return ib;case 35665:return sb;case 35666:return rb;case 35674:return ab;case 35675:return ob;case 35676:return cb;case 5124:case 35670:return lb;case 35667:case 35671:return ub;case 35668:case 35672:return hb;case 35669:case 35673:return db;case 5125:return fb;case 36294:return pb;case 36295:return mb;case 36296:return gb;case 35678:case 36198:case 36298:case 36306:case 35682:return xb;case 35679:case 36299:case 36307:return bb;case 35680:case 36300:case 36308:case 36293:return vb;case 36289:case 36303:case 36311:case 36292:return _b}}var wu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=tb(t.type)}},Eu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=yb(t.type)}},Tu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},Mu=/(\w+)(\])?(\[|\.)?/g;function xf(s,e){s.seq.push(e),s.map[e.id]=e}function Mb(s,e,t){let n=s.name,i=n.length;for(Mu.lastIndex=0;;){let r=Mu.exec(n),a=Mu.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){xf(t,l===void 0?new wu(o,s,e):new Eu(o,s,e));break}else{let h=t.map[o];h===void 0&&(h=new Tu(o),xf(t,h)),t=h}}}var Ur=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Mb(o,c,this)}let i=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function bf(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Sb=37297,wb=0;function Eb(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var vf=new bt;function Tb(s){At._getMatrix(vf,At.workingColorSpace,s);let e=`mat3( ${vf.elements.map(t=>t.toFixed(4))} )`;switch(At.getTransfer(s)){case sa:return[e,"LinearTransferOETF"];case zt:return[e,"sRGBTransferOETF"];default:return ct("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function _f(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Eb(s.getShaderSource(e),o)}else return r}function Ab(s,e){let t=Tb(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Rb={[jl]:"Linear",[Kl]:"Reinhard",[Jl]:"Cineon",[Yl]:"ACESFilmic",[$l]:"AgX",[Ql]:"Neutral",[Zl]:"Custom"};function Cb(s,e){let t=Rb[e];return t===void 0?(ct("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Uc=new F;function Pb(){At.getLuminanceCoefficients(Uc);let s=Uc.x.toFixed(4),e=Uc.y.toFixed(4),t=Uc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ib(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Na).join(`
`)}function Lb(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Db(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Na(s){return s!==""}function yf(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Mf(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Fb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Au(s){return s.replace(Fb,Nb)}function Nb(s,e){let t=vt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Au(t)}var Ub=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sf(s){return s.replace(Ub,Ob)}function Ob(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function wf(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}var Bb={[qs]:"SHADOWMAP_TYPE_PCF",[Pr]:"SHADOWMAP_TYPE_VSM"};function kb(s){return Bb[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var zb={[Ir]:"ENVMAP_MODE_REFRACTION"};function Hb(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":zb[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Gb={[Xl]:"ENVMAP_BLENDING_MULTIPLY",[Bd]:"ENVMAP_BLENDING_MIX",[kd]:"ENVMAP_BLENDING_ADD"};function Vb(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Gb[s.combine]||"ENVMAP_BLENDING_NONE"}function Wb(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=kb(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Hb(t),h=Vb(t),f=Ib(t),d=Lb(r),g=i.createProgram(),v,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Na).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Na).join(`
`),m.length>0&&(m+=`
`)):(v=[wf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Na).join(`
`),m=[wf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==oi?"#define TONE_MAPPING":"",t.toneMapping!==oi?vt.tonemapping_pars_fragment:"",t.toneMapping!==oi?Cb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",vt.colorspace_pars_fragment,Ab("linearToOutputTexel",t.outputColorSpace),Pb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Na).join(`
`)),a=Au(a),a=yf(a,t),a=Mf(a,t),o=Au(o),o=yf(o,t),o=Mf(o,t),a=Sf(a),o=Sf(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===du?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===du?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=p+v+a,y=p+m+o,_=bf(i,i.VERTEX_SHADER,x),M=bf(i,i.FRAGMENT_SHADER,y);i.attachShader(g,_),i.attachShader(g,M),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function S(C){if(s.debug.checkShaderErrors){let A=i.getProgramInfoLog(g)||"",R=i.getShaderInfoLog(_)||"",O=i.getShaderInfoLog(M)||"",L=A.trim(),G=R.trim(),q=O.trim(),H=!0,ae=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,_,M);else{let K=_f(i,_,"vertex"),j=_f(i,M,"fragment");gt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+L+`
`+K+`
`+j)}else L!==""?ct("WebGLProgram: Program Info Log:",L):(G===""||q==="")&&(ae=!1);ae&&(C.diagnostics={runnable:H,programLog:L,vertexShader:{log:G,prefix:v},fragmentShader:{log:q,prefix:m}})}i.deleteShader(_),i.deleteShader(M),b=new Ur(i,g),T=Db(i,g)}let b;this.getUniforms=function(){return b===void 0&&S(this),b};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=i.getProgramParameter(g,Sb)),N},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=wb++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=_,this.fragmentShader=M,this}var qb=0,Ru=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Cu(e),t.set(e,n)),n}},Cu=class{constructor(e){this.id=qb++,this.code=e,this.usedTimes=0}};function Xb(s){return s===bs||s===Ia||s===La}function jb(s,e,t,n,i,r){let a=new oa,o=new Ru,c=new Set,l=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,T,N,C,A,R){let O=C.fog,L=A.geometry,G=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?C.environment:null,q=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,H=e.get(b.envMap||G,q),ae=f[b.type],K=n.precision;b.precision!==null&&(K=n.getMaxPrecision(b.precision),K!==b.precision&&ct("WebGLProgram.getParameters:",b.precision,"not supported, using",K,"instead."));let j=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,Z=j!==void 0?j.length:0,Le=0;L.morphAttributes.position!==void 0&&(Le=1),L.morphAttributes.normal!==void 0&&(Le=2),L.morphAttributes.color!==void 0&&(Le=3);let Xe,ne,Pe,ue;if(ae){let _e=$n[ae];Xe=_e.vertexShader,ne=_e.fragmentShader}else{Xe=b.vertexShader,ne=b.fragmentShader;let _e=o.getVertexShaderStage(b),pt=o.getFragmentShaderStage(b);o.update(b,_e,pt),Pe=_e.id,ue=pt.id}let Se=s.getRenderTarget(),be=s.state.buffers.depth.getReversed(),Ne=A.isInstancedMesh===!0,V=A.isBatchedMesh===!0,z=!!b.map,fe=!!b.matcap,U=!!H,$=U&&H.isPMREMTexture===!0,pe=!!b.aoMap,Ae=!!b.lightMap,oe=!!b.bumpMap&&b.wireframe===!1,Ee=!!b.normalMap,Be=!!b.displacementMap,Ge=!!b.emissiveMap,lt=!!b.metalnessMap,xt=!!b.roughnessMap,Nt=b.anisotropy>0,k=b.clearcoat>0,It=b.diffuseRoughness>0,yt=b.dispersion>0,Ct=b.retroreflectivity>0,Oe=b.iridescence>0,Vt=b.sheen>0,re=b.transmission>0,qe=Nt&&!!b.anisotropyMap,P=k&&!!b.clearcoatMap,w=k&&!!b.clearcoatNormalMap,Y=k&&!!b.clearcoatRoughnessMap,ge=It&&!!b.diffuseRoughnessMap,le=Oe&&!!b.iridescenceMap,Te=Oe&&!!b.iridescenceThicknessMap,Re=Vt&&!!b.sheenColorMap,ie=Vt&&!!b.sheenRoughnessMap,he=!!b.specularMap,Ce=!!b.specularColorMap,D=!!b.specularIntensityMap,ce=re&&!!b.transmissionMap,Q=re&&!!b.thicknessMap,we=!!b.gradientMap,xe=!!b.alphaMap,X=b.alphaTest>0,de=!!b.alphaHash,Ie=!!b.extensions,me=oi;b.toneMapped&&(Se===null||Se.isXRRenderTarget===!0)&&(me=s.toneMapping);let ke=$?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,je={shaderID:ae,shaderType:b.type,shaderName:b.name,vertexShader:Xe,fragmentShader:ne,defines:b.defines,customVertexShaderID:Pe,customFragmentShaderID:ue,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:K,batching:V,batchingColor:V&&A._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&A.instanceColor!==null,instancingMorph:Ne&&A.morphTexture!==null,outputColorSpace:Se===null?s.outputColorSpace:Se.isXRRenderTarget===!0?Se.texture.colorSpace:At.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:z,matcap:fe,envMap:U,envMapMode:U&&H.mapping,envMapPMREM:$,envMapMaxLod:$?ke.length-1:null,envMapSize:$?ke[0].width:null,aoMap:pe,lightMap:Ae,bumpMap:oe,normalMap:Ee,displacementMap:Be,emissiveMap:Ge,normalMapObjectSpace:Ee&&b.normalMapType===Xd,normalMapTangentSpace:Ee&&b.normalMapType===Dc,packedNormalMap:Ee&&b.normalMapType===Dc&&Xb(b.normalMap.format),metalnessMap:lt,roughnessMap:xt,anisotropy:Nt,anisotropyMap:qe,clearcoat:k,clearcoatMap:P,clearcoatNormalMap:w,clearcoatRoughnessMap:Y,diffuseRoughness:It,diffuseRoughnessMap:ge,dispersion:yt,retroreflection:Ct,iridescence:Oe,iridescenceMap:le,iridescenceThicknessMap:Te,sheen:Vt,sheenColorMap:Re,sheenRoughnessMap:ie,specularMap:he,specularColorMap:Ce,specularIntensityMap:D,transmission:re,transmissionMap:ce,thicknessMap:Q,gradientMap:we,opaque:b.transparent===!1&&b.blending===xs&&b.alphaToCoverage===!1,alphaMap:xe,alphaTest:X,alphaHash:de,combine:b.combine,mapUv:z&&d(b.map.channel),aoMapUv:pe&&d(b.aoMap.channel),lightMapUv:Ae&&d(b.lightMap.channel),bumpMapUv:oe&&d(b.bumpMap.channel),normalMapUv:Ee&&d(b.normalMap.channel),displacementMapUv:Be&&d(b.displacementMap.channel),emissiveMapUv:Ge&&d(b.emissiveMap.channel),metalnessMapUv:lt&&d(b.metalnessMap.channel),roughnessMapUv:xt&&d(b.roughnessMap.channel),anisotropyMapUv:qe&&d(b.anisotropyMap.channel),clearcoatMapUv:P&&d(b.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&d(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ge&&d(b.diffuseRoughnessMap.channel),iridescenceMapUv:le&&d(b.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&d(b.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&d(b.sheenColorMap.channel),sheenRoughnessMapUv:ie&&d(b.sheenRoughnessMap.channel),specularMapUv:he&&d(b.specularMap.channel),specularColorMapUv:Ce&&d(b.specularColorMap.channel),specularIntensityMapUv:D&&d(b.specularIntensityMap.channel),transmissionMapUv:ce&&d(b.transmissionMap.channel),thicknessMapUv:Q&&d(b.thicknessMap.channel),alphaMapUv:xe&&d(b.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Ee||Nt),vertexNormals:!!L.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!L.attributes.uv&&(z||xe),fog:!!O,useFog:b.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||L.attributes.normal===void 0&&Ee===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:be,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:Le,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:R.filter(_e=>_e.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&N.length>0,shadowMapType:s.shadowMap.type,toneMapping:me,decodeVideoTexture:z&&b.map.isVideoTexture===!0&&At.getTransfer(b.map.colorSpace)===zt,decodeVideoTextureEmissive:Ge&&b.emissiveMap.isVideoTexture===!0&&At.getTransfer(b.emissiveMap.colorSpace)===zt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Kt,flipSided:b.side===En,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ie&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&b.extensions.multiDraw===!0||V)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return je.vertexUv1s=c.has(1),je.vertexUv2s=c.has(2),je.vertexUv3s=c.has(3),c.clear(),je}function v(b){let T=[];if(b.shaderID?T.push(b.shaderID):(T.push(b.customVertexShaderID),T.push(b.customFragmentShaderID)),b.defines!==void 0)for(let N in b.defines)T.push(N),T.push(b.defines[N]);return b.isRawShaderMaterial===!1&&(m(T,b),p(T,b),T.push(s.outputColorSpace)),T.push(b.customProgramCacheKey),T.join()}function m(b,T){b.push(T.precision),b.push(T.outputColorSpace),b.push(T.envMapMode),b.push(T.envMapPMREM),b.push(T.envMapMaxLod),b.push(T.envMapSize),b.push(T.mapUv),b.push(T.alphaMapUv),b.push(T.lightMapUv),b.push(T.aoMapUv),b.push(T.bumpMapUv),b.push(T.normalMapUv),b.push(T.displacementMapUv),b.push(T.emissiveMapUv),b.push(T.metalnessMapUv),b.push(T.roughnessMapUv),b.push(T.anisotropyMapUv),b.push(T.clearcoatMapUv),b.push(T.clearcoatNormalMapUv),b.push(T.clearcoatRoughnessMapUv),b.push(T.diffuseRoughnessMapUv),b.push(T.iridescenceMapUv),b.push(T.iridescenceThicknessMapUv),b.push(T.sheenColorMapUv),b.push(T.sheenRoughnessMapUv),b.push(T.specularMapUv),b.push(T.specularColorMapUv),b.push(T.specularIntensityMapUv),b.push(T.transmissionMapUv),b.push(T.thicknessMapUv),b.push(T.combine),b.push(T.fogExp2),b.push(T.sizeAttenuation),b.push(T.morphTargetsCount),b.push(T.numSunLights),b.push(T.numDirLights),b.push(T.numPointLights),b.push(T.numSpotLights),b.push(T.numSpotLightMaps),b.push(T.numHemiLights),b.push(T.numRectAreaLights),b.push(T.numSunLightShadows),b.push(T.numDirLightShadows),b.push(T.numPointLightShadows),b.push(T.numSpotLightShadows),b.push(T.numSpotLightShadowsWithMaps),b.push(T.numLightProbes),b.push(T.numLightProbeGrids),b.push(T.shadowMapType),b.push(T.toneMapping),b.push(T.numClippingPlanes),b.push(T.numClipIntersection),b.push(T.depthPacking)}function p(b,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function x(b){let T=f[b.type],N;if(T){let C=$n[T];N=rf.clone(C.uniforms)}else N=b.uniforms;return N}function y(b,T){let N=u.get(T);return N!==void 0?++N.usedTimes:(N=new Wb(s,T,b,i),l.push(N),u.set(T,N)),N}function _(b){if(--b.usedTimes===0){let T=l.indexOf(b);l[T]=l[l.length-1],l.pop(),u.delete(b.cacheKey),b.destroy()}}function M(b){o.remove(b)}function S(){o.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:x,acquireProgram:y,releaseProgram:_,releaseShaderCache:M,programs:l,dispose:S}}function Kb(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Jb(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Ef(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Tf(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,g,v,m,p){let x=s[e];return x===void 0?(x={id:f.id,object:f,geometry:d,material:g,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:m,group:p},s[e]=x):(x.id=f.id,x.object=f,x.geometry=d,x.material=g,x.materialVariant=a(f),x.groupOrder=v,x.renderOrder=f.renderOrder,x.z=m,x.group=p),e++,x}function c(f,d,g,v,m,p,x){x.reversedDepth===!0&&(m=-m);let y=o(f,d,g,v,m,p);g.transmission>0?n.push(y):g.transparent===!0?i.push(y):t.push(y)}function l(f,d,g,v,m,p){let x=o(f,d,g,v,m,p);g.transmission>0?n.unshift(x):g.transparent===!0?i.unshift(x):t.unshift(x)}function u(f,d){t.length>1&&t.sort(f||Jb),n.length>1&&n.sort(d||Ef),i.length>1&&i.sort(d||Ef)}function h(){for(let f=e,d=s.length;f<d;f++){let g=s[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:c,unshift:l,finish:h,sort:u}}function Yb(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new Tf,s.set(n,[a])):i>=r.length?(a=new Tf,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function Zb(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new He};break;case"SpotLight":t={position:new F,direction:new F,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new F,halfWidth:new F,halfHeight:new F};break}return s[e.id]=t,t}}}function $b(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Qb=0;function ev(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function tv(s){let e=new Zb,t=$b(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new F);let i=new F,r=new Ye,a=new Ye;function o(l){let u=0,h=0,f=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,x=0,y=0,_=0,M=0,S=0,b=0,T=0,N=0,C=0;l.sort(ev);for(let R=0,O=l.length;R<O;R++){let L=l[R],G=L.color,q=L.intensity,H=L.distance,ae=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===bs?ae=L.shadow.map.texture:ae=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=G.r*q,h+=G.g*q,f+=G.b*q;else if(L.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(L.sh.coefficients[K],q);C++}else if(L.isSunLight){let K=e.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let j=L.shadow,Z=t.get(L);Z.shadowIntensity=j.intensity,Z.shadowBias=j.bias,Z.shadowNormalBias=j.normalBias,Z.shadowRadius=j.radius,Z.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[g]=Z,n.sunShadowMap[g]=ae;let Le=j.getViewportCount();for(let Xe=0;Xe<Le;Xe++)n.sunShadowMatrix[v+Xe]=j.getMatrix(Xe),n.sunShadowCascade[v+Xe]=j._cascadeData[Xe];v+=Le,g++}n.sun[d]=K,d++}else if(L.isDirectionalLight){let K=e.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let j=L.shadow,Z=t.get(L);Z.shadowIntensity=j.intensity,Z.shadowBias=j.bias,Z.shadowNormalBias=j.normalBias,Z.shadowRadius=j.radius,Z.shadowMapSize=j.mapSize,n.directionalShadow[m]=Z,n.directionalShadowMap[m]=ae,n.directionalShadowMatrix[m]=L.shadow.matrix,M++}n.directional[m]=K,m++}else if(L.isSpotLight){let K=e.get(L);K.position.setFromMatrixPosition(L.matrixWorld),K.color.copy(G).multiplyScalar(q),K.distance=H,K.coneCos=Math.cos(L.angle),K.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),K.decay=L.decay,n.spot[x]=K;let j=L.shadow;if(L.map&&(n.spotLightMap[T]=L.map,T++,j.updateMatrices(L),L.castShadow&&N++),n.spotLightMatrix[x]=j.matrix,L.castShadow){let Z=t.get(L);Z.shadowIntensity=j.intensity,Z.shadowBias=j.bias,Z.shadowNormalBias=j.normalBias,Z.shadowRadius=j.radius,Z.shadowMapSize=j.mapSize,n.spotShadow[x]=Z,n.spotShadowMap[x]=ae,b++}x++}else if(L.isRectAreaLight){let K=e.get(L);K.color.copy(G).multiplyScalar(q),K.halfWidth.set(L.width*.5,0,0),K.halfHeight.set(0,L.height*.5,0),n.rectArea[y]=K,y++}else if(L.isPointLight){let K=e.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),K.distance=L.distance,K.decay=L.decay,L.castShadow){let j=L.shadow,Z=t.get(L);Z.shadowIntensity=j.intensity,Z.shadowBias=j.bias,Z.shadowNormalBias=j.normalBias,Z.shadowRadius=j.radius,Z.shadowMapSize=j.mapSize,Z.shadowCameraNear=j.camera.near,Z.shadowCameraFar=j.camera.far,n.pointShadow[p]=Z,n.pointShadowMap[p]=ae,n.pointShadowMatrix[p]=L.shadow.matrix,S++}n.point[p]=K,p++}else if(L.isHemisphereLight){let K=e.get(L);K.skyColor.copy(L.color).multiplyScalar(q),K.groundColor.copy(L.groundColor).multiplyScalar(q),n.hemi[_]=K,_++}}y>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ke.LTC_FLOAT_1,n.rectAreaLTC2=Ke.LTC_FLOAT_2):(n.rectAreaLTC1=Ke.LTC_HALF_1,n.rectAreaLTC2=Ke.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let A=n.hash;(A.sunLength!==d||A.directionalLength!==m||A.pointLength!==p||A.spotLength!==x||A.rectAreaLength!==y||A.hemiLength!==_||A.numSunShadows!==g||A.numDirectionalShadows!==M||A.numPointShadows!==S||A.numSpotShadows!==b||A.numSpotMaps!==T||A.numLightProbes!==C)&&(n.sun.length=d,n.directional.length=m,n.spot.length=x,n.rectArea.length=y,n.point.length=p,n.hemi.length=_,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+T-N,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=N,n.numLightProbes=C,A.sunLength=d,A.directionalLength=m,A.pointLength=p,A.spotLength=x,A.rectAreaLength=y,A.hemiLength=_,A.numSunShadows=g,A.numDirectionalShadows=M,A.numPointShadows=S,A.numSpotShadows=b,A.numSpotMaps=T,A.numLightProbes=C,n.version=Qb++)}function c(l,u){let h=0,f=0,d=0,g=0,v=0,m=0,p=u.matrixWorldInverse;for(let x=0,y=l.length;x<y;x++){let _=l[x];if(_.isSunLight){let M=n.sun[h];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(p),h++}else if(_.isDirectionalLight){let M=n.directional[f];M.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(p),f++}else if(_.isSpotLight){let M=n.spot[g];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(p),g++}else if(_.isRectAreaLight){let M=n.rectArea[v];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(p),a.identity(),r.copy(_.matrixWorld),r.premultiply(p),a.extractRotation(r),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),v++}else if(_.isPointLight){let M=n.point[d];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(p),d++}else if(_.isHemisphereLight){let M=n.hemi[m];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(p),m++}}}return{setup:o,setupView:c,state:n}}function Af(s){let e=new tv(s),t=[],n=[],i=[];function r(h){u.camera=h,t.length=0,n.length=0,i.length=0}function a(h){h.isLightProbeGrid?i.push(h):t.push(h)}function o(h){n.push(h)}function c(){e.setup(t),i.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function l(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function nv(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new Af(s),e.set(i,[o])):r>=a.length?(o=new Af(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var iv=`void main() {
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
}`,rv=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],av=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Rf=new Ye,Fa=new F,Su=new F;function ov(s,e,t){let n=new ai,i=new Ze,r=new Ze,a=new _t,o=new Ar,c=new Uo,l={},u=t.maxTextureSize,h={[Ii]:En,[En]:Ii,[Kt]:Kt},f=new Ft({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ze},radius:{value:4}},vertexShader:iv,fragmentShader:sv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new kt;g.setAttribute("position",new qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ht(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qs;let p=this.type;this.render=function(S,b,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===vd&&(ct("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=qs);let N=s.getRenderTarget(),C=s.getActiveCubeFace(),A=s.getActiveMipmapLevel(),R=s.state;R.setBlending(yi),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let O=p!==this.type;O&&b.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(G=>G.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,G=S.length;L<G;L++){let q=S[L],H=q.shadow;if(H===void 0){ct("WebGLShadowMap:",q,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);let ae=H.getFrameExtents();i.multiply(ae),r.copy(H.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/ae.x),i.x=r.x*ae.x,H.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/ae.y),i.y=r.y*ae.y,H.mapSize.y=r.y));let K=s.state.buffers.depth.getReversed();if(H.camera._reversedDepth=K,H.map===null||O===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Pr){if(q.isPointLight){ct("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new hn(i.x,i.y,{format:bs,type:dn,minFilter:rn,magFilter:rn,generateMipmaps:!1}),H.map.texture.name=q.name+".shadowMap",H.map.depthTexture=new _i(i.x,i.y,Zn),H.map.depthTexture.name=q.name+".shadowMapDepth",H.map.depthTexture.format=Wi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=an,H.map.depthTexture.magFilter=an}else q.isPointLight?(H.map=new Zs(i.x),H.map.depthTexture=new ga(i.x,Yn)):(H.map=new hn(i.x,i.y),H.map.depthTexture=new _i(i.x,i.y,Yn)),H.map.depthTexture.name=q.name+".shadowMap",H.map.depthTexture.format=Wi,this.type===qs?(H.map.depthTexture.compareFunction=K?lu:cu,H.map.depthTexture.minFilter=rn,H.map.depthTexture.magFilter=rn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=an,H.map.depthTexture.magFilter=an);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==i.x||H.map.height!==i.y)&&H.map.setSize(i.x,i.y);let j=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();q.isPointLight!==!0&&H.updateMatrices(q,T);let Z=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:T.layers;for(let Le=0;Le<j;Le++){let Xe=H.getCamera(Le);if(q.isPointLight){let ne=H.camera,Pe=H.matrix,ue=q.distance||ne.far;ue!==ne.far&&(ne.far=ue,ne.updateProjectionMatrix()),Fa.setFromMatrixPosition(q.matrixWorld),ne.position.copy(Fa),Su.copy(ne.position),Su.add(rv[Le]),ne.up.copy(av[Le]),ne.lookAt(Su),ne.updateMatrixWorld(),Pe.makeTranslation(-Fa.x,-Fa.y,-Fa.z),Rf.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Rf,ne.coordinateSystem,ne.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)s.setRenderTarget(H.map,Le),s.clear();else{Le===0&&(s.setRenderTarget(H.map),s.clear());let ne=H.getViewport(Le);a.set(r.x*ne.x,r.y*ne.y,r.x*ne.z,r.y*ne.w),R.viewport(a)}n=H.getFrustum(Le),_(b,T,Xe,q,Z,this.type)}H.isPointLightShadow!==!0&&this.type===Pr&&x(H,T),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(N,C,A)};function x(S,b){let T=e.update(v);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new hn(i.x,i.y,{format:bs,type:dn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(b,null,T,f,v,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(b,null,T,d,v,null)}function y(S,b,T,N){let C=null,A=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)C=A;else if(C=T.isPointLight===!0?c:o,s.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let R=C.uuid,O=b.uuid,L=l[R];L===void 0&&(L={},l[R]=L);let G=L[O];G===void 0&&(G=C.clone(),L[O]=G,b.addEventListener("dispose",M)),C=G}if(C.visible=b.visible,C.wireframe=b.wireframe,N===Pr?C.side=b.shadowSide!==null?b.shadowSide:b.side:C.side=b.shadowSide!==null?b.shadowSide:h[b.side],C.alphaMap=b.alphaMap,C.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,C.map=b.map,C.clipShadows=b.clipShadows,C.clippingPlanes=b.clippingPlanes,C.clipIntersection=b.clipIntersection,C.displacementMap=b.displacementMap,C.displacementScale=b.displacementScale,C.displacementBias=b.displacementBias,C.wireframeLinewidth=b.wireframeLinewidth,C.linewidth=b.linewidth,T.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let R=s.properties.get(C);R.light=T}return C}function _(S,b,T,N,C,A){if(S.visible===!1)return;if(S.layers.test(C)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&A===Pr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);let L=e.update(S),G=S.material;if(Array.isArray(G)){let q=L.groups;for(let H=0,ae=q.length;H<ae;H++){let K=q[H],j=G[K.materialIndex];if(j&&j.visible){let Z=y(S,j,N,A);S.onBeforeShadow(s,S,b,T,L,Z,K),s.renderBufferDirect(T,null,L,Z,S,K),S.onAfterShadow(s,S,b,T,L,Z,K)}}}else if(G.visible){let q=y(S,G,N,A);S.onBeforeShadow(s,S,b,T,L,q,null),s.renderBufferDirect(T,null,L,q,S,null),S.onAfterShadow(s,S,b,T,L,q,null)}}let O=S.children;for(let L=0,G=O.length;L<G;L++)_(O[L],b,T,N,C,A)}function M(S){S.target.removeEventListener("dispose",M);for(let T in l){let N=l[T],C=S.target.uuid;C in N&&(N[C].dispose(),delete N[C])}}}function cv(s,e){function t(){let D=!1,ce=new _t,Q=null,we=new _t(0,0,0,0);return{setMask:function(xe){Q!==xe&&!D&&(s.colorMask(xe,xe,xe,xe),Q=xe)},setLocked:function(xe){D=xe},setClear:function(xe,X,de,Ie,me){me===!0&&(xe*=Ie,X*=Ie,de*=Ie),ce.set(xe,X,de,Ie),we.equals(ce)===!1&&(s.clearColor(xe,X,de,Ie),we.copy(ce))},reset:function(){D=!1,Q=null,we.set(-1,0,0,0)}}}function n(){let D=!1,ce=!1,Q=null,we=null,xe=null;return{setReversed:function(X){if(ce!==X){let de=e.get("EXT_clip_control");X?de.clipControlEXT(de.LOWER_LEFT_EXT,de.ZERO_TO_ONE_EXT):de.clipControlEXT(de.LOWER_LEFT_EXT,de.NEGATIVE_ONE_TO_ONE_EXT),ce=X;let Ie=xe;xe=null,this.setClear(Ie)}},getReversed:function(){return ce},setTest:function(X){X?be(s.DEPTH_TEST):Ne(s.DEPTH_TEST)},setMask:function(X){Q!==X&&!D&&(s.depthMask(X),Q=X)},setFunc:function(X){if(ce&&(X=nf[X]),we!==X){switch(X){case yo:s.depthFunc(s.NEVER);break;case Mo:s.depthFunc(s.ALWAYS);break;case So:s.depthFunc(s.LESS);break;case mr:s.depthFunc(s.LEQUAL);break;case wo:s.depthFunc(s.EQUAL);break;case Eo:s.depthFunc(s.GEQUAL);break;case To:s.depthFunc(s.GREATER);break;case Ao:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}we=X}},setLocked:function(X){D=X},setClear:function(X){xe!==X&&(xe=X,ce&&(X=1-X),s.clearDepth(X))},reset:function(){D=!1,Q=null,we=null,xe=null,ce=!1}}}function i(){let D=!1,ce=null,Q=null,we=null,xe=null,X=null,de=null,Ie=null,me=null;return{setTest:function(ke){D||(ke?be(s.STENCIL_TEST):Ne(s.STENCIL_TEST))},setMask:function(ke){ce!==ke&&!D&&(s.stencilMask(ke),ce=ke)},setFunc:function(ke,je,_e){(Q!==ke||we!==je||xe!==_e)&&(s.stencilFunc(ke,je,_e),Q=ke,we=je,xe=_e)},setOp:function(ke,je,_e){(X!==ke||de!==je||Ie!==_e)&&(s.stencilOp(ke,je,_e),X=ke,de=je,Ie=_e)},setLocked:function(ke){D=ke},setClear:function(ke){me!==ke&&(s.clearStencil(ke),me=ke)},reset:function(){D=!1,ce=null,Q=null,we=null,xe=null,X=null,de=null,Ie=null,me=null}}}let r=new t,a=new n,o=new i,c={},l=new WeakMap,u={},h={},f={},d=new WeakMap,g=[],v=null,m=!1,p=null,x=null,y=null,_=null,M=null,S=null,b=null,T=new He(0,0,0),N=0,C=!1,A=null,R=null,O=null,L=null,G=null,q=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,ae=0,K=s.getParameter(s.VERSION);K.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec(K)[1]),H=ae>=1):K.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),H=ae>=2);let j=null,Z={},Le=s.getParameter(s.SCISSOR_BOX),Xe=s.getParameter(s.VIEWPORT),ne=new _t().fromArray(Le),Pe=new _t().fromArray(Xe);function ue(D,ce,Q,we){let xe=new Uint8Array(4),X=s.createTexture();s.bindTexture(D,X),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let de=0;de<Q;de++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(ce,0,s.RGBA,1,1,we,0,s.RGBA,s.UNSIGNED_BYTE,xe):s.texImage2D(ce+de,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,xe);return X}let Se={};Se[s.TEXTURE_2D]=ue(s.TEXTURE_2D,s.TEXTURE_2D,1),Se[s.TEXTURE_CUBE_MAP]=ue(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Se[s.TEXTURE_2D_ARRAY]=ue(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Se[s.TEXTURE_3D]=ue(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),be(s.DEPTH_TEST),a.setFunc(mr),oe(!1),Ee(Hl),be(s.CULL_FACE),pe(yi);function be(D){u[D]!==!0&&(s.enable(D),u[D]=!0)}function Ne(D){u[D]!==!1&&(s.disable(D),u[D]=!1)}function V(D,ce){return f[D]!==ce?(s.bindFramebuffer(D,ce),f[D]=ce,D===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=ce),D===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=ce),!0):!1}function z(D,ce){let Q=g,we=!1;if(D){Q=d.get(ce),Q===void 0&&(Q=[],d.set(ce,Q));let xe=D.textures;if(Q.length!==xe.length||Q[0]!==s.COLOR_ATTACHMENT0){for(let X=0,de=xe.length;X<de;X++)Q[X]=s.COLOR_ATTACHMENT0+X;Q.length=xe.length,we=!0}}else Q[0]!==s.BACK&&(Q[0]=s.BACK,we=!0);we&&s.drawBuffers(Q)}function fe(D){return v!==D?(s.useProgram(D),v=D,!0):!1}let U={[Xs]:s.FUNC_ADD,[yd]:s.FUNC_SUBTRACT,[Md]:s.FUNC_REVERSE_SUBTRACT};U[Sd]=s.MIN,U[wd]=s.MAX;let $={[Ed]:s.ZERO,[Td]:s.ONE,[Ad]:s.SRC_COLOR,[Wl]:s.SRC_ALPHA,[Dd]:s.SRC_ALPHA_SATURATE,[Id]:s.DST_COLOR,[Cd]:s.DST_ALPHA,[Rd]:s.ONE_MINUS_SRC_COLOR,[ql]:s.ONE_MINUS_SRC_ALPHA,[Ld]:s.ONE_MINUS_DST_COLOR,[Pd]:s.ONE_MINUS_DST_ALPHA,[Fd]:s.CONSTANT_COLOR,[Nd]:s.ONE_MINUS_CONSTANT_COLOR,[Ud]:s.CONSTANT_ALPHA,[Od]:s.ONE_MINUS_CONSTANT_ALPHA};function pe(D,ce,Q,we,xe,X,de,Ie,me,ke){if(D===yi){m===!0&&(Ne(s.BLEND),m=!1);return}if(m===!1&&(be(s.BLEND),m=!0),D!==_d){if(D!==p||ke!==C){if((x!==Xs||M!==Xs)&&(s.blendEquation(s.FUNC_ADD),x=Xs,M=Xs),ke)switch(D){case xs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Jn:s.blendFunc(s.ONE,s.ONE);break;case Gl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Vl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:gt("WebGLState: Invalid blending: ",D);break}else switch(D){case xs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Jn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Gl:gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vl:gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:gt("WebGLState: Invalid blending: ",D);break}y=null,_=null,S=null,b=null,T.set(0,0,0),N=0,p=D,C=ke}return}xe=xe||ce,X=X||Q,de=de||we,(ce!==x||xe!==M)&&(s.blendEquationSeparate(U[ce],U[xe]),x=ce,M=xe),(Q!==y||we!==_||X!==S||de!==b)&&(s.blendFuncSeparate($[Q],$[we],$[X],$[de]),y=Q,_=we,S=X,b=de),(Ie.equals(T)===!1||me!==N)&&(s.blendColor(Ie.r,Ie.g,Ie.b,me),T.copy(Ie),N=me),p=D,C=!1}function Ae(D,ce){D.side===Kt?Ne(s.CULL_FACE):be(s.CULL_FACE);let Q=D.side===En;ce&&(Q=!Q),oe(Q),D.blending===xs&&D.transparent===!1?pe(yi):pe(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let we=D.stencilWrite;o.setTest(we),we&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Ge(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?be(s.SAMPLE_ALPHA_TO_COVERAGE):Ne(s.SAMPLE_ALPHA_TO_COVERAGE)}function oe(D){A!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),A=D)}function Ee(D){D!==xd?(be(s.CULL_FACE),D!==R&&(D===Hl?s.cullFace(s.BACK):D===bd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ne(s.CULL_FACE),R=D}function Be(D){D!==O&&(H&&s.lineWidth(D),O=D)}function Ge(D,ce,Q){D?(be(s.POLYGON_OFFSET_FILL),(L!==ce||G!==Q)&&(L=ce,G=Q,a.getReversed()&&(ce=-ce,Q=-Q),s.polygonOffset(ce,Q))):Ne(s.POLYGON_OFFSET_FILL)}function lt(D){D?be(s.SCISSOR_TEST):Ne(s.SCISSOR_TEST)}function xt(D){D===void 0&&(D=s.TEXTURE0+q-1),j!==D&&(s.activeTexture(D),j=D)}function Nt(D,ce,Q){Q===void 0&&(j===null?Q=s.TEXTURE0+q-1:Q=j);let we=Z[Q];we===void 0&&(we={type:void 0,texture:void 0},Z[Q]=we),(we.type!==D||we.texture!==ce)&&(j!==Q&&(s.activeTexture(Q),j=Q),s.bindTexture(D,ce||Se[D]),we.type=D,we.texture=ce)}function k(){let D=Z[j];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function It(){try{s.compressedTexImage2D(...arguments)}catch(D){gt("WebGLState:",D)}}function yt(){try{s.compressedTexImage3D(...arguments)}catch(D){gt("WebGLState:",D)}}function Ct(){try{s.texSubImage2D(...arguments)}catch(D){gt("WebGLState:",D)}}function Oe(){try{s.texSubImage3D(...arguments)}catch(D){gt("WebGLState:",D)}}function Vt(){try{s.compressedTexSubImage2D(...arguments)}catch(D){gt("WebGLState:",D)}}function re(){try{s.compressedTexSubImage3D(...arguments)}catch(D){gt("WebGLState:",D)}}function qe(){try{s.texStorage2D(...arguments)}catch(D){gt("WebGLState:",D)}}function P(){try{s.texStorage3D(...arguments)}catch(D){gt("WebGLState:",D)}}function w(){try{s.texImage2D(...arguments)}catch(D){gt("WebGLState:",D)}}function Y(){try{s.texImage3D(...arguments)}catch(D){gt("WebGLState:",D)}}function ge(D){return h[D]!==void 0?h[D]:s.getParameter(D)}function le(D,ce){h[D]!==ce&&(s.pixelStorei(D,ce),h[D]=ce)}function Te(D){ne.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),ne.copy(D))}function Re(D){Pe.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),Pe.copy(D))}function ie(D,ce){let Q=l.get(ce);Q===void 0&&(Q=new WeakMap,l.set(ce,Q));let we=Q.get(D);we===void 0&&(we=s.getUniformBlockIndex(ce,D.name),s.uniformBlockBinding(ce,we,we),Q.set(D,we))}function he(D,ce,Q){let xe=l.get(ce).get(D);c[xe]!==Q&&(s.bindBufferBase(s.UNIFORM_BUFFER,xe,Q),c[xe]=Q)}function Ce(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},h={},j=null,Z={},f={},c={},d=new WeakMap,g=[],v=null,m=!1,p=null,x=null,y=null,_=null,M=null,S=null,b=null,T=new He(0,0,0),N=0,C=!1,A=null,R=null,O=null,L=null,G=null,ne.set(0,0,s.canvas.width,s.canvas.height),Pe.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:be,disable:Ne,bindFramebuffer:V,drawBuffers:z,useProgram:fe,setBlending:pe,setMaterial:Ae,setFlipSided:oe,setCullFace:Ee,setLineWidth:Be,setPolygonOffset:Ge,setScissorTest:lt,activeTexture:xt,bindTexture:Nt,unbindTexture:k,compressedTexImage2D:It,compressedTexImage3D:yt,texImage2D:w,texImage3D:Y,pixelStorei:le,getParameter:ge,updateUBOMapping:ie,uniformBlockBinding:he,texStorage2D:qe,texStorage3D:P,texSubImage2D:Ct,texSubImage3D:Oe,compressedTexSubImage2D:Vt,compressedTexSubImage3D:re,scissor:Te,viewport:Re,reset:Ce}}function lv(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ze,u=new WeakMap,h=new Set,f,d=new WeakMap,g=new Set,v=new FinalizationRegistry(P=>g.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,w){return m?new OffscreenCanvas(P,w):xr("canvas")}function x(P,w,Y){let ge=1,le=qe(P);if((le.width>Y||le.height>Y)&&(ge=Y/Math.max(le.width,le.height)),ge<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Te=Math.floor(ge*le.width),Re=Math.floor(ge*le.height);f===void 0&&(f=p(Te,Re));let ie=w?p(Te,Re):f;return ie.width=Te,ie.height=Re,ie.getContext("2d").drawImage(P,0,0,Te,Re),ct("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+Te+"x"+Re+")."),ie}else return"data"in P&&ct("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),P;return P}function y(P){return P.generateMipmaps}function _(P){s.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(P,w,Y,ge,le,Te=!1){if(P!==null){if(s[P]!==void 0)return s[P];ct("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Re;ge&&(Re=e.get("EXT_texture_norm16"),Re||ct("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=w;if(w===s.RED&&(Y===s.FLOAT&&(ie=s.R32F),Y===s.HALF_FLOAT&&(ie=s.R16F),Y===s.UNSIGNED_BYTE&&(ie=s.R8),Y===s.UNSIGNED_SHORT&&Re&&(ie=Re.R16_EXT),Y===s.SHORT&&Re&&(ie=Re.R16_SNORM_EXT)),w===s.RED_INTEGER&&(Y===s.UNSIGNED_BYTE&&(ie=s.R8UI),Y===s.UNSIGNED_SHORT&&(ie=s.R16UI),Y===s.UNSIGNED_INT&&(ie=s.R32UI),Y===s.BYTE&&(ie=s.R8I),Y===s.SHORT&&(ie=s.R16I),Y===s.INT&&(ie=s.R32I)),w===s.RG&&(Y===s.FLOAT&&(ie=s.RG32F),Y===s.HALF_FLOAT&&(ie=s.RG16F),Y===s.UNSIGNED_BYTE&&(ie=s.RG8),Y===s.UNSIGNED_SHORT&&Re&&(ie=Re.RG16_EXT),Y===s.SHORT&&Re&&(ie=Re.RG16_SNORM_EXT)),w===s.RG_INTEGER&&(Y===s.UNSIGNED_BYTE&&(ie=s.RG8UI),Y===s.UNSIGNED_SHORT&&(ie=s.RG16UI),Y===s.UNSIGNED_INT&&(ie=s.RG32UI),Y===s.BYTE&&(ie=s.RG8I),Y===s.SHORT&&(ie=s.RG16I),Y===s.INT&&(ie=s.RG32I)),w===s.RGB_INTEGER&&(Y===s.UNSIGNED_BYTE&&(ie=s.RGB8UI),Y===s.UNSIGNED_SHORT&&(ie=s.RGB16UI),Y===s.UNSIGNED_INT&&(ie=s.RGB32UI),Y===s.BYTE&&(ie=s.RGB8I),Y===s.SHORT&&(ie=s.RGB16I),Y===s.INT&&(ie=s.RGB32I)),w===s.RGBA_INTEGER&&(Y===s.UNSIGNED_BYTE&&(ie=s.RGBA8UI),Y===s.UNSIGNED_SHORT&&(ie=s.RGBA16UI),Y===s.UNSIGNED_INT&&(ie=s.RGBA32UI),Y===s.BYTE&&(ie=s.RGBA8I),Y===s.SHORT&&(ie=s.RGBA16I),Y===s.INT&&(ie=s.RGBA32I)),w===s.RGB&&(Y===s.UNSIGNED_SHORT&&Re&&(ie=Re.RGB16_EXT),Y===s.SHORT&&Re&&(ie=Re.RGB16_SNORM_EXT),Y===s.UNSIGNED_INT_5_9_9_9_REV&&(ie=s.RGB9_E5),Y===s.UNSIGNED_INT_10F_11F_11F_REV&&(ie=s.R11F_G11F_B10F)),w===s.RGBA){let he=Te?sa:At.getTransfer(le);Y===s.FLOAT&&(ie=s.RGBA32F),Y===s.HALF_FLOAT&&(ie=s.RGBA16F),Y===s.UNSIGNED_BYTE&&(ie=he===zt?s.SRGB8_ALPHA8:s.RGBA8),Y===s.UNSIGNED_SHORT&&Re&&(ie=Re.RGBA16_EXT),Y===s.SHORT&&Re&&(ie=Re.RGBA16_SNORM_EXT),Y===s.UNSIGNED_SHORT_4_4_4_4&&(ie=s.RGBA4),Y===s.UNSIGNED_SHORT_5_5_5_1&&(ie=s.RGB5_A1)}return(ie===s.R16F||ie===s.R32F||ie===s.RG16F||ie===s.RG32F||ie===s.RGBA16F||ie===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function b(P,w){let Y;return P?w===null||w===Yn||w===Js?Y=s.DEPTH24_STENCIL8:w===Zn?Y=s.DEPTH32F_STENCIL8:w===Dr&&(Y=s.DEPTH24_STENCIL8,ct("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Yn||w===Js?Y=s.DEPTH_COMPONENT24:w===Zn?Y=s.DEPTH_COMPONENT32F:w===Dr&&(Y=s.DEPTH_COMPONENT16),Y}function T(P,w){return y(P)===!0||P.isFramebufferTexture&&P.minFilter!==an&&P.minFilter!==rn?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function N(P){let w=new WeakRef(P);n.get(P).__ref=w,g.add(w),v.register(P,w,w)}function C(P){let w=n.get(P).__ref;w!==void 0&&(g.delete(w),v.unregister(w))}function A(P){O(P.target)}function R(P){L(P.target)}function O(P){P.removeEventListener("dispose",A),C(P),q(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&h.delete(P)}function L(P){P.removeEventListener("dispose",R),C(P),ae(P)}function G(){for(let P of g){let w=P.deref();w!==void 0&&(w.isRenderTarget===!0?L(w):O(w))}g.clear(),h.clear()}function q(P){let w=n.get(P);if(w.__webglInit===void 0)return;let Y=P.source,ge=d.get(Y);if(ge){let le=ge[w.__cacheKey];le.usedTimes--,le.usedTimes===0&&H(P),Object.keys(ge).length===0&&d.delete(Y)}n.remove(P)}function H(P){let w=n.get(P);s.deleteTexture(w.__webglTexture);let Y=P.source,ge=d.get(Y);delete ge[w.__cacheKey],a.memory.textures--}function ae(P){let w=n.get(P);w.__depthDisposeCallback&&w.__depthDisposeCallback();let Y=P.depthTexture;if(Y&&Y.renderTarget===P&&O(Y),P.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(w.__webglFramebuffer[le]))for(let Te=0;Te<w.__webglFramebuffer[le].length;Te++)s.deleteFramebuffer(w.__webglFramebuffer[le][Te]);else s.deleteFramebuffer(w.__webglFramebuffer[le]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[le])}else{if(Array.isArray(w.__webglFramebuffer))for(let le=0;le<w.__webglFramebuffer.length;le++)s.deleteFramebuffer(w.__webglFramebuffer[le]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let le=0;le<w.__webglColorRenderbuffer.length;le++)w.__webglColorRenderbuffer[le]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[le]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ge=P.textures;for(let le=0,Te=ge.length;le<Te;le++){let Re=n.get(ge[le]);Re.__webglTexture&&(s.deleteTexture(Re.__webglTexture),a.memory.textures--),n.remove(ge[le])}n.remove(P)}let K=0;function j(){K=0}function Z(){return K}function Le(P){K=P}function Xe(){let P=K;return P>=i.maxTextures&&ct("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+i.maxTextures),K+=1,P}function ne(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.mipmapsAutoUpdate),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function Pe(P,w){let Y=n.get(P);if(P.isVideoTexture&&Vt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&Y.__version!==P.version){let ge=P.image;if(ge===null)ct("WebGLRenderer: Texture marked for update but no image data found.");else if(ge.complete===!1)ct("WebGLRenderer: Texture marked for update but image is incomplete");else{Ae(Y,P,w);return}}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,Y.__webglTexture,s.TEXTURE0+w)}function ue(P,w){let Y=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){Ae(Y,P,w);return}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,Y.__webglTexture,s.TEXTURE0+w)}function Se(P,w){let Y=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){Ae(Y,P,w);return}t.bindTexture(s.TEXTURE_3D,Y.__webglTexture,s.TEXTURE0+w)}function be(P,w){let Y=n.get(P);if(P.version>0&&Y.__version!==P.version){oe(Y,P,w);return}t.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture,s.TEXTURE0+w)}let Ne={[bi]:s.REPEAT,[si]:s.CLAMP_TO_EDGE,[gr]:s.MIRRORED_REPEAT},V={[an]:s.NEAREST,[Ko]:s.NEAREST_MIPMAP_NEAREST,[Ks]:s.NEAREST_MIPMAP_LINEAR,[rn]:s.LINEAR,[Lr]:s.LINEAR_MIPMAP_NEAREST,[Ln]:s.LINEAR_MIPMAP_LINEAR},z={[Kd]:s.NEVER,[uu]:s.ALWAYS,[Jd]:s.LESS,[cu]:s.LEQUAL,[Yd]:s.EQUAL,[lu]:s.GEQUAL,[Zd]:s.GREATER,[$d]:s.NOTEQUAL};function fe(P,w){if(w.type===Zn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===rn||w.magFilter===Lr||w.magFilter===Ks||w.magFilter===Ln||w.minFilter===rn||w.minFilter===Lr||w.minFilter===Ks||w.minFilter===Ln)&&ct("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,Ne[w.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,Ne[w.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,Ne[w.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,V[w.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,V[w.minFilter]),w.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,z[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===an||w.minFilter!==Ks&&w.minFilter!==Ln||w.type===Zn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");s.texParameterf(P,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function U(P,w){let Y=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",A),N(w));let ge=w.source,le=d.get(ge);le===void 0&&(le={},d.set(ge,le));let Te=ne(w);if(Te!==P.__cacheKey){le[Te]===void 0&&(le[Te]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),le[Te].usedTimes++;let Re=le[P.__cacheKey];Re!==void 0&&(le[P.__cacheKey].usedTimes--,Re.usedTimes===0&&H(w)),P.__cacheKey=Te,P.__webglTexture=le[Te].texture}return Y}function $(P,w,Y){return Math.floor(Math.floor(P/Y)/w)}function pe(P,w,Y,ge){let Te=P.updateRanges;if(Te.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,Y,ge,w.data);else{Te.sort((D,ce)=>D.start-ce.start);let Re=0;for(let D=1;D<Te.length;D++){let ce=Te[Re],Q=Te[D],we=ce.start+ce.count,xe=$(Q.start,w.width,4),X=$(ce.start,w.width,4);Q.start<=we+1&&xe===X&&$(Q.start+Q.count-1,w.width,4)===xe?ce.count=Math.max(ce.count,Q.start+Q.count-ce.start):(++Re,Te[Re]=Q)}Te.length=Re+1;let ie=t.getParameter(s.UNPACK_ROW_LENGTH),he=t.getParameter(s.UNPACK_SKIP_PIXELS),Ce=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let D=0,ce=Te.length;D<ce;D++){let Q=Te[D],we=Math.floor(Q.start/4),xe=Math.ceil(Q.count/4),X=we%w.width,de=Math.floor(we/w.width),Ie=xe,me=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,X),t.pixelStorei(s.UNPACK_SKIP_ROWS,de),t.texSubImage2D(s.TEXTURE_2D,0,X,de,Ie,me,Y,ge,w.data)}P.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,ie),t.pixelStorei(s.UNPACK_SKIP_PIXELS,he),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ce)}}function Ae(P,w,Y){let ge=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ge=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ge=s.TEXTURE_3D);let le=U(P,w),Te=w.source;t.bindTexture(ge,P.__webglTexture,s.TEXTURE0+Y);let Re=n.get(Te);if(Te.version!==Re.__version||le===!0){if(t.activeTexture(s.TEXTURE0+Y),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let me=At.getPrimaries(At.workingColorSpace),ke=w.colorSpace===Qi?null:At.getPrimaries(w.colorSpace),je=w.colorSpace===Qi||me===ke?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,je)}t.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment);let he=x(w.image,!1,i.maxTextureSize);he=re(w,he);let Ce=r.convert(w.format,w.colorSpace),D=r.convert(w.type),ce=S(w.internalFormat,Ce,D,w.normalized,w.colorSpace,w.isVideoTexture);fe(ge,w);let Q,we=w.mipmaps,xe=w.isVideoTexture!==!0,X=Re.__version===void 0||le===!0,de=Te.dataReady,Ie=T(w,he);if(w.isDepthTexture)ce=b(w.format===$i,w.type),X&&(xe?t.texStorage2D(s.TEXTURE_2D,1,ce,he.width,he.height):t.texImage2D(s.TEXTURE_2D,0,ce,he.width,he.height,0,Ce,D,null));else if(w.isDataTexture)if(we.length>0){xe&&X&&t.texStorage2D(s.TEXTURE_2D,Ie,ce,we[0].width,we[0].height);for(let me=0,ke=we.length;me<ke;me++)Q=we[me],xe?de&&t.texSubImage2D(s.TEXTURE_2D,me,0,0,Q.width,Q.height,Ce,D,Q.data):t.texImage2D(s.TEXTURE_2D,me,ce,Q.width,Q.height,0,Ce,D,Q.data);w.generateMipmaps=!1}else xe?(X&&t.texStorage2D(s.TEXTURE_2D,Ie,ce,he.width,he.height),de&&pe(w,he,Ce,D)):t.texImage2D(s.TEXTURE_2D,0,ce,he.width,he.height,0,Ce,D,he.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){xe&&X&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ie,ce,we[0].width,we[0].height,he.depth);for(let me=0,ke=we.length;me<ke;me++)if(Q=we[me],w.format!==ci)if(Ce!==null)if(xe){if(de)if(w.layerUpdates.size>0){let je=yu(Q.width,Q.height,w.format,w.type);for(let _e of w.layerUpdates){let pt=Q.data.subarray(_e*je/Q.data.BYTES_PER_ELEMENT,(_e+1)*je/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,me,0,0,_e,Q.width,Q.height,1,Ce,pt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,me,0,0,0,Q.width,Q.height,he.depth,Ce,Q.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,me,ce,Q.width,Q.height,he.depth,0,Q.data,0,0);else ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?de&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,me,0,0,0,Q.width,Q.height,he.depth,Ce,D,Q.data):t.texImage3D(s.TEXTURE_2D_ARRAY,me,ce,Q.width,Q.height,he.depth,0,Ce,D,Q.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{xe&&X&&t.texStorage2D(s.TEXTURE_2D,Ie,ce,we[0].width,we[0].height);for(let me=0,ke=we.length;me<ke;me++)Q=we[me],w.format!==ci?Ce!==null?xe?de&&t.compressedTexSubImage2D(s.TEXTURE_2D,me,0,0,Q.width,Q.height,Ce,Q.data):t.compressedTexImage2D(s.TEXTURE_2D,me,ce,Q.width,Q.height,0,Q.data):ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?de&&t.texSubImage2D(s.TEXTURE_2D,me,0,0,Q.width,Q.height,Ce,D,Q.data):t.texImage2D(s.TEXTURE_2D,me,ce,Q.width,Q.height,0,Ce,D,Q.data)}else if(w.isDataArrayTexture)if(xe){if(X&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ie,ce,he.width,he.height,he.depth),de)if(w.layerUpdates.size>0){let me=yu(he.width,he.height,w.format,w.type);for(let ke of w.layerUpdates){let je=he.data.subarray(ke*me/he.data.BYTES_PER_ELEMENT,(ke+1)*me/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ke,he.width,he.height,1,Ce,D,je)}w.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Ce,D,he.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,ce,he.width,he.height,he.depth,0,Ce,D,he.data);else if(w.isData3DTexture)xe?(X&&t.texStorage3D(s.TEXTURE_3D,Ie,ce,he.width,he.height,he.depth),de&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Ce,D,he.data)):t.texImage3D(s.TEXTURE_3D,0,ce,he.width,he.height,he.depth,0,Ce,D,he.data);else if(w.isFramebufferTexture){if(X)if(xe)t.texStorage2D(s.TEXTURE_2D,Ie,ce,he.width,he.height);else{let me=he.width,ke=he.height;for(let je=0;je<Ie;je++)t.texImage2D(s.TEXTURE_2D,je,ce,me,ke,0,Ce,D,null),me>>=1,ke>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in s){let me=s.canvas;if(me.hasAttribute("layoutsubtree")||me.setAttribute("layoutsubtree","true"),he.parentNode!==me){me.appendChild(he),h.add(w),me.onpaint=ke=>{let je=ke.changedElements;for(let _e of h)je.includes(_e.image)&&(_e.needsUpdate=!0)},me.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,he);else{let je=s.RGBA,_e=s.RGBA,pt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,je,_e,pt,he)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(we.length>0){if(xe&&X){let me=qe(we[0]);t.texStorage2D(s.TEXTURE_2D,Ie,ce,me.width,me.height)}for(let me=0,ke=we.length;me<ke;me++)Q=we[me],xe?de&&t.texSubImage2D(s.TEXTURE_2D,me,0,0,Ce,D,Q):t.texImage2D(s.TEXTURE_2D,me,ce,Ce,D,Q);w.generateMipmaps=!1}else if(xe){if(X){let me=qe(he);t.texStorage2D(s.TEXTURE_2D,Ie,ce,me.width,me.height)}de&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ce,D,he)}else t.texImage2D(s.TEXTURE_2D,0,ce,Ce,D,he);y(w)&&w.mipmapsAutoUpdate===!0&&_(ge),Re.__version=Te.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function oe(P,w,Y){if(w.image.length!==6)return;let ge=U(P,w),le=w.source;t.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+Y);let Te=n.get(le);if(le.version!==Te.__version||ge===!0){t.activeTexture(s.TEXTURE0+Y);let Re=At.getPrimaries(At.workingColorSpace),ie=w.colorSpace===Qi?null:At.getPrimaries(w.colorSpace),he=w.colorSpace===Qi||Re===ie?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let Ce=w.isCompressedTexture||w.image[0].isCompressedTexture,D=w.image[0]&&w.image[0].isDataTexture,ce=[];for(let _e=0;_e<6;_e++)!Ce&&!D?ce[_e]=x(w.image[_e],!0,i.maxCubemapSize):ce[_e]=D?w.image[_e].image:w.image[_e],ce[_e]=re(w,ce[_e]);let Q=ce[0],we=r.convert(w.format,w.colorSpace),xe=r.convert(w.type),X=S(w.internalFormat,we,xe,w.normalized,w.colorSpace),de=w.isVideoTexture!==!0,Ie=Te.__version===void 0||ge===!0,me=le.dataReady,ke=T(w,Q);fe(s.TEXTURE_CUBE_MAP,w);let je;if(w.isDepthTexture){if(X=b(w.format===$i,w.type),Ie)if(de)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,X,Q.width,Q.height);else for(let _e=0;_e<6;_e++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,X,Q.width,Q.height,0,we,xe,null)}else if(Ce){de&&Ie&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ke,X,Q.width,Q.height);for(let _e=0;_e<6;_e++){je=ce[_e].mipmaps;for(let pt=0;pt<je.length;pt++){let Ht=je[pt];w.format!==ci?we!==null?de?me&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,pt,0,0,Ht.width,Ht.height,we,Ht.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,pt,X,Ht.width,Ht.height,0,Ht.data):ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):de?me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,pt,0,0,Ht.width,Ht.height,we,xe,Ht.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,pt,X,Ht.width,Ht.height,0,we,xe,Ht.data)}}}else{if(je=w.mipmaps,de&&Ie){je.length>0&&ke++;let _e=qe(ce[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ke,X,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(D){de?me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,ce[_e].width,ce[_e].height,we,xe,ce[_e].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,X,ce[_e].width,ce[_e].height,0,we,xe,ce[_e].data);for(let pt=0;pt<je.length;pt++){let Qt=je[pt].image[_e].image;de?me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,pt+1,0,0,Qt.width,Qt.height,we,xe,Qt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,pt+1,X,Qt.width,Qt.height,0,we,xe,Qt.data)}}else{de?me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,we,xe,ce[_e]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,X,we,xe,ce[_e]);for(let pt=0;pt<je.length;pt++){let Ht=je[pt];de?me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,pt+1,0,0,we,xe,Ht.image[_e]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,pt+1,X,we,xe,Ht.image[_e])}}}y(w)&&w.mipmapsAutoUpdate===!0&&_(s.TEXTURE_CUBE_MAP),Te.__version=le.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function Ee(P,w,Y,ge,le,Te){let Re=r.convert(Y.format,Y.colorSpace),ie=r.convert(Y.type),he=S(Y.internalFormat,Re,ie,Y.normalized,Y.colorSpace),Ce=n.get(w),D=n.get(Y);if(D.__renderTarget=w,!Ce.__hasExternalTextures){let ce=Math.max(1,w.width>>Te),Q=Math.max(1,w.height>>Te);le===s.TEXTURE_3D||le===s.TEXTURE_2D_ARRAY?t.texImage3D(le,Te,he,ce,Q,w.depth,0,Re,ie,null):t.texImage2D(le,Te,he,ce,Q,0,Re,ie,null)}t.bindFramebuffer(s.FRAMEBUFFER,P),Oe(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ge,le,D.__webglTexture,0,Ct(w)):(le===s.TEXTURE_2D||le>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ge,le,D.__webglTexture,Te),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Be(P,w,Y){if(s.bindRenderbuffer(s.RENDERBUFFER,P),w.depthBuffer){let ge=w.depthTexture,le=ge&&ge.isDepthTexture?ge.type:null,Te=b(w.stencilBuffer,le),Re=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Oe(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ct(w),Te,w.width,w.height):Y?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ct(w),Te,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Te,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Re,s.RENDERBUFFER,P)}else{let ge=w.textures;for(let le=0;le<ge.length;le++){let Te=ge[le],Re=r.convert(Te.format,Te.colorSpace),ie=r.convert(Te.type),he=S(Te.internalFormat,Re,ie,Te.normalized,Te.colorSpace);Oe(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ct(w),he,w.width,w.height):Y?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ct(w),he,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,he,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ge(P,w,Y){let ge=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let le=n.get(w.depthTexture);le.__renderTarget=w;let Te=ge?w.depthTexture.image[0]:w.depthTexture.image;(!le.__webglTexture||Te.width!==w.width||Te.height!==w.height)&&(Te.width=w.width,Te.height=w.height,w.depthTexture.needsUpdate=!0),ge?be(w.depthTexture,0):Pe(w.depthTexture,0);let Re=le.__webglTexture,ie=Ct(w),he=ge?s.TEXTURE_CUBE_MAP_POSITIVE_X+Y:s.TEXTURE_2D,Ce=w.depthTexture.format===$i?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(w.depthTexture.format===Wi)Oe(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ce,he,Re,0,ie):s.framebufferTexture2D(s.FRAMEBUFFER,Ce,he,Re,0);else if(w.depthTexture.format===$i)Oe(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ce,he,Re,0,ie):s.framebufferTexture2D(s.FRAMEBUFFER,Ce,he,Re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function lt(P){let w=n.get(P),Y=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let ge=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ge){let le=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ge.removeEventListener("dispose",le)};ge.addEventListener("dispose",le),w.__depthDisposeCallback=le}w.__boundDepthTexture=ge}if(P.depthTexture&&!w.__autoAllocateDepthBuffer)if(Y)for(let ge=0;ge<6;ge++)Ge(w.__webglFramebuffer[ge],P,ge);else P.texture.mipmaps.length>0?Ge(w.__webglFramebuffer[0],P,0):Ge(w.__webglFramebuffer,P,0);else if(Y){w.__webglDepthbuffer=[];for(let ge=0;ge<6;ge++)if(t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[ge]),w.__webglDepthbuffer[ge]===void 0)w.__webglDepthbuffer[ge]=s.createRenderbuffer(),Be(w.__webglDepthbuffer[ge],P,!1);else{let le=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Te=w.__webglDepthbuffer[ge];s.bindRenderbuffer(s.RENDERBUFFER,Te),s.framebufferRenderbuffer(s.FRAMEBUFFER,le,s.RENDERBUFFER,Te)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),Be(w.__webglDepthbuffer,P,!1);else{let le=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Te=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Te),s.framebufferRenderbuffer(s.FRAMEBUFFER,le,s.RENDERBUFFER,Te)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function xt(P,w,Y){let ge=n.get(P);w!==void 0&&Ee(ge.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Y!==void 0&&lt(P)}function Nt(P){let w=P.texture,Y=n.get(P),ge=n.get(w);P.addEventListener("dispose",R),N(P);let le=P.textures,Te=P.isWebGLCubeRenderTarget===!0,Re=le.length>1;if(Re||(ge.__webglTexture===void 0&&(ge.__webglTexture=s.createTexture()),ge.__version=w.version,a.memory.textures++),Te){Y.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(w.mipmaps.length>0){Y.__webglFramebuffer[ie]=[];for(let he=0;he<w.mipmaps.length;he++)Y.__webglFramebuffer[ie][he]=s.createFramebuffer()}else Y.__webglFramebuffer[ie]=s.createFramebuffer()}else{if(w.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ie=0;ie<w.mipmaps.length;ie++)Y.__webglFramebuffer[ie]=s.createFramebuffer()}else Y.__webglFramebuffer=s.createFramebuffer();if(Re)for(let ie=0,he=le.length;ie<he;ie++){let Ce=n.get(le[ie]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=s.createTexture(),a.memory.textures++)}if(P.samples>0&&Oe(P)===!1){Y.__webglMultisampledFramebuffer=s.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ie=0;ie<le.length;ie++){let he=le[ie];Y.__webglColorRenderbuffer[ie]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Y.__webglColorRenderbuffer[ie]);let Ce=r.convert(he.format,he.colorSpace),D=r.convert(he.type),ce=S(he.internalFormat,Ce,D,he.normalized,he.colorSpace,P.isXRRenderTarget===!0),Q=Ct(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,Q,ce,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ie,s.RENDERBUFFER,Y.__webglColorRenderbuffer[ie])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(Y.__webglDepthRenderbuffer=s.createRenderbuffer(),Be(Y.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Te){t.bindTexture(s.TEXTURE_CUBE_MAP,ge.__webglTexture),fe(s.TEXTURE_CUBE_MAP,w);for(let ie=0;ie<6;ie++)if(w.mipmaps.length>0)for(let he=0;he<w.mipmaps.length;he++)Ee(Y.__webglFramebuffer[ie][he],P,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,he);else Ee(Y.__webglFramebuffer[ie],P,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);y(w)?_(s.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(Re){for(let ie=0,he=le.length;ie<he;ie++){let Ce=le[ie],D=n.get(Ce),ce=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ce=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ce,D.__webglTexture),fe(ce,Ce),Ee(Y.__webglFramebuffer,P,Ce,s.COLOR_ATTACHMENT0+ie,ce,0),y(Ce)&&_(ce)}t.unbindTexture()}else{let ie=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ie=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ie,ge.__webglTexture),fe(ie,w),w.mipmaps.length>0)for(let he=0;he<w.mipmaps.length;he++)Ee(Y.__webglFramebuffer[he],P,w,s.COLOR_ATTACHMENT0,ie,he);else Ee(Y.__webglFramebuffer,P,w,s.COLOR_ATTACHMENT0,ie,0);y(w)?_(ie):w.mipmaps.length>0&&s.texParameteri(ie,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&lt(P)}function k(P){let w=P.textures;for(let Y=0,ge=w.length;Y<ge;Y++){let le=w[Y];if(y(le)&&le.mipmapsAutoUpdate===!0){let Te=M(P),Re=n.get(le).__webglTexture;t.bindTexture(Te,Re),_(Te),t.unbindTexture()}}}let It=[];function yt(P){if(P.samples>0){if(Oe(P)===!1){let w=P.textures,Y=P.width,ge=P.height,le=s.COLOR_BUFFER_BIT,Te=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Re=n.get(P),ie=w.length>1;if(ie)for(let Ce=0;Ce<w.length;Ce++)t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ce,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ce,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Ce=0;Ce<w.length;Ce++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(le|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(le|=s.STENCIL_BUFFER_BIT)),ie){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Re.__webglColorRenderbuffer[Ce]);let D=n.get(w[Ce]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,D,0)}s.blitFramebuffer(0,0,Y,ge,0,0,Y,ge,le,s.NEAREST),c===!0&&(It.length=0,It.push(s.COLOR_ATTACHMENT0+Ce),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&It.push(Te),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,It))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ie)for(let Ce=0;Ce<w.length;Ce++){t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ce,s.RENDERBUFFER,Re.__webglColorRenderbuffer[Ce]);let D=n.get(w[Ce]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ce,s.TEXTURE_2D,D,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&c){let w=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function Ct(P){return Math.min(i.maxSamples,P.samples)}function Oe(P){let w=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Vt(P){let w=a.render.frame;u.get(P)!==w&&(u.set(P,w),P.update())}function re(P,w){let Y=P.colorSpace,ge=P.format,le=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Y!==On&&Y!==Qi&&(At.getTransfer(Y)===zt?(ge!==ci||le!==zn)&&ct("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):gt("WebGLTextures: Unsupported texture color space:",Y)),w}function qe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=Xe,this.resetTextureUnits=j,this.getTextureUnits=Z,this.setTextureUnits=Le,this.setTexture2D=Pe,this.setTexture2DArray=ue,this.setTexture3D=Se,this.setTextureCube=be,this.rebindTextures=xt,this.setupRenderTarget=Nt,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=Oe,this.dispose=G}function uv(s,e){function t(n,i=Qi){let r,a=At.getTransfer(i);if(n===zn)return s.UNSIGNED_BYTE;if(n===Yo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Zo)return s.UNSIGNED_SHORT_5_5_5_1;if(n===iu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===su)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===tu)return s.BYTE;if(n===nu)return s.SHORT;if(n===Dr)return s.UNSIGNED_SHORT;if(n===Jo)return s.INT;if(n===Yn)return s.UNSIGNED_INT;if(n===Zn)return s.FLOAT;if(n===dn)return s.HALF_FLOAT;if(n===ru)return s.ALPHA;if(n===au)return s.RGB;if(n===ci)return s.RGBA;if(n===Wi)return s.DEPTH_COMPONENT;if(n===$i)return s.DEPTH_STENCIL;if(n===$o)return s.RED;if(n===Qo)return s.RED_INTEGER;if(n===bs)return s.RG;if(n===ec)return s.RG_INTEGER;if(n===tc)return s.RGBA_INTEGER;if(n===Aa||n===Ra||n===Ca||n===Pa)if(a===zt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Pa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===nc||n===ic||n===sc||n===rc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===nc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ic)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===sc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===rc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ac||n===oc||n===cc||n===lc||n===uc||n===Ia||n===hc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ac||n===oc)return a===zt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===cc)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===lc)return r.COMPRESSED_R11_EAC;if(n===uc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ia)return r.COMPRESSED_RG11_EAC;if(n===hc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===dc||n===fc||n===pc||n===mc||n===gc||n===xc||n===bc||n===vc||n===_c||n===yc||n===Mc||n===Sc||n===wc||n===Ec)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===dc)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fc)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===pc)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===mc)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===gc)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xc)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===bc)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vc)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_c)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===yc)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Mc)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sc)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wc)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ec)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Tc||n===Ac||n===Rc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Tc)return a===zt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ac)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Rc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Cc||n===Pc||n===La||n===Ic)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Cc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Pc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===La)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ic)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Js?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var hv=`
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

}`,Pu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new xa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ft({vertexShader:hv,fragmentShader:dv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new Xt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Iu=class extends vi{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,g=null,v=typeof XRWebGLBinding<"u",m=new Pu,p={},x=t.getContextAttributes(),y=null,_=null,M=[],S=[],b=new Ze,T=null,N=null,C=new tn;C.viewport=new _t;let A=new tn;A.viewport=new _t;let R=[C,A],O=new Vo,L=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let Pe=M[ne];return Pe===void 0&&(Pe=new _r,M[ne]=Pe),Pe.getTargetRaySpace()},this.getControllerGrip=function(ne){let Pe=M[ne];return Pe===void 0&&(Pe=new _r,M[ne]=Pe),Pe.getGripSpace()},this.getHand=function(ne){let Pe=M[ne];return Pe===void 0&&(Pe=new _r,M[ne]=Pe),Pe.getHandSpace()};function q(ne){let Pe=S.indexOf(ne.inputSource);if(Pe===-1)return;let ue=M[Pe];ue!==void 0&&(ue.update(ne.inputSource,ne.frame,l||a),ue.dispatchEvent({type:ne.type,data:ne.inputSource}))}function H(){i.removeEventListener("select",q),i.removeEventListener("selectstart",q),i.removeEventListener("selectend",q),i.removeEventListener("squeeze",q),i.removeEventListener("squeezestart",q),i.removeEventListener("squeezeend",q),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",ae);for(let ne=0;ne<M.length;ne++){let Pe=S[ne];Pe!==null&&(S[ne]=null,M[ne].disconnect(Pe))}L=null,G=null,m.reset();for(let ne in p)delete p[ne];if(e.setRenderTarget(y),d=null,f=null,h=null,i=null,_=null,Xe.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(b.width,b.height,!1),N!==null){let ne=N.camera;ne.fov=N.fov,ne.zoom=N.zoom,ne.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){r=ne,n.isPresenting===!0&&ct("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){o=ne,n.isPresenting===!0&&ct("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(ne){l=ne},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(ne){if(i=ne,i!==null){if(y=e.getRenderTarget(),i.addEventListener("select",q),i.addEventListener("selectstart",q),i.addEventListener("selectend",q),i.addEventListener("squeeze",q),i.addEventListener("squeezestart",q),i.addEventListener("squeezeend",q),i.addEventListener("end",H),i.addEventListener("inputsourceschange",ae),x.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(b),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,Se=null,be=null;x.depth&&(be=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=x.stencil?$i:Wi,Se=x.stencil?Js:Yn);let Ne={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Ne),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new hn(f.textureWidth,f.textureHeight,{format:ci,type:zn,depthTexture:new _i(f.textureWidth,f.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ue={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,ue),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new hn(d.framebufferWidth,d.framebufferHeight,{format:ci,type:zn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),Xe.setContext(i),Xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ae(ne){for(let Pe=0;Pe<ne.removed.length;Pe++){let ue=ne.removed[Pe],Se=S.indexOf(ue);Se>=0&&(S[Se]=null,M[Se].disconnect(ue))}for(let Pe=0;Pe<ne.added.length;Pe++){let ue=ne.added[Pe],Se=S.indexOf(ue);if(Se===-1){for(let Ne=0;Ne<M.length;Ne++)if(Ne>=S.length){S.push(ue),Se=Ne;break}else if(S[Ne]===null){S[Ne]=ue,Se=Ne;break}if(Se===-1)break}let be=M[Se];be&&be.connect(ue)}}function K(ne,Pe){Pe===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(Pe.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(i===null)return;let Pe=ne.near,ue=ne.far;m.texture!==null&&(m.depthNear>0&&(Pe=m.depthNear),m.depthFar>0&&(ue=m.depthFar)),O.near=A.near=C.near=Pe,O.far=A.far=C.far=ue,(L!==O.near||G!==O.far)&&(i.updateRenderState({depthNear:O.near,depthFar:O.far}),L=O.near,G=O.far),O.layers.mask=ne.layers.mask|6,C.layers.mask=O.layers.mask&-5,A.layers.mask=O.layers.mask&-3;let Se=ne.parent,be=O.cameras;K(O,Se);for(let Ne=0;Ne<be.length;Ne++)K(be[Ne],Se);O.projectionMatrix.copy(C.projectionMatrix),O.projectionMatrixInverse.copy(C.projectionMatrixInverse),N===null&&ne.isPerspectiveCamera&&(N={camera:ne,fov:ne.fov,zoom:ne.zoom}),j(ne,O,Se)};function j(ne,Pe,ue){ue===null?ne.matrix.copy(Pe.matrixWorld):(ne.matrix.copy(ue.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(Pe.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(Pe.projectionMatrix),ne.projectionMatrixInverse.copy(Pe.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=Us*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(ne){c=ne,f!==null&&(f.fixedFoveation=ne),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ne)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(ne){return p[ne]};let Z=null;function Le(ne,Pe){if(u=Pe.getViewerPose(l||a),g=Pe,u!==null){let ue=u.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let Se=!1;ue.length!==O.cameras.length&&(O.cameras.length=0,Se=!0);for(let z=0;z<ue.length;z++){let fe=ue[z],U=null;if(d!==null)U=d.getViewport(fe);else{let pe=h.getViewSubImage(f,fe);U=pe.viewport,z===0&&(e.setRenderTargetTextures(_,pe.colorTexture,pe.depthStencilTexture),e.setRenderTarget(_))}let $=R[z];$===void 0&&($=new tn,$.layers.enable(z),$.viewport=new _t,R[z]=$),$.matrix.fromArray(fe.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(fe.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(U.x,U.y,U.width,U.height),z===0&&(O.matrix.copy($.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Se===!0&&O.cameras.push($)}let be=i.enabledFeatures;if(be&&be.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){h=n.getBinding();let z=h.getDepthInformation(ue[0]);z&&z.isValid&&z.texture&&m.init(z,i.renderState)}if(be&&be.includes("camera-access")&&v){e.state.unbindTexture(),h=n.getBinding();for(let z=0;z<ue.length;z++){let fe=ue[z].camera;if(fe){let U=p[fe];U||(U=new xa,p[fe]=U);let $=h.getCameraImage(fe);U.sourceTexture=$}}}}for(let ue=0;ue<M.length;ue++){let Se=S[ue],be=M[ue];Se!==null&&be!==void 0&&be.update(Se,Pe,l||a)}Z&&Z(ne,Pe),Pe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Pe}),g=null}let Xe=new Cf;Xe.setAnimationLoop(Le),this.setAnimationLoop=function(ne){Z=ne},this.dispose=function(){}}},fv=new Ye,kf=new bt;kf.set(-1,0,0,0,1,0,0,0,1);function pv(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,bu(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,x,y,_){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,x,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===En&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===En&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=e.get(p),y=x.envMap,_=x.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(fv.makeRotationFromEuler(_)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(kf),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,x,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,x){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===En&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function mv(s,e,t,n){let i={},r={};function a(x,y){let _=y.program;n.uniformBlockBinding(x,_,i[x.id])}function o(x,y){let _=i[x.id];_===void 0&&(g(x),_=c(x),i[x.id]=_,x.addEventListener("dispose",m));let M=y.program;n.updateUBOMapping(x,M);let S=e.render.frame;r[x.id]!==S&&(l(x),r[x.id]=S)}function c(x){let y=s.createBuffer(),_=x.__size,M=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,_,M),s.bindBuffer(s.UNIFORM_BUFFER,null),y}function l(x){let y=i[x.id],_=x.uniforms,M=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let S=0,b=_.length;S<b;S++){let T=_[S];if(Array.isArray(T))for(let N=0,C=T.length;N<C;N++)u(T[N],S,N,M);else u(T,S,0,M)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(x,y,_,M){if(f(x,y,_,M)===!0){let S=x.__offset,b=x.value;if(Array.isArray(b)){let T=0;for(let N=0;N<b.length;N++){let C=b[N],A=v(C,!0);h(C,x.__data,T),T+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else h(b,x.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,x.__data)}}function h(x,y,_){typeof x=="number"||typeof x=="boolean"?y[_]=x:x.isMatrix3?(y[_]=x.elements[0],y[_+1]=x.elements[1],y[_+2]=x.elements[2],y[_+3]=0,y[_+4]=x.elements[3],y[_+5]=x.elements[4],y[_+6]=x.elements[5],y[_+7]=0,y[_+8]=x.elements[6],y[_+9]=x.elements[7],y[_+10]=x.elements[8],y[_+11]=0):ArrayBuffer.isView(x)?y.set(x.subarray(0,y.length-_),_):x.toArray(y,_)}function f(x,y,_,M){let S=x.value,b=y+"_"+_;if(Array.isArray(S)){M[b]===void 0&&(M[b]=[]);let T=M[b],N=!1;for(let C=0;C<S.length;C++)d(S[C],T,C)===!0&&(N=!0);return N}return d(S,M,b)}function d(x,y,_){if(y[_]===void 0)return typeof x=="number"||typeof x=="boolean"?y[_]=x:ArrayBuffer.isView(x)?y[_]=x.slice():y[_]=x.clone(),!0;{let M=y[_];if(typeof x=="number"||typeof x=="boolean"){if(M!==x)return y[_]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(M.equals(x)===!1)return M.copy(x),!0}}return!1}function g(x){let y=x.uniforms,_=0,M=16;for(let b=0,T=y.length;b<T;b++){let N=Array.isArray(y[b])?y[b]:[y[b]];for(let C=0,A=N.length;C<A;C++){let R=N[C],O=Array.isArray(R.value)?R.value:[R.value],L=Array.isArray(y[b])||Array.isArray(R.value),G=_;for(let H=0,ae=O.length;H<ae;H++){let K=O[H],j=v(K,L),Z=_%M,Le=Z%j.boundary,Xe=Z+Le;_+=Le,Xe!==0&&M-Xe<j.storage&&(_+=M-Xe),H===0&&(G=_),_+=j.storage}let q=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new q((_-G)/Float32Array.BYTES_PER_ELEMENT),R.__offset=G}}let S=_%M;return S>0&&(_+=M-S),x.__size=_,x.__cache={},this}function v(x,y){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=16,_.storage=48):x.isMatrix4?(_.boundary=16,_.storage=64):x.isTexture?ct("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(_.boundary=16,_.storage=x.byteLength):ct("WebGLRenderer: Unsupported uniform value type.",x),y===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(x){let y=x.target;y.removeEventListener("dispose",m),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function p(){for(let x in i)s.deleteBuffer(i[x]);i={},r={}}return{bind:a,update:o,dispose:p}}var gv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Di=null;function xv(){return Di===null&&(Di=new wr(gv,16,16,bs,dn),Di.name="DFG_LUT",Di.minFilter=rn,Di.magFilter=rn,Di.wrapS=si,Di.wrapT=si,Di.generateMipmaps=!1,Di.needsUpdate=!0),Di}var Oc=class{constructor(e={}){let{canvas:t=Qd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=zn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let v=d,m=new Set([tc,ec,Qo]),p=new Set([zn,Yn,Dr,Js,Yo,Zo]),x=new Uint32Array(4),y=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},M=null,S=null,b=[],T=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,A=!1,R=null,O=null,L=null,G=null;this._outputColorSpace=$t;let q=0,H=0,ae=null,K=-1,j=null,Z=new _t,Le=new _t,Xe=null,ne=new He(0),Pe=0,ue=t.width,Se=t.height,be=1,Ne=null,V=null,z=new _t(0,0,ue,Se),fe=new _t(0,0,ue,Se),U=!1,$=new ai,pe=new Io,Ae=!1,oe=!1,Ee=new Ye,Be=new F,Ge=new _t,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xt=!1;function Nt(){return ae===null?be:1}let k=n;function It(E,B){return t.getContext(E,B)}let yt,Ct,Oe,Vt,re,qe,P,w,Y,ge,le,Te,Re,ie,he,Ce,D,ce,Q,we,xe,X,de;try{let E={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",ke,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",_e,!1),k===null){let B="webgl2";if(k=It(B,E),k===null)throw It(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ie()}catch(E){throw t.removeEventListener("webglcontextlost",ke,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),gt("WebGLRenderer: "+E.message),E}function Ie(){yt=new Rx(k),yt.init(),xe=new uv(k,yt),Ct=new xx(k,yt,e,xe),Oe=new cv(k,yt),Ct.reversedDepthBuffer&&f&&Oe.buffers.depth.setReversed(!0),O=k.createFramebuffer(),L=k.createFramebuffer(),G=k.createFramebuffer(),Vt=new Ix(k),re=new Kb,qe=new lv(k,yt,Oe,re,Ct,xe,Vt),P=new Ax(C),w=new Dm(k),X=new mx(k,w),Y=new Cx(k,w,Vt,X),ge=new Dx(k,Y,w,X,Vt),ce=new Lx(k,Ct,qe),he=new bx(re),le=new jb(C,P,yt,Ct,X,he),Te=new pv(C,re),Re=new Yb,ie=new nv(yt),D=new px(C,P,Oe,ge,g,c),Ce=new ov(C,ge,Ct),de=new mv(k,Vt,Ct,Oe),Q=new gx(k,yt,Vt),we=new Px(k,yt,Vt),Vt.programs=le.programs,C.capabilities=Ct,C.extensions=yt,C.properties=re,C.renderLists=Re,C.shadowMap=Ce,C.state=Oe,C.info=Vt}v!==zn&&(N=new Nx(v,t.width,t.height,o,i,r));let me=new Iu(C,k);this.xr=me,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let E=yt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=yt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(E){E!==void 0&&(be=E,this.setSize(ue,Se,!1))},this.getSize=function(E){return E.set(ue,Se)},this.setSize=function(E,B,se=!0){if(me.isPresenting){ct("WebGLRenderer: Can't change size while VR device is presenting.");return}ue=E,Se=B,t.width=Math.floor(E*be),t.height=Math.floor(B*be),se===!0&&(t.style.width=E+"px",t.style.height=B+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(ue*be,Se*be).floor()},this.setDrawingBufferSize=function(E,B,se){ue=E,Se=B,be=se,t.width=Math.floor(E*se),t.height=Math.floor(B*se),this.setViewport(0,0,E,B)},this.setEffects=function(E){if(v===zn){gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let B=0;B<E.length;B++)if(E[B].isOutputPass===!0){ct("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(Z)},this.getViewport=function(E){return E.copy(z)},this.setViewport=function(E,B,se,J){E.isVector4?z.set(E.x,E.y,E.z,E.w):z.set(E,B,se,J),Oe.viewport(Z.copy(z).multiplyScalar(Nt()).round())},this.getScissor=function(E){return E.copy(fe)},this.setScissor=function(E,B,se,J){E.isVector4?fe.set(E.x,E.y,E.z,E.w):fe.set(E,B,se,J),Oe.scissor(Le.copy(fe).multiplyScalar(Nt()).round())},this.getScissorTest=function(){return U},this.setScissorTest=function(E){Oe.setScissorTest(U=E)},this.setOpaqueSort=function(E){Ne=E},this.setTransparentSort=function(E){V=E},this.getClearColor=function(E){return E.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(E=!0,B=!0,se=!0){let J=0;if(E){let ee=!1;if(ae!==null){let ze=ae.texture.format;ee=m.has(ze)}if(ee){let ze=ae.texture.type,Qe=p.has(ze),We=D.getClearColor(),Je=D.getClearAlpha(),rt=We.r,Mt=We.g,Lt=We.b;Qe?(x[0]=rt,x[1]=Mt,x[2]=Lt,x[3]=Je,k.clearBufferuiv(k.COLOR,0,x)):(y[0]=rt,y[1]=Mt,y[2]=Lt,y[3]=Je,k.clearBufferiv(k.COLOR,0,y))}else J|=k.COLOR_BUFFER_BIT}B&&(J|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),se&&(J|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&k.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),R=E},this.dispose=function(){t.removeEventListener("webglcontextlost",ke,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),D.dispose(),Re.dispose(),ie.dispose(),qe.dispose(),re.dispose(),P.dispose(),ge.dispose(),Y.dispose(),X.dispose(),de.dispose(),le.dispose(),me.dispose(),me.removeEventListener("sessionstart",Me),me.removeEventListener("sessionend",De),ve.stop()};function ke(E){E.preventDefault(),ra("WebGLRenderer: Context Lost."),A=!0}function je(){ra("WebGLRenderer: Context Restored."),A=!1;let E=Vt.autoReset,B=Ce.enabled,se=Ce.autoUpdate,J=Ce.needsUpdate,ee=Ce.type;Ie(),Vt.autoReset=E,Ce.enabled=B,Ce.autoUpdate=se,Ce.needsUpdate=J,Ce.type=ee}function _e(E){gt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function pt(E){let B=E.target;B.removeEventListener("dispose",pt),Ht(B)}function Ht(E){Qt(E),re.remove(E)}function Qt(E){let B=re.get(E).programs;B!==void 0&&(B.forEach(function(se){le.releaseProgram(se)}),E.isShaderMaterial&&le.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,se,J,ee,ze){B===null&&(B=lt);let Qe=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,We=Gt(E,B,se,J,ee);Oe.setMaterial(J,Qe);let Je=se.index,rt=1;if(J.wireframe===!0){if(Je=Y.getWireframeAttribute(se),Je===void 0)return;rt=2}let Mt=se.drawRange,Lt=se.attributes.position,nt=Mt.start*rt,Dt=(Mt.start+Mt.count)*rt;ze!==null&&(nt=Math.max(nt,ze.start*rt),Dt=Math.min(Dt,(ze.start+ze.count)*rt)),Je!==null?(nt=Math.max(nt,0),Dt=Math.min(Dt,Je.count)):Lt!=null&&(nt=Math.max(nt,0),Dt=Math.min(Dt,Lt.count));let ln=Dt-nt;if(ln<0||ln===1/0)return;X.setup(ee,J,We,se,Je);let Jt,jt=Q;if(Je!==null&&(Jt=w.get(Je),jt=we,jt.setIndex(Jt)),ee.isMesh)J.wireframe===!0?(Oe.setLineWidth(J.wireframeLinewidth*Nt()),jt.setMode(k.LINES)):jt.setMode(k.TRIANGLES);else if(ee.isLine){let An=J.linewidth;An===void 0&&(An=1),Oe.setLineWidth(An*Nt()),ee.isLineSegments?jt.setMode(k.LINES):ee.isLineLoop?jt.setMode(k.LINE_LOOP):jt.setMode(k.LINE_STRIP)}else ee.isPoints?jt.setMode(k.POINTS):ee.isSprite&&jt.setMode(k.TRIANGLES);if(ee.isBatchedMesh)if(yt.get("WEBGL_multi_draw"))jt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let An=ee._multiDrawStarts,it=ee._multiDrawCounts,Nn=ee._multiDrawCount,Ot=Je?w.get(Je).bytesPerElement:1,Es=re.get(J).currentProgram.getUniforms();for(let Rn=0;Rn<Nn;Rn++)Es.setValue(k,"_gl_DrawID",Rn),jt.render(An[Rn]/Ot,it[Rn])}else if(ee.isInstancedMesh)jt.renderInstances(nt,ln,ee.count);else if(se.isInstancedBufferGeometry){let An=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,it=Math.min(se.instanceCount,An);jt.renderInstances(nt,ln,it)}else jt.render(nt,ln)};function I(E,B,se,J){R!==null&&E.isNodeMaterial&&R.setObject(J,E),Ae===!0&&he.setState(E,se,!1),E.transparent===!0&&E.side===Kt&&E.forceSinglePass===!1?(E.side=En,E.needsUpdate=!0,dt(E,B,J),E.side=Ii,E.needsUpdate=!0,dt(E,B,J),E.side=Kt):dt(E,B,J)}this.compile=function(E,B,se=null){se===null&&(se=E),R!==null&&R.renderStart(E,B,se),S=ie.get(se),S.init(B),T.push(S),se.traverseVisible(function(ee){ee.isLight&&ee.layers.test(B.layers)&&(S.pushLight(ee),ee.castShadow&&S.pushShadow(ee))}),E!==se&&E.traverseVisible(function(ee){ee.isLight&&ee.layers.test(B.layers)&&(S.pushLight(ee),ee.castShadow&&S.pushShadow(ee))}),S.setupLights(),R!==null&&R.updateLights(S.state.lightsArray),oe=this.localClippingEnabled,Ae=he.init(this.clippingPlanes,oe),Ae===!0&&he.setGlobalState(this.clippingPlanes,B),R!==null&&Ce.render(S.state.shadowsArray,se,B);let J=new Set;return E.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let ze=ee.material;if(ze)if(Array.isArray(ze))for(let Qe=0;Qe<ze.length;Qe++){let We=ze[Qe];I(We,se,B,ee),J.add(We)}else I(ze,se,B,ee),J.add(ze)}),S=T.pop(),R!==null&&R.renderEnd(),J},this.compileAsync=function(E,B,se=null){let J=this.compile(E,B,se);return new Promise(ee=>{function ze(){if(J.forEach(function(Qe){let Je=re.get(Qe).currentProgram;(Je===void 0||Je.isReady())&&J.delete(Qe)}),J.size===0){ee(E);return}setTimeout(ze,10)}yt.get("KHR_parallel_shader_compile")!==null?ze():setTimeout(ze,10)})};let te=null;function ye(E){te&&te(E)}function Me(){ve.stop()}function De(){ve.start()}let ve=new Cf;ve.setAnimationLoop(ye),typeof self<"u"&&ve.setContext(self),this.setAnimationLoop=function(E){te=E,me.setAnimationLoop(E),E===null?ve.stop():ve.start()},me.addEventListener("sessionstart",Me),me.addEventListener("sessionend",De),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;R!==null&&R.renderStart(E,B);let se=me.enabled===!0&&me.isPresenting===!0,J=N!==null&&(ae===null||se)&&N.begin(C,ae);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(me.cameraAutoUpdate===!0&&me.updateCamera(B),B=me.getCamera()),E.isScene===!0&&E.onBeforeRender(C,E,B,ae),S=ie.get(E,T.length),S.init(B),S.state.textureUnits=qe.getTextureUnits(),T.push(S),Ee.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?pe.setFromArrayCamera(B):$.setFromProjectionMatrix(Ee,ri,B.reversedDepth),oe=this.localClippingEnabled,Ae=he.init(this.clippingPlanes,oe),M=Re.get(E,b.length),M.init(),b.push(M),this.info.render.frame++,me.enabled===!0&&me.isPresenting===!0){let Qe=C.xr.getDepthSensingMesh();Qe!==null&&ut(Qe,B,-1/0,C.sortObjects)}ut(E,B,0,C.sortObjects),M.finish(),R!==null&&R.updateLights(S.state.lightsArray),C.sortObjects===!0&&M.sort(Ne,V),xt=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,xt&&D.addToRenderList(M,E),this.info.autoReset===!0&&this.info.reset(),Ae===!0&&he.beginShadows();let ee=S.state.shadowsArray;if(Ce.render(ee,E,B),Ae===!0&&he.endShadows(),(J&&N.hasRenderPass())===!1){let Qe=M.opaque,We=M.transmissive;if(S.setupLights(),B.isArrayCamera){let Je=B.cameras;if(We.length>0)for(let rt=0,Mt=Je.length;rt<Mt;rt++){let Lt=Je[rt];Ve(Qe,We,E,Lt)}xt&&D.render(E);for(let rt=0,Mt=Je.length;rt<Mt;rt++){let Lt=Je[rt];at(M,E,Lt,Lt.viewport)}}else We.length>0&&Ve(Qe,We,E,B),xt&&D.render(E),at(M,E,B)}ae!==null&&H===0&&(qe.updateMultisampleRenderTarget(ae),qe.updateRenderTargetMipmap(ae)),J&&N.end(C),E.isScene===!0&&E.onAfterRender(C,E,B),X.resetDefaultState(),K=-1,j=null,T.pop(),T.length>0?(S=T[T.length-1],qe.setTextureUnits(S.state.textureUnits),Ae===!0&&he.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,b.pop(),b.length>0?M=b[b.length-1]:M=null,R!==null&&R.renderEnd()};function ut(E,B,se,J){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)se=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)S.pushLight(E),E.castShadow&&S.pushShadow(E);else if(E.isSprite){let Qe=B.isArrayCamera?pe:$;if(!E.frustumCulled||E.intersectsFrustum(Qe)){J&&Ge.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ee);let We=ge.update(E),Je=E.material;Je.visible&&M.push(E,We,Je,se,Ge.z,null,B)}}else if(E.isMesh||E.isLine||E.isPoints){let Qe=B.isArrayCamera?pe:$;if(!E.frustumCulled||E.intersectsFrustum(Qe)){let We=ge.update(E),Je=E.material;if(J&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ge.copy(E.boundingSphere.center)):(We.boundingSphere===null&&We.computeBoundingSphere(),Ge.copy(We.boundingSphere.center)),Ge.applyMatrix4(E.matrixWorld).applyMatrix4(Ee)),Array.isArray(Je)){let rt=We.groups;for(let Mt=0,Lt=rt.length;Mt<Lt;Mt++){let nt=rt[Mt],Dt=Je[nt.materialIndex];Dt&&Dt.visible&&M.push(E,We,Dt,se,Ge.z,nt,B)}}else Je.visible&&M.push(E,We,Je,se,Ge.z,null,B)}}}let ze=E.children;for(let Qe=0,We=ze.length;Qe<We;Qe++)ut(ze[Qe],B,se,J)}function at(E,B,se,J){let{opaque:ee,transmissive:ze,transparent:Qe}=E;S.setupLightsView(se),Ae===!0&&he.setGlobalState(C.clippingPlanes,se),J&&Oe.viewport(Z.copy(J)),ee.length>0&&$e(ee,B,se),ze.length>0&&$e(ze,B,se),Qe.length>0&&$e(Qe,B,se),Oe.buffers.depth.setTest(!0),Oe.buffers.depth.setMask(!0),Oe.buffers.color.setMask(!0),Oe.setPolygonOffset(!1)}function Ve(E,B,se,J){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[J.id]===void 0){let nt=yt.has("EXT_color_buffer_half_float")||yt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[J.id]=new hn(1,1,{generateMipmaps:!0,type:nt?dn:zn,minFilter:Ln,samples:Math.max(4,Ct.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:At.workingColorSpace})}let ze=S.state.transmissionRenderTarget[J.id],Qe=J.viewport||Z;ze.setSize(Qe.z*C.transmissionResolutionScale,Qe.w*C.transmissionResolutionScale);let We=C.getRenderTarget(),Je=C.getActiveCubeFace(),rt=C.getActiveMipmapLevel();C.setRenderTarget(ze),C.getClearColor(ne),Pe=C.getClearAlpha(),Pe<1&&C.setClearColor(16777215,.5),C.clear(),xt&&D.render(se);let Mt=C.toneMapping;C.toneMapping=oi;let Lt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),S.setupLightsView(J),Ae===!0&&he.setGlobalState(C.clippingPlanes,J),$e(E,se,J),qe.updateMultisampleRenderTarget(ze),qe.updateRenderTargetMipmap(ze),yt.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let Dt=0,ln=B.length;Dt<ln;Dt++){let Jt=B[Dt],{object:jt,geometry:An,material:it,group:Nn}=Jt;if(it.side===Kt&&jt.layers.test(J.layers)){let Ot=it.side;it.side=En,it.needsUpdate=!0,et(jt,se,J,An,it,Nn),it.side=Ot,it.needsUpdate=!0,nt=!0}}nt===!0&&(qe.updateMultisampleRenderTarget(ze),qe.updateRenderTargetMipmap(ze))}C.setRenderTarget(We,Je,rt),C.setClearColor(ne,Pe),Lt!==void 0&&(J.viewport=Lt),C.toneMapping=Mt}function $e(E,B,se){let J=B.isScene===!0?B.overrideMaterial:null;for(let ee=0,ze=E.length;ee<ze;ee++){let Qe=E[ee],{object:We,geometry:Je,group:rt}=Qe,Mt=Qe.material;Mt.allowOverride===!0&&J!==null&&(Mt=J),We.layers.test(se.layers)&&et(We,B,se,Je,Mt,rt)}}function et(E,B,se,J,ee,ze){R!==null&&ee.isNodeMaterial&&R.setObject(E,ee),E.onBeforeRender(C,B,se,J,ee,ze),E.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),ee.onBeforeRender(C,B,se,J,E,ze),ee.transparent===!0&&ee.side===Kt&&ee.forceSinglePass===!1?(ee.side=En,ee.needsUpdate=!0,C.renderBufferDirect(se,B,J,ee,E,ze),ee.side=Ii,ee.needsUpdate=!0,C.renderBufferDirect(se,B,J,ee,E,ze),ee.side=Kt):C.renderBufferDirect(se,B,J,ee,E,ze),E.onAfterRender(C,B,se,J,ee,ze)}function tt(E){let B=0;for(let se of E)se.texture!==null&&B++;return B}function dt(E,B,se){B.isScene!==!0&&(B=lt);let J=re.get(E),ee=S.state.lights,ze=S.state.shadowsArray,Qe=ee.state.version,We=le.getParameters(E,ee.state,ze,B,se,S.state.lightProbeGridArray),Je=le.getProgramCacheKey(We),rt=J.programs;J.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?B.environment:null,J.fog=B.fog;let Mt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;J.envMap=P.get(E.envMap||J.environment,Mt),J.envMapRotation=J.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,rt===void 0&&(E.addEventListener("dispose",pt),rt=new Map,J.programs=rt,J.programVariants=new Map);let Lt=rt.get(Je);if(Lt!==void 0){if(J.currentProgram===Lt&&J.lightsStateVersion===Qe)return ot(E,We),Lt}else We.uniforms=le.getUniforms(E),R!==null&&E.isNodeMaterial&&R.build(E,se,We),E.onBeforeCompile(We,C),Lt=le.acquireProgram(We,Je),rt.set(Je,Lt),J.uniforms=We.uniforms;let nt=J.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(nt.clippingPlanes=he.uniform),ot(E,We),J.needsLights=sn(E),J.lightsStateVersion=Qe,J.needsLights&&(nt.ambientLightColor.value=ee.state.ambient,nt.lightProbe.value=ee.state.probe,nt.sunLights.value=ee.state.sun,nt.sunLightShadows.value=ee.state.sunShadow,nt.directionalLights.value=ee.state.directional,nt.directionalLightShadows.value=ee.state.directionalShadow,nt.spotLights.value=ee.state.spot,nt.spotLightShadows.value=ee.state.spotShadow,nt.rectAreaLights.value=ee.state.rectArea,nt.ltc_1.value=ee.state.rectAreaLTC1,nt.ltc_2.value=ee.state.rectAreaLTC2,nt.pointLights.value=ee.state.point,nt.pointLightShadows.value=ee.state.pointShadow,nt.hemisphereLights.value=ee.state.hemi,nt.sunShadowMatrix.value=ee.state.sunShadowMatrix,nt.sunShadowCascade.value=ee.state.sunShadowCascade,nt.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,nt.spotLightMatrix.value=ee.state.spotLightMatrix,nt.spotLightMap.value=ee.state.spotLightMap,nt.pointShadowMatrix.value=ee.state.pointShadowMatrix),J.numLightProbeGrids=tt(S.state.lightProbeGridArray),J.currentProgram=Lt,J.uniformsList=null,Lt}function Fn(E,B,se,J,ee){let ze=re.get(E),Qe=ze.currentProgram.id+","+J+","+ee,We=ze.programVariants.get(Qe);return We===void 0?(We=dt(E,B,se),ze.programVariants.set(Qe,We)):(ze.currentProgram=We,ze.uniformsList=null,ze.outputColorSpace=J,ze.toneMapping=ee),We}function Tt(E){if(E.uniformsList===null){let B=E.currentProgram.getUniforms();E.uniformsList=Ur.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function ot(E,B){let se=re.get(E);se.outputColorSpace=B.outputColorSpace,se.batching=B.batching,se.batchingColor=B.batchingColor,se.instancing=B.instancing,se.instancingColor=B.instancingColor,se.instancingMorph=B.instancingMorph,se.skinning=B.skinning,se.morphTargets=B.morphTargets,se.morphNormals=B.morphNormals,se.morphColors=B.morphColors,se.morphTargetsCount=B.morphTargetsCount,se.numClippingPlanes=B.numClippingPlanes,se.numIntersection=B.numClipIntersection,se.vertexAlphas=B.vertexAlphas,se.vertexTangents=B.vertexTangents,se.toneMapping=B.toneMapping}function Gt(E,B,se,J,ee){B.isScene!==!0&&(B=lt),qe.resetTextureUnits();let ze=B.fog,Qe=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?B.environment:null,We=ae===null?C.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:At.workingColorSpace,Je=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,rt=P.get(J.envMap||Qe,Je),Mt=J.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,Lt=!!se.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),nt=!!se.morphAttributes.position,Dt=!!se.morphAttributes.normal,ln=!!se.morphAttributes.color,Jt=oi;J.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(Jt=C.toneMapping);let jt=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,An=jt!==void 0?jt.length:0,it=re.get(J),Nn=S.state.lights;if(Ae===!0&&(oe===!0||E!==j)){let en=E===j&&J.id===K;he.setState(J,E,en)}let Ot=!1,Es=!1;J.version===it.__version?it.needsLights&&it.lightsStateVersion!==Nn.state.version||ee.isBatchedMesh&&it.batching===!1||!ee.isBatchedMesh&&it.batching===!0||ee.isBatchedMesh&&it.batchingColor===!0&&ee._colorsTexture===null||ee.isBatchedMesh&&it.batchingColor===!1&&ee._colorsTexture!==null||ee.isInstancedMesh&&it.instancing===!1||!ee.isInstancedMesh&&it.instancing===!0||ee.isSkinnedMesh&&it.skinning===!1||!ee.isSkinnedMesh&&it.skinning===!0||ee.isInstancedMesh&&it.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&it.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&it.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&it.instancingMorph===!1&&ee.morphTexture!==null||it.envMap!==rt||J.fog===!0&&it.fog!==ze||it.numClippingPlanes!==void 0&&(it.numClippingPlanes!==he.numPlanes||it.numIntersection!==he.numIntersection)||it.vertexAlphas!==Mt||it.vertexTangents!==Lt||it.morphTargets!==nt||it.morphNormals!==Dt||it.morphColors!==ln||it.morphTargetsCount!==An||it.numLightProbeGrids!==tt(S.state.lightProbeGridArray)?Ot=!0:(it.outputColorSpace!==We||it.toneMapping!==Jt)&&(Es=!0):(Ot=!0,it.__version=J.version);let Rn=it.currentProgram;(Ot===!0||Es===!0)&&(Rn=Es===!0?Fn(J,B,ee,We,Jt):dt(J,B,ee),R&&J.isNodeMaterial&&R.onUpdateProgram(J,Rn,it));let Xa=!1,ss=!1,Ts=!1,Ut=Rn.getUniforms(),Mn=it.uniforms;if(Oe.useProgram(Rn.program)&&(Xa=!0,ss=!0,Ts=!0),J.id!==K&&(K=J.id,ss=!0),Xa||j!==E){Oe.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Ut.setValue(k,"projectionMatrix",E.projectionMatrix),Ut.setValue(k,"viewMatrix",E.matrixWorldInverse);let xn=Ut.map.cameraPosition;xn!==void 0&&xn.setValue(k,Be.setFromMatrixPosition(E.matrixWorld)),Ct.logarithmicDepthBuffer&&Ut.setValue(k,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Ut.setValue(k,"isOrthographic",E.isOrthographicCamera===!0),j!==E&&(j=E,ss=!0,Ts=!0)}if(it.needsLights&&(Nn.state.sunShadowMap.length>0&&Ut.setValue(k,"sunShadowMap",Nn.state.sunShadowMap,qe),Nn.state.directionalShadowMap.length>0&&Ut.setValue(k,"directionalShadowMap",Nn.state.directionalShadowMap,qe),Nn.state.spotShadowMap.length>0&&Ut.setValue(k,"spotShadowMap",Nn.state.spotShadowMap,qe),Nn.state.pointShadowMap.length>0&&Ut.setValue(k,"pointShadowMap",Nn.state.pointShadowMap,qe)),ee.isSkinnedMesh){Ut.setOptional(k,ee,"bindMatrix"),Ut.setOptional(k,ee,"bindMatrixInverse");let en=ee.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),Ut.setValue(k,"boneTexture",en.boneTexture,qe))}ee.isBatchedMesh&&(Ut.setOptional(k,ee,"batchingTexture"),Ut.setValue(k,"batchingTexture",ee._matricesTexture,qe),Ut.setOptional(k,ee,"batchingIdTexture"),Ut.setValue(k,"batchingIdTexture",ee._indirectTexture,qe),Ut.setOptional(k,ee,"batchingColorTexture"),ee._colorsTexture!==null&&Ut.setValue(k,"batchingColorTexture",ee._colorsTexture,qe));let pi=se.morphAttributes;if((pi.position!==void 0||pi.normal!==void 0||pi.color!==void 0)&&ce.update(ee,se,Rn),(ss||it.receiveShadow!==ee.receiveShadow)&&(it.receiveShadow=ee.receiveShadow,Ut.setValue(k,"receiveShadow",ee.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&B.environment!==null&&(Mn.envMapIntensity.value=B.environmentIntensity),Mn.dfgLUT!==void 0&&(Mn.dfgLUT.value=xv()),ss){if(Ut.setValue(k,"toneMappingExposure",C.toneMappingExposure),it.needsLights&&yn(Mn,Ts),ze&&J.fog===!0&&Te.refreshFogUniforms(Mn,ze),Te.refreshMaterialUniforms(Mn,J,be,Se,S.state.transmissionRenderTarget[E.id]),it.needsLights&&it.numLightProbeGrids>0){let en=_,xn=0;for(let Ui of S.state.lightProbeGridArray)Ui.texture!==null&&(en.textures[xn]=Ui.texture,en.min[xn]=Ui.boundingBox.min,en.max[xn]=Ui.boundingBox.max,en.resolution[xn]=Ui.resolution,xn++);for(let Ui in en)en[Ui].length=xn;Mn.probesSH.value=en.textures,Mn.probesMin.value=en.min,Mn.probesMax.value=en.max,Mn.probesResolution.value=en.resolution}Ur.upload(k,Tt(it),Mn,qe)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Ur.upload(k,Tt(it),Mn,qe),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Ut.setValue(k,"center",ee.center),Ut.setValue(k,"modelViewMatrix",ee.modelViewMatrix),Ut.setValue(k,"normalMatrix",ee.normalMatrix),Ut.setValue(k,"modelMatrix",ee.matrixWorld),J.uniformsGroups!==void 0){let en=J.uniformsGroups;for(let xn=0,Ui=en.length;xn<Ui;xn++){let Rh=en[xn];de.update(Rh,Rn),de.bind(Rh,Rn)}}return Rn}function yn(E,B){E.ambientLightColor.needsUpdate=B,E.lightProbe.needsUpdate=B,E.sunLights.needsUpdate=B,E.sunLightShadows.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function sn(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return ae},this.setRenderTargetTextures=function(E,B,se){let J=re.get(E);J.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),re.get(E.texture).__webglTexture=B,re.get(E.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:se,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,B){let se=re.get(E);se.__webglFramebuffer=B,se.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(E,B=0,se=0){ae=E,q=B,H=se;let J=null,ee=!1,ze=!1;if(E){let We=re.get(E);if(We.__useDefaultFramebuffer!==void 0){Oe.bindFramebuffer(k.FRAMEBUFFER,We.__webglFramebuffer),Z.copy(E.viewport),Le.copy(E.scissor),Xe=E.scissorTest,Oe.viewport(Z),Oe.scissor(Le),Oe.setScissorTest(Xe),K=-1;return}else if(We.__webglFramebuffer===void 0)qe.setupRenderTarget(E);else if(We.__hasExternalTextures)qe.rebindTextures(E,re.get(E.texture).__webglTexture,re.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Mt=E.depthTexture;if(We.__boundDepthTexture!==Mt){if(Mt!==null&&re.has(Mt)&&(E.width!==Mt.image.width||E.height!==Mt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(E)}}let Je=E.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(ze=!0);let rt=re.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(rt[B])?J=rt[B][se]:J=rt[B],ee=!0):E.samples>0&&qe.useMultisampledRTT(E)===!1?J=re.get(E).__webglMultisampledFramebuffer:Array.isArray(rt)?J=rt[se]:J=rt,Z.copy(E.viewport),Le.copy(E.scissor),Xe=E.scissorTest}else Z.copy(z).multiplyScalar(be).floor(),Le.copy(fe).multiplyScalar(be).floor(),Xe=U;if(se!==0&&(J=O),Oe.bindFramebuffer(k.FRAMEBUFFER,J)&&Oe.drawBuffers(E,J),Oe.viewport(Z),Oe.scissor(Le),Oe.setScissorTest(Xe),ee){let We=re.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+B,We.__webglTexture,se)}else if(ze){let We=B;for(let Je=0;Je<E.textures.length;Je++){let rt=re.get(E.textures[Je]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Je,rt.__webglTexture,se,We)}}else if(E!==null&&se!==0){let We=re.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,We.__webglTexture,se)}K=-1};function mt(E){let B=re.get(E);return(B.__readFormat!==E.format||B.__readType!==E.type)&&(B.__readFormat=E.format,B.__readType=E.type,B.__formatReadable=Ct.textureFormatReadable(E.format),B.__typeReadable=Ct.textureTypeReadable(E.type)),B}this.readRenderTargetPixels=function(E,B,se,J,ee,ze,Qe,We=0){if(!(E&&E.isWebGLRenderTarget)){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Je=re.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Qe!==void 0&&(Je=Je[Qe],Array.isArray(Je)&&(Je=Je[0])),Je){Oe.bindFramebuffer(k.FRAMEBUFFER,Je);try{let rt=E.textures[We],Mt=rt.format,Lt=rt.type;E.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+We);let nt=mt(rt);if(nt.__formatReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(nt.__typeReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-J&&se>=0&&se<=E.height-ee&&k.readPixels(B,se,J,ee,xe.convert(Mt),xe.convert(Lt),ze)}finally{let rt=ae!==null?re.get(ae).__webglFramebuffer:null;Oe.bindFramebuffer(k.FRAMEBUFFER,rt)}}},this.readRenderTargetPixelsAsync=async function(E,B,se,J,ee,ze,Qe,We=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Je=re.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Qe!==void 0&&(Je=Je[Qe],Array.isArray(Je)&&(Je=Je[0])),Je)if(B>=0&&B<=E.width-J&&se>=0&&se<=E.height-ee){Oe.bindFramebuffer(k.FRAMEBUFFER,Je);let rt=E.textures[We],Mt=rt.format,Lt=rt.type;E.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+We);let nt=mt(rt);if(nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Dt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Dt),k.bufferData(k.PIXEL_PACK_BUFFER,ze.byteLength,k.STREAM_READ),k.readPixels(B,se,J,ee,xe.convert(Mt),xe.convert(Lt),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let ln=ae!==null?re.get(ae).__webglFramebuffer:null;Oe.bindFramebuffer(k.FRAMEBUFFER,ln);let Jt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await tf(k,Jt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Dt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ze),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Dt),k.deleteSync(Jt),ze}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,B=null,se=0){let J=Math.pow(2,-se),ee=Math.floor(E.image.width*J),ze=Math.floor(E.image.height*J),Qe=B!==null?B.x:0,We=B!==null?B.y:0;qe.setTexture2D(E,0),k.copyTexSubImage2D(k.TEXTURE_2D,se,0,0,Qe,We,ee,ze),Oe.unbindTexture()},this.copyTextureToTexture=function(E,B,se=null,J=null,ee=0,ze=0){let Qe,We,Je,rt,Mt,Lt,nt,Dt,ln,Jt=E.isCompressedTexture?E.mipmaps[ze]:E.image;if(se!==null)Qe=se.max.x-se.min.x,We=se.max.y-se.min.y,Je=se.isBox3?se.max.z-se.min.z:1,rt=se.min.x,Mt=se.min.y,Lt=se.isBox3?se.min.z:0;else{let Ut=Math.pow(2,-ee);Qe=Math.floor(Jt.width*Ut),We=Math.floor(Jt.height*Ut),E.isDataArrayTexture?Je=Jt.depth:E.isData3DTexture?Je=Math.floor(Jt.depth*Ut):Je=1,rt=0,Mt=0,Lt=0}J!==null?(nt=J.x,Dt=J.y,ln=J.z):(nt=0,Dt=0,ln=0);let jt=xe.convert(B.format),An=xe.convert(B.type),it;B.isData3DTexture?(qe.setTexture3D(B,0),it=k.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(qe.setTexture2DArray(B,0),it=k.TEXTURE_2D_ARRAY):(qe.setTexture2D(B,0),it=k.TEXTURE_2D),Oe.activeTexture(k.TEXTURE0),Oe.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,B.flipY),Oe.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),Oe.pixelStorei(k.UNPACK_ALIGNMENT,B.unpackAlignment);let Nn=Oe.getParameter(k.UNPACK_ROW_LENGTH),Ot=Oe.getParameter(k.UNPACK_IMAGE_HEIGHT),Es=Oe.getParameter(k.UNPACK_SKIP_PIXELS),Rn=Oe.getParameter(k.UNPACK_SKIP_ROWS),Xa=Oe.getParameter(k.UNPACK_SKIP_IMAGES);Oe.pixelStorei(k.UNPACK_ROW_LENGTH,Jt.width),Oe.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Jt.height),Oe.pixelStorei(k.UNPACK_SKIP_PIXELS,rt),Oe.pixelStorei(k.UNPACK_SKIP_ROWS,Mt),Oe.pixelStorei(k.UNPACK_SKIP_IMAGES,Lt);let ss=E.isDataArrayTexture||E.isData3DTexture,Ts=B.isDataArrayTexture||B.isData3DTexture;if(E.isDepthTexture){let Ut=re.get(E),Mn=re.get(B),pi=re.get(Ut.__renderTarget),en=re.get(Mn.__renderTarget);Oe.bindFramebuffer(k.READ_FRAMEBUFFER,pi.__webglFramebuffer),Oe.bindFramebuffer(k.DRAW_FRAMEBUFFER,en.__webglFramebuffer);for(let xn=0;xn<Je;xn++)ss&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,re.get(E).__webglTexture,ee,Lt+xn),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,re.get(B).__webglTexture,ze,ln+xn)),k.blitFramebuffer(rt,Mt,rt+Qe,Mt+We,nt,Dt,nt+Qe,Dt+We,k.DEPTH_BUFFER_BIT,k.NEAREST);Oe.bindFramebuffer(k.READ_FRAMEBUFFER,null),Oe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(ee!==0||E.isRenderTargetTexture||re.has(E)){let Ut=re.get(E),Mn=re.get(B);Oe.bindFramebuffer(k.READ_FRAMEBUFFER,L),Oe.bindFramebuffer(k.DRAW_FRAMEBUFFER,G);for(let pi=0;pi<Je;pi++)ss?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ut.__webglTexture,ee,Lt+pi):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ut.__webglTexture,ee),Ts?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Mn.__webglTexture,ze,ln+pi):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Mn.__webglTexture,ze),ee!==0?k.blitFramebuffer(rt,Mt,rt+Qe,Mt+We,nt,Dt,nt+Qe,Dt+We,k.COLOR_BUFFER_BIT,k.NEAREST):Ts?k.copyTexSubImage3D(it,ze,nt,Dt,ln+pi,rt,Mt,Qe,We):k.copyTexSubImage2D(it,ze,nt,Dt,rt,Mt,Qe,We);Oe.bindFramebuffer(k.READ_FRAMEBUFFER,null),Oe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Ts?E.isDataTexture||E.isData3DTexture?k.texSubImage3D(it,ze,nt,Dt,ln,Qe,We,Je,jt,An,Jt.data):B.isCompressedArrayTexture?k.compressedTexSubImage3D(it,ze,nt,Dt,ln,Qe,We,Je,jt,Jt.data):k.texSubImage3D(it,ze,nt,Dt,ln,Qe,We,Je,jt,An,Jt):E.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ze,nt,Dt,Qe,We,jt,An,Jt.data):E.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ze,nt,Dt,Jt.width,Jt.height,jt,Jt.data):k.texSubImage2D(k.TEXTURE_2D,ze,nt,Dt,Qe,We,jt,An,Jt);Oe.pixelStorei(k.UNPACK_ROW_LENGTH,Nn),Oe.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ot),Oe.pixelStorei(k.UNPACK_SKIP_PIXELS,Es),Oe.pixelStorei(k.UNPACK_SKIP_ROWS,Rn),Oe.pixelStorei(k.UNPACK_SKIP_IMAGES,Xa),ze===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&k.generateMipmap(it),Oe.unbindTexture()},this.initRenderTarget=function(E){re.get(E).__webglFramebuffer===void 0&&qe.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?qe.setTextureCube(E,0):E.isData3DTexture?qe.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?qe.setTexture2DArray(E,0):qe.setTexture2D(E,0),Oe.unbindTexture()},this.resetState=function(){q=0,H=0,ae=null,Oe.reset(),X.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}};var zc=new Ye,Lu=new Ye,Du=new F,Hc=new F,li=new F,Fu=[new F,new F,new F,new F],Nu=[new F,new F,new F,new F],kr=[new F,new F,new F,new F,new F,new F,new F,new F],es=2,bv=.1,Gc=class extends ms{constructor(){super(new In(-5,5,5,-5,.5,500)),this.isSunLightShadow=!0,this.mapSize.set(1024,1024),this._cameras=[],this._matrices=[],this._frustums=[],this._cascadeSplits=new Array(es+1).fill(0),this._cascadeData=[],this._viewportCount=es,this._frameExtents.set(2,1);for(let e=0;e<es;e++)this._cameras.push(new In),this._matrices.push(new Ye),this._frustums.push(new ai),this._cascadeData.push(new _t);for(;this._viewports.length<es;)this._viewports.push(new _t)}getCamera(e=0){return this._cameras[e]}getMatrix(e=0){return this._matrices[e]}getFrustum(e=0){return this._frustums[e]}updateMatrices(e,t){if(t===void 0)return;let n=Math.min(.25,(Math.ceil(this.radius)+1)/this.mapSize.x),i=Math.min(.25,(Math.ceil(this.radius)+1)/this.mapSize.y);for(let m=0;m<es;m++)this._viewports[m].set(m+n,i,1-2*n,1-2*i);let r=this.mapSize.x*(1-2*n),a=this.mapSize.y*(1-2*i),o=Math.min(r,a),c=this.camera,l=t.near,u=Math.max(l+1e-6,Math.min(c.far,t.far)),h=this._cascadeSplits;h[0]=l;for(let m=1;m<es;m++){let p=m/es,x=l+(u-l)*p,y=l>0?l*Math.pow(u/l,p):x;h[m]=(x+y)*.5}h[es]=u,Du.setFromMatrixPosition(e.matrixWorld).negate().normalize(),Hc.set(0,1,0),Math.abs(Hc.dot(Du))>.99&&Hc.set(0,0,1),zc.lookAt(li.set(0,0,0),Du,Hc),Lu.copy(zc).transpose().multiply(t.matrixWorld);let f=t.reversedDepth?1:t.coordinateSystem===ds?0:-1,d=t.projectionMatrixInverse,g=-1/0;for(let m=0;m<4;m++){let p=m===0||m===1?1:-1,x=m===0||m===3?1:-1,y=Fu[m].set(p,x,f).applyMatrix4(d),_=Nu[m];t.isPerspectiveCamera===!0?_.copy(y).multiplyScalar(u/l):_.set(y.x,y.y,-u),y.applyMatrix4(Lu),_.applyMatrix4(Lu),g=Math.max(g,y.z,_.z)}g+=u;let v=c.near;for(let m=0;m<es;m++){let p=m===0?h[0]:this._cascadeData[m-1].z,x=h[m+1],y=x-bv*(x-h[m]);this._cascadeData[m].set(m===0?-1e10:p,x,y,0);let _=(p-l)/(u-l),M=(x-l)/(u-l);li.set(0,0,0);for(let C=0;C<4;C++)kr[C*2].lerpVectors(Fu[C],Nu[C],_),kr[C*2+1].lerpVectors(Fu[C],Nu[C],M),li.add(kr[C*2]).add(kr[C*2+1]);li.multiplyScalar(1/8);let S=0,b=1/0;for(let C=0;C<8;C++)S=Math.max(S,kr[C].distanceToSquared(li)),b=Math.min(b,kr[C].z);let T=Math.sqrt(S);if(o>1){T/=1-1/o;let C=2*T/r,A=2*T/a;li.x=Math.round(li.x/C)*C,li.y=Math.round(li.y/A)*A}li.z=g+v,li.applyMatrix4(zc);let N=this._cameras[m];N.position.copy(li),N.quaternion.setFromRotationMatrix(zc),N.left=-T,N.right=T,N.top=T,N.bottom=-T,N.near=v,N.far=g-b+2*v,N.coordinateSystem=c.coordinateSystem,N._reversedDepth=c.reversedDepth,N.updateProjectionMatrix(),N.updateMatrixWorld(),this._updateMatrix(N,this._matrices[m],this._frustums[m],this._viewports[m])}}};var Vc=class extends ps{constructor(e,t){super(e,t),this.isSunLight=!0,this.type="SunLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.shadow=new Gc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t}};function Hf(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,c=new kt;c.morphTargetsRelative=o;let l=0;for(let u=0;u<s.length;++u){let h=s[u],f=0,d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in h.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(h.attributes[g]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in h.morphAttributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[g].length!==s[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(h.morphAttributes[g]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=h.index.count;else if(h.attributes.position!==void 0)g=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,g,u),l+=g}}if(t){let u=0,h=[];for(let f=0;f<s.length;++f){let d=s[f].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=s[f].attributes.position.count}c.setIndex(h)}for(let u in r){let h=zf(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in a){let h=a[u][0].length;if(h!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let v=0;v<a[u].length;++v)d.push(a[u][v][f]);let g=zf(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}}return c}function zf(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){let u=s[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new qt(a,t,n),c=0;for(let l=0;l<s.length;++l){let u=s[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let f=0,d=u.count;f<d;f++)for(let g=0;g<t;g++){let v=u.getComponent(f,g);o.setComponent(f+h,g,v)}}else a.set(u.array,c);c+=u.count*t}return i!==void 0&&(o.gpuType=i),o}function Uu(s,e){if(e===ou)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Fr||e===Da){let t=s.getIndex();if(t===null){let r=[],a=s.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Fr)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var W=(s,e,t)=>new F(s,e,t),Yt=(s,e=0,t=1)=>Math.min(t,Math.max(e,s)),st=(s,e,t)=>s+(e-s)*t,ft=(s,e,t)=>{let n=Yt((t-s)/(e-s));return n*n*(3-2*n)},Ue=.6,Hn={x0:346,step:26,n:9,skip:1,z:1.25,y:Ue+7.4},qf=(s,e)=>{let t=.12+.36*Yt((s-400)/170)+.09*((s*.1373%1+1)%1);return ft(t,t+.22,e)},Ba=s=>()=>(s=s*16807%2147483647)/2147483647,Gf=new Float64Array(1<<22),Vf=(s,e)=>{let t=Math.sin(s*127.1+e*311.7)*43758.5453;return t-Math.floor(t)},Wc=(s,e)=>{let t=s+1024,n=e+1024;if(t<0||n<0||t>2047||n>2047)return Vf(s,e);let i=t*2048+n;return Gf[i]||(Gf[i]=Vf(s,e))},qc=(s,e)=>{let t=Math.floor(s),n=Math.floor(e),i=s-t,r=e-n,a=i*i*(3-2*i),o=r*r*(3-2*r);return st(st(Wc(t,n),Wc(t+1,n),a),st(Wc(t,n+1),Wc(t+1,n+1),a),o)},ts=(s,e)=>qc(s,e)*.53+qc(s*2.1+7,e*2.1+3)*.27+qc(s*4.3+1,e*4.3+9)*.13+qc(s*8.7+5,e*8.7+2)*.07,ei=W(664,27,-24),Tn=W(560,0,-250),Xc=-.75,vs=s=>150+17*Math.sin(s/34)+9*Math.sin(s/13+1),Oa=[[80,-8],[92,-2],[105,5],[117,9.5],[130,11.6],[145,11.2]],Ou=(s,e)=>{let t=1e9;for(let n=1;n<Oa.length;n++){let[i,r]=Oa[n-1],[a,o]=Oa[n],c=a-i,l=o-r,u=Yt(((s-i)*c+(e-r)*l)/(c*c+l*l));t=Math.min(t,Math.hypot(s-i-c*u,e-r-l*u))}return t},Xf=[[-36,36,-27,25,26],[312,616,-86,38,34]],jc=(s,e,t)=>{let[n,i,r,a]=Xf[t];return Math.max(n-s,s-i,r-e,e-a,0)};function Gn(s,e){let t=Math.max(0,-e-44),n=Math.max(0,e-64),i=1.3+ts(s/75,e/75)*8*ft(20,90,Math.abs(e+4)+Math.max(0,Math.abs(s-175)<118?38:0));i+=ts(s/120+4,e/120)*st(33,42,ft(380,560,s))*ft(0,150,t),i+=Math.pow(1-Math.abs(ts(s/260+9,e/260)*2-1),1.7)*st(68,165,ft(380,560,s))*ft(110,350,t)*(.8+.35*ts(s/46,e/46)),i+=ts(s/90,e/90+20)*11*ft(0,120,n);let r=Math.abs(s-vs(e)),a=1-ft(-90,-190,e);i=st(i,st(-2.7+r*.09,i,ft(11,33,r)),a),Xf.forEach((c,l)=>{i=st(Ue,i,ft(0,c[4],jc(s,e,l)))});let o=(c,l,u)=>{let h=Math.hypot(s-c.x,e-c.z);i=st(Math.max(i,l),i,ft(12,u,h))};return o(ei,ei.y,66),o(Tn,74,120),i}var Bu=W(0,1,0),Wf=(s,e,t,n)=>{let i=e.clone().sub(s),r=i.length()||1e-4;return new Ye().compose(s.clone().add(e).multiplyScalar(.5),new Bt().setFromUnitVectors(Bu,i.divideScalar(r)),W(t,r,n??t))},ui=(s,e,t,n=0,i=1)=>new Ye().compose(W(s,e,t),new Bt().setFromAxisAngle(Bu,n),W(i,i,i)),vv=()=>{let e=new Sn(1,1,.13).translate(0,0,-.435),t=new Sn(.13,1,1).translate(-.5+.13/2,0,0);for(let n of[e,t])n.setIndex([...n.index.array].filter((i,r)=>r<12||r>=24));return Hf([e,t])},_v=s=>new zs((s?[[.05,0],[.09,.055],[.13,.095],[.045,.12],[.04,.16]]:[[0,0],[.05,0],[.055,.05],[.09,.055],[.128,.085],[.13,.1],[.09,.115],[.045,.12],[.04,.16],[0,.16]]).map(([e,t])=>new Ze(e,t)),s?10:16),$s=class{constructor(e,t){let n=e,i=r=>r;this.B={angle:[i(vv()),n.acero],round:[new Ai(1,1,1,t?8:12,1,t),n.acero],plate:[new Sn(1,1,1),n.acero],disc:[_v(t),n.aislador],block:[new Sn(1,1,1),n.concreto]},this.L={}}put(e,t,n="#ffffff"){let i=(this.L[e]||={})[Math.floor(t.elements[12]/70)]||=[[],[]];i[0].push(t),i[1].push(n)}bar(e,t,n,i){this.put("angle",Wf(e,t,n),i)}rod(e,t,n,i){this.put("round",Wf(e,t,n),i)}box(e,t,n,i,r,a,o,c="plate"){this.put(c,new Ye().compose(W(e,t+r/2,n),new Bt,W(i,r,a)),o)}lattice(e,t,n,i,r=()=>"#ffffff",{plates:a=!0,k:o=!1}={}){let c=([l,u],h)=>W(e.x+(h===0||h===3?-u:u),e.y+l,e.z+(h<2?u:-u));for(let l=0;l<t.length-1;l++){let u=t[l],h=t[l+1],f=r((u[0]+h[0])/2);for(let d=0;d<4;d++){let g=(d+1)%4,v=c(u,d),m=c(h,d),p=c(u,g),x=c(h,g);if(this.bar(v,m,n,f),o){let y=p.clone().add(v).multiplyScalar(.5);this.bar(y,m,i,f),this.bar(y,x,i,f)}else this.bar(v,x,i,f),this.bar(p,m,i,f);if(this.bar(m,x,i,f),a){let y=Math.min(.42,n*2.1),_=x.clone().sub(m).normalize();for(let[M,S]of[[m,1],[x,-1]]){let b=M.clone().addScaledVector(_,S*y*.5);this.put("plate",new Ye().compose(b,new Bt,d%2?W(.025,y,y):W(y,y,.025)),f)}}}}}string(e,t){let n=Math.max(2,Math.round(e.distanceTo(t)/.15)),i=t.clone().sub(e),r=new Bt().setFromUnitVectors(Bu,e.clone().sub(t).normalize());for(let a=0;a<n;a++)this.put("disc",new Ye().compose(e.clone().addScaledVector(i,(a+1)/n),r,W(1,1,1)))}build(e){let t=new He;for(let n in this.L)for(let[i,r]of Object.values(this.L[n])){let[a,o]=this.B[n],c=new pn(a,o,i.length);i.forEach((l,u)=>{c.setMatrixAt(u,l),c.setColorAt(u,t.set(r[u]))}),c.castShadow=!0,c.receiveShadow=n==="block",c.computeBoundingSphere(),e.add(c)}}};function Kc(s){let e=[],t=[],n=[],i=[],r=[],a=[];return{add:(l,u,h=2,f=.02,d=22,g=1)=>{let v=p=>{let x=p/d;return W(st(l.x,u.x,x),st(l.y,u.y,x)-h*4*x*(1-x),st(l.z,u.z,x))},m=e.length/3;for(let p=0;p<=d;p++){let x=v(p),y=v(Math.min(d,p+.5)).sub(v(Math.max(0,p-.5))).normalize();for(let _ of[-1,1])e.push(x.x,x.y,x.z),t.push(y.x,y.y,y.z),n.push(_),i.push(x.x+x.y*.2),r.push(g?f:-f);if(p<d){let _=m+p*2;a.push(_,_+1,_+2,_+1,_+3,_+2)}}},build:l=>{let u=new kt;for(let[f,d,g]of[["position",e,3],["aTan",t,3],["aSide",n,1],["aRun",i,1],["aW",r,1]])u.setAttribute(f,new St(d,g));u.setIndex(a);let h=new ht(u,new Ft({uniforms:s,side:Kt,transparent:!0,depthWrite:!0,vertexShader:`attribute vec3 aTan; attribute float aSide, aRun, aW; uniform vec2 uRes; uniform float uT, uMin; varying float vR, vA, vS, vL;
        void main(){ vec4 p = projectionMatrix * modelViewMatrix * vec4( position, 1. ), q = projectionMatrix * modelViewMatrix * vec4( position + aTan * .2, 1. );
          float w = max( p.w, .05 ); vec2 d = ( q.xy / max( q.w, .05 ) - p.xy / w ) * uRes; d = length( d ) > 1e-5 ? normalize( d ) : vec2( 1., 0. );
          vR = aRun / 88.; vL = step( 0., aW ); float px = abs( aW ) * uRes.y * projectionMatrix[1][1] / w; vA = clamp( px / uMin, .4, 1. ); px = max( px, uMin ) * mix( 1., 2.1, vL );
          p.xy += vec2( -d.y, d.x ) * aSide * px / uRes * w; vS = aSide; gl_Position = p; }`,fragmentShader:`uniform vec3 uWire, uSky, uPulse; uniform float uPower, uT; varying float vR, vA, vS, vL;
        void main(){ float f = fract( vR - uT * .5 ), k = vL * pow( smoothstep( .72, .985, f ), 2.2 ) * ( 1. - smoothstep( .985, 1., f ) ), h = vL * smoothstep( .95, .985, f ) * ( 1. - smoothstep( .992, 1., f ) );
          float wide = mix( 1., 2.1, vL ), s = vS * wide, edge = 1. + k * 1.1, aa = max( fwidth( s ), 1e-4 ), in1 = 1. - smoothstep( edge - aa * .5, edge + aa * .5, abs( s ) ); if( in1 < .01 ) discard;
          vec3 c = mix( uWire, uSky, .35 * smoothstep( -.2, 1., -s ) ); c = mix( c, uPulse * uPower * ( .35 + h * 1.6 ) + vec3( h * k * max( uPower - 1.1, 0. ) * .6 ), clamp( k * 1.4, 0., 1. ) ); gl_FragColor = vec4( c, mix( vA, 1., k ) * in1 ); }`}));return h.frustumCulled=!1,h.renderOrder=2,l.add(h),h}}}function Jc(s){let e=new Map,t=new Map,n=s.clone();return jf(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,a=e.get(i),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function jf(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)jf(s.children[n],e.children[n],t)}var Yc=class extends Ci{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new qu(t)}),this.register(function(t){return new Xu(t)}),this.register(function(t){return new ju(t)}),this.register(function(t){return new nh(t)}),this.register(function(t){return new ih(t)}),this.register(function(t){return new sh(t)}),this.register(function(t){return new Ju(t)}),this.register(function(t){return new Yu(t)}),this.register(function(t){return new Zu(t)}),this.register(function(t){return new $u(t)}),this.register(function(t){return new Wu(t)}),this.register(function(t){return new Qu(t)}),this.register(function(t){return new Ku(t)}),this.register(function(t){return new th(t)}),this.register(function(t){return new eh(t)}),this.register(function(t){return new Gu(t)}),this.register(function(t){return new Zc(t,Rt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Zc(t,Rt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new rh(t)})}load(e,t,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Zi.extractUrlBase(e);a=Zi.resolveURL(l,this.path)}else a=Zi.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Rr(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===$f){try{a[Rt.KHR_BINARY_GLTF]=new ah(e)}catch(h){i&&i(h);return}r=JSON.parse(a[Rt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new fh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case Rt.KHR_MATERIALS_UNLIT:a[h]=new Vu;break;case Rt.KHR_DRACO_MESH_COMPRESSION:a[h]=new oh(r,this.dracoLoader);break;case Rt.KHR_TEXTURE_TRANSFORM:a[h]=new ch;break;case Rt.KHR_MESH_QUANTIZATION:a[h]=new lh;break;default:f.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function yv(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function nn(s,e,t){let n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Rt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Gu=class{constructor(e){this.parser=e,this.name=Rt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new He(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],On);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Ws(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new gs(u),l.distance=h;break;case"spot":l=new Vs(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Fi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},Vu=class{constructor(){this.name=Rt.KHR_MATERIALS_UNLIT}getMaterialType(){return Ti}extendParams(e,t,n){let i=[];e.color=new He(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],On),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,$t))}return Promise.all(i)}},Wu=class{constructor(e){this.parser=e,this.name=Rt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},qu=class{constructor(e){this.parser=e,this.name=Rt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return nn(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ze(r,r)}return Promise.all(i)}},Xu=class{constructor(e){this.parser=e,this.name=Rt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return nn(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},ju=class{constructor(e){this.parser=e,this.name=Rt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return nn(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Ku=class{constructor(e){this.parser=e,this.name=Rt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return nn(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},Ju=class{constructor(e){this.parser=e,this.name=Rt.KHR_MATERIALS_SHEEN}getMaterialType(e){return nn(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new He(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],On)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,$t)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},Yu=class{constructor(e){this.parser=e,this.name=Rt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return nn(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},Zu=class{constructor(e){this.parser=e,this.name=Rt.KHR_MATERIALS_VOLUME}getMaterialType(e){return nn(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new He().setRGB(r[0],r[1],r[2],On),Promise.all(i)}},$u=class{constructor(e){this.parser=e,this.name=Rt.KHR_MATERIALS_IOR}getMaterialType(e){return nn(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Qu=class{constructor(e){this.parser=e,this.name=Rt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return nn(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new He().setRGB(r[0],r[1],r[2],On),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,$t)),Promise.all(i)}},eh=class{constructor(e){this.parser=e,this.name=Rt.EXT_MATERIALS_BUMP}getMaterialType(e){return nn(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},th=class{constructor(e){this.parser=e,this.name=Rt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return nn(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},nh=class{constructor(e){this.parser=e,this.name=Rt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},ih=class{constructor(e){this.parser=e,this.name=Rt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},sh=class{constructor(e){this.parser=e,this.name=Rt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Zc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=i.byteOffset||0,l=i.byteLength||0,u=i.count,h=i.byteStride,f=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,f,i.mode,i.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(d),u,h,f,i.mode,i.filter),d})})}else return null}},rh=class{constructor(e){this.name=Rt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==hi.TRIANGLES&&l.mode!==hi.TRIANGLE_STRIP&&l.mode!==hi.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(u=>(c[l]=u,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,d=[];for(let g of h){let v=new Ye,m=new F,p=new Bt,x=new F(1,1,1),y=new pn(g.geometry,g.material,f);for(let M=0;M<f;M++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,M),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,M),c.SCALE&&x.fromBufferAttribute(c.SCALE,M),y.setMatrixAt(M,v.compose(m,p,x));let _=null;for(let M in c)if(M==="_COLOR_0"){let S=c[M];y.instanceColor=new fn(S.array,S.itemSize,S.normalized)}else if(M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"){if(_===null){let b=y.geometry;_=new kt,_.name=b.name;for(let T in b.attributes)_.setAttribute(T,b.attributes[T]);for(let T in b.morphAttributes)_.morphAttributes[T]=b.morphAttributes[T];b.index!==null&&_.setIndex(b.index),_.morphTargetsRelative=b.morphTargetsRelative;for(let T of b.groups)_.addGroup(T.start,T.count,T.materialIndex);b.boundingBox!==null&&(_.boundingBox=b.boundingBox.clone()),b.boundingSphere!==null&&(_.boundingSphere=b.boundingSphere.clone()),_.drawRange.start=b.drawRange.start,_.drawRange.count=b.drawRange.count,_.userData=Object.assign({},b.userData),y.geometry=_}let S=c[M];_.setAttribute(M,new fn(S.array,S.itemSize,S.normalized))}Zt.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),d.push(y)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},$f="glTF",ka=12,Kf={JSON:1313821514,BIN:5130562},ah=class{constructor(e){this.name=Rt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ka),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==$f)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-ka,r=new DataView(e,ka),a=0;for(;a<i;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===Kf.JSON){let l=new Uint8Array(e,ka+a,o);this.content=n.decode(l)}else if(c===Kf.BIN){let l=ka+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},oh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Rt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let u in a){let h=hh[u]||u.toLowerCase();o[h]=a[u]}for(let u in e.attributes){let h=hh[u]||u.toLowerCase();if(a[u]!==void 0){let f=n.accessors[e.attributes[u]],d=zr[f.componentType];l[h]=d.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){i.decodeDracoFile(u,function(d){for(let g in d.attributes){let v=d.attributes[g],m=c[g];m!==void 0&&(v.normalized=m)}h(d)},o,l,On,f)})})}},ch=class{constructor(){this.name=Rt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},lh=class{constructor(){this.name=Rt.KHR_MESH_QUANTIZATION}},$c=class extends Ri{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,u=i-t,h=(n-t)/u,f=h*h,d=f*h,g=e*l,v=g-l,m=-2*d+3*f,p=d-f,x=1-m,y=p-f+h;for(let _=0;_!==o;_++){let M=a[v+_+o],S=a[v+_+c]*u,b=a[g+_+o],T=a[g+_]*u;r[_]=x*M+y*S+m*b+p*T}return r}},Mv=new Bt,uh=class extends $c{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return Mv.fromArray(r).normalize().toArray(r),r}},hi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},zr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Jf={9728:an,9729:rn,9984:Ko,9985:Lr,9986:Ks,9987:Ln},Yf={33071:si,33648:gr,10497:bi},ku={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},hh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},_s={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Sv={CUBICSPLINE:void 0,LINEAR:Ns,STEP:Fs},zu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function wv(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Pt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ii})),s.DefaultMaterial}function Qs(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Fi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Ev(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],o=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;a.push(f)}if(i){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;o.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;c.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],f=l[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function Tv(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Av(s){let e,t=s.extensions&&s.extensions[Rt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Hu(t.attributes):e=s.indices+":"+Hu(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Hu(s.targets[n]);return e}function Hu(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function dh(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Rv(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Cv=new Ye,fh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new yv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?(this.textureLoader=new Sa(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Ea(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Rr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Qs(r,o,i),Fi(o,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,u]of a.children.entries())r(u,o.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Rt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(Zi.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=ku[i.type],o=zr[i.componentType],c=i.normalized===!0,l=new o(i.count*a);return Promise.resolve(new qt(l,a,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=ku[i.type],l=zr[i.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,v,m;if(d&&d!==h){let p=Math.floor(f/d),x="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,y=t.cache.get(x);y||(v=new l(o,p*d,i.count*d/u),y=new yr(v,d/u),t.cache.add(x,y)),m=new Mr(y,c,f%d/u,g)}else o===null?v=new l(i.count*c):v=new l(o,f,i.count*c),m=new qt(v,c,g);if(i.sparse!==void 0){let p=ku.SCALAR,x=zr[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,M=new x(a[1],y,i.sparse.count*p),S=new l(a[2],_,i.sparse.count*c);o!==null&&(m=new qt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let b=0,T=M.length;b<T;b++){let N=M[b];if(m.setX(N,S[b*c]),c>=2&&m.setY(N,S[b*c+1]),c>=3&&m.setZ(N,S[b*c+2]),c>=4&&m.setW(N,S[b*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let i=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return u.magFilter=Jf[f.magFilter]||rn,u.minFilter=Jf[f.minFilter]||Ln,u.wrapS=Yf[f.wrapS]||bi,u.wrapT=Yf[f.wrapT]||bi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==an&&u.minFilter!==rn,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let a=i.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(d,g){t.parse(f,d,g)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(f){l=!0;let d=new Blob([f],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(c).then(function(f){return new Promise(function(d,g){let v=d;t.isImageBitmapLoader===!0&&(v=function(m){let p=new on(m);p.needsUpdate=!0,d(p)}),t.load(Zi.resolveURL(f,r.path),v,void 0,g)})})}let h=u.then(function(f){return l===!0&&o.revokeObjectURL(c),Fi(f,a),f.userData.mimeType=a.mimeType||Rv(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Rt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Rt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[Rt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Tr,Bn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Er,Bn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Pt}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[Rt.KHR_MATERIALS_UNLIT]){let h=i[Rt.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),l.push(h.extendParams(o,r,t))}else{let h=r.pbrMetallicRoughness||{};if(o.color=new He(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],On),o.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",h.baseColorTexture,$t)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Kt);let u=r.alphaMode||zu.OPAQUE;if(u===zu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===zu.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Ti&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Ze(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==Ti&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Ti){let h=r.emissiveFactor;o.emissive=new He().setRGB(h[0],h[1],h[2],On)}return r.emissiveTexture!==void 0&&a!==Ti&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,$t)),Promise.all(l).then(function(){let h=new a(o);return r.name&&(h.name=r.name),Fi(h,r),t.associations.set(h,{materials:e}),r.extensions&&Qs(i,h,r),h})}createUniqueName(e){let t=Wt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[Rt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Zf(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],u=Av(l),h=i[u];if(h)a.push(h.promise);else{let f;l.extensions&&l.extensions[Rt.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Zf(new kt,l,t),l.mode===hi.TRIANGLE_STRIP?f=f.then(d=>Uu(d,Da)):l.mode===hi.TRIANGLE_FAN&&(f=f.then(d=>Uu(d,Fr))),i[u]={primitive:l,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let u=a[c].material===void 0?wv(this.cache):this.getDependency("material",a[c].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let d=0,g=u.length;d<g;d++){let v=u[d],m=a[d],p,x=l[d];if(m.mode===hi.TRIANGLES||m.mode===hi.TRIANGLE_STRIP||m.mode===hi.TRIANGLE_FAN||m.mode===void 0){let y=r.isSkinnedMesh===!0,_=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");y&&_===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=y&&_?new ua(v,x):new ht(v,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(m.mode===hi.LINES)p=new da(v,x);else if(m.mode===hi.LINE_STRIP)p=new Bs(v,x);else if(m.mode===hi.LINE_LOOP)p=new fa(v,x);else if(m.mode===hi.POINTS)p=new pa(v,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Tv(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Fi(p,r),m.extensions&&Qs(i,p,m),t.assignFinalMaterial(p),h.push(p)}for(let d=0,g=h.length;d<g;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&Qs(i,h[0],r),h[0];let f=new wt;r.extensions&&Qs(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=h.length;d<g;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new tn(Nr.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new In(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Fi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,o=[],c=[];for(let l=0,u=a.length;l<u;l++){let h=a[l];if(h){o.push(h);let f=new Ye;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new ha(o,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],c=[],l=[],u=[];for(let h=0,f=i.channels.length;h<f;h++){let d=i.channels[h],g=i.samplers[d.sampler],v=d.target,m=v.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,x=i.parameters!==void 0?i.parameters[g.output]:g.output;v.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",x)),l.push(g),u.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],g=h[2],v=h[3],m=h[4],p=[];for(let y=0,_=f.length;y<_;y++){let M=f[y],S=d[y],b=g[y],T=v[y],N=m[y];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let C=n._createAnimationTracks(M,S,b,T,N);if(C)for(let A=0;A<C.length;A++)p.push(C[A])}let x=new Gs(r,void 0,p);return Fi(x,i),x})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=i.weights.length;c<l;c++)o.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let l=0,u=o.length;l<u;l++)a.push(n.getDependency("node",o[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Cv)});for(let d=0,g=h.length;d<g;d++)u.add(h[d]);if(u.userData.pivot!==void 0&&h.length>0){let d=u.userData.pivot,g=h[0];u.pivot=new F().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],g.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let u;if(r.isBone===!0?u=new Sr:l.length>1?u=new wt:l.length===1?u=l[0]:u=new Zt,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=a),Fi(u,r),r.extensions&&Qs(n,u,r),r.matrix!==void 0){let h=new Ye;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let h=i.associations.get(u);i.associations.set(u,{...h})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new wt;n.name&&(r.name=i.createUniqueName(n.name)),Fi(r,n),n.extensions&&Qs(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(i.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let u=0,h=c.length;u<h;u++){let f=c[u];f.parent!==null?r.add(Jc(f)):r.add(f)}let l=u=>{let h=new Map;for(let[f,d]of i.associations)(f instanceof Bn||f instanceof on)&&h.set(f,d);return u.traverse(f=>{let d=i.associations.get(f);d!=null&&h.set(f,d)}),h};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let a=[],o=e.name?e.name:e.uuid,c=[];function l(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}_s[r.path]===_s.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let u;switch(_s[r.path]){case _s.weights:u=Ki;break;case _s.rotation:u=Ji;break;case _s.translation:case _s.scale:u=fs;break;default:n.itemSize===1?u=Ki:u=fs;break}let h=i.interpolation!==void 0?Sv[i.interpolation]:Ns,f=this._getArrayFromAccessor(n);for(let d=0,g=c.length;d<g;d++){let v=new u(c[d]+"."+_s[r.path],t.array,f,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),a.push(v)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=dh(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Ji?uh:$c;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Pv(s,e,t){let n=e.attributes,i=new Kn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new F(c[0],c[1],c[2]),new F(l[0],l[1],l[2])),o.normalized){let u=dh(zr[o.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new F,c=new F;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let v=dh(zr[f.componentType]);c.multiplyScalar(v)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;let a=new cn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function Zf(s,e,t){let n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){s.setAttribute(o,c)})}for(let a in n){let o=hh[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return At.workingColorSpace!==On&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${At.workingColorSpace}" not supported.`),Fi(s,e),Pv(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Ev(s,e.targets,t):s})}var Hr=(function(){var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?o(e):o(s),r,a=WebAssembly.instantiate(i,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var x=new Uint8Array(p.length),y=0;y<p.length;++y){var _=p.charCodeAt(y);x[y]=_>96?_-97:_>64?_-39:_+4}for(var M=0,y=0;y<p.length;++y)x[M++]=x[y]<60?n[x[y]]:(x[y]-60)*64+x[++y];return x.buffer.slice(0,M)}function c(p,x,y,_,M,S,b){var T=p.exports.sbrk,N=_+3&-4,C=T(N*M),A=T(S.length),R=new Uint8Array(p.exports.memory.buffer);R.set(S,A);var O=x(C,_,M,A,S.length);if(O==0&&b&&b(C,N,M),y.set(R.subarray(C,C+_*M)),T(C-T(0)),O!=0)throw new Error("Malformed buffer data: "+O)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],f=0;function d(p){var x={object:new Worker(p),pending:0,requests:{}};return x.object.onmessage=function(y){var _=y.data;x.pending-=_.count,x.requests[_.id][_.action](_.value),delete x.requests[_.id]},x}function g(p){for(var x="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),y=new Blob([x],{type:"text/javascript"}),_=URL.createObjectURL(y),M=h.length;M<p;++M)h[M]=d(_);for(var M=p;M<h.length;++M)h[M].object.postMessage({});h.length=p,URL.revokeObjectURL(_)}function v(p,x,y,_,M){for(var S=h[0],b=1;b<h.length;++b)h[b].pending<S.pending&&(S=h[b]);return new Promise(function(T,N){var C=new Uint8Array(y),A=++f;S.pending+=p,S.requests[A]={resolve:T,reject:N},S.object.postMessage({id:A,count:p,size:x,source:C,mode:_,filter:M},[C.buffer])})}function m(p){var x=p.data;self.ready.then(function(y){if(!x.id)return self.close();try{var _=new Uint8Array(x.count*x.size);c(y,y.exports[x.mode],_,x.count,x.size,x.source,y.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:_},[_.buffer])}catch(M){self.postMessage({id:x.id,count:x.count,action:"reject",value:M})}})}return{ready:a,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,x,y,_,M){c(r,r.exports.meshopt_decodeVertexBuffer,p,x,y,_,r.exports[l[M]])},decodeIndexBuffer:function(p,x,y,_){c(r,r.exports.meshopt_decodeIndexBuffer,p,x,y,_)},decodeIndexSequence:function(p,x,y,_){c(r,r.exports.meshopt_decodeIndexSequence,p,x,y,_)},decodeGltfBuffer:function(p,x,y,_,M,S){c(r,r.exports[u[M]],p,x,y,_,r.exports[l[S]])},decodeGltfBufferAsync:function(p,x,y,_,M){return h.length>0?v(p,x,y,u[_],l[M]):a.then(function(){var S=new Uint8Array(p*x);return c(r,r.exports[u[_]],S,p,x,y,r.exports[l[M]]),S})}}})();async function ph(s,e,t=4){for(let n=1;;n++)try{let i=await fetch(s,e);if(!i.ok)throw new Error(`${i.status} ${s}`);return await i.arrayBuffer()}catch(i){if(n===t)throw i;await new Promise(r=>setTimeout(r,350*n*n))}}async function mh(s){let e=new Uint8Array(await ph(s));return e[0]===31&&e[1]===139?new Uint8Array(await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()):e}async function Qf(s){let[e]=await Promise.all([mh(s),Hr.ready]),t=new DataView(e.buffer).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(e.subarray(4,4+t))),i=4+t,r={},a=([c,l])=>e.subarray(i+c,i+c+l),o=(c,l,u,h)=>{let f=new Uint8Array(u*h);return Hr.decodeVertexBuffer(f,u,h,a(l)),new c(f.buffer)};for(let c in n){let{s:l,o:u,e:h,p:f}=n[c],d=l*65535,g=new Ye().makeScale(d,d,d).setPosition(...u);r[c]=f.map(v=>{let m=v.n,p=o(Uint16Array,v.v,m,8),x=new kt,y;if(v.c){let S=new Uint8Array(m*2);for(let b=0;b<m;b++)S[b*2]=p[b*4+3]&255,S[b*2+1]=p[b*4+3]>>8;x.setAttribute("aWin",new qt(S,2,!0))}if(v.u)y=o(Float32Array,v.u,m,8);else{y=new Float32Array(m*2);for(let S=0;S<m;S++){let b=p[S*4]*l+u[0],T=p[S*4+1]*l+u[1],N=p[S*4+2]*l+u[2],C=p[S*4+3];y[S*2]=C?b:-N,y[S*2+1]=C===2?1+N:1-T}}x.setAttribute("position",new qt(p,4,!0)),x.setAttribute("normal",new qt(o(Int8Array,v.k,m,4),4,!0)),x.setAttribute("uv",new qt(y,2));let _=m>65535,M=v.i.map(([S,...b])=>{let T=new Uint8Array(S*(_?4:2));return S&&Hr.decodeIndexBuffer(T,S,_?4:2,a(b)),new qt(new(_?Uint32Array:Uint16Array)(T.buffer),1)});return x.setIndex(M[0]),{geometry:x,matrix:g,material:v.m,levels:M}}),r[c].errors=[0,...h]}return r}function za(s,e,t,n,i){let r=new F,a=-1,o=0,c=()=>{if(a!==i.frame){a=i.frame,o=1/0;for(let u of e)o=Math.min(o,r.copy(u).distanceToSquared(i.eye));o=Math.max(.5,Math.sqrt(o)-t)}return o},l=u=>{let h=c();for(let f=n.length-1;f>0;f--)if(n[f]*i.focal*u/h<i.px)return f;return 0};for(let[u,h]of s){let f=d=>{u.geometry.index=h[Math.min(d,h.length-1)]};u.onBeforeRender=(d,g,v)=>f(l(v===i.mirror?i.mirrorScale:1)),u.onBeforeShadow=()=>f(c()<60?1:2)}}var Ni={x0:405,w:13.2,n:12},Ha=4,Qc=3,di={state:new Float32Array(4),porch:new Float32Array((Ni.n*Ha+1)*4),foco:new Float32Array(Qc*12)},Gr="float townOn( float x, float lit ){ float a = .12 + .36 * clamp( ( x - 400. ) / 170., 0., 1. ) + .09 * fract( x * .1373 ); return smoothstep( a, a + .22, lit ); }",Mi=s=>Number(s).toFixed(3),ep=`uniform vec4 uTown; uniform vec4 uPorch[ ${Ni.n*Ha+1} ]; uniform vec4 uFoco[ ${Qc*3} ]; ${Gr}
  vec4 focus( vec3 p, int i ){ vec4 a = uFoco[ i * 3 ], b = uFoco[ i * 3 + 1 ]; if( a.w <= 0. ) return vec4( 0. ); vec3 L = a.xyz - p; float d = length( L ), w = clamp( 1. - pow( d / 80., 4. ), 0., 1. ); L /= d; return vec4( L, a.w * smoothstep( b.w, uFoco[ i * 3 + 2 ].w, -dot( L, b.xyz ) ) * w * w * pow( max( d, .5 ), -1.8 ) ); }
  bool inTown( vec3 p ){ return uTown.x > .02 && p.x > 326. && p.x < 625. && p.z > -96. && p.z < 46.; }
  vec4 streetLamp( vec3 p, int i ){ float k = floor( ( p.x - ${Mi(Hn.x0)} ) / ${Mi(Hn.step)} ) + float( i ); if( k < 0. || k > ${Mi(Hn.n-1)} || k == ${Mi(Hn.skip)} ) return vec4( 0. ); float x = ${Mi(Hn.x0)} + k * ${Mi(Hn.step)}; vec3 L = vec3( x, ${Mi(Hn.y)}, ${Mi(Hn.z)} ) - p; float d2 = dot( L, L ), w = clamp( 1. - d2 / 1100., 0., 1. ); L /= sqrt( d2 ); return vec4( L, townOn( x, uTown.x ) * uTown.y * smoothstep( .0, .42, L.y ) * w * w / ( d2 + 2. ) ); }
  vec4 porchLamp( vec3 p, int i ){ int k; if( i == 2 ) k = ${Ni.n*Ha}; else { int r = p.z > -21.3 ? 0 : p.z > -41.5 ? 1 : p.z > -64. ? 2 : 3, c = int( floor( ( p.x - ${Mi(Ni.x0+1)} ) / ${Mi(Ni.w)} ) ) + i; if( c < 0 || c > ${Ni.n-1} ) return vec4( 0. ); k = r * ${Ni.n} + c; } vec4 q = uPorch[ k ]; if( q.w < .5 ) return vec4( 0. ); vec3 L = vec3( q.x, ${Mi(Ue+2.5)}, q.y ) - p; float d2 = dot( L, L ), w = clamp( 1. - d2 / 90., 0., 1. ); L /= sqrt( d2 ); return vec4( L, townOn( q.z + 4., uTown.x ) * uTown.z * w * w / ( d2 + .7 ) ); }
  const vec3 LAMP = vec3( 1., .76, .50 ), PORCH = vec3( 1., .66, .36 );`,tp=ep+` vec3 townLight( vec3 p ){ vec3 c = vec3( 0. ); if( uTown.w > .5 ) for( int i = 0; i < ${Qc}; i ++ ) c += uFoco[ i * 3 + 2 ].rgb * focus( p, i ).w * .6; if( ! inTown( p ) ) return c; for( int i = 0; i < 2; i ++ ) c += LAMP * streetLamp( p, i ).w; for( int i = 0; i < 2; i ++ ) c += PORCH * porchLamp( p, i ).w; return c; }`,el={uTown:{value:di.state},uPorch:{value:di.porch},uFoco:{value:di.foco}};Object.assign($n.physical.uniforms,el);Object.assign($n.standard.uniforms,el);vt.lights_physical_pars_fragment+=`
`+ep;{let s=vt.lights_fragment_begin,e=s.indexOf("#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )"),t=s.indexOf("RE_Direct( directLight,",e);e>0&&t>0&&(vt.lights_fragment_begin=s.slice(0,t)+"if ( directLight.visible ) "+s.slice(t))}vt.lights_fragment_end=`
  #ifdef RE_Direct
  { vec3 wp = cameraPosition + ( vec4( - vViewPosition, 0. ) * viewMatrix ).xyz; bool near = inTown( wp ); if( near || uTown.w > .5 ) for( int i = 0; i < ${5+Qc}; i ++ ){ vec4 q = i > 4 ? focus( wp, i - 5 ) : ! near ? vec4( 0. ) : i < 2 ? streetLamp( wp, i ) : porchLamp( wp, i - 2 ); if( q.w < .0004 ) continue;
      directLight.color = ( i > 4 ? uFoco[ ( i - 5 ) * 3 + 2 ].rgb : i < 2 ? LAMP : PORCH ) * q.w; directLight.direction = normalize( ( viewMatrix * vec4( q.xyz, 0. ) ).xyz ); directLight.visible = true; RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight ); } }
  #endif
`+vt.lights_fragment_end;var gh=new URL("../3d/",import.meta.url).href;function np(s,e,t=()=>{}){let n=(x,y)=>ph(x,y).then(_=>createImageBitmap(new Blob([_],{type:"image/avif"}),{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"})),i=new Yc().setMeshoptDecoder(Hr),r=Math.min(e.lite?4:8,s.capabilities.getMaxAnisotropy()),a=e.lite?"m/":"tex/",o={},c=[],l=[],u=0,h=0,f=x=>(h++,x.then(y=>(t(++u/h),y))),d=(x,y,_=!0)=>{let M=o[x]=new on,S=/^(zinc|teja|asfalto|acera)_/.test(x);y&&(M.colorSpace=$t),_&&(M.wrapS=M.wrapT=bi),M.anisotropy=r;let b=n(gh+a+x+".avif",S?{priority:"low"}:{}).then(T=>{M.image=T,M.needsUpdate=!0});S?l.push(b):c.push(f(b))},g=f(Qf(gh+"kit.bin")),v=f(mh(gh+"obreros.bin").then(x=>i.parseAsync(x.buffer,"")));for(let x of["zacate","monte","tierra","grava","concreto","repello","bloque","madera","asfalto","zinc","teja","acera"])for(let y of["d","n","a"])!(y==="a"&&["zacate","monte","tierra","grava"].includes(x))&&!(y==="n"&&x==="monte")&&d(x+"_"+y,y==="d");for(let x of["pintura_a","pintura_n","acero_a","ruido"])d(x,!1);d("acero_d",!0);for(let x of["jacaranda","arbol","mango","laurel","guanacaste","ocote"])d("p_"+x,!0,!1),d("p_"+x+"_n",!1,!1);d("p_follaje",!0,!1),d("corteza_d",!0),d("corteza_n",!1),d("nubes",!1,!1);let m=Promise.all(l),p=x=>(x.catch(()=>{}),x);return{T:o,kit:p(g),men:p(v),early:p(Promise.all(c)),late:p(m)}}async function xh(s,e,t){let n=performance.now();for(let i in e)!e[i].image||e[i].userData.up||(e[i].userData.up=!0,s.initTexture(e[i]),performance.now()-n>9&&(await t(),n=performance.now()))}var ip=s=>{for(let e in s)s[e].source.data?.close?.()};function sp(s,e){let t=(d,g)=>{let v=d.clone();return v.repeat.set(1/g,1/g),v},n={},i=(d,g)=>n[d]=new Pt(g),r=(d,g,v,m={})=>{let p=t(s[g+"_a"],v);return i(d,{map:t(s[g+"_d"],v),normalMap:t(s[g+"_n"],v),roughnessMap:p,aoMap:p,roughness:1,metalness:0,...m})},a=t(s.pintura_a,1.6),o=t(s.pintura_n,.5),c=(d,g,v=.55,m={})=>i(d,{color:g,roughness:v*1.7,roughnessMap:a,normalMap:o,normalScale:new Ze(.12,.12),...m}),l=(d,g,v,m=0,p={})=>i(d,{color:g,roughness:v,metalness:m,...p});i("corteza",{map:s.corteza_d,normalMap:s.corteza_n,roughness:.95,color:new He(1.3,1.12,.95)}),i("follaje",{map:s.p_follaje,alphaTest:.42,alphaToCoverage:!0,side:Kt,roughness:.72,envMapIntensity:.7,color:new He(2.1,2.2,1.75)}),n.follaje.onBeforeCompile=d=>{Object.assign(d.uniforms,{uT:e.t,uSunW:e.sunDir,uSunC:e.sunCol}),d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aWin; varying vec2 vC; varying vec3 vWn; uniform float uT; uniform vec3 uSunW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vC = aWin; vWn = normal;
      #ifdef USE_INSTANCING
      vWn = normalize( mat3( instanceMatrix ) * normal ); { float a = uT * 1.5 + aWin.y * 6.28 + instanceMatrix[3].x; transformed += vec3( sin( a ), sin( a * 1.7 ) * .5, cos( a * .8 ) ) * .035 * uv.y / length( instanceMatrix[0].xyz ); }
      #endif`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
worldPosition.xyz += uSunW * 2.2;`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vC; varying vec3 vWn; uniform vec3 uSunW, uSunC;`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb *= mix( vec3( .84, .95, .9 ), vec3( 1.18, 1.06, .82 ), vC.y );`).replace("#include <normal_fragment_begin>","vec3 normal = normalize( vNormal ); vec3 nonPerturbedNormal = normal;").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
{ float back = max( dot( -normalize( vWn ), uSunW ), 0. ); reflectedLight.directDiffuse *= .5 + .5 * vC.x; reflectedLight.directDiffuse += diffuseColor.rgb * uSunC * ( .4 + .6 * vC.x ) * ( .07 + .15 * back ); reflectedLight.indirectDiffuse *= .85 + .45 * vC.x; }`)},i("carro",{color:"#ffffff",roughness:.24,metalness:.15,envMapIntensity:1.25}),i("acero",{color:"#c3c9cd",map:t(s.acero_d,.34),roughnessMap:t(s.acero_a,.34),roughness:1,metalness:.78}),c("pintura","#9ea8ab",.52),c("blanco","#e4e7e8",.45),c("amarillo","#e09a10",.4),c("azul","#0b1e66",.4),c("naranja","#c8401a",.5),c("cartel","#e8ebee",.6),l("negro","#15171b",.55,.15),l("goma","#141416",.88),l("cromo","#dfe3e6",.16,1),l("plastico","#23272d",.5),l("polimero","#77858f",.5),l("ceramica","#4a2015",.14,0,{envMapIntensity:1.3}),l("cobre","#b8693c",.38,.95),l("rojo","#a50e0e",.3),l("varilla","#6b3a22",.75,.5),l("vidrio","#0a0f14",.08),l("cortina","#d8cfb8",.9),r("concreto","concreto",2.6,{color:new He(1.5,1.47,1.4)}),r("bloque","bloque",1.2,{color:"#cfcac0"}),r("repello","repello",2.4,{color:"#ffffff",normalScale:new Ze(.8,.8)}),r("teja","teja",2.1),r("madera","madera",1.4,{color:"#e2c4a0"}),r("zinc","zinc",1.5,{metalness:.55,color:"#dfe5ea"}),i("tierra",{map:t(s.tierra_d,2.4),normalMap:t(s.tierra_n,2.4),roughness:.96}),i("aislador",{color:"#5f8f86",roughness:.08,metalness:.05,envMapIntensity:1.6}),l("aluminio","#c4cacf",.36,.88,{envMapIntensity:1.15}),l("luz","#fff4dd",.4,0,{emissive:"#ffd9a0",emissiveIntensity:0}),n.luz.onBeforeCompile=d=>{d.uniforms.uLit=e.lit,d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
varying float vOn; uniform float uLit; `+Gr).replace("#include <begin_vertex>",`#include <begin_vertex>
      vOn = smoothstep( .3, .5, uLit );
      #ifdef USE_INSTANCING
      vOn = townOn( instanceMatrix[3].x, uLit );
      #endif`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
varying float vOn;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance *= vOn;`)},n.cristal=new wn({color:"#dfeaf5",roughness:.03,metalness:0,transparent:!0,opacity:.2,envMapIntensity:2.4,clearcoat:1,clearcoatRoughness:.03,depthWrite:!1});let u=(d,g,v)=>{let m=document.createElement("canvas");m.width=d,m.height=g,v(m.getContext("2d"));let p=new ks(m);return p.flipY=!1,p.anisotropy=8,p.colorSpace=$t,p},h="M36 0H11C5 0 0 4 0 8V24H36V18H8.200V15.600H36V9H8.200C8.400 7.600 10.500 6.200 14 6.200H36ZM37.300 9H39.500C45 9 48 11.600 51 14.900V9H55V21H51C47.500 17.800 45 14.200 41 13.900V21H37.300ZM74.700 9H62.500C59.200 9 57 11.500 57 14V21H74.700V18H61V16.300H74.700V14H61.300C61.600 12.800 62.600 12 64 12H74.700ZM76.900 9H94.600V13C94.600 16 93 17.900 90.300 17.900L92.900 21H88.300L85.800 17.900H81.900V15H89C90.200 15 90.700 14.200 90.700 13.300V12H80.500V21H76.900ZM114 9H102C98.500 9 96 11.200 96 14V21H114V14H110V18H100.300V15C100.300 13 101.500 12 103.500 12H114ZM116 9H119.800V12C119.800 13.300 120.600 13.900 122 13.900H127.500C129 13.900 130 13.300 130 12V9H133.800V13.500C133.800 15.400 132.300 16.900 130 16.900H126.700V21H123V16.900H120C117.500 16.900 116 15.300 116 13.500ZM123 7.800H126V11H123Z";n.logo=new Pt({map:u(1024,192,d=>{d.scale(1024/133.8,192/24),d.fillStyle="#0b1e66",d.fill(new Path2D(h))}),transparent:!0,roughness:.5,polygonOffset:!0,polygonOffsetFactor:-2,depthWrite:!1}),n.logoB=n.logo.clone(),n.logoB.map=u(1024,192,d=>{d.scale(1024/133.8,192/24),d.fillStyle="#ffffff",d.fill(new Path2D(h))});let f=u(256,256,d=>{d.strokeStyle="#c9ced2",d.lineWidth=9;for(let g=-4;g<8;g++)d.beginPath(),d.moveTo(g*64,0),d.lineTo(g*64+256,256),d.moveTo(g*64+256,0),d.lineTo(g*64,256),d.stroke()});return f.wrapS=f.wrapT=bi,f.repeat.set(.5,.5),n.parabrisas=new Pt({color:"#0b1217",roughness:.05,metalness:0,envMapIntensity:1.7}),n.aviso=new Pt({roughness:.5,map:u(768,560,d=>{d.fillStyle="#f2b90c",d.fillRect(0,0,768,560),d.strokeStyle="#14161a",d.lineWidth=16,d.strokeRect(20,20,728,520),d.fillStyle="#14161a",d.beginPath(),d.moveTo(384,60),d.lineTo(560,340),d.lineTo(208,340),d.closePath(),d.fill(),d.fillStyle="#f2b90c",d.beginPath(),d.moveTo(384,104),d.lineTo(524,320),d.lineTo(244,320),d.closePath(),d.fill(),d.fillStyle="#14161a",d.beginPath(),d.moveTo(400,150),d.lineTo(344,236),d.lineTo(380,236),d.lineTo(362,306),d.lineTo(424,214),d.lineTo(388,214),d.closePath(),d.fill(),d.textAlign="center",d.font="700 74px Saira, sans-serif",d.fillText("PELIGRO",384,430),d.font="600 42px Saira, sans-serif",d.fillText("RIESGO EL\xC9CTRICO",384,492)})}),n.rotulo=new Pt({roughness:.5,transparent:!0,polygonOffset:!0,polygonOffsetFactor:-2,map:u(768,100,d=>{d.fillStyle="#ffffff",d.textAlign="center",d.font="700 74px Saira, sans-serif",d.fillText("PULPER\xCDA",384,78)})}),n.placa=new Pt({roughness:.4,metalness:.3,map:u(512,300,d=>{d.fillStyle="#d6dade",d.fillRect(0,0,512,300),d.strokeStyle="#0b1e66",d.lineWidth=8,d.strokeRect(12,12,488,276),d.fillStyle="#0b1e66",d.font="700 44px Saira, sans-serif",d.fillText("SERVICIO 240 V",36,78),d.font="500 34px Saira, sans-serif",d.fillText("Monof\xE1sico, 3 hilos",36,132),d.fillText("200 A, NEMA 3R",36,180),d.fillText("N.\xBA 9724-0293",36,236)})}),n.malla=new Pt({map:f,transparent:!0,side:Kt,roughness:.5,metalness:.6,depthWrite:!1}),n.ventana=new Pt({color:"#0a1016",roughness:.07,metalness:0,envMapIntensity:1.5}),n.ventana.onBeforeCompile=d=>{d.uniforms.uLit=e.lit,d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aWin; varying vec2 vWin; varying vec2 vU; varying float vOn; uniform float uLit; `+Gr).replace("#include <begin_vertex>",`#include <begin_vertex>
      vU = uv; vWin = aWin; vOn = 0.;
      #ifdef USE_INSTANCING
      { float h = fract( sin( dot( instanceMatrix[3].xz, vec2( 12.7, 41.3 ) ) ) * 4375.5 ); vWin.x = fract( aWin.x + h ); vWin.y = fract( aWin.y + h * 1.7 ); vOn = townOn( instanceMatrix[3].x, uLit - vWin.x * .16 ); }      // cada casa enciende sus cuartos uno tras otro
      #endif`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vWin; varying vec2 vU; varying float vOn;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      { float on = vOn * step( vWin.x, .66 ), gap = .12 + vWin.y * .5, x = abs( vU.x - .5 ) * 2.; float fold = .72 + .28 * sin( vU.x * 74. + vWin.y * 9. ), cur = smoothstep( gap, gap + .04, x );
        vec3 warm = mix( vec3( 1., .47, .14 ), vec3( 1., .66, .32 ), vWin.y ); warm = mix( warm, vec3( .62, .78, 1. ), step( .9, vWin.y ) ); float lamp = .45 + .9 * exp( -length( vec2( ( vU.x - .5 ) * 1.4, vU.y - .92 ) ) * 2.6 ); vec3 room = warm * lamp * ( .5 + .5 * step( .34, vU.y + .1 * sin( vU.x * 9. + vWin.y * 20. ) ) );
        totalEmissiveRadiance += mix( room * 1.5, warm * fold * lamp * .95, cur ) * on * 1.05; diffuseColor.rgb = mix( diffuseColor.rgb, vec3( .42, .4, .36 ) * fold, cur * .30 ); }`)},n}var vh="uniform sampler2D tN;",rp="smoothstep( .84, .95, dot( uSunW, vec3( -.8297, .5531, .0790 ) ) )";function ap(s,e){let n=((i,r,a,o,c)=>1-ft(0,c,Math.max(i-s,s-r,a-e,e-o,0)))(562,608,-36,-2,12);for(let i of[66,123,180,237,292])n=Math.max(n,.85*(1-ft(5,15,Math.hypot(s-i,e+5))));if(n=Math.max(n,.9*(1-ft(13,20,Math.abs(s-vs(e))))*(1-ft(-100,-190,e))),s>596&&s<674&&e>-32&&e<20)for(let i of Lv)n=Math.max(n,.95*(1-ft(2.2,5.5,Math.hypot(s-i.x,e-i.z))));return n=Math.max(n,.8*(1-ft(1.6,3.4,Ou(s,e)))),Math.max(n,.9*(1-ft(11,19,Math.hypot(s-ei.x,e-ei.z))),.5*(1-ft(0,14,Math.abs(e-7.5)-3))*ft(300,330,s)*(1-ft(606,625,s)))}var bh=(s,e)=>ts(s/52,e/52)-st(.52,.04,ft(-46,-140,e)),Iv=s=>{let e=st(604,ei.x+1,s),t=st(6,ei.z+10,Math.pow(s,1.4))+Math.sin(s*6.3)*6;return W(e,0,t)},Lv=[...Array(21)].map((s,e)=>Iv(e/20)),tl=W(-.84,.56,.08).normalize();async function op(s,e,t,n){let i=new wt,r,a;{let G=t.low?7.5:t.lite?6:4,q=Math.round(1400/G),H=Math.round(780/G),ae=new Xt(1400,780,q,H).rotateX(-Math.PI/2).translate(680/2,0,-420/2),K=ae.attributes.position,j=new Float32Array(K.count*4);for(let U=0;U<K.count;U++){U%9e3===8999&&await n();let $=K.getX(U),pe=K.getZ(U);K.setY(U,Gn($,pe)),j[U*4]=ap($,pe),j[U*4+3]=pe<-34?Math.max(ft(-.1,.1,bh($,pe)),ft(26,40,K.getY(U))*ft(-100,-130,pe))*ft(-40,-62,pe):0,j[U*4+1]=Math.max(1-ft(-1,3,Math.max(Math.abs($+1)-34,Math.abs(pe+1.5)-23.5)),1-ft(-1,3,Math.max(Math.abs($-327)-15.5,Math.abs(pe-4)-15.5)),1-ft(9,12,Math.max(Math.abs($-ei.x),Math.abs(pe-ei.z)))),j[U*4+2]=ft(70,190,-pe)}ae.setAttribute("aS",new qt(j,4)),ae.computeVertexNormals();let Z=K.array,Le=ae.attributes.normal.array,Xe=q+1,ne=new Float32Array(K.count),Pe=tl.x,ue=tl.z,Se=Math.hypot(Pe,ue),be=tl.y/Se;await n();for(let U=0;U<=H;U++)for(let $=0;$<=q;$++){let pe=U*Xe+$,Ae=Z[pe*3+1]+1.5,oe=1;if(-600+U*G<-30)for(let Be=G*1.5;Be<260;Be*=1.16){let Ge=Math.round($+Pe/Se*Be/G),lt=Math.round(U+ue/Se*Be/G);if(Ge<0||lt<0||Ge>q||lt>H||(oe=Math.min(oe,1-(Z[(lt*Xe+Ge)*3+1]-Ae-be*Be)/(2+Be*.1)),oe<=0))break}let Ee=Le[pe*3]*Pe+Le[pe*3+1]*tl.y+Le[pe*3+2]*ue;ne[pe]=Yt(oe)*ft(-.05,.62,Ee)}ae.setAttribute("aV",new qt(ne,1));let Ne=(U,$,pe,Ae,oe)=>{let Ee=Yt((U- -360)/G,0,q-.001),Be=Yt(($- -600)/G,0,H-.001),Ge=Math.floor(Ee),lt=Math.floor(Be),xt=Ee-Ge,Nt=Be-lt,k=(It,yt)=>pe[(It*Xe+yt)*Ae+oe];return st(st(k(lt,Ge),k(lt,Ge+1),xt),st(k(lt+1,Ge),k(lt+1,Ge+1),xt),Nt)};r=(U,$)=>Ne(U,$,Z,3,1),a=(U,$)=>Ne(U,$,ne,1,0);let V=new Pt({roughness:1,metalness:0});V.onBeforeCompile=U=>{Object.assign(U.uniforms,{gD:{value:s.zacate_d},gN:{value:s.zacate_n},mD:{value:s.monte_d},tD:{value:s.tierra_d},tNn:{value:s.tierra_n},rD:{value:s.grava_d},rN:{value:s.grava_n},tN:{value:s.ruido},uSunW:e.sunDir}),U.vertexShader=U.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aS; attribute float aV; varying vec4 vS; varying vec3 vW, vNW; varying float vV;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vS = aS; vW = position; vNW = normal; vV = aV;`),U.fragmentShader=U.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vS; varying vec3 vW, vNW; varying float vV; uniform vec3 uSunW; uniform sampler2D gD, gN, mD, tD, tNn, rD, rN; ${vh} vec3 gBump; float gRough;`).replace("#include <map_fragment>",`{ vec2 p = vW.xz; float far = smoothstep( 30., 190., vViewPosition.z ); vec3 n1 = texture2D( tN, p * .0041 ).rgb, n2 = texture2D( tN, p * .031 ).rgb, n3 = texture2D( tN, p * .19 ).rgb; float br = n2.r * .6 + n3.g * .4 - .5;
          vec3 g = ${t.lite?"texture2D( gD, p * .21 ).rgb":"mix( texture2D( gD, p * .34 ).rgb, texture2D( gD, p * .071 + .3 ).rgb, .35 + .4 * far )"}; float lum = dot( g, vec3( .33 ) ); g = mix( vec3( lum ), g, .55 ) * mix( vec3( .60, .98, .28 ), vec3( 1.02, 1.12, .42 ), smoothstep( .38, .68, n1.g * .6 + n2.b * .4 ) ) * ( .78 + .5 * n2.g );
          vec3 mo = texture2D( mD, p * .021 ).rgb * vec3( .27, .50, .19 ) * ( .55 + .8 * n1.b ); g = mix( g, mo, clamp( vS.z * 1.1 + smoothstep( .72, .5, vNW.y ), 0., 1. ) * .85 );
          float d = smoothstep( .36, .62, vS.x + br * .75 ), r = smoothstep( .42, .56, vS.y + br * .35 ), rock = smoothstep( .70, .56, vNW.y + br * .25 );
          vec3 so = ${t.lite?"texture2D( tD, p * .2 ).rgb":"mix( texture2D( tD, p * .29 ).rgb, texture2D( tD, p * .063 ).rgb, .4 )"} * vec3( 1.12, 1.22, 1.05 ); so = mix( so, so * vec3( .52, .47, .44 ), smoothstep( .7, -.4, vW.y ) ); vec3 gr = ${t.lite?"texture2D( rD, p * .36 ).rgb":"mix( texture2D( rD, p * .42 ).rgb, texture2D( rD, p * .09 ).rgb, .3 )"} * vec3( .86, .87, .88 );
          vec3 c = mix( g, so, max( d, rock * .8 * ( 1. - vS.z ) ) ); c = mix( c, gr, r ); c = mix( c, vec3( .040, .072, .020 ) * ( .6 + .9 * n2.g ), vS.w * .82 ); diffuseColor.rgb = c;
          vec3 a = ${t.lite?"vec3( 0., 0., 1. )":"texture2D( gN, p * .34 ).rgb * 2. - 1."}, b = texture2D( tNn, p * .29 ).rgb * 2. - 1., e = texture2D( rN, p * .42 ).rgb * 2. - 1.; gBump = mix( mix( a, b, d ), e, r ) * ( 1. - far * .7 ); gRough = mix( .95, .86, r ); }`).replace("#include <lights_fragment_end>",`reflectedLight.directDiffuse *= mix( 1., .25 + .75 * vV, ${rp} * smoothstep( 60., 190., vViewPosition.z ) );
#include <lights_fragment_end>`).replace("#include <roughnessmap_fragment>","float roughnessFactor = gRough;").replace("#include <normal_fragment_maps>","normal = normalize( normal + ( viewMatrix * vec4( gBump.x, 0., -gBump.y, 0. ) ).xyz * .95 );")};let z=ae.index.array,fe=Math.ceil(q/7);for(let U=0;U<q;U+=fe){let $=Math.min(q,U+fe),pe=new Uint32Array(($-U)*H*6),Ae=0;for(let lt=0;lt<H;lt++){let xt=(lt*q+U)*6;pe.set(z.subarray?z.subarray(xt,xt+($-U)*6):z.slice(xt,xt+($-U)*6),Ae),Ae+=($-U)*6}let oe=new kt;for(let lt in ae.attributes)oe.setAttribute(lt,ae.attributes[lt]);oe.setIndex(new qt(pe,1));let Ee=-360+U*G,Be=-360+$*G;oe.boundingSphere=new cn(W((Ee+Be)/2,60,-420/2),Math.hypot((Be-Ee)/2,110,780/2));let Ge=new ht(oe,V);Ge.receiveShadow=!0,Ge.castShadow=!t.lite,Ge.userData.noMirror=!0,Ge.layers.enable(3),i.add(Ge)}}{let A=new Xt(130,380,1,1).rotateX(-Math.PI/2).translate(150,Xc,-10),R=new Pt({color:"#16302a",roughness:.05,metalness:0});R.onBeforeCompile=L=>{Object.assign(L.uniforms,e.mirror,{tN:{value:s.ruido},uT:e.t}),L.vertexShader=L.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW = position;`),L.fragmentShader=L.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; uniform float uT, uMirror; uniform sampler2D tMirror; uniform mat4 uMM; ${vh} vec2 rip( vec2 p ){ vec2 e = vec2( .35, 0. ); float a = 0.; vec2 g = vec2( 0. ); for( int i = 0; i < 2; i ++ ){ float f = i == 0 ? .034 : .11, s = i == 0 ? .9 : .5; vec2 o = vec2( uT * .012, uT * .02 ) * ( i == 0 ? 1. : -1.3 ); float c = texture2D( tN, p * f + o ).g; g += vec2( texture2D( tN, ( p + e.xy ) * f + o ).g - c, texture2D( tN, ( p + e.yx ) * f + o ).g - c ) * s; } return g; }`).replace("#include <normal_fragment_maps>","vec2 rp = rip( vW.xz ); normal = normalize( ( viewMatrix * vec4( -rp.x * .5, 1., -rp.y * .5, 0. ) ).xyz );").replace("#include <opaque_fragment>",`{ vec4 k = uMM * vec4( vW, 1. ); float D = length( vViewPosition ); vec2 u = k.xy / k.w + rp * vec2( .035, .11 ) * clamp( 26. / D, .15, 1. ); vec3 R = textureLod( tMirror, clamp( u, .002, .998 ), .6 ).rgb; vec3 up = normalize( ( viewMatrix * vec4( 0., 1., 0., 0. ) ).xyz ); float F = .22 + .78 * pow( 1. - clamp( dot( up, normalize( vViewPosition ) ), 0., 1. ), 3. ); outgoingLight = mix( outgoingLight, R * vec3( .90, .96, .95 ), F * uMirror ); }
#include <opaque_fragment>`)};let O=new ht(A,R);O.receiveShadow=!0,O.name="agua",e.reflective.push(O),i.add(O)}let o=(A,R,O,L,{shadow:G=!0,cheap:q=!1,sway:H=.02,tint:ae="#ffffff",layer:K=0,cut:j=.5,up:Z=.45}={})=>{let Le=L.length;if(!Le)return;let Xe=new Pi,ne=new Xt(1,1).translate(0,.5,0);Xe.index=ne.index,Xe.setAttribute("position",ne.attributes.position),Xe.setAttribute("uv",ne.attributes.uv),Xe.setAttribute("normal",ne.attributes.normal);let Pe=new Float32Array(Le*4),ue=new Float32Array(Le*4);L.forEach(([U,$,pe,Ae,oe,Ee,Be],Ge)=>{Pe.set([U,$,pe,R*Ae],Ge*4),ue.set([oe,Ee??1,Be??0,pe<-34?a(U,pe):1],Ge*4)}),Xe.setAttribute("aP",new fn(Pe,4)),Xe.setAttribute("aR",new fn(ue,4)),Xe.instanceCount=Le;let Se={uT:e.t,uSunW:e.sunDir,uSunC:e.sunCol,tN:{value:s.ruido},tNor:{value:s[`p_${A}_n`]}},be=(U,$)=>U.replace("#include <common>",`#include <common>
attribute vec4 aP, aR; uniform float uT; uniform vec3 uSunW; varying vec2 vA, vB; varying float vMix, vTone, vHue, vSun; varying vec3 vRi, vFw; varying vec2 vL;`).replace("#include <begin_vertex>",`vec3 F = ${$?"vec3( viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2] )":"cameraPosition - aP.xyz"}; F.y = 0.; F = normalize( F + vec3( 1e-5, 0., 0. ) ); vec3 Ri = normalize( cross( vec3( 0., 1., 0. ), F ) ); vRi = Ri; vFw = F; vL = position.xy; vTone = aR.y; vHue = aR.z; vSun = mix( 1., .22 + .78 * aR.w, ${rp} );
        float w = sin( uT * 1.3 + aP.x * .7 + aP.z * .5 ) * .6 + sin( uT * 2.9 + aP.x * 1.9 ) * .4; vec3 transformed = aP.xyz + Ri * ( position.x + w * ${H.toFixed(3)} * position.y * position.y ) * aP.w + vec3( 0., position.y * aP.w, 0. );
        ${O>1?"float az = mod( ( atan( -F.z, F.x ) - aR.x ) / 1.5707963 + 8., 4. ), k0 = floor( az ), k1 = mod( k0 + 1., 4. ); vMix = smoothstep( .12, .88, az - k0 ); vA = vec2( ( mod( k0, 2. ) + uv.x ) * .5, 1. - ( floor( k0 / 2. ) + 1. - uv.y ) * .5 ); vB = vec2( ( mod( k1, 2. ) + uv.x ) * .5, 1. - ( floor( k1 / 2. ) + 1. - uv.y ) * .5 );":"vMix = 0.; vA = vB = vec2( aR.x > 3.14 ? uv.x : 1. - uv.x, uv.y );"}`),Ne="float nz = smoothstep( .30, .70, texture2D( tN, vL * vec2( .85, .85 ) + vTone * 7.3 ).g ), sel = smoothstep( nz - .05, nz + .05, vMix * 1.12 - .06 ); vec2 tz = vec2( textureSize( map, 0 ) ), dA = dFdx( vA * tz ), dB = dFdy( vA * tz ); float mp = max( 0., .5 * log2( max( dot( dA, dA ), dot( dB, dB ) ) ) ); vec4 pc = mix( texture2D( map, vA ), texture2D( map, vB ), sel ); pc.a = min( 1., pc.a * ( 1. + .20 * mp ) );",V=U=>{U.castShadow=!0;let $=new Ar({map:s["p_"+A],alphaTest:.5,side:Kt});$.onBeforeCompile=pe=>{Object.assign(pe.uniforms,Se),pe.vertexShader=be(pe.vertexShader,!0),pe.fragmentShader=pe.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vA, vB, vL; varying float vMix, vTone; uniform sampler2D tN;`).replace("#include <map_fragment>",`${Ne} diffuseColor *= pc;`)},U.customDepthMaterial=$};if(q){let U=new Ft({uniforms:{...Se,...el,map:{value:s["p_"+A]},uAmb:e.amb,uTint:{value:new He(...ae)}},alphaToCoverage:t.msaa>0,vertexShader:be(`#include <common>
varying vec3 vTown; ${tp}
void main(){
#include <begin_vertex>
vTown = townLight( vec3( aP.x, aP.y + position.y * aP.w, aP.z ) ); gl_Position = projectionMatrix * viewMatrix * vec4( transformed, 1. ); }`,!1),fragmentShader:`varying vec2 vA, vB; varying float vMix, vTone, vHue, vSun; varying vec3 vRi, vFw, vTown; varying vec2 vL; uniform sampler2D map, tNor, tN; uniform vec3 uSunW, uSunC, uAmb, uTint;
          void main(){ ${Ne} vec4 c = pc; float a = clamp( ( c.a - .42 ) / max( fwidth( c.a ), .10 ) + .5, 0., 1. ); if( a < .06 ) discard; vec3 tn = texture2D( tNor, sel < .5 ? vA : vB ).xyz * 2. - 1., n = normalize( vRi * ( tn.x * .75 + vL.x * 1.9 ) + vec3( 0., tn.y * .7 + ( vL.y - .42 ) * 1.7, 0. ) + vFw * ( tn.z * .45 + .12 ) );
            vec3 al = c.rgb * uTint * vTone * mix( vec3( .9, 1.03, .92 ), vec3( 1.14, 1.02, .66 ), vHue ); float d = max( dot( n, uSunW ), 0. ), ao = mix( .30, 1., smoothstep( .12, .80, vL.y ) ) * ( .62 + .38 * tn.z ); d = smoothstep( .02, .95, d ) * mix( .40, 1., ao ) * vSun; gl_FragColor = vec4( al * ( uSunC * ( d * .44 + .012 * vSun ) + uAmb * ao * ( .46 + .30 * n.y ) + uSunC * vSun * ao * .055 * pow( max( dot( -vFw, uSunW ), 0. ), 2. ) + vTown * ao * .30 ), a ); }`});U.map=s["p_"+A],U.alphaTest=.5;let $=new ht(Xe,U);return $.frustumCulled=!1,$.userData.noMirror=!0,$.layers.enable(3),G&&V($),i.add($),$}let z=new Pt({map:s["p_"+A],roughness:.82,metalness:0,alphaTest:j,alphaToCoverage:t.msaa>0,color:new He(...Array.isArray(ae)?ae:[1,1,1]),envMapIntensity:.75});z.onBeforeCompile=U=>{Object.assign(U.uniforms,Se),U.vertexShader=be(U.vertexShader,!1).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
worldPosition.xyz = vec3( aP.x, aP.y + position.y * aP.w, aP.z ) + uSunW * aP.w * .42;`),U.fragmentShader=U.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vA, vB; varying float vMix, vTone, vHue, vSun; varying vec3 vRi, vFw; varying vec2 vL; uniform sampler2D tNor, tN; uniform vec3 uSunW, uSunC; float gAo;`).replace("#include <map_fragment>",`${Ne} diffuseColor *= pc; diffuseColor.rgb *= vTone * mix( vec3( .9, 1.03, .92 ), vec3( 1.14, 1.02, .66 ), vHue );`).replace("#include <normal_fragment_maps>",`vec3 tn = texture2D( tNor, sel < .5 ? vA : vB ).xyz * 2. - 1.; vec3 nW = normalize( vRi * ( tn.x * .8 + vL.x * 1.3 ) + vec3( 0., tn.y * .8 + ${Z.toFixed(2)} * .5 + ( vL.y - .42 ) * 1.1, 0. ) + vFw * ( tn.z * .55 + .1 ) ); gAo = mix( .38, 1., smoothstep( .10, .72, vL.y ) ) * ( .66 + .34 * tn.z ); normal = normalize( ( viewMatrix * vec4( nW, 0. ) ).xyz );`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.directDiffuse += diffuseColor.rgb * uSunC * gAo * ( .035 + .26 * pow( max( dot( -vFw, uSunW ), 0. ), 2. ) ); reflectedLight.indirectDiffuse *= gAo;`)};let fe=new ht(Xe,z);return fe.frustumCulled=!1,fe.receiveShadow=!0,fe.layers.set(K),G&&V(fe),i.add(fe),fe},c=(A,[R,O,L])=>{if(!A.length)return;let G=[],q=[],H=[],ae=Ba(3),K=A.length;for(let Pe=0;Pe<9;Pe++){let ue=ae()*6.28,Se=ae()*.16,be=Math.cos(ue)*Se,Ne=Math.sin(ue)*Se,V=.55+ae()*.45,z=.1+ae()*.34,fe=.01+ae()*.007,U=Math.cos(ue+ae()),$=Math.sin(ue+ae()),pe=G.length/3;[[0,1],[.5,.8],[1,0]].forEach(([Ae,oe])=>{let Ee=V*Ae*(1-.18*Ae),Be=z*Ae*Ae;for(let Ge of oe?[-1,1]:[0])G.push(be+U*Be-$*fe*Ge*oe,Ee,Ne+$*Be+U*fe*Ge*oe),q.push(Ae)}),H.push(pe,pe+1,pe+2,pe+1,pe+3,pe+2,pe+2,pe+3,pe+4)}let j=new Pi;j.setIndex(H),j.setAttribute("position",new St(G,3)),j.setAttribute("aH",new St(q,1)),j.setAttribute("normal",new St(G.map((Pe,ue)=>ue%3===1?1:0),3));let Z=new Float32Array(K*4),Le=new Float32Array(K*3);A.forEach(([Pe,ue,Se,be,Ne,V,z],fe)=>{Z.set([Pe,ue,Se,be*.36],fe*4),Le.set([Ne,V,z],fe*3)}),j.setAttribute("aP",new fn(Z,4)),j.setAttribute("aR",new fn(Le,3)),j.instanceCount=K;let Xe=new Pt({roughness:.75,side:Kt,envMapIntensity:.8});Xe.onBeforeCompile=Pe=>{Object.assign(Pe.uniforms,{uT:e.t,uSunW:e.sunDir,uSunC:e.sunCol}),Pe.vertexShader=Pe.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aP; attribute vec3 aR; attribute float aH; uniform float uT; varying vec3 vC; varying float vH;`).replace("#include <begin_vertex>","float c = cos( aR.x ), sn = sin( aR.x ); vec3 q = position; q.xz = mat2( c, sn, -sn, c ) * q.xz; float w = sin( uT * 1.7 + aP.x * .45 + aP.z * .6 ) * .6 + sin( uT * 3.3 + aP.x * 1.7 ) * .3; q.x += w * .10 * aH * aH; vec3 transformed = aP.xyz + q * aP.w * vec3( 1.15, 1., 1.15 ); vH = aH; vC = mix( vec3( .055, .105, .018 ), vec3( .16, .23, .045 ), aH ) * aR.y; vC = mix( vC, vC * vec3( 1.7, 1.2, .8 ), aR.z * .7 );"),Pe.fragmentShader=Pe.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vC; varying float vH; uniform vec3 uSunW, uSunC;`).replace("#include <map_fragment>","diffuseColor.rgb = vC;").replace("#include <normal_fragment_begin>","vec3 normal = normalize( ( viewMatrix * vec4( .0, 1., .0, 0. ) ).xyz ); vec3 nonPerturbedNormal = normal;").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.directDiffuse += diffuseColor.rgb * uSunC * .10 * vH; reflectedLight.indirectDiffuse *= .45 + .55 * vH;`)},j.boundingSphere=new cn(W(R,Gn(R,O),O),L+6);let ne=new ht(j,Xe);ne.receiveShadow=!0,ne.layers.set(1),i.add(ne),e.grass.push({mesh:ne,x:R,z:O,r:L})},l=Ba(9),u=[],h=t.plants,f=(A,R)=>jc(A,R,0)<5||A>306&&A<618&&R>-92&&R<44||Math.abs(R+5)<21&&A>20&&A<330||Math.hypot(A-ei.x,R-ei.z)<22||Math.hypot(A-Tn.x,R-Tn.z)<14||Math.abs(A-vs(R))<17&&R>-170||Ou(A,R)<6||A>600&&A<680&&R>-26&&R<20||R>17&&A>-80&&A<330,d={jacaranda:24.83,arbol:4.68,mango:10.84,laurel:14.53,guanacaste:18.49,ocote:19.01},g={jacaranda:[.36,.6],arbol:[1.3,2.3],mango:[.78,1.2],laurel:[.7,1.08],guanacaste:[.56,.9],ocote:[.66,1.08]},v={},m=e.close=[],p=["mango","jacaranda","laurel","arbol","mango","guanacaste","jacaranda","laurel"],x=["mango","laurel","guanacaste","mango"],y=t.low?30:t.lite?34:48,_=Float32Array.from(e.path,A=>A.x),M=Float32Array.from(e.path,A=>A.z),S=(A,R,O,L,G=9)=>{let q=1e18;if(O>-110)for(let H=0;H<_.length;H++){let ae=_[H]-R,K=M[H]-O,j=ae*ae+K*K;j<q&&(q=j)}if(q=Math.sqrt(q),!(q<G)){if(L??=st(...g[A],l()),q<y){(!d[A]||A==="jacaranda"||A==="arbol")&&(A=x[Math.floor(l()*4)],L=st(...g[A],l())),m.push([A,R,Gn(R,O)-.12,O,l()*6.28,L]);return}(v[A]||=[]).push([R,r(R,O)-.25,O,L,l()*6.28,.74+l()*.5,l()*.55])}},b=(A,R)=>{let O=ts(A/44+11,R/44+5),L=r(A,R);return L>30&&O*.8+l()*.45+(L-30)/260>.72?"ocote":p[Math.floor((O*9+l()*3.2)*2.3)%8]};for(let A=0;A<21e3*h;A++){A%3e3===2999&&await n();let R=st(-340,1020,l()),O=l()>.14?st(-410,-34,Math.pow(l(),.85)):st(-570,-400,l());f(R,O)||bh(R,O)<0||S(b(R,O),R,O)}for(let A=0,R=0;R<10500*Math.max(h,.72)&&A<6e4;A++){A%5e3===4999&&await n();let O=st(-340,1020,l()),L=st(-520,-110,l()),G=r(O,L);G<34||f(O,L)||(R++,(v[l()>.3?"ocote":"laurel"]||=[]).push([O,G-.5,L,st(.42,.92,l()),l()*6.28,.7+l()*.45,l()*.4]))}for(let A=0;A<9e3*h;A++){A%3e3===2999&&await n();let R=st(-340,1020,l()),O=st(-400,-70,l());if(f(R,O)||bh(R,O)<.03||Math.abs(R-vs(O))<60&&O>-200)continue;let L=l()>.5?"mango":"laurel";(v[L]||=[]).push([R,r(R,O)-.9,O,st(.26,.46,l()),l()*6.28,.55+l()*.4,l()*.4])}for(let A=0;A<1300*Math.max(h,.7);A++){let R=st(-215,-58,l()),O=vs(R)+(l()>.5?1:-1)*st(16,78,Math.pow(l(),.8));Math.abs(O-vs(R))<17||Math.hypot(O-Tn.x,R-Tn.z)<14||S(["laurel","mango","mango","guanacaste","laurel"][Math.floor(l()*5)],O,R,st(.5,.95,l()))}for(let A=0;A<260*h;A++){let R=st(-200,900,l()),O=st(20,150,l());f(R,O)||O<60&&l()>.3||S(p[Math.floor(l()*8)],R,O)}[[-48,-20],[-52,8],[-43,-34],[44,-36],[48,27],[378,-20],[391,-34],[334,-28],[318,-44],[352,-52],[606,-44],[616,14],[104,-40],[178,-44],[186,12],[184,-20],[92,-34],[372,-12],[386,-46],[345,-40],[360,-70],[399,26],[446,27],[523,29],[556,-52],[560,-78],[622,-12]].forEach(([A,R],O)=>S(["guanacaste","mango","laurel","mango","ocote"][O%5],A,R,void 0,11)),[[405,-31],[431,-30.5],[470,-31],[509,-31],[548,-30],[418,-7.8],[457.5,-7.5],[496,-7.5],[533,-7.6]].forEach(([A,R],O)=>S(O%2?"mango":"laurel",A,R,R>-10?.42:.62,4));let T=[[148,30,34],[132,4,30],[352,8,34],[486,14,26],[574,2,34],[-40,32,40],[30,30,30],[650,-16,26]];for(let A=0;A<t.grass;A++){A%6e3===5999&&await n();let[R,O,L]=T[A%T.length],G=l()*6.28,q=L*Math.sqrt(l()),H=R+Math.cos(G)*q,ae=O+Math.sin(G)*q;jc(H,ae,0)<1||H>306&&ae>.8&&ae<12.7||Math.abs(H-vs(ae))<9||H>398&&H<566&&ae<.8||Math.abs(H-484)<2.2&&Math.abs(ae-13.8)<1.5||H>312&&H<343&&ae>-4&&ae<20||ap(H,ae)>.42||ts(H/6,ae/6)<.4||(u[A%T.length]||=[]).push([H,Gn(H,ae)-.03,ae,st(1.2,2.7,l()*l()),l()*6.28,.75+l()*.6,l()*.8])}let N=A=>A[2]>-96&&!(A[0]>300&&A[2]<-84),C={jacaranda:[1.18,1.42,.95],arbol:[1.05,1.3,.9],mango:[1.5,1.62,1.3],laurel:[1.5,1.55,1.25],guanacaste:[1.55,1.6,1.2],ocote:[1.5,1.55,1.55]};for(let A in v){let R=v[A].sort((O,L)=>L[2]-O[2]);o(A,d[A],4,R.filter(N),{sway:.004,tint:C[A],cheap:t.lite}),o(A,d[A],4,R.filter(O=>!N(O)),{sway:.004,tint:C[A],cheap:!0,shadow:!1})}return T.forEach((A,R)=>c(u[R]||[],A)),i}function cp(s,e,t){let n=new wt,i=(x,y)=>{let _=x.clone();return _.repeat.set(1/y,1/y),_},r=i(s.asfalto_a,3.2),a=new Pt({map:i(s.asfalto_d,3.2),normalMap:i(s.asfalto_n,3.2),roughnessMap:r,aoMap:r,color:"#b9bcc0",roughness:1});a.onBeforeCompile=x=>{Object.assign(x.uniforms,e.mirror,{tN:{value:s.ruido},uWet:e.wet}),x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW = position;`),x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; uniform float uWet, uMirror; uniform sampler2D tMirror; uniform mat4 uMM; ${vh} float gP;`).replace("#include <map_fragment>",`#include <map_fragment>
{ float a = texture2D( tN, vW.xz * vec2( .021, .06 ) ).r * .62 + texture2D( tN, vW.xz * .17 ).g * .38; gP = smoothstep( .52, .72, a ) * uWet; diffuseColor.rgb *= 1. - .45 * uWet * ( .5 + .5 * gP ); diffuseColor.rgb *= .8 + .4 * texture2D( tN, vW.xz * .043 ).b; }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix( roughnessFactor, .34, uWet * .5 ); roughnessFactor = mix( roughnessFactor, .10, gP );`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
vec3 up = normalize( ( viewMatrix * vec4( 0., 1., 0., 0. ) ).xyz ); vec3 dn = normal - up; normal = normalize( mix( normal, up, gP * .94 ) );`).replace("#include <opaque_fragment>",`{ vec4 k = uMM * vec4( vW, 1. ); float near = clamp( 14. / length( vViewPosition ), .1, 1. ), lod = mix( 4.2, 1.6, gP ); vec2 u = k.xy / k.w + dn.xy * mix( .035, .004, gP ) * near, st = vec2( 0., mix( .050, .012, gP ) * near ); vec3 R = vec3( 0. ); float W = 0.; for( int i = -2; i <= 2; i ++ ){ float w = 1. - abs( float( i ) ) * .28; R += min( textureLod( tMirror, clamp( u + st * float( i ), .002, .998 ), lod ).rgb, vec3( 5. ) ) * w; W += w; } R /= W; vec3 up2 = normalize( ( viewMatrix * vec4( 0., 1., 0., 0. ) ).xyz ); float F = .03 + .97 * pow( 1. - clamp( dot( up2, normalize( vViewPosition ) ), 0., 1. ), 5. ); outgoingLight = mix( outgoingLight, R, clamp( F * 1.15, 0., .82 ) * uMirror * uWet * mix( .42, 1., gP ) ); }
#include <opaque_fragment>`)};let o=(x,y,_,M,S,b)=>{let T=new Xt(y-x,M-_,Math.ceil((y-x)/8),1).rotateX(-Math.PI/2).translate((x+y)/2,S,(_+M)/2),N=T.attributes.position,C=T.attributes.uv;for(let R=0;R<N.count;R++)C.setXY(R,N.getX(R),N.getZ(R));let A=new ht(T,b);return A.receiveShadow=!0,n.add(A),A},c=o(300,612,4.3,10.7,Ue+.06,a);c.name="calle",e.reflective.push(c);let l=o(396,572,-43,-37,Ue+.05,a);e.reflective.push(l);let u=o(566,572,-90,4.3,Ue+.045,a);e.reflective.push(u);let h=i(s.acera_a,1.8),f=new Pt({map:i(s.acera_d,1.8),normalMap:i(s.acera_n,1.8),roughnessMap:h,aoMap:h,color:"#d8d5ce",roughness:1});o(340,566,2.2,4.1,Ue+.2,f).name="acera",o(340,612,10.9,12.6,Ue+.2,f);let d=new Sn(1,1,1),g=(x,y,_,M,S,b,T)=>{let N=Math.round((y-x)/3),C=new pn(d,T,N),A=new Ye;for(let R=0;R<N;R++)C.setMatrixAt(R,A.compose(W(x+(R+.5)*3,b,_),new Bt,W(2.975,S,M)));C.castShadow=C.receiveShadow=!0,n.add(C)};g(340,566,4.2,.2,.32,Ue+.05,t.concreto),g(340,612,10.8,.2,.32,Ue+.05,t.concreto),g(340,566,2.15,.1,.22,Ue+.1,t.concreto),g(340,612,12.65,.1,.22,Ue+.1,t.concreto);let v=new Pt({color:"#d9d6c8",roughness:.7,polygonOffset:!0,polygonOffsetFactor:-3}),m=new pn(new Xt(2.6,.13).rotateX(-Math.PI/2),v,44),p=new Ye;for(let x=0;x<44;x++)m.setMatrixAt(x,p.makeTranslation(304+x*7,Ue+.072,7.5));return m.receiveShadow=!0,n.add(m),n}var Dv=s=>Math.atan2(Math.sin(s),Math.cos(s)),ns=new F,ys=new F,Ms=new F,fi=new F,Ga=new F,nl=new F,lp=new Bt,Sh=new Bt,il=new Bt,Fv=new Ye,Nv=new Ye,_h=new Bt,yh=new F,wh=(s,e,t)=>{lp.setFromUnitVectors(e.normalize(),t.normalize()),s.getWorldQuaternion(Sh).premultiply(lp),s.parent.getWorldQuaternion(il).invert(),s.quaternion.copy(il.multiply(Sh)),s.updateWorldMatrix(!1,!0)},up=(s,e,t)=>(fi.copy(e).normalize(),Ga.copy(t).addScaledVector(fi,-t.dot(fi)).normalize(),nl.crossVectors(fi,Ga),s.makeBasis(fi,Ga,nl));function Uv(s,e){s.updateWorldMatrix(!0,!0);let t=s.getWorldQuaternion(new Bt).invert(),n=s.getWorldPosition(new F),i=d=>d.getWorldPosition(new F).sub(n).applyQuaternion(t),r=e.map(i),a=r.reduce((d,g)=>d.add(g),new F).multiplyScalar(1/r.length),o=a.clone().normalize(),c=r[0].clone().sub(r.at(-1));c.addScaledVector(o,-c.dot(o)).normalize();let l=[],u=[];e.forEach(d=>d.traverse(g=>u.push(g))),u.forEach(d=>{l.push(d.quaternion.clone()),d.rotateZ(.8)}),s.updateWorldMatrix(!0,!0);let h=new F;e.forEach((d,g)=>{let v=d;for(;v.children[0];)v=v.children[0];h.add(i(v).sub(r[g]))}),u.forEach((d,g)=>d.quaternion.copy(l[g])),s.updateWorldMatrix(!0,!0);let f=h.addScaledVector(o,-h.dot(o));return f.addScaledVector(c,-f.dot(c)).normalize(),{finger:o,palm:f,side:c,grip:o.clone().multiplyScalar(.62).addScaledVector(c,.78).normalize(),hold:a.clone().multiplyScalar(.95).addScaledVector(f,.024).addScaledVector(c,-.004)}}function Ov([s,e,t],n,{goal:i,hold:r,pole:a,finger:o,grip:c,palm:l}){_h.setFromRotationMatrix(up(Fv,c||o,l).multiply(up(Nv,c?n.grip:n.finger,n.palm).transpose())),yh.copy(i||r),r&&yh.sub(Ms.copy(n.hold).applyQuaternion(_h)),s.getWorldPosition(ns),e.getWorldPosition(ys),t.getWorldPosition(Ms);let u=ns.distanceTo(ys),h=ys.distanceTo(Ms);fi.copy(yh).sub(ns);let f=Math.min(fi.length(),(u+h)*.995);fi.normalize(),Ga.copy(a).addScaledVector(fi,-a.dot(fi)).normalize();let d=Nr.clamp((u*u+f*f-h*h)/(2*u*f),-1,1);nl.copy(ns).addScaledVector(fi,u*d).addScaledVector(Ga,u*Math.sqrt(1-d*d)),Ms.copy(ns).addScaledVector(fi,f);let g=Ms.clone();wh(s,ys.sub(ns),nl.clone().sub(ns)),e.getWorldPosition(ys),t.getWorldPosition(Ms),wh(e,Ms.sub(ys),g.sub(ys)),e.getWorldQuaternion(il).invert(),t.quaternion.copy(il.multiply(_h)),t.updateWorldMatrix(!1,!0)}var Mh=new Map,_M=new F(0,0,1);function Bv(s){if(Mh.has(s.geometry))return Mh.get(s.geometry);let e=v=>{let m=s.skeleton.bones.findIndex(p=>p.name==="Bip01_"+v);return new F().setFromMatrixPosition(s.skeleton.boneInverses[m].clone().invert())},t=e("L_Foot").add(e("R_Foot")).multiplyScalar(.5),n=e("Head"),i=e("L_Hand"),r=e("R_Hand"),a=n.clone().sub(t),o=a.length();a.divideScalar(o);let c=i.clone().sub(r);c.addScaledVector(a,-c.dot(a));let l=c.length()/2;c.normalize();let u=new F().crossVectors(c,a);e("L_Toe0").sub(e("L_Foot")).dot(u)<0&&u.negate();let f=i.clone().add(r).multiplyScalar(.5),d=(v,m,p)=>new _t(v.x/m,v.y/m,v.z/m,-v.dot(p)/m),g={up:d(a,o,t),side:d(c,l,f),front:d(u,o,n),waist:e("Pelvis").sub(t).dot(a)/o+.055,elbow:Math.abs(e("L_Forearm").sub(f).dot(c))/l};return Mh.set(s.geometry,g),g}function kv(s,e){s.traverse(t=>{if(!t.isMesh)return;let n=t.material.name.split("_").pop();if(n==="helmet"||n==="tools"){t.visible=!1;return}if(n!=="body"&&!(n==="head"&&e.hair))return;let i=Bv(t),r=t.material=t.material.clone(),a=c=>({value:new He(c)}),o=n==="head";r.onBeforeCompile=c=>{Object.assign(c.uniforms,{uUp:{value:i.up},uSide:{value:i.side},uFront:{value:i.front},uCut:{value:new Ze(i.waist,i.elbow*(e.long?3:.92))},uShirt:a(e.shirt),uPants:a(e.pants),uSkin:a(e.skin),uHair:a(e.hair||"#000"),uBand:{value:e.band||0}}),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
uniform vec4 uUp, uSide, uFront; varying vec3 vR;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vR = vec3( dot( position, uUp.xyz ) + uUp.w, abs( dot( position, uSide.xyz ) + uSide.w ), dot( position, uFront.xyz ) + uFront.w );`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vR; uniform vec2 uCut; uniform vec3 uShirt, uPants, uSkin, uHair; uniform float uBand;`).replace("#include <map_fragment>",o?`#include <map_fragment>
{ float k = clamp( smoothstep( .012, -.004, vR.z ) + smoothstep( 1.075, 1.095, vR.x ), 0., 1. ); float L = dot( diffuseColor.rgb, vec3( .3, .5, .2 ) ); diffuseColor.rgb = mix( diffuseColor.rgb, uHair * ( .35 + 1.6 * L ), k ); }`:`#include <map_fragment>
{ vec3 g = vec3( .3, .5, .2 ); float L = clamp( dot( diffuseColor.rgb, g ) / max( dot( textureLod( map, vMapUv, 5. ).rgb, g ), .01 ), .55, 1.35 ), arm = smoothstep( uCut.y - .01, uCut.y + .01, vR.y ), top = smoothstep( uCut.x - .004, uCut.x + .004, vR.x ); vec3 sh = uShirt * ( 1. - uBand * .55 * step( .5, fract( vR.x * 34. ) ) ), c = mix( uPants, sh, top ) * L; c = mix( c, uSkin * mix( 1., L, .3 ), arm * step( .3, vR.x ) ); diffuseColor.rgb = vR.x < .035 ? diffuseColor.rgb * .8 : c; }`)},r.customProgramCacheKey=()=>"vecino"+o})}function hp(s,e,t={}){let n={},i={},r=[],a=1.36;s.scene.children.forEach(m=>{n[m.name]=m,m.traverse(p=>{/^Bip01/.test(p.name)&&(p.name=p.name.replace(/_[12]$/,""))})}),s.animations.forEach(m=>{let p=new Set;m.tracks.forEach(x=>x.name=x.name.replace(/_[12](?=\.\w+$)/,"")),m.tracks=m.tracks.filter(x=>!p.has(x.name)&&p.add(x.name)&&!/scale$/.test(x.name)&&!(/position$/.test(x.name)&&!/Pelvis/.test(x.name))),i[m.name]=m});{let m=i.camina.tracks.find(M=>/Pelvis\.position$/.test(M.name)),p=m.times.length,x=m.values,y=m.times[p-1]-m.times[0],_=[0,1,2].map(M=>x[(p-1)*3+M]-x[M]);x.set(Float32Array.from(x,(M,S)=>M-_[S%3]*(m.times[S/3|0]-m.times[0])/y)),a=Math.hypot(..._)*.01/y}s.scene.traverse(m=>{m.isMesh&&(m.castShadow=m.receiveShadow=!0,m.material.envMapIntensity=.9,m.material.map&&(m.material.map.anisotropy=4))});let o=({who:m="obrero",clip:p="mira",x=0,y,z:_=0,ry:M=0,s:S=1,t:b=Math.random()*9,walk:T,hold:N,parent:C=e,speed:A=1,work:R,look:O,dress:L,hat:G})=>{let q=new wt,H=Jc(n[m]);q.add(H),q.position.set(x,y,_),q.rotation.y=M,q.scale.setScalar(S),C.add(q);let ae=new Ta(H),K=ae.clipAction(i[p]);K.play(),ae.setTime(b),K.timeScale=A,H.traverse(Z=>{Z.isMesh&&(Z.frustumCulled=!1)}),L&&(kv(H,L),H.traverse(Z=>{Z.isMesh&&(Z.userData.noMirror=!0)})),G&&t[G]&&H.getObjectByName("Bip01_Head")?.add(t[G].make());let j={g:q,mixer:ae,a:K,body:H,work:R,look:O,dress:L};if(N&&t[N]){let Z=t[N];H.getObjectByName(Z.bone)?.add(Z.make())}return T&&(j.path=new Xi(T.map(([Z,Le])=>new F(Z,y,Le)),!0,"centripetal"),j.path.arcLengthDivisions=400,j.len=j.path.getLength(),j.d=b*1.2),R&&(j.arm=Object.fromEntries(["L","R"].map(Z=>[Z,["UpperArm","Forearm","Hand"].map(Le=>H.getObjectByName(`Bip01_${Z}_${Le}`))])),j.grip=["L","R"].map(Z=>[Z,H.getObjectByName(`Bip01_${Z}_Hand`)?.children.flatMap(Le=>{let Xe=[];return Le.traverse(ne=>Xe.push(ne)),/Finger0/.test(Le.name)?[]:Xe})])),R&&(j.base=[...j.arm.L,...j.arm.R,...j.grip.flatMap(Z=>Z[1])].map(Z=>[Z,Z.quaternion.clone()]),j.spine=H.getObjectByName("Bip01_Spine1"),j.base.push([j.spine,j.spine.quaternion.clone()]),j.head=H.getObjectByName("Bip01_Head"),q.updateWorldMatrix(!0,!0),j.shape=Object.fromEntries(["L","R"].map(Z=>[Z,Uv(j.arm[Z][2],[1,2,3,4].map(Le=>H.getObjectByName(`Bip01_${Z}_Finger${Le}`)))])),j.ahead=new F(Math.sin(M),0,Math.cos(M)).applyQuaternion(j.head.getWorldQuaternion(new Bt).invert())),r.push(j),j},c=new cn(new F,5),l=new ai,u=new Ye,h=new F,f=new F,d=new F,g=0;return{add:o,update:(m,p)=>{g+=m,l.setFromProjectionMatrix(u.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse));for(let x of r){x.g.getWorldPosition(c.center);let y=c.center.distanceTo(p.position);if(x.g.visible=y<(x.dress?85:200)&&l.intersectsSphere(c),x.dress&&x.near!==y<40&&(x.near=y<40,x.body.traverse(_=>{_.isMesh&&(_.castShadow=x.near)})),x.path){x.path.getTangentAt(x.d%x.len/x.len,f),x.path.getTangentAt((x.d+.5)%x.len/x.len,d);let _=Math.abs(Dv(Math.atan2(d.x,d.z)-Math.atan2(f.x,f.z))),M=1/(1+_*.8);x.a.timeScale=M,x.d=(x.d+m*a*M)%x.len,x.path.getPointAt(x.d/x.len,h),x.g.position.x=h.x,x.g.position.z=h.z,x.g.rotation.y=Math.atan2(f.x+d.x,f.z+d.z)}if(x.g.visible&&(x.mixer.update(m),x.work&&y<40)){x.g.updateWorldMatrix(!0,!0);for(let[_,M]of x.base)_.quaternion.copy(M);x.spine.rotateZ(Math.sin(g*1.5)*.012),x.spine.rotateX(Math.sin(g*.6)*.014),x.head.updateWorldMatrix(!0,!0),x.look&&(x.head.getWorldPosition(ns),wh(x.head,ys.copy(x.ahead).applyQuaternion(x.head.getWorldQuaternion(Sh)),Ms.copy(x.look).sub(ns).normalize())),x.work(g,(_,M)=>{for(let[S,b]of x.grip)if(S===_)for(let T of b)T.rotateZ(M.curl);Ov(x.arm[_],x.shape[_],M)})}}},list:r,stride:()=>a}}var vn=s=>({value:s}),dp="float h1( float n ){ return fract( sin( n * 91.345 ) * 47453.545 ); } vec3 h3( float n ){ return vec3( h1( n ), h1( n + 17.3 ), h1( n + 41.9 ) ); }",Va=s=>({transparent:!0,depthWrite:!1,side:Kt,blending:s?xs:Jn}),Wa=(s,e,t,n=4)=>{let i=new ht(s,e);return i.frustumCulled=!1,i.renderOrder=n,i.userData.noMirror=!0,t.add(i),i},fp=(s,e)=>{let t=new Pi,n=new Xt(2,2),i=new Float32Array(s*4);t.index=n.index,t.setAttribute("position",n.attributes.position);for(let r=0;r<i.length;r++)i[r]=Math.sin((r+1)*12.9898+e)*43758.5453%1;for(let r=0;r<i.length;r++)i[r]=Math.abs(i[r]);return t.setAttribute("aS",new fn(i,4)),t.instanceCount=s,t};function Vr(s,{uT:e,uRes:t},{at:n,dir:i=[0,1,0],n:r=60,spread:a=.9,speed:o=4,life:c=.9,period:l=2.6,burst:u=.5,chance:h=.75,gravity:f=9.8,floor:d=0,width:g=.012,px:v=1.2,hot:m="#ffb45a",core:p="#dbe9ff",power:x=9,flare:y=.5,day:_=!1}){let M={uT:e,uRes:t,uO:vn(new F(...n)),uD:vn(new F(...i).normalize()),uA:vn(new _t(a,o,c,f)),uB:vn(new _t(l,u,h,d)),uW:vn(new Ze(g,v)),uHot:vn(new He(m)),uCore:vn(new He(p)),uP:vn(_?1:x),uF:vn(y)},S=new wt;s.add(S);let b=`uniform float uT, uP, uF; uniform vec2 uRes, uW; uniform vec3 uO, uD, uHot, uCore; uniform vec4 uA, uB; ${dp}`;return Wa(fp(r,1),new Ft({...Va(_),uniforms:M,vertexShader:`${b} attribute vec4 aS; varying vec2 u; varying float vE; varying float vK;
    void main(){ u = position.xy; float b = aS.x * uB.y, c = floor( ( uT - b ) / uB.x ), age = uT - b - c * uB.x, s = aS.y * 53. + c * 7.13; vec3 r = h3( s ), q = h3( s + 5.7 ); float life = uA.z * ( .35 + .65 * r.x ), on = step( h1( c * 3.7 + 1.3 ), uB.z );
      vE = age / life; vK = r.y; vec3 v = normalize( uD + ( q * 2. - 1. ) * uA.x ) * uA.y * ( .35 + .65 * r.z ); float e = exp( -1.6 * age ); vec3 p = uO + v * ( 1. - e ) / 1.6 - vec3( 0., .5 * uA.w * age * age, 0. ), w = v * e - vec3( 0., uA.w * age, 0. );
      if( p.y < uB.w ){ float back = uB.w - p.y; p.y = uB.w + .02 + back * .12 * step( back, .7 ); w.y *= -.2; if( back > .7 ) vE = 2.; }
      vec4 a = projectionMatrix * modelViewMatrix * vec4( p, 1. ), z = projectionMatrix * modelViewMatrix * vec4( p - w * .05, 1. ); vec2 d = ( a.xy / a.w - z.xy / z.w ) * uRes; float l = length( d ); d = l > 1e-4 ? d / l : vec2( 1., 0. );
      float t = max( uW.x * uRes.y * projectionMatrix[1][1] / a.w, uW.y ) * ( 1. - .6 * clamp( vE, 0., 1. ) ); vec4 o = mix( z, a, position.y * .5 + .5 ); o.xy += ( vec2( -d.y, d.x ) * position.x + d * position.y ) * t / uRes * o.w; gl_Position = vE < 1. && on > .5 ? o : vec4( 2., 2., 2., 1. ); }`,fragmentShader:`${b} varying vec2 u; varying float vE, vK; void main(){ float k = ( 1. - abs( u.x ) ) * ( .4 + .6 * smoothstep( -1., 1., u.y ) ), f = 1. - vE * vE; vec3 c = mix( uCore, uHot, smoothstep( 0., .35, vE + vK * .3 ) ); gl_FragColor = vec4( c * uP * ${_?"1.":"f"}, clamp( k * ${_?"1.8 * f":"1."}, 0., 1. ) ); }`}),S,6),y&&Wa(new Xt(2,2),new Ft({...Va(_),uniforms:M,vertexShader:`${b} varying vec2 u; varying float vF; void main(){ u = position.xy; float c = floor( uT / uB.x ), a = uT - c * uB.x, w = uB.y + .12; vF = step( h1( c * 3.7 + 1.3 ), uB.z ) * smoothstep( 0., .03, a ) * ( 1. - smoothstep( w * .7, w, a ) ) * ( .35 + .65 * h1( floor( uT * 26. ) ) ); vec4 p = modelViewMatrix * vec4( uO, 1. ); p.xy += position.xy * uF * ( .6 + .4 * vF ); gl_Position = projectionMatrix * p; }`,fragmentShader:`${b} varying vec2 u; varying float vF; void main(){ float r = length( u ), k = pow( max( 1. - r, 0. ), 3. ) + .5 * pow( max( 1. - r, 0. ), 1.2 ) * exp( -26. * min( abs( u.x ), abs( u.y ) ) ); gl_FragColor = vec4( uCore * uP, clamp( k * vF, 0., 1. ) ); }`}),S,7),S}function pp(s,{uT:e,uRes:t},n,{amp:i=.35,period:r=1.7,on:a=.42,px:o=1.5,color:c="#2f7dff",power:l=9,day:u=!1}={}){let f=[],d=[],g=[],v=[];n.forEach(([p,x],y)=>{for(let _=0;_<2;_++){let M=f.length/3;for(let S=0;S<=14;S++)for(let b of[-1,1])f.push(S/14,b,y*5.3+_*2.1+.7),d.push(...p),g.push(...x);for(let S=0;S<14;S++){let b=M+S*2;v.push(b,b+1,b+2,b+1,b+3,b+2)}}});let m=new kt;return m.setAttribute("position",new St(f,3)),m.setAttribute("aA",new St(d,3)),m.setAttribute("aB",new St(g,3)),m.setIndex(v),Wa(m,new Ft({...Va(u),uniforms:{uT:e,uRes:t,uC:vn(new He(c).multiplyScalar(u?1:l)),uK:vn(new _t(i,r,a,o))},vertexShader:`${dp} attribute vec3 aA, aB; uniform float uT; uniform vec2 uRes; uniform vec4 uK; varying float vS, vF; vec3 way( float t, float k, float f ){ float i = floor( t * 14. + .5 ); return mix( aA, aB, t ) + ( h3( i * 3.1 + k * 11. + f * 1.7 ) - .5 ) * 2. * uK.x * sin( 3.1416 * t ) + vec3( 0., uK.x * 1.5 * sin( 3.1416 * t ), 0. ); }
      void main(){ float t = position.x, k = position.z, z = uT + k * uK.y * .37, c = floor( z / uK.y ), q = z - c * uK.y, f = floor( uT * 17. ); vS = position.y; vF = step( q, uK.z ) * step( h1( c + k * 9.1 ), .8 ) * ( .45 + .55 * h1( f + k ) );
        vec4 p = projectionMatrix * modelViewMatrix * vec4( way( t, k, f ), 1. ), n = projectionMatrix * modelViewMatrix * vec4( way( min( t + ${(1/14).toFixed(4)}, 1. ), k, f ) + ( aB - aA ) * .001, 1. ); vec2 d = ( n.xy / n.w - p.xy / p.w ) * uRes; float l = length( d ); d = l > 1e-4 ? d / l : vec2( 1., 0. ); p.xy += vec2( -d.y, d.x ) * position.y * uK.w * ( 1. + fract( k ) ) / uRes * p.w; gl_Position = vF > .01 ? p : vec4( 2., 2., 2., 1. ); }`,fragmentShader:"uniform vec3 uC; varying float vS, vF; void main(){ gl_FragColor = vec4( uC, vF * ( 1. - vS * vS * .7 ) ); }"}),s,6)}function mp(s,{uT:e},{at:t,size:n=2.6,color:i="#7d8fbd",alpha:r=.5}){return Wa(new Xt(2,2),new Ft({...Va(!0),uniforms:{uT:e,uO:vn(new F(...t)),uC:vn(new He(i)),uS:vn(n),uA:vn(r)},vertexShader:"uniform vec3 uO; uniform float uS; varying vec2 u; void main(){ u = position.xy; vec4 p = modelViewMatrix * vec4( uO, 1. ); p.xy += position.xy * uS; gl_Position = projectionMatrix * p; }",fragmentShader:"uniform float uT, uA; uniform vec3 uC; varying vec2 u; void main(){ float r = length( u ), a = abs( u.x ) / max( r, 1e-4 ), side = smoothstep( .80, .93, a ), px = max( fwidth( r ), 1e-4 ), k = 0.; for( int i = 0; i < 3; i ++ ){ float f = fract( uT * .26 + float( i ) * .13 ), R = mix( .26, 1., f ); k += ( 1. - smoothstep( px * .45, px * 1.25, abs( r - R ) ) ) * smoothstep( 0., .12, f ) * pow( 1. - f, 1.4 ); } gl_FragColor = vec4( uC, clamp( k, 0., 1. ) * side * uA ); }"}),s,5)}function gp(s,{uT:e,uRes:t},{at:n,size:i,n:r=200,color:a="#ffe7ad",sun:o}){return Wa(fp(r,3),new Ft({...Va(!1),uniforms:{uT:e,uRes:t,uSun:o,uO:vn(new F(...n)),uB:vn(new F(...i)),uC:vn(new He(a))},vertexShader:`attribute vec4 aS; uniform float uT; uniform vec2 uRes; uniform vec3 uO, uB, uSun; varying vec2 u; varying float vA; void main(){ u = position.xy; float gust = uT * .75 + sin( uT * .37 ) * .7 + sin( uT * .83 + aS.z * 3. ) * .22; vec3 s = vec3( aS.x, aS.y * aS.y, aS.z ), q = fract( s + vec3( gust * ( .8 + .4 * aS.w ), 0., gust * .22 ) / uB ); vec3 e = smoothstep( 0., .1, q ) * smoothstep( 1., .9, q ); e.y = 1. - smoothstep( .75, 1., q.y );
      vec3 p = uO + ( q - .5 ) * uB; p.y += ( sin( uT * .9 + aS.w * 40. + q.x * 9. ) + .5 * sin( uT * 1.7 + aS.x * 60. ) ) * .22; p.x += sin( uT * 1.3 + aS.y * 50. ) * .1; vec4 v = modelViewMatrix * vec4( p, 1. ); float far = -v.z, near = smoothstep( 7., 15., far ) * ( 1. - smoothstep( 44., 62., far ) ), back = pow( max( dot( normalize( p - cameraPosition ), uSun ) * .5 + .5, 0. ), 2. ); vA = e.x * e.y * e.z * near * ( .3 + .9 * back ) * ( .45 + .55 * sin( uT * ( 1.1 + aS.w * 1.4 ) + aS.z * 60. ) * .9 );
      vec4 c = projectionMatrix * v; float t = clamp( ( .024 + .03 * aS.w * aS.w ) * uRes.y * projectionMatrix[1][1] / c.w, 1., uRes.y * .0042 ); c.xy += position.xy * t * 2. / uRes * c.w; gl_Position = c; }`,fragmentShader:"uniform vec3 uC; varying vec2 u; varying float vA; void main(){ float r = dot( u, u ), k = exp( -r * 5. ) * 2.1 + .35 * max( 1. - r, 0. ) * exp( -r * 1.5 ); gl_FragColor = vec4( uC * 2.6, k * max( vA, 0. ) * step( r, 1. ) ); }"}),s,4)}var Eh={pickup:{fx:1.66,rx:-1.62,w:.8,k:1},sedan:{fx:1.36,rx:-1.34,w:.765,k:.842}},qa=.38,Ss=(s,e)=>{let t=new Ft({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,vertexShader:`varying vec2 u; void main(){ u = uv * 2. - 1.; vec4 p = vec4( position, 1. );
#ifdef USE_INSTANCING
p = instanceMatrix * p;
#endif
gl_Position = projectionMatrix * modelViewMatrix * p; }`,fragmentShader:"varying vec2 u; void main(){ vec2 q = abs( u ); float a = ( 1. - smoothstep( .55, 1., q.x ) ) * ( 1. - smoothstep( .40, 1., q.y ) ); gl_FragColor = vec4( 0., 0., 0., a * .72 ); }"}),n=new Xt(5.7,2.6).rotateX(-Math.PI/2),i=new pn(n,t,s.length);return s.forEach((r,a)=>i.setMatrixAt(a,r)),i.renderOrder=1,i.userData.noMirror=!0,i.computeBoundingSphere(),e.add(i),i};function xp(s,e,t,n,{x0:i,x1:r,y:a,z:o,speed:c,paint:l}){let u=Eh.sedan,h=new wt,f=[W(0,0,0)],d=Math.sign(r-i),g=[],v=i;h.rotation.y=d>0?0:Math.PI;let m=e.carro.clone();m.color.set(l);let p=(y,_)=>za(s[y].map(M=>{let S=new ht(M.geometry,M.material==="carro"?m:M.material==="luz"?new Pt({color:"#fff",emissive:"#ffe6b8",emissiveIntensity:7}):M.material==="rojo"?new Pt({color:"#7a0808",emissive:"#ff1a10",emissiveIntensity:1.6}):e[M.material]||e.acero);return S.matrixAutoUpdate=!1,S.matrix.copy(M.matrix),S.castShadow=!0,S.receiveShadow=!0,_.add(S),[S,M.levels]}),f,2.6,s[y].errors,n);p("sedan",h);for(let y of[u.fx,u.rx])for(let _ of[-1,1]){let M=new wt,S=new wt;M.position.set(y,qa*u.k,_*u.w),M.rotation.y=_>0?0:Math.PI,M.scale.setScalar(u.k),M.add(S),p("rueda",S),h.add(M),g.push([S,_])}Ss([ui(0,.012,0,0,.86)],h).frustumCulled=!1;let x=new ht(new Xt(13,5.4).rotateX(-Math.PI/2).translate(8.6,.03,0),new Ft({transparent:!0,depthWrite:!1,blending:Jn,polygonOffset:!0,polygonOffsetFactor:-3,vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1. ); }",fragmentShader:"varying vec2 u; void main(){ float w = mix( .16, .46, u.x ), a = 0.; for( int i = 0; i < 2; i ++ ){ float c = .5 + ( i == 0 ? -.13 : .13 ); a += smoothstep( w, 0., abs( u.y - c ) ); } a *= smoothstep( 0., .12, u.x ) * pow( 1. - u.x, 1.6 ); gl_FragColor = vec4( vec3( 1., .82, .56 ) * a * .5, 1. ); }"}));return x.userData.noMirror=!0,h.add(x),t.add(h),(y,_)=>{if(h.visible=y>2.95&&y<4.3,!h.visible){v=i;return}v+=d*c*_,(r-v)*d<0&&(v=i),h.position.set(v,a,o),f[0].set(v,a+.7,o);for(let[M,S]of g)M.rotation.z=-(v-i)*d/(qa*u.k)*S}}var bp=(s,e)=>(t,n,i,r,a=0,o)=>{e.push(ui(n,i+.012,r,a,t==="sedan"?.86:1));let c=Eh[t],l=Math.cos(a),u=Math.sin(a);s(t,n,i,r,a,1,o);for(let h of[c.fx,c.rx])for(let f of[-1,1])s("rueda",n+h*l+f*c.w*u,i+qa*c.k,r-h*u+f*c.w*l,a+(f>0?0:Math.PI),c.k)};function vp(s,e,t,n){let i=Eh.pickup,r=new wt,a=new wt,o=new Xi(Oa.map(([ue,Se])=>W(ue,0,Se)),!1,"centripetal"),c=o.getLength(),l=c-5.4,u=l-27,h=8.8,f=3.3,d=[W(0,0,0)],g=(ue,Se)=>{let be=s[ue].map(Ne=>{let V=new ht(Ne.geometry,e[Ne.material]||e.acero);return V.matrixAutoUpdate=!1,V.matrix.copy(Ne.matrix),V.castShadow=Ne.material!=="logo",V.receiveShadow=!0,Se.add(V),[V,Ne.levels]});za(be,d,2.6,s[ue].errors,n)};r.add(a),g("pickup",a);let v=Ss([ui(0,0,0)],r);v.frustumCulled=!1,t.add(r);let m=[[i.fx,-1],[i.fx,1],[i.rx,-1],[i.rx,1]].map(([ue,Se])=>{let be=new wt,Ne=new wt;return be.add(Ne),g("rueda",Ne),r.add(be),{x:ue,s:Se,g:be,spin:Ne,y:0}}),p=W(0,0,0),x=W(0,0,0),y=W(0,0,0),_=l,M=0,S=!1,b=0,T=0,N=0,C=0,A=0,R={y:0,vy:0,p:0,vp:0,r:0,vr:0},O=(ue,Se)=>Gn(ue,Se)+.015+(Math.sin(ue*1.5+Se*.7)+Math.sin(ue*3.1+Se*1.7)*.6+Math.sin(ue*6.1-Se*4.1)*.3)*.026,L=ue=>{let Se=l-_,be=Se<=0?0:Se<h*h/(2*f)?-Math.min(M*M/(2*Math.max(Se,.05)),5):Math.min(1.5,(h-M)*2);M=Math.max(0,M+be*ue),(Se<.02||M<.04&&Se<1)&&(M=0),_=Math.min(l,_+M*ue),o.getPointAt(Yt(_/c),p),o.getTangentAt(Yt(_/c),y),o.getTangentAt(Yt((_+3)/c),x),b=Math.atan2(-y.z,y.x),T=Math.asin(Yt(y.z*x.x-y.x*x.z,-1,1))*.9;let Ne=Math.cos(b),V=Math.sin(b),z=m.map(oe=>oe.y=O(p.x+oe.x*Ne+oe.s*i.w*V,p.z-oe.x*V+oe.s*i.w*Ne)),fe=i.fx-i.rx,U=(z[0]+z[1]+z[2]+z[3])/4,$=Math.atan((z[0]+z[1]-z[2]-z[3])/2/fe)+Yt(be,-4.5,2)*.017,pe=Math.atan((z[1]+z[3]-z[0]-z[2])/2/(2*i.w))+Yt(T*M*M*.02,-.075,.075),Ae=(oe,Ee,Be,Ge,lt)=>(Be-oe)*Ge-Ee*lt;if(R.vy+=Ae(R.y,R.vy,U,88,4.4)*ue,R.y+=R.vy*ue,R.vp+=Ae(R.p,R.vp,$,62,3.6)*ue,R.p+=R.vp*ue,R.vr+=Ae(R.r,R.vr,pe,62,3.6)*ue,R.r+=R.vr*ue,N=be<-.6?1:0,M>1.2)for(A+=M*ue;A>.42;A-=.42){let oe=m[2+(C&1)],Ee=q[C++%G];Ee.x=p.x+(oe.x-.2)*Ne+oe.s*i.w*V,Ee.z=p.z-(oe.x-.2)*V+oe.s*i.w*Ne,Ee.y=oe.y+.12,Ee.t=0,Ee.k=Yt(M/7)*(1+N*.5)}},G=46,q=[...Array(G)].map((ue,Se)=>({x:0,y:-50,z:0,t:9,k:0,r:Se*.618%1})),H=new fn(new Float32Array(G*4),4),ae=new fn(new Float32Array(G*2),2),K=new Pi,j=new Xt(1,1);K.index=j.index,K.setAttribute("position",j.attributes.position),K.setAttribute("aD",H),K.setAttribute("aK",ae),K.instanceCount=G;let Z=new ht(K,new Ft({transparent:!0,depthWrite:!1,uniforms:{uSunC:n.sunC,uAmb:n.amb},vertexShader:"attribute vec4 aD; attribute vec2 aK; varying vec2 u; varying vec2 k; void main(){ u = position.xy * 2.; k = aK; vec4 p = viewMatrix * vec4( aD.xyz, 1. ); p.xy += position.xy * aD.w; gl_Position = projectionMatrix * p; }",fragmentShader:"varying vec2 u; varying vec2 k; uniform vec3 uSunC, uAmb; void main(){ vec2 q = u * ( 1. + .18 * sin( u.yx * 5. + k.y * 40. ) ); float a = smoothstep( 1., .1, length( q ) ) * k.x; if( a < .004 ) discard; gl_FragColor = vec4( vec3( .56, .40, .28 ) * ( uSunC * .13 + uAmb * .55 ), a ); }"}));Z.frustumCulled=!1,Z.renderOrder=3,Z.userData.noMirror=!0,t.add(Z);let Le=ue=>{let Se=!1;q.forEach((be,Ne)=>{be.t+=ue;let V=be.t/1.9;V<1&&(Se=!0),H.setXYZW(Ne,be.x+be.t*.35,be.y+be.t*.42,be.z-be.t*.2,V<1?.5+V*2.3:0),ae.setXY(Ne,V<1?be.k*.34*Math.min(1,V*7)*(1-V)**1.4:0,be.r)}),H.needsUpdate=ae.needsUpdate=!0,Z.visible=Se&&r.visible},Xe=()=>{r.position.set(p.x,0,p.z),r.rotation.y=b,a.position.y=R.y,a.rotation.set(-R.r,0,R.p),v.position.y=(m[0].y+m[1].y+m[2].y+m[3].y)/4+.03,v.rotation.copy(a.rotation),d[0].set(p.x,R.y+.9,p.z);for(let ue of m)ue.g.position.set(ue.x,ue.y+qa,ue.s*i.w),ue.g.rotation.y=(ue.x>0?T:0)+(ue.s>0?0:Math.PI),ue.spin.rotation.z=-_/qa*ue.s},ne=ue=>{_=ue,M=ue<l?h:0,L(1e-4),R.y=(m[0].y+m[1].y+m[2].y+m[3].y)/4,R.vy=R.vp=R.vr=0,R.p=Math.atan((m[0].y+m[1].y-m[2].y-m[3].y)/2/(i.fx-i.rx)),R.r=Math.atan((m[1].y+m[3].y-m[0].y-m[2].y)/2/(2*i.w)),Xe()};return ne(l),{update:(ue,Se,be)=>{if(r.visible=ue>1.05&&ue<2.9,Le(Se),ue<1.28&&!be){S||(S=!0,ne(u));return}if(be||ue>2.5){_<l&&ne(l),S=!1,Z.visible=!1;return}if(S=!1,Se>0&&(M>0||_<l||Math.abs(R.vy)+Math.abs(R.vp)>1e-4)){for(let Ne=Math.min(Se,.1);Ne>1e-6;Ne-=1/120)L(Math.min(Ne,1/120));Xe()}},state:()=>({s:_,STOP:l,v:M,body:R.y,wheels:m.map(ue=>ue.y),ground:m.map(ue=>{let Se=Math.cos(b),be=Math.sin(b);return O(p.x+ue.x*Se+ue.s*i.w*be,p.z-ue.x*be+ue.s*i.w*Se)})})}}var zv=(s,e,t)=>{let n=W(s+.19,Ue+1.285,e+.369),i=W(.46,.02,.88).normalize(),r=i.clone().negate(),a=W(0,0,0),o=W(0,1,0),c=d=>d*d*(3-2*d),l=W(0,0,0),u=.222,h={goal:W(s+.262,Ue+1.655,e+.425),pole:W(.25,-1,.35),finger:W(-.62,.75,-.08),palm:W(-.08,-.12,-1),curl:.12},f={hold:a,pole:W(.9,-1,.5),grip:r,palm:l,curl:.82};return{who:"electricista",clip:"mira",x:s+.56,y:Ue+.1,z:e+.8,ry:Math.PI+.66,t:.35,speed:0,look:W(s+.15,Ue+1.34,e+.3),work:(d,g)=>{let v=d%2.4/2.4,m=v<.62?c(v/.62):v<.72?1:1-c((v-.72)/.28),p=(m-.5)*.8,x=v>.72?.003:0;a.copy(n).addScaledVector(i,u+x),l.set(-.84,-.18,.5).applyAxisAngle(r,p),g("L",h),g("R",f),t.position.copy(n).addScaledVector(i,x),t.quaternion.setFromUnitVectors(o,i),t.rotateY(-p)}}};async function _p(s,e,t,n){let i=s.T,r=await op(i,e,t,n);performance.mark("3d paisaje");let a=await s.kit,o=await s.men,c=new wt,l=sp(i,e),u=a,h=new $s(l,t.lite),f=Kc(e.wire),d=Ba(7),g=Math.PI,v=g/2;await n(),c.add(r,cp(i,e,l)),await n();let m={},p="sub",x=(I,te,ye,Me,De=0,ve=1,ut)=>{((m[p]||={})[I]||=[]).push([ui(te,ye,Me,De,ve),ut])},y=[],_=bp(x,y),M=new Set(["negro","cromo","plastico","cartel","cobre","luz","rojo","ventana","parabrisas","aviso","placa","caratula"]),S=/^(casa|edificio|cerca|caseta|pulperia)/,b=(I,te,ye=!0,Me=!1)=>{let De=new He;for(let ve in te){if(!u[ve]){console.warn("falta",ve);continue}let ut={};for(let at of te[ve])(ut[Math.floor(at[0].elements[12]/55)]||=[]).push(at);for(let at of Object.values(ut)){let Ve=[];for(let $e of u[ve]){if((Me||t.low&&S.test(ve))&&["negro","cromo","plastico","acero"].includes($e.material))continue;let et=new pn($e.geometry,ve==="murete"&&$e.material==="logo"?l.logoB:l[$e.material]||l.acero,at.length),tt=["cristal","logo","malla"].includes($e.material);at.forEach(([dt,Fn],Tt)=>{et.setMatrixAt(Tt,dt.clone().multiply($e.matrix)),($e.material==="repello"||$e.material==="carro")&&et.setColorAt(Tt,De.set(Fn||"#e9e4d8"))}),et.castShadow=ye&&!tt&&!(M.has($e.material)&&(t.lite||S.test(ve))),et.receiveShadow=!0,et.computeBoundingSphere(),et.userData.noMirror=t.lite&&M.has($e.material)&&!["ventana","luz"].includes($e.material),et.name=ve,I.add(et),Ve.push([et,$e.levels])}if(I.isWorld){let $e=0,et=new cn,tt=new F;for(let dt of u[ve])dt.geometry.boundingSphere||dt.geometry.computeBoundingSphere(),et.copy(dt.geometry.boundingSphere).applyMatrix4(dt.matrix),$e=Math.max($e,et.center.length()+et.radius),tt.y=Math.max(tt.y,et.center.y);$e=Math.max(1,$e-tt.y),za(Ve,at.map(([dt])=>tt.clone().applyMatrix4(dt)),$e*at[0][0].getMaxScaleOnAxis(),u[ve].errors,e.view)}}delete te[ve]}};p="bosque";for(let[I,te,ye,Me,De,ve]of e.close)x("arbol_"+I,te,ye,Me,De,ve);p="sub";let T=[-3,0,3],N=[-9,7],C=Ue+.02,A=[],R=(I,te,ye=.35,Me=10)=>f.add(I,te,ye,.017,Me),O=(I,te,ye,Me=C)=>{te.forEach(at=>{h.lattice(W(I,Me,at),[[.3,.62],[2.4,.56],[4.4,.5],[6.4,.45],[8.4,.4],[ye,.36]],.1,.055),h.box(I,Me-.3,at,1.9,.62,1.9,"#ffffff","block")});let De=te[0],ve=te.at(-1),ut=Math.round((ve-De)/1.05);for(let at of[0,.72])for(let Ve of[-.36,.36])h.bar(W(I+Ve,Me+ye-at,De),W(I+Ve,Me+ye-at,ve),.09);for(let at=0;at<ut;at++){let Ve=st(De,ve,at/ut),$e=st(De,ve,(at+1)/ut);for(let et of[-.36,.36])h.bar(W(I+et,Me+ye-(at%2?.72:0),Ve),W(I+et,Me+ye-(at%2?0:.72),$e),.05);h.bar(W(I-.36,Me+ye,Ve),W(I+.36,Me+ye,$e),.045)}te.forEach(at=>{h.lattice(W(I,Me+ye,at),[[0,.36],[1.4,.2],[2.8,.03]],.07,.04,void 0,{plates:!1})})};O(23,[-13.5,-1,11.5],11.6),N.forEach((I,te)=>{x("trafo",-14,C-.3,I,v),x("interruptor",7,C,I,v),h.box(3,C,I,34,.06,.5,"#8d9399","block"),T.forEach((Me,De)=>{let ve=I+Me,ut=W(-14+1.05+.06,C-.3+6.42,I-[-1.75,0,1.75][De]*-1.22);ut.x=-12.8,[-9,-2.5].forEach($e=>x("apoyo_barra",$e,C,ve)),x("seccionador",1.8,C,ve,v),x("tc",11.5,C,ve,v),x("seccionador",15.2,C,ve,v),x("pararrayos",19.2,C,ve),h.rod(W(-10,C+5.28,ve),W(-1.6,C+5.28,ve),.05,"#dfe5ea"),R(ut,W(-10,C+5.28,ve),.5),R(W(-1.6,C+5.28,ve),W(.75,C+4.44,ve),.25),R(W(2.85,C+4.44,ve),W(6.66,C+4.46,ve),.3),R(W(7.34,C+5.84,ve),W(11.02,C+4.62,ve),.3),R(W(11.98,C+4.62,ve),W(14.15,C+4.44,ve),.2),R(W(16.25,C+4.44,ve),W(19.2,C+4.36,ve),.3);let at=W(23.36,C+11.1,ve),Ve=W(24.9,C+10.5,ve);h.string(at,Ve),A.push(Ve),R(W(19.2,C+4.36,ve),Ve,-.5,14)});let ye=W(23,C+14.4,I+(te?4.5:-4.5));A[`g${te}`]=ye}),x("caseta",-25,C,-17.5,0,1,"#e8e6e0"),_("pickup",-27,C,14.5,.55),x("materiales",-20,C,18,.3);{let Me=(De,ve)=>x(De,-22.8+ve*Math.cos(1.15),C+1.13,4.2-ve*Math.sin(1.15),1.15);x("camion_plataforma",-22.8,C,4.2,1.15),y.push(ui(-22.8-.6*Math.cos(1.15),C+.012,4.2+.6*Math.sin(1.15),1.15,1.32)),Me("tarima_sacos",.3),Me("tarima_bloque",-1.05),Me("tarima_bloque",-2.4),Me("tarima_cajas",-3.6)}[["tarima_bloque",-13.2,17.6,.1],["tarima_bloque",-11.7,17.8,.04],["tarima_sacos",-13.1,19.1,.12],["tarima_sacos",-11.6,19.3,-.05],["tarima_cajas",-10,18.1,.2],["tarima_bloque",-4.6,18.6,-.08],["tarima_cajas",-3,18.7,.1]].forEach(([I,te,ye,Me])=>x(I,te,C,ye,Me)),x("carrete",-7.6,C,18.7,.5),x("carrete",-6.9,C,17.2,1,.82);let L=(I,te,ye,Me,De)=>{let ve=(Ve,$e)=>{for(let et=0;et<Ve;et++)$e(et)},ut=Math.round((te-I)/3),at=Math.round((Me-ye)/3);ve(ut,Ve=>{x("cerca",I+Ve*3,De,Me),x("cerca",te-Ve*3,De,ye,g)}),ve(at,Ve=>{x("cerca",te,De,Me-Ve*3,v),x("cerca",I,De,ye+Ve*3,-v)})};L(-34,32,-24,21,C),[[-33,-23],[31,-23],[31,20]].forEach(([I,te],ye)=>{h.rod(W(I,C,te),W(I,C+8.5,te),.07),x("luminaria",I,C+8.4,te,ye<2?0:g)}),p="lin";let G=[66,123,180,237,292],q=G.map((I,te)=>{let ye=[-3,-7,-5,-9,-4][te],Me=Gn(I,ye)-.1,De=W(I,Me,ye),ve=.95+te%2*.06,ut=[[0,3.6],[6,2.9],[11,2.32],[15.2,1.83],[18.6,1.44],[21.4,1.12],[23.6,1.08],[25.8,1.03],[28,.98],[30.2,.93],[32.4,.86],[36.2,.05]].map(([Ve,$e])=>[Ve*ve,$e]);h.lattice(De,ut.slice(0,4),.2,.1,void 0,{k:!1}),h.lattice(De,ut.slice(3),.15,.075);for(let Ve of[-3.6,3.6])for(let $e of[-3.6,3.6]){let et=Gn(I+Ve,ye+$e);h.box(I+Ve,et-.8,ye+$e,.95,1.3,.95,"#ffffff","block"),Me>et+.4&&h.bar(W(I+Ve,et+.4,ye+$e),W(I+Ve,Me+.15,ye+$e),.2)}let at=[];return[[21.4,6.2],[25.8,7.4],[30.2,5.4]].forEach(([Ve,$e])=>{Ve*=ve;for(let et of[-1,1]){let tt=W(I,Me+Ve,ye+et*$e),dt=1.05;for(let ot of[-dt,dt]){h.bar(W(I+ot,Me+Ve,ye+et*dt),tt,.11),h.bar(W(I+ot*.92,Me+Ve+1.85,ye+et*dt*.95),tt,.085);for(let Gt of[.3,.55,.78]){let yn=W(I+ot*(1-Gt),Me+Ve,ye+et*st(dt,$e,Gt)),sn=W(I+ot*.92*(1-Gt),Me+Ve+1.85*(1-Gt),ye+et*st(dt*.95,$e,Gt));h.bar(yn,sn,.05)}}for(let ot of[.3,.55,.78])h.bar(W(I+dt*(1-ot),Me+Ve,ye+et*st(dt,$e,ot)),W(I-dt*(1-ot),Me+Ve,ye+et*st(dt,$e,ot)),.05);let Fn=tt.clone().setY(tt.y-.2),Tt=tt.clone().setY(tt.y-1.9);h.rod(tt,Fn,.02),h.string(Fn,Tt),h.box(Tt.x,Tt.y-.12,Tt.z,.5,.06,.06),at.push(Tt.setY(Tt.y-.1));for(let ot of[-1.5,1.5])h.rod(W(Tt.x+ot-.16,Tt.y-.1,Tt.z),W(Tt.x+ot+.16,Tt.y-.1,Tt.z),.012),h.rod(W(Tt.x+ot-.2,Tt.y-.1,Tt.z),W(Tt.x+ot-.11,Tt.y-.1,Tt.z),.035),h.rod(W(Tt.x+ot+.11,Tt.y-.1,Tt.z),W(Tt.x+ot+.2,Tt.y-.1,Tt.z),.035)}}),at.push(W(I,Me+36.2*ve,ye)),h.box(I,Me+3,ye+3.3,.5,.4,.03,"#ffffff"),at}),H=[[0,2,4],[1,3,5]];N.forEach((I,te)=>T.forEach((ye,Me)=>f.add(A[te*3+Me],q[0][H[te][Me]],1.4,.02,26))),[0,1].forEach(I=>f.add(A[`g${I}`],q[0][6],1,.009,20,0));for(let I=0;I<q.length-1;I++)for(let te=0;te<7;te++)f.add(q[I][te],q[I+1][te],te===6?1.8:3.2,te===6?.009:.02,32,te!==6);let ae=vp(u,l,c,e.view);O(318,[-7,7],9.6,Ue);let K=[-3,0,3].map(I=>{let te=W(318.36,Ue+9.1,I),ye=W(319.8,Ue+8.6,I);h.string(te,ye);let Me=W(317.64,Ue+9.1,I),De=W(316.2,Ue+8.7,I);return h.string(Me,De),f.add(De,ye,.9,.017,12),[De,ye]});x("trafo",330,Ue-.3,11.5,0,.74);for(let I=0;I<6;I++)f.add(q[4][I],K[[0,2,0,2,1,1][I]][0],1.2,.02,22);[-1.75,0,1.75].forEach((I,te)=>f.add(K[te][1],W(330+I*1.22*.74,Ue+4.6,11.5+1.05*.74),.9,.015,14)),L(312,342,-11,19,Ue);let j=[];for(let I=0;I<9;I++)j.push(Hn.x0+I*Hn.step);let Z=j.map((I,te)=>(x(te%2?"poste_trafo":"poste",I,Ue,-1),[1.12,-.42,-1.12].map(ye=>W(I+.17,Ue+11.2,-1+ye)).concat(W(I+.26,Ue+7.6,-1))));for(let I=0;I<3;I++)f.add(K[2-I][1],Z[0][I],.7,.012,18);for(let I=0;I<Z.length-1;I++)for(let te=0;te<4;te++)f.add(Z[I][te],Z[I+1][te],te===3?.8:.6,te===3?.022:.011,18);for(let I=0;I<Z.length-1;I++)f.add(W(j[I],Ue+6.38,-.8),W(j[I+1],Ue+6.38,-.8),.9,.02,16,0);j.forEach((I,te)=>{te!==1&&(x("luminaria",I,Ue+7.05,-.82,0),e.lamps.push(W(I,Hn.y+.05,Hn.z)))}),p="pue";let Le=["#f0e6d0","#e9d2a8","#d9e3ea","#e8c9b4","#cfe0d4","#f3efe6","#b9cfe2","#ecdca6","#e3b8a0","#c9d6c0"],Xe=["casa_a","casa_b","casa_c","casa_d"],ne=0,Pe=0,ue=(I,te,ye,Me)=>di.porch.set([te,ye,Me,1],I*4),Se=(I,te,ye,Me,De=[])=>{for(let ve=ye,ut=0;ve<Me;ve+=13.2,ut++){let Ve=De[ut]||Xe[(ne*7+ut*3+(ut>>1))%4],$e=Math.cos(te);x(Ve,ve,Ue,I,te,1,Le[(ne*3+ut*7)%10]),ne++;let et={casa_a:[-.125,3.95],casa_b:[.925,4.25],casa_c:[1.7,4.35],casa_d:[1.075,4.75]}[Ve];et&&ue(Pe*Ni.n+ut,ve+et[0]*$e,I+(et[1]-.1)*$e,ve)}Pe++};Se(-14.5,0,405,560),Se(-28,g,405,560),t.lite&&(p="pue2"),Se(-55,0,403,560,[,"edificio_a",,,"edificio_b",,,"edificio_a",,,,"edificio_b"]),Se(-73,g,405,560,[,,,"edificio_b",,,,,"edificio_a"]),p="pue",[0,2,4,6,8,10].forEach((I,te)=>{let ye=405+I*13.2,Me=Z[Math.min(8,Math.max(2,Math.round((ye-346)/26)))][3];f.add(Me,W(ye+1.5,Ue+3.3,-10.3),.5,.012,12)}),_("sedan",446,Ue+.06,6,0,"#3c5a86"),_("pickup",522,Ue+.06,5.6,0),x("pulperia",500,Ue,-2.6,0,1,"#7fc4d6"),ue(Ha*Ni.n,500,-.75,500),_("sedan",424,Ue+.05,-38.5,g,"#9aa3ab"),_("pickup",520,Ue+.05,-41.5,0);let be=j[1];x("camion_canasta",be-.6,Ue+.06,4.95,0),x("canasta_brazo",be-1.7,Ue+1.11,4.95,1.27);for(let I=0;I<6;I++)x("cono",be-6+I*2.6,Ue+.065,6.7+(I===0||I===5?-.9:0));let Ne=484,V=13.9;x("murete",Ne,Ue,V),x("medidor_cara",Ne,Ue,V),x("medidor_vidrio",Ne,Ue,V);{let I=W(Ne+.02,Ue+5.42,V+.55);f.add(Z[5][3],I,.9,.014,20)}let z=document.createElement("canvas");z.width=z.height=t.lite?512:1024;let fe=new ks(z);fe.flipY=!1,fe.colorSpace=$t,fe.anisotropy=8,l.caratula=new Pt({map:fe,emissiveMap:fe,emissive:"#ffffff",emissiveIntensity:.05,roughness:.5,color:"#a9aeb6"}),e.face=l.caratula;let U=z.getContext("2d");U.scale(z.width/1024,z.width/1024);let $=48213.4,pe=0,Ae=()=>{$+=.1,pe++;let I=(De,ve)=>U.font=`${De} ${ve}px Saira, sans-serif`;U.fillStyle="#e9edf2",U.fillRect(0,0,1024,1024),U.strokeStyle="#c3cad3",U.lineWidth=6,U.beginPath(),U.arc(512,512,488,0,7),U.stroke(),U.textAlign="center",U.fillStyle="#0b1e66",I(700,74),U.fillText("ENERGY",512,180),I(500,28),U.fillText("MEDIDOR ELECTR\xD3NICO MULTIFUNCI\xD3N",512,222),U.fillStyle="#23282f",U.beginPath(),U.roundRect(206,258,612,282,22),U.fill();let te=U.createLinearGradient(0,280,0,520);te.addColorStop(0,"#b9c8a4"),te.addColorStop(1,"#a5b58f"),U.fillStyle=te,U.beginPath(),U.roundRect(232,282,560,234,10),U.fill();let ye=(De,ve,ut,at,Ve,$e)=>{let et=[[1,1,1,1,1,1,0],[0,1,1,0,0,0,0],[1,1,0,1,1,0,1],[1,1,1,1,0,0,1],[0,1,1,0,0,1,1],[1,0,1,1,0,1,1],[1,0,1,1,1,1,1],[1,1,1,0,0,0,0],[1,1,1,1,1,1,1],[1,1,1,1,0,1,1]][De],tt=at*.17,dt=Ve/2;[[tt,0,at-2*tt,tt],[at-tt,tt,tt,dt-tt*1.2],[at-tt,dt+tt*.2,tt,dt-tt*1.2],[tt,Ve-tt,at-2*tt,tt],[0,dt+tt*.2,tt,dt-tt*1.2],[0,tt,tt,dt-tt*1.2],[tt,dt-tt/2,at-2*tt,tt]].forEach(([Fn,Tt,ot,Gt],yn)=>{U.fillStyle=et[yn]?"#1c2418":"rgba(28,36,24,.07)",U.fillRect(ve+Fn,ut+Tt,ot,Gt)})};[...$.toFixed(1).replace(".","")].forEach((De,ve)=>ye(+De,262+ve*80+(ve===5?12:0),336,60,118)),U.fillStyle="#1c2418",U.fillRect(664,444,11,11),I(600,34),U.textAlign="right",U.fillText("kWh",780,500),U.textAlign="left",I(600,26),U.fillText("240 V",256,318),U.fillText("A  B  N",400,318),U.fillText(["\u25B8","\u25B8\u25B8","\u25B8\u25B8\u25B8"][pe%3],690,318),U.fillText("01  ENERG\xCDA ACTIVA",256,500),U.fillStyle="#0b1e66",U.textAlign="center",I(600,34),U.fillText("CL200   240 V   3W   60 Hz",512,606),I(500,27),U.fillText("TIPO 2S   TA 30   Kh 1",512,646),U.fillStyle="#fff",U.fillRect(300,676,424,122),U.fillStyle="#14161a";let Me=322;for(let De=0;Me<700;De++){let ve=[3,6,3,9,4,3,7][De*5%7];De%2===0&&U.fillRect(Me,690,ve,66),Me+=ve}I(500,26),U.fillText("504  2564  9918",512,786),U.fillStyle=pe%2?"#d11a1a":"#5a1212",U.beginPath(),U.arc(250,736,13,0,7),U.fill(),U.fillStyle="#2c333b",U.beginPath(),U.arc(774,736,24,0,7),U.fill(),U.fillStyle="#0c0f12",U.beginPath(),U.arc(774,736,15,0,7),U.fill(),fe.needsUpdate=!0};Ae(),document.fonts?.load("600 40px Saira").then(Ae).catch(()=>{}),await n(),p="tel";let oe=586,Ee=-20,Be=(I,te=6)=>ye=>Math.floor(ye/I*te)%2?"#f1f2f2":"#c43d16";x("cimiento",oe,Ue,Ee),x("armado",571,Ue,-28),x("materiales",597,Ue,-3.5,.4),x("reflector",578.5,Ue,-11.5,2.35),x("reflector",597.5,Ue,-28,-.9),x("materiales",604,Ue,-24,1.9);let Ge="#c43d16",lt="#f1f2f2",xt=(I,te,ye,Me)=>{let De=([Ve,$e],et)=>W(te.x+(et===0||et===3?-$e:$e),te.y+Ve,te.z+(et<2?$e:-$e)),ve=(Ve,$e,et=.5)=>Ve.clone().lerp($e,et),ut=ye.length-1,at=(Ve,$e,et)=>{I.rod(Ve.clone().add(W(0,-.035*et,0)),Ve.clone().add(W(0,.02*et,0)),.23,$e);for(let tt=0;tt<8;tt++){let dt=tt*g/4;I.rod(W(Ve.x+Math.cos(dt)*.185,Ve.y-.06,Ve.z+Math.sin(dt)*.185),W(Ve.x+Math.cos(dt)*.185,Ve.y+.06,Ve.z+Math.sin(dt)*.185),.018,"#9aa2a8")}};for(let Ve=0;Ve<ut;Ve++){let $e=ye[Ve],et=ye[Ve+1],tt=Me(Ve);for(let ot=0;ot<4;ot++){let Gt=(ot+1)%4,yn=De($e,ot),sn=De(et,ot),mt=De($e,Gt),E=De(et,Gt),B=ve(sn,E),se=ot%2?[.03,.46,.46]:[.46,.46,.03];I.rod(yn,sn,.115,tt),at(yn,tt,1),at(sn,tt,-1),I.bar(yn,B,.13,tt),I.bar(mt,B,.13,tt),I.bar(sn,E,.12,tt);for(let[J,ee]of[[yn,sn],[mt,E]]){let ze=ve(J,B,.5),Qe=ve(J,B,.75);I.bar(ve(J,ee,.5),ze,.07,tt),I.bar(ee,ze,.07,tt),I.bar(ve(ee,B,.5),Qe,.06,tt)}I.box(B.x,B.y-.3,B.z,...se,tt);for(let[J,ee]of[[yn,.16],[mt,.16],[sn,-.62],[E,-.62]])I.box(st(J.x,B.x,.06),J.y+ee,st(J.z,B.z,.06),se[0]*(ot%2?1:.85),.42,se[2]*(ot%2?.85:1),tt);I.bar(B,ve(De(et,Gt),De(et,(Gt+1)%4)),.075,tt)}let dt=W(te.x,te.y+$e[0],te.z+$e[1]-.28),Fn=W(te.x,te.y+et[0],te.z+et[1]-.28),Tt=Math.round((et[0]-$e[0])/.3);for(let ot of[-.22,.22])I.rod(dt.clone().add(W(ot,0,0)),Fn.clone().add(W(ot,0,0)),.022,"#d6dbdf");for(let ot=0;ot<Tt;ot++){let Gt=ve(dt,Fn,(ot+.5)/Tt);I.rod(Gt.clone().add(W(-.22,0,0)),Gt.clone().add(W(.22,0,0)),.014,"#d6dbdf")}for(let ot=0;ot<3;ot++){let Gt=ve(dt,Fn,(ot+.5)/3),yn=[];for(let sn=0;sn<=6;sn++){let mt=g*sn/6;yn.push(W(Gt.x+Math.cos(mt)*.36,Gt.y,Gt.z-Math.sin(mt)*.62))}for(let sn=0;sn<6;sn++)I.rod(yn[sn],yn[sn+1],.013,"#d6dbdf")}for(let ot of[.3,.5,.7]){let Gt=W(Math.cos(g*ot)*.36,0,-Math.sin(g*ot)*.62);I.rod(dt.clone().add(Gt),Fn.clone().add(Gt),.011,"#d6dbdf")}for(let ot=0;ot<4;ot++)I.rod(W(te.x+.42+ot*.06,te.y+$e[0],te.z+$e[1]-.2),W(te.x+.42+ot*.06,te.y+et[0],te.z+et[1]-.2),.02,"#1b1d21")}},Nt=W(oe,Ue+1.42,Ee);xt(h,Nt,[[0,3],[3.2,2.74],[6.4,2.48]],I=>I?lt:Ge);{let I=Nt.y+6.4,te=2.3;for(let ye=0;ye<13;ye++)h.box(oe-te+.18+ye*.355,I+.02,Ee+1.05,.33,.04,1.7,"#8f979d");for(let ye of[-te,0,te])for(let Me of[.25,1.9])h.rod(W(oe+ye,I,Ee+Me),W(oe+ye,I+1.05,Ee+Me),.024,"#e0a51c");for(let ye of[.55,1.05]){h.rod(W(oe-te,I+ye,Ee+1.9),W(oe+te,I+ye,Ee+1.9),.02,"#e0a51c");for(let Me of[-te,te])h.rod(W(oe+Me,I+ye,Ee+.25),W(oe+Me,I+ye,Ee+1.9),.02,"#e0a51c")}}let k=W(oe+7.81,0,Ee+7.81),It=W(.55,0,.835);x("grua_base",k.x+It.x*1.55,Ue,k.z+It.z*1.55,Math.atan2(-It.z,It.x)),x("grua_torre",k.x,Ue+1.5,k.z,g*.75);let yt=new wt,Ct=new $s(l),Oe=Ue+1.5+e.tip[1];yt.position.set(oe,Oe,Ee),c.add(yt),xt(Ct,W(0,10.9-Oe,0),[[0,2.46],[2.5,2.26],[5,2.06]],I=>I?lt:Ge);let Vt=18.4-Oe;for(let I of[-2.05,2.05])for(let te of[-2.05,2.05])Ct.rod(W(0,Vt-.85,0),W(I,15.9-Oe,te),.016,"#4a4f55");for(let I of[-.09,.09])Ct.rod(W(I,Vt+.1,0),W(I,-.2,0),.011,"#4a4f55");Ct.build(yt);{let I={grua_gancho:[[ui(0,Vt,0,.4)]]};b(yt,I)}_("pickup",577,Ue,-41,.32);for(let I=0;I<5;I++)x("cono",566+I*4.2,Ue,1.5);let re=ei,qe=re.y+.25,P=46;h.box(re.x,re.y-.8,re.z,20,1.02,18,"#ffffff","block"),L(re.x-9,re.x+9,re.z-9,re.z+9,re.y+.2);let w=[];for(let I=0;I<=15;I++){let te=I/15;w.push([P*(1-Math.pow(1-te,1.14)),st(2.7,.62,Math.pow(te,.82))])}h.lattice(W(re.x,qe,re.z),w,.17,.078,Be(P,7));for(let I of[-2.7,2.7])for(let te of[-2.7,2.7])h.box(re.x+I,re.y+.1,re.z+te,.9,.4,.9,"#ffffff","block");let Y=I=>{let te=1-Math.pow(1-Yt(I/P),.8771929824561404);return st(2.7,.62,Math.pow(te,.82))};for(let I=0;I<40;I++){let te=I*P/40,ye=Y(te)+.12,Me=Y(te+P/40)+.12;for(let De of[-.2,.2])h.rod(W(re.x+De,qe+te,re.z+ye),W(re.x+De,qe+te+P/40,re.z+Me),.02,"#9aa2a8");for(let De=0;De<4;De++){let ve=De/4,ut=st(ye,Me,ve);h.rod(W(re.x-.2,qe+te+ve*P/40,re.z+ut),W(re.x+.2,qe+te+ve*P/40,re.z+ut),.011,"#9aa2a8")}for(let De=0;De<6;De++)h.rod(W(re.x-.5-De*.055,qe+te,re.z+ye-.08),W(re.x-.5-De*.055,qe+te+P/40,re.z+Me-.08),.02,"#1b1d21");h.bar(W(re.x-.86,qe+te,re.z+ye-.11),W(re.x+.25,qe+te,re.z+ye-.11),.04,"#9aa2a8")}for(let I of[P-1.9,P-8.4])for(let te=0;te<3;te++){let ye=te*g*2/3+.5,Me=Math.sin(ye),De=Math.cos(ye),ve=1.75;for(let ut of[-.75,.75]){h.rod(W(re.x+Me*.4,qe+I+ut,re.z+De*.4),W(re.x+Me*ve,qe+I+ut,re.z+De*ve),.045),h.rod(W(re.x+Me*ve+De*1.55,qe+I+ut,re.z+De*ve-Me*1.55),W(re.x+Me*ve-De*1.55,qe+I+ut,re.z+De*ve+Me*1.55),.042);for(let at of[-1,1])h.rod(W(re.x+Me*.5,qe+I+ut,re.z+De*.5),W(re.x+Me*ve+De*at*1.2,qe+I+ut,re.z+De*ve-Me*at*1.2),.03)}for(let ut of[-1,0,1])x("antena",re.x+Me*(ve+.06)+De*ut*1.32,qe+I,re.z+De*(ve+.06)-Me*ut*1.32,ye)}let ge=Gn(Tn.x,Tn.z),le=W(Tn.x,ge+26,Tn.z),Te=W(re.x,qe+32,re.z),Re=le.clone().sub(Te).setY(0).normalize(),ie=(I,te,ye)=>{let Me=Y(I)+.55,De=Math.sin(te),ve=Math.cos(te);return x("parabola",re.x+De*Me,qe+I,re.z+ve*Me,te,ye),h.rod(W(re.x+De*(Me-.5),qe+I+.4,re.z+ve*(Me-.5)),W(re.x+De*Me,qe+I+.4,re.z+ve*Me),.04),h.rod(W(re.x+De*(Me-.5),qe+I-.4,re.z+ve*(Me-.5)),W(re.x+De*Me,qe+I-.4,re.z+ve*Me),.04),W(re.x+De*(Me+1.05*ye),qe+I,re.z+ve*(Me+1.05*ye))},he=ie(32,Math.atan2(Re.x,Re.z),1.45);ie(27,-1.45,1),ie(34.5,1.05,1.1),ie(24,-.45,1.15),ie(29.5,.25,.85),h.lattice(W(Tn.x,ge-.3,Tn.z),[[0,2],[5,1.7],[10,1.4],[15,1.1],[20,.85],[25,.7],[28,.6]],.2,.1,Be(28,4));let Ce=Math.atan2(-Re.x,-Re.z),D=W(Tn.x+Math.sin(Ce)*2,le.y,Tn.z+Math.cos(Ce)*2);x("parabola",Tn.x+Math.sin(Ce)*1.1,le.y,Tn.z+Math.cos(Ce)*1.1,Ce,1.8);for(let I=0;I<4;I++)x("gabinete",re.x-6.2+I*1.35,re.y+.22,re.z+5.6,0,1.25);x("planta",re.x+5.8,re.y+.22,re.z-5.8,0),x("bastidor",re.x-4.2,re.y+.22,re.z+3.9,0),h.rod(W(re.x,qe+P,re.z),W(re.x,qe+P+3.4,re.z),.025),e.beacons.push(W(re.x+.55,qe+P+.35,re.z+.55),W(le.x,le.y+2.6,le.z),W(re.x-Y(23)-.1,qe+23,re.z+Y(23)+.1)),h.rod(W(re.x+.55,qe+P,re.z+.55),W(re.x+.55,qe+P+.25,re.z+.55),.04);let ce={};for(let I in m)ce[I]=new wt,ce[I].isWorld=!0,c.add(ce[I]),await n(),b(ce[I],m[I],!0,I==="pue2");await n(),h.build(c),f.build(c),Ss(y,c);let Q=I=>{ce.sub.visible=I<2.3,ce.pue.visible=I>1.95,ce.pue2&&(ce.pue2.visible=I>1.95),ce.tel.visible=I>2.4};await n();let we=hp(o,c,{sombrero:{bone:"Bip01_Head",make:()=>{let I=new ht(new zs([[0,12.5],[6,12.3],[8.6,10],[9.6,4.2],[10,3.4],[17,2.4],[20.5,4.4],[20.7,4],[17,1.8],[9.8,2.6]].map(([ye,Me])=>new Ze(ye,Me)),26),new Pt({color:"#cbb078",roughness:.9,side:Kt})),te=new wt;return I.castShadow=!0,I.rotation.z=-v,I.position.set(9.5,0,0),te.add(I),te}},bolsa:{bone:"Bip01_R_Hand",make:()=>{let I=new wt,te=new Pt({color:"#d9dde2",roughness:.6}),ye=new ht(new Sn(24,13,26),te);ye.castShadow=!0,ye.position.set(30,0,0),I.add(ye);for(let Me of[-1,1]){let De=new ht(new va(7,.5,5,12,Math.PI),te);De.rotation.set(v,0,-v),De.position.set(18,Me*5,0),I.add(De)}return I}},tablilla:{bone:"Bip01_L_Hand",make:()=>{let I=new wt;return u.tablilla.forEach(te=>{let ye=new ht(te.geometry,l[te.material]);ye.applyMatrix4(te.matrix),I.add(ye)}),I.scale.setScalar(100),I.rotation.set(...e.board.r),I.position.set(...e.board.p),I.traverse(te=>te.castShadow=!0),I}}}),xe=we.add,X=W(be-1.7,0,4.95);xe({who:"ingeniera",clip:"revisa",x:-7.2,y:C,z:13.4,ry:-1.9,hold:"tablilla",t:2}),xe({who:"obrero",clip:"senala",x:-8.7,y:C,z:12.7,ry:1,t:4}),xe({who:"electricista",clip:"trabaja",x:6.1,y:C,z:7,ry:v,t:1}),xe({who:"obrero",clip:"camina",x:0,y:C,z:16,walk:[[-12,14.6],[14,14.6],[15.4,15.4],[14,16.2],[-12,16.2],[-13.4,15.4]],t:4}),xe({who:"electricista",clip:"camina",x:0,y:C,z:-1,walk:[[14,.4],[-6,.4],[-7.6,-.9],[-6,-2.2],[14,-2.2],[15.6,-.9]],t:1});{let I=(te,ye)=>Gn(te,ye);xe({who:"obrero",clip:"habla",x:146.2,y:I(146.2,7.4),z:7.4,ry:-1.1,t:3}),xe({who:"electricista",clip:"escucha",x:144.9,y:I(144.9,8.1),z:8.1,ry:1.9,t:7}),xe({who:"ingeniera",clip:"mira",x:144.8,y:I(144.8,6),z:6,ry:.8,t:1})}let de=e.bucket,Ie=1.27;xe({who:"electricista",clip:"trabaja",x:X.x+Math.cos(Ie)*de[0],y:Ue+1.11+de[2],z:X.z-Math.sin(Ie)*de[0],ry:g-.3,t:5}),xe({who:"obrero",clip:"senala",x:be-5.2,y:Ue+.06,z:6.6,ry:2.3,t:9}),xe({who:"ingeniera",clip:"revisa",x:be-6.6,y:Ue+.06,z:6,ry:1.9,hold:"tablilla",t:6});let me=xp(u,l,c,e.view,{x0:590,x1:335,y:Ue+.06,z:9,speed:10.5,paint:"#8c2f2a"});{let I=new wt,te=(ye,Me,De,ve)=>{let ut=new ht(new Ai(ye,ye,Me,12).translate(0,De+Me/2,0),ve);ut.castShadow=!0,I.add(ut)};te(.0034,.165,0,l.cromo),te(.0105,.014,.158,l.negro),te(.0148,.098,.17,l.amarillo),te(.0158,.02,.196,l.negro),te(.0128,.012,.266,l.negro),I.traverse(ye=>{ye.userData.noMirror=!0}),c.add(I),xe(zv(Ne,V,I))}{let I=(ve,ut,at,Ve)=>{let $e={obrero:"#8a5a3c",electricista:"#4a2c1e",ingeniera:"#b98262"}[ve];xe({who:ve,y:Ue+.2,dress:{shirt:ut,pants:at,skin:$e,hair:ve==="ingeniera"?"#1d120c":"",band:Ve.band,long:Ve.long},...Ve})},te=(ve,ut,at,Ve=.42)=>[[ve,at-Ve],[ut,at-Ve],[ut+.8,at],[ut,at+Ve],[ve,at+Ve],[ve-.8,at]],ye="#2f466e",Me="#4b4438",De="#1f242c";I("electricista","#c9402f",ye,{clip:"camina",walk:te(392,452,3.15),t:20}),I("ingeniera","#e7d9c4",ye,{clip:"camina",walk:te(392,452,3.15,.2),t:20.4,s:.94}),I("obrero","#3f7a5a",Me,{clip:"camina",walk:te(430,512,3.1),t:66,hat:"sombrero",long:1,s:.97}),I("ingeniera","#b5495b",De,{clip:"camina",walk:te(404,470,11.75),t:30,hold:"bolsa",s:.93}),I("electricista","#e9ecef",De,{clip:"camina",walk:te(462,556,3.2),t:14,band:1}),I("obrero","#d8b13a",ye,{clip:"camina",walk:te(520,562,3),t:6,s:.96}),I("ingeniera","#4f7fb8",ye,{clip:"habla",x:455.6,y:Ue,z:.4,ry:1.9,t:3,s:.94}),I("obrero","#ece7dc",Me,{clip:"escucha",x:456.9,y:Ue,z:-.1,ry:-1.3,t:5,hat:"sombrero"}),I("electricista","#2f6f73",De,{clip:"escucha",x:456.2,y:Ue,z:-1.1,ry:.1,t:9,band:1}),I("ingeniera","#d98a4a",De,{clip:"habla",x:412.4,y:Ue,z:-.6,ry:1.2,t:8,s:.92}),I("ingeniera","#6b4d86",ye,{clip:"escucha",x:413.6,y:Ue,z:-.2,ry:-1.8,t:2,s:.95}),I("obrero","#b9c7d6",ye,{clip:"mira",x:499.2,y:Ue,z:-.1,ry:3,t:1,s:.97}),I("ingeniera","#cf5f6d",ye,{clip:"habla",x:500.5,y:Ue,z:.1,ry:3.4,t:6,s:.93}),I("electricista","#f0efe8",De,{clip:"escucha",x:500,y:Ue+.1,z:-3,ry:0,t:4}),I("obrero","#7d8b4e",Me,{clip:"habla",x:538.5,y:Ue,z:.3,ry:.9,t:7}),I("electricista","#d5533f",ye,{clip:"escucha",x:539.7,y:Ue,z:.9,ry:-2.2,t:3})}xe({who:"obrero",clip:"senala",x:oe-6.2,y:Ue,z:Ee+9,ry:2.6,t:12}),xe({who:"ingeniera",clip:"revisa",x:oe-7.7,y:Ue,z:Ee+8.3,ry:2.2,hold:"tablilla",t:3}),xe({who:"electricista",clip:"agachado",x:oe-3,y:Ue+.33,z:Ee+4.5,ry:g,t:2}),xe({who:"obrero",clip:"trabaja",x:571.5,y:Ue+.02,z:-23.3,ry:g,t:6}),xe({who:"electricista",clip:"camina",x:575,y:Ue,z:-12,walk:[[566,-13.4],[575,-11.4],[589,-10.6],[591,-9.2],[589,-7.8],[575,-7.6],[566,-9.4],[564,-11.4]],t:2}),xe({who:"electricista",clip:"trabaja",x:re.x-3.5,y:re.y+.22,z:re.z+6.9,ry:g,t:3}),xe({who:"obrero",clip:"mira",x:re.x+1.5,y:re.y+.22,z:re.z+6.5,ry:.4}),xe({who:"electricista",clip:"senala",x:oe-1.3,y:Ue+1.42+6.45,z:Ee+1.1,ry:.5,t:5});let ke={uT:e.t,uRes:e.wire.uRes},je=t.lite?.6:1,_e=[[2.35,3.62,Vr(c,ke,{at:[be-.02,Ue+11.02,-.12],dir:[-.1,.55,.5],n:Math.round(210*je),speed:5,spread:.95,life:1.9,period:2.3,burst:.7,chance:.8,floor:Ue+.1,width:.03,px:1.4,power:24,hot:"#ff7a1c",core:"#ffe9c4",flare:.8})],[4.3,5.75,Vr(c,ke,{at:[oe-3,Ue+1.3,Ee+3.45],dir:[.45,.8,.75],n:Math.round(260*je),speed:5.4,spread:.75,life:1.3,period:1.9,burst:1.3,chance:.88,floor:Ue+.32,width:.026,px:1.3,power:20,hot:"#ff7a1c",core:"#ffe9c4",flare:.75})],[1.3,2.75,gp(c,ke,{at:[146,3.4,20],size:[46,6.4,30],n:Math.round(240*je),sun:e.sunDir})]];return{root:c,P:u,sparks:(I,te)=>{for(let[ye,Me,De]of _e)De.visible=!te&&I>ye&&I<Me},read:Ae,crew:we,wind:I=>{yt.rotation.set(Math.sin(I*.62)*.012,Math.sin(I*.31)*.1,Math.sin(I*.5+1)*.012)},zone:Q,drive:ae,cars:(I,te)=>me(I,te),M:l,link:{from:he,to:D}}}function yp(s,e,t){let n=m=>({value:new He(m)}),i={uTop:n("#fff"),uHor:n("#fff"),uLow:n("#444"),uSun:n("#fff"),uDusk:n("#000"),uDir:{value:new F(0,1,0)},uDisc:{value:1},uStar:{value:0},uCloud:{value:.5},uT:{value:0},tN:{value:e},tC:{value:t}},r=m=>new ht(new Hs(1600,40,28),new Ft({side:En,depthWrite:!1,uniforms:i,vertexShader:"varying vec3 d; void main(){ d = position; vec4 p = projectionMatrix * vec4( mat3( modelViewMatrix ) * position, 1. ); gl_Position = p.xyww; gl_Position.z = p.w * .999999; }",fragmentShader:`varying vec3 d; uniform vec3 uTop, uHor, uLow, uSun, uDir, uDusk; uniform float uDisc, uStar, uCloud, uT; uniform sampler2D tN, tC; float h( vec3 p ){ return fract( sin( dot( p, vec3( 12.99, 78.23, 37.72 ) ) ) * 43758.5453 ); }
      void main(){ vec3 n = normalize( d ); float y = n.y, s = max( dot( n, uDir ), 0. ); vec3 c = mix( uHor, uTop, pow( smoothstep( -.02, .75, y ), .58 ) );
        c += uDusk * pow( max( dot( normalize( n.xz + 1e-5 ), normalize( uDir.xz + 1e-5 ) ) * .5 + .5, 0. ), 3. ) * exp( -max( y, 0. ) * 4.2 );
        c += uSun * ( pow( s, 5. ) * .10 + pow( s, 40. ) * .22 ) * ( .35 + .65 * exp( -max( y, 0. ) * 5. ) );
        ${m?"":`vec3 g = n * 210., i = floor( g ); float st = step( .9972, h( i ) ) * smoothstep( .42, .05, length( fract( g ) - .5 ) ) * smoothstep( .03, .3, y ); c += st * uStar * ( .5 + 2. * h( i + 3. ) );
        c += uSun * uDisc * ( smoothstep( .99955, .99975, s ) * 26. + pow( s, 900. ) * 1.2 );
        if( y > .005 && uCloud > .01 ){ vec2 q = n.xz / ( 1. + y ); q.y = -abs( q.y ); vec2 t = vec2( atan( abs( n.z ), -n.x ) / 3.14159265, pow( asin( y ) / 1.3, .66667 ) ), e = ( texture2D( tN, t * vec2( 9., 3.4 ) + uT * .0011 ).rg - .5 ) * vec2( .0016, .0045 ); t += e; t.x = .5 + ( t.x - .5 ) * .985 + sin( uT * .011 ) * .006; t = clamp( t, vec2( .0005 ), vec2( .9995 ) );
          float L = texture2D( tC, vec2( t.x, clamp( t.y, .002, .998 ) * .5 + .5 ) ).r, A = smoothstep( .03, .80, texture2D( tC, vec2( t.x, clamp( t.y, .002, .998 ) * .5 ) ).r ) * uCloud; vec3 amb = uHor * .72 + uTop * .30, cl = mix( amb * .70, amb * .80 + uSun * .46, smoothstep( .24, .80, L ) ) + uDusk * .55 * smoothstep( .3, .9, L ) + uSun * pow( s, 7. ) * .45 * ( 1. - A * .5 ); cl = mix( cl, uHor, .42 * exp( -y * 11. ) );
          float ci = texture2D( tN, vec2( q.x * .9 + q.y * .5, q.y * 2.6 ) + uT * .0004 ).r * .6 + texture2D( tN, q * 3.1 ).g * .4; c = mix( c, amb + uSun * .16, smoothstep( .52, .86, ci ) * .34 * smoothstep( .10, .45, y ) * uCloud ); c = mix( c, cl, A ); }`}
        c = mix( c, uLow, smoothstep( .0, -.12, y ) * ${m?"1.":".0"} ); gl_FragColor = vec4( c, 1. ); }`})),a=r(!1);a.renderOrder=-10,a.frustumCulled=!1;let o=new jn,c=r(!0);o.add(c);let l=new Or(s),u=()=>l.fromScene(o,0,.1,4e3).texture,h=null,f=new ht(new Xt(2,2),new Ft({depthTest:!1,depthWrite:!1,blending:yi,uniforms:{a:{value:null},b:{value:null},k:{value:0},f:{value:0},l:{value:0}},vertexShader:"varying vec2 u; void main(){ u = position.xy; gl_Position = vec4( position.xy, 0., 1. ); }",fragmentShader:"varying vec2 u; uniform samplerCube a, b; uniform float k, l; uniform int f; void main(){ vec3 d = f == 0 ? vec3( 1., -u.y, -u.x ) : f == 1 ? vec3( -1., -u.y, u.x ) : f == 2 ? vec3( u.x, 1., u.y ) : f == 3 ? vec3( u.x, -1., -u.y ) : f == 4 ? vec3( u.x, -u.y, 1. ) : vec3( -u.x, -u.y, -1. ); gl_FragColor = mix( textureLod( a, d, l ), textureLod( b, d, l ), k ); }"})),d=new jn,g=new In(-1,1,1,-1,0,1);return f.frustumCulled=!1,d.add(f),{mesh:a,U:i,bake:u,blend:(m,p,x)=>{h||(h=new Zs(m.mipmaps[0].width,{type:dn,minFilter:Ln,generateMipmaps:!1,depthBuffer:!1}),h.texture.mipmaps=m.mipmaps.map(_=>({..._})),h.texture.isPMREMTexture=!0);let y=f.material.uniforms;return y.a.value=m,y.b.value=p,y.k.value=x,h.texture.mipmaps.forEach((_,M)=>{y.l.value=M,h.viewport.set(0,0,_.width,_.width);for(let S=0;S<6;S++)y.f.value=S,s.setRenderTarget(h,S,M),s.render(d,g)}),s.setRenderTarget(null),h.texture}}}var Mp=new kt;Mp.setAttribute("position",new St([-1,-1,0,3,-1,0,-1,3,0],3));var Hv="varying vec2 vUv; void main(){ vUv = position.xy * .5 + .5; gl_Position = vec4( position.xy, 0., 1. ); }",Wr=14,qr=(s,e,t={})=>{let n=new ht(Mp,new Ft({uniforms:s,vertexShader:Hv,fragmentShader:e,depthTest:!1,depthWrite:!1,...t}));n.frustumCulled=!1;let i=new jn;return i.add(n),{s:i,u:s,m:n.material}},Th=`uniform sampler2D tDepth; uniform mat4 uPI; vec3 viewAt( vec2 uv ){ float d = texture2D( tDepth, uv ).x; vec4 p = uPI * vec4( uv * 2. - 1., d * 2. - 1., 1. ); return p.xyz / p.w; }
  float ign( vec2 p ){ return fract( 52.9829189 * fract( dot( p, vec2( .06711056, .00583715 ) ) ) ); }`;function Sp(s,e){let t=new In(-1,1,1,-1,0,1),n=dn,i=(A={})=>new hn(4,4,{type:n,depthBuffer:!1,minFilter:rn,magFilter:rn,...A}),r=A=>({value:A}),a=i({depthBuffer:!0,samples:e.msaa});a.depthTexture=new _i(4,4,Yn);let o=i(),c=i(),l=i(),u=e.lite?5:6,h=[...Array(u)].map(()=>i()),f=[...Array(u-1)].map(()=>i()),d={tDepth:r(a.depthTexture),uPI:r(new Ye),uVI:r(new Ye)},g=qr({...d,tCol:r(a.texture),uRes:r(new Ze),uP:r(new Ze),uSh:r(new Ze),uT:r(0),uAO:r(1),tShadow:r(null),uSM:r(new Ye),uHas:r(0),uSunDir:r(new F(0,1,0)),uSunCol:r(new He),uVol:r(.5),uFar:r(120),uLamp:r([...Array(Wr)].map(()=>new _t)),uLampC:r([...Array(Wr)].map(()=>new F))},`precision highp sampler2DShadow; varying vec2 vUv; ${Th} uniform mat4 uVI, uSM; uniform vec2 uRes, uP, uSh; uniform float uT, uAO, uVol, uFar, uHas; uniform sampler2D tCol; uniform sampler2DShadow tShadow; uniform vec3 uSunDir, uSunCol; uniform vec4 uLamp[ ${Wr} ]; uniform vec3 uLampC[ ${Wr} ];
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
      gl_FragColor = vec4( vol + gi, ao ); }`),v=qr({...d,t:r(o.texture),uPx:r(new Ze)},`varying vec2 vUv; ${Th} uniform sampler2D t; uniform vec2 uPx; void main(){ float z = viewAt( vUv ).z, W = 0.; vec4 s = vec4( 0. ); for( int x = -2; x <= 2; x ++ ) for( int y = -2; y <= 2; y ++ ){ vec2 u = vUv + vec2( x, y ) * uPx; float w = 1. / ( 1. + abs( viewAt( u ).z - z ) * 6. / max( -z * .06, .25 ) ); s += texture2D( t, u ) * w; W += w; } gl_FragColor = s / W; }`),m=qr({...d,t:r(a.texture),tL:r(c.texture),uFog:r(new He),uGlow:r(new He),uSunDir:g.u.uSunDir,uDens:r(.0011),uFall:r(.012)},`varying vec2 vUv; ${Th} uniform mat4 uVI; uniform sampler2D t, tL; uniform vec3 uFog, uGlow, uSunDir; uniform float uDens, uFall;
    void main(){ vec3 c = texture2D( t, vUv ).rgb; vec4 l = texture2D( tL, vUv ); float d = texture2D( tDepth, vUv ).x; vec3 p = viewAt( vUv ), ro = uVI[3].xyz, rd = ( uVI * vec4( normalize( p ), 0. ) ).xyz; float D = length( p );
      c *= mix( l.a, 1., smoothstep( 1.2, 3., max( c.r, max( c.g, c.b ) ) ) );
      if( d < .99999 ){ float k = rd.y * uFall, od = uDens * exp( -max( ro.y, 0. ) * uFall ) * ( abs( k ) > 1e-4 ? ( 1. - exp( -D * k ) ) / k : D ); float s = pow( max( dot( rd, uSunDir ), 0. ), 6. ); c = mix( c, uFog + uGlow * s, 1. - exp( -max( od, 0. ) ) ); }
      c = min( max( c + l.rgb, vec3( 0. ) ), vec3( 60. ) ); gl_FragColor = vec4( c.r + c.g + c.b >= 0. ? c : vec3( 0. ), 1. ); }`),p=qr({t:r(null),uPx:r(new Ze),uFirst:r(0)},`varying vec2 vUv; uniform sampler2D t; uniform vec2 uPx; uniform float uFirst; vec3 s( float x, float y ){ return texture2D( t, vUv + vec2( x, y ) * uPx ).rgb; }
    vec3 k( vec3 c ){ float b = max( c.r, max( c.g, c.b ) ); return c * mix( 1., max( b - 1.15, 0. ) / max( b, 1e-3 ), uFirst ); }
    void main(){ vec3 a = k( s( 0., 0. ) ) * .125 + ( k( s( -1., -1. ) ) + k( s( 1., -1. ) ) + k( s( -1., 1. ) ) + k( s( 1., 1. ) ) ) * .125 + ( k( s( -2., 0. ) ) + k( s( 2., 0. ) ) + k( s( 0., -2. ) ) + k( s( 0., 2. ) ) ) * .0625 + ( k( s( -2., -2. ) ) + k( s( 2., -2. ) ) + k( s( -2., 2. ) ) + k( s( 2., 2. ) ) ) * .03125; gl_FragColor = vec4( min( a, vec3( 24. ) ), 1. ); }`),x=qr({t:r(null),tB:r(null),uPx:r(new Ze),uK:r(.8)},"varying vec2 vUv; uniform sampler2D t, tB; uniform vec2 uPx; uniform float uK; vec3 s( float x, float y ){ return texture2D( t, vUv + vec2( x, y ) * uPx ).rgb; } void main(){ vec3 a = s( 0., 0. ) * .25 + ( s( -1., 0. ) + s( 1., 0. ) + s( 0., -1. ) + s( 0., 1. ) ) * .125 + ( s( -1., -1. ) + s( 1., -1. ) + s( -1., 1. ) + s( 1., 1. ) ) * .0625; gl_FragColor = vec4( texture2D( tB, vUv ).rgb + a * uK, 1. ); }"),y=qr({t:r(l.texture),tB:r(f[0].texture),uBloom:r(.16),toneMappingExposure:r(1),uLift:r(new F),uGain:r(new F(1,1,1)),uSat:r(1.15),uCon:r(1.08),uVig:r(.25),uT:r(0),uPx:r(new Ze),uSharp:r(0)},`varying vec2 vUv; uniform sampler2D t, tB; uniform float uBloom, uSat, uCon, uVig, uT; uniform vec3 uLift, uGain; uniform vec2 uPx; uniform float uSharp;
    #include <tonemapping_pars_fragment>
    float ign( vec2 p ){ return fract( 52.9829189 * fract( dot( p, vec2( .06711056, .00583715 ) ) ) ); }
    void main(){ vec3 c = texture2D( t, vUv ).rgb;
      if( uSharp > .01 ){ vec3 a = texture2D( t, vUv + vec2( uPx.x, 0. ) ).rgb, b = texture2D( t, vUv - vec2( uPx.x, 0. ) ).rgb, d = texture2D( t, vUv + vec2( 0., uPx.y ) ).rgb, e = texture2D( t, vUv - vec2( 0., uPx.y ) ).rgb; vec3 lo = min( c, min( min( a, b ), min( d, e ) ) ), hi = max( c, max( max( a, b ), max( d, e ) ) ); c = clamp( c + ( c - ( a + b + d + e ) * .25 ) * uSharp, mix( lo, c, .35 ), mix( hi, c, .35 ) ); }
      c += texture2D( tB, vUv ).rgb * uBloom; vec2 q = vUv - .5; c *= 1. - uVig * smoothstep( .15, .75, dot( q, q ) * 1.6 ); c = AgXToneMapping( c );
      c = pow( max( c, 0. ), vec3( 1. / 2.2 ) ); c = c * uGain + uLift * ( 1. - c ); c = ( c - .5 ) * uCon + .5; float l = dot( c, vec3( .2126, .7152, .0722 ) ); c = mix( vec3( l ), c, uSat ); c = pow( clamp( c, 0., 1. ), vec3( 2.2 ) );
      gl_FragColor = vec4( c, 1. );
      #include <colorspace_fragment>
      gl_FragColor.rgb += ( ign( gl_FragCoord.xy + fract( uT ) * 60. ) - .5 ) / 160.; }`,{toneMapped:!1}),_=0,M=0,S=new Ze,b=(A,R)=>{if(A===_&&R===M)return;_=A,M=R,a.setSize(A,R),l.setSize(A,R);let O=Math.max(2,A>>1),L=Math.max(2,R>>1);o.setSize(O,L),c.setSize(O,L),g.u.uRes.value.set(O,L),v.u.uPx.value.set(1/O,1/L),h.forEach((G,q)=>G.setSize(Math.max(2,A>>q+1),Math.max(2,R>>q+1))),f.forEach((G,q)=>G.setSize(h[q].width,h[q].height))},T=(A,R)=>{s.setRenderTarget(R),s.render(A.s,t)};return{size:b,render:(A,R,O)=>{s.setRenderTarget(a),s.clear(),s.render(A,R),d.uPI.value.copy(R.projectionMatrixInverse),d.uVI.value.copy(R.matrixWorld),g.u.uP.value.set(R.projectionMatrix.elements[0],R.projectionMatrix.elements[5]),g.u.uSh.value.set(R.projectionMatrix.elements[8],R.projectionMatrix.elements[9]);let L=O.shadow.map;g.u.uHas.value=L?.depthTexture?1:0,L?.depthTexture&&(g.u.tShadow.value=L.depthTexture,g.u.uSM.value.copy(O.shadow.getMatrix(1))),T(g,o),T(v,c),T(m,l),h.forEach((G,q)=>{let H=q?h[q-1]:l;p.u.t.value=H.texture,p.u.uPx.value.set(1/H.width,1/H.height),p.u.uFirst.value=q?0:1,T(p,G)});for(let G=u-2;G>=0;G--){let q=G===u-2?h[u-1]:f[G+1];x.u.t.value=q.texture,x.u.tB.value=h[G].texture,x.u.uPx.value.set(1/q.width,1/q.height),T(x,f[G])}T(y,null)},compile:()=>[g,v,m,p,x,y].map(A=>{s.setRenderTarget(A===y?null:o);let R=s.compileAsync(A.s,t);return s.setRenderTarget(null),R}),light:g.u,mix:m.u,out:y.u,LAMPS:Wr,target:a}}var ti=Math.PI,wp=13,Ep=.38,Gv={pickup:{fx:1.66,rx:-1.62,w:.8,k:1},sedan:{fx:1.36,rx:-1.34,w:.765,k:.842}},ni=s=>({value:s});function Vv(s,e,t){let{renderer:n,world:i,envs:r,tier:a}=s,{P:o,M:c,crew:l}=i,u=[],h=s.bakeAt(4.46),f=i.root.getObjectByName("calle").material,d=i.root.getObjectByName("acera").material,g=V=>{let z={};return fe=>z[fe]||=(()=>{let U=c[fe]||c.acero,$=U.clone(),pe=U.onBeforeCompile;return/^(luz|ventana|follaje)$/.test(fe)&&($.onBeforeCompile=(Ae,oe)=>{pe.call($,Ae,oe),Ae.uniforms.uLit&&(Ae.uniforms.uLit=ni(V))},$.customProgramCacheKey=()=>"mini-"+fe),fe==="luz"&&($.emissiveIntensity=V*7),$})()},v=new Map,m=V=>(v.has(V)||v.set(V,V.clone()),v.get(V));function p(V,{H:z,foot:fe=1.2,tilt:U=.085,night:$=!1},pe){let Ae=document.getElementById(V);if(!Ae)return;let oe=new jn,Ee=new tn(wp,2,1,400),Be=g($?1:0),Ge=[],lt={uRes:ni(new Ze(1,1)),uT:ni(.35),uMin:ni(1.3),uWire:ni(new He($?"#85888d":"#55585d")),uSky:ni(new He($?"#b4b6ba":"#a3a6ab")),uPulse:ni(new He("#2f7dff")),uPower:ni($?7:1.1)};oe.environment=$?h:r[0][1],oe.environmentIntensity=$?1.5:.85;let xt=new Ws($?"#a9c0ff":"#ffeacb",$?1.5:4.4);xt.position.set($?22:-24,34,26),xt.castShadow=!0,xt.shadow.mapSize.set(a.low?1024:2048,a.low?512:1024),xt.shadow.bias=-6e-4,xt.shadow.normalBias=.03,xt.shadow.radius=2.5,oe.add(xt,xt.target);let Nt=new ht(new Xt(260,34).rotateX(-ti/2),new _a({color:"#050e33",opacity:$?.55:.24}));Nt.receiveShadow=!0,oe.add(Nt);let k={canvas:Ae,ctx:Ae.getContext("2d"),scene:oe,cam:Ee,sun:xt,H:z,own:lt,ticks:Ge,foot:fe,tilt:U,night:$,on:!1,dirty:!0,half:40,w:0,h:0,t:0},It=(ge,{x:le=0,y:Te=0,z:Re=0,ry:ie=0,s:he=1,tint:Ce,cut:D,parent:ce=oe}={})=>{let Q=new wt;Q.position.set(le,Te,Re),Q.rotation.y=ie,Q.scale.setScalar(he);for(let we of o[ge]){let xe=Be(we.material);Ce&&/^(repello|carro)$/.test(we.material)&&(xe=xe.clone(),xe.color.set(Ce));let X=D?x(we,D):we.geometry,de=/^(luz|ventana)$/.test(we.material)?new pn(X,xe,1):new ht(X,xe);de.isInstancedMesh?(de.setMatrixAt(0,we.matrix),de.frustumCulled=!1):(de.matrixAutoUpdate=!1,de.matrix.copy(we.matrix));let Ie=me=>{X.index=we.levels[Math.min(me,we.levels.length-1)],X.index.count||(X.index=we.levels[0])};de.onBeforeRender=()=>Ie(z<7?0:1),de.onBeforeShadow=()=>Ie(1),de.castShadow=!/^(logo|cristal|malla)$/.test(we.material),de.receiveShadow=we.material!=="cristal",Q.add(de)}return ce.add(Q),Q},yt=({dress:ge,...le})=>{let Te=l.add({y:0,parent:oe,dress:ge,...le});return l.list.splice(l.list.indexOf(Te),1),Te.g.traverse(Re=>{Re.isMesh&&(Re.frustumCulled=!1,Re.castShadow=!0,ge||(Re.material=m(Re.material)))}),Te.mixer.update(0),Ge.push(Re=>Te.mixer.update(Re)),Te},Ct=(ge,le,Te,Re)=>Ge.push(ie=>{let he=k.half+Re;ge.position.x+=le*Te*ie,ge.position.x*le>he&&(ge.position.x=-le*he)}),Oe=ge=>{let le=ge.dir||1,Te=yt({clip:"camina",...ge,ry:le*ti/2});return Ct(Te.g,le,l.stride()*(ge.s||1),2),Te},Vt=(ge,{x:le=0,z:Te=0,dir:Re=1,ry:ie=Re>0?0:ti,speed:he=0,tint:Ce}={})=>{let D=Gv[ge],ce=new wt,Q=It(ge,{tint:Ce,parent:ce}),we=[];ce.position.set(le,0,Te),ce.rotation.y=ie,oe.add(ce);for(let xe of[D.fx,D.rx])for(let X of[-1,1]){let de=new wt;de.position.set(xe,Ep*D.k,X*D.w),de.rotation.y=X>0?0:ti,de.scale.setScalar(D.k),we.push([It("rueda",{parent:de}),X]),ce.add(de)}if(Ss([ui(0,.012,0,0,ge==="sedan"?.86:1)],ce).frustumCulled=!1,$){let xe=new ht(new Xt(11,4.4).rotateX(-ti/2).translate(7.6,.03,0),new Ft({transparent:!0,depthWrite:!1,blending:Jn,vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1. ); }",fragmentShader:"varying vec2 u; void main(){ float k = pow( 1. - u.x, 1.6 ) * smoothstep( 0., .06, u.x ) * smoothstep( .5, .12, abs( u.y - .5 ) ); gl_FragColor = vec4( vec3( 1., .86, .62 ) * 1.4, k * .5 ); }"}));ce.add(xe)}if(he){Ct(ce,Re,he,9);let xe=0;Ge.push((X,de)=>{xe+=he*X;for(let[Ie,me]of we)Ie.rotation.z=-xe/(Ep*D.k)*me;Q.position.y=Math.sin(de*7)*.008,Q.rotation.z=Math.sin(de*2.3)*.004})}return ce},re=new Ft({transparent:!0,depthWrite:!1,blending:Jn,vertexShader:"varying vec2 u; void main(){ u = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1. ); }",fragmentShader:"varying vec2 u; void main(){ float d = 1. - smoothstep( 0., 1., length( u ) ); gl_FragColor = vec4( vec3( 1., .72, .4 ), d * d * .55 ); }"}),qe=(ge,le,Te,Re)=>{if(It("luminaria",{x:ge,y:le,z:Te}),!$)return;let ie=new ht(new Xt(13,8).rotateX(-ti/2),re);if(ie.position.set(ge,.02,Te+2),oe.add(ie),Re){let he=new gs("#ffc182",90,17,1.7);he.position.set(ge,le-.3,Te+2.4),oe.add(he)}},P=()=>{let ge=(Q,we)=>new Pt({map:Q.map,normalMap:Q.normalMap,roughnessMap:Q.roughnessMap,aoMap:Q.aoMap,roughness:1,color:we}),Te=(Q,we,xe,X)=>{let de=new Xt(260,we-Q).rotateX(-ti/2).translate(0,xe,(Q+we)/2),Ie=de.attributes.position,me=de.attributes.uv;for(let je=0;je<Ie.count;je++)me.setXY(je,Ie.getX(je),Ie.getZ(je));let ke=new ht(de,X);ke.receiveShadow=!0,oe.add(ke)},Re=ge(d,$?"#c2c6cf":"#e6e3dc"),ie=(Q,we=.2,xe=.18)=>{let X=new ht(new Sn(260,we,xe).translate(0,we/2-.04,Q),Be("concreto"));X.receiveShadow=X.castShadow=!0,oe.add(X)};Te(3.1,9.8,0,ge(f,$?"#a4a9b4":"#b9bcc0")),Te(-1.3,3,.14,Re),ie(-1.35,.2,.1),ie(3.05),ie(9.85),Te(9.9,30,.14,Re);let he=new Pt({color:"#e9e6da",roughness:.7,polygonOffset:!0,polygonOffsetFactor:-3}),Ce=38,D=new pn(new Xt(2.6,.15).rotateX(-ti/2),he,Ce),ce=new Ye;for(let Q=0;Q<Ce;Q++)D.setMatrixAt(Q,ce.makeTranslation((Q-Ce/2)*6.8,.012,6.45));D.receiveShadow=!0,D.frustumCulled=!1,oe.add(D)},w={uT:ni(0),uRes:lt.uRes};return e||Ge.push((ge,le)=>{w.uT.value=le}),k.clock=w,pe({s:k,scene:oe,model:It,person:yt,walker:Oe,vehicle:Vt,lamp:qe,street:P,steel:()=>new $s({acero:Be("acero"),aislador:Be("aislador"),concreto:Be("concreto")},!0),mat:Be,clock:w,wires:()=>Kc(lt),tick:ge=>Ge.push(ge)}),u.push(k),k}function x(V,[z,fe,U]){let $=V.geometry.clone(),pe=$.attributes.position,Ae=V.matrix.elements[5],oe=V.matrix.elements[13];for(let Ee=0;Ee<pe.count;Ee++){let Be=pe.getY(Ee)*Ae+oe;Be>z&&pe.setY(Ee,((Be<fe?z+(Be-z)*U:Be-(fe-z)*(1-U))-oe)/Ae)}return $.computeBoundingSphere(),$.computeBoundingBox(),$}let y=(V,z)=>fe=>Math.floor(fe/V*z)%2?"#f1f2f2":"#c43d16",_=(V,z,fe,U=10.5)=>{let $=V.steel(),pe=Be=>st(1.15,.34,Math.pow(Be/U,.85)),Ae=[...Array(9)].map((Be,Ge)=>[U*Ge/8,pe(U*Ge/8)]);$.lattice(W(z,0,fe),Ae,.11,.05,y(U,7),{plates:!1}),$.rod(W(z,U,fe),W(z,U+1.4,fe),.025),$.build(V.scene);for(let Be=0;Be<3;Be++){let Ge=Be*ti*2/3+.5;V.model("antena",{x:z+Math.sin(Ge)*.85,y:U-.9,z:fe+Math.cos(Ge)*.85,ry:Ge,s:.75})}[[6.4,.7,.8],[7.6,-.9,.62],[4.9,-.35,.7]].forEach(([Be,Ge,lt])=>V.model("parabola",{x:z+Math.sin(Ge)*(pe(Be)+.3),y:Be,z:fe+Math.cos(Ge)*(pe(Be)+.3),ry:Ge,s:lt}));let oe=new Pt({color:"#5a0806",emissive:"#ff2a12"}),Ee=new ht(new Hs(.13,12,8),oe);Ee.position.set(z,U+.2,fe),V.scene.add(Ee),V.tick((Be,Ge)=>{oe.emissiveIntensity=.4+9*Math.pow(.5+.5*Math.sin(Ge*4.4),2)}),e||mp(V.scene,V.clock,{at:[z,U-.7,fe+1.4],color:V.s.night?"#a9b8de":"#7084b8",alpha:V.s.night?.42:.6})},M=V=>({hot:"#ff6a00",core:V?"#ffb938":"#ffab00",day:!V}),S=(V,z,{y:fe=.1,z:U=2.2,cones:$=[-10.4,-8.8,.4,2]}={})=>{let pe=new wt;pe.position.set(z,0,U),V.scene.add(pe),V.model("poste_trafo",{y:fe,parent:pe}),V.model("camion_canasta",{x:-4.6,z:2.6,parent:pe}),Ss([ui(-4.9,.012,2.6,0,1.25)],pe).frustumCulled=!1;let Ae=V.model("canasta_brazo",{x:-5.7,y:1.05,z:2.6,ry:.42,parent:pe});V.person({who:"electricista",clip:"trabaja",x:4.8,y:8.1,ry:ti/2-.1,t:5,parent:Ae}),e||V.tick((oe,Ee)=>{Ae.rotation.y=.42+Math.sin(Ee*.35)*.05}),$.forEach((oe,Ee)=>V.model("cono",{x:oe,z:3.9+(Ee%3?.1:-.6),parent:pe})),e||Vr(pe,V.clock,{at:[-.25,10.75,.35],dir:[-.2,.5,.5],n:150,speed:4.6,life:1.7,period:2.5,burst:.65,chance:.82,floor:.05,width:.045,px:1.5,power:3.2,flare:1,...M(V.s.night)})},b="#2b3a55",T="#6b6048",N={obrero:"#8a5a3c",electricista:"#4a2c1e",ingeniera:"#b98262"},C=(V,z,fe=b)=>({who:V,y:.14,dress:{shirt:z,pants:fe,skin:N[V],hair:V==="ingeniera"?"#1d120c":""}}),A={"mini-calle":V=>p(V,{H:15.9,foot:3.45,tilt:.185,night:!0},z=>{z.street();let fe=z.wires(),U=[-78,-52,-26,0,26,52,78].map(pe=>pe+14);U.forEach((pe,Ae)=>{pe!==14&&(z.model(Ae%2?"poste":"poste_trafo",{x:pe,y:.1,z:2.2}),z.lamp(pe,7.05,2.4,Math.abs(pe)<45))});for(let pe=0;pe<U.length-1;pe++)for(let[Ae,oe,Ee]of[[11.3,3.32,.02],[11.3,1.78,.02],[11.3,1.08,.02],[7.7,2.2,.03]])fe.add(W(U[pe]+.17,Ae,oe),W(U[pe+1]+.17,Ae,oe),.7,Ee,18);fe.build(z.scene),S(z,14);let $=new gs("#ffe2b8",160,22,1.6);$.position.set(8,6,10),z.scene.add($),z.person({who:"obrero",clip:"senala",x:17.4,y:.14,z:1.6,ry:-2.2,t:9}),z.person({who:"ingeniera",clip:"revisa",hold:"tablilla",x:18.8,y:.14,z:1.9,ry:-1.6,t:3}),z.walker({...C("obrero","#3f7a5a",T),x:-14,z:.6,t:2}),z.vehicle("sedan",{x:-20,z:8.2,speed:6.4,tint:"#a12a26"}),z.vehicle("sedan",{x:22,z:8.2,speed:6.4,tint:"#dfe4ea"})}),"mini-tres":V=>p(V,{H:12.7,foot:1.25},z=>{_(z,-9.6,-.6,9.4),z.model("gabinete",{x:-7.5,z:.6}),z.model("gabinete",{x:-6.4,z:.6}),z.person({who:"electricista",clip:"trabaja",x:-7,z:1.75,ry:ti,t:3});let fe=z.model("trafo",{x:0,y:-.32,z:-1.6,ry:.28,s:.86}),U=[-2.135,0,2.135].map(oe=>[oe,6.36,1.1]);z.person({who:"ingeniera",clip:"revisa",hold:"tablilla",x:-2.2,z:3.2,ry:.6,t:2}),z.person({who:"obrero",clip:"senala",x:-.7,z:3.3,ry:-1.2,t:4}),e||(pp(fe,z.clock,[[U[0],U[1]],[U[1],U[2]]],{day:!0,amp:.34,px:2,on:.6,period:1.7,color:"#ff9500"}),U.forEach((oe,Ee)=>Vr(fe,z.clock,{at:oe,dir:[0,1,.3],n:46,speed:3.6,life:1.1,period:1.5+Ee*.37,burst:.5,chance:.85,floor:.4,width:.055,px:1.7,flare:.9,...M(!1)})));let $=.52,pe=new wt;pe.position.set(10.2,0,-1),pe.scale.setScalar($),z.scene.add(pe),z.model("grua_base",{x:1.55,parent:pe}),Ss([ui(0,.02,0,0,2)],pe).frustumCulled=!1;let Ae=z.model("grua_torre",{y:1.5,ry:2.5,parent:pe});e||z.tick((oe,Ee)=>{Ae.rotation.y=2.55+Math.sin(Ee*.3)*.55}),z.model("tarima_bloque",{x:7,z:2.6}),z.model("tarima_sacos",{x:8.5,z:2.7,ry:.1}),z.person({who:"obrero",clip:"habla",x:10.4,z:2.9,ry:1,t:6}),z.person({who:"electricista",clip:"escucha",x:11.8,z:2.7,ry:-1.3,t:1})}),"mini-linea":V=>p(V,{H:16.2,foot:3.45,tilt:.185},z=>{z.street();let fe=.3,U=new wt;U.scale.setScalar(fe),U.position.z=-7,z.scene.add(U);let $=z.steel(),pe=z.wires(),Ae=[-300,-210,-120,-30,60,150,240,330],oe=Ae.map(Ee=>{let Be=W(Ee,0,0),Ge=[[0,3.6],[6,2.9],[11,2.32],[15.2,1.83],[18.6,1.44],[21.4,1.12],[25.8,1.03],[30.2,.93],[32.4,.86],[36.2,.05]];$.lattice(Be,Ge,.26,.13,void 0,{plates:!1});let lt=[];for(let[xt,Nt]of[[21.4,6.2],[25.8,7.4],[30.2,5.4]])for(let k of[-1,1]){let It=W(Ee+k*Nt*.55,xt,k*Nt*.6);for(let Ct of[-1.05,1.05])$.bar(W(Ee+Ct,xt,k),It,.15),$.bar(W(Ee+Ct*.9,xt+1.85,k),It,.12);let yt=It.clone().setY(xt-2);$.string(It,yt),lt.push(yt)}return lt.push(W(Ee,36.2,0)),lt});for(let Ee=0;Ee<Ae.length-1;Ee++)for(let Be=0;Be<7;Be++)pe.add(oe[Ee][Be],oe[Ee+1][Be],Be===6?2:4,Be===6?.02:.03,26,Be!==6);$.build(U),pe.build(U),[[-62,"ocote",.42],[-54,"mango",.36],[-47,"laurel",.4],[-33.5,"mango",.42],[-22,"ocote",.36],[-15,"laurel",.34],[-4,"guanacaste",.4],[8,"laurel",.36],[25,"ocote",.44],[31,"laurel",.34],[37,"mango",.4],[52,"guanacaste",.42],[66,"ocote",.4]].forEach(([Ee,Be,Ge],lt)=>z.model("arbol_"+Be,{x:Ee,z:-8+lt%3*1.7,s:Ge,ry:lt*1.7})),z.vehicle("pickup",{x:-16,z:8.2,speed:6}),z.vehicle("sedan",{x:24,z:4.75,dir:-1,speed:7,tint:"#3c5a86"}),z.person({who:"obrero",clip:"senala",x:13.6,y:.14,z:1.4,ry:-.9,t:2}),z.person({who:"electricista",clip:"mira",x:15,y:.14,z:1.1,ry:-.5,t:5}),z.model("carrete",{x:17.2,y:.14,z:.8,ry:.4}),z.model("materiales",{x:18.8,y:.14,z:.6})}),"mini-poste":V=>p(V,{H:13.4,foot:1.35},z=>{S(z,4.6,{y:0,z:-.4,cones:[-9.6,.6]}),z.model("poste",{x:-11,z:-.4});let fe=z.wires();for(let[U,$,pe]of[[11.2,.7,.02],[11.2,-.84,.02],[11.2,-1.52,.02],[7.6,-.4,.03]])fe.add(W(-10.83,U,$),W(4.77,U,$),.55,pe,40);fe.build(z.scene),z.person({who:"obrero",clip:"senala",x:7.2,z:2.2,ry:-1.8,t:9}),z.person({who:"ingeniera",clip:"revisa",hold:"tablilla",x:8.5,z:2,ry:-1,t:3}),z.model("carrete",{x:10.9,z:.8,ry:.5}),z.model("tarima_cajas",{x:9.6,z:-.6,ry:.1}),z.person({who:"obrero",clip:"habla",x:-9,z:1.9,ry:1.2,t:4}),z.person({who:"electricista",clip:"escucha",x:-7.7,z:1.9,ry:-1.3,t:1})}),"mini-equipo":V=>p(V,{H:4.75,foot:.62},z=>{for(let fe of["murete","medidor_cara","medidor_vidrio"])z.model(fe,{x:3.4,z:-.4,ry:-.18,cut:fe==="murete"?[2.75,5.05,.2]:void 0});z.person({who:"electricista",clip:"trabaja",x:3.55,z:.85,ry:ti-.1,t:1}),z.vehicle("pickup",{x:-3.1,z:-1.2,ry:.22}),z.person({who:"ingeniera",clip:"habla",x:.3,z:1.3,ry:1.2,t:4}),z.person({who:"obrero",clip:"escucha",x:1.5,z:1.2,ry:-1.3,t:7}),z.model("cono",{x:5.2,z:1.2})}),"mini-barrio":V=>p(V,{H:16.2,foot:3.45,tilt:.185,night:!0},z=>{z.street();let fe=["casa_a","casa_c","casa_b","casa_d"],U=["#f0e6d0","#d9e3ea","#e9d2a8","#cfe0d4","#e8c9b4","#f3efe6"];for(let Ae=-5;Ae<=5;Ae++)Ae!==1&&z.model(fe[(Ae+8)%4],{x:Ae*14,z:-9.6,tint:U[(Ae+12)%6]});_(z,14,-8.6,10.4),[[-63,"mango",.62,-3.4],[-49,"laurel",.5,-3],[-35,"mango",.66,-17],[-21,"laurel",.52,-3],[-7,"mango",.5,-3.2],[-13,"guanacaste",.8,-18],[7.4,"laurel",.54,-3.2],[10.4,"mango",.62,-14],[18.6,"ocote",.5,-12],[20.6,"mango",.52,-4],[26,"guanacaste",.8,-18],[35,"mango",.55,-3.2],[42,"ocote",.6,-17],[49,"laurel",.5,-3],[62,"mango",.6,-3.4]].forEach(([Ae,oe,Ee,Be],Ge)=>z.model("arbol_"+oe,{x:Ae,z:Be,s:Ee,ry:Ge*1.3}));let $=z.wires(),pe=[-75,-49,-23,3,29,55,81];pe.forEach((Ae,oe)=>{z.model(oe%2?"poste_trafo":"poste",{x:Ae,y:.1,z:2.2}),z.lamp(Ae,7.05,2.4,Math.abs(Ae)<50)});for(let Ae=0;Ae<pe.length-1;Ae++)for(let[oe,Ee,Be]of[[11.3,3.3,.02],[11.3,1.1,.02],[7.7,2.2,.03]])$.add(W(pe[Ae]+.17,oe,Ee),W(pe[Ae+1]+.17,oe,Ee),.7,Be,18);$.build(z.scene),z.walker({...C("electricista","#c9402f"),x:-12,z:1.3,t:3}),z.walker({...C("ingeniera","#e7d9c4"),x:16,z:.5,dir:-1,t:6,s:.94}),z.person({...C("obrero","#3f7a5a",T),clip:"habla",x:-5.6,z:.4,ry:1.3,t:3}),z.person({...C("ingeniera","#4f7fb8"),clip:"escucha",x:-4.4,z:.4,ry:-1.4,t:5,s:.94}),z.vehicle("sedan",{x:6,z:8.2,speed:6,tint:"#3c5a86"}),z.vehicle("pickup",{x:-14,z:4.75,dir:-1,speed:5}),z.vehicle("sedan",{x:-30,z:8.2,speed:6,tint:"#b7bcc4"})})},R=new hn(4,4,{type:dn,samples:4}),O=n.domElement,L=new In(-1,1,1,-1,0,1),G=new jn,q=new Ft({depthTest:!1,depthWrite:!1,blending:yi,toneMapped:!1,uniforms:{t:ni(R.texture),uBox:ni(new _t),toneMappingExposure:ni(1.15),uNight:ni(0)},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = vec4( position.xy, 0., 1. ); }",fragmentShader:`varying vec2 u; uniform sampler2D t; uniform vec4 uBox; uniform float uNight;
    #include <tonemapping_pars_fragment>
    void main(){ vec4 p = texture2D( t, uBox.xy + u * uBox.zw ); float a = clamp( p.a, 0., 1. ); vec3 c = AgXToneMapping( max( p.rgb, 0. ) / max( a, 1e-3 ) );
      c = pow( max( c, 0. ), vec3( 1. / 2.2 ) ); c = ( c - .5 ) * mix( 1.34, 1.2, uNight ) + .5 + uNight * vec3( 0., .004, .02 ); float l = dot( c, vec3( .2126, .7152, .0722 ) ); c = pow( clamp( mix( vec3( l ), c, 1.3 ), 0., 1. ), vec3( 2.2 ) );
      gl_FragColor = vec4( c, 1. );
      #include <colorspace_fragment>
      gl_FragColor = vec4( gl_FragColor.rgb * a, a ); }`});G.add(new ht(new Xt(2,2),q)),G.children[0].frustumCulled=!1;let H=new He,ae={x:0,to:0};!e&&matchMedia("(hover: hover)").matches&&addEventListener("pointermove",V=>{ae.to=V.clientX/innerWidth-.5},{passive:!0});let K=1;function j(V){let z=V.canvas.getBoundingClientRect(),fe=Math.min(devicePixelRatio||1,a.low?2:a.lite?1.5:2)*K,U=Math.round(z.width*fe),$=Math.round(z.height*fe);if(!U||!$)return!1;if(U===V.w&&$===V.h)return z;V.w=V.canvas.width=U,V.h=V.canvas.height=$,V.dirty=!0,V.own.uRes.value.set(U,$),V.own.uMin.value=1.1*fe;let pe=[Math.max(R.width,U),Math.max(R.height,$)];(pe[0]!==R.width||pe[1]!==R.height)&&R.setSize(...pe);let Ae=+V.canvas.dataset.span||0;V.view=Math.max(V.H,Ae*$/U),V.half=V.view*U/$/2,V.cam.aspect=U/$,V.pan=V.half<22&&+V.canvas.dataset.pan||0;let oe=V.sun.shadow.camera,Ee=Math.min(V.half+5,62);return oe.left=-Ee,oe.right=Ee,oe.top=24,oe.bottom=-16,oe.near=1,oe.far=110,oe.updateProjectionMatrix(),z}function Z(V,z){let fe=V.view/2/Math.tan(wp*ti/360),U=e?0:(z.top+z.height/2)/innerHeight-.5,$=U*.09+ae.x*.1,pe=(V.view/2-V.foot*V.view/V.H)/Math.cos(V.tilt);V.cam.position.set(V.pan+Math.sin($)*fe,pe+Math.sin(V.tilt)*fe,Math.cos($)*Math.cos(V.tilt)*fe),V.cam.lookAt(V.pan,pe,0),V.cam.far=fe+60,V.cam.near=Math.max(1,fe-40),V.cam.updateProjectionMatrix(),V.own.uT.value=e?.35:V.t;let Ae=n.getClearAlpha();n.getClearColor(H),n.setClearColor(0,0),R.viewport.set(0,0,V.w,V.h),R.scissor.set(0,0,V.w,V.h),R.scissorTest=!0,n.shadowMap.needsUpdate=!0,n.setRenderTarget(R),n.clear(),n.render(V.scene,V.cam),n.setRenderTarget(null),q.uniforms.uNight.value=V.night?1:0,V.ctx.clearRect(0,0,V.w,V.h);let oe=O.width,Ee=O.height,Be=n.getPixelRatio();for(let Ge=0;Ge<V.h;Ge+=Ee)for(let lt=0;lt<V.w;lt+=oe){let xt=Math.min(oe,V.w-lt),Nt=Math.min(Ee,V.h-Ge);q.uniforms.uBox.value.set(lt/R.width,(V.h-Ge-Nt)/R.height,xt/R.width,Nt/R.height),n.setViewport(0,0,xt/Be,Nt/Be),n.render(G,L),V.ctx.drawImage(O,0,Ee-Nt,xt,Nt,lt,Ge,xt,Nt)}n.setViewport(0,0,oe/Be,Ee/Be),n.setClearColor(H,Ae),V.live||(V.live=!0,V.canvas.classList.add("is-live"))}let Le=new IntersectionObserver(V=>V.forEach(z=>{let fe=u.find(U=>U.canvas===z.target);fe.on=z.isIntersecting,fe.dirty=!0}),{rootMargin:"60px 0px"}),Xe=async V=>{let z=[],fe=new Map;V.scene.traverse($=>{$.isMesh&&z.push($)});for(let $ of z){let pe=[$.material.uuid,!!$.isInstancedMesh,!!$.isSkinnedMesh,$.receiveShadow,Object.keys($.geometry.attributes)].join();fe.has(pe)||fe.set(pe,$)}let U=[...fe.values()];for(;U.length;){await t();let $=performance.now(),pe=z.map(oe=>oe.visible),Ae=z.map(oe=>oe.frustumCulled);for(z.forEach(oe=>{oe.visible=!1});U.length&&performance.now()-$<7;){let oe=U.shift();oe.visible=!0,oe.frustumCulled=!1,n.shadowMap.needsUpdate=!0,R.viewport.set(0,0,8,8),n.setRenderTarget(R),n.render(V.scene,V.cam),n.getContext().finish(),oe.visible=!1}n.setRenderTarget(null),z.forEach((oe,Ee)=>{oe.visible=pe[Ee],oe.frustumCulled=Ae[Ee]})}await t()};addEventListener("resize",()=>u.forEach(V=>V.dirty=!0));let ne=(async()=>{await s.late;let V=Object.keys(A).filter(z=>document.getElementById(z));for(;V.length;){let z=Ae=>{let oe=document.getElementById(Ae).getBoundingClientRect();return Math.abs(oe.top+oe.height/2-innerHeight*.6)};V.sort((Ae,oe)=>z(Ae)-z(oe));let fe=V.shift();await t();let U=A[fe](fe);await t(),j(U),n.setRenderTarget(R);let $=n.compileAsync(U.scene,U.cam);n.setRenderTarget(null),await $,await Xe(U),U.ticks.forEach(Ae=>Ae(0,U.t));let pe=j(U);pe&&Z(U,pe),Le.observe(U.canvas)}})(),Pe=0,ue=0,Se=0,be=!1,Ne=!1;return ne.then(()=>setTimeout(()=>{Ne=!0},1500),()=>{}),{list:u,render:Z,ready:ne,draw(V,z){if(Ne&&u.some(U=>U.on)&&(V>.028&&V<.2?Se++:Se=Math.max(0,Se-.4),Se>30&&(Se=0,K>.7?K-=.15:be=!0)),ue+=V,Pe++,be&&Pe%2)return;let fe=Math.min(ue,.1);ue=0,ae.x=st(ae.x,ae.to,1-Math.exp(-fe*3)),n.info.reset();for(let U of u){if(!U.on||!fe&&!U.dirty)continue;let $=j(U);$&&(U.t+=fe,U.dirty=!1,fe&&U.ticks.forEach(pe=>pe(fe,U.t)),Z(U,$))}}}}var Si=[{p:[-47,10.5,40],t:[12,9.6,-17],f:39},{p:[-25,4.6,24],t:[-7,4.4,4],f:40},{p:[146.5,6.6,42],t:[151,9,-14],f:47},{p:[357.5,3.2,15.5],t:[373,7.2,-2],f:43},{p:[482.6,1.95,16.35],t:[484.6,1.7,13.6],f:37},{p:[565.5,4.2,5],t:[588.5,8.4,-19],f:47},{p:[693,74,4],t:[660,66.5,-27],f:42}].map(s=>({p:W(...s.p),t:W(...s.t),f:s.f})),Wv=(s,e=.36)=>{let t=i=>i/2-e/(2*Math.PI)*Math.sin(Math.PI*i/e);return(s<e?t(s):s<1-e?e/2+s-e:1-e-t(1-s))/(1-e)},_n=Si.length-1,Ah=new Xi(Si.map(s=>s.p),!1,"centripetal"),qv=s=>s*s*s*(s*(s*6-15)+10),Xv=[1.5,13,16,2.5,5,0],jv=[0,.1,.13,0,.03,0],Kv=Si.slice(1).map((s,e)=>{let t=[0],n=Ah.getPoint(e/_n);for(let i=1;i<=120;i++){let r=Ah.getPoint((e+i/120)/_n);t.push(t[i-1]+n.distanceTo(r)),n=r}return t}),Jv=(s,e)=>{let t=e.clone().sub(s).normalize();return{yaw:Math.atan2(t.x,-t.z),pitch:Math.asin(t.y),far:s.distanceTo(e)}},sl=Si.map(s=>Jv(s.p,s.t)),Tp=s=>Math.atan2(Math.sin(s),Math.cos(s)),Yv=.84,Ap=[0,0,-.135,0,.055,0,0,0];function Rp(s,e){if(s>=_n){let u=Yt(s-_n),h=sl[_n],f=sl[0],d=u<.5,g=ft(0,.42,u)*(1-ft(.58,1,u));return e.pos.copy(d?Si[_n].p:Si[0].p),e.pos.y+=d?7*ft(0,.5,u):11*(1-ft(.5,1,u)),e.yaw=h.yaw+Tp(f.yaw-h.yaw)*qv(u),e.pitch=st(d?h.pitch:f.pitch,Yv,g),e.far=d?h.far:f.far,e.f=st(Si[_n].f,Si[0].f,u),e}let t=Math.min(_n-1,Math.floor(s)),n=s-t,i=Kv[t],r=n*i[120],a=0;for(;a<119&&i[a+1]<r;)a++;Ah.getPoint(Yt((t+(a+(r-i[a])/Math.max(1e-6,i[a+1]-i[a]))/120)/_n),e.pos);let o=Math.sin(Math.PI*n)**2,c=sl[t],l=sl[t+1];return e.pos.y+=Xv[t]*o,e.yaw=c.yaw+Tp(l.yaw-c.yaw)*n,e.pitch=st(c.pitch,l.pitch,n)-jv[t]*o,e.far=st(c.far,l.far,n),e.f=st(Si[t].f,Si[t+1].f,n),e}var Fe=s=>new He(s),Vn=(s,e,t)=>W(s,e,t).normalize(),ws=[{k:0,dir:Vn(-.84,.56,.08),sunC:Fe("#ffe9c8"),sun:6.2,top:Fe("#1a58b4"),hor:Fe("#a5c6ea"),low:Fe("#6b6f55"),fog:Fe("#b4cde6"),glow:Fe("#1c160c"),dens:32e-5,env:.72,lit:0,wet:0,vol:.07,cloud:.96,star:0,exp:1.16,lift:[0,.002,.01],gain:[1.02,1.01,.99],sat:1.34,con:1.38},{k:2.1,dir:Vn(-.84,.56,.08),sunC:Fe("#fff0d6"),sun:6.3,top:Fe("#1853ae"),hor:Fe("#a2c5ec"),low:Fe("#6b6f55"),fog:Fe("#aecae6"),glow:Fe("#141008"),dens:3e-4,env:.72,lit:0,wet:0,vol:.06,cloud:.96,star:0,exp:1.14,lift:[0,.002,.01],gain:[1.02,1.01,.99],sat:1.34,con:1.38},{k:3,dir:Vn(-.88,.38,.05),sunC:Fe("#ffc684"),sun:5.2,top:Fe("#3a70ba"),hor:Fe("#efcfa8"),low:Fe("#6d5c45"),fog:Fe("#c8bcb2"),glow:Fe("#4a2c10"),dens:45e-5,env:.74,lit:0,wet:0,vol:.55,cloud:.92,star:0,dusk:.2,exp:1.17,lift:[.002,.002,.012],gain:[1.02,1,.97],sat:1.28,con:1.32},{k:3.28,dir:Vn(-.91,.22,.03),sunC:Fe("#ff9e52"),sun:3.9,top:Fe("#2b559f"),hor:Fe("#d9b196"),low:Fe("#4c4746"),fog:Fe("#a39aa6"),glow:Fe("#5c2f14"),dens:5e-4,env:.8,lit:.1,wet:.15,vol:.5,cloud:.92,star:0,dusk:.62,exp:1.16,lift:[.001,.003,.016],gain:[1.02,1,.99],sat:1.28,con:1.3},{k:3.5,dir:Vn(-.93,.1,.02),sunC:Fe("#ff7038"),sun:1.3,top:Fe("#1c3f88"),hor:Fe("#8f8aa6"),low:Fe("#2d3346"),fog:Fe("#646c96"),glow:Fe("#5a2c18"),dens:55e-5,env:.92,lit:.42,wet:.6,vol:.2,cloud:.88,star:.05,dusk:.8,exp:1.15,lift:[0,.004,.02],gain:[1,1,1.01],sat:1.26,con:1.26},{k:3.68,dir:Vn(-.94,.045,.01),sunC:Fe("#ff5a30"),sun:0,top:Fe("#132d70"),hor:Fe("#55689e"),low:Fe("#1e263a"),fog:Fe("#38477c"),glow:Fe("#38202a"),dens:6e-4,env:.98,lit:.74,wet:1,vol:0,cloud:.8,star:.15,dusk:.55,exp:1.16,lift:[0,.005,.026],gain:[.99,1,1.03],sat:1.12,con:1.24},{k:4,dir:Vn(-.94,.03,0),sunC:Fe("#ff5a30"),sun:0,top:Fe("#0d2158"),hor:Fe("#465480"),low:Fe("#1c2130"),fog:Fe("#2a3560"),glow:Fe("#1c1830"),dens:7e-4,env:.98,lit:.98,wet:1,vol:0,cloud:.64,star:.32,dusk:.2,exp:1.18,lift:[0,.004,.03],gain:[.99,.99,1.05],sat:1.06,con:1.2},{k:4.45,dir:Vn(-.9,.03,-.2),sunC:Fe("#ff7a50"),sun:0,top:Fe("#0a1846"),hor:Fe("#364470"),low:Fe("#181d2e"),fog:Fe("#212c54"),glow:Fe("#141a34"),dens:8e-4,env:1.02,lit:1,wet:1,vol:0,cloud:.55,star:.5,dusk:0,exp:1.2,lift:[0,.004,.03],gain:[.99,.99,1.04],sat:1.06,con:1.18},{k:4.46,dir:Vn(.45,.62,.55),sunC:Fe("#9db8ff"),sun:0,top:Fe("#0a1846"),hor:Fe("#364470"),low:Fe("#181d2e"),fog:Fe("#212c54"),glow:Fe("#141a34"),dens:8e-4,env:1.02,lit:1,wet:1,vol:0,cloud:.55,star:.5,dusk:0,exp:1.2,lift:[0,.004,.03],gain:[.99,.99,1.04],sat:1.06,con:1.18},{k:5,dir:Vn(.45,.62,.55),sunC:Fe("#9db8ff"),sun:1,top:Fe("#050d2a"),hor:Fe("#1b2858"),low:Fe("#12162a"),fog:Fe("#121b3e"),glow:Fe("#10183a"),dens:7e-4,env:1.1,lit:1,wet:1,vol:.5,cloud:.5,star:.8,exp:1.24,lift:[0,.005,.034],gain:[.98,.99,1.06],sat:1.12,con:1.16},{k:6,dir:Vn(.42,.6,.6),sunC:Fe("#a9c0ff"),sun:1.05,top:Fe("#030820"),hor:Fe("#101c46"),low:Fe("#0d1124"),fog:Fe("#0b1434"),glow:Fe("#0c1434"),dens:5e-4,env:.95,lit:1,wet:1,vol:.35,cloud:.46,star:1,exp:1.28,lift:[0,.005,.034],gain:[.98,.99,1.06],sat:1.12,con:1.16},{k:6.36,dir:Vn(.42,.6,.6),sunC:Fe("#a9c0ff"),sun:0,top:Fe("#0a1a4c"),hor:Fe("#3a4a86"),low:Fe("#1a2036"),fog:Fe("#2a3768"),glow:Fe("#1a1c34"),dens:5e-4,env:.95,lit:.8,wet:0,vol:0,cloud:.7,star:.7,exp:1.24,lift:[0,.005,.034],gain:[.98,.99,1.06],sat:1.12,con:1.16},{k:6.361,dir:Vn(-.84,.3,-.45),sunC:Fe("#ffb27a"),sun:0,top:Fe("#0a1a4c"),hor:Fe("#3a4a86"),low:Fe("#1a2036"),fog:Fe("#2a3768"),glow:Fe("#1a1c34"),dens:5e-4,env:.95,lit:.8,wet:0,vol:0,cloud:.7,star:.7,exp:1.24,lift:[0,.005,.034],gain:[.98,.99,1.06],sat:1.12,con:1.16},{k:6.56,dir:Vn(-.84,.42,-.2),sunC:Fe("#ffc48e"),sun:3,top:Fe("#5b86c0"),hor:Fe("#f3c4a4"),low:Fe("#5a5148"),fog:Fe("#b8a8a8"),glow:Fe("#3a2010"),dens:5e-4,env:.8,lit:0,wet:0,vol:.1,cloud:.92,star:0,exp:1.18,lift:[0,.003,.014],gain:[1.02,1,.98],sat:1.02,con:1.16}];ws.push({...ws[0],k:7});ws.forEach(s=>s.dusk??=0);var Zv=Fe("#ff8a4a"),$v=s=>{try{let e=s.getExtension("WEBGL_debug_renderer_info");return String(s.getParameter(e?e.UNMASKED_RENDERER_WEBGL:s.RENDERER))}catch{return""}},Qv=s=>/SwiftShader|llvmpipe|softpipe|Basic Render|Software/i.test(s)?"cpu":/Vega \d+ Graphics|\bMX ?\d{3}|GeForce (GT )?\d{3}M|GeForce GT /i.test(s)?"modest":/NVIDIA|GeForce|Quadro|Radeon (RX|Pro|R9|VII)|Arc(\(TM\))? [AB]\d{3}|Apple (M\d|GPU)/i.test(s)?"dedicated":"modest",is=s=>performance.mark("3d "+s);async function YM(s,e,t){is("inicio");let n=matchMedia("(pointer: coarse)").matches||Math.min(innerWidth,screen.width)<760,i=new Oc({canvas:s,alpha:!0,antialias:!1,powerPreference:"high-performance",stencil:!1}),r=i.getContext(),a=$v(r),o=Qv(a);if(o==="cpu")throw i.dispose(),i.forceContextLoss(),new Error("Sin aceleraci\xF3n gr\xE1fica: "+a);let c=n?{low:!0,lite:!0,msaa:4,dpr:1.15,shadow:1024,mirror:.3,plants:.45,grass:9e3}:o==="dedicated"?{low:!1,lite:!1,msaa:4,dpr:1.5,shadow:3072,mirror:.5,plants:1,grass:8e4}:{low:!1,lite:!0,msaa:2,dpr:1,shadow:1024,mirror:.35,plants:.8,grass:26e3};i.shadowMap.enabled=!0,i.shadowMap.type=qs,i.toneMapping=oi,i.info.autoReset=!1,i.shadowMap.autoUpdate=!1;let l=()=>globalThis.scheduler?.yield?scheduler.yield():new Promise(X=>setTimeout(X)),u=np(i,c,t),h=X=>({value:X}),f={lamps:[],beacons:[],reflective:[],grass:[],view:{frame:0,eye:W(0,0,0),focal:1e3,px:c.lite?.9:.55,mirror:null,mirrorScale:c.mirror},t:h(0),lit:h(0),wet:h(0),sunDir:h(W(0,1,0)),sunCol:h(Fe("#fff")),amb:h(Fe("#fff")),mirror:{tMirror:h(null),uMirror:h(0),uMM:h(new Ye)},path:[...Array(420)].map((X,de)=>Rp(de/420*_n,{pos:W(0,0,0)}).pos.clone()),tip:[11.05,19.2],bucket:[4.8,0,8.1],board:{p:[6,3,4],r:[0,0,0]},wire:{uRes:h(new Ze),uT:h(0),uMin:h(1.2),uWire:h(Fe("#2a2d31")),uSky:h(Fe("#8fa3b8")),uPulse:h(Fe("#2f7dff")),uPower:h(6)}};f.view.sunC=f.sunCol,f.view.amb=f.amb;let d=await _p(u,f,c,l);is("escena");let g=new jn;g.add(d.root);let v=new tn(40,1,.25,2600),m=new tn;v.layers.enable(1),f.view.mirror=m;let p=new Vc("#fff",3);p.castShadow=!0,p.shadow.mapSize.set(c.shadow,c.shadow),p.shadow.bias=-35e-5,p.shadow.normalBias=.045,p.shadow.radius=2.4,g.add(p);let x=new tn,y=p.shadow.updateMatrices.bind(p.shadow),_=W(0,0,0);x.near=.3,p.shadow.updateMatrices=(X,de)=>{de===v&&(x.fov=Xe?74:54,x.aspect=v.aspect*1.32,x.far=c.low?95:c.lite?125:175,x.updateProjectionMatrix(),x.matrixWorld.copy(de.matrixWorld),x.matrixWorldInverse.copy(de.matrixWorldInverse),p.shadow.camera.far=x.far),y(X,de===v?x:de)};let M=yp(i,u.T.ruido,u.T.nubes);g.add(M.mesh),M.mesh.layers.enable(2),g.traverse(X=>{X.isMesh&&!X.layers.isEnabled(1)&&!X.userData.noMirror&&X.layers.enable(2),X.isLight&&X.layers.enableAll()});let S=Sp(i,c),b=new Vs("#ffdcb0",0,22,.6,.85,1.8);b.position.set(480.9,6.4,19.4),b.target.position.set(484.4,1.3,13.6),b.castShadow=!0,b.shadow.mapSize.set(2048,2048),b.shadow.bias=-9e-4,b.shadow.normalBias=.03,b.shadow.camera.near=.5,b.shadow.radius=2.2,g.add(b,b.target);let T=W(578.5,4.2,-11.5),N=[[[578.5,4.2,-11.5],[586,5,-20],"#fff0d8",1250,.85,.8],[[582,7,4],[596,5,-12],"#ffe9cc",1500,.7,.9],[[668,29,-12],[664,60,-24],"#cfdcff",5200,.42,.9]];N.forEach(([X,de,Ie,,me,ke],je)=>{let _e=W(...de).sub(W(...X)).normalize(),pt=Fe(Ie);di.foco.set([...X,0,_e.x,_e.y,_e.z,Math.cos(me),pt.r,pt.g,pt.b,Math.cos(me*(1-ke))],je*12)});let A=((X,de)=>new Ft({transparent:!0,depthWrite:!1,blending:Jn,side:Kt,uniforms:{uC:h(Fe(X)),uK:h(0),uLit:f.lit},vertexShader:"varying vec2 vUv; varying vec3 n, v; void main(){ vUv = uv; vec4 p = modelViewMatrix * vec4( position, 1. ); n = normalize( normalMatrix * normal ); v = normalize( -p.xyz ); gl_Position = projectionMatrix * p; }",fragmentShader:`varying vec2 vUv; varying vec3 n, v; uniform vec3 uC; uniform float uK; void main(){ float f = pow( clamp( abs( dot( normalize( n ), normalize( v ) ) ), 0., 1. ), 2.4 ); gl_FragColor = vec4( uC * uK * f * ${de}, 1. ); }`}))("#ffcf94","pow( max( vUv.y, 0. ), 2.2 ) * .55"),R=new Ai(.16,3.3,7.2,28,1,!0).translate(0,-3.6,0),O=new pn(R,A,f.lamps.length);A.vertexShader=A.vertexShader.replace("modelViewMatrix * vec4","modelViewMatrix * instanceMatrix * vec4").replace("varying vec2 vUv;",`uniform float uLit; varying float vOn; ${Gr} varying vec2 vUv;`).replace("vUv = uv;","vUv = uv; vOn = townOn( instanceMatrix[3].x, uLit );"),A.fragmentShader=A.fragmentShader.replace("varying vec2 vUv;","varying vec2 vUv; varying float vOn;").replace("uC * uK","uC * uK * vOn"),f.lamps.forEach((X,de)=>O.setMatrixAt(de,new Ye().makeTranslation(X.x,X.y-.06,X.z))),O.frustumCulled=!1,O.renderOrder=4,g.add(O);let L=f.beacons.map((X,de)=>{let Ie=new ht(new ba(de===1?.5:.11,de===1?.4:.16,6,16),new Pt({color:"#5a0806",roughness:.2,emissive:"#ff2a12",emissiveIntensity:0}));return Ie.position.copy(X),g.add(Ie),Ie}),{from:G,to:q}=d.link,H=q.clone().sub(G),ae=H.length(),K=new ht(new Ai(1.1,.3,ae,40,1,!0).rotateX(Math.PI/2).translate(0,0,ae/2),new Ft({transparent:!0,depthWrite:!1,blending:Jn,side:Kt,uniforms:{uT:f.t,uK:h(0)},vertexShader:"varying float z; varying vec3 n, v; void main(){ z = position.z; vec4 p = modelViewMatrix * vec4( position, 1. ); n = normalize( normalMatrix * normal ); v = normalize( -p.xyz ); gl_Position = projectionMatrix * p; }",fragmentShader:"varying float z; varying vec3 n, v; uniform float uT, uK; void main(){ float f = pow( abs( dot( normalize( n ), normalize( v ) ) ), 3. ), a = fract( z / 44. - uT * .5 ), pk = pow( smoothstep( .35, .985, a ), 4. ) * smoothstep( 1., .985, a ), wv = .6 + .4 * sin( z * 1.1 - uT * 9. ); float e = smoothstep( 0., 3., z ); gl_FragColor = vec4( vec3( .16, .42, 1.6 ) * f * e * uK * ( .05 * wv + pk * 1.3 ) + vec3( .8, .95, 1.2 ) * pk * pow( f, 4. ) * uK * 3., 1. ); }"}));K.position.copy(G),K.lookAt(q),K.frustumCulled=!1,K.renderOrder=5,g.add(K),g.traverse(X=>{X.isLight&&X.layers.enableAll()});let j=0,Z=0,Le=Math.min(Math.max(1,devicePixelRatio),c.dpr),Xe=!1,ne=new hn(4,4,{type:dn,samples:0,generateMipmaps:!0,minFilter:Ln});f.mirror.tMirror.value=ne.texture;function Pe(){let X=s.getBoundingClientRect();if(Math.abs(X.width-j)<1&&Math.abs(X.height-Z)<1||(j=X.width,Z=X.height,!j||!Z))return;i.setPixelRatio(Le),i.setSize(j,Z,!1);let de=i.getDrawingBufferSize(f.wire.uRes.value);f.wire.uMin.value=.95*Le,S.size(de.x,de.y),ne.setSize(Math.round(de.x*c.mirror),Math.round(de.y*c.mirror)),Xe=j/Z<.95,v.aspect=j/Z}let ue=new Xn,Se=new _t,be=new _t,Ne=W(),V=W();function z(X,de){m.position.set(v.position.x,2*X-v.position.y,v.position.z),v.getWorldDirection(Ne),Ne.y*=-1,m.layers.set(2),de&&m.layers.enable(3),V.set(0,1,0).applyQuaternion(v.quaternion),V.y*=-1,m.up.copy(V),m.lookAt(Ne.add(m.position)),m.near=v.near,m.far=v.far,m.updateMatrixWorld(),m.projectionMatrix.copy(v.projectionMatrix),f.mirror.uMM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(m.projectionMatrix).multiply(m.matrixWorldInverse),ue.setComponents(0,1,0,-X-.01).applyMatrix4(m.matrixWorldInverse),Se.set(ue.normal.x,ue.normal.y,ue.normal.z,ue.constant);let Ie=m.projectionMatrix.elements;be.set((Math.sign(Se.x)+Ie[8])/Ie[0],(Math.sign(Se.y)+Ie[9])/Ie[5],-1,(1+Ie[10])/Ie[14]),Se.multiplyScalar(2/Se.dot(be)),Ie[2]=Se.x,Ie[6]=Se.y,Ie[10]=Se.z+1,Ie[14]=Se.w,m.projectionMatrixInverse.copy(m.projectionMatrix).invert(),f.reflective.forEach(me=>me.visible=!1),i.setRenderTarget(ne),i.clear(),i.render(g,m),f.reflective.forEach(me=>me.visible=!0)}let fe=W(),U=W(),$=W(),pe=W(),Ae={pos:W(0,0,0)},oe={x:0,y:0,tx:0,ty:0},Ee=W(),Be=null,Ge=!1,lt=0,xt=-1,Nt=-1,k=!1;!e&&matchMedia("(hover: hover)").matches&&addEventListener("pointermove",X=>{oe.tx=X.clientX/innerWidth*2-1,oe.ty=X.clientY/innerHeight*2-1},{passive:!0});function It(X){let de=0;for(;de<ws.length-2&&X>ws[de+1].k;)de++;let Ie=ws[de],me=ws[de+1],ke=Yt((X-Ie.k)/(me.k-Ie.k)),je=I=>st(Ie[I],me[I],ke),_e=(I,te)=>te.copy(Ie[I]).lerp(me[I],ke),pt=je("lit"),Ht=f.sunDir.value.copy(Ie.dir).lerp(me.dir,ke).normalize(),Qt=M.U;return _.dot(Ht)<.99999&&_.copy(Ht),p.position.copy(_),_e("sunC",p.color),p.intensity=je("sun"),f.sunCol.value.copy(p.color).multiplyScalar(p.intensity),f.amb.value.copy(Ct.copy(Ie.hor).lerp(me.hor,ke)).lerp(Oe.copy(Ie.top).lerp(me.top,ke),.45).multiplyScalar(je("env")*.85),_e("top",Qt.uTop.value),_e("hor",Qt.uHor.value).multiplyScalar(1.12),_e("low",Qt.uLow.value),Qt.uDusk.value.copy(Zv).multiplyScalar(je("dusk")),Qt.uSun.value.copy(p.color).multiplyScalar(Yt(p.intensity/4)*(1-.8*ft(4.45,5,X)*(1-ft(6.3,6.36,X)))),Qt.uDir.value.copy(Ht),Qt.uDisc.value=X>4.46&&X<6.36?.12:1,Qt.uStar.value=je("star"),Qt.uCloud.value=je("cloud"),{A:Ie,B:me,k:ke,n:je,col:_e,lit:pt,dir:Ht,S:Qt}}function yt(X,de,Ie){if(Pe(),!j||!Z)return;i.info.reset();let me=Math.min(_n,Math.floor(X)),ke=X-me,je=me===_n?_n+ke:me+(ke<=0?0:Wv(ke)),_e=je>_n+.5?0:Math.min(_n,je);Rp(je,Ae),fe.copy(Ae.pos),Xe&&(Ae.yaw+=st(Ap[me],Ap[me+1],je-me));let pt=Ae.far,Ht=me===_n&&ke>0?0:1;oe.x=st(oe.x,oe.tx,1-Math.exp(-Ie*3)),oe.y=st(oe.y,oe.ty,1-Math.exp(-Ie*3)),$.set(Math.sin(Ae.yaw)*Math.cos(Ae.pitch),Math.sin(Ae.pitch),-Math.cos(Ae.yaw)*Math.cos(Ae.pitch)),U.copy(fe).addScaledVector($,pt);let Qt=pt*.022;e||(fe.x+=Math.sin(de*.23)*pt*.009*Ht,fe.y+=Math.sin(de*.17+1)*pt*.004*Ht),fe.x+=oe.x*Qt,fe.y-=oe.y*Qt*.5,Xe&&fe.addScaledVector($,-.12*pt*(Ht||1)),fe.y=Math.max(fe.y,Gn(fe.x,fe.z)+1.5),v.position.copy(fe),v.lookAt(Ht?U:pe.copy(fe).add($)),Xe?v.setViewOffset(j,Z,0,Z*(.17+.09*(1-Yt(_e))),j,Z):v.setViewOffset(j,Z,-j*Yt((j-700)/5200,.04,.12),0,j,Z),v.fov=Xe?Math.min(66,Ae.f*1.42):Ae.f,v.updateProjectionMatrix(),v.updateMatrixWorld(),f.view.frame++,f.view.eye.copy(fe),f.view.focal=v.projectionMatrix.elements[5]*Z*Le/2;for(let mt of f.grass)mt.mesh.visible=Math.hypot(mt.x-fe.x,mt.z-fe.z)-mt.r<(c.lite?70:130);Be=je;let{A:I,B:te,k:ye,n:Me,col:De,lit:ve,dir:ut,S:at}=It(je);at.uT.value=de,M.mesh.position.copy(fe);{let mt=0;for(;mt<re.length-2&&je>re[mt+1][0];)mt++;let E=Yt((je-re[mt][0])/(re[mt+1][0]-re[mt][0])),B=mt+E;Math.abs(B-xt)>.012&&(g.environment=M.blend(re[mt][1],re[mt+1][1],E),xt=B),g.environmentIntensity=Me("env")}f.t.value=e?3:de,f.lit.value=ve,f.wet.value=Me("wet");let Ve=ft(.3,.85,ve),$e=mt=>qf(mt.x,ve);d.M.luz.emissiveIntensity=9*(1-.75*ft(4.8,5.6,_e)),f.face.emissiveIntensity=.05+Ve*.22,f.wire.uT.value=e?.35:de,f.wire.uPower.value=st(10,7,Ve),f.wire.uWire.value.set("#25282c").lerp(Ct.set("#12161f"),Ve),f.wire.uSky.value.copy(at.uHor.value).multiplyScalar(.6),p.shadow.intensity=1,p.shadow.autoUpdate=p.intensity>.01;{let mt=ft(3.4,3.85,_e)*(1-ft(4.3,4.6,_e)),E=ft(4.3,4.7,_e)*(1-ft(5.6,5.9,_e)),B=ft(5.1,5.75,_e);b.intensity=235*mt*Ve,b.shadow.autoUpdate=mt>0,[E,E,B].forEach((se,J)=>di.foco[J*12+3]=N[J][3]*se*Ve),di.state[3]=_e>4.3?1:0}Ee.copy(fe).lerp(U,.55),di.state[0]=_e>2.9?ve:0,di.state[1]=290,di.state[2]=26,A.uniforms.uK.value=.085*(1-ft(4.6,5.2,_e)),O.visible=ve>.1;let et=e?1:.3+.7*Math.pow(.5+.5*Math.sin(de*2.1),3);L.forEach(mt=>{mt.material.emissiveIntensity=(.15+Ve*14)*et});let tt=ft(5.1,5.8,_e)*(1-ft(6,6.3,je));K.material.uniforms.uK.value=tt,K.visible=tt>.01,d.zone(_e),d.drive.update(_e,Ie,e),d.cars(_e,e?0:Ie),d.sparks(_e,e),d.crew.update(e?0:Ie,v),e||d.wind(de);let dt=S.light,Fn=[...f.lamps.map(mt=>({q:mt,c:[1,.72,.42],k:.017*$e(mt)})),{q:T,c:[1,.9,.74],k:.025},...f.beacons.map((mt,E)=>({q:mt,c:[1,.1,.05],k:(E===1?.03:.007)*et}))].map(mt=>({...mt,e:mt.q.distanceTo(Ee)})).sort((mt,E)=>mt.e-E.e);for(let mt=0;mt<S.LAMPS;mt++){let E=Fn[mt];E&&ve>.06?(dt.uLamp.value[mt].set(E.q.x,E.q.y,E.q.z,E.k*(E.c[0]===1&&E.c[1]===.72?1:Ve)*(E.c[1]>.5&&E.k>.02?1-.85*ft(4.7,5.4,_e):1)),dt.uLampC.value[mt].set(...E.c)):dt.uLamp.value[mt].w=0}dt.uSunDir.value.copy(ut),dt.uSunCol.value.copy(f.sunCol.value),dt.uVol.value=Me("vol"),dt.uFar.value=Math.min(p.shadow.camera.far*.95,190),dt.uT.value=e?0:de,dt.uAO.value=1;let Tt=S.mix;De("fog",Tt.uFog.value),De("glow",Tt.uGlow.value),Tt.uDens.value=Me("dens");let ot=S.out;ot.toneMappingExposure.value=Me("exp"),ot.uLift.value.fromArray(I.lift).lerp(Vt.fromArray(te.lift),ye),ot.uGain.value.fromArray(I.gain).lerp(Vt.fromArray(te.gain),ye),ot.uSat.value=Me("sat"),ot.uCon.value=Me("con"),ot.uT.value=e?0:de,ot.uPx.value.set(1/f.wire.uRes.value.x,1/f.wire.uRes.value.y),ot.uSharp.value=Yt((devicePixelRatio-Le)*.9,0,.75),ot.uBloom.value=st(.2,.2,Ve);let Gt=_e>1.1&&_e<2.95,yn=f.wet.value;f.mirror.uMirror.value=0,lt++;let sn=Math.abs(je-Nt)>2e-4;Nt=je,k&&!Ge&&(Gt||yn>.02&&_e<5.4)&&((!c.lite||sn||lt%2===1)&&z(Gt?Xc:Ue+.06,Gt),f.mirror.uMirror.value=Gt?ft(1.1,1.3,_e)*(1-ft(2.75,2.95,_e)):1),i.shadowMap.needsUpdate=!k||lt%(c.lite?sn?2:4:1)===0,S.render(g,v,p),k=!0}let Ct=new He,Oe=new He,Vt=W(),re=[],qe=X=>{It(X),re.push([X,M.bake()])},P=X=>{It(X);let de=M.bake();return Be!==null&&It(Be),de};qe(0),await l(),qe(2.3),await l(),is("cielos"),await u.early,is("texturas"),await xh(i,u.T,l),is("subidas");let w=new Set,Y=async(X,de=l)=>{g.environment||=re[0][1];let Ie=[],me=performance.now();for(let ke of X){let je=ke.material.uuid+!!ke.isInstancedMesh+!!ke.instanceColor+ke.receiveShadow;w.has(je)||(w.add(je),i.setRenderTarget(S.target),Ie.push(i.compileAsync(ke,v,g)),i.setRenderTarget(null),performance.now()-me>7&&(await de(),me=performance.now()))}await Promise.all(Ie)},ge=()=>{let X=[];return g.traverse(de=>{de.isMesh&&X.push(de)}),X},le=X=>{for(;X;X=X.parent)if(!X.visible)return!1;return!0},Te=new hn(4,4,{type:dn,samples:c.msaa}),Re=X=>{let de=ge(),Ie=de.map(_e=>[_e.visible,_e.frustumCulled]),me=new Set(X),ke=[];for(let _e of X)for(let pt=_e.parent;pt;pt=pt.parent)pt.visible||(ke.push(pt),pt.visible=!0);de.forEach(_e=>{_e.visible=me.has(_e),_e.frustumCulled=!1});let je=i.shadowMap.needsUpdate;i.shadowMap.needsUpdate=!1,i.setRenderTarget(Te),i.render(g,v),i.setRenderTarget(null),i.shadowMap.needsUpdate=je,ke.forEach(_e=>_e.visible=!1),de.forEach((_e,pt)=>{[_e.visible,_e.frustumCulled]=Ie[pt]})},ie=null,he=async()=>{It(0),d.zone(0),d.drive.update(1.1,.016,e);let X=ge().filter(le),de=Promise.all(S.compile());ie=new Set(X),await Y(X),await de,is("compilado"),yt(0,0,.016),is("primer cuadro"),await l();for(let Ie of[1.5,1,.5,0,0])yt(Ie,0,.016),await l();k=!1,yt(0,0,.016),yt(0,0,.016),is("listo")},Ce=0,D=()=>new Promise(X=>requestAnimationFrame(()=>setTimeout(X))),ce=async()=>{let X=ge(),de=c.low?4:6;X.sort((Ie,me)=>ie.has(me)-ie.has(Ie)),await Y(X,D);for(let Ie=0;Ie<X.length;Ie+=de)Ie%(de*4)===0&&ie.has(X[Ie])===!1&&(Ce=1),Re(X.slice(Ie,Ie+de)),await D();Ce=1,await u.late,await xh(i,u.T,D),Ce=2;for(let Ie of[2.7,3,3.14,3.28,3.4,3.5,3.6,3.68,3.8,4,4.2,4.46,4.75,5.1,6,6.36,6.46,6.56,7])await D(),qe(Ie),Be!==null&&It(Be);ip(u.T),Ce=_n+1,is("completo")},Q=0,we=0;return{draw:yt,pace:X=>{if(Ce<=_n||we<150){we++;return}X>.036&&X<.2?Q++:Q=Math.max(0,Q-.5),!(Q<50)&&(Q=0,Le>.8?(Le=Math.max(.75,Le-.12),j=0):Ge||(Ge=!0,v.layers.disable(1),p.shadow.mapSize.set(1024,1024),p.shadow.map?.dispose(),p.shadow.map=null))},envs:re,bakeAt:P,late:u.late,read:d.read,tier:c,gpu:a,kind:o,prepare:he,finish:ce,get open(){return Ce},SHOTS:Si,renderer:i,scene:g,cam:v,U:f,world:d,DAY:ws,info:()=>i.info.render,size:()=>[j,Z,Le,Ge],setScale:X=>{Le=X,j=0,Ge=!1,v.layers.enable(1)}}}export{Si as SHOTS,Rp as fly,Qv as gpuKind,Vv as makeMinis,YM as startLine};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
