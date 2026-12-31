var fd=0,Ol=1,pd=2;var Vs=1,md=2,Rr=3,Ri=0,yn=1,Jt=2,xi=0,Cr=1,bi=2,Bl=3,kl=4,gd=5;var Ws=100,xd=101,bd=102,vd=103,_d=104,yd=200,Md=201,Sd=202,wd=203,zl=204,Hl=205,Ed=206,Td=207,Ad=208,Rd=209,Cd=210,Pd=211,Id=212,Ld=213,Dd=214,xo=0,bo=1,vo=2,fr=3,_o=4,yo=5,Mo=6,So=7,Gl=0,Nd=1,Fd=2,ti=0,Vl=1,Wl=2,ql=3,Xl=4,jl=5,Kl=6,Jl=7,Rl="attached",Ud="detached",Yl=300,qs=301,Pr=302,Go=303,Vo=304,pi=1e3,$n=1001,pr=1002,nn=1003,Wo=1004;var Xs=1005;var en=1006,Ir=1007;var Cn=1008;var Bn=1009,Zl=1010,$l=1011,Lr=1012,qo=1013,jn=1014,Kn=1015,ln=1016,Xo=1017,jo=1018,js=1020,Ql=35902,eu=35899,tu=1021,nu=1022,ni=1023,Hi=1026,Ji=1027,Ko=1028,Jo=1029,gs=1030,Yo=1031;var Zo=1033,Ea=33776,Ta=33777,Aa=33778,Ra=33779,$o=35840,Qo=35841,ec=35842,tc=35843,nc=36196,ic=37492,sc=37496,rc=37488,ac=37489,Ca=37490,oc=37491,cc=37808,lc=37809,uc=37810,hc=37811,dc=37812,fc=37813,pc=37814,mc=37815,gc=37816,xc=37817,bc=37818,vc=37819,_c=37820,yc=37821,Mc=36492,Sc=36494,wc=36495,Ec=36283,Tc=36284,Pa=36285,Ac=36286,Od=2200,Bd=2201,kd=2202,Ls=2300,Ds=2301,mo=2302,Cl=2303,Cs=2400,Ps=2401,ta=2402,Rc=2500,zd=2501,iu=0,Ia=1,Dr=2,Hd=3200;var Cc=0,Gd=1,Yi="",Yt="srgb",Dn="srgb-linear",na="linear",kt="srgb";var go=7680;var Vd=519,Wd=512,qd=513,Xd=514,su=515,jd=516,Kd=517,ru=518,au=519,ou=35044;var cu="300 es",Qn=2e3,us=2001;function _p(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function yp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function mr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Jd(){let s=mr("canvas");return s.style.display="block",s}var Eh={},gr=null;function ia(...s){let e="THREE."+s.shift();gr?gr("log",e,...s):console.log(e,...s)}function Yd(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ot(...s){s=Yd(s);let e="THREE."+s.shift();if(gr)gr("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function pt(...s){s=Yd(s);let e="THREE."+s.shift();if(gr)gr("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Is(...s){let e=s.join(" ");e in Eh||(Eh[e]=!0,ot(...s))}function Zd(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var $d={[xo]:xo,[vo]:Mo,[_o]:_o,[fr]:yo,[bo]:bo,[Mo]:vo,[So]:So,[yo]:fr},mi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Th=1234567,Qr=Math.PI/180,Ns=180/Math.PI;function Ci(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Tn[s&255]+Tn[s>>8&255]+Tn[s>>16&255]+Tn[s>>24&255]+"-"+Tn[e&255]+Tn[e>>8&255]+"-"+Tn[e>>16&15|64]+Tn[e>>24&255]+"-"+Tn[t&63|128]+Tn[t>>8&255]+"-"+Tn[t>>16&255]+Tn[t>>24&255]+Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]).toLowerCase()}function Mt(s,e,t){return Math.max(e,Math.min(t,s))}function lu(s,e){return(s%e+e)%e}function Mp(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Sp(s,e,t){return s!==e?(t-s)/(e-s):0}function ea(s,e,t){return(1-t)*s+t*e}function wp(s,e,t,n){return ea(s,e,1-Math.exp(-t*n))}function Ep(s,e=1){return e-Math.abs(lu(s,e*2)-e)}function Tp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Ap(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Rp(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Cp(s,e){return s+Math.random()*(e-s)}function Pp(s){return s*(.5-Math.random())}function Ip(s){s!==void 0&&(Th=s);let e=Th+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Lp(s){return s*Qr}function Dp(s){return s*Ns}function Np(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Fp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function uu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Up(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":s.set(o*u,l*h,l*f,o*c);break;case"YZY":s.set(l*f,o*u,l*h,o*c);break;case"ZXZ":s.set(l*h,l*f,o*u,o*c);break;case"XZX":s.set(o*u,l*g,l*d,o*c);break;case"YXY":s.set(l*d,o*u,l*g,o*c);break;case"ZYZ":s.set(l*g,l*d,o*u,o*c);break;default:ot("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Pc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function hu(s,e){if(e.constructor===Float32Array)return s;let t=Pc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function du(s,e){if(e.constructor===Float32Array)return s;let t=Pc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var Nr={DEG2RAD:Qr,RAD2DEG:Ns,generateUUID:Ci,clamp:Mt,euclideanModulo:lu,mapLinear:Mp,inverseLerp:Sp,lerp:ea,damp:wp,pingpong:Ep,smoothstep:Tp,smootherstep:Ap,randInt:Rp,randFloat:Cp,randFloatSpread:Pp,seededRandom:Ip,degToRad:Lp,radToDeg:Dp,isPowerOfTwo:Np,ceilPowerOfTwo:Fp,floorPowerOfTwo:uu,setQuaternionFromProperEuler:Up,normalize:du,denormalize:hu},Ye=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ut=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3],f=r[a+0],d=r[a+1],g=r[a+2],b=r[a+3];if(h!==b||l!==f||c!==d||u!==g){let m=l*f+c*d+u*g+h*b;m<0&&(f=-f,d=-d,g=-g,b=-b,m=-m);let p=1-o;if(m<.9995){let x=Math.acos(m),y=Math.sin(x);p=Math.sin(p*x)/y,o=Math.sin(o*x)/y,l=l*p+f*o,c=c*p+d*o,u=u*p+g*o,h=h*p+b*o}else{l=l*p+f*o,c=c*p+d*o,u=u*p+g*o,h=h*p+b*o;let x=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=x,c*=x,u*=x,h*=x}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+u*h+l*d-c*f,e[t+1]=l*g+u*f+c*h-o*d,e[t+2]=c*g+u*d+o*f-l*h,e[t+3]=u*g-o*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(i/2),h=o(r/2),f=l(n/2),d=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"YZX":this._x=f*u*h+c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h-f*d*g;break;case"XZY":this._x=f*u*h-c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h+f*d*g;break;default:ot("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+o+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-i)*d}else if(n>o&&n>h){let d=2*Math.sqrt(1+n-o-h);this._w=(u-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+c)/d}else if(o>h){let d=2*Math.sqrt(1+o-n-h);this._w=(r-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-o);this._w=(a-i)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Mt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+i*c-r*l,this._y=i*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-i*o,this._w=a*u-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ah.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ah.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),u=2*(o*t-r*i),h=2*(r*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=i+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return tl.copy(this).projectOnVector(e),this.sub(tl)}reflect(e){return this.sub(tl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},tl=new U,Ah=new Ut,mt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],b=i[0],m=i[3],p=i[6],x=i[1],y=i[4],_=i[7],M=i[2],S=i[5],v=i[8];return r[0]=a*b+o*x+l*M,r[3]=a*m+o*y+l*S,r[6]=a*p+o*_+l*v,r[1]=c*b+u*x+h*M,r[4]=c*m+u*y+h*S,r[7]=c*p+u*_+h*v,r[2]=f*b+d*x+g*M,r[5]=f*m+d*y+g*S,r[8]=f*p+d*_+g*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+i*r*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,f=o*l-u*r,d=c*r-a*l,g=t*h+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/g;return e[0]=h*b,e[1]=(i*c-u*n)*b,e[2]=(o*n-i*a)*b,e[3]=f*b,e[4]=(u*t-i*l)*b,e[5]=(i*r-o*t)*b,e[6]=d*b,e[7]=(n*l-c*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Is("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(nl.makeScale(e,t)),this}rotate(e){return Is("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(nl.makeRotation(-e)),this}translate(e,t){return Is("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(nl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},nl=new mt,Rh=new mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ch=new mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Op(){let s={enabled:!0,workingColorSpace:Dn,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===kt&&(i.r=zi(i.r),i.g=zi(i.g),i.b=zi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===kt&&(i.r=dr(i.r),i.g=dr(i.g),i.b=dr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Yi?na:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Dn]:{primaries:e,whitePoint:n,transfer:na,toXYZ:Rh,fromXYZ:Ch,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Yt},outputColorSpaceConfig:{drawingBufferColorSpace:Yt}},[Yt]:{primaries:e,whitePoint:n,transfer:kt,toXYZ:Rh,fromXYZ:Ch,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Yt}}}),s}var St=Op();function zi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function dr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var $s,wo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{$s===void 0&&($s=mr("canvas")),$s.width=e.width,$s.height=e.height;let i=$s.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=$s}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=mr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=zi(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(zi(t[n]/255)*255):t[n]=zi(t[n]);return{data:t,width:e.width,height:e.height}}else return ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Bp=0,xr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=Ci(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(il(i[a].image)):r.push(il(i[a]))}else r=il(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function il(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?wo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ot("Texture: Unable to serialize Texture."),{})}var kp=0,sl=new U,sn=class s extends mi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=$n,i=$n,r=en,a=Cn,o=ni,l=Bn,c=s.DEFAULT_ANISOTROPY,u=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=Ci(),this.name="",this.source=new xr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ye(0,0),this.repeat=new Ye(1,1),this.center=new Ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(sl).x}get height(){return this.source.getSize(sl).y}get depth(){return this.source.getSize(sl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ot(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){ot(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case pi:e.x=e.x-Math.floor(e.x);break;case $n:e.x=e.x<0?0:1;break;case pr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case pi:e.y=e.y-Math.floor(e.y);break;case $n:e.y=e.y<0?0:1;break;case pr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=Yl;sn.DEFAULT_ANISOTROPY=1;var yt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],g=l[9],b=l[2],m=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-b)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+b)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,_=(d+1)/2,M=(p+1)/2,S=(u+f)/4,v=(h+b)/4,E=(g+m)/4;return y>_&&y>M?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=S/n,r=v/n):_>M?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=S/i,r=E/i):M<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(M),n=v/r,i=E/r),this.set(n,i,r,t),this}let x=Math.sqrt((m-g)*(m-g)+(h-b)*(h-b)+(f-u)*(f-u));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(h-b)/x,this.z=(f-u)/x,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this.w=Mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this.w=Mt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Eo=class extends mi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new sn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new xr(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},cn=class extends Eo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},sa=class extends sn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=nn,this.minFilter=nn,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var To=class extends sn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=nn,this.minFilter=nn,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Xe=class s{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,a,o,l,c,u,h,f,d,g,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,u,h,f,d,g,b,m)}set(e,t,n,i,r,a,o,l,c,u,h,f,d,g,b,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=b,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Qs.setFromMatrixColumn(e,0).length(),r=1/Qs.setFromMatrixColumn(e,1).length(),a=1/Qs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=a*u,d=a*h,g=o*u,b=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+g*c,t[5]=f-b*c,t[9]=-o*l,t[2]=b-f*c,t[6]=g+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,g=c*u,b=c*h;t[0]=f+b*o,t[4]=g*o-d,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=d*o-g,t[6]=b+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,g=c*u,b=c*h;t[0]=f-b*o,t[4]=-a*h,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*u,t[9]=b-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*u,d=a*h,g=o*u,b=o*h;t[0]=l*u,t[4]=g*c-d,t[8]=f*c+b,t[1]=l*h,t[5]=b*c+f,t[9]=d*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,g=o*l,b=o*c;t[0]=l*u,t[4]=b-f*h,t[8]=g*h+d,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=d*h+g,t[10]=f-b*h}else if(e.order==="XZY"){let f=a*l,d=a*c,g=o*l,b=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+b,t[5]=a*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=o*u,t[10]=b*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zp,e,Hp)}lookAt(e,t,n){let i=this.elements;return Gn.subVectors(e,t),Gn.lengthSq()===0&&(Gn.z=1),Gn.normalize(),is.crossVectors(n,Gn),is.lengthSq()===0&&(Math.abs(n.z)===1?Gn.x+=1e-4:Gn.z+=1e-4,Gn.normalize(),is.crossVectors(n,Gn)),is.normalize(),Va.crossVectors(Gn,is),i[0]=is.x,i[4]=Va.x,i[8]=Gn.x,i[1]=is.y,i[5]=Va.y,i[9]=Gn.y,i[2]=is.z,i[6]=Va.z,i[10]=Gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],b=n[6],m=n[10],p=n[14],x=n[3],y=n[7],_=n[11],M=n[15],S=i[0],v=i[4],E=i[8],F=i[12],P=i[1],C=i[5],I=i[9],z=i[13],N=i[2],A=i[6],B=i[10],D=i[14],W=i[3],k=i[7],H=i[11],j=i[15];return r[0]=a*S+o*P+l*N+c*W,r[4]=a*v+o*C+l*A+c*k,r[8]=a*E+o*I+l*B+c*H,r[12]=a*F+o*z+l*D+c*j,r[1]=u*S+h*P+f*N+d*W,r[5]=u*v+h*C+f*A+d*k,r[9]=u*E+h*I+f*B+d*H,r[13]=u*F+h*z+f*D+d*j,r[2]=g*S+b*P+m*N+p*W,r[6]=g*v+b*C+m*A+p*k,r[10]=g*E+b*I+m*B+p*H,r[14]=g*F+b*z+m*D+p*j,r[3]=x*S+y*P+_*N+M*W,r[7]=x*v+y*C+_*A+M*k,r[11]=x*E+y*I+_*B+M*H,r[15]=x*F+y*z+_*D+M*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],b=e[7],m=e[11],p=e[15],x=l*d-c*f,y=o*d-c*h,_=o*f-l*h,M=a*d-c*u,S=a*f-l*u,v=a*h-o*u;return t*(b*x-m*y+p*_)-n*(g*x-m*M+p*S)+i*(g*y-b*M+p*v)-r*(g*_-b*S+m*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+i*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],b=e[13],m=e[14],p=e[15],x=t*o-n*a,y=t*l-i*a,_=t*c-r*a,M=n*l-i*o,S=n*c-r*o,v=i*c-r*l,E=u*b-h*g,F=u*m-f*g,P=u*p-d*g,C=h*m-f*b,I=h*p-d*b,z=f*p-d*m,N=x*z-y*I+_*C+M*P-S*F+v*E;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/N;return e[0]=(o*z-l*I+c*C)*A,e[1]=(i*I-n*z-r*C)*A,e[2]=(b*v-m*S+p*M)*A,e[3]=(f*S-h*v-d*M)*A,e[4]=(l*P-a*z-c*F)*A,e[5]=(t*z-i*P+r*F)*A,e[6]=(m*_-g*v-p*y)*A,e[7]=(u*v-f*_+d*y)*A,e[8]=(a*I-o*P+c*E)*A,e[9]=(n*P-t*I-r*E)*A,e[10]=(g*S-b*_+p*x)*A,e[11]=(h*_-u*S-d*x)*A,e[12]=(o*F-a*C-l*E)*A,e[13]=(t*C-n*F+i*E)*A,e[14]=(b*y-g*M-m*x)*A,e[15]=(u*M-h*y+f*x)*A,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,u*o+n,u*l-i*a,0,c*l-i*o,u*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,f=r*c,d=r*u,g=r*h,b=a*u,m=a*h,p=o*h,x=l*c,y=l*u,_=l*h,M=n.x,S=n.y,v=n.z;return i[0]=(1-(b+p))*M,i[1]=(d+_)*M,i[2]=(g-y)*M,i[3]=0,i[4]=(d-_)*S,i[5]=(1-(f+p))*S,i[6]=(m+x)*S,i[7]=0,i[8]=(g+y)*v,i[9]=(m-x)*v,i[10]=(1-(f+b))*v,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Qs.set(i[0],i[1],i[2]).length(),o=Qs.set(i[4],i[5],i[6]).length(),l=Qs.set(i[8],i[9],i[10]).length();r<0&&(a=-a),hi.copy(this);let c=1/a,u=1/o,h=1/l;return hi.elements[0]*=c,hi.elements[1]*=c,hi.elements[2]*=c,hi.elements[4]*=u,hi.elements[5]*=u,hi.elements[6]*=u,hi.elements[8]*=h,hi.elements[9]*=h,hi.elements[10]*=h,t.setFromRotationMatrix(hi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,r,a,o=Qn,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),g,b;if(l)g=r/(a-r),b=a*r/(a-r);else if(o===Qn)g=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===us)g=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=Qn,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i),g,b;if(l)g=1/(a-r),b=a/(a-r);else if(o===Qn)g=-2/(a-r),b=-(a+r)/(a-r);else if(o===us)g=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Qs=new U,hi=new Xe,zp=new U(0,0,0),Hp=new U(1,1,1),is=new U,Va=new U,Gn=new U,Ph=new Xe,Ih=new Ut,Gi=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],u=i[9],h=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(Mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Mt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Mt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Mt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ph.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ph,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ih.setFromEuler(this),this.setFromQuaternion(Ih,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gi.DEFAULT_ORDER="XYZ";var ra=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Gp=0,Lh=new U,er=new Ut,Ni=new Xe,Wa=new U,Wr=new U,Vp=new U,Wp=new Ut,Dh=new U(1,0,0),Nh=new U(0,1,0),Fh=new U(0,0,1),Uh={type:"added"},qp={type:"removed"},tr={type:"childadded",child:null},rl={type:"childremoved",child:null},Kt=class s extends mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=Ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new U,t=new Gi,n=new Ut,i=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Xe},normalMatrix:{value:new mt}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ra,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return er.setFromAxisAngle(e,t),this.quaternion.multiply(er),this}rotateOnWorldAxis(e,t){return er.setFromAxisAngle(e,t),this.quaternion.premultiply(er),this}rotateX(e){return this.rotateOnAxis(Dh,e)}rotateY(e){return this.rotateOnAxis(Nh,e)}rotateZ(e){return this.rotateOnAxis(Fh,e)}translateOnAxis(e,t){return Lh.copy(e).applyQuaternion(this.quaternion),this.position.add(Lh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Dh,e)}translateY(e){return this.translateOnAxis(Nh,e)}translateZ(e){return this.translateOnAxis(Fh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Wa.copy(e):Wa.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(Wr,Wa,this.up):Ni.lookAt(Wa,Wr,this.up),this.quaternion.setFromRotationMatrix(Ni),i&&(Ni.extractRotation(i.matrixWorld),er.setFromRotationMatrix(Ni),this.quaternion.premultiply(er.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(pt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Uh),tr.child=e,this.dispatchEvent(tr),tr.child=null):pt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(qp),rl.child=e,this.dispatchEvent(rl),rl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Uh),tr.child=e,this.dispatchEvent(tr),tr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,e,Vp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,Wp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Kt.DEFAULT_UP=new U(0,1,0);Kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wt=class extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xp={type:"move"},br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,n),p=this._getHandJoint(c,b);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Xp)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new wt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Qd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ss={h:0,s:0,l:0},qa={h:0,s:0,l:0};function al(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,St.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=St.workingColorSpace){return this.r=e,this.g=t,this.b=n,St.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=St.workingColorSpace){if(e=lu(e,1),t=Mt(t,0,1),n=Mt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=al(a,r,e+1/3),this.g=al(a,r,e),this.b=al(a,r,e-1/3)}return St.colorSpaceToWorking(this,i),this}setStyle(e,t=Yt){function n(r){r!==void 0&&parseFloat(r)<1&&ot("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ot("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ot("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Yt){let n=Qd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ot("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zi(e.r),this.g=zi(e.g),this.b=zi(e.b),this}copyLinearToSRGB(e){return this.r=dr(e.r),this.g=dr(e.g),this.b=dr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yt){return St.workingToColorSpace(An.copy(this),e),Math.round(Mt(An.r*255,0,255))*65536+Math.round(Mt(An.g*255,0,255))*256+Math.round(Mt(An.b*255,0,255))}getHexString(e=Yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=St.workingColorSpace){St.workingToColorSpace(An.copy(this),t);let n=An.r,i=An.g,r=An.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=St.workingColorSpace){return St.workingToColorSpace(An.copy(this),t),e.r=An.r,e.g=An.g,e.b=An.b,e}getStyle(e=Yt){St.workingToColorSpace(An.copy(this),e);let t=An.r,n=An.g,i=An.b;return e!==Yt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ss),this.setHSL(ss.h+e,ss.s+t,ss.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ss),e.getHSL(qa);let n=ea(ss.h,qa.h,t),i=ea(ss.s,qa.s,t),r=ea(ss.l,qa.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new ze;ze.NAMES=Qd;var qn=class extends Kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gi,this.environmentIntensity=1,this.environmentRotation=new Gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},di=new U,Fi=new U,ol=new U,Ui=new U,nr=new U,ir=new U,Oh=new U,cl=new U,ll=new U,ul=new U,hl=new yt,dl=new yt,fl=new yt,ls=class s{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),di.subVectors(e,t),i.cross(di);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){di.subVectors(i,t),Fi.subVectors(n,t),ol.subVectors(e,t);let a=di.dot(di),o=di.dot(Fi),l=di.dot(ol),c=Fi.dot(Fi),u=Fi.dot(ol),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-o*u)*f,g=(a*u-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,Ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ui.x),l.addScaledVector(a,Ui.y),l.addScaledVector(o,Ui.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return hl.setScalar(0),dl.setScalar(0),fl.setScalar(0),hl.fromBufferAttribute(e,t),dl.fromBufferAttribute(e,n),fl.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(hl,r.x),a.addScaledVector(dl,r.y),a.addScaledVector(fl,r.z),a}static isFrontFacing(e,t,n,i){return di.subVectors(n,t),Fi.subVectors(e,t),di.cross(Fi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return di.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),di.cross(Fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;nr.subVectors(i,n),ir.subVectors(r,n),cl.subVectors(e,n);let l=nr.dot(cl),c=ir.dot(cl);if(l<=0&&c<=0)return t.copy(n);ll.subVectors(e,i);let u=nr.dot(ll),h=ir.dot(ll);if(u>=0&&h<=u)return t.copy(i);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(nr,a);ul.subVectors(e,r);let d=nr.dot(ul),g=ir.dot(ul);if(g>=0&&d<=g)return t.copy(r);let b=d*c-l*g;if(b<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(ir,o);let m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return Oh.subVectors(r,i),o=(h-u)/(h-u+(d-g)),t.copy(i).addScaledVector(Oh,o);let p=1/(m+b+f);return a=b*p,o=f*p,t.copy(n).addScaledVector(nr,a).addScaledVector(ir,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Xn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,fi):fi.fromBufferAttribute(r,a),fi.applyMatrix4(e.matrixWorld),this.expandByPoint(fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Xa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xa.copy(n.boundingBox)),Xa.applyMatrix4(e.matrixWorld),this.union(Xa)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fi),fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qr),ja.subVectors(this.max,qr),sr.subVectors(e.a,qr),rr.subVectors(e.b,qr),ar.subVectors(e.c,qr),rs.subVectors(rr,sr),as.subVectors(ar,rr),Es.subVectors(sr,ar);let t=[0,-rs.z,rs.y,0,-as.z,as.y,0,-Es.z,Es.y,rs.z,0,-rs.x,as.z,0,-as.x,Es.z,0,-Es.x,-rs.y,rs.x,0,-as.y,as.x,0,-Es.y,Es.x,0];return!pl(t,sr,rr,ar,ja)||(t=[1,0,0,0,1,0,0,0,1],!pl(t,sr,rr,ar,ja))?!1:(Ka.crossVectors(rs,as),t=[Ka.x,Ka.y,Ka.z],pl(t,sr,rr,ar,ja))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Oi=[new U,new U,new U,new U,new U,new U,new U,new U],fi=new U,Xa=new Xn,sr=new U,rr=new U,ar=new U,rs=new U,as=new U,Es=new U,qr=new U,ja=new U,Ka=new U,Ts=new U;function pl(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Ts.fromArray(s,r);let o=i.x*Math.abs(Ts.x)+i.y*Math.abs(Ts.y)+i.z*Math.abs(Ts.z),l=e.dot(Ts),c=t.dot(Ts),u=n.dot(Ts);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var on=new U,Ja=new Ye,jp=0,Wt=class extends mi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ou,this.updateRanges=[],this.gpuType=Kn,this.version=0,this._normalizationScale=e!==void 0?Pc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ja.fromBufferAttribute(this,t),Ja.applyMatrix3(e),this.setXY(t,Ja.x,Ja.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix3(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):hu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):du(e,this.array)}};var aa=class extends Wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var oa=class extends Wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var At=class extends Wt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Kp=new Xn,Xr=new U,ml=new U,rn=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Kp.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xr.subVectors(e,this.center);let t=Xr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Xr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ml.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xr.copy(e.center).add(ml)),this.expandByPoint(Xr.copy(e.center).sub(ml))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Jp=0,Zn=new Xe,gl=new Kt,or=new U,Vn=new Xn,jr=new Xn,mn=new U,Gt=class s extends mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=Ci(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_p(e)?oa:aa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new mt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Zn.makeRotationFromQuaternion(e),this.applyMatrix4(Zn),this}rotateX(e){return Zn.makeRotationX(e),this.applyMatrix4(Zn),this}rotateY(e){return Zn.makeRotationY(e),this.applyMatrix4(Zn),this}rotateZ(e){return Zn.makeRotationZ(e),this.applyMatrix4(Zn),this}translate(e,t,n){return Zn.makeTranslation(e,t,n),this.applyMatrix4(Zn),this}scale(e,t,n){return Zn.makeScale(e,t,n),this.applyMatrix4(Zn),this}lookAt(e){return gl.lookAt(e),gl.updateMatrix(),this.applyMatrix4(gl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(or).negate(),this.translate(or.x,or.y,or.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new At(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Vn.setFromBufferAttribute(r),this.morphTargetsRelative?(mn.addVectors(this.boundingBox.min,Vn.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(Vn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];jr.setFromBufferAttribute(o),this.morphTargetsRelative?(mn.addVectors(Vn.min,jr.min),Vn.expandByPoint(mn),mn.addVectors(Vn.max,jr.max),Vn.expandByPoint(mn)):(Vn.expandByPoint(jr.min),Vn.expandByPoint(jr.max))}Vn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)mn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(mn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)mn.fromBufferAttribute(o,c),l&&(or.fromBufferAttribute(e,c),mn.add(or)),i=Math.max(i,n.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Wt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let F=0;F<n.count;F++)o[F]=new U,l[F]=new U;let u=new U,h=new U,f=new U,d=new Ye,g=new Ye,b=new Ye,m=new U,p=new U;function x(F,P,C){c[F]=c[P]=c[C]=1,u.fromBufferAttribute(n,F),h.fromBufferAttribute(n,P),f.fromBufferAttribute(n,C),d.fromBufferAttribute(r,F),g.fromBufferAttribute(r,P),b.fromBufferAttribute(r,C),h.sub(u),f.sub(u),g.sub(d),b.sub(d);let I=1/(g.x*b.y-b.x*g.y);isFinite(I)&&(m.copy(h).multiplyScalar(b.y).addScaledVector(f,-g.y).multiplyScalar(I),p.copy(f).multiplyScalar(g.x).addScaledVector(h,-b.x).multiplyScalar(I),o[F].add(m),o[P].add(m),o[C].add(m),l[F].add(p),l[P].add(p),l[C].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let F=0,P=y.length;F<P;++F){let C=y[F],I=C.start,z=C.count;for(let N=I,A=I+z;N<A;N+=3)x(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let _=new U,M=new U,S=new U,v=new U;function E(F){S.fromBufferAttribute(i,F),v.copy(S);let P=o[F];_.copy(P),_.sub(S.multiplyScalar(S.dot(P))).normalize(),M.crossVectors(v,P);let I=M.dot(l[F])<0?-1:1;a.setXYZW(F,_.x,_.y,_.z,I)}for(let F=0,P=n.count;F<P;++F)c[F]&&E(F);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new U,r=new U,a=new U,o=new U,l=new U,c=new U,u=new U,h=new U;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),b=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(i,r),u.cross(h),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),h.subVectors(i,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)mn.fromBufferAttribute(e,t),mn.normalize(),e.setXYZ(t,mn.x,mn.y,mn.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u),d=0,g=0;for(let b=0,m=l.length;b<m;b++){o.isInterleavedBufferAttribute?d=l[b]*o.data.stride+o.offset:d=l[b]*u;for(let p=0;p<u;p++)f[g++]=c[d++]}return new Wt(f,u,h)}if(this.index===null)return ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},vr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ou,this.updateRanges=[],this.version=0,this.uuid=Ci()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Bh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Bh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Bh(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Ci()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Ln=new U,_r=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Pc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.applyMatrix4(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.applyNormalMatrix(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.transformDirection(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ia("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Wt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ia("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):hu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):du(e,this.data.array)}},xl=new U,Yp=new U,Zp=new mt,Wn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=xl.subVectors(n,t).cross(Yp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(xl),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Zp.getNormalMatrix(e),i=this.coplanarPoint(xl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},$p=0,Nn=class extends mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=Ci(),this.name="",this.type="Material",this.blending=Cr,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zl,this.blendDst=Hl,this.blendEquation=Ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=go,this.stencilZFail=go,this.stencilZPass=go,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ot(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){ot(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Wn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ye().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ye().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Bi=new U,bl=new U,Ya=new U,Za=new U,Fs=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Bi.copy(this.origin).addScaledVector(this.direction,t),Bi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){bl.copy(e).add(t).multiplyScalar(.5),Ya.copy(t).sub(e).normalize(),Za.copy(this.origin).sub(bl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ya),o=Za.dot(this.direction),l=-Za.dot(Ya),c=Za.lengthSq(),u=Math.abs(1-a*a),h,f,d,g;if(u>0)if(h=a*l-o,f=a*o-l,g=r*u,h>=0)if(f>=-g)if(f<=g){let b=1/u;h*=b,f*=b,d=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(bl).addScaledVector(Ya,f),d}intersectSphere(e,t){if(e.radius<0)return null;Bi.subVectors(e.center,this.origin);let n=Bi.dot(this.direction),i=Bi.dot(Bi)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),h>=0?(o=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Bi)!==null}intersectTriangle(e,t,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,f=e.y-a.y,d=e.z-a.z,g=t.x-a.x,b=t.y-a.y,m=t.z-a.z,p=n.x-a.x,x=n.y-a.y,y=n.z-a.z,_=Math.abs(l),M=Math.abs(c),S=Math.abs(u),v,E,F,P,C,I,z,N,A,B,D,W;if(_>=M&&_>=S?(F=l,I=h,A=g,W=p,l>=0?(v=c,E=u,P=f,C=d,z=b,N=m,B=x,D=y):(v=u,E=c,P=d,C=f,z=m,N=b,B=y,D=x)):M>=S?(F=c,I=f,A=b,W=x,c>=0?(v=u,E=l,P=d,C=h,z=m,N=g,B=y,D=p):(v=l,E=u,P=h,C=d,z=g,N=m,B=p,D=y)):(F=u,I=d,A=m,W=y,u>=0?(v=l,E=c,P=h,C=f,z=g,N=b,B=p,D=x):(v=c,E=l,P=f,C=h,z=b,N=g,B=x,D=p)),F===0)return null;let k=v/F,H=E/F,j=1/F,ee=P-k*I,xe=C-H*I,J=z-k*A,ce=N-H*A,Q=B-k*W,pe=D-H*W,he=Q*ce-pe*J,we=ee*pe-xe*Q,Je=J*xe-ce*ee;if(i){if(he<0||we<0||Je<0)return null}else if((he<0||we<0||Je<0)&&(he>0||we>0||Je>0))return null;let Ce=he+we+Je;if(Ce===0)return null;let ke=j*(he*I+we*A+Je*W);return(Ce>0?ke<0:ke>0)?null:this.at(ke/Ce,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wi=class extends Nn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.combine=Gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},kh=new Xe,As=new Fs,$a=new rn,zh=new U,Qa=new U,eo=new U,to=new U,vl=new U,no=new U,Hh=new U,io=new U,dt=class extends Kt{constructor(e=new Gt,t=new wi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){no.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(vl.fromBufferAttribute(h,e),a?no.addScaledVector(vl,u):no.addScaledVector(vl.sub(t),u))}t.add(no)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$a.copy(n.boundingSphere),$a.applyMatrix4(r),As.copy(e.ray).recast(e.near),!($a.containsPoint(As.origin)===!1&&(As.intersectSphere($a,zh)===null||As.origin.distanceToSquared(zh)>(e.far-e.near)**2))&&(kh.copy(r).invert(),As.copy(e.ray).applyMatrix4(kh),!(n.boundingBox!==null&&As.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,As)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,b=f.length;g<b;g++){let m=f[g],p=a[m.materialIndex],x=Math.max(m.start,d.start),y=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let _=x,M=y;_<M;_+=3){let S=o.getX(_),v=o.getX(_+1),E=o.getX(_+2);i=so(this,p,e,n,c,u,h,S,v,E),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),b=Math.min(o.count,d.start+d.count);for(let m=g,p=b;m<p;m+=3){let x=o.getX(m),y=o.getX(m+1),_=o.getX(m+2);i=so(this,a,e,n,c,u,h,x,y,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,b=f.length;g<b;g++){let m=f[g],p=a[m.materialIndex],x=Math.max(m.start,d.start),y=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=x,M=y;_<M;_+=3){let S=_,v=_+1,E=_+2;i=so(this,p,e,n,c,u,h,S,v,E),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),b=Math.min(l.count,d.start+d.count);for(let m=g,p=b;m<p;m+=3){let x=m,y=m+1,_=m+2;i=so(this,a,e,n,c,u,h,x,y,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function Qp(s,e,t,n,i,r,a,o){let l;if(e.side===yn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===Ri,o),l===null)return null;io.copy(o),io.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(io);return c<t.near||c>t.far?null:{distance:c,point:io.clone(),object:s}}function so(s,e,t,n,i,r,a,o,l,c){s.getVertexPosition(o,Qa),s.getVertexPosition(l,eo),s.getVertexPosition(c,to);let u=Qp(s,e,t,n,Qa,eo,to,Hh);if(u){let h=new U;ls.getBarycoord(Hh,Qa,eo,to,h),i&&(u.uv=ls.getInterpolatedAttribute(i,o,l,c,h,new Ye)),r&&(u.uv1=ls.getInterpolatedAttribute(r,o,l,c,h,new Ye)),a&&(u.normal=ls.getInterpolatedAttribute(a,o,l,c,h,new U),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new U,materialIndex:0};ls.getNormal(Qa,eo,to,f.normal),u.face=f,u.barycoord=h}return u}var Kr=new yt,Gh=new yt,Vh=new yt,em=new yt,Wh=new Xe,ro=new U,_l=new rn,qh=new Xe,yl=new Fs,ca=class extends dt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Rl,this.bindMatrix=new Xe,this.bindMatrixInverse=new Xe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Xn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ro),this.boundingBox.expandByPoint(ro)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new rn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ro),this.boundingSphere.expandByPoint(ro)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_l.copy(this.boundingSphere),_l.applyMatrix4(i),e.ray.intersectsSphere(_l)!==!1&&(qh.copy(i).invert(),yl.copy(e.ray).applyMatrix4(qh),!(this.boundingBox!==null&&yl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,yl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new yt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Rl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ud?this.bindMatrixInverse.copy(this.bindMatrix).invert():ot("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Gh.fromBufferAttribute(i.attributes.skinIndex,e),Vh.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(Kr.copy(t),t.set(0,0,0,0)):(Kr.set(t.x,t.y,t.z,1),t.set(0,0,0)),Kr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Vh.getComponent(r);if(a!==0){let o=Gh.getComponent(r);Wh.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(em.copy(Kr).applyMatrix4(Wh),a)}}return t.isVector4&&(t.w=Kr.w),t.applyMatrix4(this.bindMatrixInverse)}},yr=class extends Kt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Mr=class extends sn{constructor(e=null,t=1,n=1,i,r,a,o,l,c=nn,u=nn,h,f){super(null,a,o,l,c,u,i,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Xh=new Xe,tm=new Xe,la=class s{constructor(e=[],t=[]){this.uuid=Ci(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ot("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Xe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Xe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:tm;Xh.multiplyMatrices(o,t[r]),Xh.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Mr(t,e,e,ni,Kn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(ot("Skeleton: No bone found with UUID:",r),a=new yr),this.bones.push(a),this.boneInverses.push(new Xe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},vn=class extends Wt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},cr=new Xe,jh=new Xe,ao=[],Kh=new Xn,nm=new Xe,Jr=new dt,Yr=new rn,gn=class extends dt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,nm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Xn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cr),Kh.copy(e.boundingBox).applyMatrix4(cr),this.boundingBox.union(Kh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new rn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cr),Yr.copy(e.boundingSphere).applyMatrix4(cr),this.boundingSphere.union(Yr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Jr.geometry=this.geometry,Jr.material=this.material,Jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yr.copy(this.boundingSphere),Yr.applyMatrix4(n),e.ray.intersectsSphere(Yr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,cr),jh.multiplyMatrices(n,cr),Jr.matrixWorld=jh,Jr.raycast(e,ao);for(let a=0,o=ao.length;a<o;a++){let l=ao[a];l.instanceId=r,l.object=this,t.push(l)}ao.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new vn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Mr(new Float32Array(i*this.count),i,this.count,Ko,Kn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Rs=new rn,im=new Ye(.5,.5),oo=new U,ei=class{constructor(e=new Wn,t=new Wn,n=new Wn,i=new Wn,r=new Wn,a=new Wn){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Qn,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],g=r[8],b=r[9],m=r[10],p=r[11],x=r[12],y=r[13],_=r[14],M=r[15];if(i[0].setComponents(c-a,d-u,p-g,M-x).normalize(),i[1].setComponents(c+a,d+u,p+g,M+x).normalize(),i[2].setComponents(c+o,d+h,p+b,M+y).normalize(),i[3].setComponents(c-o,d-h,p-b,M-y).normalize(),n)i[4].setComponents(l,f,m,_).normalize(),i[5].setComponents(c-l,d-f,p-m,M-_).normalize();else if(i[4].setComponents(c-l,d-f,p-m,M-_).normalize(),t===Qn)i[5].setComponents(c+l,d+f,p+m,M+_).normalize();else if(t===us)i[5].setComponents(l,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Rs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Rs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Rs)}intersectsSprite(e){Rs.center.set(0,0,0);let t=im.distanceTo(e.center);return Rs.radius=.7071067811865476+t,Rs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Rs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(oo.x=i.normal.x>0?e.max.x:e.min.x,oo.y=i.normal.y>0?e.max.y:e.min.y,oo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(oo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Jh=new Xe,Ao=class s{constructor(){this.coordinateSystem=Qn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];Jh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new ei),n[i].setFromProjectionMatrix(Jh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new ei),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var Sr=class extends Nn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ro=new U,Co=new U,Yh=new Xe,Zr=new Fs,co=new rn,Ml=new U,Zh=new U,Us=class extends Kt{constructor(e=new Gt,t=new Sr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Ro.fromBufferAttribute(t,i-1),Co.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Ro.distanceTo(Co);e.setAttribute("lineDistance",new At(n,1))}else ot("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),co.copy(n.boundingSphere),co.applyMatrix4(i),co.radius+=r,e.ray.intersectsSphere(co)===!1)return;Yh.copy(i).invert(),Zr.copy(e.ray).applyMatrix4(Yh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let b=d,m=g-1;b<m;b+=c){let p=u.getX(b),x=u.getX(b+1),y=lo(this,e,Zr,l,p,x,b);y&&t.push(y)}if(this.isLineLoop){let b=u.getX(g-1),m=u.getX(d),p=lo(this,e,Zr,l,b,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let b=d,m=g-1;b<m;b+=c){let p=lo(this,e,Zr,l,b,b+1,b);p&&t.push(p)}if(this.isLineLoop){let b=lo(this,e,Zr,l,g-1,d,g-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function lo(s,e,t,n,i,r,a){let o=s.geometry.attributes.position;if(Ro.fromBufferAttribute(o,i),Co.fromBufferAttribute(o,r),t.distanceSqToSegment(Ro,Co,Ml,Zh)>n)return;Ml.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Ml);if(!(c<e.near||c>e.far))return{distance:c,point:Zh.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var $h=new U,Qh=new U,ua=class extends Us{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)$h.fromBufferAttribute(t,i),Qh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+$h.distanceTo(Qh);e.setAttribute("lineDistance",new At(n,1))}else ot("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ha=class extends Us{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},wr=class extends Nn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ed=new Xe,Pl=new Fs,uo=new rn,ho=new U,da=class extends Kt{constructor(e=new Gt,t=new wr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),uo.copy(n.boundingSphere),uo.applyMatrix4(i),uo.radius+=r,e.ray.intersectsSphere(uo)===!1)return;ed.copy(i).invert(),Pl.copy(e.ray).applyMatrix4(ed);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=f,b=d;g<b;g++){let m=c.getX(g);ho.fromBufferAttribute(h,m),td(ho,m,l,i,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let g=f,b=d;g<b;g++)ho.fromBufferAttribute(h,g),td(ho,g,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function td(s,e,t,n,i,r,a){let o=Pl.distanceSqToPoint(s);if(o<t){let l=new U;Pl.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var fa=class extends sn{constructor(e=[],t=qs,n,i,r,a,o,l,c,u){super(e,t,n,i,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Os=class extends sn{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var gi=class extends sn{constructor(e,t,n=jn,i,r,a,o=nn,l=nn,c,u=Hi,h=1){if(u!==Hi&&u!==Ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,i,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new xr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},pa=class extends gi{constructor(e,t=jn,n=qs,i,r,a=nn,o=nn,l,c=Hi){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,i,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ma=class extends sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Fn=class s extends Gt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new At(c,3)),this.setAttribute("normal",new At(u,3)),this.setAttribute("uv",new At(h,2));function g(b,m,p,x,y,_,M,S,v,E,F){let P=_/v,C=M/E,I=_/2,z=M/2,N=S/2,A=v+1,B=E+1,D=0,W=0,k=new U;for(let H=0;H<B;H++){let j=H*C-z;for(let ee=0;ee<A;ee++){let xe=ee*P-I;k[b]=xe*x,k[m]=j*y,k[p]=N,c.push(k.x,k.y,k.z),k[b]=0,k[m]=0,k[p]=S>0?1:-1,u.push(k.x,k.y,k.z),h.push(ee/v),h.push(1-H/E),D+=1}}for(let H=0;H<E;H++)for(let j=0;j<v;j++){let ee=f+j+A*H,xe=f+j+A*(H+1),J=f+(j+1)+A*(H+1),ce=f+(j+1)+A*H;l.push(ee,xe,ce),l.push(xe,J,ce),W+=6}o.addGroup(d,W,F),d+=W,f+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},ga=class s extends Gt{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],u=t/2,h=Math.PI/2*e,f=t,d=2*h+f,g=n*2+r,b=i+1,m=new U,p=new U;for(let x=0;x<=g;x++){let y=0,_=0,M=0,S=0;if(x<=n){let F=x/n,P=F*Math.PI/2;_=-u-e*Math.cos(P),M=e*Math.sin(P),S=-e*Math.cos(P),y=F*h}else if(x<=n+r){let F=(x-n)/r;_=-u+F*t,M=e,S=0,y=h+F*f}else{let F=(x-n-r)/n,P=F*Math.PI/2;_=u+e*Math.sin(P),M=e*Math.cos(P),S=e*Math.sin(P),y=h+f+F*h}let v=Math.max(0,Math.min(1,y/d)),E=0;x===0?E=.5/i:x===g&&(E=-.5/i);for(let F=0;F<=i;F++){let P=F/i,C=P*Math.PI*2,I=Math.sin(C),z=Math.cos(C);p.x=-M*z,p.y=_,p.z=M*I,o.push(p.x,p.y,p.z),m.set(-M*z,S,M*I),m.normalize(),l.push(m.x,m.y,m.z),c.push(P+E,v)}if(x>0){let F=(x-1)*b;for(let P=0;P<i;P++){let C=F+P,I=F+P+1,z=x*b+P,N=x*b+P+1;a.push(C,I,z),a.push(I,N,z)}}}this.setIndex(a),this.setAttribute("position",new At(o,3)),this.setAttribute("normal",new At(l,3)),this.setAttribute("uv",new At(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var Ei=class s extends Gt{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let u=[],h=[],f=[],d=[],g=0,b=[],m=n/2,p=0;x(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new At(h,3)),this.setAttribute("normal",new At(f,3)),this.setAttribute("uv",new At(d,2));function x(){let _=new U,M=new U,S=0,v=(t-e)/n;for(let E=0;E<=r;E++){let F=[],P=E/r,C=P*(t-e)+e;for(let I=0;I<=i;I++){let z=I/i,N=z*l+o,A=Math.sin(N),B=Math.cos(N);M.x=C*A,M.y=-P*n+m,M.z=C*B,h.push(M.x,M.y,M.z),_.set(A,v,B).normalize(),f.push(_.x,_.y,_.z),d.push(z,1-P),F.push(g++)}b.push(F)}for(let E=0;E<i;E++)for(let F=0;F<r;F++){let P=b[F][E],C=b[F+1][E],I=b[F+1][E+1],z=b[F][E+1];(e>0||F!==0)&&(u.push(P,C,z),S+=3),(t>0||F!==r-1)&&(u.push(C,I,z),S+=3)}c.addGroup(p,S,0),p+=S}function y(_){let M=g,S=new Ye,v=new U,E=0,F=_===!0?e:t,P=_===!0?1:-1;for(let I=1;I<=i;I++)h.push(0,m*P,0),f.push(0,P,0),d.push(.5,.5),g++;let C=g;for(let I=0;I<=i;I++){let N=I/i*l+o,A=Math.cos(N),B=Math.sin(N);v.x=F*B,v.y=m*P,v.z=F*A,h.push(v.x,v.y,v.z),f.push(0,P,0),S.x=A*.5+.5,S.y=B*.5*P+.5,d.push(S.x,S.y),g++}for(let I=0;I<i;I++){let z=M+I,N=C+I;_===!0?u.push(N,N+1,z):u.push(N+1,N,z),E+=3}c.addGroup(p,E,_===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Po=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ot("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let u=n[i],f=n[i+1]-u,d=(a-u)/f;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=t||(a.isVector2?new Ye:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,i=[],r=[],a=[],o=new U,l=new Xe;for(let d=0;d<=e;d++){let g=d/e;i[d]=this.getTangentAt(g,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),h=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Mt(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(Mt(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],d*g)),a[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function fu(){let s=0,e=0,t=0,n=0;function i(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let f=(a-r)/c-(o-r)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+h)+(l-o)/h;f*=u,d*=u,i(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+n*o}}}var nd=new U,id=new U,Sl=new fu,wl=new fu,El=new fu,Vi=class extends Po{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new U){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=i[(o-1)%r]:(id.subVectors(i[0],i[1]).add(i[0]),c=id);let h=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?u=i[(o+2)%r]:(nd.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=nd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),d),b=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);b<1e-4&&(b=1),g<1e-4&&(g=b),m<1e-4&&(m=b),Sl.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,g,b,m),wl.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,g,b,m),El.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,g,b,m)}else this.curveType==="catmullrom"&&(Sl.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),wl.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),El.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(Sl.calc(l),wl.calc(l),El.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new U().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var Bs=class s extends Gt{constructor(e=[new Ye(0,-.5),new Ye(.5,0),new Ye(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Mt(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/t,h=new U,f=new Ye,d=new U,g=new U,b=new U,m=0,p=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,d.x=p*1,d.y=-m,d.z=p*0,b.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:b.normalize(),l.push(b.x,b.y,b.z);break;default:m=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=b.x,d.y+=b.y,d.z+=b.z,d.normalize(),l.push(d.x,d.y,d.z),b.copy(g)}for(let x=0;x<=t;x++){let y=n+x*u*i,_=Math.sin(y),M=Math.cos(y);for(let S=0;S<=e.length-1;S++){h.x=e[S].x*_,h.y=e[S].y,h.z=e[S].x*M,a.push(h.x,h.y,h.z),f.x=x/t,f.y=S/(e.length-1),o.push(f.x,f.y);let v=l[3*S+0]*_,E=l[3*S+1],F=l[3*S+0]*M;c.push(v,E,F)}}for(let x=0;x<t;x++)for(let y=0;y<e.length-1;y++){let _=y+x*e.length,M=_,S=_+e.length,v=_+e.length+1,E=_+1;r.push(M,S,E),r.push(v,E,S)}this.setIndex(r),this.setAttribute("position",new At(a,3)),this.setAttribute("uv",new At(o,2)),this.setAttribute("normal",new At(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var tn=class s extends Gt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,u=l+1,h=e/o,f=t/l,d=[],g=[],b=[],m=[];for(let p=0;p<u;p++){let x=p*f-a;for(let y=0;y<c;y++){let _=y*h-r;g.push(_,-x,0),b.push(0,0,1),m.push(y/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){let y=x+c*p,_=x+c*(p+1),M=x+1+c*(p+1),S=x+1+c*p;d.push(y,_,S),d.push(_,M,S)}this.setIndex(d),this.setAttribute("position",new At(g,3)),this.setAttribute("normal",new At(b,3)),this.setAttribute("uv",new At(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var ks=class s extends Gt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new U,f=new U,d=[],g=[],b=[],m=[];for(let p=0;p<=n;p++){let x=[],y=p/n,_=a+y*o,M=e*Math.cos(_),S=Math.sqrt(e*e-M*M),v=0;p===0&&a===0?v=.5/t:p===n&&l===Math.PI&&(v=-.5/t);for(let E=0;E<=t;E++){let F=E/t,P=i+F*r;h.x=-S*Math.cos(P),h.y=M,h.z=S*Math.sin(P),g.push(h.x,h.y,h.z),f.copy(h).normalize(),b.push(f.x,f.y,f.z),m.push(F+v,1-y),x.push(c++)}u.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){let y=u[p][x+1],_=u[p][x],M=u[p+1][x],S=u[p+1][x+1];(p!==0||a>0)&&d.push(y,_,S),(p!==n-1||l<Math.PI)&&d.push(_,M,S)}this.setIndex(d),this.setAttribute("position",new At(g,3)),this.setAttribute("normal",new At(b,3)),this.setAttribute("uv",new At(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var xa=class s extends Gt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],u=[],h=[],f=new U,d=new U,g=new U;for(let b=0;b<=n;b++){let m=a+b/n*o;for(let p=0;p<=i;p++){let x=p/i*r;d.x=(e+t*Math.cos(m))*Math.cos(x),d.y=(e+t*Math.cos(m))*Math.sin(x),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),f.x=e*Math.cos(x),f.y=e*Math.sin(x),g.subVectors(d,f).normalize(),u.push(g.x,g.y,g.z),h.push(p/i),h.push(b/n)}}for(let b=1;b<=n;b++)for(let m=1;m<=i;m++){let p=(i+1)*b+m-1,x=(i+1)*(b-1)+m-1,y=(i+1)*(b-1)+m,_=(i+1)*b+m;l.push(p,x,_),l.push(x,y,_)}this.setIndex(l),this.setAttribute("position",new At(c,3)),this.setAttribute("normal",new At(u,3)),this.setAttribute("uv",new At(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var ba=class extends Nn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new ze(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Ks(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(sd(i))i.isRenderTargetTexture?(ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(sd(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Pn(s){let e={};for(let t=0;t<s.length;t++){let n=Ks(s[t]);for(let i in n)e[i]=n[i]}return e}function sd(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function sm(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function pu(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:St.workingColorSpace}var ef={clone:Ks,merge:Pn},rm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,am=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zt=class extends Nn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rm,this.fragmentShader=am,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ks(e.uniforms),this.uniformsGroups=sm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new ze().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ye().fromArray(i.value);break;case"v3":this.uniforms[n].value=new U().fromArray(i.value);break;case"v4":this.uniforms[n].value=new yt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new mt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Xe().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Io=class extends zt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},It=class extends Nn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cc,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_n=class extends It{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ye(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Mt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Is('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Is('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Er=class extends Nn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Lo=class extends Nn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function cs(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function $r(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function om(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function rd(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)i[a++]=s[o+l]}return i}function cm(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}var Ti=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Do=class extends Ti{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cs,endingEnd:Cs}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ps:r=e,o=2*t-n;break;case ta:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ps:a=e,l=2*n-t;break;case ta:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(i-t),b=g*g,m=b*g,p=-f*m+2*f*b-f*g,x=(1+f)*m+(-1.5-2*f)*b+(-.5+f)*g+1,y=(-1-d)*m+(1.5+d)*b+.5*g,_=d*m-d*b;for(let M=0;M!==o;++M)r[M]=p*a[u+M]+x*a[c+M]+y*a[l+M]+_*a[h+M];return r}},va=class extends Ti{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(i-t),h=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*h+a[l+f]*u;return r}},No=class extends Ti{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Fo=class extends Ti{interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let g=(n-t)/(i-t),b=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*b+a[l+m]*g;return r}let f=o*2,d=e-1;for(let g=0;g!==o;++g){let b=a[c+g],m=a[l+g],p=d*f+g*2,x=h[p],y=h[p+1],_=e*f+g*2,M=u[_],S=u[_+1],v=um(n,t,x,M,i);r[g]=tf(v,b,y,S,m)}return r}};function tf(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function lm(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function um(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){let o=tf(r,e,t,n,i)-s;if(Math.abs(o)<1e-10)break;let l=lm(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var On=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=cs(t,this.TimeBufferType),this.values=cs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:cs(e.times,Array),values:cs(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),$r(e.settings)&&(n.settings={inTangents:cs(e.settings.inTangents,Array),outTangents:cs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new No(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new va(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Do(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Fo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ls:t=this.InterpolantFactoryMethodDiscrete;break;case Ds:t=this.InterpolantFactoryMethodLinear;break;case mo:t=this.InterpolantFactoryMethodSmooth;break;case Cl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ot("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ls;case this.InterpolantFactoryMethodLinear:return Ds;case this.InterpolantFactoryMethodSmooth:return mo;case this.InterpolantFactoryMethodBezier:return Cl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;$r(this.settings)&&(ad(this.settings.inTangents,e),ad(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;$r(this.settings)&&(od(this.settings.inTangents,e),od(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(pt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(pt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){pt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){pt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&yp(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){pt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===mo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(i)l=!0;else{let h=o*n,f=h-n,d=h+n;for(let g=0;g!==n;++g){let b=t[h+g];if(b!==t[f+g]||b!==t[d+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,$r(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function ad(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function od(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}On.prototype.ValueTypeName="";On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=Ds;var Wi=class extends On{constructor(e,t,n){super(e,t,n)}};Wi.prototype.ValueTypeName="bool";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=Ls;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var _a=class extends On{constructor(e,t,n,i){super(e,t,n,i)}};_a.prototype.ValueTypeName="color";var qi=class extends On{constructor(e,t,n,i){super(e,t,n,i)}};qi.prototype.ValueTypeName="number";var Uo=class extends Ti{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let u=c+o;c!==u;c+=4)Ut.slerpFlat(r,0,a,c-o,a,c,l);return r}},Xi=class extends On{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Uo(this.times,this.values,this.getValueSize(),e)}};Xi.prototype.ValueTypeName="quaternion";Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var ji=class extends On{constructor(e,t,n){super(e,t,n)}};ji.prototype.ValueTypeName="string";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=Ls;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var hs=class extends On{constructor(e,t,n,i){super(e,t,n,i)}};hs.prototype.ValueTypeName="vector";var zs=class{constructor(e="",t=-1,n=[],i=Rc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Ci(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(dm(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(On.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let u=om(l);l=rd(l,1,u),c=rd(c,1,u),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new qi(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],u=c.name.match(r);if(u&&u.length>1){let h=u[1],f=i[h];f||(i[h]=f=[]),f.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function hm(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return qi;case"vector":case"vector2":case"vector3":case"vector4":return hs;case"color":return _a;case"quaternion":return Xi;case"bool":case"boolean":return Wi;case"string":return ji}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function dm(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=hm(s.type);if(s.times===void 0){let n=[],i=[];cm(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),$r(s.settings)&&(t.settings={inTangents:cs(s.settings.inTangents,Float32Array),outTangents:cs(s.settings.outTangents,Float32Array)}),t}var Si={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(cd(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!cd(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function cd(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Oo=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&i.onStart!==void 0&&i.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],g=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},nf=new Oo,Ai=class{constructor(e){this.manager=e!==void 0?e:nf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ai.DEFAULT_MATERIAL_NAME="__DEFAULT";var ki={},Il=class extends Error{constructor(e,t){super(e),this.response=t}},Tr=class extends Ai{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Si.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ki[e]!==void 0){ki[e].push({onLoad:t,onProgress:n,onError:i});return}ki[e]=[],ki[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&ot("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=ki[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,b=0,m=new ReadableStream({start(p){x();function x(){h.read().then(({done:y,value:_})=>{if(y)p.close();else{b+=_.byteLength;let M=new ProgressEvent("progress",{lengthComputable:g,loaded:b,total:d});for(let S=0,v=u.length;S<v;S++){let E=u[S];E.onProgress&&E.onProgress(M)}p.enqueue(_),x()}},y=>{p.error(y)})}}});return new Response(m)}else throw new Il(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{Si.add(`file:${e}`,c);let u=ki[e];delete ki[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=ki[e];if(u===void 0)throw this.manager.itemError(e),c;delete ki[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var lr=new WeakMap,Bo=class extends Ai{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Si.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=lr.get(a);h===void 0&&(h=[],lr.set(a,h)),h.push({onLoad:t,onError:i})}return a}let o=mr("img");function l(){u(),t&&t(this);let h=lr.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}lr.delete(this),r.manager.itemEnd(e)}function c(h){u(),i&&i(h),Si.remove(`image:${e}`);let f=lr.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(h)}lr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Si.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var ya=class extends Ai{constructor(e){super(e)}load(e,t,n,i){let r=new sn,a=new Bo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},ds=class extends Kt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Tl=new Xe,ld=new U,ud=new U,fs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ye(512,512),this.mapType=Bn,this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ei,this._frameExtents=new Ye(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ld.setFromMatrixPosition(e.matrixWorld),t.position.copy(ld),ud.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ud),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Tl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Tl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===us||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Tl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},fo=new U,po=new Ut,Mi=new U,Ma=class extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=Qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(fo,po,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fo,po,Mi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(fo,po,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fo,po,Mi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},os=new U,hd=new Ye,dd=new Ye,$t=class extends Ma{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ns*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Qr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ns*2*Math.atan(Math.tan(Qr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(os.x,os.y).multiplyScalar(-e/os.z),os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(os.x,os.y).multiplyScalar(-e/os.z)}getViewSize(e,t){return this.getViewBounds(e,hd,dd),t.subVectors(dd,hd)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Qr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ll=class extends fs{constructor(){super(new $t(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ns*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Hs=class extends ds{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Ll}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Dl=class extends fs{constructor(){super(new $t(90,1,.5,500)),this.isPointLightShadow=!0}},ps=class extends ds{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Dl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Rn=class extends Ma{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Nl=class extends fs{constructor(){super(new Rn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gs=class extends ds{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.shadow=new Nl}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ki=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},ms=class extends Gt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Al=new WeakMap,Sa=class extends Ai{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&ot("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&ot("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Si.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Al.has(a)===!0?(i&&i(Al.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Si.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Al.set(l,c),Si.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Si.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ur=-90,hr=1,Ar=class extends Kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new $t(ur,hr,e,t);i.layers=this.layers,this.add(i);let r=new $t(ur,hr,e,t);r.layers=this.layers,this.add(r);let a=new $t(ur,hr,e,t);a.layers=this.layers,this.add(a);let o=new $t(ur,hr,e,t);o.layers=this.layers,this.add(o);let l=new $t(ur,hr,e,t);l.layers=this.layers,this.add(l);let c=new $t(ur,hr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===us)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ko=class extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var zo=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,a;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,a=i;r!==a;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,i){Ut.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let a=this._workIndex*r;Ut.multiplyQuaternionsFlat(e,a,e,t,e,n),Ut.slerpFlat(e,t,e,t,e,a,i)}_lerp(e,t,n,i,r){let a=1-i;for(let o=0;o!==r;++o){let l=t+o;e[l]=e[l]*a+e[n+o]*i}}_lerpAdditive(e,t,n,i,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*i}}},mu="\\[\\]\\.:\\/",fm=new RegExp("["+mu+"]","g"),gu="[^"+mu+"]",pm="[^"+mu.replace("\\.","")+"]",mm=/((?:WC+[\/:])*)/.source.replace("WC",gu),gm=/(WCOD+)?/.source.replace("WCOD",pm),xm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gu),bm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gu),vm=new RegExp("^"+mm+gm+xm+bm+"$"),_m=["material","materials","bones","map"],Fl=class{constructor(e,t,n){let i=n||Vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Vt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(fm,"")}static parseTrackName(e){let t=vm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);_m.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ot("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){pt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){pt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){pt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){pt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){pt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;pt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Vt.Composite=Fl;Vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Vt.prototype.GetterByBindingType=[Vt.prototype._getValue_direct,Vt.prototype._getValue_array,Vt.prototype._getValue_arrayElement,Vt.prototype._getValue_toArray];Vt.prototype.SetterByBindingTypeAndVersioning=[[Vt.prototype._setValue_direct,Vt.prototype._setValue_direct_setNeedsUpdate,Vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_array,Vt.prototype._setValue_array_setNeedsUpdate,Vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_arrayElement,Vt.prototype._setValue_arrayElement_setNeedsUpdate,Vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_fromArray,Vt.prototype._setValue_fromArray_setNeedsUpdate,Vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ho=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,a=r.length,o=new Array(a),l={endingStart:Cs,endingEnd:Cs};for(let c=0;c!==a;++c){let u=r[c].createInterpolant(null);o[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Bd,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,r=e._clip.duration,a=r/i,o=i/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case zd:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(a),c[u].accumulateAdditive(o);break;case Rc:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(a),c[u].accumulate(i,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,a=n===kd;if(e===0)return r===-1?i:a&&(r&1)===1?t-i:i;if(n===Od){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=t||i<0){let o=Math.floor(i/t);i-=t*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=i;if(a&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=Ps,i.endingEnd=Ps):(e?i.endingStart=this.zeroSlopeAtStart?Ps:Cs:i.endingStart=ta,t?i.endingEnd=this.zeroSlopeAtEnd?Ps:Cs:i.endingEnd=ta)}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=n,this}},ym=new Float32Array(1),wa=class extends mi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,u=c[l];u===void 0&&(u={},c[l]=u);for(let h=0;h!==r;++h){let f=i[h],d=f.name,g=u[d];if(g!==void 0)++g.referenceCount,a[h]=g;else{if(g=a[h],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,d));continue}let b=t&&t._propertyBindings[h].binding.parsedPath;g=new zo(Vt.create(n,d,b),f.ValueTypeName,f.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,d),a[h]=g}o[h].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=i.length,i.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a[r],l=o.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;let h=o.actionByRoot,f=(e._localRoot||this._root).uuid;delete h[f],l.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,a=i[t];a===void 0&&(a={},i[t]=a),a[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new va(new Float32Array(2),new Float32Array(2),1,ym),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,a=typeof e=="string"?zs.findByName(i,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip[o],c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Rc),l!==void 0){let h=l.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let u=new Ho(this,a,t,n);return this._bindAction(u,c),this._addInactiveAction(u,o,r),u}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?zs.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let u=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a in n){let o=n[a].actionByRoot,l=o[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Ul=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};function xu(s,e,t,n){let i=Mm(n);switch(t){case tu:return s*e;case Ko:return s*e/i.components*i.byteLength;case Jo:return s*e/i.components*i.byteLength;case gs:return s*e*2/i.components*i.byteLength;case Yo:return s*e*2/i.components*i.byteLength;case nu:return s*e*3/i.components*i.byteLength;case ni:return s*e*4/i.components*i.byteLength;case Zo:return s*e*4/i.components*i.byteLength;case Ea:case Ta:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Aa:case Ra:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Qo:case tc:return Math.max(s,16)*Math.max(e,8)/4;case $o:case ec:return Math.max(s,8)*Math.max(e,8)/2;case nc:case ic:case rc:case ac:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case sc:case Ca:case oc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case cc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case lc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case uc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case hc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case dc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case fc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case pc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case mc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case gc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case xc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case bc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case vc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case _c:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case yc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Mc:case Sc:case wc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Ec:case Tc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Pa:case Ac:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Mm(s){switch(s){case Bn:case Zl:return{byteLength:1,components:1};case Lr:case $l:case ln:return{byteLength:2,components:1};case Xo:case jo:return{byteLength:2,components:4};case jn:case qo:case Kn:return{byteLength:4,components:1};case Ql:case eu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Ef(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function wm(s){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,h=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){let u=l.array,h=l.updateRanges;if(s.bindBuffer(c,o),h.length===0)s.bufferSubData(c,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){let g=h[f],b=h[d];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++f,h[f]=b)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){let b=h[d];s.bufferSubData(c,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var Em=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tm=`#ifdef USE_ALPHAHASH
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
#endif`,Am=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Im=`#ifdef USE_AOMAP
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
#endif`,Lm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dm=`#ifdef USE_BATCHING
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
#endif`,Nm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Um=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Om=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bm=`#ifdef USE_IRIDESCENCE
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
#endif`,km=`#ifdef USE_BUMPMAP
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
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Km=`#define PI 3.141592653589793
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
} // validated`,Jm=`vec3 transformedNormal = objectNormal;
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
#endif`,Ym=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$m=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,eg="gl_FragColor = linearToOutputTexel( gl_FragColor );",tg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ng=`#ifdef USE_ENVMAP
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
#endif`,ig=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,sg=`#ifdef USE_ENVMAP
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
#endif`,rg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ag=`#ifdef USE_ENVMAP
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
#endif`,og=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ug=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hg=`#ifdef USE_GRADIENTMAP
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
}`,dg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,gg=`#ifdef USE_ENVMAP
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
#endif`,xg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yg=`PhysicalMaterial material;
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
#endif`,Mg=`uniform sampler2D dfgLUT;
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
}`,Sg=`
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
#endif`,wg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Eg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ag=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ig=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ng=`#if defined( USE_POINTS_UV )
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
#endif`,Fg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ug=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Og=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bg=`#if defined( USE_MORPHCOLORS )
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
#endif`,kg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zg=`#ifdef USE_MORPHTARGETS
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
#endif`,Hg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,jg=`#ifdef USE_NORMALMAP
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
#endif`,Kg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$g=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,e0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,t0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,n0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,i0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,s0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,r0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,a0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,o0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,l0=`float getShadowMask() {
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
}`,u0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,h0=`#ifdef USE_SKINNING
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
#endif`,d0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,f0=`#ifdef USE_SKINNING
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
#endif`,p0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,m0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,g0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,x0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,b0=`#ifdef USE_TRANSMISSION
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
#endif`,v0=`#ifdef USE_TRANSMISSION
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
#endif`,_0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,w0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,E0=`uniform sampler2D t2D;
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
}`,T0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A0=`uniform float backgroundBlurriness;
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
}`,R0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P0=`#include <common>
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
}`,I0=`#if DEPTH_PACKING == 3200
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
}`,L0=`#define DISTANCE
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
}`,D0=`#define DISTANCE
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
}`,N0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,F0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U0=`uniform float scale;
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
}`,O0=`uniform vec3 diffuse;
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
}`,B0=`#include <common>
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
}`,k0=`uniform vec3 diffuse;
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
}`,z0=`#define LAMBERT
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
}`,H0=`#define LAMBERT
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
}`,G0=`#define MATCAP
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
}`,V0=`#define MATCAP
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
}`,W0=`#define NORMAL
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
}`,q0=`#define NORMAL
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
}`,X0=`#define PHONG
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
}`,j0=`#define PHONG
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
}`,K0=`#define STANDARD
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
}`,J0=`#define STANDARD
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
}`,Y0=`#define TOON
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
}`,Z0=`#define TOON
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
}`,$0=`uniform float size;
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
}`,Q0=`uniform vec3 diffuse;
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
}`,ex=`#include <common>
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
}`,tx=`uniform vec3 color;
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
}`,nx=`uniform float rotation;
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
}`,ix=`uniform vec3 diffuse;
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
}`,gt={alphahash_fragment:Em,alphahash_pars_fragment:Tm,alphamap_fragment:Am,alphamap_pars_fragment:Rm,alphatest_fragment:Cm,alphatest_pars_fragment:Pm,aomap_fragment:Im,aomap_pars_fragment:Lm,batching_pars_vertex:Dm,batching_vertex:Nm,begin_vertex:Fm,beginnormal_vertex:Um,bsdfs:Om,iridescence_fragment:Bm,bumpmap_pars_fragment:km,clipping_planes_fragment:zm,clipping_planes_pars_fragment:Hm,clipping_planes_pars_vertex:Gm,clipping_planes_vertex:Vm,color_fragment:Wm,color_pars_fragment:qm,color_pars_vertex:Xm,color_vertex:jm,common:Km,defaultnormal_vertex:Jm,displacementmap_pars_vertex:Ym,displacementmap_vertex:Zm,emissivemap_fragment:$m,emissivemap_pars_fragment:Qm,colorspace_fragment:eg,colorspace_pars_fragment:tg,envmap_fragment:ng,envmap_common_pars_fragment:ig,envmap_pars_fragment:sg,envmap_pars_vertex:rg,envmap_physical_pars_fragment:gg,envmap_vertex:ag,fog_vertex:og,fog_pars_vertex:cg,fog_fragment:lg,fog_pars_fragment:ug,gradientmap_pars_fragment:hg,lightmap_pars_fragment:dg,lights_lambert_fragment:fg,lights_lambert_pars_fragment:pg,lights_pars_begin:mg,lights_toon_fragment:xg,lights_toon_pars_fragment:bg,lights_phong_fragment:vg,lights_phong_pars_fragment:_g,lights_physical_fragment:yg,lights_physical_pars_fragment:Mg,lights_fragment_begin:Sg,lights_fragment_maps:wg,lights_fragment_end:Eg,lightprobes_pars_fragment:Tg,logdepthbuf_fragment:Ag,logdepthbuf_pars_fragment:Rg,logdepthbuf_pars_vertex:Cg,logdepthbuf_vertex:Pg,map_fragment:Ig,map_pars_fragment:Lg,map_particle_fragment:Dg,map_particle_pars_fragment:Ng,metalnessmap_fragment:Fg,metalnessmap_pars_fragment:Ug,morphinstance_vertex:Og,morphcolor_vertex:Bg,morphnormal_vertex:kg,morphtarget_pars_vertex:zg,morphtarget_vertex:Hg,normal_fragment_begin:Gg,normal_fragment_maps:Vg,normal_pars_fragment:Wg,normal_pars_vertex:qg,normal_vertex:Xg,normalmap_pars_fragment:jg,clearcoat_normal_fragment_begin:Kg,clearcoat_normal_fragment_maps:Jg,clearcoat_pars_fragment:Yg,iridescence_pars_fragment:Zg,opaque_fragment:$g,packing:Qg,premultiplied_alpha_fragment:e0,project_vertex:t0,dithering_fragment:n0,dithering_pars_fragment:i0,roughnessmap_fragment:s0,roughnessmap_pars_fragment:r0,shadowmap_pars_fragment:a0,shadowmap_pars_vertex:o0,shadowmap_vertex:c0,shadowmask_pars_fragment:l0,skinbase_vertex:u0,skinning_pars_vertex:h0,skinning_vertex:d0,skinnormal_vertex:f0,specularmap_fragment:p0,specularmap_pars_fragment:m0,tonemapping_fragment:g0,tonemapping_pars_fragment:x0,transmission_fragment:b0,transmission_pars_fragment:v0,uv_pars_fragment:_0,uv_pars_vertex:y0,uv_vertex:M0,worldpos_vertex:S0,background_vert:w0,background_frag:E0,backgroundCube_vert:T0,backgroundCube_frag:A0,cube_vert:R0,cube_frag:C0,depth_vert:P0,depth_frag:I0,distance_vert:L0,distance_frag:D0,equirect_vert:N0,equirect_frag:F0,linedashed_vert:U0,linedashed_frag:O0,meshbasic_vert:B0,meshbasic_frag:k0,meshlambert_vert:z0,meshlambert_frag:H0,meshmatcap_vert:G0,meshmatcap_frag:V0,meshnormal_vert:W0,meshnormal_frag:q0,meshphong_vert:X0,meshphong_frag:j0,meshphysical_vert:K0,meshphysical_frag:J0,meshtoon_vert:Y0,meshtoon_frag:Z0,points_vert:$0,points_frag:Q0,shadow_vert:ex,shadow_frag:tx,sprite_vert:nx,sprite_frag:ix},Ge={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mt}},envmap:{envMap:{value:null},envMapRotation:{value:new mt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mt},normalScale:{value:new Ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0},uvTransform:{value:new mt}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new Ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}}},Jn={basic:{uniforms:Pn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.fog]),vertexShader:gt.meshbasic_vert,fragmentShader:gt.meshbasic_frag},lambert:{uniforms:Pn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new ze(0)},envMapIntensity:{value:1}}]),vertexShader:gt.meshlambert_vert,fragmentShader:gt.meshlambert_frag},phong:{uniforms:Pn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:gt.meshphong_vert,fragmentShader:gt.meshphong_frag},standard:{uniforms:Pn([Ge.common,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.roughnessmap,Ge.metalnessmap,Ge.fog,Ge.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag},toon:{uniforms:Pn([Ge.common,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.gradientmap,Ge.fog,Ge.lights,{emissive:{value:new ze(0)}}]),vertexShader:gt.meshtoon_vert,fragmentShader:gt.meshtoon_frag},matcap:{uniforms:Pn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,{matcap:{value:null}}]),vertexShader:gt.meshmatcap_vert,fragmentShader:gt.meshmatcap_frag},points:{uniforms:Pn([Ge.points,Ge.fog]),vertexShader:gt.points_vert,fragmentShader:gt.points_frag},dashed:{uniforms:Pn([Ge.common,Ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gt.linedashed_vert,fragmentShader:gt.linedashed_frag},depth:{uniforms:Pn([Ge.common,Ge.displacementmap]),vertexShader:gt.depth_vert,fragmentShader:gt.depth_frag},normal:{uniforms:Pn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,{opacity:{value:1}}]),vertexShader:gt.meshnormal_vert,fragmentShader:gt.meshnormal_frag},sprite:{uniforms:Pn([Ge.sprite,Ge.fog]),vertexShader:gt.sprite_vert,fragmentShader:gt.sprite_frag},background:{uniforms:{uvTransform:{value:new mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gt.background_vert,fragmentShader:gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mt}},vertexShader:gt.backgroundCube_vert,fragmentShader:gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gt.cube_vert,fragmentShader:gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gt.equirect_vert,fragmentShader:gt.equirect_frag},distance:{uniforms:Pn([Ge.common,Ge.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gt.distance_vert,fragmentShader:gt.distance_frag},shadow:{uniforms:Pn([Ge.lights,Ge.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:gt.shadow_vert,fragmentShader:gt.shadow_frag}};Jn.physical={uniforms:Pn([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mt},clearcoatNormalScale:{value:new Ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new mt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mt},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mt},transmissionSamplerSize:{value:new Ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mt},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mt},anisotropyVector:{value:new Ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mt}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag};var Ic={r:0,b:0,g:0},sx=new Xe,Tf=new mt;Tf.set(-1,0,0,0,1,0,0,0,1);function rx(s,e,t,n,i,r){let a=new ze(0),o=i===!0?0:1,l,c,u=null,h=0,f=null;function d(x){let y=x.isScene===!0?x.background:null;if(y&&y.isTexture){let _=x.backgroundBlurriness>0;y=e.get(y,_)}return y}function g(x){let y=!1,_=d(x);_===null?m(a,o):_&&_.isColor&&(m(_,1),y=!0);let M=s.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function b(x,y){let _=d(y);_&&_.isCubeTexture?(c===void 0&&(c=new dt(new Fn(1,1,1),new zt({name:"BackgroundCubeMaterial",uniforms:Ks(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,S,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(sx.makeRotationFromEuler(y.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Tf),c.material.toneMapped=St.getTransfer(_.colorSpace)!==kt,(u!==_||h!==_.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=_,h=_.version,f=s.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new dt(new tn(2,2),new zt({name:"BackgroundMaterial",uniforms:Ks(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=St.getTransfer(_.colorSpace)!==kt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||h!==_.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=_,h=_.version,f=s.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,y){x.getRGB(Ic,pu(s)),t.buffers.color.setClear(Ic.r,Ic.g,Ic.b,y,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,y=1){a.set(x),o=y,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,m(a,o)},render:g,addToRenderList:b,dispose:p}}function ax(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,a=!1;function o(C,I,z,N,A){let B=!1,D=h(C,N,z,I);r!==D&&(r=D,c(r.object)),B=d(C,N,z,A),B&&g(C,N,z,A),A!==null&&e.update(A,s.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,_(C,I,z,N),A!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(A).buffer))}function l(){return s.createVertexArray()}function c(C){return s.bindVertexArray(C)}function u(C){return s.deleteVertexArray(C)}function h(C,I,z,N){let A=N.wireframe===!0,B=n[I.id];B===void 0&&(B={},n[I.id]=B);let D=C.isInstancedMesh===!0?C.id:0,W=B[D];W===void 0&&(W={},B[D]=W);let k=W[z.id];k===void 0&&(k={},W[z.id]=k);let H=k[A];return H===void 0&&(H=f(l()),k[A]=H),H}function f(C){let I=[],z=[],N=[];for(let A=0;A<t;A++)I[A]=0,z[A]=0,N[A]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:z,attributeDivisors:N,object:C,attributes:{},index:null}}function d(C,I,z,N){let A=r.attributes,B=I.attributes,D=0,W=z.getAttributes();for(let k in W)if(W[k].location>=0){let j=A[k],ee=B[k];if(ee===void 0&&(k==="instanceMatrix"&&C.instanceMatrix&&(ee=C.instanceMatrix),k==="instanceColor"&&C.instanceColor&&(ee=C.instanceColor)),j===void 0||j.attribute!==ee||ee&&j.data!==ee.data)return!0;D++}return r.attributesNum!==D||r.index!==N}function g(C,I,z,N){let A={},B=I.attributes,D=0,W=z.getAttributes();for(let k in W)if(W[k].location>=0){let j=B[k];j===void 0&&(k==="instanceMatrix"&&C.instanceMatrix&&(j=C.instanceMatrix),k==="instanceColor"&&C.instanceColor&&(j=C.instanceColor));let ee={};ee.attribute=j,j&&j.data&&(ee.data=j.data),A[k]=ee,D++}r.attributes=A,r.attributesNum=D,r.index=N}function b(){let C=r.newAttributes;for(let I=0,z=C.length;I<z;I++)C[I]=0}function m(C){p(C,0)}function p(C,I){let z=r.newAttributes,N=r.enabledAttributes,A=r.attributeDivisors;z[C]=1,N[C]===0&&(s.enableVertexAttribArray(C),N[C]=1),A[C]!==I&&(s.vertexAttribDivisor(C,I),A[C]=I)}function x(){let C=r.newAttributes,I=r.enabledAttributes;for(let z=0,N=I.length;z<N;z++)I[z]!==C[z]&&(s.disableVertexAttribArray(z),I[z]=0)}function y(C,I,z,N,A,B,D){D===!0?s.vertexAttribIPointer(C,I,z,A,B):s.vertexAttribPointer(C,I,z,N,A,B)}function _(C,I,z,N){b();let A=N.attributes,B=z.getAttributes(),D=I.defaultAttributeValues;for(let W in B){let k=B[W];if(k.location>=0){let H=A[W];if(H===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(H=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(H=C.instanceColor)),H!==void 0){let j=H.normalized,ee=H.itemSize,xe=e.get(H);if(xe===void 0)continue;let J=xe.buffer,ce=xe.type,Q=xe.bytesPerElement,pe=ce===s.INT||ce===s.UNSIGNED_INT||H.gpuType===qo;if(H.isInterleavedBufferAttribute){let he=H.data,we=he.isInterleavedBuffer===!0?he.stride:he.itemSize,Je=H.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let Ce=0;Ce<k.locationSize;Ce++)p(k.location+Ce,he.meshPerAttribute);C.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Ce=0;Ce<k.locationSize;Ce++)m(k.location+Ce);s.bindBuffer(s.ARRAY_BUFFER,J);for(let Ce=0;Ce<k.locationSize;Ce++)y(k.location+Ce,ee/k.locationSize,ce,j,we*Q,(Je+ee/k.locationSize*Ce)*Q,pe)}else{if(H.isInstancedBufferAttribute){for(let he=0;he<k.locationSize;he++)p(k.location+he,H.meshPerAttribute);C.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let he=0;he<k.locationSize;he++)m(k.location+he);s.bindBuffer(s.ARRAY_BUFFER,J);for(let he=0;he<k.locationSize;he++)y(k.location+he,ee/k.locationSize,ce,j,ee*Q,ee/k.locationSize*he*Q,pe)}}else if(D!==void 0){let j=D[W];if(j!==void 0)switch(j.length){case 2:s.vertexAttrib2fv(k.location,j);break;case 3:s.vertexAttrib3fv(k.location,j);break;case 4:s.vertexAttrib4fv(k.location,j);break;default:s.vertexAttrib1fv(k.location,j)}}}}x()}function M(){F();for(let C in n){let I=n[C];for(let z in I){let N=I[z];for(let A in N){let B=N[A];for(let D in B)u(B[D].object),delete B[D];delete N[A]}}delete n[C]}}function S(C){if(n[C.id]===void 0)return;let I=n[C.id];for(let z in I){let N=I[z];for(let A in N){let B=N[A];for(let D in B)u(B[D].object),delete B[D];delete N[A]}}delete n[C.id]}function v(C){for(let I in n){let z=n[I];for(let N in z){let A=z[N];if(A[C.id]===void 0)continue;let B=A[C.id];for(let D in B)u(B[D].object),delete B[D];delete A[C.id]}}}function E(C){for(let I in n){let z=n[I],N=C.isInstancedMesh===!0?C.id:0,A=z[N];if(A!==void 0){for(let B in A){let D=A[B];for(let W in D)u(D[W].object),delete D[W];delete A[B]}delete z[N],Object.keys(z).length===0&&delete n[I]}}}function F(){P(),a=!0,r!==i&&(r=i,c(r.object))}function P(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:F,resetDefaultState:P,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfObject:E,releaseStatesOfProgram:v,initAttributes:b,enableAttribute:m,disableUnusedAttributes:x}}function ox(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(s.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];t.update(f,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function cx(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(v){return!(v!==ni&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let E=v===ln&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==Bn&&v!==Kn&&!E&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(ot("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&ot("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),M=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:_,maxSamples:M,samples:S}}function lx(s){let e=this,t=null,n=0,i=!1,r=!1,a=new Wn,o=new mt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||i;return i=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,b=h.clipIntersection,m=h.clipShadows,p=s.get(h);if(!i||g===null||g.length===0||r&&!m)r?u(null):c();else{let x=r?0:n,y=x*4,_=p.clippingState||null;l.value=_,_=u(g,f,y,d);for(let M=0;M!==y;++M)_[M]=t[M];p.clippingState=_,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,g){let b=h!==null?h.length:0,m=null;if(b!==0){if(m=l.value,g!==!0||m===null){let p=d+b*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,_=d;y!==b;++y,_+=4)a.copy(h[y]).applyMatrix4(x,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}var Js=class extends cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new fa(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Fn(5,5,5),r=new zt({name:"CubemapFromEquirect",uniforms:Ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:yn,blending:xi});r.uniforms.tEquirect.value=t;let a=new dt(i,r),o=t.minFilter;return t.minFilter===Cn&&(t.minFilter=en),new Ar(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},sf=256,ux=3,hx=20,Af=256,Rf=16,dx=3,fx=new U,px=new ze,Ur=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ar(1,10,null),this._boxMesh=new dt(new Fn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=fx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,b=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(e.background=l.getClearColor(px));let m=new Ar(n,i,u);return m.position.copy(o),m.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=g,e.background=b,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=of(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=af(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(sf,uu(e))}_fromTexture(e,t){e.mapping===qs||e.mapping===Pr?this._setSize(e.image.length===0?sf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=rf(e,!1,!1),n=Math.log2(e)-ux;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=rf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===qs||e.mapping===Pr?(this._cubemapMaterial===null&&(this._cubemapMaterial=of()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=af()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=mx(),this._integrationMaterial=gx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Rf);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-dx)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Af*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=xx());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(r,0,n)}};function rf(s,e,t){return new Js(s,{minFilter:Cn,generateMipmaps:e,type:ln,colorSpace:Dn,depthBuffer:t})}function Na(s,e,t){return new zt({name:s,uniforms:e,vertexShader:gt.cube_vert,fragmentShader:t,side:yn,blending:xi,depthTest:!1,depthWrite:!1})}function mx(){return Na("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Af}u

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
	`)}function gx(){return Na("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Rf}},`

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
	`)}function xx(){return Na("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${hx}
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
	`)}function af(){return Na("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function of(){return Na("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function bx(s){let e=new WeakMap,t=new WeakMap,n=null;function i(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Go||d===Vo)if(e.has(f)){let g=e.get(f).texture;return o(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let b=new Js(g.height);return b.fromEquirectangularTexture(s,f),e.set(f,b),f.addEventListener("dispose",c),o(b.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,g=d===Go||d===Vo,b=d===qs||d===Pr;if(g||b){let m=t.get(f),p=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return n===null&&(n=new Ur(s)),m=g?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let x=f.image;return g&&x&&x.height>0||b&&x&&l(x)?(n===null&&(n=new Ur(s)),m=g?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function o(f,d){return d===Go?f.mapping=qs:d===Vo&&(f.mapping=Pr),f}function l(f){let d=0,g=6;for(let b=0;b<g;b++)f[b]!==void 0&&d++;return d===g}function c(f){let d=f.target;d.removeEventListener("dispose",c);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:h}}function vx(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Is("WebGLRenderer: "+n+" extension not supported."),i}}}function _x(s,e,t,n){let i={},r=new WeakMap,a=new FinalizationRegistry(g=>delete i[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete i[g.id],a.unregister(g);let b=r.get(g);b&&(e.remove(b),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,b){return i[b.id]!==void 0||(b.addEventListener("dispose",o),i[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function u(g){let b=g.attributes;for(let m in b)e.update(b[m],s.ARRAY_BUFFER)}function h(g){let b=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let x=b!==null?b.array.length:m.array.length/3-1,y=m.count>=65535?oa:aa,_=new y(Math.ceil(x/3)*6,1),M=_.array;if(b!==null){let v=b.array;p=b.version;for(let E=0,F=0;E<x;E+=3){let P=v[E+0],C=v[E+1],I=v[E+2];M[F++]=P,M[F++]=C,M[F++]=C,M[F++]=I,M[F++]=I,M[F++]=P}}else{p=m.version;for(let v=0,E=0;v<x;v+=3){let F=v+0,P=v+1,C=v+2;M[E++]=F,M[E++]=P,M[E++]=P,M[E++]=C,M[E++]=C,M[E++]=F}}_.version=p;let S=r.get(g);S&&e.remove(S),r.set(g,_)}function f(g){let b=r.get(g);if(b){let m=g.index;m!==null&&b.version<m.version&&h(g)}else h(g);return r.get(g)}function d(){for(let g in i){let b=i[g].deref();b!==void 0&&l(b)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function yx(s,e,t){let n;function i(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,f){s.drawElements(n,f,r,h*a),t.update(f,n,1)}function c(h,f,d){d!==0&&(s.drawElementsInstanced(n,f,r,h*a,d),t.update(f,n,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,d);let b=0;for(let m=0;m<d;m++)b+=f[m];t.update(b,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Mx(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:pt("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Sx(s,e,t){let n=new WeakMap,i=new yt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==h){let F=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",F)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],y=0;d===!0&&(y=1),g===!0&&(y=2),b===!0&&(y=3);let _=o.attributes.position.count*y,M=1;_>e.maxTextureSize&&(M=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let S=new Float32Array(_*M*4*h),v=new sa(S,_,M,h);v.type=Kn,v.needsUpdate=!0;let E=y*4;for(let P=0;P<h;P++){let C=m[P],I=p[P],z=x[P],N=_*M*4*P;for(let A=0;A<C.count;A++){let B=A*E;d===!0&&(i.fromBufferAttribute(C,A),S[N+B+0]=i.x,S[N+B+1]=i.y,S[N+B+2]=i.z,S[N+B+3]=0),g===!0&&(i.fromBufferAttribute(I,A),S[N+B+4]=i.x,S[N+B+5]=i.y,S[N+B+6]=i.z,S[N+B+7]=0),b===!0&&(i.fromBufferAttribute(z,A),S[N+B+8]=i.x,S[N+B+9]=i.y,S[N+B+10]=i.z,S[N+B+11]=z.itemSize===4?i.w:1)}}f={count:h,texture:v,size:new Ye(_,M)},n.set(o,f),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let d=0;for(let b=0;b<c.length;b++)d+=c[b];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function wx(s,e,t,n,i){let r=new WeakMap;function a(c){let u=i.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var Ex={[Vl]:"LINEAR_TONE_MAPPING",[Wl]:"REINHARD_TONE_MAPPING",[ql]:"CINEON_TONE_MAPPING",[Xl]:"ACES_FILMIC_TONE_MAPPING",[Kl]:"AGX_TONE_MAPPING",[Jl]:"NEUTRAL_TONE_MAPPING",[jl]:"CUSTOM_TONE_MAPPING"};function Tx(s,e,t,n,i,r){let a=new cn(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Gt;u.setAttribute("position",new At([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new At([0,2,0,0,2,0],2));let h=new Io({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new dt(u,h),d=new Rn(-1,1,1,-1,0,1),g=null,b=null,m=!1,p,x=null,y=[],_=!1;this.setSize=function(M,S){a.setSize(M,S),o!==null&&o.setSize(M,S),l!==null&&l.setSize(M,S);for(let v=0;v<y.length;v++){let E=y[v];E.setSize&&E.setSize(M,S)}},this.setEffects=function(M){y=M,_=y.length>0&&y[0].isRenderPass===!0;let S=a.width,v=a.height;y.length>0&&o===null&&(o=new cn(S,v,{type:ln,depthBuffer:!1,stencilBuffer:!1}),l=new cn(S,v,{type:ln,depthBuffer:!1,stencilBuffer:!1}));let E=i===!0&&y.some(F=>F.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new gi(S,v),r===!0&&(c.format=Ji,c.type=js)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let F=0;F<y.length;F++){let P=y[F];P.setSize&&P.setSize(S,v),E&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(M,S){if(m||M.toneMapping===ti&&y.length===0)return!1;if(x=S,S!==null){let v=S.width,E=S.height;(a.width!==v||a.height!==E)&&this.setSize(v,E)}return _===!1&&M.setRenderTarget(a),p=M.toneMapping,M.toneMapping=ti,!0},this.hasRenderPass=function(){return _},this.end=function(M,S){M.toneMapping=p,m=!0;let v=a,E=o;for(let F=0;F<y.length;F++){let P=y[F];P.enabled!==!1&&(P.render(M,E,v,S),P.needsSwap!==!1&&(v=E,E=E===o?l:o))}if(g!==M.outputColorSpace||b!==M.toneMapping){g=M.outputColorSpace,b=M.toneMapping,h.defines={},St.getTransfer(g)===kt&&(h.defines.SRGB_TRANSFER="");let F=Ex[b];F&&(h.defines[F]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=v.texture,M.setRenderTarget(x),M.render(f,d),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var Cf=new sn,Pf=new gi(1,1),If=new pa(1),Lf=new sa,Df=new To,Nf=new fa,cf=[],lf=[],uf=new Float32Array(16),hf=new Float32Array(9),df=new Float32Array(4);function Or(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=cf[i];if(r===void 0&&(r=new Float32Array(i),cf[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function dn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function fn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Nc(s,e){let t=lf[e];t===void 0&&(t=new Int32Array(e),lf[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Ax(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Rx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;s.uniform2fv(this.addr,e),fn(t,e)}}function Cx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(dn(t,e))return;s.uniform3fv(this.addr,e),fn(t,e)}}function Px(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;s.uniform4fv(this.addr,e),fn(t,e)}}function Ix(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(dn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,n))return;df.set(n),s.uniformMatrix2fv(this.addr,!1,df),fn(t,n)}}function Lx(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(dn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,n))return;hf.set(n),s.uniformMatrix3fv(this.addr,!1,hf),fn(t,n)}}function Dx(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(dn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,n))return;uf.set(n),s.uniformMatrix4fv(this.addr,!1,uf),fn(t,n)}}function Nx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Fx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;s.uniform2iv(this.addr,e),fn(t,e)}}function Ux(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;s.uniform3iv(this.addr,e),fn(t,e)}}function Ox(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;s.uniform4iv(this.addr,e),fn(t,e)}}function Bx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function kx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;s.uniform2uiv(this.addr,e),fn(t,e)}}function zx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;s.uniform3uiv(this.addr,e),fn(t,e)}}function Hx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;s.uniform4uiv(this.addr,e),fn(t,e)}}function Fc(s){return s.version===0&&(s.compareFunction=au,s.needsUpdate=!0),s}function Gx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Fc(Pf):r=Cf,t.setTexture2D(e||r,i)}function Vx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Df,i)}function Wx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Fc(If):r=Nf,t.setTextureCube(e||r,i)}function qx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Lf,i)}function Xx(s){switch(s){case 5126:return Ax;case 35664:return Rx;case 35665:return Cx;case 35666:return Px;case 35674:return Ix;case 35675:return Lx;case 35676:return Dx;case 5124:case 35670:return Nx;case 35667:case 35671:return Fx;case 35668:case 35672:return Ux;case 35669:case 35673:return Ox;case 5125:return Bx;case 36294:return kx;case 36295:return zx;case 36296:return Hx;case 35678:case 36198:case 36298:case 36306:case 35682:return Gx;case 35679:case 36299:case 36307:return Vx;case 35680:case 36300:case 36308:case 36293:return Wx;case 36289:case 36303:case 36311:case 36292:return qx}}function jx(s,e){s.uniform1fv(this.addr,e)}function Kx(s,e){let t=Or(e,this.size,2);s.uniform2fv(this.addr,t)}function Jx(s,e){let t=Or(e,this.size,3);s.uniform3fv(this.addr,t)}function Yx(s,e){let t=Or(e,this.size,4);s.uniform4fv(this.addr,t)}function Zx(s,e){let t=Or(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function $x(s,e){let t=Or(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Qx(s,e){let t=Or(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function eb(s,e){s.uniform1iv(this.addr,e)}function tb(s,e){s.uniform2iv(this.addr,e)}function nb(s,e){s.uniform3iv(this.addr,e)}function ib(s,e){s.uniform4iv(this.addr,e)}function sb(s,e){s.uniform1uiv(this.addr,e)}function rb(s,e){s.uniform2uiv(this.addr,e)}function ab(s,e){s.uniform3uiv(this.addr,e)}function ob(s,e){s.uniform4uiv(this.addr,e)}function cb(s,e,t){let n=this.cache,i=e.length,r=Nc(t,i);dn(n,r)||(s.uniform1iv(this.addr,r),fn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Fc(Pf):a=Cf;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function lb(s,e,t){let n=this.cache,i=e.length,r=Nc(t,i);dn(n,r)||(s.uniform1iv(this.addr,r),fn(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Df,r[a])}function ub(s,e,t){let n=this.cache,i=e.length,r=Nc(t,i);dn(n,r)||(s.uniform1iv(this.addr,r),fn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Fc(If):a=Nf;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,r[o])}function hb(s,e,t){let n=this.cache,i=e.length,r=Nc(t,i);dn(n,r)||(s.uniform1iv(this.addr,r),fn(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Lf,r[a])}function db(s){switch(s){case 5126:return jx;case 35664:return Kx;case 35665:return Jx;case 35666:return Yx;case 35674:return Zx;case 35675:return $x;case 35676:return Qx;case 5124:case 35670:return eb;case 35667:case 35671:return tb;case 35668:case 35672:return nb;case 35669:case 35673:return ib;case 5125:return sb;case 36294:return rb;case 36295:return ab;case 36296:return ob;case 35678:case 36198:case 36298:case 36306:case 35682:return cb;case 35679:case 36299:case 36307:return lb;case 35680:case 36300:case 36308:case 36293:return ub;case 36289:case 36303:case 36311:case 36292:return hb}}var _u=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Xx(t.type)}},yu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=db(t.type)}},Mu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},bu=/(\w+)(\])?(\[|\.)?/g;function ff(s,e){s.seq.push(e),s.map[e.id]=e}function fb(s,e,t){let n=s.name,i=n.length;for(bu.lastIndex=0;;){let r=bu.exec(n),a=bu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){ff(t,c===void 0?new _u(o,s,e):new yu(o,s,e));break}else{let h=t.map[o];h===void 0&&(h=new Mu(o),ff(t,h)),t=h}}}var Fr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);fb(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function pf(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var pb=37297,mb=0;function gb(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var mf=new mt;function xb(s){St._getMatrix(mf,St.workingColorSpace,s);let e=`mat3( ${mf.elements.map(t=>t.toFixed(4))} )`;switch(St.getTransfer(s)){case na:return[e,"LinearTransferOETF"];case kt:return[e,"sRGBTransferOETF"];default:return ot("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function gf(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+gb(s.getShaderSource(e),o)}else return r}function bb(s,e){let t=xb(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var vb={[Vl]:"Linear",[Wl]:"Reinhard",[ql]:"Cineon",[Xl]:"ACESFilmic",[Kl]:"AgX",[Jl]:"Neutral",[jl]:"Custom"};function _b(s,e){let t=vb[e];return t===void 0?(ot("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Lc=new U;function yb(){St.getLuminanceCoefficients(Lc);let s=Lc.x.toFixed(4),e=Lc.y.toFixed(4),t=Lc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Mb(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Da).join(`
`)}function Sb(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function wb(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Da(s){return s!==""}function xf(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function bf(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Eb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Su(s){return s.replace(Eb,Tb)}function Tb(s,e){let t=gt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Su(t)}var Ab=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vf(s){return s.replace(Ab,Rb)}function Rb(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function _f(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}var Cb={[Vs]:"SHADOWMAP_TYPE_PCF",[Rr]:"SHADOWMAP_TYPE_VSM"};function Pb(s){return Cb[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ib={[Pr]:"ENVMAP_MODE_REFRACTION"};function Lb(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Ib[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Db={[Gl]:"ENVMAP_BLENDING_MULTIPLY",[Nd]:"ENVMAP_BLENDING_MIX",[Fd]:"ENVMAP_BLENDING_ADD"};function Nb(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Db[s.combine]||"ENVMAP_BLENDING_NONE"}function Fb(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Pb(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Lb(t),h=Nb(t),f=Mb(t),d=Sb(r),g=i.createProgram(),b,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Da).join(`
`),b.length>0&&(b+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Da).join(`
`),m.length>0&&(m+=`
`)):(b=[_f(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Da).join(`
`),m=[_f(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ti?"#define TONE_MAPPING":"",t.toneMapping!==ti?gt.tonemapping_pars_fragment:"",t.toneMapping!==ti?_b("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",gt.colorspace_pars_fragment,bb("linearToOutputTexel",t.outputColorSpace),yb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Da).join(`
`)),a=Su(a),a=xf(a,t),a=bf(a,t),o=Su(o),o=xf(o,t),o=bf(o,t),a=vf(a),o=vf(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,b=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,m=["#define varying in",t.glslVersion===cu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===cu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=p+b+a,y=p+m+o,_=pf(i,i.VERTEX_SHADER,x),M=pf(i,i.FRAGMENT_SHADER,y);i.attachShader(g,_),i.attachShader(g,M),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function S(P){if(s.debug.checkShaderErrors){let C=i.getProgramInfoLog(g)||"",I=i.getShaderInfoLog(_)||"",z=i.getShaderInfoLog(M)||"",N=C.trim(),A=I.trim(),B=z.trim(),D=!0,W=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(D=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,_,M);else{let k=gf(i,_,"vertex"),H=gf(i,M,"fragment");pt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+N+`
`+k+`
`+H)}else N!==""?ot("WebGLProgram: Program Info Log:",N):(A===""||B==="")&&(W=!1);W&&(P.diagnostics={runnable:D,programLog:N,vertexShader:{log:A,prefix:b},fragmentShader:{log:B,prefix:m}})}i.deleteShader(_),i.deleteShader(M),v=new Fr(i,g),E=wb(i,g)}let v;this.getUniforms=function(){return v===void 0&&S(this),v};let E;this.getAttributes=function(){return E===void 0&&S(this),E};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=i.getProgramParameter(g,pb)),F},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=mb++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=_,this.fragmentShader=M,this}var Ub=0,wu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Eu(e),t.set(e,n)),n}},Eu=class{constructor(e){this.id=Ub++,this.code=e,this.usedTimes=0}};function Ob(s){return s===gs||s===Ca||s===Pa}function Bb(s,e,t,n,i,r){let a=new ra,o=new wu,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,E,F,P,C,I){let z=P.fog,N=C.geometry,A=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?P.environment:null,B=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,D=e.get(v.envMap||A,B),W=f[v.type],k=n.precision;v.precision!==null&&(k=n.getMaxPrecision(v.precision),k!==v.precision&&ot("WebGLProgram.getParameters:",v.precision,"not supported, using",k,"instead."));let H=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,j=H!==void 0?H.length:0,ee=0;N.morphAttributes.position!==void 0&&(ee=1),N.morphAttributes.normal!==void 0&&(ee=2),N.morphAttributes.color!==void 0&&(ee=3);let xe,J,ce,Q;if(W){let R=Jn[W];xe=R.vertexShader,J=R.fragmentShader}else{xe=v.vertexShader,J=v.fragmentShader;let R=o.getVertexShaderStage(v),K=o.getFragmentShaderStage(v);o.update(v,R,K),ce=R.id,Q=K.id}let pe=s.getRenderTarget(),he=s.state.buffers.depth.getReversed(),we=C.isInstancedMesh===!0,Je=C.isBatchedMesh===!0,Ce=!!v.map,ke=!!v.matcap,te=!!D,Ae=te&&D.isPMREMTexture===!0,Ke=!!v.aoMap,He=!!v.lightMap,Te=!!v.bumpMap&&v.wireframe===!1,Fe=!!v.normalMap,ct=!!v.displacementMap,nt=!!v.emissiveMap,ut=!!v.metalnessMap,Dt=!!v.roughnessMap,Ht=v.anisotropy>0,G=v.clearcoat>0,vt=v.diffuseRoughness>0,ft=v.dispersion>0,ht=v.retroreflectivity>0,ye=v.iridescence>0,Rt=v.sheen>0,ne=v.transmission>0,Ue=Ht&&!!v.anisotropyMap,L=G&&!!v.clearcoatMap,w=G&&!!v.clearcoatNormalMap,Y=G&&!!v.clearcoatRoughnessMap,ve=vt&&!!v.diffuseRoughnessMap,de=ye&&!!v.iridescenceMap,Re=ye&&!!v.iridescenceThicknessMap,Ee=Rt&&!!v.sheenColorMap,le=Rt&&!!v.sheenRoughnessMap,ue=!!v.specularMap,Me=!!v.specularColorMap,O=!!v.specularIntensityMap,ae=ne&&!!v.transmissionMap,oe=ne&&!!v.thicknessMap,Pe=!!v.gradientMap,X=!!v.alphaMap,re=v.alphaTest>0,be=!!v.alphaHash,Ve=!!v.extensions,me=ti;v.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(me=s.toneMapping);let De=Ae?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,Ie={shaderID:W,shaderType:v.type,shaderName:v.name,vertexShader:xe,fragmentShader:J,defines:v.defines,customVertexShaderID:ce,customFragmentShaderID:Q,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:k,batching:Je,batchingColor:Je&&C._colorsTexture!==null,instancing:we,instancingColor:we&&C.instanceColor!==null,instancingMorph:we&&C.morphTexture!==null,outputColorSpace:pe===null?s.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:St.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ce,matcap:ke,envMap:te,envMapMode:te&&D.mapping,envMapPMREM:Ae,envMapMaxLod:Ae?De.length-1:null,envMapSize:Ae?De[0].width:null,aoMap:Ke,lightMap:He,bumpMap:Te,normalMap:Fe,displacementMap:ct,emissiveMap:nt,normalMapObjectSpace:Fe&&v.normalMapType===Gd,normalMapTangentSpace:Fe&&v.normalMapType===Cc,packedNormalMap:Fe&&v.normalMapType===Cc&&Ob(v.normalMap.format),metalnessMap:ut,roughnessMap:Dt,anisotropy:Ht,anisotropyMap:Ue,clearcoat:G,clearcoatMap:L,clearcoatNormalMap:w,clearcoatRoughnessMap:Y,diffuseRoughness:vt,diffuseRoughnessMap:ve,dispersion:ft,retroreflection:ht,iridescence:ye,iridescenceMap:de,iridescenceThicknessMap:Re,sheen:Rt,sheenColorMap:Ee,sheenRoughnessMap:le,specularMap:ue,specularColorMap:Me,specularIntensityMap:O,transmission:ne,transmissionMap:ae,thicknessMap:oe,gradientMap:Pe,opaque:v.transparent===!1&&v.blending===Cr&&v.alphaToCoverage===!1,alphaMap:X,alphaTest:re,alphaHash:be,combine:v.combine,mapUv:Ce&&d(v.map.channel),aoMapUv:Ke&&d(v.aoMap.channel),lightMapUv:He&&d(v.lightMap.channel),bumpMapUv:Te&&d(v.bumpMap.channel),normalMapUv:Fe&&d(v.normalMap.channel),displacementMapUv:ct&&d(v.displacementMap.channel),emissiveMapUv:nt&&d(v.emissiveMap.channel),metalnessMapUv:ut&&d(v.metalnessMap.channel),roughnessMapUv:Dt&&d(v.roughnessMap.channel),anisotropyMapUv:Ue&&d(v.anisotropyMap.channel),clearcoatMapUv:L&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ve&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:de&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:le&&d(v.sheenRoughnessMap.channel),specularMapUv:ue&&d(v.specularMap.channel),specularColorMapUv:Me&&d(v.specularColorMap.channel),specularIntensityMapUv:O&&d(v.specularIntensityMap.channel),transmissionMapUv:ae&&d(v.transmissionMap.channel),thicknessMapUv:oe&&d(v.thicknessMap.channel),alphaMapUv:X&&d(v.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Fe||Ht),vertexNormals:!!N.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!N.attributes.uv&&(Ce||X),fog:!!z,useFog:v.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||N.attributes.normal===void 0&&Fe===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:he,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:ee,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:I.filter(R=>R.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&F.length>0,shadowMapType:s.shadowMap.type,toneMapping:me,decodeVideoTexture:Ce&&v.map.isVideoTexture===!0&&St.getTransfer(v.map.colorSpace)===kt,decodeVideoTextureEmissive:nt&&v.emissiveMap.isVideoTexture===!0&&St.getTransfer(v.emissiveMap.colorSpace)===kt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Jt,flipSided:v.side===yn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ve&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&v.extensions.multiDraw===!0||Je)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ie.vertexUv1s=l.has(1),Ie.vertexUv2s=l.has(2),Ie.vertexUv3s=l.has(3),l.clear(),Ie}function b(v){let E=[];if(v.shaderID?E.push(v.shaderID):(E.push(v.customVertexShaderID),E.push(v.customFragmentShaderID)),v.defines!==void 0)for(let F in v.defines)E.push(F),E.push(v.defines[F]);return v.isRawShaderMaterial===!1&&(m(E,v),p(E,v),E.push(s.outputColorSpace)),E.push(v.customProgramCacheKey),E.join()}function m(v,E){v.push(E.precision),v.push(E.outputColorSpace),v.push(E.envMapMode),v.push(E.envMapPMREM),v.push(E.envMapMaxLod),v.push(E.envMapSize),v.push(E.mapUv),v.push(E.alphaMapUv),v.push(E.lightMapUv),v.push(E.aoMapUv),v.push(E.bumpMapUv),v.push(E.normalMapUv),v.push(E.displacementMapUv),v.push(E.emissiveMapUv),v.push(E.metalnessMapUv),v.push(E.roughnessMapUv),v.push(E.anisotropyMapUv),v.push(E.clearcoatMapUv),v.push(E.clearcoatNormalMapUv),v.push(E.clearcoatRoughnessMapUv),v.push(E.diffuseRoughnessMapUv),v.push(E.iridescenceMapUv),v.push(E.iridescenceThicknessMapUv),v.push(E.sheenColorMapUv),v.push(E.sheenRoughnessMapUv),v.push(E.specularMapUv),v.push(E.specularColorMapUv),v.push(E.specularIntensityMapUv),v.push(E.transmissionMapUv),v.push(E.thicknessMapUv),v.push(E.combine),v.push(E.fogExp2),v.push(E.sizeAttenuation),v.push(E.morphTargetsCount),v.push(E.numSunLights),v.push(E.numDirLights),v.push(E.numPointLights),v.push(E.numSpotLights),v.push(E.numSpotLightMaps),v.push(E.numHemiLights),v.push(E.numRectAreaLights),v.push(E.numSunLightShadows),v.push(E.numDirLightShadows),v.push(E.numPointLightShadows),v.push(E.numSpotLightShadows),v.push(E.numSpotLightShadowsWithMaps),v.push(E.numLightProbes),v.push(E.numLightProbeGrids),v.push(E.shadowMapType),v.push(E.toneMapping),v.push(E.numClippingPlanes),v.push(E.numClipIntersection),v.push(E.depthPacking)}function p(v,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function x(v){let E=f[v.type],F;if(E){let P=Jn[E];F=ef.clone(P.uniforms)}else F=v.uniforms;return F}function y(v,E){let F=u.get(E);return F!==void 0?++F.usedTimes:(F=new Fb(s,E,v,i),c.push(F),u.set(E,F)),F}function _(v){if(--v.usedTimes===0){let E=c.indexOf(v);c[E]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function M(v){o.remove(v)}function S(){o.dispose()}return{getParameters:g,getProgramCacheKey:b,getUniforms:x,acquireProgram:y,releaseProgram:_,releaseShaderCache:M,programs:c,dispose:S}}function kb(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function zb(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function yf(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Mf(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,g,b,m,p){let x=s[e];return x===void 0?(x={id:f.id,object:f,geometry:d,material:g,materialVariant:a(f),groupOrder:b,renderOrder:f.renderOrder,z:m,group:p},s[e]=x):(x.id=f.id,x.object=f,x.geometry=d,x.material=g,x.materialVariant=a(f),x.groupOrder=b,x.renderOrder=f.renderOrder,x.z=m,x.group=p),e++,x}function l(f,d,g,b,m,p,x){x.reversedDepth===!0&&(m=-m);let y=o(f,d,g,b,m,p);g.transmission>0?n.push(y):g.transparent===!0?i.push(y):t.push(y)}function c(f,d,g,b,m,p){let x=o(f,d,g,b,m,p);g.transmission>0?n.unshift(x):g.transparent===!0?i.unshift(x):t.unshift(x)}function u(f,d){t.length>1&&t.sort(f||zb),n.length>1&&n.sort(d||yf),i.length>1&&i.sort(d||yf)}function h(){for(let f=e,d=s.length;f<d;f++){let g=s[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:h,sort:u}}function Hb(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new Mf,s.set(n,[a])):i>=r.length?(a=new Mf,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function Gb(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new ze};break;case"SpotLight":t={position:new U,direction:new U,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new U,halfWidth:new U,halfHeight:new U};break}return s[e.id]=t,t}}}function Vb(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Wb=0;function qb(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Xb(s){let e=new Gb,t=Vb(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let i=new U,r=new Xe,a=new Xe;function o(c){let u=0,h=0,f=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let d=0,g=0,b=0,m=0,p=0,x=0,y=0,_=0,M=0,S=0,v=0,E=0,F=0,P=0;c.sort(qb);for(let I=0,z=c.length;I<z;I++){let N=c[I],A=N.color,B=N.intensity,D=N.distance,W=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===gs?W=N.shadow.map.texture:W=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=A.r*B,h+=A.g*B,f+=A.b*B;else if(N.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(N.sh.coefficients[k],B);P++}else if(N.isSunLight){let k=e.get(N);if(k.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let H=N.shadow,j=t.get(N);j.shadowIntensity=H.intensity,j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[g]=j,n.sunShadowMap[g]=W;let ee=H.getViewportCount();for(let xe=0;xe<ee;xe++)n.sunShadowMatrix[b+xe]=H.getMatrix(xe),n.sunShadowCascade[b+xe]=H._cascadeData[xe];b+=ee,g++}n.sun[d]=k,d++}else if(N.isDirectionalLight){let k=e.get(N);if(k.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let H=N.shadow,j=t.get(N);j.shadowIntensity=H.intensity,j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize=H.mapSize,n.directionalShadow[m]=j,n.directionalShadowMap[m]=W,n.directionalShadowMatrix[m]=N.shadow.matrix,M++}n.directional[m]=k,m++}else if(N.isSpotLight){let k=e.get(N);k.position.setFromMatrixPosition(N.matrixWorld),k.color.copy(A).multiplyScalar(B),k.distance=D,k.coneCos=Math.cos(N.angle),k.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),k.decay=N.decay,n.spot[x]=k;let H=N.shadow;if(N.map&&(n.spotLightMap[E]=N.map,E++,H.updateMatrices(N),N.castShadow&&F++),n.spotLightMatrix[x]=H.matrix,N.castShadow){let j=t.get(N);j.shadowIntensity=H.intensity,j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize=H.mapSize,n.spotShadow[x]=j,n.spotShadowMap[x]=W,v++}x++}else if(N.isRectAreaLight){let k=e.get(N);k.color.copy(A).multiplyScalar(B),k.halfWidth.set(N.width*.5,0,0),k.halfHeight.set(0,N.height*.5,0),n.rectArea[y]=k,y++}else if(N.isPointLight){let k=e.get(N);if(k.color.copy(N.color).multiplyScalar(N.intensity),k.distance=N.distance,k.decay=N.decay,N.castShadow){let H=N.shadow,j=t.get(N);j.shadowIntensity=H.intensity,j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize=H.mapSize,j.shadowCameraNear=H.camera.near,j.shadowCameraFar=H.camera.far,n.pointShadow[p]=j,n.pointShadowMap[p]=W,n.pointShadowMatrix[p]=N.shadow.matrix,S++}n.point[p]=k,p++}else if(N.isHemisphereLight){let k=e.get(N);k.skyColor.copy(N.color).multiplyScalar(B),k.groundColor.copy(N.groundColor).multiplyScalar(B),n.hemi[_]=k,_++}}y>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ge.LTC_FLOAT_1,n.rectAreaLTC2=Ge.LTC_FLOAT_2):(n.rectAreaLTC1=Ge.LTC_HALF_1,n.rectAreaLTC2=Ge.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let C=n.hash;(C.sunLength!==d||C.directionalLength!==m||C.pointLength!==p||C.spotLength!==x||C.rectAreaLength!==y||C.hemiLength!==_||C.numSunShadows!==g||C.numDirectionalShadows!==M||C.numPointShadows!==S||C.numSpotShadows!==v||C.numSpotMaps!==E||C.numLightProbes!==P)&&(n.sun.length=d,n.directional.length=m,n.spot.length=x,n.rectArea.length=y,n.point.length=p,n.hemi.length=_,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+E-F,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=F,n.numLightProbes=P,C.sunLength=d,C.directionalLength=m,C.pointLength=p,C.spotLength=x,C.rectAreaLength=y,C.hemiLength=_,C.numSunShadows=g,C.numDirectionalShadows=M,C.numPointShadows=S,C.numSpotShadows=v,C.numSpotMaps=E,C.numLightProbes=P,n.version=Wb++)}function l(c,u){let h=0,f=0,d=0,g=0,b=0,m=0,p=u.matrixWorldInverse;for(let x=0,y=c.length;x<y;x++){let _=c[x];if(_.isSunLight){let M=n.sun[h];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(p),h++}else if(_.isDirectionalLight){let M=n.directional[f];M.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(p),f++}else if(_.isSpotLight){let M=n.spot[g];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(p),g++}else if(_.isRectAreaLight){let M=n.rectArea[b];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(p),a.identity(),r.copy(_.matrixWorld),r.premultiply(p),a.extractRotation(r),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),b++}else if(_.isPointLight){let M=n.point[d];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(p),d++}else if(_.isHemisphereLight){let M=n.hemi[m];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:n}}function Sf(s){let e=new Xb(s),t=[],n=[],i=[];function r(h){u.camera=h,t.length=0,n.length=0,i.length=0}function a(h){h.isLightProbeGrid?i.push(h):t.push(h)}function o(h){n.push(h)}function l(){e.setup(t),i.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function jb(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new Sf(s),e.set(i,[o])):r>=a.length?(o=new Sf(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Kb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jb=`uniform sampler2D shadow_pass;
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
}`,Yb=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Zb=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],wf=new Xe,La=new U,vu=new U;function $b(s,e,t){let n=new ei,i=new Ye,r=new Ye,a=new yt,o=new Er,l=new Lo,c={},u=t.maxTextureSize,h={[Ri]:yn,[yn]:Ri,[Jt]:Jt},f=new zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ye},radius:{value:4}},vertexShader:Kb,fragmentShader:Jb}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Gt;g.setAttribute("position",new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new dt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vs;let p=this.type;this.render=function(S,v,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===md&&(ot("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Vs);let F=s.getRenderTarget(),P=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),I=s.state;I.setBlending(xi),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let z=p!==this.type;z&&v.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(A=>A.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,A=S.length;N<A;N++){let B=S[N],D=B.shadow;if(D===void 0){ot("WebGLShadowMap:",B,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;i.copy(D.mapSize);let W=D.getFrameExtents();i.multiply(W),r.copy(D.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/W.x),i.x=r.x*W.x,D.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/W.y),i.y=r.y*W.y,D.mapSize.y=r.y));let k=s.state.buffers.depth.getReversed();if(D.camera._reversedDepth=k,D.map===null||z===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===Rr){if(B.isPointLight){ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new cn(i.x,i.y,{format:gs,type:ln,minFilter:en,magFilter:en,generateMipmaps:!1}),D.map.texture.name=B.name+".shadowMap",D.map.depthTexture=new gi(i.x,i.y,Kn),D.map.depthTexture.name=B.name+".shadowMapDepth",D.map.depthTexture.format=Hi,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=nn,D.map.depthTexture.magFilter=nn}else B.isPointLight?(D.map=new Js(i.x),D.map.depthTexture=new pa(i.x,jn)):(D.map=new cn(i.x,i.y),D.map.depthTexture=new gi(i.x,i.y,jn)),D.map.depthTexture.name=B.name+".shadowMap",D.map.depthTexture.format=Hi,this.type===Vs?(D.map.depthTexture.compareFunction=k?ru:su,D.map.depthTexture.minFilter=en,D.map.depthTexture.magFilter=en):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=nn,D.map.depthTexture.magFilter=nn);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==i.x||D.map.height!==i.y)&&D.map.setSize(i.x,i.y);let H=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();B.isPointLight!==!0&&D.updateMatrices(B,E);let j=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:E.layers;for(let ee=0;ee<H;ee++){let xe=D.getCamera(ee);if(B.isPointLight){let J=D.camera,ce=D.matrix,Q=B.distance||J.far;Q!==J.far&&(J.far=Q,J.updateProjectionMatrix()),La.setFromMatrixPosition(B.matrixWorld),J.position.copy(La),vu.copy(J.position),vu.add(Yb[ee]),J.up.copy(Zb[ee]),J.lookAt(vu),J.updateMatrixWorld(),ce.makeTranslation(-La.x,-La.y,-La.z),wf.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),D._frustum.setFromProjectionMatrix(wf,J.coordinateSystem,J.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)s.setRenderTarget(D.map,ee),s.clear();else{ee===0&&(s.setRenderTarget(D.map),s.clear());let J=D.getViewport(ee);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),I.viewport(a)}n=D.getFrustum(ee),_(v,E,xe,B,j,this.type)}D.isPointLightShadow!==!0&&this.type===Rr&&x(D,E),D.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(F,P,C)};function x(S,v){let E=e.update(b);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new cn(i.x,i.y,{format:gs,type:ln}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(v,null,E,f,b,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(v,null,E,d,b,null)}function y(S,v,E,F){let P=null,C=E.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)P=C;else if(P=E.isPointLight===!0?l:o,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let I=P.uuid,z=v.uuid,N=c[I];N===void 0&&(N={},c[I]=N);let A=N[z];A===void 0&&(A=P.clone(),N[z]=A,v.addEventListener("dispose",M)),P=A}if(P.visible=v.visible,P.wireframe=v.wireframe,F===Rr?P.side=v.shadowSide!==null?v.shadowSide:v.side:P.side=v.shadowSide!==null?v.shadowSide:h[v.side],P.alphaMap=v.alphaMap,P.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,P.map=v.map,P.clipShadows=v.clipShadows,P.clippingPlanes=v.clippingPlanes,P.clipIntersection=v.clipIntersection,P.displacementMap=v.displacementMap,P.displacementScale=v.displacementScale,P.displacementBias=v.displacementBias,P.wireframeLinewidth=v.wireframeLinewidth,P.linewidth=v.linewidth,E.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let I=s.properties.get(P);I.light=E}return P}function _(S,v,E,F,P,C){if(S.visible===!1)return;if(S.layers.test(P)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&C===Rr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,S.matrixWorld);let N=e.update(S),A=S.material;if(Array.isArray(A)){let B=N.groups;for(let D=0,W=B.length;D<W;D++){let k=B[D],H=A[k.materialIndex];if(H&&H.visible){let j=y(S,H,F,C);S.onBeforeShadow(s,S,v,E,N,j,k),s.renderBufferDirect(E,null,N,j,S,k),S.onAfterShadow(s,S,v,E,N,j,k)}}}else if(A.visible){let B=y(S,A,F,C);S.onBeforeShadow(s,S,v,E,N,B,null),s.renderBufferDirect(E,null,N,B,S,null),S.onAfterShadow(s,S,v,E,N,B,null)}}let z=S.children;for(let N=0,A=z.length;N<A;N++)_(z[N],v,E,F,P,C)}function M(S){S.target.removeEventListener("dispose",M);for(let E in c){let F=c[E],P=S.target.uuid;P in F&&(F[P].dispose(),delete F[P])}}}function Qb(s,e){function t(){let O=!1,ae=new yt,oe=null,Pe=new yt(0,0,0,0);return{setMask:function(X){oe!==X&&!O&&(s.colorMask(X,X,X,X),oe=X)},setLocked:function(X){O=X},setClear:function(X,re,be,Ve,me){me===!0&&(X*=Ve,re*=Ve,be*=Ve),ae.set(X,re,be,Ve),Pe.equals(ae)===!1&&(s.clearColor(X,re,be,Ve),Pe.copy(ae))},reset:function(){O=!1,oe=null,Pe.set(-1,0,0,0)}}}function n(){let O=!1,ae=!1,oe=null,Pe=null,X=null;return{setReversed:function(re){if(ae!==re){let be=e.get("EXT_clip_control");re?be.clipControlEXT(be.LOWER_LEFT_EXT,be.ZERO_TO_ONE_EXT):be.clipControlEXT(be.LOWER_LEFT_EXT,be.NEGATIVE_ONE_TO_ONE_EXT),ae=re;let Ve=X;X=null,this.setClear(Ve)}},getReversed:function(){return ae},setTest:function(re){re?he(s.DEPTH_TEST):we(s.DEPTH_TEST)},setMask:function(re){oe!==re&&!O&&(s.depthMask(re),oe=re)},setFunc:function(re){if(ae&&(re=$d[re]),Pe!==re){switch(re){case xo:s.depthFunc(s.NEVER);break;case bo:s.depthFunc(s.ALWAYS);break;case vo:s.depthFunc(s.LESS);break;case fr:s.depthFunc(s.LEQUAL);break;case _o:s.depthFunc(s.EQUAL);break;case yo:s.depthFunc(s.GEQUAL);break;case Mo:s.depthFunc(s.GREATER);break;case So:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Pe=re}},setLocked:function(re){O=re},setClear:function(re){X!==re&&(X=re,ae&&(re=1-re),s.clearDepth(re))},reset:function(){O=!1,oe=null,Pe=null,X=null,ae=!1}}}function i(){let O=!1,ae=null,oe=null,Pe=null,X=null,re=null,be=null,Ve=null,me=null;return{setTest:function(De){O||(De?he(s.STENCIL_TEST):we(s.STENCIL_TEST))},setMask:function(De){ae!==De&&!O&&(s.stencilMask(De),ae=De)},setFunc:function(De,Ie,R){(oe!==De||Pe!==Ie||X!==R)&&(s.stencilFunc(De,Ie,R),oe=De,Pe=Ie,X=R)},setOp:function(De,Ie,R){(re!==De||be!==Ie||Ve!==R)&&(s.stencilOp(De,Ie,R),re=De,be=Ie,Ve=R)},setLocked:function(De){O=De},setClear:function(De){me!==De&&(s.clearStencil(De),me=De)},reset:function(){O=!1,ae=null,oe=null,Pe=null,X=null,re=null,be=null,Ve=null,me=null}}}let r=new t,a=new n,o=new i,l={},c=new WeakMap,u={},h={},f={},d=new WeakMap,g=[],b=null,m=!1,p=null,x=null,y=null,_=null,M=null,S=null,v=null,E=new ze(0,0,0),F=0,P=!1,C=null,I=null,z=null,N=null,A=null,B=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,W=0,k=s.getParameter(s.VERSION);k.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(k)[1]),D=W>=1):k.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),D=W>=2);let H=null,j={},ee=s.getParameter(s.SCISSOR_BOX),xe=s.getParameter(s.VIEWPORT),J=new yt().fromArray(ee),ce=new yt().fromArray(xe);function Q(O,ae,oe,Pe){let X=new Uint8Array(4),re=s.createTexture();s.bindTexture(O,re),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let be=0;be<oe;be++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(ae,0,s.RGBA,1,1,Pe,0,s.RGBA,s.UNSIGNED_BYTE,X):s.texImage2D(ae+be,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,X);return re}let pe={};pe[s.TEXTURE_2D]=Q(s.TEXTURE_2D,s.TEXTURE_2D,1),pe[s.TEXTURE_CUBE_MAP]=Q(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[s.TEXTURE_2D_ARRAY]=Q(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),pe[s.TEXTURE_3D]=Q(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),he(s.DEPTH_TEST),a.setFunc(fr),Te(!1),Fe(Ol),he(s.CULL_FACE),Ke(xi);function he(O){u[O]!==!0&&(s.enable(O),u[O]=!0)}function we(O){u[O]!==!1&&(s.disable(O),u[O]=!1)}function Je(O,ae){return f[O]!==ae?(s.bindFramebuffer(O,ae),f[O]=ae,O===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=ae),O===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=ae),!0):!1}function Ce(O,ae){let oe=g,Pe=!1;if(O){oe=d.get(ae),oe===void 0&&(oe=[],d.set(ae,oe));let X=O.textures;if(oe.length!==X.length||oe[0]!==s.COLOR_ATTACHMENT0){for(let re=0,be=X.length;re<be;re++)oe[re]=s.COLOR_ATTACHMENT0+re;oe.length=X.length,Pe=!0}}else oe[0]!==s.BACK&&(oe[0]=s.BACK,Pe=!0);Pe&&s.drawBuffers(oe)}function ke(O){return b!==O?(s.useProgram(O),b=O,!0):!1}let te={[Ws]:s.FUNC_ADD,[xd]:s.FUNC_SUBTRACT,[bd]:s.FUNC_REVERSE_SUBTRACT};te[vd]=s.MIN,te[_d]=s.MAX;let Ae={[yd]:s.ZERO,[Md]:s.ONE,[Sd]:s.SRC_COLOR,[zl]:s.SRC_ALPHA,[Cd]:s.SRC_ALPHA_SATURATE,[Ad]:s.DST_COLOR,[Ed]:s.DST_ALPHA,[wd]:s.ONE_MINUS_SRC_COLOR,[Hl]:s.ONE_MINUS_SRC_ALPHA,[Rd]:s.ONE_MINUS_DST_COLOR,[Td]:s.ONE_MINUS_DST_ALPHA,[Pd]:s.CONSTANT_COLOR,[Id]:s.ONE_MINUS_CONSTANT_COLOR,[Ld]:s.CONSTANT_ALPHA,[Dd]:s.ONE_MINUS_CONSTANT_ALPHA};function Ke(O,ae,oe,Pe,X,re,be,Ve,me,De){if(O===xi){m===!0&&(we(s.BLEND),m=!1);return}if(m===!1&&(he(s.BLEND),m=!0),O!==gd){if(O!==p||De!==P){if((x!==Ws||M!==Ws)&&(s.blendEquation(s.FUNC_ADD),x=Ws,M=Ws),De)switch(O){case Cr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case bi:s.blendFunc(s.ONE,s.ONE);break;case Bl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case kl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:pt("WebGLState: Invalid blending: ",O);break}else switch(O){case Cr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case bi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Bl:pt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kl:pt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:pt("WebGLState: Invalid blending: ",O);break}y=null,_=null,S=null,v=null,E.set(0,0,0),F=0,p=O,P=De}return}X=X||ae,re=re||oe,be=be||Pe,(ae!==x||X!==M)&&(s.blendEquationSeparate(te[ae],te[X]),x=ae,M=X),(oe!==y||Pe!==_||re!==S||be!==v)&&(s.blendFuncSeparate(Ae[oe],Ae[Pe],Ae[re],Ae[be]),y=oe,_=Pe,S=re,v=be),(Ve.equals(E)===!1||me!==F)&&(s.blendColor(Ve.r,Ve.g,Ve.b,me),E.copy(Ve),F=me),p=O,P=!1}function He(O,ae){O.side===Jt?we(s.CULL_FACE):he(s.CULL_FACE);let oe=O.side===yn;ae&&(oe=!oe),Te(oe),O.blending===Cr&&O.transparent===!1?Ke(xi):Ke(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let Pe=O.stencilWrite;o.setTest(Pe),Pe&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),nt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?he(s.SAMPLE_ALPHA_TO_COVERAGE):we(s.SAMPLE_ALPHA_TO_COVERAGE)}function Te(O){C!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),C=O)}function Fe(O){O!==fd?(he(s.CULL_FACE),O!==I&&(O===Ol?s.cullFace(s.BACK):O===pd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):we(s.CULL_FACE),I=O}function ct(O){O!==z&&(D&&s.lineWidth(O),z=O)}function nt(O,ae,oe){O?(he(s.POLYGON_OFFSET_FILL),(N!==ae||A!==oe)&&(N=ae,A=oe,a.getReversed()&&(ae=-ae,oe=-oe),s.polygonOffset(ae,oe))):we(s.POLYGON_OFFSET_FILL)}function ut(O){O?he(s.SCISSOR_TEST):we(s.SCISSOR_TEST)}function Dt(O){O===void 0&&(O=s.TEXTURE0+B-1),H!==O&&(s.activeTexture(O),H=O)}function Ht(O,ae,oe){oe===void 0&&(H===null?oe=s.TEXTURE0+B-1:oe=H);let Pe=j[oe];Pe===void 0&&(Pe={type:void 0,texture:void 0},j[oe]=Pe),(Pe.type!==O||Pe.texture!==ae)&&(H!==oe&&(s.activeTexture(oe),H=oe),s.bindTexture(O,ae||pe[O]),Pe.type=O,Pe.texture=ae)}function G(){let O=j[H];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function vt(){try{s.compressedTexImage2D(...arguments)}catch(O){pt("WebGLState:",O)}}function ft(){try{s.compressedTexImage3D(...arguments)}catch(O){pt("WebGLState:",O)}}function ht(){try{s.texSubImage2D(...arguments)}catch(O){pt("WebGLState:",O)}}function ye(){try{s.texSubImage3D(...arguments)}catch(O){pt("WebGLState:",O)}}function Rt(){try{s.compressedTexSubImage2D(...arguments)}catch(O){pt("WebGLState:",O)}}function ne(){try{s.compressedTexSubImage3D(...arguments)}catch(O){pt("WebGLState:",O)}}function Ue(){try{s.texStorage2D(...arguments)}catch(O){pt("WebGLState:",O)}}function L(){try{s.texStorage3D(...arguments)}catch(O){pt("WebGLState:",O)}}function w(){try{s.texImage2D(...arguments)}catch(O){pt("WebGLState:",O)}}function Y(){try{s.texImage3D(...arguments)}catch(O){pt("WebGLState:",O)}}function ve(O){return h[O]!==void 0?h[O]:s.getParameter(O)}function de(O,ae){h[O]!==ae&&(s.pixelStorei(O,ae),h[O]=ae)}function Re(O){J.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),J.copy(O))}function Ee(O){ce.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),ce.copy(O))}function le(O,ae){let oe=c.get(ae);oe===void 0&&(oe=new WeakMap,c.set(ae,oe));let Pe=oe.get(O);Pe===void 0&&(Pe=s.getUniformBlockIndex(ae,O.name),s.uniformBlockBinding(ae,Pe,Pe),oe.set(O,Pe))}function ue(O,ae,oe){let X=c.get(ae).get(O);l[X]!==oe&&(s.bindBufferBase(s.UNIFORM_BUFFER,X,oe),l[X]=oe)}function Me(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},h={},H=null,j={},f={},l={},d=new WeakMap,g=[],b=null,m=!1,p=null,x=null,y=null,_=null,M=null,S=null,v=null,E=new ze(0,0,0),F=0,P=!1,C=null,I=null,z=null,N=null,A=null,J.set(0,0,s.canvas.width,s.canvas.height),ce.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:he,disable:we,bindFramebuffer:Je,drawBuffers:Ce,useProgram:ke,setBlending:Ke,setMaterial:He,setFlipSided:Te,setCullFace:Fe,setLineWidth:ct,setPolygonOffset:nt,setScissorTest:ut,activeTexture:Dt,bindTexture:Ht,unbindTexture:G,compressedTexImage2D:vt,compressedTexImage3D:ft,texImage2D:w,texImage3D:Y,pixelStorei:de,getParameter:ve,updateUBOMapping:le,uniformBlockBinding:ue,texStorage2D:Ue,texStorage3D:L,texSubImage2D:ht,texSubImage3D:ye,compressedTexSubImage2D:Rt,compressedTexSubImage3D:ne,scissor:Re,viewport:Ee,reset:Me}}function ev(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ye,u=new WeakMap,h=new Set,f,d=new WeakMap,g=new Set,b=new FinalizationRegistry(L=>g.delete(L)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(L,w){return m?new OffscreenCanvas(L,w):mr("canvas")}function x(L,w,Y){let ve=1,de=Ue(L);if((de.width>Y||de.height>Y)&&(ve=Y/Math.max(de.width,de.height)),ve<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Re=Math.floor(ve*de.width),Ee=Math.floor(ve*de.height);f===void 0&&(f=p(Re,Ee));let le=w?p(Re,Ee):f;return le.width=Re,le.height=Ee,le.getContext("2d").drawImage(L,0,0,Re,Ee),ot("WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+Re+"x"+Ee+")."),le}else return"data"in L&&ot("WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),L;return L}function y(L){return L.generateMipmaps}function _(L){s.generateMipmap(L)}function M(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(L,w,Y,ve,de,Re=!1){if(L!==null){if(s[L]!==void 0)return s[L];ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Ee;ve&&(Ee=e.get("EXT_texture_norm16"),Ee||ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let le=w;if(w===s.RED&&(Y===s.FLOAT&&(le=s.R32F),Y===s.HALF_FLOAT&&(le=s.R16F),Y===s.UNSIGNED_BYTE&&(le=s.R8),Y===s.UNSIGNED_SHORT&&Ee&&(le=Ee.R16_EXT),Y===s.SHORT&&Ee&&(le=Ee.R16_SNORM_EXT)),w===s.RED_INTEGER&&(Y===s.UNSIGNED_BYTE&&(le=s.R8UI),Y===s.UNSIGNED_SHORT&&(le=s.R16UI),Y===s.UNSIGNED_INT&&(le=s.R32UI),Y===s.BYTE&&(le=s.R8I),Y===s.SHORT&&(le=s.R16I),Y===s.INT&&(le=s.R32I)),w===s.RG&&(Y===s.FLOAT&&(le=s.RG32F),Y===s.HALF_FLOAT&&(le=s.RG16F),Y===s.UNSIGNED_BYTE&&(le=s.RG8),Y===s.UNSIGNED_SHORT&&Ee&&(le=Ee.RG16_EXT),Y===s.SHORT&&Ee&&(le=Ee.RG16_SNORM_EXT)),w===s.RG_INTEGER&&(Y===s.UNSIGNED_BYTE&&(le=s.RG8UI),Y===s.UNSIGNED_SHORT&&(le=s.RG16UI),Y===s.UNSIGNED_INT&&(le=s.RG32UI),Y===s.BYTE&&(le=s.RG8I),Y===s.SHORT&&(le=s.RG16I),Y===s.INT&&(le=s.RG32I)),w===s.RGB_INTEGER&&(Y===s.UNSIGNED_BYTE&&(le=s.RGB8UI),Y===s.UNSIGNED_SHORT&&(le=s.RGB16UI),Y===s.UNSIGNED_INT&&(le=s.RGB32UI),Y===s.BYTE&&(le=s.RGB8I),Y===s.SHORT&&(le=s.RGB16I),Y===s.INT&&(le=s.RGB32I)),w===s.RGBA_INTEGER&&(Y===s.UNSIGNED_BYTE&&(le=s.RGBA8UI),Y===s.UNSIGNED_SHORT&&(le=s.RGBA16UI),Y===s.UNSIGNED_INT&&(le=s.RGBA32UI),Y===s.BYTE&&(le=s.RGBA8I),Y===s.SHORT&&(le=s.RGBA16I),Y===s.INT&&(le=s.RGBA32I)),w===s.RGB&&(Y===s.UNSIGNED_SHORT&&Ee&&(le=Ee.RGB16_EXT),Y===s.SHORT&&Ee&&(le=Ee.RGB16_SNORM_EXT),Y===s.UNSIGNED_INT_5_9_9_9_REV&&(le=s.RGB9_E5),Y===s.UNSIGNED_INT_10F_11F_11F_REV&&(le=s.R11F_G11F_B10F)),w===s.RGBA){let ue=Re?na:St.getTransfer(de);Y===s.FLOAT&&(le=s.RGBA32F),Y===s.HALF_FLOAT&&(le=s.RGBA16F),Y===s.UNSIGNED_BYTE&&(le=ue===kt?s.SRGB8_ALPHA8:s.RGBA8),Y===s.UNSIGNED_SHORT&&Ee&&(le=Ee.RGBA16_EXT),Y===s.SHORT&&Ee&&(le=Ee.RGBA16_SNORM_EXT),Y===s.UNSIGNED_SHORT_4_4_4_4&&(le=s.RGBA4),Y===s.UNSIGNED_SHORT_5_5_5_1&&(le=s.RGB5_A1)}return(le===s.R16F||le===s.R32F||le===s.RG16F||le===s.RG32F||le===s.RGBA16F||le===s.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function v(L,w){let Y;return L?w===null||w===jn||w===js?Y=s.DEPTH24_STENCIL8:w===Kn?Y=s.DEPTH32F_STENCIL8:w===Lr&&(Y=s.DEPTH24_STENCIL8,ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===jn||w===js?Y=s.DEPTH_COMPONENT24:w===Kn?Y=s.DEPTH_COMPONENT32F:w===Lr&&(Y=s.DEPTH_COMPONENT16),Y}function E(L,w){return y(L)===!0||L.isFramebufferTexture&&L.minFilter!==nn&&L.minFilter!==en?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function F(L){let w=new WeakRef(L);n.get(L).__ref=w,g.add(w),b.register(L,w,w)}function P(L){let w=n.get(L).__ref;w!==void 0&&(g.delete(w),b.unregister(w))}function C(L){z(L.target)}function I(L){N(L.target)}function z(L){L.removeEventListener("dispose",C),P(L),B(L),L.isVideoTexture&&u.delete(L),L.isHTMLTexture&&h.delete(L)}function N(L){L.removeEventListener("dispose",I),P(L),W(L)}function A(){for(let L of g){let w=L.deref();w!==void 0&&(w.isRenderTarget===!0?N(w):z(w))}g.clear(),h.clear()}function B(L){let w=n.get(L);if(w.__webglInit===void 0)return;let Y=L.source,ve=d.get(Y);if(ve){let de=ve[w.__cacheKey];de.usedTimes--,de.usedTimes===0&&D(L),Object.keys(ve).length===0&&d.delete(Y)}n.remove(L)}function D(L){let w=n.get(L);s.deleteTexture(w.__webglTexture);let Y=L.source,ve=d.get(Y);delete ve[w.__cacheKey],a.memory.textures--}function W(L){let w=n.get(L);w.__depthDisposeCallback&&w.__depthDisposeCallback();let Y=L.depthTexture;if(Y&&Y.renderTarget===L&&z(Y),L.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(w.__webglFramebuffer[de]))for(let Re=0;Re<w.__webglFramebuffer[de].length;Re++)s.deleteFramebuffer(w.__webglFramebuffer[de][Re]);else s.deleteFramebuffer(w.__webglFramebuffer[de]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[de])}else{if(Array.isArray(w.__webglFramebuffer))for(let de=0;de<w.__webglFramebuffer.length;de++)s.deleteFramebuffer(w.__webglFramebuffer[de]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let de=0;de<w.__webglColorRenderbuffer.length;de++)w.__webglColorRenderbuffer[de]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[de]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ve=L.textures;for(let de=0,Re=ve.length;de<Re;de++){let Ee=n.get(ve[de]);Ee.__webglTexture&&(s.deleteTexture(Ee.__webglTexture),a.memory.textures--),n.remove(ve[de])}n.remove(L)}let k=0;function H(){k=0}function j(){return k}function ee(L){k=L}function xe(){let L=k;return L>=i.maxTextures&&ot("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+i.maxTextures),k+=1,L}function J(L){let w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.mipmapsAutoUpdate),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function ce(L,w){let Y=n.get(L);if(L.isVideoTexture&&Rt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&Y.__version!==L.version){let ve=L.image;if(ve===null)ot("WebGLRenderer: Texture marked for update but no image data found.");else if(ve.complete===!1)ot("WebGLRenderer: Texture marked for update but image is incomplete");else{He(Y,L,w);return}}else L.isExternalTexture&&(Y.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,Y.__webglTexture,s.TEXTURE0+w)}function Q(L,w){let Y=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Y.__version!==L.version){He(Y,L,w);return}else L.isExternalTexture&&(Y.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,Y.__webglTexture,s.TEXTURE0+w)}function pe(L,w){let Y=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Y.__version!==L.version){He(Y,L,w);return}t.bindTexture(s.TEXTURE_3D,Y.__webglTexture,s.TEXTURE0+w)}function he(L,w){let Y=n.get(L);if(L.version>0&&Y.__version!==L.version){Te(Y,L,w);return}t.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture,s.TEXTURE0+w)}let we={[pi]:s.REPEAT,[$n]:s.CLAMP_TO_EDGE,[pr]:s.MIRRORED_REPEAT},Je={[nn]:s.NEAREST,[Wo]:s.NEAREST_MIPMAP_NEAREST,[Xs]:s.NEAREST_MIPMAP_LINEAR,[en]:s.LINEAR,[Ir]:s.LINEAR_MIPMAP_NEAREST,[Cn]:s.LINEAR_MIPMAP_LINEAR},Ce={[Wd]:s.NEVER,[au]:s.ALWAYS,[qd]:s.LESS,[su]:s.LEQUAL,[Xd]:s.EQUAL,[ru]:s.GEQUAL,[jd]:s.GREATER,[Kd]:s.NOTEQUAL};function ke(L,w){if(w.type===Kn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===en||w.magFilter===Ir||w.magFilter===Xs||w.magFilter===Cn||w.minFilter===en||w.minFilter===Ir||w.minFilter===Xs||w.minFilter===Cn)&&ot("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,we[w.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,we[w.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,we[w.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,Je[w.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,Je[w.minFilter]),w.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,Ce[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===nn||w.minFilter!==Xs&&w.minFilter!==Cn||w.type===Kn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");s.texParameterf(L,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function te(L,w){let Y=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",C),F(w));let ve=w.source,de=d.get(ve);de===void 0&&(de={},d.set(ve,de));let Re=J(w);if(Re!==L.__cacheKey){de[Re]===void 0&&(de[Re]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),de[Re].usedTimes++;let Ee=de[L.__cacheKey];Ee!==void 0&&(de[L.__cacheKey].usedTimes--,Ee.usedTimes===0&&D(w)),L.__cacheKey=Re,L.__webglTexture=de[Re].texture}return Y}function Ae(L,w,Y){return Math.floor(Math.floor(L/Y)/w)}function Ke(L,w,Y,ve){let Re=L.updateRanges;if(Re.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,Y,ve,w.data);else{Re.sort((O,ae)=>O.start-ae.start);let Ee=0;for(let O=1;O<Re.length;O++){let ae=Re[Ee],oe=Re[O],Pe=ae.start+ae.count,X=Ae(oe.start,w.width,4),re=Ae(ae.start,w.width,4);oe.start<=Pe+1&&X===re&&Ae(oe.start+oe.count-1,w.width,4)===X?ae.count=Math.max(ae.count,oe.start+oe.count-ae.start):(++Ee,Re[Ee]=oe)}Re.length=Ee+1;let le=t.getParameter(s.UNPACK_ROW_LENGTH),ue=t.getParameter(s.UNPACK_SKIP_PIXELS),Me=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let O=0,ae=Re.length;O<ae;O++){let oe=Re[O],Pe=Math.floor(oe.start/4),X=Math.ceil(oe.count/4),re=Pe%w.width,be=Math.floor(Pe/w.width),Ve=X,me=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,re),t.pixelStorei(s.UNPACK_SKIP_ROWS,be),t.texSubImage2D(s.TEXTURE_2D,0,re,be,Ve,me,Y,ve,w.data)}L.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,le),t.pixelStorei(s.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(s.UNPACK_SKIP_ROWS,Me)}}function He(L,w,Y){let ve=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ve=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ve=s.TEXTURE_3D);let de=te(L,w),Re=w.source;t.bindTexture(ve,L.__webglTexture,s.TEXTURE0+Y);let Ee=n.get(Re);if(Re.version!==Ee.__version||de===!0){if(t.activeTexture(s.TEXTURE0+Y),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let me=St.getPrimaries(St.workingColorSpace),De=w.colorSpace===Yi?null:St.getPrimaries(w.colorSpace),Ie=w.colorSpace===Yi||me===De?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie)}t.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment);let ue=x(w.image,!1,i.maxTextureSize);ue=ne(w,ue);let Me=r.convert(w.format,w.colorSpace),O=r.convert(w.type),ae=S(w.internalFormat,Me,O,w.normalized,w.colorSpace,w.isVideoTexture);ke(ve,w);let oe,Pe=w.mipmaps,X=w.isVideoTexture!==!0,re=Ee.__version===void 0||de===!0,be=Re.dataReady,Ve=E(w,ue);if(w.isDepthTexture)ae=v(w.format===Ji,w.type),re&&(X?t.texStorage2D(s.TEXTURE_2D,1,ae,ue.width,ue.height):t.texImage2D(s.TEXTURE_2D,0,ae,ue.width,ue.height,0,Me,O,null));else if(w.isDataTexture)if(Pe.length>0){X&&re&&t.texStorage2D(s.TEXTURE_2D,Ve,ae,Pe[0].width,Pe[0].height);for(let me=0,De=Pe.length;me<De;me++)oe=Pe[me],X?be&&t.texSubImage2D(s.TEXTURE_2D,me,0,0,oe.width,oe.height,Me,O,oe.data):t.texImage2D(s.TEXTURE_2D,me,ae,oe.width,oe.height,0,Me,O,oe.data);w.generateMipmaps=!1}else X?(re&&t.texStorage2D(s.TEXTURE_2D,Ve,ae,ue.width,ue.height),be&&Ke(w,ue,Me,O)):t.texImage2D(s.TEXTURE_2D,0,ae,ue.width,ue.height,0,Me,O,ue.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){X&&re&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ve,ae,Pe[0].width,Pe[0].height,ue.depth);for(let me=0,De=Pe.length;me<De;me++)if(oe=Pe[me],w.format!==ni)if(Me!==null)if(X){if(be)if(w.layerUpdates.size>0){let Ie=xu(oe.width,oe.height,w.format,w.type);for(let R of w.layerUpdates){let K=oe.data.subarray(R*Ie/oe.data.BYTES_PER_ELEMENT,(R+1)*Ie/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,me,0,0,R,oe.width,oe.height,1,Me,K)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,me,0,0,0,oe.width,oe.height,ue.depth,Me,oe.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,me,ae,oe.width,oe.height,ue.depth,0,oe.data,0,0);else ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?be&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,me,0,0,0,oe.width,oe.height,ue.depth,Me,O,oe.data):t.texImage3D(s.TEXTURE_2D_ARRAY,me,ae,oe.width,oe.height,ue.depth,0,Me,O,oe.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{X&&re&&t.texStorage2D(s.TEXTURE_2D,Ve,ae,Pe[0].width,Pe[0].height);for(let me=0,De=Pe.length;me<De;me++)oe=Pe[me],w.format!==ni?Me!==null?X?be&&t.compressedTexSubImage2D(s.TEXTURE_2D,me,0,0,oe.width,oe.height,Me,oe.data):t.compressedTexImage2D(s.TEXTURE_2D,me,ae,oe.width,oe.height,0,oe.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?be&&t.texSubImage2D(s.TEXTURE_2D,me,0,0,oe.width,oe.height,Me,O,oe.data):t.texImage2D(s.TEXTURE_2D,me,ae,oe.width,oe.height,0,Me,O,oe.data)}else if(w.isDataArrayTexture)if(X){if(re&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ve,ae,ue.width,ue.height,ue.depth),be)if(w.layerUpdates.size>0){let me=xu(ue.width,ue.height,w.format,w.type);for(let De of w.layerUpdates){let Ie=ue.data.subarray(De*me/ue.data.BYTES_PER_ELEMENT,(De+1)*me/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,De,ue.width,ue.height,1,Me,O,Ie)}w.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,Me,O,ue.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,ae,ue.width,ue.height,ue.depth,0,Me,O,ue.data);else if(w.isData3DTexture)X?(re&&t.texStorage3D(s.TEXTURE_3D,Ve,ae,ue.width,ue.height,ue.depth),be&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,Me,O,ue.data)):t.texImage3D(s.TEXTURE_3D,0,ae,ue.width,ue.height,ue.depth,0,Me,O,ue.data);else if(w.isFramebufferTexture){if(re)if(X)t.texStorage2D(s.TEXTURE_2D,Ve,ae,ue.width,ue.height);else{let me=ue.width,De=ue.height;for(let Ie=0;Ie<Ve;Ie++)t.texImage2D(s.TEXTURE_2D,Ie,ae,me,De,0,Me,O,null),me>>=1,De>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in s){let me=s.canvas;if(me.hasAttribute("layoutsubtree")||me.setAttribute("layoutsubtree","true"),ue.parentNode!==me){me.appendChild(ue),h.add(w),me.onpaint=De=>{let Ie=De.changedElements;for(let R of h)Ie.includes(R.image)&&(R.needsUpdate=!0)},me.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,ue);else{let Ie=s.RGBA,R=s.RGBA,K=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Ie,R,K,ue)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Pe.length>0){if(X&&re){let me=Ue(Pe[0]);t.texStorage2D(s.TEXTURE_2D,Ve,ae,me.width,me.height)}for(let me=0,De=Pe.length;me<De;me++)oe=Pe[me],X?be&&t.texSubImage2D(s.TEXTURE_2D,me,0,0,Me,O,oe):t.texImage2D(s.TEXTURE_2D,me,ae,Me,O,oe);w.generateMipmaps=!1}else if(X){if(re){let me=Ue(ue);t.texStorage2D(s.TEXTURE_2D,Ve,ae,me.width,me.height)}be&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Me,O,ue)}else t.texImage2D(s.TEXTURE_2D,0,ae,Me,O,ue);y(w)&&w.mipmapsAutoUpdate===!0&&_(ve),Ee.__version=Re.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function Te(L,w,Y){if(w.image.length!==6)return;let ve=te(L,w),de=w.source;t.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+Y);let Re=n.get(de);if(de.version!==Re.__version||ve===!0){t.activeTexture(s.TEXTURE0+Y);let Ee=St.getPrimaries(St.workingColorSpace),le=w.colorSpace===Yi?null:St.getPrimaries(w.colorSpace),ue=w.colorSpace===Yi||Ee===le?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let Me=w.isCompressedTexture||w.image[0].isCompressedTexture,O=w.image[0]&&w.image[0].isDataTexture,ae=[];for(let R=0;R<6;R++)!Me&&!O?ae[R]=x(w.image[R],!0,i.maxCubemapSize):ae[R]=O?w.image[R].image:w.image[R],ae[R]=ne(w,ae[R]);let oe=ae[0],Pe=r.convert(w.format,w.colorSpace),X=r.convert(w.type),re=S(w.internalFormat,Pe,X,w.normalized,w.colorSpace),be=w.isVideoTexture!==!0,Ve=Re.__version===void 0||ve===!0,me=de.dataReady,De=E(w,oe);ke(s.TEXTURE_CUBE_MAP,w);let Ie;if(w.isDepthTexture){if(re=v(w.format===Ji,w.type),Ve)if(be)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,re,oe.width,oe.height);else for(let R=0;R<6;R++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+R,0,re,oe.width,oe.height,0,Pe,X,null)}else if(Me){be&&Ve&&t.texStorage2D(s.TEXTURE_CUBE_MAP,De,re,oe.width,oe.height);for(let R=0;R<6;R++){Ie=ae[R].mipmaps;for(let K=0;K<Ie.length;K++){let se=Ie[K];w.format!==ni?Pe!==null?be?me&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+R,K,0,0,se.width,se.height,Pe,se.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+R,K,re,se.width,se.height,0,se.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):be?me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+R,K,0,0,se.width,se.height,Pe,X,se.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+R,K,re,se.width,se.height,0,Pe,X,se.data)}}}else{if(Ie=w.mipmaps,be&&Ve){Ie.length>0&&De++;let R=Ue(ae[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,De,re,R.width,R.height)}for(let R=0;R<6;R++)if(O){be?me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+R,0,0,0,ae[R].width,ae[R].height,Pe,X,ae[R].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+R,0,re,ae[R].width,ae[R].height,0,Pe,X,ae[R].data);for(let K=0;K<Ie.length;K++){let fe=Ie[K].image[R].image;be?me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+R,K+1,0,0,fe.width,fe.height,Pe,X,fe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+R,K+1,re,fe.width,fe.height,0,Pe,X,fe.data)}}else{be?me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+R,0,0,0,Pe,X,ae[R]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+R,0,re,Pe,X,ae[R]);for(let K=0;K<Ie.length;K++){let se=Ie[K];be?me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+R,K+1,0,0,Pe,X,se.image[R]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+R,K+1,re,Pe,X,se.image[R])}}}y(w)&&w.mipmapsAutoUpdate===!0&&_(s.TEXTURE_CUBE_MAP),Re.__version=de.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function Fe(L,w,Y,ve,de,Re){let Ee=r.convert(Y.format,Y.colorSpace),le=r.convert(Y.type),ue=S(Y.internalFormat,Ee,le,Y.normalized,Y.colorSpace),Me=n.get(w),O=n.get(Y);if(O.__renderTarget=w,!Me.__hasExternalTextures){let ae=Math.max(1,w.width>>Re),oe=Math.max(1,w.height>>Re);de===s.TEXTURE_3D||de===s.TEXTURE_2D_ARRAY?t.texImage3D(de,Re,ue,ae,oe,w.depth,0,Ee,le,null):t.texImage2D(de,Re,ue,ae,oe,0,Ee,le,null)}t.bindFramebuffer(s.FRAMEBUFFER,L),ye(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ve,de,O.__webglTexture,0,ht(w)):(de===s.TEXTURE_2D||de>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ve,de,O.__webglTexture,Re),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ct(L,w,Y){if(s.bindRenderbuffer(s.RENDERBUFFER,L),w.depthBuffer){let ve=w.depthTexture,de=ve&&ve.isDepthTexture?ve.type:null,Re=v(w.stencilBuffer,de),Ee=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ye(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ht(w),Re,w.width,w.height):Y?s.renderbufferStorageMultisample(s.RENDERBUFFER,ht(w),Re,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Re,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ee,s.RENDERBUFFER,L)}else{let ve=w.textures;for(let de=0;de<ve.length;de++){let Re=ve[de],Ee=r.convert(Re.format,Re.colorSpace),le=r.convert(Re.type),ue=S(Re.internalFormat,Ee,le,Re.normalized,Re.colorSpace);ye(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ht(w),ue,w.width,w.height):Y?s.renderbufferStorageMultisample(s.RENDERBUFFER,ht(w),ue,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,ue,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function nt(L,w,Y){let ve=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let de=n.get(w.depthTexture);de.__renderTarget=w;let Re=ve?w.depthTexture.image[0]:w.depthTexture.image;(!de.__webglTexture||Re.width!==w.width||Re.height!==w.height)&&(Re.width=w.width,Re.height=w.height,w.depthTexture.needsUpdate=!0),ve?he(w.depthTexture,0):ce(w.depthTexture,0);let Ee=de.__webglTexture,le=ht(w),ue=ve?s.TEXTURE_CUBE_MAP_POSITIVE_X+Y:s.TEXTURE_2D,Me=w.depthTexture.format===Ji?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(w.depthTexture.format===Hi)ye(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Me,ue,Ee,0,le):s.framebufferTexture2D(s.FRAMEBUFFER,Me,ue,Ee,0);else if(w.depthTexture.format===Ji)ye(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Me,ue,Ee,0,le):s.framebufferTexture2D(s.FRAMEBUFFER,Me,ue,Ee,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ut(L){let w=n.get(L),Y=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){let ve=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ve){let de=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ve.removeEventListener("dispose",de)};ve.addEventListener("dispose",de),w.__depthDisposeCallback=de}w.__boundDepthTexture=ve}if(L.depthTexture&&!w.__autoAllocateDepthBuffer)if(Y)for(let ve=0;ve<6;ve++)nt(w.__webglFramebuffer[ve],L,ve);else L.texture.mipmaps.length>0?nt(w.__webglFramebuffer[0],L,0):nt(w.__webglFramebuffer,L,0);else if(Y){w.__webglDepthbuffer=[];for(let ve=0;ve<6;ve++)if(t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[ve]),w.__webglDepthbuffer[ve]===void 0)w.__webglDepthbuffer[ve]=s.createRenderbuffer(),ct(w.__webglDepthbuffer[ve],L,!1);else{let de=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Re=w.__webglDepthbuffer[ve];s.bindRenderbuffer(s.RENDERBUFFER,Re),s.framebufferRenderbuffer(s.FRAMEBUFFER,de,s.RENDERBUFFER,Re)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),ct(w.__webglDepthbuffer,L,!1);else{let de=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Re=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Re),s.framebufferRenderbuffer(s.FRAMEBUFFER,de,s.RENDERBUFFER,Re)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Dt(L,w,Y){let ve=n.get(L);w!==void 0&&Fe(ve.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Y!==void 0&&ut(L)}function Ht(L){let w=L.texture,Y=n.get(L),ve=n.get(w);L.addEventListener("dispose",I),F(L);let de=L.textures,Re=L.isWebGLCubeRenderTarget===!0,Ee=de.length>1;if(Ee||(ve.__webglTexture===void 0&&(ve.__webglTexture=s.createTexture()),ve.__version=w.version,a.memory.textures++),Re){Y.__webglFramebuffer=[];for(let le=0;le<6;le++)if(w.mipmaps.length>0){Y.__webglFramebuffer[le]=[];for(let ue=0;ue<w.mipmaps.length;ue++)Y.__webglFramebuffer[le][ue]=s.createFramebuffer()}else Y.__webglFramebuffer[le]=s.createFramebuffer()}else{if(w.mipmaps.length>0){Y.__webglFramebuffer=[];for(let le=0;le<w.mipmaps.length;le++)Y.__webglFramebuffer[le]=s.createFramebuffer()}else Y.__webglFramebuffer=s.createFramebuffer();if(Ee)for(let le=0,ue=de.length;le<ue;le++){let Me=n.get(de[le]);Me.__webglTexture===void 0&&(Me.__webglTexture=s.createTexture(),a.memory.textures++)}if(L.samples>0&&ye(L)===!1){Y.__webglMultisampledFramebuffer=s.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let le=0;le<de.length;le++){let ue=de[le];Y.__webglColorRenderbuffer[le]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Y.__webglColorRenderbuffer[le]);let Me=r.convert(ue.format,ue.colorSpace),O=r.convert(ue.type),ae=S(ue.internalFormat,Me,O,ue.normalized,ue.colorSpace,L.isXRRenderTarget===!0),oe=ht(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,oe,ae,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+le,s.RENDERBUFFER,Y.__webglColorRenderbuffer[le])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(Y.__webglDepthRenderbuffer=s.createRenderbuffer(),ct(Y.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Re){t.bindTexture(s.TEXTURE_CUBE_MAP,ve.__webglTexture),ke(s.TEXTURE_CUBE_MAP,w);for(let le=0;le<6;le++)if(w.mipmaps.length>0)for(let ue=0;ue<w.mipmaps.length;ue++)Fe(Y.__webglFramebuffer[le][ue],L,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+le,ue);else Fe(Y.__webglFramebuffer[le],L,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);y(w)?_(s.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(Ee){for(let le=0,ue=de.length;le<ue;le++){let Me=de[le],O=n.get(Me),ae=s.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ae=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ae,O.__webglTexture),ke(ae,Me),Fe(Y.__webglFramebuffer,L,Me,s.COLOR_ATTACHMENT0+le,ae,0),y(Me)&&_(ae)}t.unbindTexture()}else{let le=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(le=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(le,ve.__webglTexture),ke(le,w),w.mipmaps.length>0)for(let ue=0;ue<w.mipmaps.length;ue++)Fe(Y.__webglFramebuffer[ue],L,w,s.COLOR_ATTACHMENT0,le,ue);else Fe(Y.__webglFramebuffer,L,w,s.COLOR_ATTACHMENT0,le,0);y(w)?_(le):w.mipmaps.length>0&&s.texParameteri(le,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&ut(L)}function G(L){let w=L.textures;for(let Y=0,ve=w.length;Y<ve;Y++){let de=w[Y];if(y(de)&&de.mipmapsAutoUpdate===!0){let Re=M(L),Ee=n.get(de).__webglTexture;t.bindTexture(Re,Ee),_(Re),t.unbindTexture()}}}let vt=[];function ft(L){if(L.samples>0){if(ye(L)===!1){let w=L.textures,Y=L.width,ve=L.height,de=s.COLOR_BUFFER_BIT,Re=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ee=n.get(L),le=w.length>1;if(le)for(let Me=0;Me<w.length;Me++)t.bindFramebuffer(s.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ee.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Me=0;Me<w.length;Me++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(de|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(de|=s.STENCIL_BUFFER_BIT)),le){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ee.__webglColorRenderbuffer[Me]);let O=n.get(w[Me]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,O,0)}s.blitFramebuffer(0,0,Y,ve,0,0,Y,ve,de,s.NEAREST),l===!0&&(vt.length=0,vt.push(s.COLOR_ATTACHMENT0+Me),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&vt.push(Re),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,vt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),le)for(let Me=0;Me<w.length;Me++){t.bindFramebuffer(s.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.RENDERBUFFER,Ee.__webglColorRenderbuffer[Me]);let O=n.get(w[Me]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ee.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.TEXTURE_2D,O,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let w=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function ht(L){return Math.min(i.maxSamples,L.samples)}function ye(L){let w=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Rt(L){let w=a.render.frame;u.get(L)!==w&&(u.set(L,w),L.update())}function ne(L,w){let Y=L.colorSpace,ve=L.format,de=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Y!==Dn&&Y!==Yi&&(St.getTransfer(Y)===kt?(ve!==ni||de!==Bn)&&ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):pt("WebGLTextures: Unsupported texture color space:",Y)),w}function Ue(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=xe,this.resetTextureUnits=H,this.getTextureUnits=j,this.setTextureUnits=ee,this.setTexture2D=ce,this.setTexture2DArray=Q,this.setTexture3D=pe,this.setTextureCube=he,this.rebindTextures=Dt,this.setupRenderTarget=Ht,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=ut,this.setupFrameBufferTexture=Fe,this.useMultisampledRTT=ye,this.dispose=A}function tv(s,e){function t(n,i=Yi){let r,a=St.getTransfer(i);if(n===Bn)return s.UNSIGNED_BYTE;if(n===Xo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===jo)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Ql)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===eu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Zl)return s.BYTE;if(n===$l)return s.SHORT;if(n===Lr)return s.UNSIGNED_SHORT;if(n===qo)return s.INT;if(n===jn)return s.UNSIGNED_INT;if(n===Kn)return s.FLOAT;if(n===ln)return s.HALF_FLOAT;if(n===tu)return s.ALPHA;if(n===nu)return s.RGB;if(n===ni)return s.RGBA;if(n===Hi)return s.DEPTH_COMPONENT;if(n===Ji)return s.DEPTH_STENCIL;if(n===Ko)return s.RED;if(n===Jo)return s.RED_INTEGER;if(n===gs)return s.RG;if(n===Yo)return s.RG_INTEGER;if(n===Zo)return s.RGBA_INTEGER;if(n===Ea||n===Ta||n===Aa||n===Ra)if(a===kt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$o||n===Qo||n===ec||n===tc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===$o)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ec)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===tc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nc||n===ic||n===sc||n===rc||n===ac||n===Ca||n===oc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===nc||n===ic)return a===kt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===sc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===rc)return r.COMPRESSED_R11_EAC;if(n===ac)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ca)return r.COMPRESSED_RG11_EAC;if(n===oc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===cc||n===lc||n===uc||n===hc||n===dc||n===fc||n===pc||n===mc||n===gc||n===xc||n===bc||n===vc||n===_c||n===yc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===cc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===lc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===uc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===hc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===dc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===mc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===gc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_c)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Mc||n===Sc||n===wc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Mc)return a===kt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ec||n===Tc||n===Pa||n===Ac)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ec)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Tc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Pa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ac)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===js?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var nv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,iv=`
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

}`,Tu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ma(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new zt({vertexShader:nv,fragmentShader:iv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new dt(new tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Au=class extends mi{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,g=null,b=typeof XRWebGLBinding<"u",m=new Tu,p={},x=t.getContextAttributes(),y=null,_=null,M=[],S=[],v=new Ye,E=null,F=null,P=new $t;P.viewport=new yt;let C=new $t;C.viewport=new yt;let I=[P,C],z=new ko,N=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ce=M[J];return ce===void 0&&(ce=new br,M[J]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(J){let ce=M[J];return ce===void 0&&(ce=new br,M[J]=ce),ce.getGripSpace()},this.getHand=function(J){let ce=M[J];return ce===void 0&&(ce=new br,M[J]=ce),ce.getHandSpace()};function B(J){let ce=S.indexOf(J.inputSource);if(ce===-1)return;let Q=M[ce];Q!==void 0&&(Q.update(J.inputSource,J.frame,c||a),Q.dispatchEvent({type:J.type,data:J.inputSource}))}function D(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",D),i.removeEventListener("inputsourceschange",W);for(let J=0;J<M.length;J++){let ce=S[J];ce!==null&&(S[J]=null,M[J].disconnect(ce))}N=null,A=null,m.reset();for(let J in p)delete p[J];if(e.setRenderTarget(y),d=null,f=null,h=null,i=null,_=null,xe.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(v.width,v.height,!1),F!==null){let J=F.camera;J.fov=F.fov,J.zoom=F.zoom,J.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&b&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(J){if(i=J,i!==null){if(y=e.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",D),i.addEventListener("inputsourceschange",W),x.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(v),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,pe=null,he=null;x.depth&&(he=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=x.stencil?Ji:Hi,pe=x.stencil?js:jn);let we={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(we),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new cn(f.textureWidth,f.textureHeight,{format:ni,type:Bn,depthTexture:new gi(f.textureWidth,f.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Q={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,Q),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new cn(d.framebufferWidth,d.framebufferHeight,{format:ni,type:Bn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),xe.setContext(i),xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function W(J){for(let ce=0;ce<J.removed.length;ce++){let Q=J.removed[ce],pe=S.indexOf(Q);pe>=0&&(S[pe]=null,M[pe].disconnect(Q))}for(let ce=0;ce<J.added.length;ce++){let Q=J.added[ce],pe=S.indexOf(Q);if(pe===-1){for(let we=0;we<M.length;we++)if(we>=S.length){S.push(Q),pe=we;break}else if(S[we]===null){S[we]=Q,pe=we;break}if(pe===-1)break}let he=M[pe];he&&he.connect(Q)}}function k(J,ce){ce===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ce.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(i===null)return;let ce=J.near,Q=J.far;m.texture!==null&&(m.depthNear>0&&(ce=m.depthNear),m.depthFar>0&&(Q=m.depthFar)),z.near=C.near=P.near=ce,z.far=C.far=P.far=Q,(N!==z.near||A!==z.far)&&(i.updateRenderState({depthNear:z.near,depthFar:z.far}),N=z.near,A=z.far),z.layers.mask=J.layers.mask|6,P.layers.mask=z.layers.mask&-5,C.layers.mask=z.layers.mask&-3;let pe=J.parent,he=z.cameras;k(z,pe);for(let we=0;we<he.length;we++)k(he[we],pe);z.projectionMatrix.copy(P.projectionMatrix),z.projectionMatrixInverse.copy(P.projectionMatrixInverse),F===null&&J.isPerspectiveCamera&&(F={camera:J,fov:J.fov,zoom:J.zoom}),H(J,z,pe)};function H(J,ce,Q){Q===null?J.matrix.copy(ce.matrixWorld):(J.matrix.copy(Q.matrixWorld),J.matrix.invert(),J.matrix.multiply(ce.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ce.projectionMatrix),J.projectionMatrixInverse.copy(ce.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Ns*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(J){return p[J]};let j=null;function ee(J,ce){if(u=ce.getViewerPose(c||a),g=ce,u!==null){let Q=u.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let pe=!1;Q.length!==z.cameras.length&&(z.cameras.length=0,pe=!0);for(let Ce=0;Ce<Q.length;Ce++){let ke=Q[Ce],te=null;if(d!==null)te=d.getViewport(ke);else{let Ke=h.getViewSubImage(f,ke);te=Ke.viewport,Ce===0&&(e.setRenderTargetTextures(_,Ke.colorTexture,Ke.depthStencilTexture),e.setRenderTarget(_))}let Ae=I[Ce];Ae===void 0&&(Ae=new $t,Ae.layers.enable(Ce),Ae.viewport=new yt,I[Ce]=Ae),Ae.matrix.fromArray(ke.transform.matrix),Ae.matrix.decompose(Ae.position,Ae.quaternion,Ae.scale),Ae.projectionMatrix.fromArray(ke.projectionMatrix),Ae.projectionMatrixInverse.copy(Ae.projectionMatrix).invert(),Ae.viewport.set(te.x,te.y,te.width,te.height),Ce===0&&(z.matrix.copy(Ae.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),pe===!0&&z.cameras.push(Ae)}let he=i.enabledFeatures;if(he&&he.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&b){h=n.getBinding();let Ce=h.getDepthInformation(Q[0]);Ce&&Ce.isValid&&Ce.texture&&m.init(Ce,i.renderState)}if(he&&he.includes("camera-access")&&b){e.state.unbindTexture(),h=n.getBinding();for(let Ce=0;Ce<Q.length;Ce++){let ke=Q[Ce].camera;if(ke){let te=p[ke];te||(te=new ma,p[ke]=te);let Ae=h.getCameraImage(ke);te.sourceTexture=Ae}}}}for(let Q=0;Q<M.length;Q++){let pe=S[Q],he=M[Q];pe!==null&&he!==void 0&&he.update(pe,ce,c||a)}j&&j(J,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),g=null}let xe=new Ef;xe.setAnimationLoop(ee),this.setAnimationLoop=function(J){j=J},this.dispose=function(){}}},sv=new Xe,Ff=new mt;Ff.set(-1,0,0,0,1,0,0,0,1);function rv(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,pu(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,x,y,_){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),b(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,x,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===yn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===yn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=e.get(p),y=x.envMap,_=x.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(sv.makeRotationFromEuler(_)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Ff),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,x){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===yn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function b(m,p){let x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function av(s,e,t,n){let i={},r={};function a(x,y){let _=y.program;n.uniformBlockBinding(x,_,i[x.id])}function o(x,y){let _=i[x.id];_===void 0&&(g(x),_=l(x),i[x.id]=_,x.addEventListener("dispose",m));let M=y.program;n.updateUBOMapping(x,M);let S=e.render.frame;r[x.id]!==S&&(c(x),r[x.id]=S)}function l(x){let y=s.createBuffer(),_=x.__size,M=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,_,M),s.bindBuffer(s.UNIFORM_BUFFER,null),y}function c(x){let y=i[x.id],_=x.uniforms,M=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let S=0,v=_.length;S<v;S++){let E=_[S];if(Array.isArray(E))for(let F=0,P=E.length;F<P;F++)u(E[F],S,F,M);else u(E,S,0,M)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(x,y,_,M){if(f(x,y,_,M)===!0){let S=x.__offset,v=x.value;if(Array.isArray(v)){let E=0;for(let F=0;F<v.length;F++){let P=v[F],C=b(P,!0);h(P,x.__data,E),E+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,x.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,x.__data)}}function h(x,y,_){typeof x=="number"||typeof x=="boolean"?y[_]=x:x.isMatrix3?(y[_]=x.elements[0],y[_+1]=x.elements[1],y[_+2]=x.elements[2],y[_+3]=0,y[_+4]=x.elements[3],y[_+5]=x.elements[4],y[_+6]=x.elements[5],y[_+7]=0,y[_+8]=x.elements[6],y[_+9]=x.elements[7],y[_+10]=x.elements[8],y[_+11]=0):ArrayBuffer.isView(x)?y.set(x.subarray(0,y.length-_),_):x.toArray(y,_)}function f(x,y,_,M){let S=x.value,v=y+"_"+_;if(Array.isArray(S)){M[v]===void 0&&(M[v]=[]);let E=M[v],F=!1;for(let P=0;P<S.length;P++)d(S[P],E,P)===!0&&(F=!0);return F}return d(S,M,v)}function d(x,y,_){if(y[_]===void 0)return typeof x=="number"||typeof x=="boolean"?y[_]=x:ArrayBuffer.isView(x)?y[_]=x.slice():y[_]=x.clone(),!0;{let M=y[_];if(typeof x=="number"||typeof x=="boolean"){if(M!==x)return y[_]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(M.equals(x)===!1)return M.copy(x),!0}}return!1}function g(x){let y=x.uniforms,_=0,M=16;for(let v=0,E=y.length;v<E;v++){let F=Array.isArray(y[v])?y[v]:[y[v]];for(let P=0,C=F.length;P<C;P++){let I=F[P],z=Array.isArray(I.value)?I.value:[I.value],N=Array.isArray(y[v])||Array.isArray(I.value),A=_;for(let D=0,W=z.length;D<W;D++){let k=z[D],H=b(k,N),j=_%M,ee=j%H.boundary,xe=j+ee;_+=ee,xe!==0&&M-xe<H.storage&&(_+=M-xe),D===0&&(A=_),_+=H.storage}let B=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new B((_-A)/Float32Array.BYTES_PER_ELEMENT),I.__offset=A}}let S=_%M;return S>0&&(_+=M-S),x.__size=_,x.__cache={},this}function b(x,y){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=16,_.storage=48):x.isMatrix4?(_.boundary=16,_.storage=64):x.isTexture?ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(_.boundary=16,_.storage=x.byteLength):ot("WebGLRenderer: Unsupported uniform value type.",x),y===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(x){let y=x.target;y.removeEventListener("dispose",m),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function p(){for(let x in i)s.deleteBuffer(i[x]);i={},r={}}return{bind:a,update:o,dispose:p}}var ov=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Pi=null;function cv(){return Pi===null&&(Pi=new Mr(ov,16,16,gs,ln),Pi.name="DFG_LUT",Pi.minFilter=en,Pi.magFilter=en,Pi.wrapS=$n,Pi.wrapT=$n,Pi.generateMipmaps=!1,Pi.needsUpdate=!0),Pi}var Dc=class{constructor(e={}){let{canvas:t=Jd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Bn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let b=d,m=new Set([Zo,Yo,Jo]),p=new Set([Bn,jn,Lr,js,Xo,jo]),x=new Uint32Array(4),y=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},M=null,S=null,v=[],E=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,C=!1,I=null,z=null,N=null,A=null;this._outputColorSpace=Yt;let B=0,D=0,W=null,k=-1,H=null,j=new yt,ee=new yt,xe=null,J=new ze(0),ce=0,Q=t.width,pe=t.height,he=1,we=null,Je=null,Ce=new yt(0,0,Q,pe),ke=new yt(0,0,Q,pe),te=!1,Ae=new ei,Ke=new Ao,He=!1,Te=!1,Fe=new Xe,ct=new U,nt=new yt,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Dt=!1;function Ht(){return W===null?he:1}let G=n;function vt(T,V){return t.getContext(T,V)}let ft,ht,ye,Rt,ne,Ue,L,w,Y,ve,de,Re,Ee,le,ue,Me,O,ae,oe,Pe,X,re,be;try{let T={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",De,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",R,!1),G===null){let V="webgl2";if(G=vt(V,T),G===null)throw vt(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ve()}catch(T){throw t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",R,!1),pt("WebGLRenderer: "+T.message),T}function Ve(){ft=new vx(G),ft.init(),X=new tv(G,ft),ht=new cx(G,ft,e,X),ye=new Qb(G,ft),ht.reversedDepthBuffer&&f&&ye.buffers.depth.setReversed(!0),z=G.createFramebuffer(),N=G.createFramebuffer(),A=G.createFramebuffer(),Rt=new Mx(G),ne=new kb,Ue=new ev(G,ft,ye,ne,ht,X,Rt),L=new bx(P),w=new wm(G),re=new ax(G,w),Y=new _x(G,w,Rt,re),ve=new wx(G,Y,w,re,Rt),ae=new Sx(G,ht,Ue),ue=new lx(ne),de=new Bb(P,L,ft,ht,re,ue),Re=new rv(P,ne),Ee=new Hb,le=new jb(ft),O=new rx(P,L,ye,ve,g,l),Me=new $b(P,ve,ht),be=new av(G,Rt,ht,ye),oe=new ox(G,ft,Rt),Pe=new yx(G,ft,Rt),Rt.programs=de.programs,P.capabilities=ht,P.extensions=ft,P.properties=ne,P.renderLists=Ee,P.shadowMap=Me,P.state=ye,P.info=Rt}b!==Bn&&(F=new Tx(b,t.width,t.height,o,i,r));let me=new Au(P,G);this.xr=me,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let T=ft.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ft.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(T){T!==void 0&&(he=T,this.setSize(Q,pe,!1))},this.getSize=function(T){return T.set(Q,pe)},this.setSize=function(T,V,ie=!0){if(me.isPresenting){ot("WebGLRenderer: Can't change size while VR device is presenting.");return}Q=T,pe=V,t.width=Math.floor(T*he),t.height=Math.floor(V*he),ie===!0&&(t.style.width=T+"px",t.style.height=V+"px"),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,T,V)},this.getDrawingBufferSize=function(T){return T.set(Q*he,pe*he).floor()},this.setDrawingBufferSize=function(T,V,ie){Q=T,pe=V,he=ie,t.width=Math.floor(T*ie),t.height=Math.floor(V*ie),this.setViewport(0,0,T,V)},this.setEffects=function(T){if(b===Bn){pt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let V=0;V<T.length;V++)if(T[V].isOutputPass===!0){ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(j)},this.getViewport=function(T){return T.copy(Ce)},this.setViewport=function(T,V,ie,Z){T.isVector4?Ce.set(T.x,T.y,T.z,T.w):Ce.set(T,V,ie,Z),ye.viewport(j.copy(Ce).multiplyScalar(Ht()).round())},this.getScissor=function(T){return T.copy(ke)},this.setScissor=function(T,V,ie,Z){T.isVector4?ke.set(T.x,T.y,T.z,T.w):ke.set(T,V,ie,Z),ye.scissor(ee.copy(ke).multiplyScalar(Ht()).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(T){ye.setScissorTest(te=T)},this.setOpaqueSort=function(T){we=T},this.setTransparentSort=function(T){Je=T},this.getClearColor=function(T){return T.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(T=!0,V=!0,ie=!0){let Z=0;if(T){let $=!1;if(W!==null){let Oe=W.texture.format;$=m.has(Oe)}if($){let Oe=W.texture.type,$e=p.has(Oe),Ne=O.getClearColor(),We=O.getClearAlpha(),it=Ne.r,bt=Ne.g,Ct=Ne.b;$e?(x[0]=it,x[1]=bt,x[2]=Ct,x[3]=We,G.clearBufferuiv(G.COLOR,0,x)):(y[0]=it,y[1]=bt,y[2]=Ct,y[3]=We,G.clearBufferiv(G.COLOR,0,y))}else Z|=G.COLOR_BUFFER_BIT}V&&(Z|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ie&&(Z|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&G.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),I=T},this.dispose=function(){t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",R,!1),O.dispose(),Ee.dispose(),le.dispose(),Ue.dispose(),ne.dispose(),L.dispose(),ve.dispose(),Y.dispose(),re.dispose(),be.dispose(),de.dispose(),me.dispose(),me.removeEventListener("sessionstart",rt),me.removeEventListener("sessionend",Be),qe.stop()};function De(T){T.preventDefault(),ia("WebGLRenderer: Context Lost."),C=!0}function Ie(){ia("WebGLRenderer: Context Restored."),C=!1;let T=Rt.autoReset,V=Me.enabled,ie=Me.autoUpdate,Z=Me.needsUpdate,$=Me.type;Ve(),Rt.autoReset=T,Me.enabled=V,Me.autoUpdate=ie,Me.needsUpdate=Z,Me.type=$}function R(T){pt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function K(T){let V=T.target;V.removeEventListener("dispose",K),se(V)}function se(T){fe(T),ne.remove(T)}function fe(T){let V=ne.get(T).programs;V!==void 0&&(V.forEach(function(ie){de.releaseProgram(ie)}),T.isShaderMaterial&&de.releaseShaderCache(T))}this.renderBufferDirect=function(T,V,ie,Z,$,Oe){V===null&&(V=ut);let $e=$.isMesh&&$.matrixWorld.determinantAffine()<0,Ne=ts(T,V,ie,Z,$);ye.setMaterial(Z,$e);let We=ie.index,it=1;if(Z.wireframe===!0){if(We=Y.getWireframeAttribute(ie),We===void 0)return;it=2}let bt=ie.drawRange,Ct=ie.attributes.position,Qe=bt.start*it,Pt=(bt.start+bt.count)*it;Oe!==null&&(Qe=Math.max(Qe,Oe.start*it),Pt=Math.min(Pt,(Oe.start+Oe.count)*it)),We!==null?(Qe=Math.max(Qe,0),Pt=Math.min(Pt,We.count)):Ct!=null&&(Qe=Math.max(Qe,0),Pt=Math.min(Pt,Ct.count));let an=Pt-Qe;if(an<0||an===1/0)return;re.setup($,Z,Ne,ie,We);let Xt,qt=oe;if(We!==null&&(Xt=w.get(We),qt=Pe,qt.setIndex(Xt)),$.isMesh)Z.wireframe===!0?(ye.setLineWidth(Z.wireframeLinewidth*Ht()),qt.setMode(G.LINES)):qt.setMode(G.TRIANGLES);else if($.isLine){let wn=Z.linewidth;wn===void 0&&(wn=1),ye.setLineWidth(wn*Ht()),$.isLineSegments?qt.setMode(G.LINES):$.isLineLoop?qt.setMode(G.LINE_LOOP):qt.setMode(G.LINE_STRIP)}else $.isPoints?qt.setMode(G.POINTS):$.isSprite&&qt.setMode(G.TRIANGLES);if($.isBatchedMesh)if(ft.get("WEBGL_multi_draw"))qt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let wn=$._multiDrawStarts,et=$._multiDrawCounts,In=$._multiDrawCount,Ft=We?w.get(We).bytesPerElement:1,Ss=ne.get(Z).currentProgram.getUniforms();for(let En=0;En<In;En++)Ss.setValue(G,"_gl_DrawID",En),qt.render(wn[En]/Ft,et[En])}else if($.isInstancedMesh)qt.renderInstances(Qe,an,$.count);else if(ie.isInstancedBufferGeometry){let wn=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,et=Math.min(ie.instanceCount,wn);qt.renderInstances(Qe,an,et)}else qt.render(Qe,an)};function _e(T,V,ie,Z){I!==null&&T.isNodeMaterial&&I.setObject(Z,T),He===!0&&ue.setState(T,ie,!1),T.transparent===!0&&T.side===Jt&&T.forceSinglePass===!1?(T.side=yn,T.needsUpdate=!0,Ot(T,V,Z),T.side=Ri,T.needsUpdate=!0,Ot(T,V,Z),T.side=Jt):Ot(T,V,Z)}this.compile=function(T,V,ie=null){ie===null&&(ie=T),I!==null&&I.renderStart(T,V,ie),S=le.get(ie),S.init(V),E.push(S),ie.traverseVisible(function($){$.isLight&&$.layers.test(V.layers)&&(S.pushLight($),$.castShadow&&S.pushShadow($))}),T!==ie&&T.traverseVisible(function($){$.isLight&&$.layers.test(V.layers)&&(S.pushLight($),$.castShadow&&S.pushShadow($))}),S.setupLights(),I!==null&&I.updateLights(S.state.lightsArray),Te=this.localClippingEnabled,He=ue.init(this.clippingPlanes,Te),He===!0&&ue.setGlobalState(this.clippingPlanes,V),I!==null&&Me.render(S.state.shadowsArray,ie,V);let Z=new Set;return T.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Oe=$.material;if(Oe)if(Array.isArray(Oe))for(let $e=0;$e<Oe.length;$e++){let Ne=Oe[$e];_e(Ne,ie,V,$),Z.add(Ne)}else _e(Oe,ie,V,$),Z.add(Oe)}),S=E.pop(),I!==null&&I.renderEnd(),Z},this.compileAsync=function(T,V,ie=null){let Z=this.compile(T,V,ie);return new Promise($=>{function Oe(){if(Z.forEach(function($e){let We=ne.get($e).currentProgram;(We===void 0||We.isReady())&&Z.delete($e)}),Z.size===0){$(T);return}setTimeout(Oe,10)}ft.get("KHR_parallel_shader_compile")!==null?Oe():setTimeout(Oe,10)})};let ge=null;function st(T){ge&&ge(T)}function rt(){qe.stop()}function Be(){qe.start()}let qe=new Ef;qe.setAnimationLoop(st),typeof self<"u"&&qe.setContext(self),this.setAnimationLoop=function(T){ge=T,me.setAnimationLoop(T),T===null?qe.stop():qe.start()},me.addEventListener("sessionstart",rt),me.addEventListener("sessionend",Be),this.render=function(T,V){if(V!==void 0&&V.isCamera!==!0){pt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;I!==null&&I.renderStart(T,V);let ie=me.enabled===!0&&me.isPresenting===!0,Z=F!==null&&(W===null||ie)&&F.begin(P,W);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(me.cameraAutoUpdate===!0&&me.updateCamera(V),V=me.getCamera()),T.isScene===!0&&T.onBeforeRender(P,T,V,W),S=le.get(T,E.length),S.init(V),S.state.textureUnits=Ue.getTextureUnits(),E.push(S),Fe.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?Ke.setFromArrayCamera(V):Ae.setFromProjectionMatrix(Fe,Qn,V.reversedDepth),Te=this.localClippingEnabled,He=ue.init(this.clippingPlanes,Te),M=Ee.get(T,v.length),M.init(),v.push(M),this.info.render.frame++,me.enabled===!0&&me.isPresenting===!0){let $e=P.xr.getDepthSensingMesh();$e!==null&&Ze($e,V,-1/0,P.sortObjects)}Ze(T,V,0,P.sortObjects),M.finish(),I!==null&&I.updateLights(S.state.lightsArray),P.sortObjects===!0&&M.sort(we,Je),Dt=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,Dt&&O.addToRenderList(M,T),this.info.autoReset===!0&&this.info.reset(),He===!0&&ue.beginShadows();let $=S.state.shadowsArray;if(Me.render($,T,V),He===!0&&ue.endShadows(),(Z&&F.hasRenderPass())===!1){let $e=M.opaque,Ne=M.transmissive;if(S.setupLights(),V.isArrayCamera){let We=V.cameras;if(Ne.length>0)for(let it=0,bt=We.length;it<bt;it++){let Ct=We[it];_t($e,Ne,T,Ct)}Dt&&O.render(T);for(let it=0,bt=We.length;it<bt;it++){let Ct=We[it];je(M,T,Ct,Ct.viewport)}}else Ne.length>0&&_t($e,Ne,T,V),Dt&&O.render(T),je(M,T,V)}W!==null&&D===0&&(Ue.updateMultisampleRenderTarget(W),Ue.updateRenderTargetMipmap(W)),Z&&F.end(P),T.isScene===!0&&T.onAfterRender(P,T,V),re.resetDefaultState(),k=-1,H=null,E.pop(),E.length>0?(S=E[E.length-1],Ue.setTextureUnits(S.state.textureUnits),He===!0&&ue.setGlobalState(P.clippingPlanes,S.state.camera)):S=null,v.pop(),v.length>0?M=v[v.length-1]:M=null,I!==null&&I.renderEnd()};function Ze(T,V,ie,Z){if(T.visible===!1)return;if(T.layers.test(V.layers)){if(T.isGroup)ie=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(V);else if(T.isLight)S.pushLight(T),T.castShadow&&S.pushShadow(T);else if(T.isSprite){let $e=V.isArrayCamera?Ke:Ae;if(!T.frustumCulled||T.intersectsFrustum($e)){Z&&nt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Fe);let Ne=ve.update(T),We=T.material;We.visible&&M.push(T,Ne,We,ie,nt.z,null,V)}}else if(T.isMesh||T.isLine||T.isPoints){let $e=V.isArrayCamera?Ke:Ae;if(!T.frustumCulled||T.intersectsFrustum($e)){let Ne=ve.update(T),We=T.material;if(Z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),nt.copy(T.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),nt.copy(Ne.boundingSphere.center)),nt.applyMatrix4(T.matrixWorld).applyMatrix4(Fe)),Array.isArray(We)){let it=Ne.groups;for(let bt=0,Ct=it.length;bt<Ct;bt++){let Qe=it[bt],Pt=We[Qe.materialIndex];Pt&&Pt.visible&&M.push(T,Ne,Pt,ie,nt.z,Qe,V)}}else We.visible&&M.push(T,Ne,We,ie,nt.z,null,V)}}}let Oe=T.children;for(let $e=0,Ne=Oe.length;$e<Ne;$e++)Ze(Oe[$e],V,ie,Z)}function je(T,V,ie,Z){let{opaque:$,transmissive:Oe,transparent:$e}=T;S.setupLightsView(ie),He===!0&&ue.setGlobalState(P.clippingPlanes,ie),Z&&ye.viewport(j.copy(Z)),$.length>0&&un($,V,ie),Oe.length>0&&un(Oe,V,ie),$e.length>0&&un($e,V,ie),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function _t(T,V,ie,Z){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Z.id]===void 0){let Qe=ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Z.id]=new cn(1,1,{generateMipmaps:!0,type:Qe?ln:Bn,minFilter:Cn,samples:Math.max(4,ht.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:St.workingColorSpace})}let Oe=S.state.transmissionRenderTarget[Z.id],$e=Z.viewport||j;Oe.setSize($e.z*P.transmissionResolutionScale,$e.w*P.transmissionResolutionScale);let Ne=P.getRenderTarget(),We=P.getActiveCubeFace(),it=P.getActiveMipmapLevel();P.setRenderTarget(Oe),P.getClearColor(J),ce=P.getClearAlpha(),ce<1&&P.setClearColor(16777215,.5),P.clear(),Dt&&O.render(ie);let bt=P.toneMapping;P.toneMapping=ti;let Ct=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),S.setupLightsView(Z),He===!0&&ue.setGlobalState(P.clippingPlanes,Z),un(T,ie,Z),Ue.updateMultisampleRenderTarget(Oe),Ue.updateRenderTargetMipmap(Oe),ft.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let Pt=0,an=V.length;Pt<an;Pt++){let Xt=V[Pt],{object:qt,geometry:wn,material:et,group:In}=Xt;if(et.side===Jt&&qt.layers.test(Z.layers)){let Ft=et.side;et.side=yn,et.needsUpdate=!0,Tt(qt,ie,Z,wn,et,In),et.side=Ft,et.needsUpdate=!0,Qe=!0}}Qe===!0&&(Ue.updateMultisampleRenderTarget(Oe),Ue.updateRenderTargetMipmap(Oe))}P.setRenderTarget(Ne,We,it),P.setClearColor(J,ce),Ct!==void 0&&(Z.viewport=Ct),P.toneMapping=bt}function un(T,V,ie){let Z=V.isScene===!0?V.overrideMaterial:null;for(let $=0,Oe=T.length;$<Oe;$++){let $e=T[$],{object:Ne,geometry:We,group:it}=$e,bt=$e.material;bt.allowOverride===!0&&Z!==null&&(bt=Z),Ne.layers.test(ie.layers)&&Tt(Ne,V,ie,We,bt,it)}}function Tt(T,V,ie,Z,$,Oe){I!==null&&$.isNodeMaterial&&I.setObject(T,$),T.onBeforeRender(P,V,ie,Z,$,Oe),T.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),$.onBeforeRender(P,V,ie,Z,T,Oe),$.transparent===!0&&$.side===Jt&&$.forceSinglePass===!1?($.side=yn,$.needsUpdate=!0,P.renderBufferDirect(ie,V,Z,$,T,Oe),$.side=Ri,$.needsUpdate=!0,P.renderBufferDirect(ie,V,Z,$,T,Oe),$.side=Jt):P.renderBufferDirect(ie,V,Z,$,T,Oe),T.onAfterRender(P,V,ie,Z,$,Oe)}function at(T){let V=0;for(let ie of T)ie.texture!==null&&V++;return V}function Ot(T,V,ie){V.isScene!==!0&&(V=ut);let Z=ne.get(T),$=S.state.lights,Oe=S.state.shadowsArray,$e=$.state.version,Ne=de.getParameters(T,$.state,Oe,V,ie,S.state.lightProbeGridArray),We=de.getProgramCacheKey(Ne),it=Z.programs;Z.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?V.environment:null,Z.fog=V.fog;let bt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;Z.envMap=L.get(T.envMap||Z.environment,bt),Z.envMapRotation=Z.environment!==null&&T.envMap===null?V.environmentRotation:T.envMapRotation,it===void 0&&(T.addEventListener("dispose",K),it=new Map,Z.programs=it,Z.programVariants=new Map);let Ct=it.get(We);if(Ct!==void 0){if(Z.currentProgram===Ct&&Z.lightsStateVersion===$e)return Un(T,Ne),Ct}else Ne.uniforms=de.getUniforms(T),I!==null&&T.isNodeMaterial&&I.build(T,ie,Ne),T.onBeforeCompile(Ne,P),Ct=de.acquireProgram(Ne,We),it.set(We,Ct),Z.uniforms=Ne.uniforms;let Qe=Z.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Qe.clippingPlanes=ue.uniform),Un(T,Ne),Z.needsLights=xt(T),Z.lightsStateVersion=$e,Z.needsLights&&(Qe.ambientLightColor.value=$.state.ambient,Qe.lightProbe.value=$.state.probe,Qe.sunLights.value=$.state.sun,Qe.sunLightShadows.value=$.state.sunShadow,Qe.directionalLights.value=$.state.directional,Qe.directionalLightShadows.value=$.state.directionalShadow,Qe.spotLights.value=$.state.spot,Qe.spotLightShadows.value=$.state.spotShadow,Qe.rectAreaLights.value=$.state.rectArea,Qe.ltc_1.value=$.state.rectAreaLTC1,Qe.ltc_2.value=$.state.rectAreaLTC2,Qe.pointLights.value=$.state.point,Qe.pointLightShadows.value=$.state.pointShadow,Qe.hemisphereLights.value=$.state.hemi,Qe.sunShadowMatrix.value=$.state.sunShadowMatrix,Qe.sunShadowCascade.value=$.state.sunShadowCascade,Qe.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Qe.spotLightMatrix.value=$.state.spotLightMatrix,Qe.spotLightMap.value=$.state.spotLightMap,Qe.pointShadowMatrix.value=$.state.pointShadowMatrix),Z.numLightProbeGrids=at(S.state.lightProbeGridArray),Z.currentProgram=Ct,Z.uniformsList=null,Ct}function hn(T,V,ie,Z,$){let Oe=ne.get(T),$e=Oe.currentProgram.id+","+Z+","+$,Ne=Oe.programVariants.get($e);return Ne===void 0?(Ne=Ot(T,V,ie),Oe.programVariants.set($e,Ne)):(Oe.currentProgram=Ne,Oe.uniformsList=null,Oe.outputColorSpace=Z,Oe.toneMapping=$),Ne}function Bt(T){if(T.uniformsList===null){let V=T.currentProgram.getUniforms();T.uniformsList=Fr.seqWithValue(V.seq,T.uniforms)}return T.uniformsList}function Un(T,V){let ie=ne.get(T);ie.outputColorSpace=V.outputColorSpace,ie.batching=V.batching,ie.batchingColor=V.batchingColor,ie.instancing=V.instancing,ie.instancingColor=V.instancingColor,ie.instancingMorph=V.instancingMorph,ie.skinning=V.skinning,ie.morphTargets=V.morphTargets,ie.morphNormals=V.morphNormals,ie.morphColors=V.morphColors,ie.morphTargetsCount=V.morphTargetsCount,ie.numClippingPlanes=V.numClippingPlanes,ie.numIntersection=V.numClipIntersection,ie.vertexAlphas=V.vertexAlphas,ie.vertexTangents=V.vertexTangents,ie.toneMapping=V.toneMapping}function ts(T,V,ie,Z,$){V.isScene!==!0&&(V=ut),Ue.resetTextureUnits();let Oe=V.fog,$e=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?V.environment:null,Ne=W===null?P.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:St.workingColorSpace,We=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,it=L.get(Z.envMap||$e,We),bt=Z.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,Ct=!!ie.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Qe=!!ie.morphAttributes.position,Pt=!!ie.morphAttributes.normal,an=!!ie.morphAttributes.color,Xt=ti;Z.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Xt=P.toneMapping);let qt=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,wn=qt!==void 0?qt.length:0,et=ne.get(Z),In=S.state.lights;if(He===!0&&(Te===!0||T!==H)){let Zt=T===H&&Z.id===k;ue.setState(Z,T,Zt)}let Ft=!1,Ss=!1;Z.version===et.__version?et.needsLights&&et.lightsStateVersion!==In.state.version||$.isBatchedMesh&&et.batching===!1||!$.isBatchedMesh&&et.batching===!0||$.isBatchedMesh&&et.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&et.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&et.instancing===!1||!$.isInstancedMesh&&et.instancing===!0||$.isSkinnedMesh&&et.skinning===!1||!$.isSkinnedMesh&&et.skinning===!0||$.isInstancedMesh&&et.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&et.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&et.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&et.instancingMorph===!1&&$.morphTexture!==null||et.envMap!==it||Z.fog===!0&&et.fog!==Oe||et.numClippingPlanes!==void 0&&(et.numClippingPlanes!==ue.numPlanes||et.numIntersection!==ue.numIntersection)||et.vertexAlphas!==bt||et.vertexTangents!==Ct||et.morphTargets!==Qe||et.morphNormals!==Pt||et.morphColors!==an||et.morphTargetsCount!==wn||et.numLightProbeGrids!==at(S.state.lightProbeGridArray)?Ft=!0:(et.outputColorSpace!==Ne||et.toneMapping!==Xt)&&(Ss=!0):(Ft=!0,et.__version=Z.version);let En=et.currentProgram;(Ft===!0||Ss===!0)&&(En=Ss===!0?hn(Z,V,$,Ne,Xt):Ot(Z,V,$),I&&Z.isNodeMaterial&&I.onUpdateProgram(Z,En,et));let Ga=!1,ns=!1,ws=!1,Lt=En.getUniforms(),bn=et.uniforms;if(ye.useProgram(En.program)&&(Ga=!0,ns=!0,ws=!0),Z.id!==k&&(k=Z.id,ns=!0),Ga||H!==T){ye.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Lt.setValue(G,"projectionMatrix",T.projectionMatrix),Lt.setValue(G,"viewMatrix",T.matrixWorldInverse);let pn=Lt.map.cameraPosition;pn!==void 0&&pn.setValue(G,ct.setFromMatrixPosition(T.matrixWorld)),ht.logarithmicDepthBuffer&&Lt.setValue(G,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Lt.setValue(G,"isOrthographic",T.isOrthographicCamera===!0),H!==T&&(H=T,ns=!0,ws=!0)}if(et.needsLights&&(In.state.sunShadowMap.length>0&&Lt.setValue(G,"sunShadowMap",In.state.sunShadowMap,Ue),In.state.directionalShadowMap.length>0&&Lt.setValue(G,"directionalShadowMap",In.state.directionalShadowMap,Ue),In.state.spotShadowMap.length>0&&Lt.setValue(G,"spotShadowMap",In.state.spotShadowMap,Ue),In.state.pointShadowMap.length>0&&Lt.setValue(G,"pointShadowMap",In.state.pointShadowMap,Ue)),$.isSkinnedMesh){Lt.setOptional(G,$,"bindMatrix"),Lt.setOptional(G,$,"bindMatrixInverse");let Zt=$.skeleton;Zt&&(Zt.boneTexture===null&&Zt.computeBoneTexture(),Lt.setValue(G,"boneTexture",Zt.boneTexture,Ue))}$.isBatchedMesh&&(Lt.setOptional(G,$,"batchingTexture"),Lt.setValue(G,"batchingTexture",$._matricesTexture,Ue),Lt.setOptional(G,$,"batchingIdTexture"),Lt.setValue(G,"batchingIdTexture",$._indirectTexture,Ue),Lt.setOptional(G,$,"batchingColorTexture"),$._colorsTexture!==null&&Lt.setValue(G,"batchingColorTexture",$._colorsTexture,Ue));let ui=ie.morphAttributes;if((ui.position!==void 0||ui.normal!==void 0||ui.color!==void 0)&&ae.update($,ie,En),(ns||et.receiveShadow!==$.receiveShadow)&&(et.receiveShadow=$.receiveShadow,Lt.setValue(G,"receiveShadow",$.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&V.environment!==null&&(bn.envMapIntensity.value=V.environmentIntensity),bn.dfgLUT!==void 0&&(bn.dfgLUT.value=cv()),ns){if(Lt.setValue(G,"toneMappingExposure",P.toneMappingExposure),et.needsLights&&Sn(bn,ws),Oe&&Z.fog===!0&&Re.refreshFogUniforms(bn,Oe),Re.refreshMaterialUniforms(bn,Z,he,pe,S.state.transmissionRenderTarget[T.id]),et.needsLights&&et.numLightProbeGrids>0){let Zt=_,pn=0;for(let Di of S.state.lightProbeGridArray)Di.texture!==null&&(Zt.textures[pn]=Di.texture,Zt.min[pn]=Di.boundingBox.min,Zt.max[pn]=Di.boundingBox.max,Zt.resolution[pn]=Di.resolution,pn++);for(let Di in Zt)Zt[Di].length=pn;bn.probesSH.value=Zt.textures,bn.probesMin.value=Zt.min,bn.probesMax.value=Zt.max,bn.probesResolution.value=Zt.resolution}Fr.upload(G,Bt(et),bn,Ue)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Fr.upload(G,Bt(et),bn,Ue),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Lt.setValue(G,"center",$.center),Lt.setValue(G,"modelViewMatrix",$.modelViewMatrix),Lt.setValue(G,"normalMatrix",$.normalMatrix),Lt.setValue(G,"modelMatrix",$.matrixWorld),Z.uniformsGroups!==void 0){let Zt=Z.uniformsGroups;for(let pn=0,Di=Zt.length;pn<Di;pn++){let wh=Zt[pn];be.update(wh,En),be.bind(wh,En)}}return En}function Sn(T,V){T.ambientLightColor.needsUpdate=V,T.lightProbe.needsUpdate=V,T.sunLights.needsUpdate=V,T.sunLightShadows.needsUpdate=V,T.directionalLights.needsUpdate=V,T.directionalLightShadows.needsUpdate=V,T.pointLights.needsUpdate=V,T.pointLightShadows.needsUpdate=V,T.spotLights.needsUpdate=V,T.spotLightShadows.needsUpdate=V,T.rectAreaLights.needsUpdate=V,T.hemisphereLights.needsUpdate=V}function xt(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(T,V,ie){let Z=ne.get(T);Z.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),ne.get(T.texture).__webglTexture=V,ne.get(T.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:ie,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,V){let ie=ne.get(T);ie.__webglFramebuffer=V,ie.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(T,V=0,ie=0){W=T,B=V,D=ie;let Z=null,$=!1,Oe=!1;if(T){let Ne=ne.get(T);if(Ne.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(G.FRAMEBUFFER,Ne.__webglFramebuffer),j.copy(T.viewport),ee.copy(T.scissor),xe=T.scissorTest,ye.viewport(j),ye.scissor(ee),ye.setScissorTest(xe),k=-1;return}else if(Ne.__webglFramebuffer===void 0)Ue.setupRenderTarget(T);else if(Ne.__hasExternalTextures)Ue.rebindTextures(T,ne.get(T.texture).__webglTexture,ne.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let bt=T.depthTexture;if(Ne.__boundDepthTexture!==bt){if(bt!==null&&ne.has(bt)&&(T.width!==bt.image.width||T.height!==bt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ue.setupDepthRenderbuffer(T)}}let We=T.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Oe=!0);let it=ne.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(it[V])?Z=it[V][ie]:Z=it[V],$=!0):T.samples>0&&Ue.useMultisampledRTT(T)===!1?Z=ne.get(T).__webglMultisampledFramebuffer:Array.isArray(it)?Z=it[ie]:Z=it,j.copy(T.viewport),ee.copy(T.scissor),xe=T.scissorTest}else j.copy(Ce).multiplyScalar(he).floor(),ee.copy(ke).multiplyScalar(he).floor(),xe=te;if(ie!==0&&(Z=z),ye.bindFramebuffer(G.FRAMEBUFFER,Z)&&ye.drawBuffers(T,Z),ye.viewport(j),ye.scissor(ee),ye.setScissorTest(xe),$){let Ne=ne.get(T.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+V,Ne.__webglTexture,ie)}else if(Oe){let Ne=V;for(let We=0;We<T.textures.length;We++){let it=ne.get(T.textures[We]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+We,it.__webglTexture,ie,Ne)}}else if(T!==null&&ie!==0){let Ne=ne.get(T.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ne.__webglTexture,ie)}k=-1};function Nt(T){let V=ne.get(T);return(V.__readFormat!==T.format||V.__readType!==T.type)&&(V.__readFormat=T.format,V.__readType=T.type,V.__formatReadable=ht.textureFormatReadable(T.format),V.__typeReadable=ht.textureTypeReadable(T.type)),V}this.readRenderTargetPixels=function(T,V,ie,Z,$,Oe,$e,Ne=0){if(!(T&&T.isWebGLRenderTarget)){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=ne.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&$e!==void 0&&(We=We[$e],Array.isArray(We)&&(We=We[0])),We){ye.bindFramebuffer(G.FRAMEBUFFER,We);try{let it=T.textures[Ne],bt=it.format,Ct=it.type;T.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Ne);let Qe=Nt(it);if(Qe.__formatReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Qe.__typeReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=T.width-Z&&ie>=0&&ie<=T.height-$&&G.readPixels(V,ie,Z,$,X.convert(bt),X.convert(Ct),Oe)}finally{let it=W!==null?ne.get(W).__webglFramebuffer:null;ye.bindFramebuffer(G.FRAMEBUFFER,it)}}},this.readRenderTargetPixelsAsync=async function(T,V,ie,Z,$,Oe,$e,Ne=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=ne.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&$e!==void 0&&(We=We[$e],Array.isArray(We)&&(We=We[0])),We)if(V>=0&&V<=T.width-Z&&ie>=0&&ie<=T.height-$){ye.bindFramebuffer(G.FRAMEBUFFER,We);let it=T.textures[Ne],bt=it.format,Ct=it.type;T.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Ne);let Qe=Nt(it);if(Qe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Qe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Pt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Pt),G.bufferData(G.PIXEL_PACK_BUFFER,Oe.byteLength,G.STREAM_READ),G.readPixels(V,ie,Z,$,X.convert(bt),X.convert(Ct),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let an=W!==null?ne.get(W).__webglFramebuffer:null;ye.bindFramebuffer(G.FRAMEBUFFER,an);let Xt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Zd(G,Xt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Pt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Oe),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(Pt),G.deleteSync(Xt),Oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,V=null,ie=0){let Z=Math.pow(2,-ie),$=Math.floor(T.image.width*Z),Oe=Math.floor(T.image.height*Z),$e=V!==null?V.x:0,Ne=V!==null?V.y:0;Ue.setTexture2D(T,0),G.copyTexSubImage2D(G.TEXTURE_2D,ie,0,0,$e,Ne,$,Oe),ye.unbindTexture()},this.copyTextureToTexture=function(T,V,ie=null,Z=null,$=0,Oe=0){let $e,Ne,We,it,bt,Ct,Qe,Pt,an,Xt=T.isCompressedTexture?T.mipmaps[Oe]:T.image;if(ie!==null)$e=ie.max.x-ie.min.x,Ne=ie.max.y-ie.min.y,We=ie.isBox3?ie.max.z-ie.min.z:1,it=ie.min.x,bt=ie.min.y,Ct=ie.isBox3?ie.min.z:0;else{let Lt=Math.pow(2,-$);$e=Math.floor(Xt.width*Lt),Ne=Math.floor(Xt.height*Lt),T.isDataArrayTexture?We=Xt.depth:T.isData3DTexture?We=Math.floor(Xt.depth*Lt):We=1,it=0,bt=0,Ct=0}Z!==null?(Qe=Z.x,Pt=Z.y,an=Z.z):(Qe=0,Pt=0,an=0);let qt=X.convert(V.format),wn=X.convert(V.type),et;V.isData3DTexture?(Ue.setTexture3D(V,0),et=G.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Ue.setTexture2DArray(V,0),et=G.TEXTURE_2D_ARRAY):(Ue.setTexture2D(V,0),et=G.TEXTURE_2D),ye.activeTexture(G.TEXTURE0),ye.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,V.flipY),ye.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),ye.pixelStorei(G.UNPACK_ALIGNMENT,V.unpackAlignment);let In=ye.getParameter(G.UNPACK_ROW_LENGTH),Ft=ye.getParameter(G.UNPACK_IMAGE_HEIGHT),Ss=ye.getParameter(G.UNPACK_SKIP_PIXELS),En=ye.getParameter(G.UNPACK_SKIP_ROWS),Ga=ye.getParameter(G.UNPACK_SKIP_IMAGES);ye.pixelStorei(G.UNPACK_ROW_LENGTH,Xt.width),ye.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Xt.height),ye.pixelStorei(G.UNPACK_SKIP_PIXELS,it),ye.pixelStorei(G.UNPACK_SKIP_ROWS,bt),ye.pixelStorei(G.UNPACK_SKIP_IMAGES,Ct);let ns=T.isDataArrayTexture||T.isData3DTexture,ws=V.isDataArrayTexture||V.isData3DTexture;if(T.isDepthTexture){let Lt=ne.get(T),bn=ne.get(V),ui=ne.get(Lt.__renderTarget),Zt=ne.get(bn.__renderTarget);ye.bindFramebuffer(G.READ_FRAMEBUFFER,ui.__webglFramebuffer),ye.bindFramebuffer(G.DRAW_FRAMEBUFFER,Zt.__webglFramebuffer);for(let pn=0;pn<We;pn++)ns&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ne.get(T).__webglTexture,$,Ct+pn),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ne.get(V).__webglTexture,Oe,an+pn)),G.blitFramebuffer(it,bt,it+$e,bt+Ne,Qe,Pt,Qe+$e,Pt+Ne,G.DEPTH_BUFFER_BIT,G.NEAREST);ye.bindFramebuffer(G.READ_FRAMEBUFFER,null),ye.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if($!==0||T.isRenderTargetTexture||ne.has(T)){let Lt=ne.get(T),bn=ne.get(V);ye.bindFramebuffer(G.READ_FRAMEBUFFER,N),ye.bindFramebuffer(G.DRAW_FRAMEBUFFER,A);for(let ui=0;ui<We;ui++)ns?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Lt.__webglTexture,$,Ct+ui):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Lt.__webglTexture,$),ws?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,bn.__webglTexture,Oe,an+ui):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,bn.__webglTexture,Oe),$!==0?G.blitFramebuffer(it,bt,it+$e,bt+Ne,Qe,Pt,Qe+$e,Pt+Ne,G.COLOR_BUFFER_BIT,G.NEAREST):ws?G.copyTexSubImage3D(et,Oe,Qe,Pt,an+ui,it,bt,$e,Ne):G.copyTexSubImage2D(et,Oe,Qe,Pt,it,bt,$e,Ne);ye.bindFramebuffer(G.READ_FRAMEBUFFER,null),ye.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else ws?T.isDataTexture||T.isData3DTexture?G.texSubImage3D(et,Oe,Qe,Pt,an,$e,Ne,We,qt,wn,Xt.data):V.isCompressedArrayTexture?G.compressedTexSubImage3D(et,Oe,Qe,Pt,an,$e,Ne,We,qt,Xt.data):G.texSubImage3D(et,Oe,Qe,Pt,an,$e,Ne,We,qt,wn,Xt):T.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Oe,Qe,Pt,$e,Ne,qt,wn,Xt.data):T.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Oe,Qe,Pt,Xt.width,Xt.height,qt,Xt.data):G.texSubImage2D(G.TEXTURE_2D,Oe,Qe,Pt,$e,Ne,qt,wn,Xt);ye.pixelStorei(G.UNPACK_ROW_LENGTH,In),ye.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ft),ye.pixelStorei(G.UNPACK_SKIP_PIXELS,Ss),ye.pixelStorei(G.UNPACK_SKIP_ROWS,En),ye.pixelStorei(G.UNPACK_SKIP_IMAGES,Ga),Oe===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&G.generateMipmap(et),ye.unbindTexture()},this.initRenderTarget=function(T){ne.get(T).__webglFramebuffer===void 0&&Ue.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ue.setTextureCube(T,0):T.isData3DTexture?Ue.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ue.setTexture2DArray(T,0):Ue.setTexture2D(T,0),ye.unbindTexture()},this.resetState=function(){B=0,D=0,W=null,ye.reset(),re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=St._getDrawingBufferColorSpace(e),t.unpackColorSpace=St._getUnpackColorSpace()}};var Uc=new Xe,Ru=new Xe,Cu=new U,Oc=new U,si=new U,Pu=[new U,new U,new U,new U],Iu=[new U,new U,new U,new U],Br=[new U,new U,new U,new U,new U,new U,new U,new U],Zi=2,lv=.1,Bc=class extends fs{constructor(){super(new Rn(-5,5,5,-5,.5,500)),this.isSunLightShadow=!0,this.mapSize.set(1024,1024),this._cameras=[],this._matrices=[],this._frustums=[],this._cascadeSplits=new Array(Zi+1).fill(0),this._cascadeData=[],this._viewportCount=Zi,this._frameExtents.set(2,1);for(let e=0;e<Zi;e++)this._cameras.push(new Rn),this._matrices.push(new Xe),this._frustums.push(new ei),this._cascadeData.push(new yt);for(;this._viewports.length<Zi;)this._viewports.push(new yt)}getCamera(e=0){return this._cameras[e]}getMatrix(e=0){return this._matrices[e]}getFrustum(e=0){return this._frustums[e]}updateMatrices(e,t){if(t===void 0)return;let n=Math.min(.25,(Math.ceil(this.radius)+1)/this.mapSize.x),i=Math.min(.25,(Math.ceil(this.radius)+1)/this.mapSize.y);for(let m=0;m<Zi;m++)this._viewports[m].set(m+n,i,1-2*n,1-2*i);let r=this.mapSize.x*(1-2*n),a=this.mapSize.y*(1-2*i),o=Math.min(r,a),l=this.camera,c=t.near,u=Math.max(c+1e-6,Math.min(l.far,t.far)),h=this._cascadeSplits;h[0]=c;for(let m=1;m<Zi;m++){let p=m/Zi,x=c+(u-c)*p,y=c>0?c*Math.pow(u/c,p):x;h[m]=(x+y)*.5}h[Zi]=u,Cu.setFromMatrixPosition(e.matrixWorld).negate().normalize(),Oc.set(0,1,0),Math.abs(Oc.dot(Cu))>.99&&Oc.set(0,0,1),Uc.lookAt(si.set(0,0,0),Cu,Oc),Ru.copy(Uc).transpose().multiply(t.matrixWorld);let f=t.reversedDepth?1:t.coordinateSystem===us?0:-1,d=t.projectionMatrixInverse,g=-1/0;for(let m=0;m<4;m++){let p=m===0||m===1?1:-1,x=m===0||m===3?1:-1,y=Pu[m].set(p,x,f).applyMatrix4(d),_=Iu[m];t.isPerspectiveCamera===!0?_.copy(y).multiplyScalar(u/c):_.set(y.x,y.y,-u),y.applyMatrix4(Ru),_.applyMatrix4(Ru),g=Math.max(g,y.z,_.z)}g+=u;let b=l.near;for(let m=0;m<Zi;m++){let p=m===0?h[0]:this._cascadeData[m-1].z,x=h[m+1],y=x-lv*(x-h[m]);this._cascadeData[m].set(m===0?-1e10:p,x,y,0);let _=(p-c)/(u-c),M=(x-c)/(u-c);si.set(0,0,0);for(let P=0;P<4;P++)Br[P*2].lerpVectors(Pu[P],Iu[P],_),Br[P*2+1].lerpVectors(Pu[P],Iu[P],M),si.add(Br[P*2]).add(Br[P*2+1]);si.multiplyScalar(1/8);let S=0,v=1/0;for(let P=0;P<8;P++)S=Math.max(S,Br[P].distanceToSquared(si)),v=Math.min(v,Br[P].z);let E=Math.sqrt(S);if(o>1){E/=1-1/o;let P=2*E/r,C=2*E/a;si.x=Math.round(si.x/P)*P,si.y=Math.round(si.y/C)*C}si.z=g+b,si.applyMatrix4(Uc);let F=this._cameras[m];F.position.copy(si),F.quaternion.setFromRotationMatrix(Uc),F.left=-E,F.right=E,F.top=E,F.bottom=-E,F.near=b,F.far=g-v+2*b,F.coordinateSystem=l.coordinateSystem,F._reversedDepth=l.reversedDepth,F.updateProjectionMatrix(),F.updateMatrixWorld(),this._updateMatrix(F,this._matrices[m],this._frustums[m],this._viewports[m])}}};var kc=class extends ds{constructor(e,t){super(e,t),this.isSunLight=!0,this.type="SunLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.shadow=new Bc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t}};function Of(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new Gt;l.morphTargetsRelative=o;let c=0;for(let u=0;u<s.length;++u){let h=s[u],f=0,d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in h.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(h.attributes[g]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in h.morphAttributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[g].length!==s[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(h.morphAttributes[g]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=h.index.count;else if(h.attributes.position!==void 0)g=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,u),c+=g}}if(t){let u=0,h=[];for(let f=0;f<s.length;++f){let d=s[f].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=s[f].attributes.position.count}l.setIndex(h)}for(let u in r){let h=Uf(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in a){let h=a[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let b=0;b<a[u].length;++b)d.push(a[u][b][f]);let g=Uf(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}}return l}function Uf(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let u=s[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new Wt(a,t,n),l=0;for(let c=0;c<s.length;++c){let u=s[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let f=0,d=u.count;f<d;f++)for(let g=0;g<t;g++){let b=u.getComponent(f,g);o.setComponent(f+h,g,b)}}else a.set(u.array,l);l+=u.count*t}return i!==void 0&&(o.gpuType=i),o}function Lu(s,e){if(e===iu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Dr||e===Ia){let t=s.getIndex();if(t===null){let r=[],a=s.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Dr)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var q=(s,e,t)=>new U(s,e,t),jt=(s,e=0,t=1)=>Math.min(t,Math.max(e,s)),tt=(s,e,t)=>s+(e-s)*t,lt=(s,e,t)=>{let n=jt((t-s)/(e-s));return n*n*(3-2*n)},Le=.6,kn={x0:346,step:26,n:9,skip:1,z:1.25,y:Le+7.4},Hf=(s,e)=>{let t=.12+.36*jt((s-400)/170)+.09*((s*.1373%1+1)%1);return lt(t,t+.22,e)},Ua=s=>()=>(s=s*16807%2147483647)/2147483647,Bf=new Float64Array(1<<22),kf=(s,e)=>{let t=Math.sin(s*127.1+e*311.7)*43758.5453;return t-Math.floor(t)},zc=(s,e)=>{let t=s+1024,n=e+1024;if(t<0||n<0||t>2047||n>2047)return kf(s,e);let i=t*2048+n;return Bf[i]||(Bf[i]=kf(s,e))},Hc=(s,e)=>{let t=Math.floor(s),n=Math.floor(e),i=s-t,r=e-n,a=i*i*(3-2*i),o=r*r*(3-2*r);return tt(tt(zc(t,n),zc(t+1,n),a),tt(zc(t,n+1),zc(t+1,n+1),a),o)},$i=(s,e)=>Hc(s,e)*.53+Hc(s*2.1+7,e*2.1+3)*.27+Hc(s*4.3+1,e*4.3+9)*.13+Hc(s*8.7+5,e*8.7+2)*.07,Yn=q(664,27,-24),Mn=q(560,0,-250),Gc=-.75,xs=s=>150+17*Math.sin(s/34)+9*Math.sin(s/13+1),Fa=[[80,-8],[92,-2],[105,5],[117,9.5],[130,11.6],[145,11.2]],Du=(s,e)=>{let t=1e9;for(let n=1;n<Fa.length;n++){let[i,r]=Fa[n-1],[a,o]=Fa[n],l=a-i,c=o-r,u=jt(((s-i)*l+(e-r)*c)/(l*l+c*c));t=Math.min(t,Math.hypot(s-i-l*u,e-r-c*u))}return t},Gf=[[-36,36,-27,25,26],[312,616,-86,38,34]],Vc=(s,e,t)=>{let[n,i,r,a]=Gf[t];return Math.max(n-s,s-i,r-e,e-a,0)};function zn(s,e){let t=Math.max(0,-e-44),n=Math.max(0,e-64),i=1.3+$i(s/75,e/75)*8*lt(20,90,Math.abs(e+4)+Math.max(0,Math.abs(s-175)<118?38:0));i+=$i(s/120+4,e/120)*tt(33,42,lt(380,560,s))*lt(0,150,t),i+=Math.pow(1-Math.abs($i(s/260+9,e/260)*2-1),1.7)*tt(68,165,lt(380,560,s))*lt(110,350,t)*(.8+.35*$i(s/46,e/46)),i+=$i(s/90,e/90+20)*11*lt(0,120,n);let r=Math.abs(s-xs(e)),a=1-lt(-90,-190,e);i=tt(i,tt(-2.7+r*.09,i,lt(11,33,r)),a),Gf.forEach((l,c)=>{i=tt(Le,i,lt(0,l[4],Vc(s,e,c)))});let o=(l,c,u)=>{let h=Math.hypot(s-l.x,e-l.z);i=tt(Math.max(i,c),i,lt(12,u,h))};return o(Yn,Yn.y,66),o(Mn,74,120),i}var Nu=q(0,1,0),zf=(s,e,t,n)=>{let i=e.clone().sub(s),r=i.length()||1e-4;return new Xe().compose(s.clone().add(e).multiplyScalar(.5),new Ut().setFromUnitVectors(Nu,i.divideScalar(r)),q(t,r,n??t))},ri=(s,e,t,n=0,i=1)=>new Xe().compose(q(s,e,t),new Ut().setFromAxisAngle(Nu,n),q(i,i,i)),uv=()=>{let e=new Fn(1,1,.13).translate(0,0,-.435),t=new Fn(.13,1,1).translate(-.5+.13/2,0,0);for(let n of[e,t])n.setIndex([...n.index.array].filter((i,r)=>r<12||r>=24));return Of([e,t])},hv=s=>new Bs((s?[[.05,0],[.09,.055],[.13,.095],[.045,.12],[.04,.16]]:[[0,0],[.05,0],[.055,.05],[.09,.055],[.128,.085],[.13,.1],[.09,.115],[.045,.12],[.04,.16],[0,.16]]).map(([e,t])=>new Ye(e,t)),s?10:16),Ys=class{constructor(e,t){let n=e,i=r=>r;this.B={angle:[i(uv()),n.acero],round:[new Ei(1,1,1,t?8:12,1,t),n.acero],plate:[new Fn(1,1,1),n.acero],disc:[hv(t),n.aislador],block:[new Fn(1,1,1),n.concreto]},this.L={}}put(e,t,n="#ffffff"){let i=(this.L[e]||={})[Math.floor(t.elements[12]/70)]||=[[],[]];i[0].push(t),i[1].push(n)}bar(e,t,n,i){this.put("angle",zf(e,t,n),i)}rod(e,t,n,i){this.put("round",zf(e,t,n),i)}box(e,t,n,i,r,a,o,l="plate"){this.put(l,new Xe().compose(q(e,t+r/2,n),new Ut,q(i,r,a)),o)}lattice(e,t,n,i,r=()=>"#ffffff",{plates:a=!0,k:o=!1}={}){let l=([c,u],h)=>q(e.x+(h===0||h===3?-u:u),e.y+c,e.z+(h<2?u:-u));for(let c=0;c<t.length-1;c++){let u=t[c],h=t[c+1],f=r((u[0]+h[0])/2);for(let d=0;d<4;d++){let g=(d+1)%4,b=l(u,d),m=l(h,d),p=l(u,g),x=l(h,g);if(this.bar(b,m,n,f),o){let y=p.clone().add(b).multiplyScalar(.5);this.bar(y,m,i,f),this.bar(y,x,i,f)}else this.bar(b,x,i,f),this.bar(p,m,i,f);if(this.bar(m,x,i,f),a){let y=Math.min(.42,n*2.1),_=x.clone().sub(m).normalize();for(let[M,S]of[[m,1],[x,-1]]){let v=M.clone().addScaledVector(_,S*y*.5);this.put("plate",new Xe().compose(v,new Ut,d%2?q(.025,y,y):q(y,y,.025)),f)}}}}}string(e,t){let n=Math.max(2,Math.round(e.distanceTo(t)/.15)),i=t.clone().sub(e),r=new Ut().setFromUnitVectors(Nu,e.clone().sub(t).normalize());for(let a=0;a<n;a++)this.put("disc",new Xe().compose(e.clone().addScaledVector(i,(a+1)/n),r,q(1,1,1)))}build(e){let t=new ze;for(let n in this.L)for(let[i,r]of Object.values(this.L[n])){let[a,o]=this.B[n],l=new gn(a,o,i.length);i.forEach((c,u)=>{l.setMatrixAt(u,c),l.setColorAt(u,t.set(r[u]))}),l.castShadow=!0,l.receiveShadow=n==="block",l.computeBoundingSphere(),e.add(l)}}};function Wc(s){let e=[],t=[],n=[],i=[],r=[],a=[];return{add:(c,u,h=2,f=.02,d=22,g=1)=>{let b=p=>{let x=p/d;return q(tt(c.x,u.x,x),tt(c.y,u.y,x)-h*4*x*(1-x),tt(c.z,u.z,x))},m=e.length/3;for(let p=0;p<=d;p++){let x=b(p),y=b(Math.min(d,p+.5)).sub(b(Math.max(0,p-.5))).normalize();for(let _ of[-1,1])e.push(x.x,x.y,x.z),t.push(y.x,y.y,y.z),n.push(_),i.push(x.x+x.y*.2),r.push(g?f:-f);if(p<d){let _=m+p*2;a.push(_,_+1,_+2,_+1,_+3,_+2)}}},build:c=>{let u=new Gt;for(let[f,d,g]of[["position",e,3],["aTan",t,3],["aSide",n,1],["aRun",i,1],["aW",r,1]])u.setAttribute(f,new At(d,g));u.setIndex(a);let h=new dt(u,new zt({uniforms:s,side:Jt,transparent:!0,depthWrite:!0,vertexShader:`attribute vec3 aTan; attribute float aSide, aRun, aW; uniform vec2 uRes; uniform float uT, uMin; varying float vK, vA, vS, vH;
        void main(){ vec4 p = projectionMatrix * modelViewMatrix * vec4( position, 1. ), q = projectionMatrix * modelViewMatrix * vec4( position + aTan * .2, 1. );
          float w = max( p.w, .05 ); vec2 d = ( q.xy / max( q.w, .05 ) - p.xy / w ) * uRes; d = length( d ) > 1e-5 ? normalize( d ) : vec2( 1., 0. );
          float f = fract( aRun / 88. - uT * .5 ); vK = aW > 0. ? pow( smoothstep( .72, .985, f ), 2.2 ) * ( 1. - smoothstep( .985, 1., f ) ) : 0.; vH = smoothstep( .95, .985, f ) * step( 0., aW );
          float px = abs( aW ) * uRes.y * projectionMatrix[1][1] / w; vA = clamp( px / uMin, .4, 1. ); px = max( px, uMin ) * ( 1. + vK * 1.1 );
          p.xy += vec2( -d.y, d.x ) * aSide * px / uRes * w; vS = aSide; gl_Position = p; }`,fragmentShader:`uniform vec3 uWire, uSky, uPulse; uniform float uPower; varying float vK, vA, vS, vH;
        void main(){ vec3 c = mix( uWire, uSky, .35 * smoothstep( -.2, 1., -vS ) ); c = mix( c, uPulse * uPower * ( .35 + vH * 1.6 ) + vec3( vH * vK * uPower * .55 ), clamp( vK * 1.4, 0., 1. ) ); gl_FragColor = vec4( c, mix( vA, 1., vK ) ); }`}));return h.frustumCulled=!1,h.renderOrder=2,c.add(h),h}}}function qc(s){let e=new Map,t=new Map,n=s.clone();return Vf(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,a=e.get(i),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Vf(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)Vf(s.children[n],e.children[n],t)}var Xc=class extends Ai{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Hu(t)}),this.register(function(t){return new Gu(t)}),this.register(function(t){return new Vu(t)}),this.register(function(t){return new $u(t)}),this.register(function(t){return new Qu(t)}),this.register(function(t){return new eh(t)}),this.register(function(t){return new qu(t)}),this.register(function(t){return new Xu(t)}),this.register(function(t){return new ju(t)}),this.register(function(t){return new Ku(t)}),this.register(function(t){return new zu(t)}),this.register(function(t){return new Ju(t)}),this.register(function(t){return new Wu(t)}),this.register(function(t){return new Zu(t)}),this.register(function(t){return new Yu(t)}),this.register(function(t){return new Bu(t)}),this.register(function(t){return new jc(t,Et.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new jc(t,Et.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new th(t)})}load(e,t,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=Ki.extractUrlBase(e);a=Ki.resolveURL(c,this.path)}else a=Ki.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Tr(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Kf){try{a[Et.KHR_BINARY_GLTF]=new nh(e)}catch(h){i&&i(h);return}r=JSON.parse(a[Et.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new lh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case Et.KHR_MATERIALS_UNLIT:a[h]=new ku;break;case Et.KHR_DRACO_MESH_COMPRESSION:a[h]=new ih(r,this.dracoLoader);break;case Et.KHR_TEXTURE_TRANSFORM:a[h]=new sh;break;case Et.KHR_MESH_QUANTIZATION:a[h]=new rh;break;default:f.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function dv(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function Qt(s,e,t){let n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Et={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Bu=class{constructor(e){this.parser=e,this.name=Et.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new ze(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Dn);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Gs(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ps(u),c.distance=h;break;case"spot":c=new Hs(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Ii(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},ku=class{constructor(){this.name=Et.KHR_MATERIALS_UNLIT}getMaterialType(){return wi}extendParams(e,t,n){let i=[];e.color=new ze(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Dn),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Yt))}return Promise.all(i)}},zu=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Hu=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ye(r,r)}return Promise.all(i)}},Gu=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},Vu=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Wu=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},qu=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_SHEEN}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new ze(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Dn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Yt)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},Xu=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},ju=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_VOLUME}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new ze().setRGB(r[0],r[1],r[2],Dn),Promise.all(i)}},Ku=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_IOR}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Ju=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new ze().setRGB(r[0],r[1],r[2],Dn),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Yt)),Promise.all(i)}},Yu=class{constructor(e){this.parser=e,this.name=Et.EXT_MATERIALS_BUMP}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},Zu=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},$u=class{constructor(e){this.parser=e,this.name=Et.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Qu=class{constructor(e){this.parser=e,this.name=Et.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},eh=class{constructor(e){this.parser=e,this.name=Et.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},jc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=i.byteOffset||0,c=i.byteLength||0,u=i.count,h=i.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,f,i.mode,i.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(d),u,h,f,i.mode,i.filter),d})})}else return null}},th=class{constructor(e){this.name=Et.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==ai.TRIANGLES&&c.mode!==ai.TRIANGLE_STRIP&&c.mode!==ai.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,d=[];for(let g of h){let b=new Xe,m=new U,p=new Ut,x=new U(1,1,1),y=new gn(g.geometry,g.material,f);for(let M=0;M<f;M++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,M),l.SCALE&&x.fromBufferAttribute(l.SCALE,M),y.setMatrixAt(M,b.compose(m,p,x));let _=null;for(let M in l)if(M==="_COLOR_0"){let S=l[M];y.instanceColor=new vn(S.array,S.itemSize,S.normalized)}else if(M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"){if(_===null){let v=y.geometry;_=new Gt,_.name=v.name;for(let E in v.attributes)_.setAttribute(E,v.attributes[E]);for(let E in v.morphAttributes)_.morphAttributes[E]=v.morphAttributes[E];v.index!==null&&_.setIndex(v.index),_.morphTargetsRelative=v.morphTargetsRelative;for(let E of v.groups)_.addGroup(E.start,E.count,E.materialIndex);v.boundingBox!==null&&(_.boundingBox=v.boundingBox.clone()),v.boundingSphere!==null&&(_.boundingSphere=v.boundingSphere.clone()),_.drawRange.start=v.drawRange.start,_.drawRange.count=v.drawRange.count,_.userData=Object.assign({},v.userData),y.geometry=_}let S=l[M];_.setAttribute(M,new vn(S.array,S.itemSize,S.normalized))}Kt.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),d.push(y)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},Kf="glTF",Oa=12,Wf={JSON:1313821514,BIN:5130562},nh=class{constructor(e){this.name=Et.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Oa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Kf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Oa,r=new DataView(e,Oa),a=0;for(;a<i;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===Wf.JSON){let c=new Uint8Array(e,Oa+a,o);this.content=n.decode(c)}else if(l===Wf.BIN){let c=Oa+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},ih=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Et.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let u in a){let h=oh[u]||u.toLowerCase();o[h]=a[u]}for(let u in e.attributes){let h=oh[u]||u.toLowerCase();if(a[u]!==void 0){let f=n.accessors[e.attributes[u]],d=kr[f.componentType];c[h]=d.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){i.decodeDracoFile(u,function(d){for(let g in d.attributes){let b=d.attributes[g],m=l[g];m!==void 0&&(b.normalized=m)}h(d)},o,c,Dn,f)})})}},sh=class{constructor(){this.name=Et.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},rh=class{constructor(){this.name=Et.KHR_MESH_QUANTIZATION}},Kc=class extends Ti{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=i-t,h=(n-t)/u,f=h*h,d=f*h,g=e*c,b=g-c,m=-2*d+3*f,p=d-f,x=1-m,y=p-f+h;for(let _=0;_!==o;_++){let M=a[b+_+o],S=a[b+_+l]*u,v=a[g+_+o],E=a[g+_]*u;r[_]=x*M+y*S+m*v+p*E}return r}},fv=new Ut,ah=class extends Kc{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return fv.fromArray(r).normalize().toArray(r),r}},ai={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},kr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},qf={9728:nn,9729:en,9984:Wo,9985:Ir,9986:Xs,9987:Cn},Xf={33071:$n,33648:pr,10497:pi},Fu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},oh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},bs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},pv={CUBICSPLINE:void 0,LINEAR:Ds,STEP:Ls},Uu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function mv(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new It({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ri})),s.DefaultMaterial}function Zs(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ii(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function gv(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;a.push(f)}if(i){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;o.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],f=c[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function xv(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function bv(s){let e,t=s.extensions&&s.extensions[Et.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ou(t.attributes):e=s.indices+":"+Ou(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Ou(s.targets[n]);return e}function Ou(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function ch(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function vv(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var _v=new Xe,lh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new dv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?(this.textureLoader=new ya(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Sa(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Tr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Zs(r,o,i),Ii(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,u]of a.children.entries())r(u,o.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Et.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(Ki.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=Fu[i.type],o=kr[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new Wt(c,a,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=Fu[i.type],c=kr[i.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,b,m;if(d&&d!==h){let p=Math.floor(f/d),x="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,y=t.cache.get(x);y||(b=new c(o,p*d,i.count*d/u),y=new vr(b,d/u),t.cache.add(x,y)),m=new _r(y,l,f%d/u,g)}else o===null?b=new c(i.count*l):b=new c(o,f,i.count*l),m=new Wt(b,l,g);if(i.sparse!==void 0){let p=Fu.SCALAR,x=kr[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,M=new x(a[1],y,i.sparse.count*p),S=new c(a[2],_,i.sparse.count*l);o!==null&&(m=new Wt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let v=0,E=M.length;v<E;v++){let F=M[v];if(m.setX(F,S[v*l]),l>=2&&m.setY(F,S[v*l+1]),l>=3&&m.setZ(F,S[v*l+2]),l>=4&&m.setW(F,S[v*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let i=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return u.magFilter=qf[f.magFilter]||en,u.minFilter=qf[f.minFilter]||Cn,u.wrapS=Xf[f.wrapS]||pi,u.wrapT=Xf[f.wrapT]||pi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==nn&&u.minFilter!==en,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let a=i.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(d,g){t.parse(f,d,g)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(f){c=!0;let d=new Blob([f],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(f){return new Promise(function(d,g){let b=d;t.isImageBitmapLoader===!0&&(b=function(m){let p=new sn(m);p.needsUpdate=!0,d(p)}),t.load(Ki.resolveURL(f,r.path),b,void 0,g)})})}let h=u.then(function(f){return c===!0&&o.revokeObjectURL(l),Ii(f,a),f.userData.mimeType=a.mimeType||vv(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Et.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Et.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[Et.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new wr,Nn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Sr,Nn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return It}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[Et.KHR_MATERIALS_UNLIT]){let h=i[Et.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),c.push(h.extendParams(o,r,t))}else{let h=r.pbrMetallicRoughness||{};if(o.color=new ze(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],Dn),o.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,Yt)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Jt);let u=r.alphaMode||Uu.OPAQUE;if(u===Uu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Uu.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==wi&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Ye(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==wi&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==wi){let h=r.emissiveFactor;o.emissive=new ze().setRGB(h[0],h[1],h[2],Dn)}return r.emissiveTexture!==void 0&&a!==wi&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Yt)),Promise.all(c).then(function(){let h=new a(o);return r.name&&(h.name=r.name),Ii(h,r),t.associations.set(h,{materials:e}),r.extensions&&Zs(i,h,r),h})}createUniqueName(e){let t=Vt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[Et.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return jf(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],u=bv(c),h=i[u];if(h)a.push(h.promise);else{let f;c.extensions&&c.extensions[Et.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=jf(new Gt,c,t),c.mode===ai.TRIANGLE_STRIP?f=f.then(d=>Lu(d,Ia)):c.mode===ai.TRIANGLE_FAN&&(f=f.then(d=>Lu(d,Dr))),i[u]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let u=a[l].material===void 0?mv(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let d=0,g=u.length;d<g;d++){let b=u[d],m=a[d],p,x=c[d];if(m.mode===ai.TRIANGLES||m.mode===ai.TRIANGLE_STRIP||m.mode===ai.TRIANGLE_FAN||m.mode===void 0){let y=r.isSkinnedMesh===!0,_=b.hasAttribute("skinIndex")&&b.hasAttribute("skinWeight");y&&_===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=y&&_?new ca(b,x):new dt(b,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(m.mode===ai.LINES)p=new ua(b,x);else if(m.mode===ai.LINE_STRIP)p=new Us(b,x);else if(m.mode===ai.LINE_LOOP)p=new ha(b,x);else if(m.mode===ai.POINTS)p=new da(b,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&xv(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Ii(p,r),m.extensions&&Zs(i,p,m),t.assignFinalMaterial(p),h.push(p)}for(let d=0,g=h.length;d<g;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&Zs(i,h[0],r),h[0];let f=new wt;r.extensions&&Zs(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=h.length;d<g;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new $t(Nr.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Rn(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ii(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,o=[],l=[];for(let c=0,u=a.length;c<u;c++){let h=a[c];if(h){o.push(h);let f=new Xe;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new la(o,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let h=0,f=i.channels.length;h<f;h++){let d=i.channels[h],g=i.samplers[d.sampler],b=d.target,m=b.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,x=i.parameters!==void 0?i.parameters[g.output]:g.output;b.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",x)),c.push(g),u.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],g=h[2],b=h[3],m=h[4],p=[];for(let y=0,_=f.length;y<_;y++){let M=f[y],S=d[y],v=g[y],E=b[y],F=m[y];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let P=n._createAnimationTracks(M,S,v,E,F);if(P)for(let C=0;C<P.length;C++)p.push(P[C])}let x=new zs(r,void 0,p);return Ii(x,i),x})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let c=0,u=o.length;c<u;c++)a.push(n.getDependency("node",o[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,_v)});for(let d=0,g=h.length;d<g;d++)u.add(h[d]);if(u.userData.pivot!==void 0&&h.length>0){let d=u.userData.pivot,g=h[0];u.pivot=new U().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],g.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(r.isBone===!0?u=new yr:c.length>1?u=new wt:c.length===1?u=c[0]:u=new Kt,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=a),Ii(u,r),r.extensions&&Zs(n,u,r),r.matrix!==void 0){let h=new Xe;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let h=i.associations.get(u);i.associations.set(u,{...h})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new wt;n.name&&(r.name=i.createUniqueName(n.name)),Ii(r,n),n.extensions&&Zs(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++){let f=l[u];f.parent!==null?r.add(qc(f)):r.add(f)}let c=u=>{let h=new Map;for(let[f,d]of i.associations)(f instanceof Nn||f instanceof sn)&&h.set(f,d);return u.traverse(f=>{let d=i.associations.get(f);d!=null&&h.set(f,d)}),h};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}bs[r.path]===bs.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let u;switch(bs[r.path]){case bs.weights:u=qi;break;case bs.rotation:u=Xi;break;case bs.translation:case bs.scale:u=hs;break;default:n.itemSize===1?u=qi:u=hs;break}let h=i.interpolation!==void 0?pv[i.interpolation]:Ds,f=this._getArrayFromAccessor(n);for(let d=0,g=l.length;d<g;d++){let b=new u(l[d]+"."+bs[r.path],t.array,f,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(b),a.push(b)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=ch(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Xi?ah:Kc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function yv(s,e,t){let n=e.attributes,i=new Xn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new U(l[0],l[1],l[2]),new U(c[0],c[1],c[2])),o.normalized){let u=ch(kr[o.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new U,l=new U;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let b=ch(kr[f.componentType]);l.multiplyScalar(b)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;let a=new rn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function jf(s,e,t){let n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){s.setAttribute(o,l)})}for(let a in n){let o=oh[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return St.workingColorSpace!==Dn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${St.workingColorSpace}" not supported.`),Ii(s,e),yv(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?gv(s,e.targets,t):s})}var zr=(function(){var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?o(e):o(s),r,a=WebAssembly.instantiate(i,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var x=new Uint8Array(p.length),y=0;y<p.length;++y){var _=p.charCodeAt(y);x[y]=_>96?_-97:_>64?_-39:_+4}for(var M=0,y=0;y<p.length;++y)x[M++]=x[y]<60?n[x[y]]:(x[y]-60)*64+x[++y];return x.buffer.slice(0,M)}function l(p,x,y,_,M,S,v){var E=p.exports.sbrk,F=_+3&-4,P=E(F*M),C=E(S.length),I=new Uint8Array(p.exports.memory.buffer);I.set(S,C);var z=x(P,_,M,C,S.length);if(z==0&&v&&v(P,F,M),y.set(I.subarray(P,P+_*M)),E(P-E(0)),z!=0)throw new Error("Malformed buffer data: "+z)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],f=0;function d(p){var x={object:new Worker(p),pending:0,requests:{}};return x.object.onmessage=function(y){var _=y.data;x.pending-=_.count,x.requests[_.id][_.action](_.value),delete x.requests[_.id]},x}function g(p){for(var x="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+l.toString()+m.toString(),y=new Blob([x],{type:"text/javascript"}),_=URL.createObjectURL(y),M=h.length;M<p;++M)h[M]=d(_);for(var M=p;M<h.length;++M)h[M].object.postMessage({});h.length=p,URL.revokeObjectURL(_)}function b(p,x,y,_,M){for(var S=h[0],v=1;v<h.length;++v)h[v].pending<S.pending&&(S=h[v]);return new Promise(function(E,F){var P=new Uint8Array(y),C=++f;S.pending+=p,S.requests[C]={resolve:E,reject:F},S.object.postMessage({id:C,count:p,size:x,source:P,mode:_,filter:M},[P.buffer])})}function m(p){var x=p.data;self.ready.then(function(y){if(!x.id)return self.close();try{var _=new Uint8Array(x.count*x.size);l(y,y.exports[x.mode],_,x.count,x.size,x.source,y.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:_},[_.buffer])}catch(M){self.postMessage({id:x.id,count:x.count,action:"reject",value:M})}})}return{ready:a,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,x,y,_,M){l(r,r.exports.meshopt_decodeVertexBuffer,p,x,y,_,r.exports[c[M]])},decodeIndexBuffer:function(p,x,y,_){l(r,r.exports.meshopt_decodeIndexBuffer,p,x,y,_)},decodeIndexSequence:function(p,x,y,_){l(r,r.exports.meshopt_decodeIndexSequence,p,x,y,_)},decodeGltfBuffer:function(p,x,y,_,M,S){l(r,r.exports[u[M]],p,x,y,_,r.exports[c[S]])},decodeGltfBufferAsync:function(p,x,y,_,M){return h.length>0?b(p,x,y,u[_],c[M]):a.then(function(){var S=new Uint8Array(p*x);return l(r,r.exports[u[_]],S,p,x,y,r.exports[c[M]]),S})}}})();async function uh(s,e,t=4){for(let n=1;;n++)try{let i=await fetch(s,e);if(!i.ok)throw new Error(`${i.status} ${s}`);return await i.arrayBuffer()}catch(i){if(n===t)throw i;await new Promise(r=>setTimeout(r,350*n*n))}}async function hh(s){let e=new Uint8Array(await uh(s));return e[0]===31&&e[1]===139?new Uint8Array(await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()):e}async function Jf(s){let[e]=await Promise.all([hh(s),zr.ready]),t=new DataView(e.buffer).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(e.subarray(4,4+t))),i=4+t,r={},a=([l,c])=>e.subarray(i+l,i+l+c),o=(l,c,u,h)=>{let f=new Uint8Array(u*h);return zr.decodeVertexBuffer(f,u,h,a(c)),new l(f.buffer)};for(let l in n){let{s:c,o:u,e:h,p:f}=n[l],d=c*65535,g=new Xe().makeScale(d,d,d).setPosition(...u);r[l]=f.map(b=>{let m=b.n,p=o(Uint16Array,b.v,m,8),x=new Gt,y;if(b.c){let S=new Uint8Array(m*2);for(let v=0;v<m;v++)S[v*2]=p[v*4+3]&255,S[v*2+1]=p[v*4+3]>>8;x.setAttribute("aWin",new Wt(S,2,!0))}if(b.u)y=o(Float32Array,b.u,m,8);else{y=new Float32Array(m*2);for(let S=0;S<m;S++){let v=p[S*4]*c+u[0],E=p[S*4+1]*c+u[1],F=p[S*4+2]*c+u[2],P=p[S*4+3];y[S*2]=P?v:-F,y[S*2+1]=P===2?1+F:1-E}}x.setAttribute("position",new Wt(p,4,!0)),x.setAttribute("normal",new Wt(o(Int8Array,b.k,m,4),4,!0)),x.setAttribute("uv",new Wt(y,2));let _=m>65535,M=b.i.map(([S,...v])=>{let E=new Uint8Array(S*(_?4:2));return S&&zr.decodeIndexBuffer(E,S,_?4:2,a(v)),new Wt(new(_?Uint32Array:Uint16Array)(E.buffer),1)});return x.setIndex(M[0]),{geometry:x,matrix:g,material:b.m,levels:M}}),r[l].errors=[0,...h]}return r}function Ba(s,e,t,n,i){let r=new U,a=-1,o=0,l=()=>{if(a!==i.frame){a=i.frame,o=1/0;for(let u of e)o=Math.min(o,r.copy(u).distanceToSquared(i.eye));o=Math.max(.5,Math.sqrt(o)-t)}return o},c=u=>{let h=l();for(let f=n.length-1;f>0;f--)if(n[f]*i.focal*u/h<i.px)return f;return 0};for(let[u,h]of s){let f=d=>{u.geometry.index=h[Math.min(d,h.length-1)]};u.onBeforeRender=(d,g,b)=>f(c(b===i.mirror?i.mirrorScale:1)),u.onBeforeShadow=()=>f(l()<60?1:2)}}var Li={x0:405,w:13.2,n:12},ka=4,Jc=3,oi={state:new Float32Array(4),porch:new Float32Array((Li.n*ka+1)*4),foco:new Float32Array(Jc*12)},Hr="float townOn( float x, float lit ){ float a = .12 + .36 * clamp( ( x - 400. ) / 170., 0., 1. ) + .09 * fract( x * .1373 ); return smoothstep( a, a + .22, lit ); }",vi=s=>Number(s).toFixed(3),Yf=`uniform vec4 uTown; uniform vec4 uPorch[ ${Li.n*ka+1} ]; uniform vec4 uFoco[ ${Jc*3} ]; ${Hr}
  vec4 focus( vec3 p, int i ){ vec4 a = uFoco[ i * 3 ], b = uFoco[ i * 3 + 1 ]; if( a.w <= 0. ) return vec4( 0. ); vec3 L = a.xyz - p; float d = length( L ), w = clamp( 1. - pow( d / 80., 4. ), 0., 1. ); L /= d; return vec4( L, a.w * smoothstep( b.w, uFoco[ i * 3 + 2 ].w, -dot( L, b.xyz ) ) * w * w * pow( max( d, .5 ), -1.8 ) ); }
  bool inTown( vec3 p ){ return uTown.x > .02 && p.x > 326. && p.x < 625. && p.z > -96. && p.z < 46.; }
  vec4 streetLamp( vec3 p, int i ){ float k = floor( ( p.x - ${vi(kn.x0)} ) / ${vi(kn.step)} ) + float( i ); if( k < 0. || k > ${vi(kn.n-1)} || k == ${vi(kn.skip)} ) return vec4( 0. ); float x = ${vi(kn.x0)} + k * ${vi(kn.step)}; vec3 L = vec3( x, ${vi(kn.y)}, ${vi(kn.z)} ) - p; float d2 = dot( L, L ), w = clamp( 1. - d2 / 1100., 0., 1. ); L /= sqrt( d2 ); return vec4( L, townOn( x, uTown.x ) * uTown.y * smoothstep( .0, .42, L.y ) * w * w / ( d2 + 2. ) ); }
  vec4 porchLamp( vec3 p, int i ){ int k; if( i == 2 ) k = ${Li.n*ka}; else { int r = p.z > -21.3 ? 0 : p.z > -41.5 ? 1 : p.z > -64. ? 2 : 3, c = int( floor( ( p.x - ${vi(Li.x0+1)} ) / ${vi(Li.w)} ) ) + i; if( c < 0 || c > ${Li.n-1} ) return vec4( 0. ); k = r * ${Li.n} + c; } vec4 q = uPorch[ k ]; if( q.w < .5 ) return vec4( 0. ); vec3 L = vec3( q.x, ${vi(Le+2.5)}, q.y ) - p; float d2 = dot( L, L ), w = clamp( 1. - d2 / 90., 0., 1. ); L /= sqrt( d2 ); return vec4( L, townOn( q.z + 4., uTown.x ) * uTown.z * w * w / ( d2 + .7 ) ); }
  const vec3 LAMP = vec3( 1., .76, .50 ), PORCH = vec3( 1., .66, .36 );`,Zf=Yf+` vec3 townLight( vec3 p ){ vec3 c = vec3( 0. ); if( uTown.w > .5 ) for( int i = 0; i < ${Jc}; i ++ ) c += uFoco[ i * 3 + 2 ].rgb * focus( p, i ).w * .6; if( ! inTown( p ) ) return c; for( int i = 0; i < 2; i ++ ) c += LAMP * streetLamp( p, i ).w; for( int i = 0; i < 2; i ++ ) c += PORCH * porchLamp( p, i ).w; return c; }`,Yc={uTown:{value:oi.state},uPorch:{value:oi.porch},uFoco:{value:oi.foco}};Object.assign(Jn.physical.uniforms,Yc);Object.assign(Jn.standard.uniforms,Yc);gt.lights_physical_pars_fragment+=`
`+Yf;{let s=gt.lights_fragment_begin,e=s.indexOf("#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )"),t=s.indexOf("RE_Direct( directLight,",e);e>0&&t>0&&(gt.lights_fragment_begin=s.slice(0,t)+"if ( directLight.visible ) "+s.slice(t))}gt.lights_fragment_end=`
  #ifdef RE_Direct
  { vec3 wp = cameraPosition + ( vec4( - vViewPosition, 0. ) * viewMatrix ).xyz; bool near = inTown( wp ); if( near || uTown.w > .5 ) for( int i = 0; i < ${5+Jc}; i ++ ){ vec4 q = i > 4 ? focus( wp, i - 5 ) : ! near ? vec4( 0. ) : i < 2 ? streetLamp( wp, i ) : porchLamp( wp, i - 2 ); if( q.w < .0004 ) continue;
      directLight.color = ( i > 4 ? uFoco[ ( i - 5 ) * 3 + 2 ].rgb : i < 2 ? LAMP : PORCH ) * q.w; directLight.direction = normalize( ( viewMatrix * vec4( q.xyz, 0. ) ).xyz ); directLight.visible = true; RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight ); } }
  #endif
`+gt.lights_fragment_end;var dh=new URL("../3d/",import.meta.url).href;function $f(s,e,t=()=>{}){let n=(x,y)=>uh(x,y).then(_=>createImageBitmap(new Blob([_],{type:"image/avif"}),{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"})),i=new Xc().setMeshoptDecoder(zr),r=Math.min(e.lite?4:8,s.capabilities.getMaxAnisotropy()),a=e.lite?"m/":"tex/",o={},l=[],c=[],u=0,h=0,f=x=>(h++,x.then(y=>(t(++u/h),y))),d=(x,y,_=!0)=>{let M=o[x]=new sn,S=/^(zinc|teja|asfalto|acera)_/.test(x);y&&(M.colorSpace=Yt),_&&(M.wrapS=M.wrapT=pi),M.anisotropy=r;let v=n(dh+a+x+".avif",S?{priority:"low"}:{}).then(E=>{M.image=E,M.needsUpdate=!0});S?c.push(v):l.push(f(v))},g=f(Jf(dh+"kit.bin")),b=f(hh(dh+"obreros.bin").then(x=>i.parseAsync(x.buffer,"")));for(let x of["zacate","monte","tierra","grava","concreto","repello","bloque","madera","asfalto","zinc","teja","acera"])for(let y of["d","n","a"])!(y==="a"&&["zacate","monte","tierra","grava"].includes(x))&&!(y==="n"&&x==="monte")&&d(x+"_"+y,y==="d");for(let x of["pintura_a","pintura_n","acero_a","ruido"])d(x,!1);d("acero_d",!0);for(let x of["jacaranda","arbol","mango","laurel","guanacaste","ocote"])d("p_"+x,!0,!1),d("p_"+x+"_n",!1,!1);d("p_follaje",!0,!1),d("corteza_d",!0),d("corteza_n",!1),d("nubes",!1,!1);let m=Promise.all(c),p=x=>(x.catch(()=>{}),x);return{T:o,kit:p(g),men:p(b),early:p(Promise.all(l)),late:p(m)}}async function fh(s,e,t){let n=performance.now();for(let i in e)!e[i].image||e[i].userData.up||(e[i].userData.up=!0,s.initTexture(e[i]),performance.now()-n>9&&(await t(),n=performance.now()))}var Qf=s=>{for(let e in s)s[e].source.data?.close?.()};function ep(s,e){let t=(d,g)=>{let b=d.clone();return b.repeat.set(1/g,1/g),b},n={},i=(d,g)=>n[d]=new It(g),r=(d,g,b,m={})=>{let p=t(s[g+"_a"],b);return i(d,{map:t(s[g+"_d"],b),normalMap:t(s[g+"_n"],b),roughnessMap:p,aoMap:p,roughness:1,metalness:0,...m})},a=t(s.pintura_a,1.6),o=t(s.pintura_n,.5),l=(d,g,b=.55,m={})=>i(d,{color:g,roughness:b*1.7,roughnessMap:a,normalMap:o,normalScale:new Ye(.12,.12),...m}),c=(d,g,b,m=0,p={})=>i(d,{color:g,roughness:b,metalness:m,...p});i("corteza",{map:s.corteza_d,normalMap:s.corteza_n,roughness:.95,color:new ze(1.3,1.12,.95)}),i("follaje",{map:s.p_follaje,alphaTest:.42,alphaToCoverage:!0,side:Jt,roughness:.72,envMapIntensity:.7,color:new ze(2.1,2.2,1.75)}),n.follaje.onBeforeCompile=d=>{Object.assign(d.uniforms,{uT:e.t,uSunW:e.sunDir,uSunC:e.sunCol}),d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aWin; varying vec2 vC; varying vec3 vWn; uniform float uT; uniform vec3 uSunW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vC = aWin; vWn = normal;
      #ifdef USE_INSTANCING
      vWn = normalize( mat3( instanceMatrix ) * normal ); { float a = uT * 1.5 + aWin.y * 6.28 + instanceMatrix[3].x; transformed += vec3( sin( a ), sin( a * 1.7 ) * .5, cos( a * .8 ) ) * .035 * uv.y / length( instanceMatrix[0].xyz ); }
      #endif`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
worldPosition.xyz += uSunW * 2.2;`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vC; varying vec3 vWn; uniform vec3 uSunW, uSunC;`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb *= mix( vec3( .84, .95, .9 ), vec3( 1.18, 1.06, .82 ), vC.y );`).replace("#include <normal_fragment_begin>","vec3 normal = normalize( vNormal ); vec3 nonPerturbedNormal = normal;").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
{ float back = max( dot( -normalize( vWn ), uSunW ), 0. ); reflectedLight.directDiffuse *= .5 + .5 * vC.x; reflectedLight.directDiffuse += diffuseColor.rgb * uSunC * ( .4 + .6 * vC.x ) * ( .07 + .15 * back ); reflectedLight.indirectDiffuse *= .85 + .45 * vC.x; }`)},i("carro",{color:"#ffffff",roughness:.24,metalness:.15,envMapIntensity:1.25}),i("acero",{color:"#c3c9cd",map:t(s.acero_d,.34),roughnessMap:t(s.acero_a,.34),roughness:1,metalness:.78}),l("pintura","#9ea8ab",.52),l("blanco","#e4e7e8",.45),l("amarillo","#e09a10",.4),l("azul","#0b1e66",.4),l("naranja","#c8401a",.5),l("cartel","#e8ebee",.6),c("negro","#15171b",.55,.15),c("goma","#141416",.88),c("cromo","#dfe3e6",.16,1),c("plastico","#23272d",.5),c("polimero","#77858f",.5),c("ceramica","#4a2015",.14,0,{envMapIntensity:1.3}),c("cobre","#b8693c",.38,.95),c("rojo","#a50e0e",.3),c("varilla","#6b3a22",.75,.5),c("vidrio","#0a0f14",.08),c("cortina","#d8cfb8",.9),r("concreto","concreto",2.6,{color:new ze(1.5,1.47,1.4)}),r("bloque","bloque",1.2,{color:"#cfcac0"}),r("repello","repello",2.4,{color:"#ffffff",normalScale:new Ye(.8,.8)}),r("teja","teja",2.1),r("madera","madera",1.4,{color:"#e2c4a0"}),r("zinc","zinc",1.5,{metalness:.55,color:"#dfe5ea"}),i("tierra",{map:t(s.tierra_d,2.4),normalMap:t(s.tierra_n,2.4),roughness:.96}),i("aislador",{color:"#5f8f86",roughness:.08,metalness:.05,envMapIntensity:1.6}),c("aluminio","#c4cacf",.36,.88,{envMapIntensity:1.15}),c("luz","#fff4dd",.4,0,{emissive:"#ffd9a0",emissiveIntensity:0}),n.luz.onBeforeCompile=d=>{d.uniforms.uLit=e.lit,d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
varying float vOn; uniform float uLit; `+Hr).replace("#include <begin_vertex>",`#include <begin_vertex>
      vOn = smoothstep( .3, .5, uLit );
      #ifdef USE_INSTANCING
      vOn = townOn( instanceMatrix[3].x, uLit );
      #endif`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
varying float vOn;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance *= vOn;`)},n.cristal=new _n({color:"#dfeaf5",roughness:.03,metalness:0,transparent:!0,opacity:.2,envMapIntensity:2.4,clearcoat:1,clearcoatRoughness:.03,depthWrite:!1});let u=(d,g,b)=>{let m=document.createElement("canvas");m.width=d,m.height=g,b(m.getContext("2d"));let p=new Os(m);return p.flipY=!1,p.anisotropy=8,p.colorSpace=Yt,p},h="M36 0H11C5 0 0 4 0 8V24H36V18H8.200V15.600H36V9H8.200C8.400 7.600 10.500 6.200 14 6.200H36ZM37.300 9H39.500C45 9 48 11.600 51 14.900V9H55V21H51C47.500 17.800 45 14.200 41 13.900V21H37.300ZM74.700 9H62.500C59.200 9 57 11.500 57 14V21H74.700V18H61V16.300H74.700V14H61.300C61.600 12.800 62.600 12 64 12H74.700ZM76.900 9H94.600V13C94.600 16 93 17.900 90.300 17.900L92.900 21H88.300L85.800 17.900H81.900V15H89C90.200 15 90.700 14.200 90.700 13.300V12H80.500V21H76.900ZM114 9H102C98.500 9 96 11.200 96 14V21H114V14H110V18H100.300V15C100.300 13 101.500 12 103.500 12H114ZM116 9H119.800V12C119.800 13.300 120.600 13.900 122 13.900H127.500C129 13.900 130 13.300 130 12V9H133.800V13.500C133.800 15.400 132.300 16.900 130 16.900H126.700V21H123V16.900H120C117.500 16.900 116 15.300 116 13.500ZM123 7.800H126V11H123Z";n.logo=new It({map:u(1024,192,d=>{d.scale(1024/133.8,192/24),d.fillStyle="#0b1e66",d.fill(new Path2D(h))}),transparent:!0,roughness:.5,polygonOffset:!0,polygonOffsetFactor:-2,depthWrite:!1}),n.logoB=n.logo.clone(),n.logoB.map=u(1024,192,d=>{d.scale(1024/133.8,192/24),d.fillStyle="#ffffff",d.fill(new Path2D(h))});let f=u(256,256,d=>{d.strokeStyle="#c9ced2",d.lineWidth=9;for(let g=-4;g<8;g++)d.beginPath(),d.moveTo(g*64,0),d.lineTo(g*64+256,256),d.moveTo(g*64+256,0),d.lineTo(g*64,256),d.stroke()});return f.wrapS=f.wrapT=pi,f.repeat.set(.5,.5),n.parabrisas=new It({color:"#0b1217",roughness:.05,metalness:0,envMapIntensity:1.7}),n.aviso=new It({roughness:.5,map:u(768,560,d=>{d.fillStyle="#f2b90c",d.fillRect(0,0,768,560),d.strokeStyle="#14161a",d.lineWidth=16,d.strokeRect(20,20,728,520),d.fillStyle="#14161a",d.beginPath(),d.moveTo(384,60),d.lineTo(560,340),d.lineTo(208,340),d.closePath(),d.fill(),d.fillStyle="#f2b90c",d.beginPath(),d.moveTo(384,104),d.lineTo(524,320),d.lineTo(244,320),d.closePath(),d.fill(),d.fillStyle="#14161a",d.beginPath(),d.moveTo(400,150),d.lineTo(344,236),d.lineTo(380,236),d.lineTo(362,306),d.lineTo(424,214),d.lineTo(388,214),d.closePath(),d.fill(),d.textAlign="center",d.font="700 74px Saira, sans-serif",d.fillText("PELIGRO",384,430),d.font="600 42px Saira, sans-serif",d.fillText("RIESGO EL\xC9CTRICO",384,492)})}),n.rotulo=new It({roughness:.5,transparent:!0,polygonOffset:!0,polygonOffsetFactor:-2,map:u(768,100,d=>{d.fillStyle="#ffffff",d.textAlign="center",d.font="700 74px Saira, sans-serif",d.fillText("PULPER\xCDA",384,78)})}),n.placa=new It({roughness:.4,metalness:.3,map:u(512,300,d=>{d.fillStyle="#d6dade",d.fillRect(0,0,512,300),d.strokeStyle="#0b1e66",d.lineWidth=8,d.strokeRect(12,12,488,276),d.fillStyle="#0b1e66",d.font="700 44px Saira, sans-serif",d.fillText("SERVICIO 240 V",36,78),d.font="500 34px Saira, sans-serif",d.fillText("Monof\xE1sico, 3 hilos",36,132),d.fillText("200 A, NEMA 3R",36,180),d.fillText("N.\xBA 9724-0293",36,236)})}),n.malla=new It({map:f,transparent:!0,side:Jt,roughness:.5,metalness:.6,depthWrite:!1}),n.ventana=new It({color:"#0a1016",roughness:.07,metalness:0,envMapIntensity:1.5}),n.ventana.onBeforeCompile=d=>{d.uniforms.uLit=e.lit,d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aWin; varying vec2 vWin; varying vec2 vU; varying float vOn; uniform float uLit; `+Hr).replace("#include <begin_vertex>",`#include <begin_vertex>
      vU = uv; vWin = aWin; vOn = 0.;
      #ifdef USE_INSTANCING
      { float h = fract( sin( dot( instanceMatrix[3].xz, vec2( 12.7, 41.3 ) ) ) * 4375.5 ); vWin.x = fract( aWin.x + h ); vWin.y = fract( aWin.y + h * 1.7 ); vOn = townOn( instanceMatrix[3].x, uLit - vWin.x * .16 ); }      // cada casa enciende sus cuartos uno tras otro
      #endif`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vWin; varying vec2 vU; varying float vOn;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      { float on = vOn * step( vWin.x, .66 ), gap = .12 + vWin.y * .5, x = abs( vU.x - .5 ) * 2.; float fold = .72 + .28 * sin( vU.x * 74. + vWin.y * 9. ), cur = smoothstep( gap, gap + .04, x );
        vec3 warm = mix( vec3( 1., .47, .14 ), vec3( 1., .66, .32 ), vWin.y ); warm = mix( warm, vec3( .62, .78, 1. ), step( .9, vWin.y ) ); float lamp = .45 + .9 * exp( -length( vec2( ( vU.x - .5 ) * 1.4, vU.y - .92 ) ) * 2.6 ); vec3 room = warm * lamp * ( .5 + .5 * step( .34, vU.y + .1 * sin( vU.x * 9. + vWin.y * 20. ) ) );
        totalEmissiveRadiance += mix( room * 1.5, warm * fold * lamp * .95, cur ) * on * 1.05; diffuseColor.rgb = mix( diffuseColor.rgb, vec3( .42, .4, .36 ) * fold, cur * .30 ); }`)},n}var mh="uniform sampler2D tN;",tp="smoothstep( .84, .95, dot( uSunW, vec3( -.8297, .5531, .0790 ) ) )";function np(s,e){let n=((i,r,a,o,l)=>1-lt(0,l,Math.max(i-s,s-r,a-e,e-o,0)))(562,608,-36,-2,12);for(let i of[66,123,180,237,292])n=Math.max(n,.85*(1-lt(5,15,Math.hypot(s-i,e+5))));if(n=Math.max(n,.9*(1-lt(13,20,Math.abs(s-xs(e))))*(1-lt(-100,-190,e))),s>596&&s<674&&e>-32&&e<20)for(let i of Sv)n=Math.max(n,.95*(1-lt(2.2,5.5,Math.hypot(s-i.x,e-i.z))));return n=Math.max(n,.8*(1-lt(1.6,3.4,Du(s,e)))),Math.max(n,.9*(1-lt(11,19,Math.hypot(s-Yn.x,e-Yn.z))),.5*(1-lt(0,14,Math.abs(e-7.5)-3))*lt(300,330,s)*(1-lt(606,625,s)))}var ph=(s,e)=>$i(s/52,e/52)-tt(.52,.04,lt(-46,-140,e)),Mv=s=>{let e=tt(604,Yn.x+1,s),t=tt(6,Yn.z+10,Math.pow(s,1.4))+Math.sin(s*6.3)*6;return q(e,0,t)},Sv=[...Array(21)].map((s,e)=>Mv(e/20)),Zc=q(-.84,.56,.08).normalize();async function ip(s,e,t,n){let i=new wt,r,a;{let A=t.low?7.5:t.lite?6:4,B=Math.round(1400/A),D=Math.round(780/A),W=new tn(1400,780,B,D).rotateX(-Math.PI/2).translate(680/2,0,-420/2),k=W.attributes.position,H=new Float32Array(k.count*4);for(let te=0;te<k.count;te++){te%9e3===8999&&await n();let Ae=k.getX(te),Ke=k.getZ(te);k.setY(te,zn(Ae,Ke)),H[te*4]=np(Ae,Ke),H[te*4+3]=Ke<-34?Math.max(lt(-.1,.1,ph(Ae,Ke)),lt(26,40,k.getY(te))*lt(-100,-130,Ke))*lt(-40,-62,Ke):0,H[te*4+1]=Math.max(1-lt(-1,3,Math.max(Math.abs(Ae+1)-34,Math.abs(Ke+1.5)-23.5)),1-lt(-1,3,Math.max(Math.abs(Ae-327)-15.5,Math.abs(Ke-4)-15.5)),1-lt(9,12,Math.max(Math.abs(Ae-Yn.x),Math.abs(Ke-Yn.z)))),H[te*4+2]=lt(70,190,-Ke)}W.setAttribute("aS",new Wt(H,4)),W.computeVertexNormals();let j=k.array,ee=W.attributes.normal.array,xe=B+1,J=new Float32Array(k.count),ce=Zc.x,Q=Zc.z,pe=Math.hypot(ce,Q),he=Zc.y/pe;await n();for(let te=0;te<=D;te++)for(let Ae=0;Ae<=B;Ae++){let Ke=te*xe+Ae,He=j[Ke*3+1]+1.5,Te=1;if(-600+te*A<-30)for(let ct=A*1.5;ct<260;ct*=1.16){let nt=Math.round(Ae+ce/pe*ct/A),ut=Math.round(te+Q/pe*ct/A);if(nt<0||ut<0||nt>B||ut>D||(Te=Math.min(Te,1-(j[(ut*xe+nt)*3+1]-He-he*ct)/(2+ct*.1)),Te<=0))break}let Fe=ee[Ke*3]*ce+ee[Ke*3+1]*Zc.y+ee[Ke*3+2]*Q;J[Ke]=jt(Te)*lt(-.05,.62,Fe)}W.setAttribute("aV",new Wt(J,1));let we=(te,Ae,Ke,He,Te)=>{let Fe=jt((te- -360)/A,0,B-.001),ct=jt((Ae- -600)/A,0,D-.001),nt=Math.floor(Fe),ut=Math.floor(ct),Dt=Fe-nt,Ht=ct-ut,G=(vt,ft)=>Ke[(vt*xe+ft)*He+Te];return tt(tt(G(ut,nt),G(ut,nt+1),Dt),tt(G(ut+1,nt),G(ut+1,nt+1),Dt),Ht)};r=(te,Ae)=>we(te,Ae,j,3,1),a=(te,Ae)=>we(te,Ae,J,1,0);let Je=new It({roughness:1,metalness:0});Je.onBeforeCompile=te=>{Object.assign(te.uniforms,{gD:{value:s.zacate_d},gN:{value:s.zacate_n},mD:{value:s.monte_d},tD:{value:s.tierra_d},tNn:{value:s.tierra_n},rD:{value:s.grava_d},rN:{value:s.grava_n},tN:{value:s.ruido},uSunW:e.sunDir}),te.vertexShader=te.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aS; attribute float aV; varying vec4 vS; varying vec3 vW, vNW; varying float vV;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vS = aS; vW = position; vNW = normal; vV = aV;`),te.fragmentShader=te.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vS; varying vec3 vW, vNW; varying float vV; uniform vec3 uSunW; uniform sampler2D gD, gN, mD, tD, tNn, rD, rN; ${mh} vec3 gBump; float gRough;`).replace("#include <map_fragment>",`{ vec2 p = vW.xz; float far = smoothstep( 30., 190., vViewPosition.z ); vec3 n1 = texture2D( tN, p * .0041 ).rgb, n2 = texture2D( tN, p * .031 ).rgb, n3 = texture2D( tN, p * .19 ).rgb; float br = n2.r * .6 + n3.g * .4 - .5;
          vec3 g = ${t.lite?"texture2D( gD, p * .21 ).rgb":"mix( texture2D( gD, p * .34 ).rgb, texture2D( gD, p * .071 + .3 ).rgb, .35 + .4 * far )"}; float lum = dot( g, vec3( .33 ) ); g = mix( vec3( lum ), g, .55 ) * mix( vec3( .60, .98, .28 ), vec3( 1.02, 1.12, .42 ), smoothstep( .38, .68, n1.g * .6 + n2.b * .4 ) ) * ( .78 + .5 * n2.g );
          vec3 mo = texture2D( mD, p * .021 ).rgb * vec3( .27, .50, .19 ) * ( .55 + .8 * n1.b ); g = mix( g, mo, clamp( vS.z * 1.1 + smoothstep( .72, .5, vNW.y ), 0., 1. ) * .85 );
          float d = smoothstep( .36, .62, vS.x + br * .75 ), r = smoothstep( .42, .56, vS.y + br * .35 ), rock = smoothstep( .70, .56, vNW.y + br * .25 );
          vec3 so = ${t.lite?"texture2D( tD, p * .2 ).rgb":"mix( texture2D( tD, p * .29 ).rgb, texture2D( tD, p * .063 ).rgb, .4 )"} * vec3( 1.12, 1.22, 1.05 ); so = mix( so, so * vec3( .52, .47, .44 ), smoothstep( .7, -.4, vW.y ) ); vec3 gr = ${t.lite?"texture2D( rD, p * .36 ).rgb":"mix( texture2D( rD, p * .42 ).rgb, texture2D( rD, p * .09 ).rgb, .3 )"} * vec3( .86, .87, .88 );
          vec3 c = mix( g, so, max( d, rock * .8 * ( 1. - vS.z ) ) ); c = mix( c, gr, r ); c = mix( c, vec3( .040, .072, .020 ) * ( .6 + .9 * n2.g ), vS.w * .82 ); diffuseColor.rgb = c;
          vec3 a = ${t.lite?"vec3( 0., 0., 1. )":"texture2D( gN, p * .34 ).rgb * 2. - 1."}, b = texture2D( tNn, p * .29 ).rgb * 2. - 1., e = texture2D( rN, p * .42 ).rgb * 2. - 1.; gBump = mix( mix( a, b, d ), e, r ) * ( 1. - far * .7 ); gRough = mix( .95, .86, r ); }`).replace("#include <lights_fragment_end>",`reflectedLight.directDiffuse *= mix( 1., .25 + .75 * vV, ${tp} * smoothstep( 60., 190., vViewPosition.z ) );
#include <lights_fragment_end>`).replace("#include <roughnessmap_fragment>","float roughnessFactor = gRough;").replace("#include <normal_fragment_maps>","normal = normalize( normal + ( viewMatrix * vec4( gBump.x, 0., -gBump.y, 0. ) ).xyz * .95 );")};let Ce=W.index.array,ke=Math.ceil(B/7);for(let te=0;te<B;te+=ke){let Ae=Math.min(B,te+ke),Ke=new Uint32Array((Ae-te)*D*6),He=0;for(let ut=0;ut<D;ut++){let Dt=(ut*B+te)*6;Ke.set(Ce.subarray?Ce.subarray(Dt,Dt+(Ae-te)*6):Ce.slice(Dt,Dt+(Ae-te)*6),He),He+=(Ae-te)*6}let Te=new Gt;for(let ut in W.attributes)Te.setAttribute(ut,W.attributes[ut]);Te.setIndex(new Wt(Ke,1));let Fe=-360+te*A,ct=-360+Ae*A;Te.boundingSphere=new rn(q((Fe+ct)/2,60,-420/2),Math.hypot((ct-Fe)/2,110,780/2));let nt=new dt(Te,Je);nt.receiveShadow=!0,nt.castShadow=!t.lite,nt.userData.noMirror=!0,nt.layers.enable(3),i.add(nt)}}{let C=new tn(130,380,1,1).rotateX(-Math.PI/2).translate(150,Gc,-10),I=new It({color:"#16302a",roughness:.05,metalness:0});I.onBeforeCompile=N=>{Object.assign(N.uniforms,e.mirror,{tN:{value:s.ruido},uT:e.t}),N.vertexShader=N.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW = position;`),N.fragmentShader=N.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; uniform float uT, uMirror; uniform sampler2D tMirror; uniform mat4 uMM; ${mh} vec2 rip( vec2 p ){ vec2 e = vec2( .35, 0. ); float a = 0.; vec2 g = vec2( 0. ); for( int i = 0; i < 2; i ++ ){ float f = i == 0 ? .034 : .11, s = i == 0 ? .9 : .5; vec2 o = vec2( uT * .012, uT * .02 ) * ( i == 0 ? 1. : -1.3 ); float c = texture2D( tN, p * f + o ).g; g += vec2( texture2D( tN, ( p + e.xy ) * f + o ).g - c, texture2D( tN, ( p + e.yx ) * f + o ).g - c ) * s; } return g; }`).replace("#include <normal_fragment_maps>","vec2 rp = rip( vW.xz ); normal = normalize( ( viewMatrix * vec4( -rp.x * .5, 1., -rp.y * .5, 0. ) ).xyz );").replace("#include <opaque_fragment>",`{ vec4 k = uMM * vec4( vW, 1. ); float D = length( vViewPosition ); vec2 u = k.xy / k.w + rp * vec2( .035, .11 ) * clamp( 26. / D, .15, 1. ); vec3 R = textureLod( tMirror, clamp( u, .002, .998 ), .6 ).rgb; vec3 up = normalize( ( viewMatrix * vec4( 0., 1., 0., 0. ) ).xyz ); float F = .22 + .78 * pow( 1. - clamp( dot( up, normalize( vViewPosition ) ), 0., 1. ), 3. ); outgoingLight = mix( outgoingLight, R * vec3( .90, .96, .95 ), F * uMirror ); }
#include <opaque_fragment>`)};let z=new dt(C,I);z.receiveShadow=!0,z.name="agua",e.reflective.push(z),i.add(z)}let o=(C,I,z,N,{shadow:A=!0,cheap:B=!1,sway:D=.02,tint:W="#ffffff",layer:k=0,cut:H=.5,up:j=.45}={})=>{let ee=N.length;if(!ee)return;let xe=new ms,J=new tn(1,1).translate(0,.5,0);xe.index=J.index,xe.setAttribute("position",J.attributes.position),xe.setAttribute("uv",J.attributes.uv),xe.setAttribute("normal",J.attributes.normal);let ce=new Float32Array(ee*4),Q=new Float32Array(ee*4);N.forEach(([te,Ae,Ke,He,Te,Fe,ct],nt)=>{ce.set([te,Ae,Ke,I*He],nt*4),Q.set([Te,Fe??1,ct??0,Ke<-34?a(te,Ke):1],nt*4)}),xe.setAttribute("aP",new vn(ce,4)),xe.setAttribute("aR",new vn(Q,4)),xe.instanceCount=ee;let pe={uT:e.t,uSunW:e.sunDir,uSunC:e.sunCol,tN:{value:s.ruido},tNor:{value:s[`p_${C}_n`]}},he=(te,Ae)=>te.replace("#include <common>",`#include <common>
attribute vec4 aP, aR; uniform float uT; uniform vec3 uSunW; varying vec2 vA, vB; varying float vMix, vTone, vHue, vSun; varying vec3 vRi, vFw; varying vec2 vL;`).replace("#include <begin_vertex>",`vec3 F = ${Ae?"vec3( viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2] )":"cameraPosition - aP.xyz"}; F.y = 0.; F = normalize( F + vec3( 1e-5, 0., 0. ) ); vec3 Ri = normalize( cross( vec3( 0., 1., 0. ), F ) ); vRi = Ri; vFw = F; vL = position.xy; vTone = aR.y; vHue = aR.z; vSun = mix( 1., .22 + .78 * aR.w, ${tp} );
        float w = sin( uT * 1.3 + aP.x * .7 + aP.z * .5 ) * .6 + sin( uT * 2.9 + aP.x * 1.9 ) * .4; vec3 transformed = aP.xyz + Ri * ( position.x + w * ${D.toFixed(3)} * position.y * position.y ) * aP.w + vec3( 0., position.y * aP.w, 0. );
        ${z>1?"float az = mod( ( atan( -F.z, F.x ) - aR.x ) / 1.5707963 + 8., 4. ), k0 = floor( az ), k1 = mod( k0 + 1., 4. ); vMix = smoothstep( .12, .88, az - k0 ); vA = vec2( ( mod( k0, 2. ) + uv.x ) * .5, 1. - ( floor( k0 / 2. ) + 1. - uv.y ) * .5 ); vB = vec2( ( mod( k1, 2. ) + uv.x ) * .5, 1. - ( floor( k1 / 2. ) + 1. - uv.y ) * .5 );":"vMix = 0.; vA = vB = vec2( aR.x > 3.14 ? uv.x : 1. - uv.x, uv.y );"}`),we="float nz = smoothstep( .30, .70, texture2D( tN, vL * vec2( .85, .85 ) + vTone * 7.3 ).g ), sel = smoothstep( nz - .05, nz + .05, vMix * 1.12 - .06 ); vec2 tz = vec2( textureSize( map, 0 ) ), dA = dFdx( vA * tz ), dB = dFdy( vA * tz ); float mp = max( 0., .5 * log2( max( dot( dA, dA ), dot( dB, dB ) ) ) ); vec4 pc = mix( texture2D( map, vA ), texture2D( map, vB ), sel ); pc.a = min( 1., pc.a * ( 1. + .20 * mp ) );",Je=te=>{te.castShadow=!0;let Ae=new Er({map:s["p_"+C],alphaTest:.5,side:Jt});Ae.onBeforeCompile=Ke=>{Object.assign(Ke.uniforms,pe),Ke.vertexShader=he(Ke.vertexShader,!0),Ke.fragmentShader=Ke.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vA, vB, vL; varying float vMix, vTone; uniform sampler2D tN;`).replace("#include <map_fragment>",`${we} diffuseColor *= pc;`)},te.customDepthMaterial=Ae};if(B){let te=new zt({uniforms:{...pe,...Yc,map:{value:s["p_"+C]},uAmb:e.amb,uTint:{value:new ze(...W)}},alphaToCoverage:t.msaa>0,vertexShader:he(`#include <common>
varying vec3 vTown; ${Zf}
void main(){
#include <begin_vertex>
vTown = townLight( vec3( aP.x, aP.y + position.y * aP.w, aP.z ) ); gl_Position = projectionMatrix * viewMatrix * vec4( transformed, 1. ); }`,!1),fragmentShader:`varying vec2 vA, vB; varying float vMix, vTone, vHue, vSun; varying vec3 vRi, vFw, vTown; varying vec2 vL; uniform sampler2D map, tNor, tN; uniform vec3 uSunW, uSunC, uAmb, uTint;
          void main(){ ${we} vec4 c = pc; float a = clamp( ( c.a - .42 ) / max( fwidth( c.a ), .10 ) + .5, 0., 1. ); if( a < .06 ) discard; vec3 tn = texture2D( tNor, sel < .5 ? vA : vB ).xyz * 2. - 1., n = normalize( vRi * ( tn.x * .75 + vL.x * 1.9 ) + vec3( 0., tn.y * .7 + ( vL.y - .42 ) * 1.7, 0. ) + vFw * ( tn.z * .45 + .12 ) );
            vec3 al = c.rgb * uTint * vTone * mix( vec3( .9, 1.03, .92 ), vec3( 1.14, 1.02, .66 ), vHue ); float d = max( dot( n, uSunW ), 0. ), ao = mix( .30, 1., smoothstep( .12, .80, vL.y ) ) * ( .62 + .38 * tn.z ); d = smoothstep( .02, .95, d ) * mix( .40, 1., ao ) * vSun; gl_FragColor = vec4( al * ( uSunC * ( d * .44 + .012 * vSun ) + uAmb * ao * ( .46 + .30 * n.y ) + uSunC * vSun * ao * .055 * pow( max( dot( -vFw, uSunW ), 0. ), 2. ) + vTown * ao * .30 ), a ); }`});te.map=s["p_"+C],te.alphaTest=.5;let Ae=new dt(xe,te);return Ae.frustumCulled=!1,Ae.userData.noMirror=!0,Ae.layers.enable(3),A&&Je(Ae),i.add(Ae),Ae}let Ce=new It({map:s["p_"+C],roughness:.82,metalness:0,alphaTest:H,alphaToCoverage:t.msaa>0,color:new ze(...Array.isArray(W)?W:[1,1,1]),envMapIntensity:.75});Ce.onBeforeCompile=te=>{Object.assign(te.uniforms,pe),te.vertexShader=he(te.vertexShader,!1).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
worldPosition.xyz = vec3( aP.x, aP.y + position.y * aP.w, aP.z ) + uSunW * aP.w * .42;`),te.fragmentShader=te.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vA, vB; varying float vMix, vTone, vHue, vSun; varying vec3 vRi, vFw; varying vec2 vL; uniform sampler2D tNor, tN; uniform vec3 uSunW, uSunC; float gAo;`).replace("#include <map_fragment>",`${we} diffuseColor *= pc; diffuseColor.rgb *= vTone * mix( vec3( .9, 1.03, .92 ), vec3( 1.14, 1.02, .66 ), vHue );`).replace("#include <normal_fragment_maps>",`vec3 tn = texture2D( tNor, sel < .5 ? vA : vB ).xyz * 2. - 1.; vec3 nW = normalize( vRi * ( tn.x * .8 + vL.x * 1.3 ) + vec3( 0., tn.y * .8 + ${j.toFixed(2)} * .5 + ( vL.y - .42 ) * 1.1, 0. ) + vFw * ( tn.z * .55 + .1 ) ); gAo = mix( .38, 1., smoothstep( .10, .72, vL.y ) ) * ( .66 + .34 * tn.z ); normal = normalize( ( viewMatrix * vec4( nW, 0. ) ).xyz );`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.directDiffuse += diffuseColor.rgb * uSunC * gAo * ( .035 + .26 * pow( max( dot( -vFw, uSunW ), 0. ), 2. ) ); reflectedLight.indirectDiffuse *= gAo;`)};let ke=new dt(xe,Ce);return ke.frustumCulled=!1,ke.receiveShadow=!0,ke.layers.set(k),A&&Je(ke),i.add(ke),ke},l=(C,[I,z,N])=>{if(!C.length)return;let A=[],B=[],D=[],W=Ua(3),k=C.length;for(let ce=0;ce<9;ce++){let Q=W()*6.28,pe=W()*.16,he=Math.cos(Q)*pe,we=Math.sin(Q)*pe,Je=.55+W()*.45,Ce=.1+W()*.34,ke=.01+W()*.007,te=Math.cos(Q+W()),Ae=Math.sin(Q+W()),Ke=A.length/3;[[0,1],[.5,.8],[1,0]].forEach(([He,Te])=>{let Fe=Je*He*(1-.18*He),ct=Ce*He*He;for(let nt of Te?[-1,1]:[0])A.push(he+te*ct-Ae*ke*nt*Te,Fe,we+Ae*ct+te*ke*nt*Te),B.push(He)}),D.push(Ke,Ke+1,Ke+2,Ke+1,Ke+3,Ke+2,Ke+2,Ke+3,Ke+4)}let H=new ms;H.setIndex(D),H.setAttribute("position",new At(A,3)),H.setAttribute("aH",new At(B,1)),H.setAttribute("normal",new At(A.map((ce,Q)=>Q%3===1?1:0),3));let j=new Float32Array(k*4),ee=new Float32Array(k*3);C.forEach(([ce,Q,pe,he,we,Je,Ce],ke)=>{j.set([ce,Q,pe,he*.36],ke*4),ee.set([we,Je,Ce],ke*3)}),H.setAttribute("aP",new vn(j,4)),H.setAttribute("aR",new vn(ee,3)),H.instanceCount=k;let xe=new It({roughness:.75,side:Jt,envMapIntensity:.8});xe.onBeforeCompile=ce=>{Object.assign(ce.uniforms,{uT:e.t,uSunW:e.sunDir,uSunC:e.sunCol}),ce.vertexShader=ce.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aP; attribute vec3 aR; attribute float aH; uniform float uT; varying vec3 vC; varying float vH;`).replace("#include <begin_vertex>","float c = cos( aR.x ), sn = sin( aR.x ); vec3 q = position; q.xz = mat2( c, sn, -sn, c ) * q.xz; float w = sin( uT * 1.7 + aP.x * .45 + aP.z * .6 ) * .6 + sin( uT * 3.3 + aP.x * 1.7 ) * .3; q.x += w * .10 * aH * aH; vec3 transformed = aP.xyz + q * aP.w * vec3( 1.15, 1., 1.15 ); vH = aH; vC = mix( vec3( .055, .105, .018 ), vec3( .16, .23, .045 ), aH ) * aR.y; vC = mix( vC, vC * vec3( 1.7, 1.2, .8 ), aR.z * .7 );"),ce.fragmentShader=ce.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vC; varying float vH; uniform vec3 uSunW, uSunC;`).replace("#include <map_fragment>","diffuseColor.rgb = vC;").replace("#include <normal_fragment_begin>","vec3 normal = normalize( ( viewMatrix * vec4( .0, 1., .0, 0. ) ).xyz ); vec3 nonPerturbedNormal = normal;").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.directDiffuse += diffuseColor.rgb * uSunC * .10 * vH; reflectedLight.indirectDiffuse *= .45 + .55 * vH;`)},H.boundingSphere=new rn(q(I,zn(I,z),z),N+6);let J=new dt(H,xe);J.receiveShadow=!0,J.layers.set(1),i.add(J),e.grass.push({mesh:J,x:I,z,r:N})},c=Ua(9),u=[],h=t.plants,f=(C,I)=>Vc(C,I,0)<5||C>306&&C<618&&I>-92&&I<44||Math.abs(I+5)<21&&C>20&&C<330||Math.hypot(C-Yn.x,I-Yn.z)<22||Math.hypot(C-Mn.x,I-Mn.z)<14||Math.abs(C-xs(I))<17&&I>-170||Du(C,I)<6||C>600&&C<680&&I>-26&&I<20||I>17&&C>-80&&C<330,d={jacaranda:24.83,arbol:4.68,mango:10.84,laurel:14.53,guanacaste:18.49,ocote:19.01},g={jacaranda:[.36,.6],arbol:[1.3,2.3],mango:[.78,1.2],laurel:[.7,1.08],guanacaste:[.56,.9],ocote:[.66,1.08]},b={},m=e.close=[],p=["mango","jacaranda","laurel","arbol","mango","guanacaste","jacaranda","laurel"],x=["mango","laurel","guanacaste","mango"],y=t.low?30:t.lite?34:48,_=Float32Array.from(e.path,C=>C.x),M=Float32Array.from(e.path,C=>C.z),S=(C,I,z,N,A=9)=>{let B=1e18;if(z>-110)for(let D=0;D<_.length;D++){let W=_[D]-I,k=M[D]-z,H=W*W+k*k;H<B&&(B=H)}if(B=Math.sqrt(B),!(B<A)){if(N??=tt(...g[C],c()),B<y){(!d[C]||C==="jacaranda"||C==="arbol")&&(C=x[Math.floor(c()*4)],N=tt(...g[C],c())),m.push([C,I,zn(I,z)-.12,z,c()*6.28,N]);return}(b[C]||=[]).push([I,r(I,z)-.25,z,N,c()*6.28,.74+c()*.5,c()*.55])}},v=(C,I)=>{let z=$i(C/44+11,I/44+5),N=r(C,I);return N>30&&z*.8+c()*.45+(N-30)/260>.72?"ocote":p[Math.floor((z*9+c()*3.2)*2.3)%8]};for(let C=0;C<21e3*h;C++){C%3e3===2999&&await n();let I=tt(-340,1020,c()),z=c()>.14?tt(-410,-34,Math.pow(c(),.85)):tt(-570,-400,c());f(I,z)||ph(I,z)<0||S(v(I,z),I,z)}for(let C=0,I=0;I<10500*Math.max(h,.72)&&C<6e4;C++){C%5e3===4999&&await n();let z=tt(-340,1020,c()),N=tt(-520,-110,c()),A=r(z,N);A<34||f(z,N)||(I++,(b[c()>.3?"ocote":"laurel"]||=[]).push([z,A-.5,N,tt(.42,.92,c()),c()*6.28,.7+c()*.45,c()*.4]))}for(let C=0;C<9e3*h;C++){C%3e3===2999&&await n();let I=tt(-340,1020,c()),z=tt(-400,-70,c());if(f(I,z)||ph(I,z)<.03||Math.abs(I-xs(z))<60&&z>-200)continue;let N=c()>.5?"mango":"laurel";(b[N]||=[]).push([I,r(I,z)-.9,z,tt(.26,.46,c()),c()*6.28,.55+c()*.4,c()*.4])}for(let C=0;C<1300*Math.max(h,.7);C++){let I=tt(-215,-58,c()),z=xs(I)+(c()>.5?1:-1)*tt(16,78,Math.pow(c(),.8));Math.abs(z-xs(I))<17||Math.hypot(z-Mn.x,I-Mn.z)<14||S(["laurel","mango","mango","guanacaste","laurel"][Math.floor(c()*5)],z,I,tt(.5,.95,c()))}for(let C=0;C<260*h;C++){let I=tt(-200,900,c()),z=tt(20,150,c());f(I,z)||z<60&&c()>.3||S(p[Math.floor(c()*8)],I,z)}[[-48,-20],[-52,8],[-43,-34],[44,-36],[48,27],[378,-20],[391,-34],[334,-28],[318,-44],[352,-52],[606,-44],[616,14],[104,-40],[178,-44],[186,12],[184,-20],[92,-34],[372,-12],[386,-46],[345,-40],[360,-70],[399,26],[446,27],[523,29],[556,-52],[560,-78],[622,-12]].forEach(([C,I],z)=>S(["guanacaste","mango","laurel","mango","ocote"][z%5],C,I,void 0,11)),[[405,-31],[431,-30.5],[470,-31],[509,-31],[548,-30],[418,-7.8],[457.5,-7.5],[496,-7.5],[533,-7.6]].forEach(([C,I],z)=>S(z%2?"mango":"laurel",C,I,I>-10?.42:.62,4));let E=[[148,30,34],[132,4,30],[352,8,34],[486,14,26],[574,2,34],[-40,32,40],[30,30,30],[650,-16,26]];for(let C=0;C<t.grass;C++){C%6e3===5999&&await n();let[I,z,N]=E[C%E.length],A=c()*6.28,B=N*Math.sqrt(c()),D=I+Math.cos(A)*B,W=z+Math.sin(A)*B;Vc(D,W,0)<1||D>306&&W>.8&&W<12.7||Math.abs(D-xs(W))<9||D>398&&D<566&&W<.8||Math.abs(D-484)<2.2&&Math.abs(W-13.8)<1.5||D>312&&D<343&&W>-4&&W<20||np(D,W)>.42||$i(D/6,W/6)<.4||(u[C%E.length]||=[]).push([D,zn(D,W)-.03,W,tt(1.2,2.7,c()*c()),c()*6.28,.75+c()*.6,c()*.8])}let F=C=>C[2]>-96&&!(C[0]>300&&C[2]<-84),P={jacaranda:[1.18,1.42,.95],arbol:[1.05,1.3,.9],mango:[1.5,1.62,1.3],laurel:[1.5,1.55,1.25],guanacaste:[1.55,1.6,1.2],ocote:[1.5,1.55,1.55]};for(let C in b){let I=b[C].sort((z,N)=>N[2]-z[2]);o(C,d[C],4,I.filter(F),{sway:.004,tint:P[C],cheap:t.lite}),o(C,d[C],4,I.filter(z=>!F(z)),{sway:.004,tint:P[C],cheap:!0,shadow:!1})}return E.forEach((C,I)=>l(u[I]||[],C)),i}function sp(s,e,t){let n=new wt,i=(x,y)=>{let _=x.clone();return _.repeat.set(1/y,1/y),_},r=i(s.asfalto_a,3.2),a=new It({map:i(s.asfalto_d,3.2),normalMap:i(s.asfalto_n,3.2),roughnessMap:r,aoMap:r,color:"#b9bcc0",roughness:1});a.onBeforeCompile=x=>{Object.assign(x.uniforms,e.mirror,{tN:{value:s.ruido},uWet:e.wet}),x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW = position;`),x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; uniform float uWet, uMirror; uniform sampler2D tMirror; uniform mat4 uMM; ${mh} float gP;`).replace("#include <map_fragment>",`#include <map_fragment>
{ float a = texture2D( tN, vW.xz * vec2( .021, .06 ) ).r * .62 + texture2D( tN, vW.xz * .17 ).g * .38; gP = smoothstep( .52, .72, a ) * uWet; diffuseColor.rgb *= 1. - .45 * uWet * ( .5 + .5 * gP ); diffuseColor.rgb *= .8 + .4 * texture2D( tN, vW.xz * .043 ).b; }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix( roughnessFactor, .34, uWet * .5 ); roughnessFactor = mix( roughnessFactor, .10, gP );`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
vec3 up = normalize( ( viewMatrix * vec4( 0., 1., 0., 0. ) ).xyz ); vec3 dn = normal - up; normal = normalize( mix( normal, up, gP * .94 ) );`).replace("#include <opaque_fragment>",`{ vec4 k = uMM * vec4( vW, 1. ); float near = clamp( 14. / length( vViewPosition ), .1, 1. ), lod = mix( 4.2, 1.6, gP ); vec2 u = k.xy / k.w + dn.xy * mix( .035, .004, gP ) * near, st = vec2( 0., mix( .050, .012, gP ) * near ); vec3 R = vec3( 0. ); float W = 0.; for( int i = -2; i <= 2; i ++ ){ float w = 1. - abs( float( i ) ) * .28; R += min( textureLod( tMirror, clamp( u + st * float( i ), .002, .998 ), lod ).rgb, vec3( 5. ) ) * w; W += w; } R /= W; vec3 up2 = normalize( ( viewMatrix * vec4( 0., 1., 0., 0. ) ).xyz ); float F = .03 + .97 * pow( 1. - clamp( dot( up2, normalize( vViewPosition ) ), 0., 1. ), 5. ); outgoingLight = mix( outgoingLight, R, clamp( F * 1.15, 0., .82 ) * uMirror * uWet * mix( .42, 1., gP ) ); }
#include <opaque_fragment>`)};let o=(x,y,_,M,S,v)=>{let E=new tn(y-x,M-_,Math.ceil((y-x)/8),1).rotateX(-Math.PI/2).translate((x+y)/2,S,(_+M)/2),F=E.attributes.position,P=E.attributes.uv;for(let I=0;I<F.count;I++)P.setXY(I,F.getX(I),F.getZ(I));let C=new dt(E,v);return C.receiveShadow=!0,n.add(C),C},l=o(300,612,4.3,10.7,Le+.06,a);l.name="calle",e.reflective.push(l);let c=o(396,572,-43,-37,Le+.05,a);e.reflective.push(c);let u=o(566,572,-90,4.3,Le+.045,a);e.reflective.push(u);let h=i(s.acera_a,1.8),f=new It({map:i(s.acera_d,1.8),normalMap:i(s.acera_n,1.8),roughnessMap:h,aoMap:h,color:"#d8d5ce",roughness:1});o(340,566,2.2,4.1,Le+.2,f),o(340,612,10.9,12.6,Le+.2,f);let d=new Fn(1,1,1),g=(x,y,_,M,S,v,E)=>{let F=Math.round((y-x)/3),P=new gn(d,E,F),C=new Xe;for(let I=0;I<F;I++)P.setMatrixAt(I,C.compose(q(x+(I+.5)*3,v,_),new Ut,q(2.975,S,M)));P.castShadow=P.receiveShadow=!0,n.add(P)};g(340,566,4.2,.2,.32,Le+.05,t.concreto),g(340,612,10.8,.2,.32,Le+.05,t.concreto),g(340,566,2.15,.1,.22,Le+.1,t.concreto),g(340,612,12.65,.1,.22,Le+.1,t.concreto);let b=new It({color:"#d9d6c8",roughness:.7,polygonOffset:!0,polygonOffsetFactor:-3}),m=new gn(new tn(2.6,.13).rotateX(-Math.PI/2),b,44),p=new Xe;for(let x=0;x<44;x++)m.setMatrixAt(x,p.makeTranslation(304+x*7,Le+.072,7.5));return m.receiveShadow=!0,n.add(m),n}var wv=s=>Math.atan2(Math.sin(s),Math.cos(s)),Qi=new U,vs=new U,_s=new U,ci=new U,za=new U,$c=new U,rp=new Ut,vh=new Ut,Qc=new Ut,Ev=new Xe,Tv=new Xe,gh=new Ut,xh=new U,_h=(s,e,t)=>{rp.setFromUnitVectors(e.normalize(),t.normalize()),s.getWorldQuaternion(vh).premultiply(rp),s.parent.getWorldQuaternion(Qc).invert(),s.quaternion.copy(Qc.multiply(vh)),s.updateWorldMatrix(!1,!0)},ap=(s,e,t)=>(ci.copy(e).normalize(),za.copy(t).addScaledVector(ci,-t.dot(ci)).normalize(),$c.crossVectors(ci,za),s.makeBasis(ci,za,$c));function Av(s,e){s.updateWorldMatrix(!0,!0);let t=s.getWorldQuaternion(new Ut).invert(),n=s.getWorldPosition(new U),i=d=>d.getWorldPosition(new U).sub(n).applyQuaternion(t),r=e.map(i),a=r.reduce((d,g)=>d.add(g),new U).multiplyScalar(1/r.length),o=a.clone().normalize(),l=r[0].clone().sub(r.at(-1));l.addScaledVector(o,-l.dot(o)).normalize();let c=[],u=[];e.forEach(d=>d.traverse(g=>u.push(g))),u.forEach(d=>{c.push(d.quaternion.clone()),d.rotateZ(.8)}),s.updateWorldMatrix(!0,!0);let h=new U;e.forEach((d,g)=>{let b=d;for(;b.children[0];)b=b.children[0];h.add(i(b).sub(r[g]))}),u.forEach((d,g)=>d.quaternion.copy(c[g])),s.updateWorldMatrix(!0,!0);let f=h.addScaledVector(o,-h.dot(o));return f.addScaledVector(l,-f.dot(l)).normalize(),{finger:o,palm:f,side:l,grip:o.clone().multiplyScalar(.62).addScaledVector(l,.78).normalize(),hold:a.clone().multiplyScalar(.95).addScaledVector(f,.024).addScaledVector(l,-.004)}}function Rv([s,e,t],n,{goal:i,hold:r,pole:a,finger:o,grip:l,palm:c}){gh.setFromRotationMatrix(ap(Ev,l||o,c).multiply(ap(Tv,l?n.grip:n.finger,n.palm).transpose())),xh.copy(i||r),r&&xh.sub(_s.copy(n.hold).applyQuaternion(gh)),s.getWorldPosition(Qi),e.getWorldPosition(vs),t.getWorldPosition(_s);let u=Qi.distanceTo(vs),h=vs.distanceTo(_s);ci.copy(xh).sub(Qi);let f=Math.min(ci.length(),(u+h)*.995);ci.normalize(),za.copy(a).addScaledVector(ci,-a.dot(ci)).normalize();let d=Nr.clamp((u*u+f*f-h*h)/(2*u*f),-1,1);$c.copy(Qi).addScaledVector(ci,u*d).addScaledVector(za,u*Math.sqrt(1-d*d)),_s.copy(Qi).addScaledVector(ci,f);let g=_s.clone();_h(s,vs.sub(Qi),$c.clone().sub(Qi)),e.getWorldPosition(vs),t.getWorldPosition(_s),_h(e,_s.sub(vs),g.sub(vs)),e.getWorldQuaternion(Qc).invert(),t.quaternion.copy(Qc.multiply(gh)),t.updateWorldMatrix(!1,!0)}var bh=new Map,dM=new U(0,0,1);function Cv(s){if(bh.has(s.geometry))return bh.get(s.geometry);let e=b=>{let m=s.skeleton.bones.findIndex(p=>p.name==="Bip01_"+b);return new U().setFromMatrixPosition(s.skeleton.boneInverses[m].clone().invert())},t=e("L_Foot").add(e("R_Foot")).multiplyScalar(.5),n=e("Head"),i=e("L_Hand"),r=e("R_Hand"),a=n.clone().sub(t),o=a.length();a.divideScalar(o);let l=i.clone().sub(r);l.addScaledVector(a,-l.dot(a));let c=l.length()/2;l.normalize();let u=new U().crossVectors(l,a);e("L_Toe0").sub(e("L_Foot")).dot(u)<0&&u.negate();let f=i.clone().add(r).multiplyScalar(.5),d=(b,m,p)=>new yt(b.x/m,b.y/m,b.z/m,-b.dot(p)/m),g={up:d(a,o,t),side:d(l,c,f),front:d(u,o,n),waist:e("Pelvis").sub(t).dot(a)/o+.055,elbow:Math.abs(e("L_Forearm").sub(f).dot(l))/c};return bh.set(s.geometry,g),g}function Pv(s,e){s.traverse(t=>{if(!t.isMesh)return;let n=t.material.name.split("_").pop();if(n==="helmet"||n==="tools"){t.visible=!1;return}if(n!=="body"&&!(n==="head"&&e.hair))return;let i=Cv(t),r=t.material=t.material.clone(),a=l=>({value:new ze(l)}),o=n==="head";r.onBeforeCompile=l=>{Object.assign(l.uniforms,{uUp:{value:i.up},uSide:{value:i.side},uFront:{value:i.front},uCut:{value:new Ye(i.waist,i.elbow*(e.long?3:.92))},uShirt:a(e.shirt),uPants:a(e.pants),uSkin:a(e.skin),uHair:a(e.hair||"#000"),uBand:{value:e.band||0}}),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
uniform vec4 uUp, uSide, uFront; varying vec3 vR;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vR = vec3( dot( position, uUp.xyz ) + uUp.w, abs( dot( position, uSide.xyz ) + uSide.w ), dot( position, uFront.xyz ) + uFront.w );`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vR; uniform vec2 uCut; uniform vec3 uShirt, uPants, uSkin, uHair; uniform float uBand;`).replace("#include <map_fragment>",o?`#include <map_fragment>
{ float k = clamp( smoothstep( .012, -.004, vR.z ) + smoothstep( 1.075, 1.095, vR.x ), 0., 1. ); float L = dot( diffuseColor.rgb, vec3( .3, .5, .2 ) ); diffuseColor.rgb = mix( diffuseColor.rgb, uHair * ( .35 + 1.6 * L ), k ); }`:`#include <map_fragment>
{ vec3 g = vec3( .3, .5, .2 ); float L = clamp( dot( diffuseColor.rgb, g ) / max( dot( textureLod( map, vMapUv, 5. ).rgb, g ), .01 ), .55, 1.35 ), arm = smoothstep( uCut.y - .01, uCut.y + .01, vR.y ), top = smoothstep( uCut.x - .004, uCut.x + .004, vR.x ); vec3 sh = uShirt * ( 1. - uBand * .55 * step( .5, fract( vR.x * 34. ) ) ), c = mix( uPants, sh, top ) * L; c = mix( c, uSkin * mix( 1., L, .3 ), arm * step( .3, vR.x ) ); diffuseColor.rgb = vR.x < .035 ? diffuseColor.rgb * .8 : c; }`)},r.customProgramCacheKey=()=>"vecino"+o})}function op(s,e,t={}){let n={},i={},r=[],a=1.36;s.scene.children.forEach(m=>{n[m.name]=m,m.traverse(p=>{/^Bip01/.test(p.name)&&(p.name=p.name.replace(/_[12]$/,""))})}),s.animations.forEach(m=>{let p=new Set;m.tracks.forEach(x=>x.name=x.name.replace(/_[12](?=\.\w+$)/,"")),m.tracks=m.tracks.filter(x=>!p.has(x.name)&&p.add(x.name)&&!/scale$/.test(x.name)&&!(/position$/.test(x.name)&&!/Pelvis/.test(x.name))),i[m.name]=m});{let m=i.camina.tracks.find(M=>/Pelvis\.position$/.test(M.name)),p=m.times.length,x=m.values,y=m.times[p-1]-m.times[0],_=[0,1,2].map(M=>x[(p-1)*3+M]-x[M]);x.set(Float32Array.from(x,(M,S)=>M-_[S%3]*(m.times[S/3|0]-m.times[0])/y)),a=Math.hypot(..._)*.01/y}s.scene.traverse(m=>{m.isMesh&&(m.castShadow=m.receiveShadow=!0,m.material.envMapIntensity=.9,m.material.map&&(m.material.map.anisotropy=4))});let o=({who:m="obrero",clip:p="mira",x=0,y,z:_=0,ry:M=0,s:S=1,t:v=Math.random()*9,walk:E,hold:F,parent:P=e,speed:C=1,work:I,look:z,dress:N,hat:A})=>{let B=new wt,D=qc(n[m]);B.add(D),B.position.set(x,y,_),B.rotation.y=M,B.scale.setScalar(S),P.add(B);let W=new wa(D),k=W.clipAction(i[p]);k.play(),W.setTime(v),k.timeScale=C,D.traverse(j=>{j.isMesh&&(j.frustumCulled=!1)}),N&&(Pv(D,N),D.traverse(j=>{j.isMesh&&(j.userData.noMirror=!0)})),A&&t[A]&&D.getObjectByName("Bip01_Head")?.add(t[A].make());let H={g:B,mixer:W,a:k,body:D,work:I,look:z,dress:N};if(F&&t[F]){let j=t[F];D.getObjectByName(j.bone)?.add(j.make())}return E&&(H.path=new Vi(E.map(([j,ee])=>new U(j,y,ee)),!0,"centripetal"),H.path.arcLengthDivisions=400,H.len=H.path.getLength(),H.d=v*1.2),I&&(H.arm=Object.fromEntries(["L","R"].map(j=>[j,["UpperArm","Forearm","Hand"].map(ee=>D.getObjectByName(`Bip01_${j}_${ee}`))])),H.grip=["L","R"].map(j=>[j,D.getObjectByName(`Bip01_${j}_Hand`)?.children.flatMap(ee=>{let xe=[];return ee.traverse(J=>xe.push(J)),/Finger0/.test(ee.name)?[]:xe})])),I&&(H.base=[...H.arm.L,...H.arm.R,...H.grip.flatMap(j=>j[1])].map(j=>[j,j.quaternion.clone()]),H.spine=D.getObjectByName("Bip01_Spine1"),H.base.push([H.spine,H.spine.quaternion.clone()]),H.head=D.getObjectByName("Bip01_Head"),B.updateWorldMatrix(!0,!0),H.shape=Object.fromEntries(["L","R"].map(j=>[j,Av(H.arm[j][2],[1,2,3,4].map(ee=>D.getObjectByName(`Bip01_${j}_Finger${ee}`)))])),H.ahead=new U(Math.sin(M),0,Math.cos(M)).applyQuaternion(H.head.getWorldQuaternion(new Ut).invert())),r.push(H),H},l=new rn(new U,5),c=new ei,u=new Xe,h=new U,f=new U,d=new U,g=0;return{add:o,update:(m,p)=>{g+=m,c.setFromProjectionMatrix(u.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse));for(let x of r){x.g.getWorldPosition(l.center);let y=l.center.distanceTo(p.position);if(x.g.visible=y<(x.dress?85:200)&&c.intersectsSphere(l),x.dress&&x.near!==y<40&&(x.near=y<40,x.body.traverse(_=>{_.isMesh&&(_.castShadow=x.near)})),x.path){x.path.getTangentAt(x.d%x.len/x.len,f),x.path.getTangentAt((x.d+.5)%x.len/x.len,d);let _=Math.abs(wv(Math.atan2(d.x,d.z)-Math.atan2(f.x,f.z))),M=1/(1+_*.8);x.a.timeScale=M,x.d=(x.d+m*a*M)%x.len,x.path.getPointAt(x.d/x.len,h),x.g.position.x=h.x,x.g.position.z=h.z,x.g.rotation.y=Math.atan2(f.x+d.x,f.z+d.z)}if(x.g.visible&&(x.mixer.update(m),x.work&&y<40)){x.g.updateWorldMatrix(!0,!0);for(let[_,M]of x.base)_.quaternion.copy(M);x.spine.rotateZ(Math.sin(g*1.5)*.012),x.spine.rotateX(Math.sin(g*.6)*.014),x.head.updateWorldMatrix(!0,!0),x.look&&(x.head.getWorldPosition(Qi),_h(x.head,vs.copy(x.ahead).applyQuaternion(x.head.getWorldQuaternion(vh)),_s.copy(x.look).sub(Qi).normalize())),x.work(g,(_,M)=>{for(let[S,v]of x.grip)if(S===_)for(let E of v)E.rotateZ(M.curl);Rv(x.arm[_],x.shape[_],M)})}}},list:r,stride:()=>a}}var yh={pickup:{fx:1.66,rx:-1.62,w:.8,k:1},sedan:{fx:1.36,rx:-1.34,w:.765,k:.842}},Ha=.38,ys=(s,e)=>{let t=new zt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,vertexShader:`varying vec2 u; void main(){ u = uv * 2. - 1.; vec4 p = vec4( position, 1. );
#ifdef USE_INSTANCING
p = instanceMatrix * p;
#endif
gl_Position = projectionMatrix * modelViewMatrix * p; }`,fragmentShader:"varying vec2 u; void main(){ vec2 q = abs( u ); float a = ( 1. - smoothstep( .55, 1., q.x ) ) * ( 1. - smoothstep( .40, 1., q.y ) ); gl_FragColor = vec4( 0., 0., 0., a * .72 ); }"}),n=new tn(5.7,2.6).rotateX(-Math.PI/2),i=new gn(n,t,s.length);return s.forEach((r,a)=>i.setMatrixAt(a,r)),i.renderOrder=1,i.userData.noMirror=!0,i.computeBoundingSphere(),e.add(i),i};function cp(s,e,t,n,{x0:i,x1:r,y:a,z:o,speed:l,paint:c}){let u=yh.sedan,h=new wt,f=[q(0,0,0)],d=Math.sign(r-i),g=[],b=i;h.rotation.y=d>0?0:Math.PI;let m=e.carro.clone();m.color.set(c);let p=(y,_)=>Ba(s[y].map(M=>{let S=new dt(M.geometry,M.material==="carro"?m:M.material==="luz"?new It({color:"#fff",emissive:"#ffe6b8",emissiveIntensity:7}):M.material==="rojo"?new It({color:"#7a0808",emissive:"#ff1a10",emissiveIntensity:1.6}):e[M.material]||e.acero);return S.matrixAutoUpdate=!1,S.matrix.copy(M.matrix),S.castShadow=!0,S.receiveShadow=!0,_.add(S),[S,M.levels]}),f,2.6,s[y].errors,n);p("sedan",h);for(let y of[u.fx,u.rx])for(let _ of[-1,1]){let M=new wt,S=new wt;M.position.set(y,Ha*u.k,_*u.w),M.rotation.y=_>0?0:Math.PI,M.scale.setScalar(u.k),M.add(S),p("rueda",S),h.add(M),g.push([S,_])}ys([ri(0,.012,0,0,.86)],h).frustumCulled=!1;let x=new dt(new tn(13,5.4).rotateX(-Math.PI/2).translate(8.6,.03,0),new zt({transparent:!0,depthWrite:!1,blending:bi,polygonOffset:!0,polygonOffsetFactor:-3,vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1. ); }",fragmentShader:"varying vec2 u; void main(){ float w = mix( .16, .46, u.x ), a = 0.; for( int i = 0; i < 2; i ++ ){ float c = .5 + ( i == 0 ? -.13 : .13 ); a += smoothstep( w, 0., abs( u.y - c ) ); } a *= smoothstep( 0., .12, u.x ) * pow( 1. - u.x, 1.6 ); gl_FragColor = vec4( vec3( 1., .82, .56 ) * a * .5, 1. ); }"}));return x.userData.noMirror=!0,h.add(x),t.add(h),(y,_)=>{if(h.visible=y>2.95&&y<4.3,!h.visible){b=i;return}b+=d*l*_,(r-b)*d<0&&(b=i),h.position.set(b,a,o),f[0].set(b,a+.7,o);for(let[M,S]of g)M.rotation.z=-(b-i)*d/(Ha*u.k)*S}}var lp=(s,e)=>(t,n,i,r,a=0,o)=>{e.push(ri(n,i+.012,r,a,t==="sedan"?.86:1));let l=yh[t],c=Math.cos(a),u=Math.sin(a);s(t,n,i,r,a,1,o);for(let h of[l.fx,l.rx])for(let f of[-1,1])s("rueda",n+h*c+f*l.w*u,i+Ha*l.k,r-h*u+f*l.w*c,a+(f>0?0:Math.PI),l.k)};function up(s,e,t,n){let i=yh.pickup,r=new wt,a=new wt,o=new Vi(Fa.map(([Q,pe])=>q(Q,0,pe)),!1,"centripetal"),l=o.getLength(),c=l-5.4,u=c-27,h=8.8,f=3.3,d=[q(0,0,0)],g=(Q,pe)=>{let he=s[Q].map(we=>{let Je=new dt(we.geometry,e[we.material]||e.acero);return Je.matrixAutoUpdate=!1,Je.matrix.copy(we.matrix),Je.castShadow=we.material!=="logo",Je.receiveShadow=!0,pe.add(Je),[Je,we.levels]});Ba(he,d,2.6,s[Q].errors,n)};r.add(a),g("pickup",a);let b=ys([ri(0,0,0)],r);b.frustumCulled=!1,t.add(r);let m=[[i.fx,-1],[i.fx,1],[i.rx,-1],[i.rx,1]].map(([Q,pe])=>{let he=new wt,we=new wt;return he.add(we),g("rueda",we),r.add(he),{x:Q,s:pe,g:he,spin:we,y:0}}),p=q(0,0,0),x=q(0,0,0),y=q(0,0,0),_=c,M=0,S=!1,v=0,E=0,F=0,P=0,C=0,I={y:0,vy:0,p:0,vp:0,r:0,vr:0},z=(Q,pe)=>zn(Q,pe)+.015+(Math.sin(Q*1.5+pe*.7)+Math.sin(Q*3.1+pe*1.7)*.6+Math.sin(Q*6.1-pe*4.1)*.3)*.026,N=Q=>{let pe=c-_,he=pe<=0?0:pe<h*h/(2*f)?-Math.min(M*M/(2*Math.max(pe,.05)),5):Math.min(1.5,(h-M)*2);M=Math.max(0,M+he*Q),(pe<.02||M<.04&&pe<1)&&(M=0),_=Math.min(c,_+M*Q),o.getPointAt(jt(_/l),p),o.getTangentAt(jt(_/l),y),o.getTangentAt(jt((_+3)/l),x),v=Math.atan2(-y.z,y.x),E=Math.asin(jt(y.z*x.x-y.x*x.z,-1,1))*.9;let we=Math.cos(v),Je=Math.sin(v),Ce=m.map(Te=>Te.y=z(p.x+Te.x*we+Te.s*i.w*Je,p.z-Te.x*Je+Te.s*i.w*we)),ke=i.fx-i.rx,te=(Ce[0]+Ce[1]+Ce[2]+Ce[3])/4,Ae=Math.atan((Ce[0]+Ce[1]-Ce[2]-Ce[3])/2/ke)+jt(he,-4.5,2)*.017,Ke=Math.atan((Ce[1]+Ce[3]-Ce[0]-Ce[2])/2/(2*i.w))+jt(E*M*M*.02,-.075,.075),He=(Te,Fe,ct,nt,ut)=>(ct-Te)*nt-Fe*ut;if(I.vy+=He(I.y,I.vy,te,88,4.4)*Q,I.y+=I.vy*Q,I.vp+=He(I.p,I.vp,Ae,62,3.6)*Q,I.p+=I.vp*Q,I.vr+=He(I.r,I.vr,Ke,62,3.6)*Q,I.r+=I.vr*Q,F=he<-.6?1:0,M>1.2)for(C+=M*Q;C>.42;C-=.42){let Te=m[2+(P&1)],Fe=B[P++%A];Fe.x=p.x+(Te.x-.2)*we+Te.s*i.w*Je,Fe.z=p.z-(Te.x-.2)*Je+Te.s*i.w*we,Fe.y=Te.y+.12,Fe.t=0,Fe.k=jt(M/7)*(1+F*.5)}},A=46,B=[...Array(A)].map((Q,pe)=>({x:0,y:-50,z:0,t:9,k:0,r:pe*.618%1})),D=new vn(new Float32Array(A*4),4),W=new vn(new Float32Array(A*2),2),k=new ms,H=new tn(1,1);k.index=H.index,k.setAttribute("position",H.attributes.position),k.setAttribute("aD",D),k.setAttribute("aK",W),k.instanceCount=A;let j=new dt(k,new zt({transparent:!0,depthWrite:!1,uniforms:{uSunC:n.sunC,uAmb:n.amb},vertexShader:"attribute vec4 aD; attribute vec2 aK; varying vec2 u; varying vec2 k; void main(){ u = position.xy * 2.; k = aK; vec4 p = viewMatrix * vec4( aD.xyz, 1. ); p.xy += position.xy * aD.w; gl_Position = projectionMatrix * p; }",fragmentShader:"varying vec2 u; varying vec2 k; uniform vec3 uSunC, uAmb; void main(){ vec2 q = u * ( 1. + .18 * sin( u.yx * 5. + k.y * 40. ) ); float a = smoothstep( 1., .1, length( q ) ) * k.x; if( a < .004 ) discard; gl_FragColor = vec4( vec3( .56, .40, .28 ) * ( uSunC * .13 + uAmb * .55 ), a ); }"}));j.frustumCulled=!1,j.renderOrder=3,j.userData.noMirror=!0,t.add(j);let ee=Q=>{let pe=!1;B.forEach((he,we)=>{he.t+=Q;let Je=he.t/1.9;Je<1&&(pe=!0),D.setXYZW(we,he.x+he.t*.35,he.y+he.t*.42,he.z-he.t*.2,Je<1?.5+Je*2.3:0),W.setXY(we,Je<1?he.k*.34*Math.min(1,Je*7)*(1-Je)**1.4:0,he.r)}),D.needsUpdate=W.needsUpdate=!0,j.visible=pe&&r.visible},xe=()=>{r.position.set(p.x,0,p.z),r.rotation.y=v,a.position.y=I.y,a.rotation.set(-I.r,0,I.p),b.position.y=(m[0].y+m[1].y+m[2].y+m[3].y)/4+.03,b.rotation.copy(a.rotation),d[0].set(p.x,I.y+.9,p.z);for(let Q of m)Q.g.position.set(Q.x,Q.y+Ha,Q.s*i.w),Q.g.rotation.y=(Q.x>0?E:0)+(Q.s>0?0:Math.PI),Q.spin.rotation.z=-_/Ha*Q.s},J=Q=>{_=Q,M=Q<c?h:0,N(1e-4),I.y=(m[0].y+m[1].y+m[2].y+m[3].y)/4,I.vy=I.vp=I.vr=0,I.p=Math.atan((m[0].y+m[1].y-m[2].y-m[3].y)/2/(i.fx-i.rx)),I.r=Math.atan((m[1].y+m[3].y-m[0].y-m[2].y)/2/(2*i.w)),xe()};return J(c),{update:(Q,pe,he)=>{if(r.visible=Q>1.05&&Q<2.9,ee(pe),Q<1.28&&!he){S||(S=!0,J(u));return}if(he||Q>2.5){_<c&&J(c),S=!1,j.visible=!1;return}if(S=!1,pe>0&&(M>0||_<c||Math.abs(I.vy)+Math.abs(I.vp)>1e-4)){for(let we=Math.min(pe,.1);we>1e-6;we-=1/120)N(Math.min(we,1/120));xe()}},state:()=>({s:_,STOP:c,v:M,body:I.y,wheels:m.map(Q=>Q.y),ground:m.map(Q=>{let pe=Math.cos(v),he=Math.sin(v);return z(p.x+Q.x*pe+Q.s*i.w*he,p.z-Q.x*he+Q.s*i.w*pe)})})}}var Iv=(s,e,t)=>{let n=q(s+.19,Le+1.285,e+.369),i=q(.46,.02,.88).normalize(),r=i.clone().negate(),a=q(0,0,0),o=q(0,1,0),l=d=>d*d*(3-2*d),c=q(0,0,0),u=.222,h={goal:q(s+.262,Le+1.655,e+.425),pole:q(.25,-1,.35),finger:q(-.62,.75,-.08),palm:q(-.08,-.12,-1),curl:.12},f={hold:a,pole:q(.9,-1,.5),grip:r,palm:c,curl:.82};return{who:"electricista",clip:"mira",x:s+.56,y:Le+.1,z:e+.8,ry:Math.PI+.66,t:.35,speed:0,look:q(s+.15,Le+1.34,e+.3),work:(d,g)=>{let b=d%2.4/2.4,m=b<.62?l(b/.62):b<.72?1:1-l((b-.72)/.28),p=(m-.5)*.8,x=b>.72?.003:0;a.copy(n).addScaledVector(i,u+x),c.set(-.84,-.18,.5).applyAxisAngle(r,p),g("L",h),g("R",f),t.position.copy(n).addScaledVector(i,x),t.quaternion.setFromUnitVectors(o,i),t.rotateY(-p)}}};async function hp(s,e,t,n){let i=s.T,r=await ip(i,e,t,n);performance.mark("3d paisaje");let a=await s.kit,o=await s.men,l=new wt,c=ep(i,e),u=a,h=new Ys(c,t.lite),f=Wc(e.wire),d=Ua(7),g=Math.PI,b=g/2;await n(),l.add(r,sp(i,e,c)),await n();let m={},p="sub",x=(R,K,se,fe,_e=0,ge=1,st)=>{((m[p]||={})[R]||=[]).push([ri(K,se,fe,_e,ge),st])},y=[],_=lp(x,y),M=new Set(["negro","cromo","plastico","cartel","cobre","luz","rojo","ventana","parabrisas","aviso","placa","caratula"]),S=/^(casa|edificio|cerca|caseta|pulperia)/,v=(R,K,se=!0,fe=!1)=>{let _e=new ze;for(let ge in K){if(!u[ge]){console.warn("falta",ge);continue}let st={};for(let rt of K[ge])(st[Math.floor(rt[0].elements[12]/55)]||=[]).push(rt);for(let rt of Object.values(st)){let Be=[];for(let qe of u[ge]){if((fe||t.low&&S.test(ge))&&["negro","cromo","plastico","acero"].includes(qe.material))continue;let Ze=new gn(qe.geometry,ge==="murete"&&qe.material==="logo"?c.logoB:c[qe.material]||c.acero,rt.length),je=["cristal","logo","malla"].includes(qe.material);rt.forEach(([_t,un],Tt)=>{Ze.setMatrixAt(Tt,_t.clone().multiply(qe.matrix)),(qe.material==="repello"||qe.material==="carro")&&Ze.setColorAt(Tt,_e.set(un||"#e9e4d8"))}),Ze.castShadow=se&&!je&&!(M.has(qe.material)&&(t.lite||S.test(ge))),Ze.receiveShadow=!0,Ze.computeBoundingSphere(),Ze.userData.noMirror=t.lite&&M.has(qe.material)&&!["ventana","luz"].includes(qe.material),Ze.name=ge,R.add(Ze),Be.push([Ze,qe.levels])}if(R.isWorld){let qe=0,Ze=new rn,je=new U;for(let _t of u[ge])_t.geometry.boundingSphere||_t.geometry.computeBoundingSphere(),Ze.copy(_t.geometry.boundingSphere).applyMatrix4(_t.matrix),qe=Math.max(qe,Ze.center.length()+Ze.radius),je.y=Math.max(je.y,Ze.center.y);qe=Math.max(1,qe-je.y),Ba(Be,rt.map(([_t])=>je.clone().applyMatrix4(_t)),qe*rt[0][0].getMaxScaleOnAxis(),u[ge].errors,e.view)}}delete K[ge]}};p="bosque";for(let[R,K,se,fe,_e,ge]of e.close)x("arbol_"+R,K,se,fe,_e,ge);p="sub";let E=[-3,0,3],F=[-9,7],P=Le+.02,C=[],I=(R,K,se=.35,fe=10)=>f.add(R,K,se,.017,fe),z=(R,K,se,fe=P)=>{K.forEach(rt=>{h.lattice(q(R,fe,rt),[[.3,.62],[2.4,.56],[4.4,.5],[6.4,.45],[8.4,.4],[se,.36]],.1,.055),h.box(R,fe-.3,rt,1.9,.62,1.9,"#ffffff","block")});let _e=K[0],ge=K.at(-1),st=Math.round((ge-_e)/1.05);for(let rt of[0,.72])for(let Be of[-.36,.36])h.bar(q(R+Be,fe+se-rt,_e),q(R+Be,fe+se-rt,ge),.09);for(let rt=0;rt<st;rt++){let Be=tt(_e,ge,rt/st),qe=tt(_e,ge,(rt+1)/st);for(let Ze of[-.36,.36])h.bar(q(R+Ze,fe+se-(rt%2?.72:0),Be),q(R+Ze,fe+se-(rt%2?0:.72),qe),.05);h.bar(q(R-.36,fe+se,Be),q(R+.36,fe+se,qe),.045)}K.forEach(rt=>{h.lattice(q(R,fe+se,rt),[[0,.36],[1.4,.2],[2.8,.03]],.07,.04,void 0,{plates:!1})})};z(23,[-13.5,-1,11.5],11.6),F.forEach((R,K)=>{x("trafo",-14,P-.3,R,b),x("interruptor",7,P,R,b),h.box(3,P,R,34,.06,.5,"#8d9399","block"),E.forEach((fe,_e)=>{let ge=R+fe,st=q(-14+1.05+.06,P-.3+6.42,R-[-1.75,0,1.75][_e]*-1.22);st.x=-12.8,[-9,-2.5].forEach(qe=>x("apoyo_barra",qe,P,ge)),x("seccionador",1.8,P,ge,b),x("tc",11.5,P,ge,b),x("seccionador",15.2,P,ge,b),x("pararrayos",19.2,P,ge),h.rod(q(-10,P+5.28,ge),q(-1.6,P+5.28,ge),.05,"#dfe5ea"),I(st,q(-10,P+5.28,ge),.5),I(q(-1.6,P+5.28,ge),q(.75,P+4.44,ge),.25),I(q(2.85,P+4.44,ge),q(6.66,P+4.46,ge),.3),I(q(7.34,P+5.84,ge),q(11.02,P+4.62,ge),.3),I(q(11.98,P+4.62,ge),q(14.15,P+4.44,ge),.2),I(q(16.25,P+4.44,ge),q(19.2,P+4.36,ge),.3);let rt=q(23.36,P+11.1,ge),Be=q(24.9,P+10.5,ge);h.string(rt,Be),C.push(Be),I(q(19.2,P+4.36,ge),Be,-.5,14)});let se=q(23,P+14.4,R+(K?4.5:-4.5));C[`g${K}`]=se}),x("caseta",-25,P,-17.5,0,1,"#e8e6e0"),_("pickup",-27,P,14.5,.55),x("materiales",-20,P,18,.3);{let fe=(_e,ge)=>x(_e,-22.8+ge*Math.cos(1.15),P+1.13,4.2-ge*Math.sin(1.15),1.15);x("camion_plataforma",-22.8,P,4.2,1.15),y.push(ri(-22.8-.6*Math.cos(1.15),P+.012,4.2+.6*Math.sin(1.15),1.15,1.32)),fe("tarima_sacos",.3),fe("tarima_bloque",-1.05),fe("tarima_bloque",-2.4),fe("tarima_cajas",-3.6)}[["tarima_bloque",-13.2,17.6,.1],["tarima_bloque",-11.7,17.8,.04],["tarima_sacos",-13.1,19.1,.12],["tarima_sacos",-11.6,19.3,-.05],["tarima_cajas",-10,18.1,.2],["tarima_bloque",-4.6,18.6,-.08],["tarima_cajas",-3,18.7,.1]].forEach(([R,K,se,fe])=>x(R,K,P,se,fe)),x("carrete",-7.6,P,18.7,.5),x("carrete",-6.9,P,17.2,1,.82);let N=(R,K,se,fe,_e)=>{let ge=(Be,qe)=>{for(let Ze=0;Ze<Be;Ze++)qe(Ze)},st=Math.round((K-R)/3),rt=Math.round((fe-se)/3);ge(st,Be=>{x("cerca",R+Be*3,_e,fe),x("cerca",K-Be*3,_e,se,g)}),ge(rt,Be=>{x("cerca",K,_e,fe-Be*3,b),x("cerca",R,_e,se+Be*3,-b)})};N(-34,32,-24,21,P),[[-33,-23],[31,-23],[31,20]].forEach(([R,K],se)=>{h.rod(q(R,P,K),q(R,P+8.5,K),.07),x("luminaria",R,P+8.4,K,se<2?0:g)}),p="lin";let A=[66,123,180,237,292],B=A.map((R,K)=>{let se=[-3,-7,-5,-9,-4][K],fe=zn(R,se)-.1,_e=q(R,fe,se),ge=.95+K%2*.06,st=[[0,3.6],[6,2.9],[11,2.32],[15.2,1.83],[18.6,1.44],[21.4,1.12],[23.6,1.08],[25.8,1.03],[28,.98],[30.2,.93],[32.4,.86],[36.2,.05]].map(([Be,qe])=>[Be*ge,qe]);h.lattice(_e,st.slice(0,4),.2,.1,void 0,{k:!1}),h.lattice(_e,st.slice(3),.15,.075);for(let Be of[-3.6,3.6])for(let qe of[-3.6,3.6]){let Ze=zn(R+Be,se+qe);h.box(R+Be,Ze-.8,se+qe,.95,1.3,.95,"#ffffff","block"),fe>Ze+.4&&h.bar(q(R+Be,Ze+.4,se+qe),q(R+Be,fe+.15,se+qe),.2)}let rt=[];return[[21.4,6.2],[25.8,7.4],[30.2,5.4]].forEach(([Be,qe])=>{Be*=ge;for(let Ze of[-1,1]){let je=q(R,fe+Be,se+Ze*qe),_t=1.05;for(let at of[-_t,_t]){h.bar(q(R+at,fe+Be,se+Ze*_t),je,.11),h.bar(q(R+at*.92,fe+Be+1.85,se+Ze*_t*.95),je,.085);for(let Ot of[.3,.55,.78]){let hn=q(R+at*(1-Ot),fe+Be,se+Ze*tt(_t,qe,Ot)),Bt=q(R+at*.92*(1-Ot),fe+Be+1.85*(1-Ot),se+Ze*tt(_t*.95,qe,Ot));h.bar(hn,Bt,.05)}}for(let at of[.3,.55,.78])h.bar(q(R+_t*(1-at),fe+Be,se+Ze*tt(_t,qe,at)),q(R-_t*(1-at),fe+Be,se+Ze*tt(_t,qe,at)),.05);let un=je.clone().setY(je.y-.2),Tt=je.clone().setY(je.y-1.9);h.rod(je,un,.02),h.string(un,Tt),h.box(Tt.x,Tt.y-.12,Tt.z,.5,.06,.06),rt.push(Tt.setY(Tt.y-.1));for(let at of[-1.5,1.5])h.rod(q(Tt.x+at-.16,Tt.y-.1,Tt.z),q(Tt.x+at+.16,Tt.y-.1,Tt.z),.012),h.rod(q(Tt.x+at-.2,Tt.y-.1,Tt.z),q(Tt.x+at-.11,Tt.y-.1,Tt.z),.035),h.rod(q(Tt.x+at+.11,Tt.y-.1,Tt.z),q(Tt.x+at+.2,Tt.y-.1,Tt.z),.035)}}),rt.push(q(R,fe+36.2*ge,se)),h.box(R,fe+3,se+3.3,.5,.4,.03,"#ffffff"),rt}),D=[[0,2,4],[1,3,5]];F.forEach((R,K)=>E.forEach((se,fe)=>f.add(C[K*3+fe],B[0][D[K][fe]],1.4,.02,26))),[0,1].forEach(R=>f.add(C[`g${R}`],B[0][6],1,.009,20,0));for(let R=0;R<B.length-1;R++)for(let K=0;K<7;K++)f.add(B[R][K],B[R+1][K],K===6?1.8:3.2,K===6?.009:.02,32,K!==6);let W=up(u,c,l,e.view);z(318,[-7,7],9.6,Le);let k=[-3,0,3].map(R=>{let K=q(318.36,Le+9.1,R),se=q(319.8,Le+8.6,R);h.string(K,se);let fe=q(317.64,Le+9.1,R),_e=q(316.2,Le+8.7,R);return h.string(fe,_e),f.add(_e,se,.9,.017,12),[_e,se]});x("trafo",330,Le-.3,11.5,0,.74);for(let R=0;R<6;R++)f.add(B[4][R],k[[0,2,0,2,1,1][R]][0],1.2,.02,22);[-1.75,0,1.75].forEach((R,K)=>f.add(k[K][1],q(330+R*1.22*.74,Le+4.6,11.5+1.05*.74),.9,.015,14)),N(312,342,-11,19,Le);let H=[];for(let R=0;R<9;R++)H.push(kn.x0+R*kn.step);let j=H.map((R,K)=>(x(K%2?"poste_trafo":"poste",R,Le,-1),[1.12,-.42,-1.12].map(se=>q(R+.17,Le+11.2,-1+se)).concat(q(R+.26,Le+7.6,-1))));for(let R=0;R<3;R++)f.add(k[2-R][1],j[0][R],.7,.012,18);for(let R=0;R<j.length-1;R++)for(let K=0;K<4;K++)f.add(j[R][K],j[R+1][K],K===3?.8:.6,K===3?.022:.011,18);for(let R=0;R<j.length-1;R++)f.add(q(H[R],Le+6.38,-.8),q(H[R+1],Le+6.38,-.8),.9,.02,16,0);H.forEach((R,K)=>{K!==1&&(x("luminaria",R,Le+7.05,-.82,0),e.lamps.push(q(R,kn.y+.05,kn.z)))}),p="pue";let ee=["#f0e6d0","#e9d2a8","#d9e3ea","#e8c9b4","#cfe0d4","#f3efe6","#b9cfe2","#ecdca6","#e3b8a0","#c9d6c0"],xe=["casa_a","casa_b","casa_c","casa_d"],J=0,ce=0,Q=(R,K,se,fe)=>oi.porch.set([K,se,fe,1],R*4),pe=(R,K,se,fe,_e=[])=>{for(let ge=se,st=0;ge<fe;ge+=13.2,st++){let Be=_e[st]||xe[(J*7+st*3+(st>>1))%4],qe=Math.cos(K);x(Be,ge,Le,R,K,1,ee[(J*3+st*7)%10]),J++;let Ze={casa_a:[-.125,3.95],casa_b:[.925,4.25],casa_c:[1.7,4.35],casa_d:[1.075,4.75]}[Be];Ze&&Q(ce*Li.n+st,ge+Ze[0]*qe,R+(Ze[1]-.1)*qe,ge)}ce++};pe(-14.5,0,405,560),pe(-28,g,405,560),t.lite&&(p="pue2"),pe(-55,0,403,560,[,"edificio_a",,,"edificio_b",,,"edificio_a",,,,"edificio_b"]),pe(-73,g,405,560,[,,,"edificio_b",,,,,"edificio_a"]),p="pue",[0,2,4,6,8,10].forEach((R,K)=>{let se=405+R*13.2,fe=j[Math.min(8,Math.max(2,Math.round((se-346)/26)))][3];f.add(fe,q(se+1.5,Le+3.3,-10.3),.5,.012,12)}),_("sedan",446,Le+.06,6,0,"#3c5a86"),_("pickup",522,Le+.06,5.6,0),x("pulperia",500,Le,-2.6,0,1,"#7fc4d6"),Q(ka*Li.n,500,-.75,500),_("sedan",424,Le+.05,-38.5,g,"#9aa3ab"),_("pickup",520,Le+.05,-41.5,0);let he=H[1];x("camion_canasta",he-.6,Le+.06,4.95,0),x("canasta_brazo",he-1.7,Le+1.11,4.95,1.27);for(let R=0;R<6;R++)x("cono",he-6+R*2.6,Le+.065,6.7+(R===0||R===5?-.9:0));let we=484,Je=13.9;x("murete",we,Le,Je),x("medidor_cara",we,Le,Je),x("medidor_vidrio",we,Le,Je);{let R=q(we+.02,Le+5.42,Je+.55);f.add(j[5][3],R,.9,.014,20)}let Ce=document.createElement("canvas");Ce.width=Ce.height=t.lite?512:1024;let ke=new Os(Ce);ke.flipY=!1,ke.colorSpace=Yt,ke.anisotropy=8,c.caratula=new It({map:ke,emissiveMap:ke,emissive:"#ffffff",emissiveIntensity:.05,roughness:.5,color:"#a9aeb6"}),e.face=c.caratula;let te=Ce.getContext("2d");te.scale(Ce.width/1024,Ce.width/1024);let Ae=48213.4,Ke=0,He=()=>{Ae+=.1,Ke++;let R=(_e,ge)=>te.font=`${_e} ${ge}px Saira, sans-serif`;te.fillStyle="#e9edf2",te.fillRect(0,0,1024,1024),te.strokeStyle="#c3cad3",te.lineWidth=6,te.beginPath(),te.arc(512,512,488,0,7),te.stroke(),te.textAlign="center",te.fillStyle="#0b1e66",R(700,74),te.fillText("ENERGY",512,180),R(500,28),te.fillText("MEDIDOR ELECTR\xD3NICO MULTIFUNCI\xD3N",512,222),te.fillStyle="#23282f",te.beginPath(),te.roundRect(206,258,612,282,22),te.fill();let K=te.createLinearGradient(0,280,0,520);K.addColorStop(0,"#b9c8a4"),K.addColorStop(1,"#a5b58f"),te.fillStyle=K,te.beginPath(),te.roundRect(232,282,560,234,10),te.fill();let se=(_e,ge,st,rt,Be,qe)=>{let Ze=[[1,1,1,1,1,1,0],[0,1,1,0,0,0,0],[1,1,0,1,1,0,1],[1,1,1,1,0,0,1],[0,1,1,0,0,1,1],[1,0,1,1,0,1,1],[1,0,1,1,1,1,1],[1,1,1,0,0,0,0],[1,1,1,1,1,1,1],[1,1,1,1,0,1,1]][_e],je=rt*.17,_t=Be/2;[[je,0,rt-2*je,je],[rt-je,je,je,_t-je*1.2],[rt-je,_t+je*.2,je,_t-je*1.2],[je,Be-je,rt-2*je,je],[0,_t+je*.2,je,_t-je*1.2],[0,je,je,_t-je*1.2],[je,_t-je/2,rt-2*je,je]].forEach(([un,Tt,at,Ot],hn)=>{te.fillStyle=Ze[hn]?"#1c2418":"rgba(28,36,24,.07)",te.fillRect(ge+un,st+Tt,at,Ot)})};[...Ae.toFixed(1).replace(".","")].forEach((_e,ge)=>se(+_e,262+ge*80+(ge===5?12:0),336,60,118)),te.fillStyle="#1c2418",te.fillRect(664,444,11,11),R(600,34),te.textAlign="right",te.fillText("kWh",780,500),te.textAlign="left",R(600,26),te.fillText("240 V",256,318),te.fillText("A  B  N",400,318),te.fillText(["\u25B8","\u25B8\u25B8","\u25B8\u25B8\u25B8"][Ke%3],690,318),te.fillText("01  ENERG\xCDA ACTIVA",256,500),te.fillStyle="#0b1e66",te.textAlign="center",R(600,34),te.fillText("CL200   240 V   3W   60 Hz",512,606),R(500,27),te.fillText("TIPO 2S   TA 30   Kh 1",512,646),te.fillStyle="#fff",te.fillRect(300,676,424,122),te.fillStyle="#14161a";let fe=322;for(let _e=0;fe<700;_e++){let ge=[3,6,3,9,4,3,7][_e*5%7];_e%2===0&&te.fillRect(fe,690,ge,66),fe+=ge}R(500,26),te.fillText("504  2564  9918",512,786),te.fillStyle=Ke%2?"#d11a1a":"#5a1212",te.beginPath(),te.arc(250,736,13,0,7),te.fill(),te.fillStyle="#2c333b",te.beginPath(),te.arc(774,736,24,0,7),te.fill(),te.fillStyle="#0c0f12",te.beginPath(),te.arc(774,736,15,0,7),te.fill(),ke.needsUpdate=!0};He(),document.fonts?.load("600 40px Saira").then(He).catch(()=>{}),await n(),p="tel";let Te=586,Fe=-20,ct=(R,K=6)=>se=>Math.floor(se/R*K)%2?"#f1f2f2":"#c43d16";x("cimiento",Te,Le,Fe),x("armado",571,Le,-28),x("materiales",597,Le,-3.5,.4),x("reflector",578.5,Le,-11.5,2.35),x("reflector",597.5,Le,-28,-.9),x("materiales",604,Le,-24,1.9);let nt="#c43d16",ut="#f1f2f2",Dt=(R,K,se,fe)=>{let _e=([Be,qe],Ze)=>q(K.x+(Ze===0||Ze===3?-qe:qe),K.y+Be,K.z+(Ze<2?qe:-qe)),ge=(Be,qe,Ze=.5)=>Be.clone().lerp(qe,Ze),st=se.length-1,rt=(Be,qe,Ze)=>{R.rod(Be.clone().add(q(0,-.035*Ze,0)),Be.clone().add(q(0,.02*Ze,0)),.23,qe);for(let je=0;je<8;je++){let _t=je*g/4;R.rod(q(Be.x+Math.cos(_t)*.185,Be.y-.06,Be.z+Math.sin(_t)*.185),q(Be.x+Math.cos(_t)*.185,Be.y+.06,Be.z+Math.sin(_t)*.185),.018,"#9aa2a8")}};for(let Be=0;Be<st;Be++){let qe=se[Be],Ze=se[Be+1],je=fe(Be);for(let at=0;at<4;at++){let Ot=(at+1)%4,hn=_e(qe,at),Bt=_e(Ze,at),Un=_e(qe,Ot),ts=_e(Ze,Ot),Sn=ge(Bt,ts),xt=at%2?[.03,.46,.46]:[.46,.46,.03];R.rod(hn,Bt,.115,je),rt(hn,je,1),rt(Bt,je,-1),R.bar(hn,Sn,.13,je),R.bar(Un,Sn,.13,je),R.bar(Bt,ts,.12,je);for(let[Nt,T]of[[hn,Bt],[Un,ts]]){let V=ge(Nt,Sn,.5),ie=ge(Nt,Sn,.75);R.bar(ge(Nt,T,.5),V,.07,je),R.bar(T,V,.07,je),R.bar(ge(T,Sn,.5),ie,.06,je)}R.box(Sn.x,Sn.y-.3,Sn.z,...xt,je);for(let[Nt,T]of[[hn,.16],[Un,.16],[Bt,-.62],[ts,-.62]])R.box(tt(Nt.x,Sn.x,.06),Nt.y+T,tt(Nt.z,Sn.z,.06),xt[0]*(at%2?1:.85),.42,xt[2]*(at%2?.85:1),je);R.bar(Sn,ge(_e(Ze,Ot),_e(Ze,(Ot+1)%4)),.075,je)}let _t=q(K.x,K.y+qe[0],K.z+qe[1]-.28),un=q(K.x,K.y+Ze[0],K.z+Ze[1]-.28),Tt=Math.round((Ze[0]-qe[0])/.3);for(let at of[-.22,.22])R.rod(_t.clone().add(q(at,0,0)),un.clone().add(q(at,0,0)),.022,"#d6dbdf");for(let at=0;at<Tt;at++){let Ot=ge(_t,un,(at+.5)/Tt);R.rod(Ot.clone().add(q(-.22,0,0)),Ot.clone().add(q(.22,0,0)),.014,"#d6dbdf")}for(let at=0;at<3;at++){let Ot=ge(_t,un,(at+.5)/3),hn=[];for(let Bt=0;Bt<=6;Bt++){let Un=g*Bt/6;hn.push(q(Ot.x+Math.cos(Un)*.36,Ot.y,Ot.z-Math.sin(Un)*.62))}for(let Bt=0;Bt<6;Bt++)R.rod(hn[Bt],hn[Bt+1],.013,"#d6dbdf")}for(let at of[.3,.5,.7]){let Ot=q(Math.cos(g*at)*.36,0,-Math.sin(g*at)*.62);R.rod(_t.clone().add(Ot),un.clone().add(Ot),.011,"#d6dbdf")}for(let at=0;at<4;at++)R.rod(q(K.x+.42+at*.06,K.y+qe[0],K.z+qe[1]-.2),q(K.x+.42+at*.06,K.y+Ze[0],K.z+Ze[1]-.2),.02,"#1b1d21")}},Ht=q(Te,Le+1.42,Fe);Dt(h,Ht,[[0,3],[3.2,2.74],[6.4,2.48]],R=>R?ut:nt);{let R=Ht.y+6.4,K=2.3;for(let se=0;se<13;se++)h.box(Te-K+.18+se*.355,R+.02,Fe+1.05,.33,.04,1.7,"#8f979d");for(let se of[-K,0,K])for(let fe of[.25,1.9])h.rod(q(Te+se,R,Fe+fe),q(Te+se,R+1.05,Fe+fe),.024,"#e0a51c");for(let se of[.55,1.05]){h.rod(q(Te-K,R+se,Fe+1.9),q(Te+K,R+se,Fe+1.9),.02,"#e0a51c");for(let fe of[-K,K])h.rod(q(Te+fe,R+se,Fe+.25),q(Te+fe,R+se,Fe+1.9),.02,"#e0a51c")}}let G=q(Te+7.81,0,Fe+7.81),vt=q(.55,0,.835);x("grua_base",G.x+vt.x*1.55,Le,G.z+vt.z*1.55,Math.atan2(-vt.z,vt.x)),x("grua_torre",G.x,Le+1.5,G.z,g*.75);let ft=new wt,ht=new Ys(c),ye=Le+1.5+e.tip[1];ft.position.set(Te,ye,Fe),l.add(ft),Dt(ht,q(0,10.9-ye,0),[[0,2.46],[2.5,2.26],[5,2.06]],R=>R?ut:nt);let Rt=18.4-ye;for(let R of[-2.05,2.05])for(let K of[-2.05,2.05])ht.rod(q(0,Rt-.85,0),q(R,15.9-ye,K),.016,"#4a4f55");for(let R of[-.09,.09])ht.rod(q(R,Rt+.1,0),q(R,-.2,0),.011,"#4a4f55");ht.build(ft);{let R={grua_gancho:[[ri(0,Rt,0,.4)]]};v(ft,R)}_("pickup",577,Le,-41,.32);for(let R=0;R<5;R++)x("cono",566+R*4.2,Le,1.5);let ne=Yn,Ue=ne.y+.25,L=46;h.box(ne.x,ne.y-.8,ne.z,20,1.02,18,"#ffffff","block"),N(ne.x-9,ne.x+9,ne.z-9,ne.z+9,ne.y+.2);let w=[];for(let R=0;R<=15;R++){let K=R/15;w.push([L*(1-Math.pow(1-K,1.14)),tt(2.7,.62,Math.pow(K,.82))])}h.lattice(q(ne.x,Ue,ne.z),w,.17,.078,ct(L,7));for(let R of[-2.7,2.7])for(let K of[-2.7,2.7])h.box(ne.x+R,ne.y+.1,ne.z+K,.9,.4,.9,"#ffffff","block");let Y=R=>{let K=1-Math.pow(1-jt(R/L),.8771929824561404);return tt(2.7,.62,Math.pow(K,.82))};for(let R=0;R<40;R++){let K=R*L/40,se=Y(K)+.12,fe=Y(K+L/40)+.12;for(let _e of[-.2,.2])h.rod(q(ne.x+_e,Ue+K,ne.z+se),q(ne.x+_e,Ue+K+L/40,ne.z+fe),.02,"#9aa2a8");for(let _e=0;_e<4;_e++){let ge=_e/4,st=tt(se,fe,ge);h.rod(q(ne.x-.2,Ue+K+ge*L/40,ne.z+st),q(ne.x+.2,Ue+K+ge*L/40,ne.z+st),.011,"#9aa2a8")}for(let _e=0;_e<6;_e++)h.rod(q(ne.x-.5-_e*.055,Ue+K,ne.z+se-.08),q(ne.x-.5-_e*.055,Ue+K+L/40,ne.z+fe-.08),.02,"#1b1d21");h.bar(q(ne.x-.86,Ue+K,ne.z+se-.11),q(ne.x+.25,Ue+K,ne.z+se-.11),.04,"#9aa2a8")}for(let R of[L-1.9,L-8.4])for(let K=0;K<3;K++){let se=K*g*2/3+.5,fe=Math.sin(se),_e=Math.cos(se),ge=1.75;for(let st of[-.75,.75]){h.rod(q(ne.x+fe*.4,Ue+R+st,ne.z+_e*.4),q(ne.x+fe*ge,Ue+R+st,ne.z+_e*ge),.045),h.rod(q(ne.x+fe*ge+_e*1.55,Ue+R+st,ne.z+_e*ge-fe*1.55),q(ne.x+fe*ge-_e*1.55,Ue+R+st,ne.z+_e*ge+fe*1.55),.042);for(let rt of[-1,1])h.rod(q(ne.x+fe*.5,Ue+R+st,ne.z+_e*.5),q(ne.x+fe*ge+_e*rt*1.2,Ue+R+st,ne.z+_e*ge-fe*rt*1.2),.03)}for(let st of[-1,0,1])x("antena",ne.x+fe*(ge+.06)+_e*st*1.32,Ue+R,ne.z+_e*(ge+.06)-fe*st*1.32,se)}let ve=zn(Mn.x,Mn.z),de=q(Mn.x,ve+26,Mn.z),Re=q(ne.x,Ue+32,ne.z),Ee=de.clone().sub(Re).setY(0).normalize(),le=(R,K,se)=>{let fe=Y(R)+.55,_e=Math.sin(K),ge=Math.cos(K);return x("parabola",ne.x+_e*fe,Ue+R,ne.z+ge*fe,K,se),h.rod(q(ne.x+_e*(fe-.5),Ue+R+.4,ne.z+ge*(fe-.5)),q(ne.x+_e*fe,Ue+R+.4,ne.z+ge*fe),.04),h.rod(q(ne.x+_e*(fe-.5),Ue+R-.4,ne.z+ge*(fe-.5)),q(ne.x+_e*fe,Ue+R-.4,ne.z+ge*fe),.04),q(ne.x+_e*(fe+1.05*se),Ue+R,ne.z+ge*(fe+1.05*se))},ue=le(32,Math.atan2(Ee.x,Ee.z),1.45);le(27,-1.45,1),le(34.5,1.05,1.1),le(24,-.45,1.15),le(29.5,.25,.85),h.lattice(q(Mn.x,ve-.3,Mn.z),[[0,2],[5,1.7],[10,1.4],[15,1.1],[20,.85],[25,.7],[28,.6]],.2,.1,ct(28,4));let Me=Math.atan2(-Ee.x,-Ee.z),O=q(Mn.x+Math.sin(Me)*2,de.y,Mn.z+Math.cos(Me)*2);x("parabola",Mn.x+Math.sin(Me)*1.1,de.y,Mn.z+Math.cos(Me)*1.1,Me,1.8);for(let R=0;R<4;R++)x("gabinete",ne.x-6.2+R*1.35,ne.y+.22,ne.z+5.6,0,1.25);x("planta",ne.x+5.8,ne.y+.22,ne.z-5.8,0),x("bastidor",ne.x-4.2,ne.y+.22,ne.z+3.9,0),h.rod(q(ne.x,Ue+L,ne.z),q(ne.x,Ue+L+3.4,ne.z),.025),e.beacons.push(q(ne.x+.55,Ue+L+.35,ne.z+.55),q(de.x,de.y+2.6,de.z),q(ne.x-Y(23)-.1,Ue+23,ne.z+Y(23)+.1)),h.rod(q(ne.x+.55,Ue+L,ne.z+.55),q(ne.x+.55,Ue+L+.25,ne.z+.55),.04);let ae={};for(let R in m)ae[R]=new wt,ae[R].isWorld=!0,l.add(ae[R]),await n(),v(ae[R],m[R],!0,R==="pue2");await n(),h.build(l),f.build(l),ys(y,l);let oe=R=>{ae.sub.visible=R<2.3,ae.pue.visible=R>1.95,ae.pue2&&(ae.pue2.visible=R>1.95),ae.tel.visible=R>2.4};await n();let Pe=op(o,l,{sombrero:{bone:"Bip01_Head",make:()=>{let R=new dt(new Bs([[0,12.5],[6,12.3],[8.6,10],[9.6,4.2],[10,3.4],[17,2.4],[20.5,4.4],[20.7,4],[17,1.8],[9.8,2.6]].map(([se,fe])=>new Ye(se,fe)),26),new It({color:"#cbb078",roughness:.9,side:Jt})),K=new wt;return R.castShadow=!0,R.rotation.z=-b,R.position.set(9.5,0,0),K.add(R),K}},bolsa:{bone:"Bip01_R_Hand",make:()=>{let R=new wt,K=new It({color:"#d9dde2",roughness:.6}),se=new dt(new Fn(24,13,26),K);se.castShadow=!0,se.position.set(30,0,0),R.add(se);for(let fe of[-1,1]){let _e=new dt(new xa(7,.5,5,12,Math.PI),K);_e.rotation.set(b,0,-b),_e.position.set(18,fe*5,0),R.add(_e)}return R}},tablilla:{bone:"Bip01_L_Hand",make:()=>{let R=new wt;return u.tablilla.forEach(K=>{let se=new dt(K.geometry,c[K.material]);se.applyMatrix4(K.matrix),R.add(se)}),R.scale.setScalar(100),R.rotation.set(...e.board.r),R.position.set(...e.board.p),R.traverse(K=>K.castShadow=!0),R}}}),X=Pe.add,re=q(he-1.7,0,4.95);X({who:"ingeniera",clip:"revisa",x:-7.2,y:P,z:13.4,ry:-1.9,hold:"tablilla",t:2}),X({who:"obrero",clip:"senala",x:-8.7,y:P,z:12.7,ry:1,t:4}),X({who:"electricista",clip:"trabaja",x:6.1,y:P,z:7,ry:b,t:1}),X({who:"obrero",clip:"camina",x:0,y:P,z:16,walk:[[-12,14.6],[14,14.6],[15.4,15.4],[14,16.2],[-12,16.2],[-13.4,15.4]],t:4}),X({who:"electricista",clip:"camina",x:0,y:P,z:-1,walk:[[14,.4],[-6,.4],[-7.6,-.9],[-6,-2.2],[14,-2.2],[15.6,-.9]],t:1});{let R=(K,se)=>zn(K,se);X({who:"obrero",clip:"habla",x:146.2,y:R(146.2,7.4),z:7.4,ry:-1.1,t:3}),X({who:"electricista",clip:"escucha",x:144.9,y:R(144.9,8.1),z:8.1,ry:1.9,t:7}),X({who:"ingeniera",clip:"mira",x:144.8,y:R(144.8,6),z:6,ry:.8,t:1})}let be=e.bucket,Ve=1.27;X({who:"electricista",clip:"trabaja",x:re.x+Math.cos(Ve)*be[0],y:Le+1.11+be[2],z:re.z-Math.sin(Ve)*be[0],ry:g-.3,t:5}),X({who:"obrero",clip:"senala",x:he-5.2,y:Le+.06,z:6.6,ry:2.3,t:9}),X({who:"ingeniera",clip:"revisa",x:he-6.6,y:Le+.06,z:6,ry:1.9,hold:"tablilla",t:6});let me=cp(u,c,l,e.view,{x0:590,x1:335,y:Le+.06,z:9,speed:10.5,paint:"#8c2f2a"});{let R=new wt,K=(se,fe,_e,ge)=>{let st=new dt(new Ei(se,se,fe,12).translate(0,_e+fe/2,0),ge);st.castShadow=!0,R.add(st)};K(.0034,.165,0,c.cromo),K(.0105,.014,.158,c.negro),K(.0148,.098,.17,c.amarillo),K(.0158,.02,.196,c.negro),K(.0128,.012,.266,c.negro),R.traverse(se=>{se.userData.noMirror=!0}),l.add(R),X(Iv(we,Je,R))}{let R=(ge,st,rt,Be)=>{let qe={obrero:"#8a5a3c",electricista:"#4a2c1e",ingeniera:"#b98262"}[ge];X({who:ge,y:Le+.2,dress:{shirt:st,pants:rt,skin:qe,hair:ge==="ingeniera"?"#1d120c":"",band:Be.band,long:Be.long},...Be})},K=(ge,st,rt,Be=.42)=>[[ge,rt-Be],[st,rt-Be],[st+.8,rt],[st,rt+Be],[ge,rt+Be],[ge-.8,rt]],se="#2f466e",fe="#4b4438",_e="#1f242c";R("electricista","#c9402f",se,{clip:"camina",walk:K(392,452,3.15),t:20}),R("ingeniera","#e7d9c4",se,{clip:"camina",walk:K(392,452,3.15,.2),t:20.4,s:.94}),R("obrero","#3f7a5a",fe,{clip:"camina",walk:K(430,512,3.1),t:66,hat:"sombrero",long:1,s:.97}),R("ingeniera","#b5495b",_e,{clip:"camina",walk:K(404,470,11.75),t:30,hold:"bolsa",s:.93}),R("electricista","#e9ecef",_e,{clip:"camina",walk:K(462,556,3.2),t:14,band:1}),R("obrero","#d8b13a",se,{clip:"camina",walk:K(520,562,3),t:6,s:.96}),R("ingeniera","#4f7fb8",se,{clip:"habla",x:455.6,y:Le,z:.4,ry:1.9,t:3,s:.94}),R("obrero","#ece7dc",fe,{clip:"escucha",x:456.9,y:Le,z:-.1,ry:-1.3,t:5,hat:"sombrero"}),R("electricista","#2f6f73",_e,{clip:"escucha",x:456.2,y:Le,z:-1.1,ry:.1,t:9,band:1}),R("ingeniera","#d98a4a",_e,{clip:"habla",x:412.4,y:Le,z:-.6,ry:1.2,t:8,s:.92}),R("ingeniera","#6b4d86",se,{clip:"escucha",x:413.6,y:Le,z:-.2,ry:-1.8,t:2,s:.95}),R("obrero","#b9c7d6",se,{clip:"mira",x:499.2,y:Le,z:-.1,ry:3,t:1,s:.97}),R("ingeniera","#cf5f6d",se,{clip:"habla",x:500.5,y:Le,z:.1,ry:3.4,t:6,s:.93}),R("electricista","#f0efe8",_e,{clip:"escucha",x:500,y:Le+.1,z:-3,ry:0,t:4}),R("obrero","#7d8b4e",fe,{clip:"habla",x:538.5,y:Le,z:.3,ry:.9,t:7}),R("electricista","#d5533f",se,{clip:"escucha",x:539.7,y:Le,z:.9,ry:-2.2,t:3})}return X({who:"obrero",clip:"senala",x:Te-6.2,y:Le,z:Fe+9,ry:2.6,t:12}),X({who:"ingeniera",clip:"revisa",x:Te-7.7,y:Le,z:Fe+8.3,ry:2.2,hold:"tablilla",t:3}),X({who:"electricista",clip:"agachado",x:Te-3,y:Le+.33,z:Fe+4.5,ry:g,t:2}),X({who:"obrero",clip:"trabaja",x:571.5,y:Le+.02,z:-23.3,ry:g,t:6}),X({who:"electricista",clip:"camina",x:575,y:Le,z:-12,walk:[[566,-13.4],[575,-11.4],[589,-10.6],[591,-9.2],[589,-7.8],[575,-7.6],[566,-9.4],[564,-11.4]],t:2}),X({who:"electricista",clip:"trabaja",x:ne.x-3.5,y:ne.y+.22,z:ne.z+6.9,ry:g,t:3}),X({who:"obrero",clip:"mira",x:ne.x+1.5,y:ne.y+.22,z:ne.z+6.5,ry:.4}),X({who:"electricista",clip:"senala",x:Te-1.3,y:Le+1.42+6.45,z:Fe+1.1,ry:.5,t:5}),{root:l,P:u,read:He,crew:Pe,wind:R=>{ft.rotation.set(Math.sin(R*.62)*.012,Math.sin(R*.31)*.1,Math.sin(R*.5+1)*.012)},zone:oe,drive:W,cars:(R,K)=>me(R,K),M:c,link:{from:ue,to:O}}}function dp(s,e,t){let n=m=>({value:new ze(m)}),i={uTop:n("#fff"),uHor:n("#fff"),uLow:n("#444"),uSun:n("#fff"),uDusk:n("#000"),uDir:{value:new U(0,1,0)},uDisc:{value:1},uStar:{value:0},uCloud:{value:.5},uT:{value:0},tN:{value:e},tC:{value:t}},r=m=>new dt(new ks(1600,40,28),new zt({side:yn,depthWrite:!1,uniforms:i,vertexShader:"varying vec3 d; void main(){ d = position; vec4 p = projectionMatrix * vec4( mat3( modelViewMatrix ) * position, 1. ); gl_Position = p.xyww; gl_Position.z = p.w * .999999; }",fragmentShader:`varying vec3 d; uniform vec3 uTop, uHor, uLow, uSun, uDir, uDusk; uniform float uDisc, uStar, uCloud, uT; uniform sampler2D tN, tC; float h( vec3 p ){ return fract( sin( dot( p, vec3( 12.99, 78.23, 37.72 ) ) ) * 43758.5453 ); }
      void main(){ vec3 n = normalize( d ); float y = n.y, s = max( dot( n, uDir ), 0. ); vec3 c = mix( uHor, uTop, pow( smoothstep( -.02, .75, y ), .58 ) );
        c += uDusk * pow( max( dot( normalize( n.xz + 1e-5 ), normalize( uDir.xz + 1e-5 ) ) * .5 + .5, 0. ), 3. ) * exp( -max( y, 0. ) * 4.2 );
        c += uSun * ( pow( s, 5. ) * .10 + pow( s, 40. ) * .22 ) * ( .35 + .65 * exp( -max( y, 0. ) * 5. ) );
        ${m?"":`vec3 g = n * 210., i = floor( g ); float st = step( .9972, h( i ) ) * smoothstep( .42, .05, length( fract( g ) - .5 ) ) * smoothstep( .03, .3, y ); c += st * uStar * ( .5 + 2. * h( i + 3. ) );
        c += uSun * uDisc * ( smoothstep( .99955, .99975, s ) * 26. + pow( s, 900. ) * 1.2 );
        if( y > .005 && uCloud > .01 ){ vec2 q = n.xz / ( 1. + y ); q.y = -abs( q.y ); vec2 t = vec2( atan( abs( n.z ), -n.x ) / 3.14159265, pow( asin( y ) / 1.3, .66667 ) ), e = ( texture2D( tN, t * vec2( 9., 3.4 ) + uT * .0011 ).rg - .5 ) * vec2( .0016, .0045 ); t += e; t.x = .5 + ( t.x - .5 ) * .985 + sin( uT * .011 ) * .006; t = clamp( t, vec2( .0005 ), vec2( .9995 ) );
          float L = texture2D( tC, vec2( t.x, clamp( t.y, .002, .998 ) * .5 + .5 ) ).r, A = smoothstep( .03, .80, texture2D( tC, vec2( t.x, clamp( t.y, .002, .998 ) * .5 ) ).r ) * uCloud; vec3 amb = uHor * .72 + uTop * .30, cl = mix( amb * .70, amb * .80 + uSun * .46, smoothstep( .24, .80, L ) ) + uDusk * .55 * smoothstep( .3, .9, L ) + uSun * pow( s, 7. ) * .45 * ( 1. - A * .5 ); cl = mix( cl, uHor, .42 * exp( -y * 11. ) );
          float ci = texture2D( tN, vec2( q.x * .9 + q.y * .5, q.y * 2.6 ) + uT * .0004 ).r * .6 + texture2D( tN, q * 3.1 ).g * .4; c = mix( c, amb + uSun * .16, smoothstep( .52, .86, ci ) * .34 * smoothstep( .10, .45, y ) * uCloud ); c = mix( c, cl, A ); }`}
        c = mix( c, uLow, smoothstep( .0, -.12, y ) * ${m?"1.":".0"} ); gl_FragColor = vec4( c, 1. ); }`})),a=r(!1);a.renderOrder=-10,a.frustumCulled=!1;let o=new qn,l=r(!0);o.add(l);let c=new Ur(s),u=()=>c.fromScene(o,0,.1,4e3).texture,h=null,f=new dt(new tn(2,2),new zt({depthTest:!1,depthWrite:!1,blending:xi,uniforms:{a:{value:null},b:{value:null},k:{value:0},f:{value:0},l:{value:0}},vertexShader:"varying vec2 u; void main(){ u = position.xy; gl_Position = vec4( position.xy, 0., 1. ); }",fragmentShader:"varying vec2 u; uniform samplerCube a, b; uniform float k, l; uniform int f; void main(){ vec3 d = f == 0 ? vec3( 1., -u.y, -u.x ) : f == 1 ? vec3( -1., -u.y, u.x ) : f == 2 ? vec3( u.x, 1., u.y ) : f == 3 ? vec3( u.x, -1., -u.y ) : f == 4 ? vec3( u.x, -u.y, 1. ) : vec3( -u.x, -u.y, -1. ); gl_FragColor = mix( textureLod( a, d, l ), textureLod( b, d, l ), k ); }"})),d=new qn,g=new Rn(-1,1,1,-1,0,1);return f.frustumCulled=!1,d.add(f),{mesh:a,U:i,bake:u,blend:(m,p,x)=>{h||(h=new Js(m.mipmaps[0].width,{type:ln,minFilter:Cn,generateMipmaps:!1,depthBuffer:!1}),h.texture.mipmaps=m.mipmaps.map(_=>({..._})),h.texture.isPMREMTexture=!0);let y=f.material.uniforms;return y.a.value=m,y.b.value=p,y.k.value=x,h.texture.mipmaps.forEach((_,M)=>{y.l.value=M,h.viewport.set(0,0,_.width,_.width);for(let S=0;S<6;S++)y.f.value=S,s.setRenderTarget(h,S,M),s.render(d,g)}),s.setRenderTarget(null),h.texture}}}var fp=new Gt;fp.setAttribute("position",new At([-1,-1,0,3,-1,0,-1,3,0],3));var Lv="varying vec2 vUv; void main(){ vUv = position.xy * .5 + .5; gl_Position = vec4( position.xy, 0., 1. ); }",Gr=14,Vr=(s,e,t={})=>{let n=new dt(fp,new zt({uniforms:s,vertexShader:Lv,fragmentShader:e,depthTest:!1,depthWrite:!1,...t}));n.frustumCulled=!1;let i=new qn;return i.add(n),{s:i,u:s,m:n.material}},Mh=`uniform sampler2D tDepth; uniform mat4 uPI; vec3 viewAt( vec2 uv ){ float d = texture2D( tDepth, uv ).x; vec4 p = uPI * vec4( uv * 2. - 1., d * 2. - 1., 1. ); return p.xyz / p.w; }
  float ign( vec2 p ){ return fract( 52.9829189 * fract( dot( p, vec2( .06711056, .00583715 ) ) ) ); }`;function pp(s,e){let t=new Rn(-1,1,1,-1,0,1),n=ln,i=(C={})=>new cn(4,4,{type:n,depthBuffer:!1,minFilter:en,magFilter:en,...C}),r=C=>({value:C}),a=i({depthBuffer:!0,samples:e.msaa});a.depthTexture=new gi(4,4,jn);let o=i(),l=i(),c=i(),u=e.lite?5:6,h=[...Array(u)].map(()=>i()),f=[...Array(u-1)].map(()=>i()),d={tDepth:r(a.depthTexture),uPI:r(new Xe),uVI:r(new Xe)},g=Vr({...d,tCol:r(a.texture),uRes:r(new Ye),uP:r(new Ye),uSh:r(new Ye),uT:r(0),uAO:r(1),tShadow:r(null),uSM:r(new Xe),uHas:r(0),uSunDir:r(new U(0,1,0)),uSunCol:r(new ze),uVol:r(.5),uFar:r(120),uLamp:r([...Array(Gr)].map(()=>new yt)),uLampC:r([...Array(Gr)].map(()=>new U))},`precision highp sampler2DShadow; varying vec2 vUv; ${Mh} uniform mat4 uVI, uSM; uniform vec2 uRes, uP, uSh; uniform float uT, uAO, uVol, uFar, uHas; uniform sampler2D tCol; uniform sampler2DShadow tShadow; uniform vec3 uSunDir, uSunCol; uniform vec4 uLamp[ ${Gr} ]; uniform vec3 uLampC[ ${Gr} ];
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
      for( int i = 0; i < ${Gr}; i ++ ){ vec4 l = uLamp[ i ]; if( l.w <= 0. ) continue; vec3 q = ro - l.xyz; float b = dot( rd, q ), c2 = dot( q, q ), s = 1. / sqrt( max( c2 - b * b, .012 ) ); vol += uLampC[ i ] * l.w * s * ( atan( ( D + b ) * s ) - atan( b * s ) ); }
      gl_FragColor = vec4( vol + gi, ao ); }`),b=Vr({...d,t:r(o.texture),uPx:r(new Ye)},`varying vec2 vUv; ${Mh} uniform sampler2D t; uniform vec2 uPx; void main(){ float z = viewAt( vUv ).z, W = 0.; vec4 s = vec4( 0. ); for( int x = -2; x <= 2; x ++ ) for( int y = -2; y <= 2; y ++ ){ vec2 u = vUv + vec2( x, y ) * uPx; float w = 1. / ( 1. + abs( viewAt( u ).z - z ) * 6. / max( -z * .06, .25 ) ); s += texture2D( t, u ) * w; W += w; } gl_FragColor = s / W; }`),m=Vr({...d,t:r(a.texture),tL:r(l.texture),uFog:r(new ze),uGlow:r(new ze),uSunDir:g.u.uSunDir,uDens:r(.0011),uFall:r(.012)},`varying vec2 vUv; ${Mh} uniform mat4 uVI; uniform sampler2D t, tL; uniform vec3 uFog, uGlow, uSunDir; uniform float uDens, uFall;
    void main(){ vec3 c = texture2D( t, vUv ).rgb; vec4 l = texture2D( tL, vUv ); float d = texture2D( tDepth, vUv ).x; vec3 p = viewAt( vUv ), ro = uVI[3].xyz, rd = ( uVI * vec4( normalize( p ), 0. ) ).xyz; float D = length( p );
      c *= mix( l.a, 1., smoothstep( 1.2, 3., max( c.r, max( c.g, c.b ) ) ) );
      if( d < .99999 ){ float k = rd.y * uFall, od = uDens * exp( -max( ro.y, 0. ) * uFall ) * ( abs( k ) > 1e-4 ? ( 1. - exp( -D * k ) ) / k : D ); float s = pow( max( dot( rd, uSunDir ), 0. ), 6. ); c = mix( c, uFog + uGlow * s, 1. - exp( -max( od, 0. ) ) ); }
      c = min( max( c + l.rgb, vec3( 0. ) ), vec3( 60. ) ); gl_FragColor = vec4( c.r + c.g + c.b >= 0. ? c : vec3( 0. ), 1. ); }`),p=Vr({t:r(null),uPx:r(new Ye),uFirst:r(0)},`varying vec2 vUv; uniform sampler2D t; uniform vec2 uPx; uniform float uFirst; vec3 s( float x, float y ){ return texture2D( t, vUv + vec2( x, y ) * uPx ).rgb; }
    vec3 k( vec3 c ){ float b = max( c.r, max( c.g, c.b ) ); return c * mix( 1., max( b - 1.15, 0. ) / max( b, 1e-3 ), uFirst ); }
    void main(){ vec3 a = k( s( 0., 0. ) ) * .125 + ( k( s( -1., -1. ) ) + k( s( 1., -1. ) ) + k( s( -1., 1. ) ) + k( s( 1., 1. ) ) ) * .125 + ( k( s( -2., 0. ) ) + k( s( 2., 0. ) ) + k( s( 0., -2. ) ) + k( s( 0., 2. ) ) ) * .0625 + ( k( s( -2., -2. ) ) + k( s( 2., -2. ) ) + k( s( -2., 2. ) ) + k( s( 2., 2. ) ) ) * .03125; gl_FragColor = vec4( min( a, vec3( 24. ) ), 1. ); }`),x=Vr({t:r(null),tB:r(null),uPx:r(new Ye),uK:r(.8)},"varying vec2 vUv; uniform sampler2D t, tB; uniform vec2 uPx; uniform float uK; vec3 s( float x, float y ){ return texture2D( t, vUv + vec2( x, y ) * uPx ).rgb; } void main(){ vec3 a = s( 0., 0. ) * .25 + ( s( -1., 0. ) + s( 1., 0. ) + s( 0., -1. ) + s( 0., 1. ) ) * .125 + ( s( -1., -1. ) + s( 1., -1. ) + s( -1., 1. ) + s( 1., 1. ) ) * .0625; gl_FragColor = vec4( texture2D( tB, vUv ).rgb + a * uK, 1. ); }"),y=Vr({t:r(c.texture),tB:r(f[0].texture),uBloom:r(.16),toneMappingExposure:r(1),uLift:r(new U),uGain:r(new U(1,1,1)),uSat:r(1.15),uCon:r(1.08),uVig:r(.25),uT:r(0),uPx:r(new Ye),uSharp:r(0)},`varying vec2 vUv; uniform sampler2D t, tB; uniform float uBloom, uSat, uCon, uVig, uT; uniform vec3 uLift, uGain; uniform vec2 uPx; uniform float uSharp;
    #include <tonemapping_pars_fragment>
    float ign( vec2 p ){ return fract( 52.9829189 * fract( dot( p, vec2( .06711056, .00583715 ) ) ) ); }
    void main(){ vec3 c = texture2D( t, vUv ).rgb;
      if( uSharp > .01 ){ vec3 a = texture2D( t, vUv + vec2( uPx.x, 0. ) ).rgb, b = texture2D( t, vUv - vec2( uPx.x, 0. ) ).rgb, d = texture2D( t, vUv + vec2( 0., uPx.y ) ).rgb, e = texture2D( t, vUv - vec2( 0., uPx.y ) ).rgb; vec3 lo = min( c, min( min( a, b ), min( d, e ) ) ), hi = max( c, max( max( a, b ), max( d, e ) ) ); c = clamp( c + ( c - ( a + b + d + e ) * .25 ) * uSharp, mix( lo, c, .35 ), mix( hi, c, .35 ) ); }
      c += texture2D( tB, vUv ).rgb * uBloom; vec2 q = vUv - .5; c *= 1. - uVig * smoothstep( .15, .75, dot( q, q ) * 1.6 ); c = AgXToneMapping( c );
      c = pow( max( c, 0. ), vec3( 1. / 2.2 ) ); c = c * uGain + uLift * ( 1. - c ); c = ( c - .5 ) * uCon + .5; float l = dot( c, vec3( .2126, .7152, .0722 ) ); c = mix( vec3( l ), c, uSat ); c = pow( clamp( c, 0., 1. ), vec3( 2.2 ) );
      gl_FragColor = vec4( c, 1. );
      #include <colorspace_fragment>
      gl_FragColor.rgb += ( ign( gl_FragCoord.xy + fract( uT ) * 60. ) - .5 ) / 160.; }`,{toneMapped:!1}),_=0,M=0,S=new Ye,v=(C,I)=>{if(C===_&&I===M)return;_=C,M=I,a.setSize(C,I),c.setSize(C,I);let z=Math.max(2,C>>1),N=Math.max(2,I>>1);o.setSize(z,N),l.setSize(z,N),g.u.uRes.value.set(z,N),b.u.uPx.value.set(1/z,1/N),h.forEach((A,B)=>A.setSize(Math.max(2,C>>B+1),Math.max(2,I>>B+1))),f.forEach((A,B)=>A.setSize(h[B].width,h[B].height))},E=(C,I)=>{s.setRenderTarget(I),s.render(C.s,t)};return{size:v,render:(C,I,z)=>{s.setRenderTarget(a),s.clear(),s.render(C,I),d.uPI.value.copy(I.projectionMatrixInverse),d.uVI.value.copy(I.matrixWorld),g.u.uP.value.set(I.projectionMatrix.elements[0],I.projectionMatrix.elements[5]),g.u.uSh.value.set(I.projectionMatrix.elements[8],I.projectionMatrix.elements[9]);let N=z.shadow.map;g.u.uHas.value=N?.depthTexture?1:0,N?.depthTexture&&(g.u.tShadow.value=N.depthTexture,g.u.uSM.value.copy(z.shadow.getMatrix(1))),E(g,o),E(b,l),E(m,c),h.forEach((A,B)=>{let D=B?h[B-1]:c;p.u.t.value=D.texture,p.u.uPx.value.set(1/D.width,1/D.height),p.u.uFirst.value=B?0:1,E(p,A)});for(let A=u-2;A>=0;A--){let B=A===u-2?h[u-1]:f[A+1];x.u.t.value=B.texture,x.u.tB.value=h[A].texture,x.u.uPx.value.set(1/B.width,1/B.height),E(x,f[A])}E(y,null)},compile:()=>[g,b,m,p,x,y].map(C=>{s.setRenderTarget(C===y?null:o);let I=s.compileAsync(C.s,t);return s.setRenderTarget(null),I}),light:g.u,mix:m.u,out:y.u,LAMPS:Gr,target:a}}var _i=Math.PI,mp=13,Dv=.085,gp=.38,Nv={pickup:{fx:1.66,rx:-1.62,w:.8,k:1},sedan:{fx:1.36,rx:-1.34,w:.765,k:.842}},li=s=>({value:s});async function Fv(s,e,t){let{renderer:n,world:i,envs:r,tier:a}=s,{P:o,M:l,crew:c}=i,u=[],h=r.find(A=>A[0]>=4.2)?.[1]||r[0][1],f=A=>{let B={};return D=>B[D]||=(()=>{let W=l[D]||l.acero,k=W.clone(),H=W.onBeforeCompile;return/^(luz|ventana|follaje)$/.test(D)&&(k.onBeforeCompile=(j,ee)=>{H.call(k,j,ee),j.uniforms.uLit&&(j.uniforms.uLit=li(A))},k.customProgramCacheKey=()=>"mini-"+D),D==="luz"&&(k.emissiveIntensity=A*7),k})()},d=new Map,g=A=>(d.has(A)||d.set(A,A.clone()),d.get(A));function b(A,B,D,W){let k=document.getElementById(A);if(!k)return;let H=new qn,j=new $t(mp,2,1,400),ee=f(D?1:0),xe=[],J={uRes:li(new Ye(1,1)),uT:li(.35),uMin:li(1.3),uWire:li(new ze(D?"#5d6f9e":"#2a3350")),uSky:li(new ze("#8fa3b8")),uPulse:li(new ze("#2f7dff")),uPower:li(D?7:5)};H.environment=D?h:r[0][1],H.environmentIntensity=D?1.5:.85;let ce=new Gs(D?"#a9c0ff":"#ffeacb",D?1.5:4.4);ce.position.set(D?22:-24,34,26),ce.castShadow=!0,ce.shadow.mapSize.set(a.low?1024:2048,a.low?512:1024),ce.shadow.bias=-6e-4,ce.shadow.normalBias=.03,ce.shadow.radius=2.5,H.add(ce,ce.target);let Q=new dt(new tn(260,34).rotateX(-_i/2),new ba({color:"#050e33",opacity:D?.55:.24}));Q.receiveShadow=!0,H.add(Q);let pe={canvas:k,ctx:k.getContext("2d"),scene:H,cam:j,sun:ce,H:B,own:J,ticks:xe,foot:D?.1:.055,on:!1,dirty:!0,half:40,w:0,h:0,t:0},he=(He,{x:Te=0,y:Fe=0,z:ct=0,ry:nt=0,s:ut=1,tint:Dt,parent:Ht=H}={})=>{let G=new wt;G.position.set(Te,Fe,ct),G.rotation.y=nt,G.scale.setScalar(ut);for(let vt of o[He]){let ft=ee(vt.material);Dt&&/^(repello|carro)$/.test(vt.material)&&(ft=ft.clone(),ft.color.set(Dt));let ht=/^(luz|ventana)$/.test(vt.material)?new gn(vt.geometry,ft,1):new dt(vt.geometry,ft);ht.isInstancedMesh?(ht.setMatrixAt(0,vt.matrix),ht.frustumCulled=!1):(ht.matrixAutoUpdate=!1,ht.matrix.copy(vt.matrix));let ye=Rt=>{vt.geometry.index=vt.levels[Math.min(Rt,vt.levels.length-1)],vt.geometry.index.count||(vt.geometry.index=vt.levels[0])};ht.onBeforeRender=()=>ye(B<8?0:1),ht.onBeforeShadow=()=>ye(1),ht.castShadow=!/^(logo|cristal|malla)$/.test(vt.material),ht.receiveShadow=vt.material!=="cristal",G.add(ht)}return Ht.add(G),G},we=({dress:He,...Te})=>{let Fe=c.add({y:0,parent:H,dress:He,...Te});return c.list.splice(c.list.indexOf(Fe),1),Fe.g.traverse(ct=>{ct.isMesh&&(ct.frustumCulled=!1,ct.castShadow=!0,He||(ct.material=g(ct.material)))}),Fe.mixer.update(0),xe.push(ct=>Fe.mixer.update(ct)),Fe},Je=(He,Te,Fe,ct)=>xe.push(nt=>{let ut=pe.half+ct;He.position.x+=Te*Fe*nt,He.position.x*Te>ut&&(He.position.x=-Te*ut)}),Ce=He=>{let Te=He.dir||1,Fe=we({clip:"camina",...He,ry:Te*_i/2});return Je(Fe.g,Te,c.stride()*(He.s||1),2),Fe},ke=(He,{x:Te=0,z:Fe=0,dir:ct=1,ry:nt=ct>0?0:_i,speed:ut=0,tint:Dt}={})=>{let Ht=Nv[He],G=new wt,vt=he(He,{tint:Dt,parent:G}),ft=[];G.position.set(Te,0,Fe),G.rotation.y=nt,H.add(G);for(let ht of[Ht.fx,Ht.rx])for(let ye of[-1,1]){let Rt=new wt;Rt.position.set(ht,gp*Ht.k,ye*Ht.w),Rt.rotation.y=ye>0?0:_i,Rt.scale.setScalar(Ht.k),ft.push([he("rueda",{parent:Rt}),ye]),G.add(Rt)}if(ys([ri(0,.012,0,0,He==="sedan"?.86:1)],G).frustumCulled=!1,D){let ht=new dt(new tn(11,4.4).rotateX(-_i/2).translate(7.6,.03,0),new zt({transparent:!0,depthWrite:!1,blending:bi,vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1. ); }",fragmentShader:"varying vec2 u; void main(){ float k = pow( 1. - u.x, 1.6 ) * smoothstep( 0., .06, u.x ) * smoothstep( .5, .12, abs( u.y - .5 ) ); gl_FragColor = vec4( vec3( 1., .86, .62 ) * 1.4, k * .5 ); }"}));G.add(ht)}if(ut){Je(G,ct,ut,9);let ht=0;xe.push((ye,Rt)=>{ht+=ut*ye;for(let[ne,Ue]of ft)ne.rotation.z=-ht/(gp*Ht.k)*Ue;vt.position.y=Math.sin(Rt*7)*.008,vt.rotation.z=Math.sin(Rt*2.3)*.004})}return G},te=new zt({transparent:!0,depthWrite:!1,blending:bi,vertexShader:"varying vec2 u; void main(){ u = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1. ); }",fragmentShader:"varying vec2 u; void main(){ float d = 1. - smoothstep( 0., 1., length( u ) ); gl_FragColor = vec4( vec3( 1., .72, .4 ), d * d * .55 ); }"});W({s:pe,scene:H,model:he,person:we,walker:Ce,vehicle:ke,lamp:(He,Te,Fe,ct)=>{if(he("luminaria",{x:He,y:Te,z:Fe}),!D)return;let nt=new dt(new tn(13,8).rotateX(-_i/2),te);if(nt.position.set(He,.02,Fe+2),H.add(nt),ct){let ut=new ps("#ffc182",90,17,1.7);ut.position.set(He,Te-.3,Fe+2.4),H.add(ut)}},steel:()=>new Ys({acero:ee("acero"),aislador:ee("aislador"),concreto:ee("concreto")},!0),mat:ee,wires:()=>Wc(J),tick:He=>xe.push(He)}),u.push(pe)}let m=(A,B)=>D=>Math.floor(D/A*B)%2?"#f1f2f2":"#c43d16",p=(A,B,D,W=10.5)=>{let k=A.steel(),H=J=>tt(1.15,.34,Math.pow(J/W,.85)),j=[...Array(9)].map((J,ce)=>[W*ce/8,H(W*ce/8)]);k.lattice(q(B,0,D),j,.11,.05,m(W,7),{plates:!1}),k.rod(q(B,W,D),q(B,W+1.4,D),.025),k.build(A.scene);for(let J=0;J<3;J++){let ce=J*_i*2/3+.5;A.model("antena",{x:B+Math.sin(ce)*.85,y:W-.9,z:D+Math.cos(ce)*.85,ry:ce,s:.75})}[[6.4,.7,.8],[7.6,-.9,.62],[4.9,-.35,.7]].forEach(([J,ce,Q])=>A.model("parabola",{x:B+Math.sin(ce)*(H(J)+.3),y:J,z:D+Math.cos(ce)*(H(J)+.3),ry:ce,s:Q}));let ee=new It({color:"#5a0806",emissive:"#ff2a12"}),xe=new dt(new ks(.13,12,8),ee);xe.position.set(B,W+.2,D),A.scene.add(xe),A.tick((J,ce)=>{ee.emissiveIntensity=.4+9*Math.pow(.5+.5*Math.sin(ce*2.1),3)})},x=(A,B)=>{let D=new wt;D.position.set(B,0,0),A.scene.add(D),A.model("poste_trafo",{parent:D}),A.model("camion_canasta",{x:-4.6,z:1.9,parent:D}),ys([ri(-4.9,.012,1.9,0,1.25)],D).frustumCulled=!1;let W=A.model("canasta_brazo",{x:-5.7,y:1.05,z:1.9,ry:.3,parent:D}),k=A.person({who:"electricista",clip:"trabaja",x:4.8,y:8.1,ry:_i/2-.1,t:5,parent:W});return e||A.tick((H,j)=>{W.rotation.y=.3+Math.sin(j*.35)*.07}),[-9.6,-7.9,1.8,3.4].forEach((H,j)=>A.model("cono",{x:H,z:j%3?3.7:3,parent:D})),k};b("mini-calle",13.4,!0,A=>{let B=A.wires(),D=[-78,-52,-26,0,26,52,78].map(k=>k+14);D.forEach((k,H)=>{k!==14&&(A.model(H%2?"poste":"poste_trafo",{x:k,z:0}),A.lamp(k,7.05,.2,Math.abs(k)<45))});for(let k=0;k<D.length-1;k++)for(let[H,j,ee]of[[11.2,1.12,.02],[11.2,-.42,.02],[11.2,-1.12,.02],[7.6,0,.03]])B.add(q(D[k]+.17,H,j),q(D[k+1]+.17,H,j),.7,ee,18);B.build(A.scene),x(A,14);let W=new ps("#ffe2b8",160,20,1.6);W.position.set(8,6,8),A.scene.add(W),A.person({who:"obrero",clip:"senala",x:17.2,z:3,ry:-2.2,t:9}),A.person({who:"ingeniera",clip:"revisa",hold:"tablilla",x:18.6,z:3.4,ry:-1.6,t:3}),A.vehicle("sedan",{x:-20,z:7.2,dir:1,speed:6.4,tint:"#8f1f1c"}),A.vehicle("sedan",{x:30,z:4.9,dir:-1,speed:5.2,tint:"#dfe4ea"})}),b("mini-tres",11.6,!1,A=>{p(A,-11,-.6,9.4),A.model("gabinete",{x:-8.9,z:.6}),A.model("gabinete",{x:-7.8,z:.6}),A.person({who:"electricista",clip:"trabaja",x:-8.4,z:1.75,ry:_i,t:3}),A.model("trafo",{x:0,y:-.32,z:-1.6,ry:.28,s:.86}),A.person({who:"ingeniera",clip:"revisa",hold:"tablilla",x:-2.2,z:3.2,ry:.6,t:2}),A.person({who:"obrero",clip:"senala",x:-.7,z:3.3,ry:-1.2,t:4});let B=.52,D=new wt;D.position.set(10.4,0,-1),D.scale.setScalar(B),A.scene.add(D),A.model("grua_base",{x:1.55,parent:D}),ys([ri(0,.02,0,0,2)],D).frustumCulled=!1;let W=A.model("grua_torre",{y:1.5,ry:2.5,parent:D});e||A.tick((k,H)=>{W.rotation.y=2.55+Math.sin(H*.22)*.5}),A.model("tarima_bloque",{x:7.2,z:2.6}),A.model("tarima_sacos",{x:8.7,z:2.7,ry:.1}),A.person({who:"obrero",clip:"habla",x:10.6,z:2.9,ry:1,t:6}),A.person({who:"electricista",clip:"escucha",x:12,z:2.7,ry:-1.3,t:1})}),b("mini-linea",12.6,!1,A=>{let D=new wt;D.scale.setScalar(.3),D.position.z=-5,A.scene.add(D);let W=A.steel(),k=A.wires(),H=[-300,-210,-120,-30,60,150,240,330],j=H.map(ee=>{let xe=q(ee,0,0),J=[[0,3.6],[6,2.9],[11,2.32],[15.2,1.83],[18.6,1.44],[21.4,1.12],[25.8,1.03],[30.2,.93],[32.4,.86],[36.2,.05]];W.lattice(xe,J,.26,.13,void 0,{plates:!1});let ce=[];for(let[Q,pe]of[[21.4,6.2],[25.8,7.4],[30.2,5.4]])for(let he of[-1,1]){let we=q(ee,Q,he*pe),Je=q(ee+he*pe*.55,Q,he*pe*.6);for(let ke of[-1.05,1.05])W.bar(q(ee+ke,Q,he),Je,.15),W.bar(q(ee+ke*.9,Q+1.85,he),Je,.12);let Ce=Je.clone().setY(Q-2);W.string(Je,Ce),ce.push(Ce),we.x+=0}return ce.push(q(ee,36.2,0)),ce});for(let ee=0;ee<H.length-1;ee++)for(let xe=0;xe<7;xe++)k.add(j[ee][xe],j[ee+1][xe],xe===6?2:4,xe===6?.02:.03,26,xe!==6);W.build(D),k.build(D),[[-62,"ocote",.42],[-47,"laurel",.4],[-33.5,"mango",.42],[-22,"ocote",.36],[-4,"guanacaste",.4],[8,"laurel",.36],[25,"ocote",.44],[37,"mango",.4],[52,"guanacaste",.42],[66,"ocote",.4]].forEach(([ee,xe,J],ce)=>A.model("arbol_"+xe,{x:ee,z:-8+ce%3*1.4,s:J,ry:ce*1.7})),A.vehicle("pickup",{x:-16,z:2.4,speed:5.6}),A.person({who:"obrero",clip:"senala",x:14.6,z:1,ry:-.9,t:2}),A.person({who:"electricista",clip:"mira",x:16,z:.7,ry:-.5,t:5}),A.model("carrete",{x:18.2,z:.6,ry:.4}),A.model("materiales",{x:19.8,z:.4})}),b("mini-poste",12.2,!1,A=>{x(A,3.4);let B=A.wires();for(let D of[-1,1])for(let[W,k,H]of[[11.2,1.12,.02],[11.2,-1.12,.02],[7.6,0,.03]])B.add(q(3.57,W,k),q(3.57+D*46,W+(D>0?-.2:0),k),1.6,H,24);B.build(A.scene),A.person({who:"ingeniera",clip:"revisa",hold:"tablilla",x:7.4,z:2.4,ry:-1,t:3}),A.person({who:"obrero",clip:"senala",x:6,z:2.6,ry:-1.8,t:9}),A.model("carrete",{x:9.6,z:1.4,ry:.5}),A.walker({who:"obrero",x:-14,z:4.4})}),b("mini-equipo",6.3,!1,A=>{A.model("murete",{x:3.6,z:-.4,ry:-.18}),A.model("medidor_cara",{x:3.6,z:-.4,ry:-.18}),A.model("medidor_vidrio",{x:3.6,z:-.4,ry:-.18}),A.person({who:"electricista",clip:"trabaja",x:3.75,z:.85,ry:_i-.1,t:1}),A.vehicle("pickup",{x:-3.3,z:-1.2,ry:.22}),A.person({who:"ingeniera",clip:"habla",x:.3,z:1.3,ry:1.2,t:4}),A.person({who:"obrero",clip:"escucha",x:1.5,z:1.2,ry:-1.3,t:7}),A.model("cono",{x:5.4,z:1.2})}),b("mini-barrio",13.9,!0,A=>{let B=["casa_a","casa_c","casa_b","casa_d"],D=["#f0e6d0","#d9e3ea","#e9d2a8","#cfe0d4","#e8c9b4","#f3efe6"];for(let ee=-5;ee<=5;ee++)ee!==1&&A.model(B[(ee+8)%4],{x:ee*14,z:-9,tint:D[(ee+12)%6]});p(A,14,-8,11),[-63,-21,7,35,49].forEach((ee,xe)=>A.model("arbol_"+["mango","laurel","laurel","mango","ocote"][xe],{x:ee,z:-4.6,s:.5,ry:xe}));let W=A.wires(),k=[-75,-49,-23,3,29,55,81];k.forEach((ee,xe)=>{A.model(xe%2?"poste_trafo":"poste",{x:ee,z:.2}),A.lamp(ee,7.05,.4,Math.abs(ee)<50)});for(let ee=0;ee<k.length-1;ee++)for(let[xe,J,ce]of[[11.2,1.3,.02],[11.2,-.9,.02],[7.6,.2,.03]])W.add(q(k[ee]+.17,xe,J),q(k[ee+1]+.17,xe,J),.7,ce,18);W.build(A.scene);let H="#2b3a55",j="#6b6048";A.walker({who:"electricista",x:-12,z:2.2,t:3,dress:{shirt:"#c9402f",pants:H,skin:"#4a2c1e",hair:""}}),A.walker({who:"ingeniera",x:16,z:1.7,dir:-1,t:6,s:.94,dress:{shirt:"#e7d9c4",pants:H,skin:"#b98262",hair:"#1d120c"}}),A.person({who:"obrero",clip:"habla",x:-5.6,z:1.4,ry:1.3,t:3,dress:{shirt:"#3f7a5a",pants:j,skin:"#8a5a3c",hair:""}}),A.person({who:"ingeniera",clip:"escucha",x:-4.4,z:1.4,ry:-1.4,t:5,s:.94,dress:{shirt:"#4f7fb8",pants:H,skin:"#b98262",hair:"#1d120c"}}),A.vehicle("sedan",{x:6,z:7.4,dir:1,speed:6,tint:"#3c5a86"}),A.vehicle("pickup",{x:-28,z:5,dir:-1,speed:5})});let y=new cn(4,4,{type:ln,samples:4}),_=n.domElement,M=new Rn(-1,1,1,-1,0,1),S=new qn,v=new zt({depthTest:!1,depthWrite:!1,blending:xi,toneMapped:!1,uniforms:{t:li(y.texture),uBox:li(new yt),toneMappingExposure:li(1.15),uNight:li(0)},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = vec4( position.xy, 0., 1. ); }",fragmentShader:`varying vec2 u; uniform sampler2D t; uniform vec4 uBox; uniform float uNight;
    #include <tonemapping_pars_fragment>
    void main(){ vec4 p = texture2D( t, uBox.xy + u * uBox.zw ); float a = clamp( p.a, 0., 1. ); vec3 c = AgXToneMapping( max( p.rgb, 0. ) / max( a, 1e-3 ) );
      c = pow( max( c, 0. ), vec3( 1. / 2.2 ) ); c = ( c - .5 ) * mix( 1.34, 1.2, uNight ) + .5 + uNight * vec3( 0., .004, .02 ); float l = dot( c, vec3( .2126, .7152, .0722 ) ); c = pow( clamp( mix( vec3( l ), c, 1.3 ), 0., 1. ), vec3( 2.2 ) );
      gl_FragColor = vec4( c, 1. );
      #include <colorspace_fragment>
      gl_FragColor = vec4( gl_FragColor.rgb * a, a ); }`});S.add(new dt(new tn(2,2),v)),S.children[0].frustumCulled=!1;let E=new ze,F={x:0,to:0};!e&&matchMedia("(hover: hover)").matches&&addEventListener("pointermove",A=>{F.to=A.clientX/innerWidth-.5},{passive:!0});function P(A){let B=A.canvas.getBoundingClientRect(),D=Math.min(devicePixelRatio||1,a.low?2:a.lite?1.5:2),W=Math.round(B.width*D),k=Math.round(B.height*D);if(!W||!k)return!1;if(W===A.w&&k===A.h)return B;A.w=A.canvas.width=W,A.h=A.canvas.height=k,A.dirty=!0,A.own.uRes.value.set(W,k),A.own.uMin.value=1.1*D;let H=[Math.max(y.width,W),Math.max(y.height,k)];(H[0]!==y.width||H[1]!==y.height)&&y.setSize(...H);let j=+A.canvas.dataset.span||0;A.view=Math.max(A.H,j*k/W),A.half=A.view*W/k/2,A.cam.aspect=W/k,A.pan=A.half<22&&+A.canvas.dataset.pan||0;let ee=A.sun.shadow.camera,xe=Math.min(A.half+5,62);return ee.left=-xe,ee.right=xe,ee.top=24,ee.bottom=-16,ee.near=1,ee.far=110,ee.updateProjectionMatrix(),B}function C(A,B){let D=A.view/2/Math.tan(mp*_i/360),W=e?0:(B.top+B.height/2)/innerHeight-.5,k=W*.09+F.x*.1;A.cam.position.set(A.pan+Math.sin(k)*D,A.view/2+Math.sin(Dv)*D,Math.cos(k)*D),A.cam.lookAt(A.pan,A.view/2-A.view*A.foot,0),A.cam.far=D+60,A.cam.near=Math.max(1,D-40),A.cam.updateProjectionMatrix(),A.own.uT.value=e?.35:A.t;let H=n.getClearAlpha();n.getClearColor(E),n.setClearColor(0,0),y.viewport.set(0,0,A.w,A.h),y.scissor.set(0,0,A.w,A.h),y.scissorTest=!0,n.shadowMap.needsUpdate=!0,n.setRenderTarget(y),n.clear(),n.render(A.scene,A.cam),n.setRenderTarget(null),v.uniforms.uNight.value=A.scene.environment===h?1:0,A.ctx.clearRect(0,0,A.w,A.h);let j=_.width,ee=_.height,xe=n.getPixelRatio();for(let J=0;J<A.h;J+=ee)for(let ce=0;ce<A.w;ce+=j){let Q=Math.min(j,A.w-ce),pe=Math.min(ee,A.h-J);v.uniforms.uBox.value.set(ce/y.width,(A.h-J-pe)/y.height,Q/y.width,pe/y.height),n.setViewport(0,0,Q/xe,pe/xe),n.render(S,M),A.ctx.drawImage(_,0,ee-pe,Q,pe,ce,J,Q,pe)}n.setViewport(0,0,j/xe,ee/xe),n.setClearColor(E,H),A.live||(A.live=!0,A.canvas.classList.add("is-live"))}let I=new IntersectionObserver(A=>A.forEach(B=>{let D=u.find(W=>W.canvas===B.target);D.on=B.isIntersecting,D.dirty=!0}),{rootMargin:"60px 0px"});for(let A of u){await t(),P(A),n.setRenderTarget(y);let B=n.compileAsync(A.scene,A.cam);n.setRenderTarget(null),await B,await t(),A.ticks.forEach(W=>W(0,A.t));let D=P(A);D&&C(A,D),await t()}u.forEach(A=>I.observe(A.canvas)),addEventListener("resize",()=>u.forEach(A=>A.dirty=!0));let z=0,N=0;return{list:u,render:C,draw(A,B){if(N+=A,z++,(a.lite||B)&&z%2)return;let D=Math.min(N,.1);N=0,F.x=tt(F.x,F.to,1-Math.exp(-D*3)),n.info.reset();for(let W of u){if(!W.on||!D&&!W.dirty)continue;let k=P(W);k&&(W.t+=D,W.dirty=!1,D&&W.ticks.forEach(H=>H(D,W.t)),C(W,k))}}}}var yi=[{p:[-47,10.5,40],t:[12,9.6,-17],f:39},{p:[-25,4.6,24],t:[-7,4.4,4],f:40},{p:[146.5,6.6,42],t:[151,9,-14],f:47},{p:[357.5,3.2,15.5],t:[373,7.2,-2],f:43},{p:[482.6,1.95,16.35],t:[484.6,1.7,13.6],f:37},{p:[565.5,4.2,5],t:[588.5,8.4,-19],f:47},{p:[693,74,4],t:[660,66.5,-27],f:42}].map(s=>({p:q(...s.p),t:q(...s.t),f:s.f})),Uv=(s,e=.36)=>{let t=i=>i/2-e/(2*Math.PI)*Math.sin(Math.PI*i/e);return(s<e?t(s):s<1-e?e/2+s-e:1-e-t(1-s))/(1-e)},xn=yi.length-1,Sh=new Vi(yi.map(s=>s.p),!1,"centripetal"),Ov=s=>s*s*s*(s*(s*6-15)+10),Bv=[1.5,13,16,2.5,5,0],kv=[0,.1,.13,0,.03,0],zv=yi.slice(1).map((s,e)=>{let t=[0],n=Sh.getPoint(e/xn);for(let i=1;i<=120;i++){let r=Sh.getPoint((e+i/120)/xn);t.push(t[i-1]+n.distanceTo(r)),n=r}return t}),Hv=(s,e)=>{let t=e.clone().sub(s).normalize();return{yaw:Math.atan2(t.x,-t.z),pitch:Math.asin(t.y),far:s.distanceTo(e)}},el=yi.map(s=>Hv(s.p,s.t)),xp=s=>Math.atan2(Math.sin(s),Math.cos(s)),Gv=.84,bp=[0,0,-.135,0,.055,0,0,0];function vp(s,e){if(s>=xn){let u=jt(s-xn),h=el[xn],f=el[0],d=u<.5,g=lt(0,.42,u)*(1-lt(.58,1,u));return e.pos.copy(d?yi[xn].p:yi[0].p),e.pos.y+=d?7*lt(0,.5,u):11*(1-lt(.5,1,u)),e.yaw=h.yaw+xp(f.yaw-h.yaw)*Ov(u),e.pitch=tt(d?h.pitch:f.pitch,Gv,g),e.far=d?h.far:f.far,e.f=tt(yi[xn].f,yi[0].f,u),e}let t=Math.min(xn-1,Math.floor(s)),n=s-t,i=zv[t],r=n*i[120],a=0;for(;a<119&&i[a+1]<r;)a++;Sh.getPoint(jt((t+(a+(r-i[a])/Math.max(1e-6,i[a+1]-i[a]))/120)/xn),e.pos);let o=Math.sin(Math.PI*n)**2,l=el[t],c=el[t+1];return e.pos.y+=Bv[t]*o,e.yaw=l.yaw+xp(c.yaw-l.yaw)*n,e.pitch=tt(l.pitch,c.pitch,n)-kv[t]*o,e.far=tt(l.far,c.far,n),e.f=tt(yi[t].f,yi[t+1].f,n),e}var Se=s=>new ze(s),Hn=(s,e,t)=>q(s,e,t).normalize(),Ms=[{k:0,dir:Hn(-.84,.56,.08),sunC:Se("#ffe9c8"),sun:6.2,top:Se("#1a58b4"),hor:Se("#a5c6ea"),low:Se("#6b6f55"),fog:Se("#b4cde6"),glow:Se("#1c160c"),dens:32e-5,env:.72,lit:0,wet:0,vol:.07,cloud:.96,star:0,exp:1.16,lift:[0,.002,.01],gain:[1.02,1.01,.99],sat:1.34,con:1.38},{k:2.1,dir:Hn(-.84,.56,.08),sunC:Se("#fff0d6"),sun:6.3,top:Se("#1853ae"),hor:Se("#a2c5ec"),low:Se("#6b6f55"),fog:Se("#aecae6"),glow:Se("#141008"),dens:3e-4,env:.72,lit:0,wet:0,vol:.06,cloud:.96,star:0,exp:1.14,lift:[0,.002,.01],gain:[1.02,1.01,.99],sat:1.34,con:1.38},{k:3,dir:Hn(-.88,.38,.05),sunC:Se("#ffc684"),sun:5.2,top:Se("#3a70ba"),hor:Se("#efcfa8"),low:Se("#6d5c45"),fog:Se("#c8bcb2"),glow:Se("#4a2c10"),dens:45e-5,env:.74,lit:0,wet:0,vol:.55,cloud:.92,star:0,dusk:.2,exp:1.17,lift:[.002,.002,.012],gain:[1.02,1,.97],sat:1.28,con:1.32},{k:3.28,dir:Hn(-.91,.22,.03),sunC:Se("#ff9e52"),sun:3.9,top:Se("#2b559f"),hor:Se("#d9b196"),low:Se("#4c4746"),fog:Se("#a39aa6"),glow:Se("#5c2f14"),dens:5e-4,env:.8,lit:.1,wet:.15,vol:.5,cloud:.92,star:0,dusk:.62,exp:1.16,lift:[.001,.003,.016],gain:[1.02,1,.99],sat:1.28,con:1.3},{k:3.5,dir:Hn(-.93,.1,.02),sunC:Se("#ff7038"),sun:1.3,top:Se("#1c3f88"),hor:Se("#8f8aa6"),low:Se("#2d3346"),fog:Se("#646c96"),glow:Se("#5a2c18"),dens:55e-5,env:.92,lit:.42,wet:.6,vol:.2,cloud:.88,star:.05,dusk:.8,exp:1.15,lift:[0,.004,.02],gain:[1,1,1.01],sat:1.26,con:1.26},{k:3.68,dir:Hn(-.94,.045,.01),sunC:Se("#ff5a30"),sun:0,top:Se("#132d70"),hor:Se("#55689e"),low:Se("#1e263a"),fog:Se("#38477c"),glow:Se("#38202a"),dens:6e-4,env:.98,lit:.74,wet:1,vol:0,cloud:.8,star:.15,dusk:.55,exp:1.16,lift:[0,.005,.026],gain:[.99,1,1.03],sat:1.12,con:1.24},{k:4,dir:Hn(-.94,.03,0),sunC:Se("#ff5a30"),sun:0,top:Se("#0d2158"),hor:Se("#465480"),low:Se("#1c2130"),fog:Se("#2a3560"),glow:Se("#1c1830"),dens:7e-4,env:.98,lit:.98,wet:1,vol:0,cloud:.64,star:.32,dusk:.2,exp:1.18,lift:[0,.004,.03],gain:[.99,.99,1.05],sat:1.06,con:1.2},{k:4.45,dir:Hn(-.9,.03,-.2),sunC:Se("#ff7a50"),sun:0,top:Se("#0a1846"),hor:Se("#364470"),low:Se("#181d2e"),fog:Se("#212c54"),glow:Se("#141a34"),dens:8e-4,env:1.02,lit:1,wet:1,vol:0,cloud:.55,star:.5,dusk:0,exp:1.2,lift:[0,.004,.03],gain:[.99,.99,1.04],sat:1.06,con:1.18},{k:4.46,dir:Hn(.45,.62,.55),sunC:Se("#9db8ff"),sun:0,top:Se("#0a1846"),hor:Se("#364470"),low:Se("#181d2e"),fog:Se("#212c54"),glow:Se("#141a34"),dens:8e-4,env:1.02,lit:1,wet:1,vol:0,cloud:.55,star:.5,dusk:0,exp:1.2,lift:[0,.004,.03],gain:[.99,.99,1.04],sat:1.06,con:1.18},{k:5,dir:Hn(.45,.62,.55),sunC:Se("#9db8ff"),sun:1,top:Se("#050d2a"),hor:Se("#1b2858"),low:Se("#12162a"),fog:Se("#121b3e"),glow:Se("#10183a"),dens:7e-4,env:1.1,lit:1,wet:1,vol:.5,cloud:.5,star:.8,exp:1.24,lift:[0,.005,.034],gain:[.98,.99,1.06],sat:1.12,con:1.16},{k:6,dir:Hn(.42,.6,.6),sunC:Se("#a9c0ff"),sun:1.05,top:Se("#030820"),hor:Se("#101c46"),low:Se("#0d1124"),fog:Se("#0b1434"),glow:Se("#0c1434"),dens:5e-4,env:.95,lit:1,wet:1,vol:.35,cloud:.46,star:1,exp:1.28,lift:[0,.005,.034],gain:[.98,.99,1.06],sat:1.12,con:1.16},{k:6.36,dir:Hn(.42,.6,.6),sunC:Se("#a9c0ff"),sun:0,top:Se("#0a1a4c"),hor:Se("#3a4a86"),low:Se("#1a2036"),fog:Se("#2a3768"),glow:Se("#1a1c34"),dens:5e-4,env:.95,lit:.8,wet:0,vol:0,cloud:.7,star:.7,exp:1.24,lift:[0,.005,.034],gain:[.98,.99,1.06],sat:1.12,con:1.16},{k:6.361,dir:Hn(-.84,.3,-.45),sunC:Se("#ffb27a"),sun:0,top:Se("#0a1a4c"),hor:Se("#3a4a86"),low:Se("#1a2036"),fog:Se("#2a3768"),glow:Se("#1a1c34"),dens:5e-4,env:.95,lit:.8,wet:0,vol:0,cloud:.7,star:.7,exp:1.24,lift:[0,.005,.034],gain:[.98,.99,1.06],sat:1.12,con:1.16},{k:6.56,dir:Hn(-.84,.42,-.2),sunC:Se("#ffc48e"),sun:3,top:Se("#5b86c0"),hor:Se("#f3c4a4"),low:Se("#5a5148"),fog:Se("#b8a8a8"),glow:Se("#3a2010"),dens:5e-4,env:.8,lit:0,wet:0,vol:.1,cloud:.92,star:0,exp:1.18,lift:[0,.003,.014],gain:[1.02,1,.98],sat:1.02,con:1.16}];Ms.push({...Ms[0],k:7});Ms.forEach(s=>s.dusk??=0);var Vv=Se("#ff8a4a"),Wv=s=>{try{let e=s.getExtension("WEBGL_debug_renderer_info");return String(s.getParameter(e?e.UNMASKED_RENDERER_WEBGL:s.RENDERER))}catch{return""}},qv=s=>/SwiftShader|llvmpipe|softpipe|Basic Render|Software/i.test(s)?"cpu":/Vega \d+ Graphics|\bMX ?\d{3}|GeForce (GT )?\d{3}M|GeForce GT /i.test(s)?"modest":/NVIDIA|GeForce|Quadro|Radeon (RX|Pro|R9|VII)|Arc(\(TM\))? [AB]\d{3}|Apple (M\d|GPU)/i.test(s)?"dedicated":"modest",es=s=>performance.mark("3d "+s);async function kM(s,e,t){es("inicio");let n=matchMedia("(pointer: coarse)").matches||Math.min(innerWidth,screen.width)<760,i=new Dc({canvas:s,alpha:!0,antialias:!1,powerPreference:"high-performance",stencil:!1}),r=i.getContext(),a=Wv(r),o=qv(a);if(o==="cpu")throw i.dispose(),i.forceContextLoss(),new Error("Sin aceleraci\xF3n gr\xE1fica: "+a);let l=n?{low:!0,lite:!0,msaa:4,dpr:1.15,shadow:1024,mirror:.3,plants:.45,grass:9e3}:o==="dedicated"?{low:!1,lite:!1,msaa:4,dpr:1.5,shadow:3072,mirror:.5,plants:1,grass:8e4}:{low:!1,lite:!0,msaa:2,dpr:1,shadow:1024,mirror:.35,plants:.8,grass:26e3};i.shadowMap.enabled=!0,i.shadowMap.type=Vs,i.toneMapping=ti,i.info.autoReset=!1,i.shadowMap.autoUpdate=!1;let c=()=>globalThis.scheduler?.yield?scheduler.yield():new Promise(X=>setTimeout(X)),u=$f(i,l,t),h=X=>({value:X}),f={lamps:[],beacons:[],reflective:[],grass:[],view:{frame:0,eye:q(0,0,0),focal:1e3,px:l.lite?.9:.55,mirror:null,mirrorScale:l.mirror},t:h(0),lit:h(0),wet:h(0),sunDir:h(q(0,1,0)),sunCol:h(Se("#fff")),amb:h(Se("#fff")),mirror:{tMirror:h(null),uMirror:h(0),uMM:h(new Xe)},path:[...Array(420)].map((X,re)=>vp(re/420*xn,{pos:q(0,0,0)}).pos.clone()),tip:[11.05,19.2],bucket:[4.8,0,8.1],board:{p:[6,3,4],r:[0,0,0]},wire:{uRes:h(new Ye),uT:h(0),uMin:h(1.2),uWire:h(Se("#2a2d31")),uSky:h(Se("#8fa3b8")),uPulse:h(Se("#2f7dff")),uPower:h(6)}};f.view.sunC=f.sunCol,f.view.amb=f.amb;let d=await hp(u,f,l,c);es("escena");let g=new qn;g.add(d.root);let b=new $t(40,1,.25,2600),m=new $t;b.layers.enable(1),f.view.mirror=m;let p=new kc("#fff",3);p.castShadow=!0,p.shadow.mapSize.set(l.shadow,l.shadow),p.shadow.bias=-35e-5,p.shadow.normalBias=.045,p.shadow.radius=2.4,g.add(p);let x=new $t,y=p.shadow.updateMatrices.bind(p.shadow),_=q(0,0,0);x.near=.3,p.shadow.updateMatrices=(X,re)=>{re===b&&(x.fov=xe?74:54,x.aspect=b.aspect*1.32,x.far=l.low?95:l.lite?125:175,x.updateProjectionMatrix(),x.matrixWorld.copy(re.matrixWorld),x.matrixWorldInverse.copy(re.matrixWorldInverse),p.shadow.camera.far=x.far),y(X,re===b?x:re)};let M=dp(i,u.T.ruido,u.T.nubes);g.add(M.mesh),M.mesh.layers.enable(2),g.traverse(X=>{X.isMesh&&!X.layers.isEnabled(1)&&!X.userData.noMirror&&X.layers.enable(2),X.isLight&&X.layers.enableAll()});let S=pp(i,l),v=new Hs("#ffdcb0",0,22,.6,.85,1.8);v.position.set(480.9,6.4,19.4),v.target.position.set(484.4,1.3,13.6),v.castShadow=!0,v.shadow.mapSize.set(2048,2048),v.shadow.bias=-9e-4,v.shadow.normalBias=.03,v.shadow.camera.near=.5,v.shadow.radius=2.2,g.add(v,v.target);let E=q(578.5,4.2,-11.5),F=[[[578.5,4.2,-11.5],[586,5,-20],"#fff0d8",1250,.85,.8],[[582,7,4],[596,5,-12],"#ffe9cc",1500,.7,.9],[[668,29,-12],[664,60,-24],"#cfdcff",5200,.42,.9]];F.forEach(([X,re,be,,Ve,me],De)=>{let Ie=q(...re).sub(q(...X)).normalize(),R=Se(be);oi.foco.set([...X,0,Ie.x,Ie.y,Ie.z,Math.cos(Ve),R.r,R.g,R.b,Math.cos(Ve*(1-me))],De*12)});let C=((X,re)=>new zt({transparent:!0,depthWrite:!1,blending:bi,side:Jt,uniforms:{uC:h(Se(X)),uK:h(0),uLit:f.lit},vertexShader:"varying vec2 vUv; varying vec3 n, v; void main(){ vUv = uv; vec4 p = modelViewMatrix * vec4( position, 1. ); n = normalize( normalMatrix * normal ); v = normalize( -p.xyz ); gl_Position = projectionMatrix * p; }",fragmentShader:`varying vec2 vUv; varying vec3 n, v; uniform vec3 uC; uniform float uK; void main(){ float f = pow( clamp( abs( dot( normalize( n ), normalize( v ) ) ), 0., 1. ), 2.4 ); gl_FragColor = vec4( uC * uK * f * ${re}, 1. ); }`}))("#ffcf94","pow( max( vUv.y, 0. ), 2.2 ) * .55"),I=new Ei(.16,3.3,7.2,28,1,!0).translate(0,-3.6,0),z=new gn(I,C,f.lamps.length);C.vertexShader=C.vertexShader.replace("modelViewMatrix * vec4","modelViewMatrix * instanceMatrix * vec4").replace("varying vec2 vUv;",`uniform float uLit; varying float vOn; ${Hr} varying vec2 vUv;`).replace("vUv = uv;","vUv = uv; vOn = townOn( instanceMatrix[3].x, uLit );"),C.fragmentShader=C.fragmentShader.replace("varying vec2 vUv;","varying vec2 vUv; varying float vOn;").replace("uC * uK","uC * uK * vOn"),f.lamps.forEach((X,re)=>z.setMatrixAt(re,new Xe().makeTranslation(X.x,X.y-.06,X.z))),z.frustumCulled=!1,z.renderOrder=4,g.add(z);let N=f.beacons.map((X,re)=>{let be=new dt(new ga(re===1?.5:.11,re===1?.4:.16,6,16),new It({color:"#5a0806",roughness:.2,emissive:"#ff2a12",emissiveIntensity:0}));return be.position.copy(X),g.add(be),be}),{from:A,to:B}=d.link,D=B.clone().sub(A),W=D.length(),k=new dt(new Ei(1.1,.3,W,40,1,!0).rotateX(Math.PI/2).translate(0,0,W/2),new zt({transparent:!0,depthWrite:!1,blending:bi,side:Jt,uniforms:{uT:f.t,uK:h(0)},vertexShader:"varying float z; varying vec3 n, v; void main(){ z = position.z; vec4 p = modelViewMatrix * vec4( position, 1. ); n = normalize( normalMatrix * normal ); v = normalize( -p.xyz ); gl_Position = projectionMatrix * p; }",fragmentShader:"varying float z; varying vec3 n, v; uniform float uT, uK; void main(){ float f = pow( abs( dot( normalize( n ), normalize( v ) ) ), 3. ), a = fract( z / 44. - uT * .5 ), pk = pow( smoothstep( .35, .985, a ), 4. ) * smoothstep( 1., .985, a ), wv = .6 + .4 * sin( z * 1.1 - uT * 9. ); float e = smoothstep( 0., 3., z ); gl_FragColor = vec4( vec3( .16, .42, 1.6 ) * f * e * uK * ( .05 * wv + pk * 1.3 ) + vec3( .8, .95, 1.2 ) * pk * pow( f, 4. ) * uK * 3., 1. ); }"}));k.position.copy(A),k.lookAt(B),k.frustumCulled=!1,k.renderOrder=5,g.add(k),g.traverse(X=>{X.isLight&&X.layers.enableAll()});let H=0,j=0,ee=Math.min(Math.max(1,devicePixelRatio),l.dpr),xe=!1,J=new cn(4,4,{type:ln,samples:0,generateMipmaps:!0,minFilter:Cn});f.mirror.tMirror.value=J.texture;function ce(){let X=s.getBoundingClientRect();if(Math.abs(X.width-H)<1&&Math.abs(X.height-j)<1||(H=X.width,j=X.height,!H||!j))return;i.setPixelRatio(ee),i.setSize(H,j,!1);let re=i.getDrawingBufferSize(f.wire.uRes.value);f.wire.uMin.value=.95*ee,S.size(re.x,re.y),J.setSize(Math.round(re.x*l.mirror),Math.round(re.y*l.mirror)),xe=H/j<.95,b.aspect=H/j}let Q=new Wn,pe=new yt,he=new yt,we=q(),Je=q();function Ce(X,re){m.position.set(b.position.x,2*X-b.position.y,b.position.z),b.getWorldDirection(we),we.y*=-1,m.layers.set(2),re&&m.layers.enable(3),Je.set(0,1,0).applyQuaternion(b.quaternion),Je.y*=-1,m.up.copy(Je),m.lookAt(we.add(m.position)),m.near=b.near,m.far=b.far,m.updateMatrixWorld(),m.projectionMatrix.copy(b.projectionMatrix),f.mirror.uMM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(m.projectionMatrix).multiply(m.matrixWorldInverse),Q.setComponents(0,1,0,-X-.01).applyMatrix4(m.matrixWorldInverse),pe.set(Q.normal.x,Q.normal.y,Q.normal.z,Q.constant);let be=m.projectionMatrix.elements;he.set((Math.sign(pe.x)+be[8])/be[0],(Math.sign(pe.y)+be[9])/be[5],-1,(1+be[10])/be[14]),pe.multiplyScalar(2/pe.dot(he)),be[2]=pe.x,be[6]=pe.y,be[10]=pe.z+1,be[14]=pe.w,m.projectionMatrixInverse.copy(m.projectionMatrix).invert(),f.reflective.forEach(Ve=>Ve.visible=!1),i.setRenderTarget(J),i.clear(),i.render(g,m),f.reflective.forEach(Ve=>Ve.visible=!0)}let ke=q(),te=q(),Ae=q(),Ke=q(),He={pos:q(0,0,0)},Te={x:0,y:0,tx:0,ty:0},Fe=q(),ct=null,nt=!1,ut=0,Dt=-1,Ht=-1,G=!1;!e&&matchMedia("(hover: hover)").matches&&addEventListener("pointermove",X=>{Te.tx=X.clientX/innerWidth*2-1,Te.ty=X.clientY/innerHeight*2-1},{passive:!0});function vt(X){let re=0;for(;re<Ms.length-2&&X>Ms[re+1].k;)re++;let be=Ms[re],Ve=Ms[re+1],me=jt((X-be.k)/(Ve.k-be.k)),De=fe=>tt(be[fe],Ve[fe],me),Ie=(fe,_e)=>_e.copy(be[fe]).lerp(Ve[fe],me),R=De("lit"),K=f.sunDir.value.copy(be.dir).lerp(Ve.dir,me).normalize(),se=M.U;return _.dot(K)<.99999&&_.copy(K),p.position.copy(_),Ie("sunC",p.color),p.intensity=De("sun"),f.sunCol.value.copy(p.color).multiplyScalar(p.intensity),f.amb.value.copy(ht.copy(be.hor).lerp(Ve.hor,me)).lerp(ye.copy(be.top).lerp(Ve.top,me),.45).multiplyScalar(De("env")*.85),Ie("top",se.uTop.value),Ie("hor",se.uHor.value).multiplyScalar(1.12),Ie("low",se.uLow.value),se.uDusk.value.copy(Vv).multiplyScalar(De("dusk")),se.uSun.value.copy(p.color).multiplyScalar(jt(p.intensity/4)*(1-.8*lt(4.45,5,X)*(1-lt(6.3,6.36,X)))),se.uDir.value.copy(K),se.uDisc.value=X>4.46&&X<6.36?.12:1,se.uStar.value=De("star"),se.uCloud.value=De("cloud"),{A:be,B:Ve,k:me,n:De,col:Ie,lit:R,dir:K,S:se}}function ft(X,re,be){if(ce(),!H||!j)return;i.info.reset();let Ve=Math.min(xn,Math.floor(X)),me=X-Ve,De=Ve===xn?xn+me:Ve+(me<=0?0:Uv(me)),Ie=De>xn+.5?0:Math.min(xn,De);vp(De,He),ke.copy(He.pos),xe&&(He.yaw+=tt(bp[Ve],bp[Ve+1],De-Ve));let R=He.far,K=Ve===xn&&me>0?0:1;Te.x=tt(Te.x,Te.tx,1-Math.exp(-be*3)),Te.y=tt(Te.y,Te.ty,1-Math.exp(-be*3)),Ae.set(Math.sin(He.yaw)*Math.cos(He.pitch),Math.sin(He.pitch),-Math.cos(He.yaw)*Math.cos(He.pitch)),te.copy(ke).addScaledVector(Ae,R);let se=R*.022;e||(ke.x+=Math.sin(re*.23)*R*.009*K,ke.y+=Math.sin(re*.17+1)*R*.004*K),ke.x+=Te.x*se,ke.y-=Te.y*se*.5,xe&&ke.addScaledVector(Ae,-.12*R*(K||1)),ke.y=Math.max(ke.y,zn(ke.x,ke.z)+1.5),b.position.copy(ke),b.lookAt(K?te:Ke.copy(ke).add(Ae)),xe?b.setViewOffset(H,j,0,j*(.17+.09*(1-jt(Ie))),H,j):b.setViewOffset(H,j,-H*jt((H-700)/5200,.04,.12),0,H,j),b.fov=xe?Math.min(66,He.f*1.42):He.f,b.updateProjectionMatrix(),b.updateMatrixWorld(),f.view.frame++,f.view.eye.copy(ke),f.view.focal=b.projectionMatrix.elements[5]*j*ee/2;for(let xt of f.grass)xt.mesh.visible=Math.hypot(xt.x-ke.x,xt.z-ke.z)-xt.r<(l.lite?70:130);ct=De;let{A:fe,B:_e,k:ge,n:st,col:rt,lit:Be,dir:qe,S:Ze}=vt(De);Ze.uT.value=re,M.mesh.position.copy(ke);{let xt=0;for(;xt<ne.length-2&&De>ne[xt+1][0];)xt++;let Nt=jt((De-ne[xt][0])/(ne[xt+1][0]-ne[xt][0])),T=xt+Nt;Math.abs(T-Dt)>.012&&(g.environment=M.blend(ne[xt][1],ne[xt+1][1],Nt),Dt=T),g.environmentIntensity=st("env")}f.t.value=e?3:re,f.lit.value=Be,f.wet.value=st("wet");let je=lt(.3,.85,Be),_t=xt=>Hf(xt.x,Be);d.M.luz.emissiveIntensity=9*(1-.75*lt(4.8,5.6,Ie)),f.face.emissiveIntensity=.05+je*.22,f.wire.uT.value=e?.35:re,f.wire.uPower.value=tt(10,7,je),f.wire.uWire.value.set("#25282c").lerp(ht.set("#12161f"),je),f.wire.uSky.value.copy(Ze.uHor.value).multiplyScalar(.6),p.shadow.intensity=1,p.shadow.autoUpdate=p.intensity>.01;{let xt=lt(3.4,3.85,Ie)*(1-lt(4.3,4.6,Ie)),Nt=lt(4.3,4.7,Ie)*(1-lt(5.6,5.9,Ie)),T=lt(5.1,5.75,Ie);v.intensity=235*xt*je,v.shadow.autoUpdate=xt>0,[Nt,Nt,T].forEach((V,ie)=>oi.foco[ie*12+3]=F[ie][3]*V*je),oi.state[3]=Ie>4.3?1:0}Fe.copy(ke).lerp(te,.55),oi.state[0]=Ie>2.9?Be:0,oi.state[1]=290,oi.state[2]=26,C.uniforms.uK.value=.085*(1-lt(4.6,5.2,Ie)),z.visible=Be>.1;let un=e?1:.3+.7*Math.pow(.5+.5*Math.sin(re*2.1),3);N.forEach(xt=>{xt.material.emissiveIntensity=(.15+je*14)*un});let Tt=lt(5.1,5.8,Ie)*(1-lt(6,6.3,De));k.material.uniforms.uK.value=Tt,k.visible=Tt>.01,d.zone(Ie),d.drive.update(Ie,be,e),d.cars(Ie,e?0:be),d.crew.update(e?0:be,b),e||d.wind(re);let at=S.light,Ot=[...f.lamps.map(xt=>({q:xt,c:[1,.72,.42],k:.017*_t(xt)})),{q:E,c:[1,.9,.74],k:.025},...f.beacons.map((xt,Nt)=>({q:xt,c:[1,.1,.05],k:(Nt===1?.03:.007)*un}))].map(xt=>({...xt,e:xt.q.distanceTo(Fe)})).sort((xt,Nt)=>xt.e-Nt.e);for(let xt=0;xt<S.LAMPS;xt++){let Nt=Ot[xt];Nt&&Be>.06?(at.uLamp.value[xt].set(Nt.q.x,Nt.q.y,Nt.q.z,Nt.k*(Nt.c[0]===1&&Nt.c[1]===.72?1:je)*(Nt.c[1]>.5&&Nt.k>.02?1-.85*lt(4.7,5.4,Ie):1)),at.uLampC.value[xt].set(...Nt.c)):at.uLamp.value[xt].w=0}at.uSunDir.value.copy(qe),at.uSunCol.value.copy(f.sunCol.value),at.uVol.value=st("vol"),at.uFar.value=Math.min(p.shadow.camera.far*.95,190),at.uT.value=e?0:re,at.uAO.value=1;let hn=S.mix;rt("fog",hn.uFog.value),rt("glow",hn.uGlow.value),hn.uDens.value=st("dens");let Bt=S.out;Bt.toneMappingExposure.value=st("exp"),Bt.uLift.value.fromArray(fe.lift).lerp(Rt.fromArray(_e.lift),ge),Bt.uGain.value.fromArray(fe.gain).lerp(Rt.fromArray(_e.gain),ge),Bt.uSat.value=st("sat"),Bt.uCon.value=st("con"),Bt.uT.value=e?0:re,Bt.uPx.value.set(1/f.wire.uRes.value.x,1/f.wire.uRes.value.y),Bt.uSharp.value=jt((devicePixelRatio-ee)*.9,0,.75),Bt.uBloom.value=tt(.2,.2,je);let Un=Ie>1.1&&Ie<2.95,ts=f.wet.value;f.mirror.uMirror.value=0,ut++;let Sn=Math.abs(De-Ht)>2e-4;Ht=De,G&&!nt&&(Un||ts>.02&&Ie<5.4)&&((!l.lite||Sn||ut%2===1)&&Ce(Un?Gc:Le+.06,Un),f.mirror.uMirror.value=Un?lt(1.1,1.3,Ie)*(1-lt(2.75,2.95,Ie)):1),i.shadowMap.needsUpdate=!G||ut%(l.lite?Sn?2:4:1)===0,S.render(g,b,p),G=!0}let ht=new ze,ye=new ze,Rt=q(),ne=[],Ue=X=>{vt(X),ne.push([X,M.bake()])};Ue(0),await c(),Ue(2.3),await c(),es("cielos"),await u.early,es("texturas"),await fh(i,u.T,c),es("subidas");let L=new Set,w=async(X,re=c)=>{g.environment||=ne[0][1];let be=[],Ve=performance.now();for(let me of X){let De=me.material.uuid+!!me.isInstancedMesh+!!me.instanceColor+me.receiveShadow;L.has(De)||(L.add(De),i.setRenderTarget(S.target),be.push(i.compileAsync(me,b,g)),i.setRenderTarget(null),performance.now()-Ve>7&&(await re(),Ve=performance.now()))}await Promise.all(be)},Y=()=>{let X=[];return g.traverse(re=>{re.isMesh&&X.push(re)}),X},ve=X=>{for(;X;X=X.parent)if(!X.visible)return!1;return!0},de=new cn(4,4,{type:ln,samples:l.msaa}),Re=X=>{let re=Y(),be=re.map(Ie=>[Ie.visible,Ie.frustumCulled]),Ve=new Set(X),me=[];for(let Ie of X)for(let R=Ie.parent;R;R=R.parent)R.visible||(me.push(R),R.visible=!0);re.forEach(Ie=>{Ie.visible=Ve.has(Ie),Ie.frustumCulled=!1});let De=i.shadowMap.needsUpdate;i.shadowMap.needsUpdate=!1,i.setRenderTarget(de),i.render(g,b),i.setRenderTarget(null),i.shadowMap.needsUpdate=De,me.forEach(Ie=>Ie.visible=!1),re.forEach((Ie,R)=>{[Ie.visible,Ie.frustumCulled]=be[R]})},Ee=null,le=async()=>{vt(0),d.zone(0),d.drive.update(1.1,.016,e);let X=Y().filter(ve),re=Promise.all(S.compile());Ee=new Set(X),await w(X),await re,es("compilado"),ft(0,0,.016),es("primer cuadro"),await c();for(let be of[1.5,1,.5,0,0])ft(be,0,.016),await c();G=!1,ft(0,0,.016),ft(0,0,.016),es("listo")},ue=0,Me=()=>new Promise(X=>requestAnimationFrame(()=>setTimeout(X))),O=async()=>{let X=Y(),re=l.low?4:6;X.sort((be,Ve)=>Ee.has(Ve)-Ee.has(be)),await w(X,Me);for(let be=0;be<X.length;be+=re)be%(re*4)===0&&Ee.has(X[be])===!1&&(ue=1),Re(X.slice(be,be+re)),await Me();ue=1,await u.late,await fh(i,u.T,Me),ue=2;for(let be of[2.7,3,3.14,3.28,3.4,3.5,3.6,3.68,3.8,4,4.2,4.46,4.75,5.1,6,6.36,6.46,6.56,7])await Me(),Ue(be),ct!==null&&vt(ct);Qf(u.T),ue=xn+1,es("completo")},ae=0,oe=0;return{draw:ft,pace:X=>{if(ue<=xn||oe<150){oe++;return}X>.036&&X<.2?ae++:ae=Math.max(0,ae-.5),!(ae<50)&&(ae=0,ee>.8?(ee=Math.max(.75,ee-.12),H=0):nt||(nt=!0,b.layers.disable(1),p.shadow.mapSize.set(1024,1024),p.shadow.map?.dispose(),p.shadow.map=null))},envs:ne,read:d.read,tier:l,gpu:a,kind:o,prepare:le,finish:O,get open(){return ue},SHOTS:yi,renderer:i,scene:g,cam:b,U:f,world:d,DAY:Ms,info:()=>i.info.render,size:()=>[H,j,ee,nt],setScale:X=>{ee=X,H=0,nt=!1,b.layers.enable(1)}}}export{yi as SHOTS,vp as fly,qv as gpuKind,Fv as makeMinis,kM as startLine};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
