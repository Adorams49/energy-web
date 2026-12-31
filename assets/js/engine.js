var wd=0,Xl=1,Ed=2;var js=1,Td=2,Lr=3,Di=0,wn=1,Kt=2,Mi=0,_s=1,Zn=2,jl=3,Kl=4,Ad=5;var Ks=100,Rd=101,Cd=102,Pd=103,Id=104,Ld=200,Dd=201,Fd=202,Nd=203,Jl=204,Yl=205,Ud=206,Od=207,Bd=208,kd=209,zd=210,Hd=211,Gd=212,Vd=213,Wd=214,wo=0,Eo=1,To=2,xr=3,Ao=4,Ro=5,Co=6,Po=7,Zl=0,qd=1,Xd=2,li=0,$l=1,Ql=2,eu=3,tu=4,nu=5,iu=6,su=7,Ol="attached",jd="detached",ru=300,Js=301,Dr=302,Jo=303,Yo=304,vi=1e3,ai=1001,br=1002,an=1003,Zo=1004;var Ys=1005;var sn=1006,Fr=1007;var Ln=1008;var Gn=1009,au=1010,ou=1011,Nr=1012,$o=1013,$n=1014,Qn=1015,dn=1016,Qo=1017,ec=1018,Zs=1020,cu=35902,lu=35899,uu=1021,hu=1022,ui=1023,ji=1026,ns=1027,tc=1028,nc=1029,ys=1030,ic=1031;var sc=1033,Ca=33776,Pa=33777,Ia=33778,La=33779,rc=35840,ac=35841,oc=35842,cc=35843,lc=36196,uc=37492,hc=37496,dc=37488,fc=37489,Da=37490,pc=37491,mc=37808,gc=37809,xc=37810,bc=37811,vc=37812,_c=37813,yc=37814,Mc=37815,Sc=37816,wc=37817,Ec=37818,Tc=37819,Ac=37820,Rc=37821,Cc=36492,Pc=36494,Ic=36495,Lc=36283,Dc=36284,Fa=36285,Fc=36286,Kd=2200,Jd=2201,Yd=2202,Us=2300,Os=2301,Mo=2302,Bl=2303,Ds=2400,Fs=2401,ra=2402,Nc=2500,Zd=2501,du=0,Na=1,Ur=2,$d=3200;var Uc=0,Qd=1,is="",Qt="srgb",Bn="srgb-linear",aa="linear",Vt="srgb";var So=7680;var ef=519,tf=512,nf=513,sf=514,fu=515,rf=516,af=517,pu=518,mu=519,gu=35044;var xu="300 es",oi=2e3,gs=2001;function kp(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function zp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function vr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function of(){let s=vr("canvas");return s.style.display="block",s}var Uh={},_r=null;function oa(...s){let e="THREE."+s.shift();_r?_r("log",e,...s):console.log(e,...s)}function cf(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function pt(...s){s=cf(s);let e="THREE."+s.shift();if(_r)_r("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function _t(...s){s=cf(s);let e="THREE."+s.shift();if(_r)_r("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Ns(...s){let e=s.join(" ");e in Uh||(Uh[e]=!0,pt(...s))}function lf(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var uf={[wo]:wo,[To]:Co,[Ao]:Ao,[xr]:Ro,[Eo]:Eo,[Co]:To,[Po]:Po,[Ro]:xr},_i=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Oh=1234567,ia=Math.PI/180,Bs=180/Math.PI;function Fi(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Cn[s&255]+Cn[s>>8&255]+Cn[s>>16&255]+Cn[s>>24&255]+"-"+Cn[e&255]+Cn[e>>8&255]+"-"+Cn[e>>16&15|64]+Cn[e>>24&255]+"-"+Cn[t&63|128]+Cn[t>>8&255]+"-"+Cn[t>>16&255]+Cn[t>>24&255]+Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]).toLowerCase()}function Pt(s,e,t){return Math.max(e,Math.min(t,s))}function bu(s,e){return(s%e+e)%e}function Hp(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Gp(s,e,t){return s!==e?(t-s)/(e-s):0}function sa(s,e,t){return(1-t)*s+t*e}function Vp(s,e,t,n){return sa(s,e,1-Math.exp(-t*n))}function Wp(s,e=1){return e-Math.abs(bu(s,e*2)-e)}function qp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Xp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function jp(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Kp(s,e){return s+Math.random()*(e-s)}function Jp(s){return s*(.5-Math.random())}function Yp(s){s!==void 0&&(Oh=s);let e=Oh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Zp(s){return s*ia}function $p(s){return s*Bs}function Qp(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function em(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function vu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function tm(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),u=a((e+n)/2),d=r((e-n)/2),f=a((e-n)/2),h=r((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":s.set(o*u,c*d,c*f,o*l);break;case"YZY":s.set(c*f,o*u,c*d,o*l);break;case"ZXZ":s.set(c*d,c*f,o*u,o*l);break;case"XZX":s.set(o*u,c*g,c*h,o*l);break;case"YXY":s.set(c*h,o*u,c*g,o*l);break;case"ZYZ":s.set(c*g,c*h,o*u,o*l);break;default:pt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Oc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function _u(s,e){if(e.constructor===Float32Array)return s;let t=Oc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function yu(s,e){if(e.constructor===Float32Array)return s;let t=Oc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var Or={DEG2RAD:ia,RAD2DEG:Bs,generateUUID:Fi,clamp:Pt,euclideanModulo:bu,mapLinear:Hp,inverseLerp:Gp,lerp:sa,damp:Vp,pingpong:Wp,smoothstep:qp,smootherstep:Xp,randInt:jp,randFloat:Kp,randFloatSpread:Jp,seededRandom:Yp,degToRad:Zp,radToDeg:$p,isPowerOfTwo:Qp,ceilPowerOfTwo:em,floorPowerOfTwo:vu,setQuaternionFromProperEuler:tm,normalize:yu,denormalize:_u},it=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ht=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let c=n[i+0],l=n[i+1],u=n[i+2],d=n[i+3],f=r[a+0],h=r[a+1],g=r[a+2],v=r[a+3];if(d!==v||c!==f||l!==h||u!==g){let p=c*f+l*h+u*g+d*v;p<0&&(f=-f,h=-h,g=-g,v=-v,p=-p);let m=1-o;if(p<.9995){let x=Math.acos(p),S=Math.sin(x);m=Math.sin(m*x)/S,o=Math.sin(o*x)/S,c=c*m+f*o,l=l*m+h*o,u=u*m+g*o,d=d*m+v*o}else{c=c*m+f*o,l=l*m+h*o,u=u*m+g*o,d=d*m+v*o;let x=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=x,l*=x,u*=x,d*=x}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],c=n[i+1],l=n[i+2],u=n[i+3],d=r[a],f=r[a+1],h=r[a+2],g=r[a+3];return e[t]=o*g+u*d+c*h-l*f,e[t+1]=c*g+u*f+l*d-o*h,e[t+2]=l*g+u*h+o*f-c*d,e[t+3]=u*g-o*d-c*f-l*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(i/2),d=o(r/2),f=c(n/2),h=c(i/2),g=c(r/2);switch(a){case"XYZ":this._x=f*u*d+l*h*g,this._y=l*h*d-f*u*g,this._z=l*u*g+f*h*d,this._w=l*u*d-f*h*g;break;case"YXZ":this._x=f*u*d+l*h*g,this._y=l*h*d-f*u*g,this._z=l*u*g-f*h*d,this._w=l*u*d+f*h*g;break;case"ZXY":this._x=f*u*d-l*h*g,this._y=l*h*d+f*u*g,this._z=l*u*g+f*h*d,this._w=l*u*d-f*h*g;break;case"ZYX":this._x=f*u*d-l*h*g,this._y=l*h*d+f*u*g,this._z=l*u*g-f*h*d,this._w=l*u*d+f*h*g;break;case"YZX":this._x=f*u*d+l*h*g,this._y=l*h*d+f*u*g,this._z=l*u*g-f*h*d,this._w=l*u*d-f*h*g;break;case"XZY":this._x=f*u*d-l*h*g,this._y=l*h*d-f*u*g,this._z=l*u*g+f*h*d,this._w=l*u*d+f*h*g;break;default:pt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],d=t[10],f=n+o+d;if(f>0){let h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(u-c)*h,this._y=(r-l)*h,this._z=(a-i)*h}else if(n>o&&n>d){let h=2*Math.sqrt(1+n-o-d);this._w=(u-c)/h,this._x=.25*h,this._y=(i+a)/h,this._z=(r+l)/h}else if(o>d){let h=2*Math.sqrt(1+o-n-d);this._w=(r-l)/h,this._x=(i+a)/h,this._y=.25*h,this._z=(c+u)/h}else{let h=2*Math.sqrt(1+d-n-o);this._w=(a-i)/h,this._x=(r+l)/h,this._y=(c+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+i*l-r*c,this._y=i*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-i*o,this._w=a*u-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),u=2*(o*t-r*i),d=2*(r*n-a*t);return this.x=t+c*l+a*d-o*u,this.y=n+c*u+o*l-r*d,this.z=i+c*d+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this.z=Pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this.z=Pt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ul.copy(this).projectOnVector(e),this.sub(ul)}reflect(e){return this.sub(ul.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ul=new U,Bh=new Ht,Mt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l)}set(e,t,n,i,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=i,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],d=n[7],f=n[2],h=n[5],g=n[8],v=i[0],p=i[3],m=i[6],x=i[1],S=i[4],_=i[7],M=i[2],T=i[5],b=i[8];return r[0]=a*v+o*x+c*M,r[3]=a*p+o*S+c*T,r[6]=a*m+o*_+c*b,r[1]=l*v+u*x+d*M,r[4]=l*p+u*S+d*T,r[7]=l*m+u*_+d*b,r[2]=f*v+h*x+g*M,r[5]=f*p+h*S+g*T,r[8]=f*m+h*_+g*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*r*u+n*o*c+i*r*l-i*a*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=u*a-o*l,f=o*c-u*r,h=l*r-a*c,g=t*d+n*f+i*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=d*v,e[1]=(i*l-u*n)*v,e[2]=(o*n-i*a)*v,e[3]=f*v,e[4]=(u*t-i*c)*v,e[5]=(i*r-o*t)*v,e[6]=h*v,e[7]=(n*c-l*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Ns("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(hl.makeScale(e,t)),this}rotate(e){return Ns("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(hl.makeRotation(-e)),this}translate(e,t){return Ns("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(hl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},hl=new Mt,kh=new Mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zh=new Mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function nm(){let s={enabled:!0,workingColorSpace:Bn,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Vt&&(i.r=Xi(i.r),i.g=Xi(i.g),i.b=Xi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Vt&&(i.r=gr(i.r),i.g=gr(i.g),i.b=gr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===is?aa:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Bn]:{primaries:e,whitePoint:n,transfer:aa,toXYZ:kh,fromXYZ:zh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Qt},outputColorSpaceConfig:{drawingBufferColorSpace:Qt}},[Qt]:{primaries:e,whitePoint:n,transfer:Vt,toXYZ:kh,fromXYZ:zh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Qt}}}),s}var It=nm();function Xi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function gr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var nr,Io=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{nr===void 0&&(nr=vr("canvas")),nr.width=e.width,nr.height=e.height;let i=nr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=nr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=vr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Xi(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Xi(t[n]/255)*255):t[n]=Xi(t[n]);return{data:t,width:e.width,height:e.height}}else return pt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},im=0,yr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=Fi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(dl(i[a].image)):r.push(dl(i[a]))}else r=dl(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function dl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Io.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(pt("Texture: Unable to serialize Texture."),{})}var sm=0,fl=new U,on=class s extends _i{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=ai,i=ai,r=sn,a=Ln,o=ui,c=Gn,l=s.DEFAULT_ANISOTROPY,u=is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=Fi(),this.name="",this.source=new yr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Mt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fl).x}get height(){return this.source.getSize(fl).y}get depth(){return this.source.getSize(fl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){pt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){pt(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ru)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vi:e.x=e.x-Math.floor(e.x);break;case ai:e.x=e.x<0?0:1;break;case br:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vi:e.y=e.y-Math.floor(e.y);break;case ai:e.y=e.y<0?0:1;break;case br:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=ru;on.DEFAULT_ANISOTROPY=1;var wt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],u=c[4],d=c[8],f=c[1],h=c[5],g=c[9],v=c[2],p=c[6],m=c[10];if(Math.abs(u-f)<.01&&Math.abs(d-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+v)<.1&&Math.abs(g+p)<.1&&Math.abs(l+h+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,_=(h+1)/2,M=(m+1)/2,T=(u+f)/4,b=(d+v)/4,E=(g+p)/4;return S>_&&S>M?S<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(S),i=T/n,r=b/n):_>M?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=T/i,r=E/i):M<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(M),n=b/r,i=E/r),this.set(n,i,r,t),this}let x=Math.sqrt((p-g)*(p-g)+(d-v)*(d-v)+(f-u)*(f-u));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(d-v)/x,this.z=(f-u)/x,this.w=Math.acos((l+h+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this.z=Pt(this.z,e.z,t.z),this.w=Pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this.z=Pt(this.z,e,t),this.w=Pt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Lo=class extends _i{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new on({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:sn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new yr(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends Lo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ca=class extends on{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=an,this.minFilter=an,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Do=class extends on{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=an,this.minFilter=an,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var tt=class s{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,a,o,c,l,u,d,f,h,g,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l,u,d,f,h,g,v,p)}set(e,t,n,i,r,a,o,c,l,u,d,f,h,g,v,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=u,m[10]=d,m[14]=f,m[3]=h,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/ir.setFromMatrixColumn(e,0).length(),r=1/ir.setFromMatrixColumn(e,1).length(),a=1/ir.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=a*u,h=a*d,g=o*u,v=o*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=h+g*l,t[5]=f-v*l,t[9]=-o*c,t[2]=v-f*l,t[6]=g+h*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*u,h=c*d,g=l*u,v=l*d;t[0]=f+v*o,t[4]=g*o-h,t[8]=a*l,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=h*o-g,t[6]=v+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*u,h=c*d,g=l*u,v=l*d;t[0]=f-v*o,t[4]=-a*d,t[8]=g+h*o,t[1]=h+g*o,t[5]=a*u,t[9]=v-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*u,h=a*d,g=o*u,v=o*d;t[0]=c*u,t[4]=g*l-h,t[8]=f*l+v,t[1]=c*d,t[5]=v*l+f,t[9]=h*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,h=a*l,g=o*c,v=o*l;t[0]=c*u,t[4]=v-f*d,t[8]=g*d+h,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=h*d+g,t[10]=f-v*d}else if(e.order==="XZY"){let f=a*c,h=a*l,g=o*c,v=o*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=f*d+v,t[5]=a*u,t[9]=h*d-g,t[2]=g*d-h,t[6]=o*u,t[10]=v*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rm,e,am)}lookAt(e,t,n){let i=this.elements;return Xn.subVectors(e,t),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),ls.crossVectors(n,Xn),ls.lengthSq()===0&&(Math.abs(n.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),ls.crossVectors(n,Xn)),ls.normalize(),Ya.crossVectors(Xn,ls),i[0]=ls.x,i[4]=Ya.x,i[8]=Xn.x,i[1]=ls.y,i[5]=Ya.y,i[9]=Xn.y,i[2]=ls.z,i[6]=Ya.z,i[10]=Xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],d=n[5],f=n[9],h=n[13],g=n[2],v=n[6],p=n[10],m=n[14],x=n[3],S=n[7],_=n[11],M=n[15],T=i[0],b=i[4],E=i[8],N=i[12],P=i[1],C=i[5],R=i[9],O=i[13],I=i[2],H=i[6],W=i[10],V=i[14],Q=i[3],Y=i[7],Z=i[11],$=i[15];return r[0]=a*T+o*P+c*I+l*Q,r[4]=a*b+o*C+c*H+l*Y,r[8]=a*E+o*R+c*W+l*Z,r[12]=a*N+o*O+c*V+l*$,r[1]=u*T+d*P+f*I+h*Q,r[5]=u*b+d*C+f*H+h*Y,r[9]=u*E+d*R+f*W+h*Z,r[13]=u*N+d*O+f*V+h*$,r[2]=g*T+v*P+p*I+m*Q,r[6]=g*b+v*C+p*H+m*Y,r[10]=g*E+v*R+p*W+m*Z,r[14]=g*N+v*O+p*V+m*$,r[3]=x*T+S*P+_*I+M*Q,r[7]=x*b+S*C+_*H+M*Y,r[11]=x*E+S*R+_*W+M*Z,r[15]=x*N+S*O+_*V+M*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],d=e[6],f=e[10],h=e[14],g=e[3],v=e[7],p=e[11],m=e[15],x=c*h-l*f,S=o*h-l*d,_=o*f-c*d,M=a*h-l*u,T=a*f-c*u,b=a*d-o*u;return t*(v*x-p*S+m*_)-n*(g*x-p*M+m*T)+i*(g*S-v*M+m*b)-r*(g*_-v*T+p*b)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-n*(r*u-o*c)+i*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=e[9],f=e[10],h=e[11],g=e[12],v=e[13],p=e[14],m=e[15],x=t*o-n*a,S=t*c-i*a,_=t*l-r*a,M=n*c-i*o,T=n*l-r*o,b=i*l-r*c,E=u*v-d*g,N=u*p-f*g,P=u*m-h*g,C=d*p-f*v,R=d*m-h*v,O=f*m-h*p,I=x*O-S*R+_*C+M*P-T*N+b*E;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/I;return e[0]=(o*O-c*R+l*C)*H,e[1]=(i*R-n*O-r*C)*H,e[2]=(v*b-p*T+m*M)*H,e[3]=(f*T-d*b-h*M)*H,e[4]=(c*P-a*O-l*N)*H,e[5]=(t*O-i*P+r*N)*H,e[6]=(p*_-g*b-m*S)*H,e[7]=(u*b-f*_+h*S)*H,e[8]=(a*R-o*P+l*E)*H,e[9]=(n*P-t*R-r*E)*H,e[10]=(g*T-v*_+m*x)*H,e[11]=(d*_-u*T-h*x)*H,e[12]=(o*N-a*C-c*E)*H,e[13]=(t*C-n*N+i*E)*H,e[14]=(v*S-g*M-p*x)*H,e[15]=(u*M-d*S+f*x)*H,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,u*o+n,u*c-i*a,0,l*c-i*o,u*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,d=o+o,f=r*l,h=r*u,g=r*d,v=a*u,p=a*d,m=o*d,x=c*l,S=c*u,_=c*d,M=n.x,T=n.y,b=n.z;return i[0]=(1-(v+m))*M,i[1]=(h+_)*M,i[2]=(g-S)*M,i[3]=0,i[4]=(h-_)*T,i[5]=(1-(f+m))*T,i[6]=(p+x)*T,i[7]=0,i[8]=(g+S)*b,i[9]=(p-x)*b,i[10]=(1-(f+v))*b,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ir.set(i[0],i[1],i[2]).length(),o=ir.set(i[4],i[5],i[6]).length(),c=ir.set(i[8],i[9],i[10]).length();r<0&&(a=-a),gi.copy(this);let l=1/a,u=1/o,d=1/c;return gi.elements[0]*=l,gi.elements[1]*=l,gi.elements[2]*=l,gi.elements[4]*=u,gi.elements[5]*=u,gi.elements[6]*=u,gi.elements[8]*=d,gi.elements[9]*=d,gi.elements[10]*=d,t.setFromRotationMatrix(gi),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,i,r,a,o=oi,c=!1){let l=this.elements,u=2*r/(t-e),d=2*r/(n-i),f=(t+e)/(t-e),h=(n+i)/(n-i),g,v;if(c)g=r/(a-r),v=a*r/(a-r);else if(o===oi)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===gs)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=oi,c=!1){let l=this.elements,u=2/(t-e),d=2/(n-i),f=-(t+e)/(t-e),h=-(n+i)/(n-i),g,v;if(c)g=1/(a-r),v=a/(a-r);else if(o===oi)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===gs)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=d,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ir=new U,gi=new tt,rm=new U(0,0,0),am=new U(1,1,1),ls=new U,Ya=new U,Xn=new U,Hh=new tt,Gh=new Ht,Ki=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],u=i[9],d=i[2],f=i[6],h=i[10];switch(t){case"XYZ":this._y=Math.asin(Pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Pt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Pt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Pt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-Pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:pt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Hh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gh.setFromEuler(this),this.setFromQuaternion(Gh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ki.DEFAULT_ORDER="XYZ";var la=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},om=0,Vh=new U,sr=new Ht,zi=new tt,Za=new U,Kr=new U,cm=new U,lm=new Ht,Wh=new U(1,0,0),qh=new U(0,1,0),Xh=new U(0,0,1),jh={type:"added"},um={type:"removed"},rr={type:"childadded",child:null},pl={type:"childremoved",child:null},Zt=class s extends _i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=Fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new U,t=new Ki,n=new Ht,i=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new tt},normalMatrix:{value:new Mt}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new la,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return sr.setFromAxisAngle(e,t),this.quaternion.multiply(sr),this}rotateOnWorldAxis(e,t){return sr.setFromAxisAngle(e,t),this.quaternion.premultiply(sr),this}rotateX(e){return this.rotateOnAxis(Wh,e)}rotateY(e){return this.rotateOnAxis(qh,e)}rotateZ(e){return this.rotateOnAxis(Xh,e)}translateOnAxis(e,t){return Vh.copy(e).applyQuaternion(this.quaternion),this.position.add(Vh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wh,e)}translateY(e){return this.translateOnAxis(qh,e)}translateZ(e){return this.translateOnAxis(Xh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(zi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Za.copy(e):Za.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zi.lookAt(Kr,Za,this.up):zi.lookAt(Za,Kr,this.up),this.quaternion.setFromRotationMatrix(zi),i&&(zi.extractRotation(i.matrixWorld),sr.setFromRotationMatrix(zi),this.quaternion.premultiply(sr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(_t("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jh),rr.child=e,this.dispatchEvent(rr),rr.child=null):_t("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(um),pl.child=e,this.dispatchEvent(pl),pl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),zi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),zi.multiply(e.parent.matrixWorld)),e.applyMatrix4(zi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jh),rr.child=e,this.dispatchEvent(rr),rr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,e,cm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,lm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),d=a(e.shapes),f=a(e.skeletons),h=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),h.length>0&&(n.animations=h),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Zt.DEFAULT_UP=new U(0,1,0);Zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Rt=class extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},hm={type:"move"},Mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,n),m=this._getHandJoint(l,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=u.position.distanceTo(d.position),h=.02,g=.005;l.inputState.pinching&&f>h+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=h-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hm)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Rt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},hf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},us={h:0,s:0,l:0},$a={h:0,s:0,l:0};function ml(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,It.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=It.workingColorSpace){return this.r=e,this.g=t,this.b=n,It.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=It.workingColorSpace){if(e=bu(e,1),t=Pt(t,0,1),n=Pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ml(a,r,e+1/3),this.g=ml(a,r,e),this.b=ml(a,r,e-1/3)}return It.colorSpaceToWorking(this,i),this}setStyle(e,t=Qt){function n(r){r!==void 0&&parseFloat(r)<1&&pt("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:pt("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);pt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Qt){let n=hf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):pt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xi(e.r),this.g=Xi(e.g),this.b=Xi(e.b),this}copyLinearToSRGB(e){return this.r=gr(e.r),this.g=gr(e.g),this.b=gr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qt){return It.workingToColorSpace(Pn.copy(this),e),Math.round(Pt(Pn.r*255,0,255))*65536+Math.round(Pt(Pn.g*255,0,255))*256+Math.round(Pt(Pn.b*255,0,255))}getHexString(e=Qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=It.workingColorSpace){It.workingToColorSpace(Pn.copy(this),t);let n=Pn.r,i=Pn.g,r=Pn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=u<=.5?d/(a+o):d/(2-a-o),a){case n:c=(i-r)/d+(i<r?6:0);break;case i:c=(r-n)/d+2;break;case r:c=(n-i)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=It.workingColorSpace){return It.workingToColorSpace(Pn.copy(this),t),e.r=Pn.r,e.g=Pn.g,e.b=Pn.b,e}getStyle(e=Qt){It.workingToColorSpace(Pn.copy(this),e);let t=Pn.r,n=Pn.g,i=Pn.b;return e!==Qt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(us),this.setHSL(us.h+e,us.s+t,us.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(us),e.getHSL($a);let n=sa(us.h,$a.h,t),i=sa(us.s,$a.s,t),r=sa(us.l,$a.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pn=new Ze;Ze.NAMES=hf;var Jn=class extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ki,this.environmentIntensity=1,this.environmentRotation=new Ki,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},xi=new U,Hi=new U,gl=new U,Gi=new U,ar=new U,or=new U,Kh=new U,xl=new U,bl=new U,vl=new U,_l=new wt,yl=new wt,Ml=new wt,ms=class s{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),xi.subVectors(e,t),i.cross(xi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){xi.subVectors(i,t),Hi.subVectors(n,t),gl.subVectors(e,t);let a=xi.dot(xi),o=xi.dot(Hi),c=xi.dot(gl),l=Hi.dot(Hi),u=Hi.dot(gl),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,h=(l*c-o*u)*f,g=(a*u-o*c)*f;return r.set(1-h-g,g,h)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Gi)===null?!1:Gi.x>=0&&Gi.y>=0&&Gi.x+Gi.y<=1}static getInterpolation(e,t,n,i,r,a,o,c){return this.getBarycoord(e,t,n,i,Gi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Gi.x),c.addScaledVector(a,Gi.y),c.addScaledVector(o,Gi.z),c)}static getInterpolatedAttribute(e,t,n,i,r,a){return _l.setScalar(0),yl.setScalar(0),Ml.setScalar(0),_l.fromBufferAttribute(e,t),yl.fromBufferAttribute(e,n),Ml.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(_l,r.x),a.addScaledVector(yl,r.y),a.addScaledVector(Ml,r.z),a}static isFrontFacing(e,t,n,i){return xi.subVectors(n,t),Hi.subVectors(e,t),xi.cross(Hi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xi.subVectors(this.c,this.b),Hi.subVectors(this.a,this.b),xi.cross(Hi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;ar.subVectors(i,n),or.subVectors(r,n),xl.subVectors(e,n);let c=ar.dot(xl),l=or.dot(xl);if(c<=0&&l<=0)return t.copy(n);bl.subVectors(e,i);let u=ar.dot(bl),d=or.dot(bl);if(u>=0&&d<=u)return t.copy(i);let f=c*d-u*l;if(f<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),t.copy(n).addScaledVector(ar,a);vl.subVectors(e,r);let h=ar.dot(vl),g=or.dot(vl);if(g>=0&&h<=g)return t.copy(r);let v=h*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(or,o);let p=u*g-h*d;if(p<=0&&d-u>=0&&h-g>=0)return Kh.subVectors(r,i),o=(d-u)/(d-u+(h-g)),t.copy(i).addScaledVector(Kh,o);let m=1/(p+v+f);return a=v*m,o=f*m,t.copy(n).addScaledVector(ar,a).addScaledVector(or,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Yn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(bi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(bi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=bi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,bi):bi.fromBufferAttribute(r,a),bi.applyMatrix4(e.matrixWorld),this.expandByPoint(bi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Qa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qa.copy(n.boundingBox)),Qa.applyMatrix4(e.matrixWorld),this.union(Qa)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,bi),bi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Jr),eo.subVectors(this.max,Jr),cr.subVectors(e.a,Jr),lr.subVectors(e.b,Jr),ur.subVectors(e.c,Jr),hs.subVectors(lr,cr),ds.subVectors(ur,lr),Cs.subVectors(cr,ur);let t=[0,-hs.z,hs.y,0,-ds.z,ds.y,0,-Cs.z,Cs.y,hs.z,0,-hs.x,ds.z,0,-ds.x,Cs.z,0,-Cs.x,-hs.y,hs.x,0,-ds.y,ds.x,0,-Cs.y,Cs.x,0];return!Sl(t,cr,lr,ur,eo)||(t=[1,0,0,0,1,0,0,0,1],!Sl(t,cr,lr,ur,eo))?!1:(to.crossVectors(hs,ds),t=[to.x,to.y,to.z],Sl(t,cr,lr,ur,eo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Vi=[new U,new U,new U,new U,new U,new U,new U,new U],bi=new U,Qa=new Yn,cr=new U,lr=new U,ur=new U,hs=new U,ds=new U,Cs=new U,Jr=new U,eo=new U,to=new U,Ps=new U;function Sl(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Ps.fromArray(s,r);let o=i.x*Math.abs(Ps.x)+i.y*Math.abs(Ps.y)+i.z*Math.abs(Ps.z),c=e.dot(Ps),l=t.dot(Ps),u=n.dot(Ps);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var un=new U,no=new it,dm=0,qt=class extends _i{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=gu,this.updateRanges=[],this.gpuType=Qn,this.version=0,this._normalizationScale=e!==void 0?Oc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.applyMatrix3(e),this.setXY(t,no.x,no.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyMatrix3(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):_u(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):yu(e,this.array)}};var ua=class extends qt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ha=class extends qt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ct=class extends qt{constructor(e,t,n){super(new Float32Array(e),t,n)}},fm=new Yn,Yr=new U,wl=new U,cn=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):fm.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Yr.subVectors(e,this.center);let t=Yr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Yr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Yr.copy(e.center).add(wl)),this.expandByPoint(Yr.copy(e.center).sub(wl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},pm=0,ri=new tt,El=new Zt,hr=new U,jn=new Yn,Zr=new Yn,vn=new U,Gt=class s extends _i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=Fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(kp(e)?ha:ua)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Mt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ri.makeRotationFromQuaternion(e),this.applyMatrix4(ri),this}rotateX(e){return ri.makeRotationX(e),this.applyMatrix4(ri),this}rotateY(e){return ri.makeRotationY(e),this.applyMatrix4(ri),this}rotateZ(e){return ri.makeRotationZ(e),this.applyMatrix4(ri),this}translate(e,t,n){return ri.makeTranslation(e,t,n),this.applyMatrix4(ri),this}scale(e,t,n){return ri.makeScale(e,t,n),this.applyMatrix4(ri),this}lookAt(e){return El.lookAt(e),El.updateMatrix(),this.applyMatrix4(El.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hr).negate(),this.translate(hr.x,hr.y,hr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ct(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&pt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];jn.setFromBufferAttribute(r),this.morphTargetsRelative?(vn.addVectors(this.boundingBox.min,jn.min),this.boundingBox.expandByPoint(vn),vn.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(vn)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&_t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(jn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Zr.setFromBufferAttribute(o),this.morphTargetsRelative?(vn.addVectors(jn.min,Zr.min),jn.expandByPoint(vn),vn.addVectors(jn.max,Zr.max),jn.expandByPoint(vn)):(jn.expandByPoint(Zr.min),jn.expandByPoint(Zr.max))}jn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)vn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(vn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)vn.fromBufferAttribute(o,l),c&&(hr.fromBufferAttribute(e,l),vn.add(hr)),i=Math.max(i,n.distanceToSquared(vn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&_t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){_t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new qt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new U,c[N]=new U;let u=new U,d=new U,f=new U,h=new it,g=new it,v=new it,p=new U,m=new U;function x(N,P,C){l[N]=l[P]=l[C]=1,u.fromBufferAttribute(n,N),d.fromBufferAttribute(n,P),f.fromBufferAttribute(n,C),h.fromBufferAttribute(r,N),g.fromBufferAttribute(r,P),v.fromBufferAttribute(r,C),d.sub(u),f.sub(u),g.sub(h),v.sub(h);let R=1/(g.x*v.y-v.x*g.y);isFinite(R)&&(p.copy(d).multiplyScalar(v.y).addScaledVector(f,-g.y).multiplyScalar(R),m.copy(f).multiplyScalar(g.x).addScaledVector(d,-v.x).multiplyScalar(R),o[N].add(p),o[P].add(p),o[C].add(p),c[N].add(m),c[P].add(m),c[C].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let N=0,P=S.length;N<P;++N){let C=S[N],R=C.start,O=C.count;for(let I=R,H=R+O;I<H;I+=3)x(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let _=new U,M=new U,T=new U,b=new U;function E(N){T.fromBufferAttribute(i,N),b.copy(T);let P=o[N];_.copy(P),_.sub(T.multiplyScalar(T.dot(P))).normalize(),M.crossVectors(b,P);let R=M.dot(c[N])<0?-1:1;a.setXYZW(N,_.x,_.y,_.z,R)}for(let N=0,P=n.count;N<P;++N)l[N]&&E(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new qt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,h=n.count;f<h;f++)n.setXYZ(f,0,0,0);let i=new U,r=new U,a=new U,o=new U,c=new U,l=new U,u=new U,d=new U;if(e)for(let f=0,h=e.count;f<h;f+=3){let g=e.getX(f+0),v=e.getX(f+1),p=e.getX(f+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,p),u.subVectors(a,r),d.subVectors(i,r),u.cross(d),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,p),o.add(u),c.add(u),l.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,h=t.count;f<h;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),d.subVectors(i,r),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vn.fromBufferAttribute(e,t),vn.normalize(),e.setXYZ(t,vn.x,vn.y,vn.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,d=o.normalized,f=new l.constructor(c.length*u),h=0,g=0;for(let v=0,p=c.length;v<p;v++){o.isInterleavedBufferAttribute?h=c[v]*o.data.stride+o.offset:h=c[v]*u;for(let m=0;m<u;m++)f[g++]=l[h++]}return new qt(f,u,d)}if(this.index===null)return pt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let c=i[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,d=l.length;u<d;u++){let f=l[u],h=e(f,n);c.push(h)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,f=l.length;d<f;d++){let h=l[d];u.push(h.toJSON(e.data))}u.length>0&&(i[c]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let u=i[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],d=r[l];for(let f=0,h=d.length;f<h;f++)u.push(d[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=gu,this.updateRanges=[],this.version=0,this.uuid=Fi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Jh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Jh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Jh(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Fi()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var On=new U,wr=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Oc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)On.fromBufferAttribute(this,t),On.applyMatrix4(e),this.setXYZ(t,On.x,On.y,On.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)On.fromBufferAttribute(this,t),On.applyNormalMatrix(e),this.setXYZ(t,On.x,On.y,On.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)On.fromBufferAttribute(this,t),On.transformDirection(e),this.setXYZ(t,On.x,On.y,On.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){oa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new qt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){oa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):_u(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):yu(e,this.data.array)}},Tl=new U,mm=new U,gm=new Mt,Kn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Tl.subVectors(n,t).cross(mm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Tl),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||gm.getNormalMatrix(e),i=this.coplanarPoint(Tl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},xm=0,kn=class extends _i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=Fi(),this.name="",this.type="Material",this.blending=_s,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jl,this.blendDst=Yl,this.blendEquation=Ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ef,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=So,this.stencilZFail=So,this.stencilZPass=So,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){pt(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){pt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Kn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new it().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new it().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Wi=new U,Al=new U,io=new U,so=new U,ks=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wi.copy(this.origin).addScaledVector(this.direction,t),Wi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Al.copy(e).add(t).multiplyScalar(.5),io.copy(t).sub(e).normalize(),so.copy(this.origin).sub(Al);let r=e.distanceTo(t)*.5,a=-this.direction.dot(io),o=so.dot(this.direction),c=-so.dot(io),l=so.lengthSq(),u=Math.abs(1-a*a),d,f,h,g;if(u>0)if(d=a*c-o,f=a*o-c,g=r*u,d>=0)if(f>=-g)if(f<=g){let v=1/u;d*=v,f*=v,h=d*(d+a*f+2*o)+f*(a*d+f+2*c)+l}else f=r,d=Math.max(0,-(a*f+o)),h=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(a*f+o)),h=-d*d+f*(f+2*c)+l;else f<=-g?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-c),r),h=-d*d+f*(f+2*c)+l):f<=g?(d=0,f=Math.min(Math.max(-r,-c),r),h=f*(f+2*c)+l):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-c),r),h=-d*d+f*(f+2*c)+l);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),h=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Al).addScaledVector(io,f),h}intersectSphere(e,t){if(e.radius<0)return null;Wi.subVectors(e.center,this.origin);let n=Wi.dot(this.direction),i=Wi.dot(Wi)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(e.min.z-f.z)*d,c=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,c=(e.min.z-f.z)*d),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Wi)!==null}intersectTriangle(e,t,n,i,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,d=e.x-a.x,f=e.y-a.y,h=e.z-a.z,g=t.x-a.x,v=t.y-a.y,p=t.z-a.z,m=n.x-a.x,x=n.y-a.y,S=n.z-a.z,_=Math.abs(c),M=Math.abs(l),T=Math.abs(u),b,E,N,P,C,R,O,I,H,W,V,Q;if(_>=M&&_>=T?(N=c,R=d,H=g,Q=m,c>=0?(b=l,E=u,P=f,C=h,O=v,I=p,W=x,V=S):(b=u,E=l,P=h,C=f,O=p,I=v,W=S,V=x)):M>=T?(N=l,R=f,H=v,Q=x,l>=0?(b=u,E=c,P=h,C=d,O=p,I=g,W=S,V=m):(b=c,E=u,P=d,C=h,O=g,I=p,W=m,V=S)):(N=u,R=h,H=p,Q=S,u>=0?(b=c,E=l,P=d,C=f,O=g,I=v,W=m,V=x):(b=l,E=c,P=f,C=d,O=v,I=g,W=x,V=m)),N===0)return null;let Y=b/N,Z=E/N,$=1/N,Ee=P-Y*R,We=C-Z*R,ne=O-Y*H,Ae=I-Z*H,le=W-Y*Q,Te=V-Z*Q,ge=le*Ae-Te*ne,je=Ee*Te-We*le,ot=ne*We-Ae*Ee;if(i){if(ge<0||je<0||ot<0)return null}else if((ge<0||je<0||ot<0)&&(ge>0||je>0||ot>0))return null;let Ke=ge+je+ot;if(Ke===0)return null;let dt=$*(ge*R+je*H+ot*Q);return(Ke>0?dt<0:dt>0)?null:this.at(dt/Ke,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ri=class extends kn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.combine=Zl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Yh=new tt,Is=new ks,ro=new cn,Zh=new U,ao=new U,oo=new U,co=new U,Rl=new U,lo=new U,$h=new U,uo=new U,xt=class extends Zt{constructor(e=new Gt,t=new Ri){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){lo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],d=r[c];u!==0&&(Rl.fromBufferAttribute(d,e),a?lo.addScaledVector(Rl,u):lo.addScaledVector(Rl.sub(t),u))}t.add(lo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ro.copy(n.boundingSphere),ro.applyMatrix4(r),Is.copy(e.ray).recast(e.near),!(ro.containsPoint(Is.origin)===!1&&(Is.intersectSphere(ro,Zh)===null||Is.origin.distanceToSquared(Zh)>(e.far-e.near)**2))&&(Yh.copy(r).invert(),Is.copy(e.ray).applyMatrix4(Yh),!(n.boundingBox!==null&&Is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Is)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,h=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let p=f[g],m=a[p.materialIndex],x=Math.max(p.start,h.start),S=Math.min(o.count,Math.min(p.start+p.count,h.start+h.count));for(let _=x,M=S;_<M;_+=3){let T=o.getX(_),b=o.getX(_+1),E=o.getX(_+2);i=ho(this,m,e,n,l,u,d,T,b,E),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let g=Math.max(0,h.start),v=Math.min(o.count,h.start+h.count);for(let p=g,m=v;p<m;p+=3){let x=o.getX(p),S=o.getX(p+1),_=o.getX(p+2);i=ho(this,a,e,n,l,u,d,x,S,_),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let p=f[g],m=a[p.materialIndex],x=Math.max(p.start,h.start),S=Math.min(c.count,Math.min(p.start+p.count,h.start+h.count));for(let _=x,M=S;_<M;_+=3){let T=_,b=_+1,E=_+2;i=ho(this,m,e,n,l,u,d,T,b,E),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let g=Math.max(0,h.start),v=Math.min(c.count,h.start+h.count);for(let p=g,m=v;p<m;p+=3){let x=p,S=p+1,_=p+2;i=ho(this,a,e,n,l,u,d,x,S,_),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}};function bm(s,e,t,n,i,r,a,o){let c;if(e.side===wn?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,e.side===Di,o),c===null)return null;uo.copy(o),uo.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(uo);return l<t.near||l>t.far?null:{distance:l,point:uo.clone(),object:s}}function ho(s,e,t,n,i,r,a,o,c,l){s.getVertexPosition(o,ao),s.getVertexPosition(c,oo),s.getVertexPosition(l,co);let u=bm(s,e,t,n,ao,oo,co,$h);if(u){let d=new U;ms.getBarycoord($h,ao,oo,co,d),i&&(u.uv=ms.getInterpolatedAttribute(i,o,c,l,d,new it)),r&&(u.uv1=ms.getInterpolatedAttribute(r,o,c,l,d,new it)),a&&(u.normal=ms.getInterpolatedAttribute(a,o,c,l,d,new U),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new U,materialIndex:0};ms.getNormal(ao,oo,co,f.normal),u.face=f,u.barycoord=d}return u}var $r=new wt,Qh=new wt,ed=new wt,vm=new wt,td=new tt,fo=new U,Cl=new cn,nd=new tt,Pl=new ks,da=class extends xt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ol,this.bindMatrix=new tt,this.bindMatrixInverse=new tt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Yn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,fo),this.boundingBox.expandByPoint(fo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new cn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,fo),this.boundingSphere.expandByPoint(fo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cl.copy(this.boundingSphere),Cl.applyMatrix4(i),e.ray.intersectsSphere(Cl)!==!1&&(nd.copy(i).invert(),Pl.copy(e.ray).applyMatrix4(nd),!(this.boundingBox!==null&&Pl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Pl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new wt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ol?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===jd?this.bindMatrixInverse.copy(this.bindMatrix).invert():pt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Qh.fromBufferAttribute(i.attributes.skinIndex,e),ed.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?($r.copy(t),t.set(0,0,0,0)):($r.set(t.x,t.y,t.z,1),t.set(0,0,0)),$r.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=ed.getComponent(r);if(a!==0){let o=Qh.getComponent(r);td.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(vm.copy($r).applyMatrix4(td),a)}}return t.isVector4&&(t.w=$r.w),t.applyMatrix4(this.bindMatrixInverse)}},Er=class extends Zt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Tr=class extends on{constructor(e=null,t=1,n=1,i,r,a,o,c,l=an,u=an,d,f){super(null,a,o,c,l,u,i,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},id=new tt,_m=new tt,fa=class s{constructor(e=[],t=[]){this.uuid=Fi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){pt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new tt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new tt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:_m;id.multiplyMatrices(o,t[r]),id.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Tr(t,e,e,ui,Qn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(pt("Skeleton: No bone found with UUID:",r),a=new Er),this.bones.push(a),this.boneInverses.push(new tt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},fn=class extends qt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},dr=new tt,sd=new tt,po=[],rd=new Yn,ym=new tt,Qr=new xt,ea=new cn,pn=class extends xt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new fn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,ym)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Yn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,dr),rd.copy(e.boundingBox).applyMatrix4(dr),this.boundingBox.union(rd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new cn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,dr),ea.copy(e.boundingSphere).applyMatrix4(dr),this.boundingSphere.union(ea)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Qr.geometry=this.geometry,Qr.material=this.material,Qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ea.copy(this.boundingSphere),ea.applyMatrix4(n),e.ray.intersectsSphere(ea)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,dr),sd.multiplyMatrices(n,dr),Qr.matrixWorld=sd,Qr.raycast(e,po);for(let a=0,o=po.length;a<o;a++){let c=po[a];c.instanceId=r,c.object=this,t.push(c)}po.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new fn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Tr(new Float32Array(i*this.count),i,this.count,tc,Qn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=i*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ls=new cn,Mm=new it(.5,.5),mo=new U,ci=class{constructor(e=new Kn,t=new Kn,n=new Kn,i=new Kn,r=new Kn,a=new Kn){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=oi,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],d=r[5],f=r[6],h=r[7],g=r[8],v=r[9],p=r[10],m=r[11],x=r[12],S=r[13],_=r[14],M=r[15];if(i[0].setComponents(l-a,h-u,m-g,M-x).normalize(),i[1].setComponents(l+a,h+u,m+g,M+x).normalize(),i[2].setComponents(l+o,h+d,m+v,M+S).normalize(),i[3].setComponents(l-o,h-d,m-v,M-S).normalize(),n)i[4].setComponents(c,f,p,_).normalize(),i[5].setComponents(l-c,h-f,m-p,M-_).normalize();else if(i[4].setComponents(l-c,h-f,m-p,M-_).normalize(),t===oi)i[5].setComponents(l+c,h+f,m+p,M+_).normalize();else if(t===gs)i[5].setComponents(c,f,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ls.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ls.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ls)}intersectsSprite(e){Ls.center.set(0,0,0);let t=Mm.distanceTo(e.center);return Ls.radius=.7071067811865476+t,Ls.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ls)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(mo.x=i.normal.x>0?e.max.x:e.min.x,mo.y=i.normal.y>0?e.max.y:e.min.y,mo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(mo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ad=new tt,Fo=class s{constructor(){this.coordinateSystem=oi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];ad.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new ci),n[i].setFromProjectionMatrix(ad,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new ci),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var Ar=class extends kn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},No=new U,Uo=new U,od=new tt,ta=new ks,go=new cn,Il=new U,cd=new U,zs=class extends Zt{constructor(e=new Gt,t=new Ar){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)No.fromBufferAttribute(t,i-1),Uo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=No.distanceTo(Uo);e.setAttribute("lineDistance",new Ct(n,1))}else pt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),go.copy(n.boundingSphere),go.applyMatrix4(i),go.radius+=r,e.ray.intersectsSphere(go)===!1)return;od.copy(i).invert(),ta.copy(e.ray).applyMatrix4(od);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let h=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let v=h,p=g-1;v<p;v+=l){let m=u.getX(v),x=u.getX(v+1),S=xo(this,e,ta,c,m,x,v);S&&t.push(S)}if(this.isLineLoop){let v=u.getX(g-1),p=u.getX(h),m=xo(this,e,ta,c,v,p,g-1);m&&t.push(m)}}else{let h=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let v=h,p=g-1;v<p;v+=l){let m=xo(this,e,ta,c,v,v+1,v);m&&t.push(m)}if(this.isLineLoop){let v=xo(this,e,ta,c,g-1,h,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function xo(s,e,t,n,i,r,a){let o=s.geometry.attributes.position;if(No.fromBufferAttribute(o,i),Uo.fromBufferAttribute(o,r),t.distanceSqToSegment(No,Uo,Il,cd)>n)return;Il.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Il);if(!(l<e.near||l>e.far))return{distance:l,point:cd.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var ld=new U,ud=new U,pa=class extends zs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)ld.fromBufferAttribute(t,i),ud.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+ld.distanceTo(ud);e.setAttribute("lineDistance",new Ct(n,1))}else pt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ma=class extends zs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Rr=class extends kn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},hd=new tt,kl=new ks,bo=new cn,vo=new U,ga=class extends Zt{constructor(e=new Gt,t=new Rr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bo.copy(n.boundingSphere),bo.applyMatrix4(i),bo.radius+=r,e.ray.intersectsSphere(bo)===!1)return;hd.copy(i).invert(),kl.copy(e.ray).applyMatrix4(hd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),h=Math.min(l.count,a.start+a.count);for(let g=f,v=h;g<v;g++){let p=l.getX(g);vo.fromBufferAttribute(d,p),dd(vo,p,c,i,e,t,this)}}else{let f=Math.max(0,a.start),h=Math.min(d.count,a.start+a.count);for(let g=f,v=h;g<v;g++)vo.fromBufferAttribute(d,g),dd(vo,g,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function dd(s,e,t,n,i,r,a){let o=kl.distanceSqToPoint(s);if(o<t){let c=new U;kl.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var xa=class extends on{constructor(e=[],t=Js,n,i,r,a,o,c,l,u){super(e,t,n,i,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Hs=class extends on{constructor(e,t,n,i,r,a,o,c,l){super(e,t,n,i,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var yi=class extends on{constructor(e,t,n=$n,i,r,a,o=an,c=an,l,u=ji,d=1){if(u!==ji&&u!==ns)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,i,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new yr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ba=class extends yi{constructor(e,t=$n,n=Js,i,r,a=an,o=an,c,l=ji){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},va=class extends on{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},_n=class s extends Gt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],d=[],f=0,h=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Ct(l,3)),this.setAttribute("normal",new Ct(u,3)),this.setAttribute("uv",new Ct(d,2));function g(v,p,m,x,S,_,M,T,b,E,N){let P=_/b,C=M/E,R=_/2,O=M/2,I=T/2,H=b+1,W=E+1,V=0,Q=0,Y=new U;for(let Z=0;Z<W;Z++){let $=Z*C-O;for(let Ee=0;Ee<H;Ee++){let We=Ee*P-R;Y[v]=We*x,Y[p]=$*S,Y[m]=I,l.push(Y.x,Y.y,Y.z),Y[v]=0,Y[p]=0,Y[m]=T>0?1:-1,u.push(Y.x,Y.y,Y.z),d.push(Ee/b),d.push(1-Z/E),V+=1}}for(let Z=0;Z<E;Z++)for(let $=0;$<b;$++){let Ee=f+$+H*Z,We=f+$+H*(Z+1),ne=f+($+1)+H*(Z+1),Ae=f+($+1)+H*Z;c.push(Ee,We,Ae),c.push(We,ne,Ae),Q+=6}o.addGroup(h,Q,N),h+=Q,f+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},_a=class s extends Gt{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],u=t/2,d=Math.PI/2*e,f=t,h=2*d+f,g=n*2+r,v=i+1,p=new U,m=new U;for(let x=0;x<=g;x++){let S=0,_=0,M=0,T=0;if(x<=n){let N=x/n,P=N*Math.PI/2;_=-u-e*Math.cos(P),M=e*Math.sin(P),T=-e*Math.cos(P),S=N*d}else if(x<=n+r){let N=(x-n)/r;_=-u+N*t,M=e,T=0,S=d+N*f}else{let N=(x-n-r)/n,P=N*Math.PI/2;_=u+e*Math.sin(P),M=e*Math.cos(P),T=e*Math.sin(P),S=d+f+N*d}let b=Math.max(0,Math.min(1,S/h)),E=0;x===0?E=.5/i:x===g&&(E=-.5/i);for(let N=0;N<=i;N++){let P=N/i,C=P*Math.PI*2,R=Math.sin(C),O=Math.cos(C);m.x=-M*O,m.y=_,m.z=M*R,o.push(m.x,m.y,m.z),p.set(-M*O,T,M*R),p.normalize(),c.push(p.x,p.y,p.z),l.push(P+E,b)}if(x>0){let N=(x-1)*v;for(let P=0;P<i;P++){let C=N+P,R=N+P+1,O=x*v+P,I=x*v+P+1;a.push(C,R,O),a.push(R,I,O)}}}this.setIndex(a),this.setAttribute("position",new Ct(o,3)),this.setAttribute("normal",new Ct(c,3)),this.setAttribute("uv",new Ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var Ci=class s extends Gt{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let u=[],d=[],f=[],h=[],g=0,v=[],p=n/2,m=0;x(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new Ct(d,3)),this.setAttribute("normal",new Ct(f,3)),this.setAttribute("uv",new Ct(h,2));function x(){let _=new U,M=new U,T=0,b=(t-e)/n;for(let E=0;E<=r;E++){let N=[],P=E/r,C=P*(t-e)+e;for(let R=0;R<=i;R++){let O=R/i,I=O*c+o,H=Math.sin(I),W=Math.cos(I);M.x=C*H,M.y=-P*n+p,M.z=C*W,d.push(M.x,M.y,M.z),_.set(H,b,W).normalize(),f.push(_.x,_.y,_.z),h.push(O,1-P),N.push(g++)}v.push(N)}for(let E=0;E<i;E++)for(let N=0;N<r;N++){let P=v[N][E],C=v[N+1][E],R=v[N+1][E+1],O=v[N][E+1];(e>0||N!==0)&&(u.push(P,C,O),T+=3),(t>0||N!==r-1)&&(u.push(C,R,O),T+=3)}l.addGroup(m,T,0),m+=T}function S(_){let M=g,T=new it,b=new U,E=0,N=_===!0?e:t,P=_===!0?1:-1;for(let R=1;R<=i;R++)d.push(0,p*P,0),f.push(0,P,0),h.push(.5,.5),g++;let C=g;for(let R=0;R<=i;R++){let I=R/i*c+o,H=Math.cos(I),W=Math.sin(I);b.x=N*W,b.y=p*P,b.z=N*H,d.push(b.x,b.y,b.z),f.push(0,P,0),T.x=H*.5+.5,T.y=W*.5*P+.5,h.push(T.x,T.y),g++}for(let R=0;R<i;R++){let O=M+R,I=C+R;_===!0?u.push(I,I+1,O):u.push(I+1,I,O),E+=3}l.addGroup(m,E,_===!0?1:2),m+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Oo=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){pt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),l=n[i]-a,l<0)o=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===a)return i/(r-1);let u=n[i],f=n[i+1]-u,h=(a-u)/f;return(i+h)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),c=t||(a.isVector2?new it:new U);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,i=[],r=[],a=[],o=new U,c=new tt;for(let h=0;h<=e;h++){let g=h/e;i[h]=this.getTangentAt(g,new U)}r[0]=new U,a[0]=new U;let l=Number.MAX_VALUE,u=Math.abs(i[0].x),d=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=l&&(l=u,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let h=1;h<=e;h++){if(r[h]=r[h-1].clone(),a[h]=a[h-1].clone(),o.crossVectors(i[h-1],i[h]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Pt(i[h-1].dot(i[h]),-1,1));r[h].applyMatrix4(c.makeRotationAxis(o,g))}a[h].crossVectors(i[h],r[h])}if(t===!0){let h=Math.acos(Pt(r[0].dot(r[e]),-1,1));h/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(h=-h);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],h*g)),a[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function Mu(){let s=0,e=0,t=0,n=0;function i(r,a,o,c){s=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){i(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,d){let f=(a-r)/l-(o-r)/(l+u)+(o-a)/u,h=(o-a)/u-(c-a)/(u+d)+(c-o)/d;f*=u,h*=u,i(a,o,f,h)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+n*o}}}var fd=new U,pd=new U,Ll=new Mu,Dl=new Mu,Fl=new Mu,Ji=class extends Oo{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new U){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=i[(o-1)%r]:(pd.subVectors(i[0],i[1]).add(i[0]),l=pd);let d=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?u=i[(o+2)%r]:(fd.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=fd),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),h),v=Math.pow(d.distanceToSquared(f),h),p=Math.pow(f.distanceToSquared(u),h);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),Ll.initNonuniformCatmullRom(l.x,d.x,f.x,u.x,g,v,p),Dl.initNonuniformCatmullRom(l.y,d.y,f.y,u.y,g,v,p),Fl.initNonuniformCatmullRom(l.z,d.z,f.z,u.z,g,v,p)}else this.curveType==="catmullrom"&&(Ll.initCatmullRom(l.x,d.x,f.x,u.x,this.tension),Dl.initCatmullRom(l.y,d.y,f.y,u.y,this.tension),Fl.initCatmullRom(l.z,d.z,f.z,u.z,this.tension));return n.set(Ll.calc(c),Dl.calc(c),Fl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new U().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var Gs=class s extends Gt{constructor(e=[new it(0,-.5),new it(.5,0),new it(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Pt(i,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],u=1/t,d=new U,f=new it,h=new U,g=new U,v=new U,p=0,m=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:p=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,h.x=m*1,h.y=-p,h.z=m*0,v.copy(h),h.normalize(),c.push(h.x,h.y,h.z);break;case e.length-1:v.normalize(),c.push(v.x,v.y,v.z);break;default:p=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,h.x=m*1,h.y=-p,h.z=m*0,g.copy(h),h.x+=v.x,h.y+=v.y,h.z+=v.z,h.normalize(),c.push(h.x,h.y,h.z),v.copy(g)}for(let x=0;x<=t;x++){let S=n+x*u*i,_=Math.sin(S),M=Math.cos(S);for(let T=0;T<=e.length-1;T++){d.x=e[T].x*_,d.y=e[T].y,d.z=e[T].x*M,a.push(d.x,d.y,d.z),f.x=x/t,f.y=T/(e.length-1),o.push(f.x,f.y);let b=c[3*T+0]*_,E=c[3*T+1],N=c[3*T+0]*M;l.push(b,E,N)}}for(let x=0;x<t;x++)for(let S=0;S<e.length-1;S++){let _=S+x*e.length,M=_,T=_+e.length,b=_+e.length+1,E=_+1;r.push(M,T,E),r.push(b,E,T)}this.setIndex(r),this.setAttribute("position",new Ct(a,3)),this.setAttribute("uv",new Ct(o,2)),this.setAttribute("normal",new Ct(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var Xt=class s extends Gt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,u=c+1,d=e/o,f=t/c,h=[],g=[],v=[],p=[];for(let m=0;m<u;m++){let x=m*f-a;for(let S=0;S<l;S++){let _=S*d-r;g.push(_,-x,0),v.push(0,0,1),p.push(S/o),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let x=0;x<o;x++){let S=x+l*m,_=x+l*(m+1),M=x+1+l*(m+1),T=x+1+l*m;h.push(S,_,T),h.push(_,M,T)}this.setIndex(h),this.setAttribute("position",new Ct(g,3)),this.setAttribute("normal",new Ct(v,3)),this.setAttribute("uv",new Ct(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var Vs=class s extends Gt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,u=[],d=new U,f=new U,h=[],g=[],v=[],p=[];for(let m=0;m<=n;m++){let x=[],S=m/n,_=a+S*o,M=e*Math.cos(_),T=Math.sqrt(e*e-M*M),b=0;m===0&&a===0?b=.5/t:m===n&&c===Math.PI&&(b=-.5/t);for(let E=0;E<=t;E++){let N=E/t,P=i+N*r;d.x=-T*Math.cos(P),d.y=M,d.z=T*Math.sin(P),g.push(d.x,d.y,d.z),f.copy(d).normalize(),v.push(f.x,f.y,f.z),p.push(N+b,1-S),x.push(l++)}u.push(x)}for(let m=0;m<n;m++)for(let x=0;x<t;x++){let S=u[m][x+1],_=u[m][x],M=u[m+1][x],T=u[m+1][x+1];(m!==0||a>0)&&h.push(S,_,T),(m!==n-1||c<Math.PI)&&h.push(_,M,T)}this.setIndex(h),this.setAttribute("position",new Ct(g,3)),this.setAttribute("normal",new Ct(v,3)),this.setAttribute("uv",new Ct(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ya=class s extends Gt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let c=[],l=[],u=[],d=[],f=new U,h=new U,g=new U;for(let v=0;v<=n;v++){let p=a+v/n*o;for(let m=0;m<=i;m++){let x=m/i*r;h.x=(e+t*Math.cos(p))*Math.cos(x),h.y=(e+t*Math.cos(p))*Math.sin(x),h.z=t*Math.sin(p),l.push(h.x,h.y,h.z),f.x=e*Math.cos(x),f.y=e*Math.sin(x),g.subVectors(h,f).normalize(),u.push(g.x,g.y,g.z),d.push(m/i),d.push(v/n)}}for(let v=1;v<=n;v++)for(let p=1;p<=i;p++){let m=(i+1)*v+p-1,x=(i+1)*(v-1)+p-1,S=(i+1)*(v-1)+p,_=(i+1)*v+p;c.push(m,x,_),c.push(x,S,_)}this.setIndex(c),this.setAttribute("position",new Ct(l,3)),this.setAttribute("normal",new Ct(u,3)),this.setAttribute("uv",new Ct(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Ma=class extends kn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ze(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function $s(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(md(i))i.isRenderTargetTexture?(pt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(md(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Dn(s){let e={};for(let t=0;t<s.length;t++){let n=$s(s[t]);for(let i in n)e[i]=n[i]}return e}function md(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Sm(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Su(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:It.workingColorSpace}var df={clone:$s,merge:Dn},wm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Em=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Bt=class extends kn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wm,this.fragmentShader=Em,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$s(e.uniforms),this.uniformsGroups=Sm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Ze().setHex(i.value);break;case"v2":this.uniforms[n].value=new it().fromArray(i.value);break;case"v3":this.uniforms[n].value=new U().fromArray(i.value);break;case"v4":this.uniforms[n].value=new wt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Mt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new tt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Bo=class extends Bt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Nt=class extends kn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uc,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Sn=class extends Nt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new it(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Pt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ns('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ns('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Cr=class extends kn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$d,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ko=class extends kn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ps(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function na(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function Tm(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function gd(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)i[a++]=s[o+c]}return i}function Am(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}var Pi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},zo=class extends Pi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ds,endingEnd:Ds}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Fs:r=e,o=2*t-n;break;case ra:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Fs:a=e,c=2*n-t;break;case ra:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,h=this._weightNext,g=(n-t)/(i-t),v=g*g,p=v*g,m=-f*p+2*f*v-f*g,x=(1+f)*p+(-1.5-2*f)*v+(-.5+f)*g+1,S=(-1-h)*p+(1.5+h)*v+.5*g,_=h*p-h*v;for(let M=0;M!==o;++M)r[M]=m*a[u+M]+x*a[l+M]+S*a[c+M]+_*a[d+M];return r}},Sa=class extends Pi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(i-t),d=1-u;for(let f=0;f!==o;++f)r[f]=a[l+f]*d+a[c+f]*u;return r}},Ho=class extends Pi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Go=class extends Pi{interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let g=(n-t)/(i-t),v=1-g;for(let p=0;p!==o;++p)r[p]=a[l+p]*v+a[c+p]*g;return r}let f=o*2,h=e-1;for(let g=0;g!==o;++g){let v=a[l+g],p=a[c+g],m=h*f+g*2,x=d[m],S=d[m+1],_=e*f+g*2,M=u[_],T=u[_+1],b=Cm(n,t,x,M,i);r[g]=ff(b,v,S,T,p)}return r}};function ff(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function Rm(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function Cm(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){let o=ff(r,e,t,n,i)-s;if(Math.abs(o)<1e-10)break;let c=Rm(r,e,t,n,i);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Hn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ps(t,this.TimeBufferType),this.values=ps(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ps(e.times,Array),values:ps(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),na(e.settings)&&(n.settings={inTangents:ps(e.settings.inTangents,Array),outTangents:ps(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ho(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Sa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Go(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Us:t=this.InterpolantFactoryMethodDiscrete;break;case Os:t=this.InterpolantFactoryMethodLinear;break;case Mo:t=this.InterpolantFactoryMethodSmooth;break;case Bl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return pt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Us;case this.InterpolantFactoryMethodLinear:return Os;case this.InterpolantFactoryMethodSmooth:return Mo;case this.InterpolantFactoryMethodBezier:return Bl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;na(this.settings)&&(xd(this.settings.inTangents,e),xd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;na(this.settings)&&(bd(this.settings.inTangents,e),bd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(_t("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(_t("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){_t("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){_t("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&zp(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){_t("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Mo,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(i)c=!0;else{let d=o*n,f=d-n,h=d+n;for(let g=0;g!==n;++g){let v=t[d+g];if(v!==t[f+g]||v!==t[h+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*n,f=a*n;for(let h=0;h!==n;++h)t[f+h]=t[d+h]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,na(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function xd(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function bd(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=Os;var Yi=class extends Hn{constructor(e,t,n){super(e,t,n)}};Yi.prototype.ValueTypeName="bool";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Us;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var wa=class extends Hn{constructor(e,t,n,i){super(e,t,n,i)}};wa.prototype.ValueTypeName="color";var Zi=class extends Hn{constructor(e,t,n,i){super(e,t,n,i)}};Zi.prototype.ValueTypeName="number";var Vo=class extends Pi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t),l=e*o;for(let u=l+o;l!==u;l+=4)Ht.slerpFlat(r,0,a,l-o,a,l,c);return r}},$i=class extends Hn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Vo(this.times,this.values,this.getValueSize(),e)}};$i.prototype.ValueTypeName="quaternion";$i.prototype.InterpolantFactoryMethodSmooth=void 0;var Qi=class extends Hn{constructor(e,t,n){super(e,t,n)}};Qi.prototype.ValueTypeName="string";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=Us;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends Hn{constructor(e,t,n,i){super(e,t,n,i)}};xs.prototype.ValueTypeName="vector";var Ws=class{constructor(e="",t=-1,n=[],i=Nc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Fi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Im(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Hn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let u=Tm(c);c=gd(c,1,u),l=gd(l,1,u),!i&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Zi(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],u=l.name.match(r);if(u&&u.length>1){let d=u[1],f=i[d];f||(i[d]=f=[]),f.push(l)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Pm(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Zi;case"vector":case"vector2":case"vector3":case"vector4":return xs;case"color":return wa;case"quaternion":return $i;case"bool":case"boolean":return Yi;case"string":return Qi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Im(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Pm(s.type);if(s.times===void 0){let n=[],i=[];Am(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),na(s.settings)&&(t.settings={inTangents:ps(s.settings.inTangents,Float32Array),outTangents:ps(s.settings.outTangents,Float32Array)}),t}var Ai={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(vd(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!vd(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function vd(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Wo=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&i.onStart!==void 0&&i.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=l.length;d<f;d+=2){let h=l[d],g=l[d+1];if(h.global&&(h.lastIndex=0),h.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},pf=new Wo,Ii=class{constructor(e){this.manager=e!==void 0?e:pf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ii.DEFAULT_MATERIAL_NAME="__DEFAULT";var qi={},zl=class extends Error{constructor(e,t){super(e),this.response=t}},Pr=class extends Ii{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ai.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(qi[e]!==void 0){qi[e].push({onLoad:t,onProgress:n,onError:i});return}qi[e]=[],qi[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&pt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=qi[e],d=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),h=f?parseInt(f):0,g=h!==0,v=0,p=new ReadableStream({start(m){x();function x(){d.read().then(({done:S,value:_})=>{if(S)m.close();else{v+=_.byteLength;let M=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:h});for(let T=0,b=u.length;T<b;T++){let E=u[T];E.onProgress&&E.onProgress(M)}m.enqueue(_),x()}},S=>{m.error(S)})}}});return new Response(p)}else throw new zl(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o==="")return l.text();{let d=/charset="?([^;"\s]*)"?/i.exec(o),f=d&&d[1]?d[1].toLowerCase():void 0,h=new TextDecoder(f);return l.arrayBuffer().then(g=>h.decode(g))}}}).then(l=>{Ai.add(`file:${e}`,l);let u=qi[e];delete qi[e];for(let d=0,f=u.length;d<f;d++){let h=u[d];h.onLoad&&h.onLoad(l)}}).catch(l=>{let u=qi[e];if(u===void 0)throw this.manager.itemError(e),l;delete qi[e];for(let d=0,f=u.length;d<f;d++){let h=u[d];h.onError&&h.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var fr=new WeakMap,qo=class extends Ii{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ai.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=fr.get(a);d===void 0&&(d=[],fr.set(a,d)),d.push({onLoad:t,onError:i})}return a}let o=vr("img");function c(){u(),t&&t(this);let d=fr.get(this)||[];for(let f=0;f<d.length;f++){let h=d[f];h.onLoad&&h.onLoad(this)}fr.delete(this),r.manager.itemEnd(e)}function l(d){u(),i&&i(d),Ai.remove(`image:${e}`);let f=fr.get(this)||[];for(let h=0;h<f.length;h++){let g=f[h];g.onError&&g.onError(d)}fr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ai.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Ea=class extends Ii{constructor(e){super(e)}load(e,t,n,i){let r=new on,a=new qo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},bs=class extends Zt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Nl=new tt,_d=new U,yd=new U,vs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ci,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;_d.setFromMatrixPosition(e.matrixWorld),t.position.copy(_d),yd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(yd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Nl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Nl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,c=i?i.x/r.x:0,l=i?i.y/r.y:0;e.coordinateSystem===gs||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Nl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},_o=new U,yo=new Ht,Ti=new U,Ta=class extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(_o,yo,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_o,yo,Ti.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(_o,yo,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_o,yo,Ti.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},fs=new U,Md=new it,Sd=new it,tn=class extends Ta{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Bs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ia*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bs*2*Math.atan(Math.tan(ia*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fs.x,fs.y).multiplyScalar(-e/fs.z),fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fs.x,fs.y).multiplyScalar(-e/fs.z)}getViewSize(e,t){return this.getViewBounds(e,Md,Sd),t.subVectors(Sd,Md)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ia*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Hl=class extends vs{constructor(){super(new tn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Bs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},qs=class extends bs{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Hl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Gl=class extends vs{constructor(){super(new tn(90,1,.5,500)),this.isPointLightShadow=!0}},es=class extends bs{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Gl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},In=class extends Ta{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Vl=class extends vs{constructor(){super(new In(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xs=class extends bs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new Vl}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ts=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Li=class extends Gt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Ul=new WeakMap,Aa=class extends Ii{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&pt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&pt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ai.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{Ul.has(a)===!0?(i&&i(Ul.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Ai.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Ul.set(c,l),Ai.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ai.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var pr=-90,mr=1,Ir=class extends Zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new tn(pr,mr,e,t);i.layers=this.layers,this.add(i);let r=new tn(pr,mr,e,t);r.layers=this.layers,this.add(r);let a=new tn(pr,mr,e,t);a.layers=this.layers,this.add(a);let o=new tn(pr,mr,e,t);o.layers=this.layers,this.add(o);let c=new tn(pr,mr,e,t);c.layers=this.layers,this.add(c);let l=new tn(pr,mr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===oi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===gs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,f,h),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Xo=class extends tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var jo=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,a;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,i,c,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){o.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,a=i;r!==a;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,i){Ht.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let a=this._workIndex*r;Ht.multiplyQuaternionsFlat(e,a,e,t,e,n),Ht.slerpFlat(e,t,e,t,e,a,i)}_lerp(e,t,n,i,r){let a=1-i;for(let o=0;o!==r;++o){let c=t+o;e[c]=e[c]*a+e[n+o]*i}}_lerpAdditive(e,t,n,i,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*i}}},wu="\\[\\]\\.:\\/",Lm=new RegExp("["+wu+"]","g"),Eu="[^"+wu+"]",Dm="[^"+wu.replace("\\.","")+"]",Fm=/((?:WC+[\/:])*)/.source.replace("WC",Eu),Nm=/(WCOD+)?/.source.replace("WCOD",Dm),Um=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Eu),Om=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Eu),Bm=new RegExp("^"+Fm+Nm+Um+Om+"$"),km=["material","materials","bones","map"],Wl=class{constructor(e,t,n){let i=n||Wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Wt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Lm,"")}static parseTrackName(e){let t=Bm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);km.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){pt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){_t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){_t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){_t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){_t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){_t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){_t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){_t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[i];if(a===void 0){let l=t.nodeName;_t("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){_t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){_t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Wt.Composite=Wl;Wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Wt.prototype.GetterByBindingType=[Wt.prototype._getValue_direct,Wt.prototype._getValue_array,Wt.prototype._getValue_arrayElement,Wt.prototype._getValue_toArray];Wt.prototype.SetterByBindingTypeAndVersioning=[[Wt.prototype._setValue_direct,Wt.prototype._setValue_direct_setNeedsUpdate,Wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_array,Wt.prototype._setValue_array_setNeedsUpdate,Wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_arrayElement,Wt.prototype._setValue_arrayElement_setNeedsUpdate,Wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_fromArray,Wt.prototype._setValue_fromArray_setNeedsUpdate,Wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ko=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,a=r.length,o=new Array(a),c={endingStart:Ds,endingEnd:Ds};for(let l=0;l!==a;++l){let u=r[l].createInterpolant(null);o[l]=u,u.settings=c}this._interpolantSettings=c,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Jd,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,r=e._clip.duration,a=r/i,o=i/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);let c=o.parameterPositions,l=o.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/a,l[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Zd:for(let u=0,d=c.length;u!==d;++u)c[u].evaluate(a),l[u].accumulateAdditive(o);break;case Nc:default:for(let u=0,d=c.length;u!==d;++u)c[u].evaluate(a),l[u].accumulate(i,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,a=n===Yd;if(e===0)return r===-1?i:a&&(r&1)===1?t-i:i;if(n===Kd){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=t||i<0){let o=Math.floor(i/t);i-=t*o,r+=Math.abs(o);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=i;if(a&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=Fs,i.endingEnd=Fs):(e?i.endingStart=this.zeroSlopeAtStart?Fs:Ds:i.endingStart=ra,t?i.endingEnd=this.zeroSlopeAtEnd?Fs:Ds:i.endingEnd=ra)}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,c=a.sampleValues;return o[0]=r,c[0]=t,o[1]=r+e,c[1]=n,this}},zm=new Float32Array(1),Ra=class extends _i{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,a=e._propertyBindings,o=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,u=l[c];u===void 0&&(u={},l[c]=u);for(let d=0;d!==r;++d){let f=i[d],h=f.name,g=u[h];if(g!==void 0)++g.referenceCount,a[d]=g;else{if(g=a[d],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,c,h));continue}let v=t&&t._propertyBindings[d].binding.parsedPath;g=new jo(Wt.create(n,h,v),f.ValueTypeName,f.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,c,h),a[d]=g}o[d].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=i.length,i.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a[r],c=o.knownActions,l=c[c.length-1],u=e._byClipCacheIndex;l._byClipCacheIndex=u,c[u]=l,c.pop(),e._byClipCacheIndex=null;let d=o.actionByRoot,f=(e._localRoot||this._root).uuid;delete d[f],c.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,a=i[t];a===void 0&&(a={},i[t]=a),a[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[i],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Sa(new Float32Array(2),new Float32Array(2),1,zm),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,a=typeof e=="string"?Ws.findByName(i,e):e,o=a!==null?a.uuid:e,c=this._actionsByClip[o],l=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Nc),c!==void 0){let d=c.actionByRoot[r];if(d!==void 0&&d.blendMode===n)return d;l=c.knownActions[0],a===null&&(a=l._clip)}if(a===null)return null;let u=new Ko(this,a,t,n);return this._bindAction(u,l),this._addInactiveAction(u,o,r),u}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?Ws.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(i,e,r,a);let o=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)o[l].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let a=r.knownActions;for(let o=0,c=a.length;o!==c;++o){let l=a[o];this._deactivateAction(l);let u=l._cacheIndex,d=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,d._cacheIndex=u,t[u]=d,t.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a in n){let o=n[a].actionByRoot,c=o[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var ql=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};function Tu(s,e,t,n){let i=Hm(n);switch(t){case uu:return s*e;case tc:return s*e/i.components*i.byteLength;case nc:return s*e/i.components*i.byteLength;case ys:return s*e*2/i.components*i.byteLength;case ic:return s*e*2/i.components*i.byteLength;case hu:return s*e*3/i.components*i.byteLength;case ui:return s*e*4/i.components*i.byteLength;case sc:return s*e*4/i.components*i.byteLength;case Ca:case Pa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ia:case La:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ac:case cc:return Math.max(s,16)*Math.max(e,8)/4;case rc:case oc:return Math.max(s,8)*Math.max(e,8)/2;case lc:case uc:case dc:case fc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case hc:case Da:case pc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case mc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case gc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case xc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case bc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case vc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case _c:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case yc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Mc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Sc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case wc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Ec:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Tc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Ac:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Rc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Cc:case Pc:case Ic:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Lc:case Dc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Fa:case Fc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Hm(s){switch(s){case Gn:case au:return{byteLength:1,components:1};case Nr:case ou:case dn:return{byteLength:2,components:1};case Qo:case ec:return{byteLength:2,components:4};case $n:case $o:case Qn:return{byteLength:4,components:1};case cu:case lu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?pt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Uf(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Vm(s){let e=new WeakMap;function t(o,c){let l=o.array,u=o.usage,d=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,u),o.onUploadCallback();let h;if(l instanceof Float32Array)h=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)h=s.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?h=s.HALF_FLOAT:h=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=s.SHORT;else if(l instanceof Uint32Array)h=s.UNSIGNED_INT;else if(l instanceof Int32Array)h=s.INT;else if(l instanceof Int8Array)h=s.BYTE;else if(l instanceof Uint8Array)h=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){let u=c.array,d=c.updateRanges;if(s.bindBuffer(l,o),d.length===0)s.bufferSubData(l,0,u);else{d.sort((h,g)=>h.start-g.start);let f=0;for(let h=1;h<d.length;h++){let g=d[f],v=d[h];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,d[f]=v)}d.length=f+1;for(let h=0,g=d.length;h<g;h++){let v=d[h];s.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(s.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:r,update:a}}var Wm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qm=`#ifdef USE_ALPHAHASH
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
#endif`,Xm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Km=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ym=`#ifdef USE_AOMAP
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
#endif`,Zm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$m=`#ifdef USE_BATCHING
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
#endif`,Qm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,eg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ng=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ig=`#ifdef USE_IRIDESCENCE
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
#endif`,sg=`#ifdef USE_BUMPMAP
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
#endif`,rg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ag=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,og=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ug=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,hg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,dg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,fg=`#define PI 3.141592653589793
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
} // validated`,pg=`vec3 transformedNormal = objectNormal;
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
#endif`,mg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vg="gl_FragColor = linearToOutputTexel( gl_FragColor );",_g=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yg=`#ifdef USE_ENVMAP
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
#endif`,Mg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Sg=`#ifdef USE_ENVMAP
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
#endif`,wg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Eg=`#ifdef USE_ENVMAP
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
#endif`,Tg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ag=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pg=`#ifdef USE_GRADIENTMAP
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
}`,Ig=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ng=`#ifdef USE_ENVMAP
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
#endif`,Ug=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zg=`PhysicalMaterial material;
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
#endif`,Hg=`uniform sampler2D dfgLUT;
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
}`,Gg=`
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
#endif`,Vg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Xg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$g=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qg=`#if defined( USE_POINTS_UV )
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
#endif`,e0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,t0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,n0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,i0=`#if defined( USE_MORPHCOLORS )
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
#endif`,s0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r0=`#ifdef USE_MORPHTARGETS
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
#endif`,a0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,c0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,l0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,d0=`#ifdef USE_NORMALMAP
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
#endif`,f0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,p0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,m0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,g0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,x0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,b0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,v0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,y0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,M0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,S0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,w0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,E0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,T0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,A0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,R0=`float getShadowMask() {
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
}`,C0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,P0=`#ifdef USE_SKINNING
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
#endif`,I0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,L0=`#ifdef USE_SKINNING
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
#endif`,D0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,F0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,N0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,U0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,O0=`#ifdef USE_TRANSMISSION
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
#endif`,B0=`#ifdef USE_TRANSMISSION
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
#endif`,k0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,V0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,W0=`uniform sampler2D t2D;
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
}`,q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X0=`uniform float backgroundBlurriness;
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
}`,j0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J0=`#include <common>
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
}`,Y0=`#if DEPTH_PACKING == 3200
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
}`,Z0=`#define DISTANCE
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
}`,$0=`#define DISTANCE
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
}`,Q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ex=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tx=`uniform float scale;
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
}`,nx=`uniform vec3 diffuse;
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
}`,ix=`#include <common>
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
}`,sx=`uniform vec3 diffuse;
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
}`,rx=`#define LAMBERT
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
}`,ax=`#define LAMBERT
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
}`,ox=`#define MATCAP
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
}`,cx=`#define MATCAP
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
}`,lx=`#define NORMAL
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
}`,ux=`#define NORMAL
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
}`,hx=`#define PHONG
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
}`,dx=`#define PHONG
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
}`,fx=`#define STANDARD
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
}`,px=`#define STANDARD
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
}`,mx=`#define TOON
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
}`,gx=`#define TOON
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
}`,xx=`uniform float size;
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
}`,bx=`uniform vec3 diffuse;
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
}`,vx=`#include <common>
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
}`,_x=`uniform vec3 color;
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
}`,yx=`uniform float rotation;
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
}`,Mx=`uniform vec3 diffuse;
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
}`,St={alphahash_fragment:Wm,alphahash_pars_fragment:qm,alphamap_fragment:Xm,alphamap_pars_fragment:jm,alphatest_fragment:Km,alphatest_pars_fragment:Jm,aomap_fragment:Ym,aomap_pars_fragment:Zm,batching_pars_vertex:$m,batching_vertex:Qm,begin_vertex:eg,beginnormal_vertex:tg,bsdfs:ng,iridescence_fragment:ig,bumpmap_pars_fragment:sg,clipping_planes_fragment:rg,clipping_planes_pars_fragment:ag,clipping_planes_pars_vertex:og,clipping_planes_vertex:cg,color_fragment:lg,color_pars_fragment:ug,color_pars_vertex:hg,color_vertex:dg,common:fg,defaultnormal_vertex:pg,displacementmap_pars_vertex:mg,displacementmap_vertex:gg,emissivemap_fragment:xg,emissivemap_pars_fragment:bg,colorspace_fragment:vg,colorspace_pars_fragment:_g,envmap_fragment:yg,envmap_common_pars_fragment:Mg,envmap_pars_fragment:Sg,envmap_pars_vertex:wg,envmap_physical_pars_fragment:Ng,envmap_vertex:Eg,fog_vertex:Tg,fog_pars_vertex:Ag,fog_fragment:Rg,fog_pars_fragment:Cg,gradientmap_pars_fragment:Pg,lightmap_pars_fragment:Ig,lights_lambert_fragment:Lg,lights_lambert_pars_fragment:Dg,lights_pars_begin:Fg,lights_toon_fragment:Ug,lights_toon_pars_fragment:Og,lights_phong_fragment:Bg,lights_phong_pars_fragment:kg,lights_physical_fragment:zg,lights_physical_pars_fragment:Hg,lights_fragment_begin:Gg,lights_fragment_maps:Vg,lights_fragment_end:Wg,lightprobes_pars_fragment:qg,logdepthbuf_fragment:Xg,logdepthbuf_pars_fragment:jg,logdepthbuf_pars_vertex:Kg,logdepthbuf_vertex:Jg,map_fragment:Yg,map_pars_fragment:Zg,map_particle_fragment:$g,map_particle_pars_fragment:Qg,metalnessmap_fragment:e0,metalnessmap_pars_fragment:t0,morphinstance_vertex:n0,morphcolor_vertex:i0,morphnormal_vertex:s0,morphtarget_pars_vertex:r0,morphtarget_vertex:a0,normal_fragment_begin:o0,normal_fragment_maps:c0,normal_pars_fragment:l0,normal_pars_vertex:u0,normal_vertex:h0,normalmap_pars_fragment:d0,clearcoat_normal_fragment_begin:f0,clearcoat_normal_fragment_maps:p0,clearcoat_pars_fragment:m0,iridescence_pars_fragment:g0,opaque_fragment:x0,packing:b0,premultiplied_alpha_fragment:v0,project_vertex:_0,dithering_fragment:y0,dithering_pars_fragment:M0,roughnessmap_fragment:S0,roughnessmap_pars_fragment:w0,shadowmap_pars_fragment:E0,shadowmap_pars_vertex:T0,shadowmap_vertex:A0,shadowmask_pars_fragment:R0,skinbase_vertex:C0,skinning_pars_vertex:P0,skinning_vertex:I0,skinnormal_vertex:L0,specularmap_fragment:D0,specularmap_pars_fragment:F0,tonemapping_fragment:N0,tonemapping_pars_fragment:U0,transmission_fragment:O0,transmission_pars_fragment:B0,uv_pars_fragment:k0,uv_pars_vertex:z0,uv_vertex:H0,worldpos_vertex:G0,background_vert:V0,background_frag:W0,backgroundCube_vert:q0,backgroundCube_frag:X0,cube_vert:j0,cube_frag:K0,depth_vert:J0,depth_frag:Y0,distance_vert:Z0,distance_frag:$0,equirect_vert:Q0,equirect_frag:ex,linedashed_vert:tx,linedashed_frag:nx,meshbasic_vert:ix,meshbasic_frag:sx,meshlambert_vert:rx,meshlambert_frag:ax,meshmatcap_vert:ox,meshmatcap_frag:cx,meshnormal_vert:lx,meshnormal_frag:ux,meshphong_vert:hx,meshphong_frag:dx,meshphysical_vert:fx,meshphysical_frag:px,meshtoon_vert:mx,meshtoon_frag:gx,points_vert:xx,points_frag:bx,shadow_vert:vx,shadow_frag:_x,sprite_vert:yx,sprite_frag:Mx},et={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Mt}},envmap:{envMap:{value:null},envMapRotation:{value:new Mt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Mt},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0},uvTransform:{value:new Mt}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}}},ei={basic:{uniforms:Dn([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.fog]),vertexShader:St.meshbasic_vert,fragmentShader:St.meshbasic_frag},lambert:{uniforms:Dn([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:St.meshlambert_vert,fragmentShader:St.meshlambert_frag},phong:{uniforms:Dn([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:St.meshphong_vert,fragmentShader:St.meshphong_frag},standard:{uniforms:Dn([et.common,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.roughnessmap,et.metalnessmap,et.fog,et.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag},toon:{uniforms:Dn([et.common,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.gradientmap,et.fog,et.lights,{emissive:{value:new Ze(0)}}]),vertexShader:St.meshtoon_vert,fragmentShader:St.meshtoon_frag},matcap:{uniforms:Dn([et.common,et.bumpmap,et.normalmap,et.displacementmap,et.fog,{matcap:{value:null}}]),vertexShader:St.meshmatcap_vert,fragmentShader:St.meshmatcap_frag},points:{uniforms:Dn([et.points,et.fog]),vertexShader:St.points_vert,fragmentShader:St.points_frag},dashed:{uniforms:Dn([et.common,et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:St.linedashed_vert,fragmentShader:St.linedashed_frag},depth:{uniforms:Dn([et.common,et.displacementmap]),vertexShader:St.depth_vert,fragmentShader:St.depth_frag},normal:{uniforms:Dn([et.common,et.bumpmap,et.normalmap,et.displacementmap,{opacity:{value:1}}]),vertexShader:St.meshnormal_vert,fragmentShader:St.meshnormal_frag},sprite:{uniforms:Dn([et.sprite,et.fog]),vertexShader:St.sprite_vert,fragmentShader:St.sprite_frag},background:{uniforms:{uvTransform:{value:new Mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:St.background_vert,fragmentShader:St.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Mt}},vertexShader:St.backgroundCube_vert,fragmentShader:St.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:St.cube_vert,fragmentShader:St.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:St.equirect_vert,fragmentShader:St.equirect_frag},distance:{uniforms:Dn([et.common,et.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:St.distance_vert,fragmentShader:St.distance_frag},shadow:{uniforms:Dn([et.lights,et.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:St.shadow_vert,fragmentShader:St.shadow_frag}};ei.physical={uniforms:Dn([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Mt},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Mt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Mt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Mt},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Mt},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Mt},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Mt},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Mt}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag};var Bc={r:0,b:0,g:0},Sx=new tt,Of=new Mt;Of.set(-1,0,0,0,1,0,0,0,1);function wx(s,e,t,n,i,r){let a=new Ze(0),o=i===!0?0:1,c,l,u=null,d=0,f=null;function h(x){let S=x.isScene===!0?x.background:null;if(S&&S.isTexture){let _=x.backgroundBlurriness>0;S=e.get(S,_)}return S}function g(x){let S=!1,_=h(x);_===null?p(a,o):_&&_.isColor&&(p(_,1),S=!0);let M=s.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(x,S){let _=h(S);_&&_.isCubeTexture?(l===void 0&&(l=new xt(new _n(1,1,1),new Bt({name:"BackgroundCubeMaterial",uniforms:$s(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,T,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Sx.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Of),l.material.toneMapped=It.getTransfer(_.colorSpace)!==Vt,(u!==_||d!==_.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=_,d=_.version,f=s.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new xt(new Xt(2,2),new Bt({name:"BackgroundMaterial",uniforms:$s(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=It.getTransfer(_.colorSpace)!==Vt,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,f=s.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,S){x.getRGB(Bc,Su(s)),t.buffers.color.setClear(Bc.r,Bc.g,Bc.b,S,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,S=1){a.set(x),o=S,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,p(a,o)},render:g,addToRenderList:v,dispose:m}}function Ex(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,a=!1;function o(C,R,O,I,H){let W=!1,V=d(C,I,O,R);r!==V&&(r=V,l(r.object)),W=h(C,I,O,H),W&&g(C,I,O,H),H!==null&&e.update(H,s.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,_(C,R,O,I),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function c(){return s.createVertexArray()}function l(C){return s.bindVertexArray(C)}function u(C){return s.deleteVertexArray(C)}function d(C,R,O,I){let H=I.wireframe===!0,W=n[R.id];W===void 0&&(W={},n[R.id]=W);let V=C.isInstancedMesh===!0?C.id:0,Q=W[V];Q===void 0&&(Q={},W[V]=Q);let Y=Q[O.id];Y===void 0&&(Y={},Q[O.id]=Y);let Z=Y[H];return Z===void 0&&(Z=f(c()),Y[H]=Z),Z}function f(C){let R=[],O=[],I=[];for(let H=0;H<t;H++)R[H]=0,O[H]=0,I[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:O,attributeDivisors:I,object:C,attributes:{},index:null}}function h(C,R,O,I){let H=r.attributes,W=R.attributes,V=0,Q=O.getAttributes();for(let Y in Q)if(Q[Y].location>=0){let $=H[Y],Ee=W[Y];if(Ee===void 0&&(Y==="instanceMatrix"&&C.instanceMatrix&&(Ee=C.instanceMatrix),Y==="instanceColor"&&C.instanceColor&&(Ee=C.instanceColor)),$===void 0||$.attribute!==Ee||Ee&&$.data!==Ee.data)return!0;V++}return r.attributesNum!==V||r.index!==I}function g(C,R,O,I){let H={},W=R.attributes,V=0,Q=O.getAttributes();for(let Y in Q)if(Q[Y].location>=0){let $=W[Y];$===void 0&&(Y==="instanceMatrix"&&C.instanceMatrix&&($=C.instanceMatrix),Y==="instanceColor"&&C.instanceColor&&($=C.instanceColor));let Ee={};Ee.attribute=$,$&&$.data&&(Ee.data=$.data),H[Y]=Ee,V++}r.attributes=H,r.attributesNum=V,r.index=I}function v(){let C=r.newAttributes;for(let R=0,O=C.length;R<O;R++)C[R]=0}function p(C){m(C,0)}function m(C,R){let O=r.newAttributes,I=r.enabledAttributes,H=r.attributeDivisors;O[C]=1,I[C]===0&&(s.enableVertexAttribArray(C),I[C]=1),H[C]!==R&&(s.vertexAttribDivisor(C,R),H[C]=R)}function x(){let C=r.newAttributes,R=r.enabledAttributes;for(let O=0,I=R.length;O<I;O++)R[O]!==C[O]&&(s.disableVertexAttribArray(O),R[O]=0)}function S(C,R,O,I,H,W,V){V===!0?s.vertexAttribIPointer(C,R,O,H,W):s.vertexAttribPointer(C,R,O,I,H,W)}function _(C,R,O,I){v();let H=I.attributes,W=O.getAttributes(),V=R.defaultAttributeValues;for(let Q in W){let Y=W[Q];if(Y.location>=0){let Z=H[Q];if(Z===void 0&&(Q==="instanceMatrix"&&C.instanceMatrix&&(Z=C.instanceMatrix),Q==="instanceColor"&&C.instanceColor&&(Z=C.instanceColor)),Z!==void 0){let $=Z.normalized,Ee=Z.itemSize,We=e.get(Z);if(We===void 0)continue;let ne=We.buffer,Ae=We.type,le=We.bytesPerElement,Te=Ae===s.INT||Ae===s.UNSIGNED_INT||Z.gpuType===$o;if(Z.isInterleavedBufferAttribute){let ge=Z.data,je=ge.isInterleavedBuffer===!0?ge.stride:ge.itemSize,ot=Z.offset;if(ge.isInstancedInterleavedBuffer||ge.isInstancedBufferAttribute){for(let Ke=0;Ke<Y.locationSize;Ke++)m(Y.location+Ke,ge.meshPerAttribute);C.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let Ke=0;Ke<Y.locationSize;Ke++)p(Y.location+Ke);s.bindBuffer(s.ARRAY_BUFFER,ne);for(let Ke=0;Ke<Y.locationSize;Ke++)S(Y.location+Ke,Ee/Y.locationSize,Ae,$,je*le,(ot+Ee/Y.locationSize*Ke)*le,Te)}else{if(Z.isInstancedBufferAttribute){for(let ge=0;ge<Y.locationSize;ge++)m(Y.location+ge,Z.meshPerAttribute);C.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ge=0;ge<Y.locationSize;ge++)p(Y.location+ge);s.bindBuffer(s.ARRAY_BUFFER,ne);for(let ge=0;ge<Y.locationSize;ge++)S(Y.location+ge,Ee/Y.locationSize,Ae,$,Ee*le,Ee/Y.locationSize*ge*le,Te)}}else if(V!==void 0){let $=V[Q];if($!==void 0)switch($.length){case 2:s.vertexAttrib2fv(Y.location,$);break;case 3:s.vertexAttrib3fv(Y.location,$);break;case 4:s.vertexAttrib4fv(Y.location,$);break;default:s.vertexAttrib1fv(Y.location,$)}}}}x()}function M(){N();for(let C in n){let R=n[C];for(let O in R){let I=R[O];for(let H in I){let W=I[H];for(let V in W)u(W[V].object),delete W[V];delete I[H]}}delete n[C]}}function T(C){if(n[C.id]===void 0)return;let R=n[C.id];for(let O in R){let I=R[O];for(let H in I){let W=I[H];for(let V in W)u(W[V].object),delete W[V];delete I[H]}}delete n[C.id]}function b(C){for(let R in n){let O=n[R];for(let I in O){let H=O[I];if(H[C.id]===void 0)continue;let W=H[C.id];for(let V in W)u(W[V].object),delete W[V];delete H[C.id]}}}function E(C){for(let R in n){let O=n[R],I=C.isInstancedMesh===!0?C.id:0,H=O[I];if(H!==void 0){for(let W in H){let V=H[W];for(let Q in V)u(V[Q].object),delete V[Q];delete H[W]}delete O[I],Object.keys(O).length===0&&delete n[R]}}}function N(){P(),a=!0,r!==i&&(r=i,l(r.object))}function P(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:N,resetDefaultState:P,dispose:M,releaseStatesOfGeometry:T,releaseStatesOfObject:E,releaseStatesOfProgram:b,initAttributes:v,enableAttribute:p,disableUnusedAttributes:x}}function Tx(s,e,t){let n;function i(c){n=c}function r(c,l){s.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,u){u!==0&&(s.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let f=0;for(let h=0;h<u;h++)f+=l[h];t.update(f,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Ax(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(b){return!(b!==ui&&n.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let E=b===dn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==Gn&&b!==Qn&&!E&&n.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function c(b){if(b==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(pt("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&pt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&pt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),M=s.getParameter(s.MAX_SAMPLES),T=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:_,maxSamples:M,samples:T}}function Rx(s){let e=this,t=null,n=0,i=!1,r=!1,a=new Kn,o=new Mt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let h=d.length!==0||f||n!==0||i;return i=f,n=d.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,h){let g=d.clippingPlanes,v=d.clipIntersection,p=d.clipShadows,m=s.get(d);if(!i||g===null||g.length===0||r&&!p)r?u(null):l();else{let x=r?0:n,S=x*4,_=m.clippingState||null;c.value=_,_=u(g,f,S,h);for(let M=0;M!==S;++M)_[M]=t[M];m.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,f,h,g){let v=d!==null?d.length:0,p=null;if(v!==0){if(p=c.value,g!==!0||p===null){let m=h+v*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(p===null||p.length<m)&&(p=new Float32Array(m));for(let S=0,_=h;S!==v;++S,_+=4)a.copy(d[S]).applyMatrix4(x,o),a.normal.toArray(p,_),p[_+3]=a.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}var Qs=class extends hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new xa(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new _n(5,5,5),r=new Bt({name:"CubemapFromEquirect",uniforms:$s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:wn,blending:Mi});r.uniforms.tEquirect.value=t;let a=new xt(i,r),o=t.minFilter;return t.minFilter===Ln&&(t.minFilter=sn),new Ir(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},mf=256,Cx=3,Px=20,Bf=256,kf=16,Ix=3,Lx=new U,Dx=new Ze,kr=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ir(1,10,null),this._boxMesh=new xt(new _n(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=Lx}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,f=c.autoClearColor,h=c.autoClearDepth,g=c.autoClearStencil,v=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(e.background=c.getClearColor(Dx));let p=new Ir(n,i,u);return p.position.copy(o),p.update(c,e),c.autoClear=d,c.autoClearColor=f,c.autoClearDepth=h,c.autoClearStencil=g,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(mf,vu(e))}_fromTexture(e,t){e.mapping===Js||e.mapping===Dr?this._setSize(e.image.length===0?mf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=gf(e,!1,!1),n=Math.log2(e)-Cx;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=gf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Js||e.mapping===Dr?(this._cubemapMaterial===null&&(this._cubemapMaterial=bf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Fx(),this._integrationMaterial=Nx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/kf);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-Ix)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(Bf*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ux());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(r,0,n)}};function gf(s,e,t){return new Qs(s,{minFilter:Ln,generateMipmaps:e,type:dn,colorSpace:Bn,depthBuffer:t})}function Ba(s,e,t){return new Bt({name:s,uniforms:e,vertexShader:St.cube_vert,fragmentShader:t,side:wn,blending:Mi,depthTest:!1,depthWrite:!1})}function Fx(){return Ba("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Bf}u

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
	`)}function Nx(){return Ba("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:kf}},`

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
	`)}function Ux(){return Ba("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Px}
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
	`)}function xf(){return Ba("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function bf(){return Ba("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ox(s){let e=new WeakMap,t=new WeakMap,n=null;function i(f,h=!1){return f==null?null:h?a(f):r(f)}function r(f){if(f&&f.isTexture){let h=f.mapping;if(h===Jo||h===Yo)if(e.has(f)){let g=e.get(f).texture;return o(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let v=new Qs(g.height);return v.fromEquirectangularTexture(s,f),e.set(f,v),f.addEventListener("dispose",l),o(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let h=f.mapping,g=h===Jo||h===Yo,v=h===Js||h===Dr;if(g||v){let p=t.get(f),m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new kr(s)),p=g?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),p.texture;if(p!==void 0)return p.texture;{let x=f.image;return g&&x&&x.height>0||v&&x&&c(x)?(n===null&&(n=new kr(s)),p=g?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),f.addEventListener("dispose",u),p.texture):null}}}return f}function o(f,h){return h===Jo?f.mapping=Js:h===Yo&&(f.mapping=Dr),f}function c(f){let h=0,g=6;for(let v=0;v<g;v++)f[v]!==void 0&&h++;return h===g}function l(f){let h=f.target;h.removeEventListener("dispose",l);let g=e.get(h);g!==void 0&&(e.delete(h),g.dispose())}function u(f){let h=f.target;h.removeEventListener("dispose",u);let g=t.get(h);g!==void 0&&(t.delete(h),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function Bx(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Ns("WebGLRenderer: "+n+" extension not supported."),i}}}function kx(s,e,t,n){let i={},r=new WeakMap,a=new FinalizationRegistry(g=>delete i[g]);function o(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete i[g.id],a.unregister(g);let v=r.get(g);v&&(e.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,v){return i[v.id]!==void 0||(v.addEventListener("dispose",o),i[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function u(g){let v=g.attributes;for(let p in v)e.update(v[p],s.ARRAY_BUFFER)}function d(g){let v=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let x=v!==null?v.array.length:p.array.length/3-1,S=p.count>=65535?ha:ua,_=new S(Math.ceil(x/3)*6,1),M=_.array;if(v!==null){let b=v.array;m=v.version;for(let E=0,N=0;E<x;E+=3){let P=b[E+0],C=b[E+1],R=b[E+2];M[N++]=P,M[N++]=C,M[N++]=C,M[N++]=R,M[N++]=R,M[N++]=P}}else{m=p.version;for(let b=0,E=0;b<x;b+=3){let N=b+0,P=b+1,C=b+2;M[E++]=N,M[E++]=P,M[E++]=P,M[E++]=C,M[E++]=C,M[E++]=N}}_.version=m;let T=r.get(g);T&&e.remove(T),r.set(g,_)}function f(g){let v=r.get(g);if(v){let p=g.index;p!==null&&v.version<p.version&&d(g)}else d(g);return r.get(g)}function h(){for(let g in i){let v=i[g].deref();v!==void 0&&c(v)}}return{get:l,update:u,getWireframeAttribute:f,dispose:h}}function zx(s,e,t){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,f){s.drawElements(n,f,r,d*a),t.update(f,n,1)}function l(d,f,h){h!==0&&(s.drawElementsInstanced(n,f,r,d*a,h),t.update(f,n,h))}function u(d,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,h);let v=0;for(let p=0;p<h;p++)v+=f[p];t.update(v,n,1)}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Hx(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:_t("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Gx(s,e,t){let n=new WeakMap,i=new wt;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==d){let N=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",N)};f!==void 0&&f.texture.dispose();let h=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],S=0;h===!0&&(S=1),g===!0&&(S=2),v===!0&&(S=3);let _=o.attributes.position.count*S,M=1;_>e.maxTextureSize&&(M=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let T=new Float32Array(_*M*4*d),b=new ca(T,_,M,d);b.type=Qn,b.needsUpdate=!0;let E=S*4;for(let P=0;P<d;P++){let C=p[P],R=m[P],O=x[P],I=_*M*4*P;for(let H=0;H<C.count;H++){let W=H*E;h===!0&&(i.fromBufferAttribute(C,H),T[I+W+0]=i.x,T[I+W+1]=i.y,T[I+W+2]=i.z,T[I+W+3]=0),g===!0&&(i.fromBufferAttribute(R,H),T[I+W+4]=i.x,T[I+W+5]=i.y,T[I+W+6]=i.z,T[I+W+7]=0),v===!0&&(i.fromBufferAttribute(O,H),T[I+W+8]=i.x,T[I+W+9]=i.y,T[I+W+10]=i.z,T[I+W+11]=O.itemSize===4?i.w:1)}}f={count:d,texture:b,size:new it(_,M)},n.set(o,f),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let h=0;for(let v=0;v<l.length;v++)h+=l[v];let g=o.morphTargetsRelative?1:1-h;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Vx(s,e,t,n,i){let r=new WeakMap;function a(l){let u=i.render.frame,d=l.geometry,f=e.get(l,d);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let h=l.skeleton;r.get(h)!==u&&(h.update(),r.set(h,u))}return f}function o(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var Wx={[$l]:"LINEAR_TONE_MAPPING",[Ql]:"REINHARD_TONE_MAPPING",[eu]:"CINEON_TONE_MAPPING",[tu]:"ACES_FILMIC_TONE_MAPPING",[iu]:"AGX_TONE_MAPPING",[su]:"NEUTRAL_TONE_MAPPING",[nu]:"CUSTOM_TONE_MAPPING"};function qx(s,e,t,n,i,r){let a=new hn(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new Gt;u.setAttribute("position",new Ct([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ct([0,2,0,0,2,0],2));let d=new Bo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new xt(u,d),h=new In(-1,1,1,-1,0,1),g=null,v=null,p=!1,m,x=null,S=[],_=!1;this.setSize=function(M,T){a.setSize(M,T),o!==null&&o.setSize(M,T),c!==null&&c.setSize(M,T);for(let b=0;b<S.length;b++){let E=S[b];E.setSize&&E.setSize(M,T)}},this.setEffects=function(M){S=M,_=S.length>0&&S[0].isRenderPass===!0;let T=a.width,b=a.height;S.length>0&&o===null&&(o=new hn(T,b,{type:dn,depthBuffer:!1,stencilBuffer:!1}),c=new hn(T,b,{type:dn,depthBuffer:!1,stencilBuffer:!1}));let E=i===!0&&S.some(N=>N.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&l===null&&(l=new yi(T,b),r===!0&&(l.format=ns,l.type=Zs)),a.dispose(),a.depthTexture=E?l:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let N=0;N<S.length;N++){let P=S[N];P.setSize&&P.setSize(T,b),E&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(l)}},this.begin=function(M,T){if(p||M.toneMapping===li&&S.length===0)return!1;if(x=T,T!==null){let b=T.width,E=T.height;(a.width!==b||a.height!==E)&&this.setSize(b,E)}return _===!1&&M.setRenderTarget(a),m=M.toneMapping,M.toneMapping=li,!0},this.hasRenderPass=function(){return _},this.end=function(M,T){M.toneMapping=m,p=!0;let b=a,E=o;for(let N=0;N<S.length;N++){let P=S[N];P.enabled!==!1&&(P.render(M,E,b,T),P.needsSwap!==!1&&(b=E,E=E===o?c:o))}if(g!==M.outputColorSpace||v!==M.toneMapping){g=M.outputColorSpace,v=M.toneMapping,d.defines={},It.getTransfer(g)===Vt&&(d.defines.SRGB_TRANSFER="");let N=Wx[v];N&&(d.defines[N]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=b.texture,M.setRenderTarget(x),M.render(f,h),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var zf=new on,Hf=new yi(1,1),Gf=new ba(1),Vf=new ca,Wf=new Do,qf=new xa,vf=[],_f=[],yf=new Float32Array(16),Mf=new Float32Array(9),Sf=new Float32Array(4);function zr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=vf[i];if(r===void 0&&(r=new Float32Array(i),vf[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function mn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function gn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Hc(s,e){let t=_f[e];t===void 0&&(t=new Int32Array(e),_f[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Xx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function jx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;s.uniform2fv(this.addr,e),gn(t,e)}}function Kx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(mn(t,e))return;s.uniform3fv(this.addr,e),gn(t,e)}}function Jx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;s.uniform4fv(this.addr,e),gn(t,e)}}function Yx(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;Sf.set(n),s.uniformMatrix2fv(this.addr,!1,Sf),gn(t,n)}}function Zx(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;Mf.set(n),s.uniformMatrix3fv(this.addr,!1,Mf),gn(t,n)}}function $x(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;yf.set(n),s.uniformMatrix4fv(this.addr,!1,yf),gn(t,n)}}function Qx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function eb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;s.uniform2iv(this.addr,e),gn(t,e)}}function tb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;s.uniform3iv(this.addr,e),gn(t,e)}}function nb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;s.uniform4iv(this.addr,e),gn(t,e)}}function ib(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function sb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;s.uniform2uiv(this.addr,e),gn(t,e)}}function rb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;s.uniform3uiv(this.addr,e),gn(t,e)}}function ab(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;s.uniform4uiv(this.addr,e),gn(t,e)}}function Gc(s){return s.version===0&&(s.compareFunction=mu,s.needsUpdate=!0),s}function ob(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Gc(Hf):r=zf,t.setTexture2D(e||r,i)}function cb(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Wf,i)}function lb(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Gc(Gf):r=qf,t.setTextureCube(e||r,i)}function ub(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Vf,i)}function hb(s){switch(s){case 5126:return Xx;case 35664:return jx;case 35665:return Kx;case 35666:return Jx;case 35674:return Yx;case 35675:return Zx;case 35676:return $x;case 5124:case 35670:return Qx;case 35667:case 35671:return eb;case 35668:case 35672:return tb;case 35669:case 35673:return nb;case 5125:return ib;case 36294:return sb;case 36295:return rb;case 36296:return ab;case 35678:case 36198:case 36298:case 36306:case 35682:return ob;case 35679:case 36299:case 36307:return cb;case 35680:case 36300:case 36308:case 36293:return lb;case 36289:case 36303:case 36311:case 36292:return ub}}function db(s,e){s.uniform1fv(this.addr,e)}function fb(s,e){let t=zr(e,this.size,2);s.uniform2fv(this.addr,t)}function pb(s,e){let t=zr(e,this.size,3);s.uniform3fv(this.addr,t)}function mb(s,e){let t=zr(e,this.size,4);s.uniform4fv(this.addr,t)}function gb(s,e){let t=zr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function xb(s,e){let t=zr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function bb(s,e){let t=zr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function vb(s,e){s.uniform1iv(this.addr,e)}function _b(s,e){s.uniform2iv(this.addr,e)}function yb(s,e){s.uniform3iv(this.addr,e)}function Mb(s,e){s.uniform4iv(this.addr,e)}function Sb(s,e){s.uniform1uiv(this.addr,e)}function wb(s,e){s.uniform2uiv(this.addr,e)}function Eb(s,e){s.uniform3uiv(this.addr,e)}function Tb(s,e){s.uniform4uiv(this.addr,e)}function Ab(s,e,t){let n=this.cache,i=e.length,r=Hc(t,i);mn(n,r)||(s.uniform1iv(this.addr,r),gn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Gc(Hf):a=zf;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function Rb(s,e,t){let n=this.cache,i=e.length,r=Hc(t,i);mn(n,r)||(s.uniform1iv(this.addr,r),gn(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Wf,r[a])}function Cb(s,e,t){let n=this.cache,i=e.length,r=Hc(t,i);mn(n,r)||(s.uniform1iv(this.addr,r),gn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Gc(Gf):a=qf;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,r[o])}function Pb(s,e,t){let n=this.cache,i=e.length,r=Hc(t,i);mn(n,r)||(s.uniform1iv(this.addr,r),gn(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Vf,r[a])}function Ib(s){switch(s){case 5126:return db;case 35664:return fb;case 35665:return pb;case 35666:return mb;case 35674:return gb;case 35675:return xb;case 35676:return bb;case 5124:case 35670:return vb;case 35667:case 35671:return _b;case 35668:case 35672:return yb;case 35669:case 35673:return Mb;case 5125:return Sb;case 36294:return wb;case 36295:return Eb;case 36296:return Tb;case 35678:case 36198:case 36298:case 36306:case 35682:return Ab;case 35679:case 36299:case 36307:return Rb;case 35680:case 36300:case 36308:case 36293:return Cb;case 36289:case 36303:case 36311:case 36292:return Pb}}var Cu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=hb(t.type)}},Pu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ib(t.type)}},Iu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},Au=/(\w+)(\])?(\[|\.)?/g;function wf(s,e){s.seq.push(e),s.map[e.id]=e}function Lb(s,e,t){let n=s.name,i=n.length;for(Au.lastIndex=0;;){let r=Au.exec(n),a=Au.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){wf(t,l===void 0?new Cu(o,s,e):new Pu(o,s,e));break}else{let d=t.map[o];d===void 0&&(d=new Iu(o),wf(t,d)),t=d}}}var Br=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Lb(o,c,this)}let i=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Ef(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Db=37297,Fb=0;function Nb(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Tf=new Mt;function Ub(s){It._getMatrix(Tf,It.workingColorSpace,s);let e=`mat3( ${Tf.elements.map(t=>t.toFixed(4))} )`;switch(It.getTransfer(s)){case aa:return[e,"LinearTransferOETF"];case Vt:return[e,"sRGBTransferOETF"];default:return pt("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Af(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Nb(s.getShaderSource(e),o)}else return r}function Ob(s,e){let t=Ub(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Bb={[$l]:"Linear",[Ql]:"Reinhard",[eu]:"Cineon",[tu]:"ACESFilmic",[iu]:"AgX",[su]:"Neutral",[nu]:"Custom"};function kb(s,e){let t=Bb[e];return t===void 0?(pt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var kc=new U;function zb(){It.getLuminanceCoefficients(kc);let s=kc.x.toFixed(4),e=kc.y.toFixed(4),t=kc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Hb(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oa).join(`
`)}function Gb(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Vb(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Oa(s){return s!==""}function Rf(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Cf(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Wb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lu(s){return s.replace(Wb,qb)}function qb(s,e){let t=St[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Lu(t)}var Xb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pf(s){return s.replace(Xb,jb)}function jb(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function If(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}var Kb={[js]:"SHADOWMAP_TYPE_PCF",[Lr]:"SHADOWMAP_TYPE_VSM"};function Jb(s){return Kb[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Yb={[Dr]:"ENVMAP_MODE_REFRACTION"};function Zb(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Yb[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var $b={[Zl]:"ENVMAP_BLENDING_MULTIPLY",[qd]:"ENVMAP_BLENDING_MIX",[Xd]:"ENVMAP_BLENDING_ADD"};function Qb(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":$b[s.combine]||"ENVMAP_BLENDING_NONE"}function ev(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Jb(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Zb(t),d=Qb(t),f=Hb(t),h=Gb(r),g=i.createProgram(),v,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(Oa).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(Oa).join(`
`),p.length>0&&(p+=`
`)):(v=[If(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oa).join(`
`),p=[If(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==li?"#define TONE_MAPPING":"",t.toneMapping!==li?St.tonemapping_pars_fragment:"",t.toneMapping!==li?kb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",St.colorspace_pars_fragment,Ob("linearToOutputTexel",t.outputColorSpace),zb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Oa).join(`
`)),a=Lu(a),a=Rf(a,t),a=Cf(a,t),o=Lu(o),o=Rf(o,t),o=Cf(o,t),a=Pf(a),o=Pf(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===xu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=m+v+a,S=m+p+o,_=Ef(i,i.VERTEX_SHADER,x),M=Ef(i,i.FRAGMENT_SHADER,S);i.attachShader(g,_),i.attachShader(g,M),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function T(P){if(s.debug.checkShaderErrors){let C=i.getProgramInfoLog(g)||"",R=i.getShaderInfoLog(_)||"",O=i.getShaderInfoLog(M)||"",I=C.trim(),H=R.trim(),W=O.trim(),V=!0,Q=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(V=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,_,M);else{let Y=Af(i,_,"vertex"),Z=Af(i,M,"fragment");_t("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+I+`
`+Y+`
`+Z)}else I!==""?pt("WebGLProgram: Program Info Log:",I):(H===""||W==="")&&(Q=!1);Q&&(P.diagnostics={runnable:V,programLog:I,vertexShader:{log:H,prefix:v},fragmentShader:{log:W,prefix:p}})}i.deleteShader(_),i.deleteShader(M),b=new Br(i,g),E=Vb(i,g)}let b;this.getUniforms=function(){return b===void 0&&T(this),b};let E;this.getAttributes=function(){return E===void 0&&T(this),E};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=i.getProgramParameter(g,Db)),N},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Fb++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=_,this.fragmentShader=M,this}var tv=0,Du=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Fu(e),t.set(e,n)),n}},Fu=class{constructor(e){this.id=tv++,this.code=e,this.usedTimes=0}};function nv(s){return s===ys||s===Da||s===Fa}function iv(s,e,t,n,i,r){let a=new la,o=new Du,c=new Set,l=[],u=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,E,N,P,C,R){let O=P.fog,I=C.geometry,H=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?P.environment:null,W=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,V=e.get(b.envMap||H,W),Q=f[b.type],Y=n.precision;b.precision!==null&&(Y=n.getMaxPrecision(b.precision),Y!==b.precision&&pt("WebGLProgram.getParameters:",b.precision,"not supported, using",Y,"instead."));let Z=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,$=Z!==void 0?Z.length:0,Ee=0;I.morphAttributes.position!==void 0&&(Ee=1),I.morphAttributes.normal!==void 0&&(Ee=2),I.morphAttributes.color!==void 0&&(Ee=3);let We,ne,Ae,le;if(Q){let ae=ei[Q];We=ae.vertexShader,ne=ae.fragmentShader}else{We=b.vertexShader,ne=b.fragmentShader;let ae=o.getVertexShaderStage(b),Qe=o.getFragmentShaderStage(b);o.update(b,ae,Qe),Ae=ae.id,le=Qe.id}let Te=s.getRenderTarget(),ge=s.state.buffers.depth.getReversed(),je=C.isInstancedMesh===!0,ot=C.isBatchedMesh===!0,Ke=!!b.map,dt=!!b.matcap,_e=!!V,De=_e&&V.isPMREMTexture===!0,xe=!!b.aoMap,Et=!!b.lightMap,z=!!b.bumpMap&&b.wireframe===!1,F=!!b.normalMap,re=!!b.displacementMap,ie=!!b.emissiveMap,ce=!!b.metalnessMap,fe=!!b.roughnessMap,Ie=b.anisotropy>0,L=b.clearcoat>0,Be=b.diffuseRoughness>0,ve=b.dispersion>0,ke=b.retroreflectivity>0,he=b.iridescence>0,mt=b.sheen>0,He=b.transmission>0,Ve=Ie&&!!b.anisotropyMap,A=L&&!!b.clearcoatMap,y=L&&!!b.clearcoatNormalMap,q=L&&!!b.clearcoatRoughnessMap,Re=Be&&!!b.diffuseRoughnessMap,me=he&&!!b.iridescenceMap,ze=he&&!!b.iridescenceThicknessMap,Ue=mt&&!!b.sheenColorMap,de=mt&&!!b.sheenRoughnessMap,ue=!!b.specularMap,Fe=!!b.specularColorMap,B=!!b.specularIntensityMap,pe=He&&!!b.transmissionMap,K=He&&!!b.thicknessMap,ye=!!b.gradientMap,Se=!!b.alphaMap,X=b.alphaTest>0,se=!!b.alphaHash,Pe=!!b.extensions,oe=li;b.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(oe=s.toneMapping);let Le=De?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Ye={shaderID:Q,shaderType:b.type,shaderName:b.name,vertexShader:We,fragmentShader:ne,defines:b.defines,customVertexShaderID:Ae,customFragmentShaderID:le,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:Y,batching:ot,batchingColor:ot&&C._colorsTexture!==null,instancing:je,instancingColor:je&&C.instanceColor!==null,instancingMorph:je&&C.morphTexture!==null,outputColorSpace:Te===null?s.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:It.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Ke,matcap:dt,envMap:_e,envMapMode:_e&&V.mapping,envMapPMREM:De,envMapMaxLod:De?Le.length-1:null,envMapSize:De?Le[0].width:null,aoMap:xe,lightMap:Et,bumpMap:z,normalMap:F,displacementMap:re,emissiveMap:ie,normalMapObjectSpace:F&&b.normalMapType===Qd,normalMapTangentSpace:F&&b.normalMapType===Uc,packedNormalMap:F&&b.normalMapType===Uc&&nv(b.normalMap.format),metalnessMap:ce,roughnessMap:fe,anisotropy:Ie,anisotropyMap:Ve,clearcoat:L,clearcoatMap:A,clearcoatNormalMap:y,clearcoatRoughnessMap:q,diffuseRoughness:Be,diffuseRoughnessMap:Re,dispersion:ve,retroreflection:ke,iridescence:he,iridescenceMap:me,iridescenceThicknessMap:ze,sheen:mt,sheenColorMap:Ue,sheenRoughnessMap:de,specularMap:ue,specularColorMap:Fe,specularIntensityMap:B,transmission:He,transmissionMap:pe,thicknessMap:K,gradientMap:ye,opaque:b.transparent===!1&&b.blending===_s&&b.alphaToCoverage===!1,alphaMap:Se,alphaTest:X,alphaHash:se,combine:b.combine,mapUv:Ke&&h(b.map.channel),aoMapUv:xe&&h(b.aoMap.channel),lightMapUv:Et&&h(b.lightMap.channel),bumpMapUv:z&&h(b.bumpMap.channel),normalMapUv:F&&h(b.normalMap.channel),displacementMapUv:re&&h(b.displacementMap.channel),emissiveMapUv:ie&&h(b.emissiveMap.channel),metalnessMapUv:ce&&h(b.metalnessMap.channel),roughnessMapUv:fe&&h(b.roughnessMap.channel),anisotropyMapUv:Ve&&h(b.anisotropyMap.channel),clearcoatMapUv:A&&h(b.clearcoatMap.channel),clearcoatNormalMapUv:y&&h(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&h(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Re&&h(b.diffuseRoughnessMap.channel),iridescenceMapUv:me&&h(b.iridescenceMap.channel),iridescenceThicknessMapUv:ze&&h(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&h(b.sheenColorMap.channel),sheenRoughnessMapUv:de&&h(b.sheenRoughnessMap.channel),specularMapUv:ue&&h(b.specularMap.channel),specularColorMapUv:Fe&&h(b.specularColorMap.channel),specularIntensityMapUv:B&&h(b.specularIntensityMap.channel),transmissionMapUv:pe&&h(b.transmissionMap.channel),thicknessMapUv:K&&h(b.thicknessMap.channel),alphaMapUv:Se&&h(b.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(F||Ie),vertexNormals:!!I.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!I.attributes.uv&&(Ke||Se),fog:!!O,useFog:b.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||I.attributes.normal===void 0&&F===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ge,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:Ee,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:R.filter(ae=>ae.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&N.length>0,shadowMapType:s.shadowMap.type,toneMapping:oe,decodeVideoTexture:Ke&&b.map.isVideoTexture===!0&&It.getTransfer(b.map.colorSpace)===Vt,decodeVideoTextureEmissive:ie&&b.emissiveMap.isVideoTexture===!0&&It.getTransfer(b.emissiveMap.colorSpace)===Vt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Kt,flipSided:b.side===wn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Pe&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&b.extensions.multiDraw===!0||ot)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ye.vertexUv1s=c.has(1),Ye.vertexUv2s=c.has(2),Ye.vertexUv3s=c.has(3),c.clear(),Ye}function v(b){let E=[];if(b.shaderID?E.push(b.shaderID):(E.push(b.customVertexShaderID),E.push(b.customFragmentShaderID)),b.defines!==void 0)for(let N in b.defines)E.push(N),E.push(b.defines[N]);return b.isRawShaderMaterial===!1&&(p(E,b),m(E,b),E.push(s.outputColorSpace)),E.push(b.customProgramCacheKey),E.join()}function p(b,E){b.push(E.precision),b.push(E.outputColorSpace),b.push(E.envMapMode),b.push(E.envMapPMREM),b.push(E.envMapMaxLod),b.push(E.envMapSize),b.push(E.mapUv),b.push(E.alphaMapUv),b.push(E.lightMapUv),b.push(E.aoMapUv),b.push(E.bumpMapUv),b.push(E.normalMapUv),b.push(E.displacementMapUv),b.push(E.emissiveMapUv),b.push(E.metalnessMapUv),b.push(E.roughnessMapUv),b.push(E.anisotropyMapUv),b.push(E.clearcoatMapUv),b.push(E.clearcoatNormalMapUv),b.push(E.clearcoatRoughnessMapUv),b.push(E.diffuseRoughnessMapUv),b.push(E.iridescenceMapUv),b.push(E.iridescenceThicknessMapUv),b.push(E.sheenColorMapUv),b.push(E.sheenRoughnessMapUv),b.push(E.specularMapUv),b.push(E.specularColorMapUv),b.push(E.specularIntensityMapUv),b.push(E.transmissionMapUv),b.push(E.thicknessMapUv),b.push(E.combine),b.push(E.fogExp2),b.push(E.sizeAttenuation),b.push(E.morphTargetsCount),b.push(E.numSunLights),b.push(E.numDirLights),b.push(E.numPointLights),b.push(E.numSpotLights),b.push(E.numSpotLightMaps),b.push(E.numHemiLights),b.push(E.numRectAreaLights),b.push(E.numSunLightShadows),b.push(E.numDirLightShadows),b.push(E.numPointLightShadows),b.push(E.numSpotLightShadows),b.push(E.numSpotLightShadowsWithMaps),b.push(E.numLightProbes),b.push(E.numLightProbeGrids),b.push(E.shadowMapType),b.push(E.toneMapping),b.push(E.numClippingPlanes),b.push(E.numClipIntersection),b.push(E.depthPacking)}function m(b,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function x(b){let E=f[b.type],N;if(E){let P=ei[E];N=df.clone(P.uniforms)}else N=b.uniforms;return N}function S(b,E){let N=u.get(E);return N!==void 0?++N.usedTimes:(N=new ev(s,E,b,i),l.push(N),u.set(E,N)),N}function _(b){if(--b.usedTimes===0){let E=l.indexOf(b);l[E]=l[l.length-1],l.pop(),u.delete(b.cacheKey),b.destroy()}}function M(b){o.remove(b)}function T(){o.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:x,acquireProgram:S,releaseProgram:_,releaseShaderCache:M,programs:l,dispose:T}}function sv(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function rv(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Lf(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Df(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(f){let h=0;return f.isInstancedMesh&&(h+=2),f.isSkinnedMesh&&(h+=1),h}function o(f,h,g,v,p,m){let x=s[e];return x===void 0?(x={id:f.id,object:f,geometry:h,material:g,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:p,group:m},s[e]=x):(x.id=f.id,x.object=f,x.geometry=h,x.material=g,x.materialVariant=a(f),x.groupOrder=v,x.renderOrder=f.renderOrder,x.z=p,x.group=m),e++,x}function c(f,h,g,v,p,m,x){x.reversedDepth===!0&&(p=-p);let S=o(f,h,g,v,p,m);g.transmission>0?n.push(S):g.transparent===!0?i.push(S):t.push(S)}function l(f,h,g,v,p,m){let x=o(f,h,g,v,p,m);g.transmission>0?n.unshift(x):g.transparent===!0?i.unshift(x):t.unshift(x)}function u(f,h){t.length>1&&t.sort(f||rv),n.length>1&&n.sort(h||Lf),i.length>1&&i.sort(h||Lf)}function d(){for(let f=e,h=s.length;f<h;f++){let g=s[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:c,unshift:l,finish:d,sort:u}}function av(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new Df,s.set(n,[a])):i>=r.length?(a=new Df,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function ov(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new Ze};break;case"SpotLight":t={position:new U,direction:new U,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new U,halfWidth:new U,halfHeight:new U};break}return s[e.id]=t,t}}}function cv(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var lv=0;function uv(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function hv(s){let e=new ov,t=cv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);let i=new U,r=new tt,a=new tt;function o(l){let u=0,d=0,f=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let h=0,g=0,v=0,p=0,m=0,x=0,S=0,_=0,M=0,T=0,b=0,E=0,N=0,P=0;l.sort(uv);for(let R=0,O=l.length;R<O;R++){let I=l[R],H=I.color,W=I.intensity,V=I.distance,Q=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ys?Q=I.shadow.map.texture:Q=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=H.r*W,d+=H.g*W,f+=H.b*W;else if(I.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(I.sh.coefficients[Y],W);P++}else if(I.isSunLight){let Y=e.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Z=I.shadow,$=t.get(I);$.shadowIntensity=Z.intensity,$.shadowBias=Z.bias,$.shadowNormalBias=Z.normalBias,$.shadowRadius=Z.radius,$.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[g]=$,n.sunShadowMap[g]=Q;let Ee=Z.getViewportCount();for(let We=0;We<Ee;We++)n.sunShadowMatrix[v+We]=Z.getMatrix(We),n.sunShadowCascade[v+We]=Z._cascadeData[We];v+=Ee,g++}n.sun[h]=Y,h++}else if(I.isDirectionalLight){let Y=e.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Z=I.shadow,$=t.get(I);$.shadowIntensity=Z.intensity,$.shadowBias=Z.bias,$.shadowNormalBias=Z.normalBias,$.shadowRadius=Z.radius,$.shadowMapSize=Z.mapSize,n.directionalShadow[p]=$,n.directionalShadowMap[p]=Q,n.directionalShadowMatrix[p]=I.shadow.matrix,M++}n.directional[p]=Y,p++}else if(I.isSpotLight){let Y=e.get(I);Y.position.setFromMatrixPosition(I.matrixWorld),Y.color.copy(H).multiplyScalar(W),Y.distance=V,Y.coneCos=Math.cos(I.angle),Y.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Y.decay=I.decay,n.spot[x]=Y;let Z=I.shadow;if(I.map&&(n.spotLightMap[E]=I.map,E++,Z.updateMatrices(I),I.castShadow&&N++),n.spotLightMatrix[x]=Z.matrix,I.castShadow){let $=t.get(I);$.shadowIntensity=Z.intensity,$.shadowBias=Z.bias,$.shadowNormalBias=Z.normalBias,$.shadowRadius=Z.radius,$.shadowMapSize=Z.mapSize,n.spotShadow[x]=$,n.spotShadowMap[x]=Q,b++}x++}else if(I.isRectAreaLight){let Y=e.get(I);Y.color.copy(H).multiplyScalar(W),Y.halfWidth.set(I.width*.5,0,0),Y.halfHeight.set(0,I.height*.5,0),n.rectArea[S]=Y,S++}else if(I.isPointLight){let Y=e.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),Y.distance=I.distance,Y.decay=I.decay,I.castShadow){let Z=I.shadow,$=t.get(I);$.shadowIntensity=Z.intensity,$.shadowBias=Z.bias,$.shadowNormalBias=Z.normalBias,$.shadowRadius=Z.radius,$.shadowMapSize=Z.mapSize,$.shadowCameraNear=Z.camera.near,$.shadowCameraFar=Z.camera.far,n.pointShadow[m]=$,n.pointShadowMap[m]=Q,n.pointShadowMatrix[m]=I.shadow.matrix,T++}n.point[m]=Y,m++}else if(I.isHemisphereLight){let Y=e.get(I);Y.skyColor.copy(I.color).multiplyScalar(W),Y.groundColor.copy(I.groundColor).multiplyScalar(W),n.hemi[_]=Y,_++}}S>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=et.LTC_FLOAT_1,n.rectAreaLTC2=et.LTC_FLOAT_2):(n.rectAreaLTC1=et.LTC_HALF_1,n.rectAreaLTC2=et.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;let C=n.hash;(C.sunLength!==h||C.directionalLength!==p||C.pointLength!==m||C.spotLength!==x||C.rectAreaLength!==S||C.hemiLength!==_||C.numSunShadows!==g||C.numDirectionalShadows!==M||C.numPointShadows!==T||C.numSpotShadows!==b||C.numSpotMaps!==E||C.numLightProbes!==P)&&(n.sun.length=h,n.directional.length=p,n.spot.length=x,n.rectArea.length=S,n.point.length=m,n.hemi.length=_,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+E-N,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=N,n.numLightProbes=P,C.sunLength=h,C.directionalLength=p,C.pointLength=m,C.spotLength=x,C.rectAreaLength=S,C.hemiLength=_,C.numSunShadows=g,C.numDirectionalShadows=M,C.numPointShadows=T,C.numSpotShadows=b,C.numSpotMaps=E,C.numLightProbes=P,n.version=lv++)}function c(l,u){let d=0,f=0,h=0,g=0,v=0,p=0,m=u.matrixWorldInverse;for(let x=0,S=l.length;x<S;x++){let _=l[x];if(_.isSunLight){let M=n.sun[d];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(m),d++}else if(_.isDirectionalLight){let M=n.directional[f];M.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),f++}else if(_.isSpotLight){let M=n.spot[g];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),g++}else if(_.isRectAreaLight){let M=n.rectArea[v];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),v++}else if(_.isPointLight){let M=n.point[h];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),h++}else if(_.isHemisphereLight){let M=n.hemi[p];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(m),p++}}}return{setup:o,setupView:c,state:n}}function Ff(s){let e=new hv(s),t=[],n=[],i=[];function r(d){u.camera=d,t.length=0,n.length=0,i.length=0}function a(d){d.isLightProbeGrid?i.push(d):t.push(d)}function o(d){n.push(d)}function c(){e.setup(t),i.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function l(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function dv(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new Ff(s),e.set(i,[o])):r>=a.length?(o=new Ff(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var fv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pv=`uniform sampler2D shadow_pass;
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
}`,mv=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],gv=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Nf=new tt,Ua=new U,Ru=new U;function xv(s,e,t){let n=new ci,i=new it,r=new it,a=new wt,o=new Cr,c=new ko,l={},u=t.maxTextureSize,d={[Di]:wn,[wn]:Di,[Kt]:Kt},f=new Bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:fv,fragmentShader:pv}),h=f.clone();h.defines.HORIZONTAL_PASS=1;let g=new Gt;g.setAttribute("position",new qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new xt(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=js;let m=this.type;this.render=function(T,b,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===Td&&(pt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=js);let N=s.getRenderTarget(),P=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),R=s.state;R.setBlending(Mi),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let O=m!==this.type;O&&b.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(H=>H.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,H=T.length;I<H;I++){let W=T[I],V=W.shadow;if(V===void 0){pt("WebGLShadowMap:",W,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;i.copy(V.mapSize);let Q=V.getFrameExtents();i.multiply(Q),r.copy(V.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/Q.x),i.x=r.x*Q.x,V.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/Q.y),i.y=r.y*Q.y,V.mapSize.y=r.y));let Y=s.state.buffers.depth.getReversed();if(V.camera._reversedDepth=Y,V.map===null||O===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Lr){if(W.isPointLight){pt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new hn(i.x,i.y,{format:ys,type:dn,minFilter:sn,magFilter:sn,generateMipmaps:!1}),V.map.texture.name=W.name+".shadowMap",V.map.depthTexture=new yi(i.x,i.y,Qn),V.map.depthTexture.name=W.name+".shadowMapDepth",V.map.depthTexture.format=ji,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=an,V.map.depthTexture.magFilter=an}else W.isPointLight?(V.map=new Qs(i.x),V.map.depthTexture=new ba(i.x,$n)):(V.map=new hn(i.x,i.y),V.map.depthTexture=new yi(i.x,i.y,$n)),V.map.depthTexture.name=W.name+".shadowMap",V.map.depthTexture.format=ji,this.type===js?(V.map.depthTexture.compareFunction=Y?pu:fu,V.map.depthTexture.minFilter=sn,V.map.depthTexture.magFilter=sn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=an,V.map.depthTexture.magFilter=an);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==i.x||V.map.height!==i.y)&&V.map.setSize(i.x,i.y);let Z=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();W.isPointLight!==!0&&V.updateMatrices(W,E);let $=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:E.layers;for(let Ee=0;Ee<Z;Ee++){let We=V.getCamera(Ee);if(W.isPointLight){let ne=V.camera,Ae=V.matrix,le=W.distance||ne.far;le!==ne.far&&(ne.far=le,ne.updateProjectionMatrix()),Ua.setFromMatrixPosition(W.matrixWorld),ne.position.copy(Ua),Ru.copy(ne.position),Ru.add(mv[Ee]),ne.up.copy(gv[Ee]),ne.lookAt(Ru),ne.updateMatrixWorld(),Ae.makeTranslation(-Ua.x,-Ua.y,-Ua.z),Nf.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Nf,ne.coordinateSystem,ne.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)s.setRenderTarget(V.map,Ee),s.clear();else{Ee===0&&(s.setRenderTarget(V.map),s.clear());let ne=V.getViewport(Ee);a.set(r.x*ne.x,r.y*ne.y,r.x*ne.z,r.y*ne.w),R.viewport(a)}n=V.getFrustum(Ee),_(b,E,We,W,$,this.type)}V.isPointLightShadow!==!0&&this.type===Lr&&x(V,E),V.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(N,P,C)};function x(T,b){let E=e.update(v);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,h.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),T.mapPass===null?T.mapPass=new hn(i.x,i.y,{format:ys,type:dn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(b,null,E,f,v,null),h.uniforms.shadow_pass.value=T.mapPass.texture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(b,null,E,h,v,null)}function S(T,b,E,N){let P=null,C=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)P=C;else if(P=E.isPointLight===!0?c:o,s.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let R=P.uuid,O=b.uuid,I=l[R];I===void 0&&(I={},l[R]=I);let H=I[O];H===void 0&&(H=P.clone(),I[O]=H,b.addEventListener("dispose",M)),P=H}if(P.visible=b.visible,P.wireframe=b.wireframe,N===Lr?P.side=b.shadowSide!==null?b.shadowSide:b.side:P.side=b.shadowSide!==null?b.shadowSide:d[b.side],P.alphaMap=b.alphaMap,P.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,P.map=b.map,P.clipShadows=b.clipShadows,P.clippingPlanes=b.clippingPlanes,P.clipIntersection=b.clipIntersection,P.displacementMap=b.displacementMap,P.displacementScale=b.displacementScale,P.displacementBias=b.displacementBias,P.wireframeLinewidth=b.wireframeLinewidth,P.linewidth=b.linewidth,E.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let R=s.properties.get(P);R.light=E}return P}function _(T,b,E,N,P,C){if(T.visible===!1)return;if(T.layers.test(P)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&C===Lr)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);let I=e.update(T),H=T.material;if(Array.isArray(H)){let W=I.groups;for(let V=0,Q=W.length;V<Q;V++){let Y=W[V],Z=H[Y.materialIndex];if(Z&&Z.visible){let $=S(T,Z,N,C);T.onBeforeShadow(s,T,b,E,I,$,Y),s.renderBufferDirect(E,null,I,$,T,Y),T.onAfterShadow(s,T,b,E,I,$,Y)}}}else if(H.visible){let W=S(T,H,N,C);T.onBeforeShadow(s,T,b,E,I,W,null),s.renderBufferDirect(E,null,I,W,T,null),T.onAfterShadow(s,T,b,E,I,W,null)}}let O=T.children;for(let I=0,H=O.length;I<H;I++)_(O[I],b,E,N,P,C)}function M(T){T.target.removeEventListener("dispose",M);for(let E in l){let N=l[E],P=T.target.uuid;P in N&&(N[P].dispose(),delete N[P])}}}function bv(s,e){function t(){let B=!1,pe=new wt,K=null,ye=new wt(0,0,0,0);return{setMask:function(Se){K!==Se&&!B&&(s.colorMask(Se,Se,Se,Se),K=Se)},setLocked:function(Se){B=Se},setClear:function(Se,X,se,Pe,oe){oe===!0&&(Se*=Pe,X*=Pe,se*=Pe),pe.set(Se,X,se,Pe),ye.equals(pe)===!1&&(s.clearColor(Se,X,se,Pe),ye.copy(pe))},reset:function(){B=!1,K=null,ye.set(-1,0,0,0)}}}function n(){let B=!1,pe=!1,K=null,ye=null,Se=null;return{setReversed:function(X){if(pe!==X){let se=e.get("EXT_clip_control");X?se.clipControlEXT(se.LOWER_LEFT_EXT,se.ZERO_TO_ONE_EXT):se.clipControlEXT(se.LOWER_LEFT_EXT,se.NEGATIVE_ONE_TO_ONE_EXT),pe=X;let Pe=Se;Se=null,this.setClear(Pe)}},getReversed:function(){return pe},setTest:function(X){X?ge(s.DEPTH_TEST):je(s.DEPTH_TEST)},setMask:function(X){K!==X&&!B&&(s.depthMask(X),K=X)},setFunc:function(X){if(pe&&(X=uf[X]),ye!==X){switch(X){case wo:s.depthFunc(s.NEVER);break;case Eo:s.depthFunc(s.ALWAYS);break;case To:s.depthFunc(s.LESS);break;case xr:s.depthFunc(s.LEQUAL);break;case Ao:s.depthFunc(s.EQUAL);break;case Ro:s.depthFunc(s.GEQUAL);break;case Co:s.depthFunc(s.GREATER);break;case Po:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ye=X}},setLocked:function(X){B=X},setClear:function(X){Se!==X&&(Se=X,pe&&(X=1-X),s.clearDepth(X))},reset:function(){B=!1,K=null,ye=null,Se=null,pe=!1}}}function i(){let B=!1,pe=null,K=null,ye=null,Se=null,X=null,se=null,Pe=null,oe=null;return{setTest:function(Le){B||(Le?ge(s.STENCIL_TEST):je(s.STENCIL_TEST))},setMask:function(Le){pe!==Le&&!B&&(s.stencilMask(Le),pe=Le)},setFunc:function(Le,Ye,ae){(K!==Le||ye!==Ye||Se!==ae)&&(s.stencilFunc(Le,Ye,ae),K=Le,ye=Ye,Se=ae)},setOp:function(Le,Ye,ae){(X!==Le||se!==Ye||Pe!==ae)&&(s.stencilOp(Le,Ye,ae),X=Le,se=Ye,Pe=ae)},setLocked:function(Le){B=Le},setClear:function(Le){oe!==Le&&(s.clearStencil(Le),oe=Le)},reset:function(){B=!1,pe=null,K=null,ye=null,Se=null,X=null,se=null,Pe=null,oe=null}}}let r=new t,a=new n,o=new i,c={},l=new WeakMap,u={},d={},f={},h=new WeakMap,g=[],v=null,p=!1,m=null,x=null,S=null,_=null,M=null,T=null,b=null,E=new Ze(0,0,0),N=0,P=!1,C=null,R=null,O=null,I=null,H=null,W=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,Q=0,Y=s.getParameter(s.VERSION);Y.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(Y)[1]),V=Q>=1):Y.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),V=Q>=2);let Z=null,$={},Ee=s.getParameter(s.SCISSOR_BOX),We=s.getParameter(s.VIEWPORT),ne=new wt().fromArray(Ee),Ae=new wt().fromArray(We);function le(B,pe,K,ye){let Se=new Uint8Array(4),X=s.createTexture();s.bindTexture(B,X),s.texParameteri(B,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(B,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let se=0;se<K;se++)B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY?s.texImage3D(pe,0,s.RGBA,1,1,ye,0,s.RGBA,s.UNSIGNED_BYTE,Se):s.texImage2D(pe+se,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Se);return X}let Te={};Te[s.TEXTURE_2D]=le(s.TEXTURE_2D,s.TEXTURE_2D,1),Te[s.TEXTURE_CUBE_MAP]=le(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Te[s.TEXTURE_2D_ARRAY]=le(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Te[s.TEXTURE_3D]=le(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ge(s.DEPTH_TEST),a.setFunc(xr),z(!1),F(Xl),ge(s.CULL_FACE),xe(Mi);function ge(B){u[B]!==!0&&(s.enable(B),u[B]=!0)}function je(B){u[B]!==!1&&(s.disable(B),u[B]=!1)}function ot(B,pe){return f[B]!==pe?(s.bindFramebuffer(B,pe),f[B]=pe,B===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=pe),B===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=pe),!0):!1}function Ke(B,pe){let K=g,ye=!1;if(B){K=h.get(pe),K===void 0&&(K=[],h.set(pe,K));let Se=B.textures;if(K.length!==Se.length||K[0]!==s.COLOR_ATTACHMENT0){for(let X=0,se=Se.length;X<se;X++)K[X]=s.COLOR_ATTACHMENT0+X;K.length=Se.length,ye=!0}}else K[0]!==s.BACK&&(K[0]=s.BACK,ye=!0);ye&&s.drawBuffers(K)}function dt(B){return v!==B?(s.useProgram(B),v=B,!0):!1}let _e={[Ks]:s.FUNC_ADD,[Rd]:s.FUNC_SUBTRACT,[Cd]:s.FUNC_REVERSE_SUBTRACT};_e[Pd]=s.MIN,_e[Id]=s.MAX;let De={[Ld]:s.ZERO,[Dd]:s.ONE,[Fd]:s.SRC_COLOR,[Jl]:s.SRC_ALPHA,[zd]:s.SRC_ALPHA_SATURATE,[Bd]:s.DST_COLOR,[Ud]:s.DST_ALPHA,[Nd]:s.ONE_MINUS_SRC_COLOR,[Yl]:s.ONE_MINUS_SRC_ALPHA,[kd]:s.ONE_MINUS_DST_COLOR,[Od]:s.ONE_MINUS_DST_ALPHA,[Hd]:s.CONSTANT_COLOR,[Gd]:s.ONE_MINUS_CONSTANT_COLOR,[Vd]:s.CONSTANT_ALPHA,[Wd]:s.ONE_MINUS_CONSTANT_ALPHA};function xe(B,pe,K,ye,Se,X,se,Pe,oe,Le){if(B===Mi){p===!0&&(je(s.BLEND),p=!1);return}if(p===!1&&(ge(s.BLEND),p=!0),B!==Ad){if(B!==m||Le!==P){if((x!==Ks||M!==Ks)&&(s.blendEquation(s.FUNC_ADD),x=Ks,M=Ks),Le)switch(B){case _s:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Zn:s.blendFunc(s.ONE,s.ONE);break;case jl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Kl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:_t("WebGLState: Invalid blending: ",B);break}else switch(B){case _s:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Zn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case jl:_t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kl:_t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:_t("WebGLState: Invalid blending: ",B);break}S=null,_=null,T=null,b=null,E.set(0,0,0),N=0,m=B,P=Le}return}Se=Se||pe,X=X||K,se=se||ye,(pe!==x||Se!==M)&&(s.blendEquationSeparate(_e[pe],_e[Se]),x=pe,M=Se),(K!==S||ye!==_||X!==T||se!==b)&&(s.blendFuncSeparate(De[K],De[ye],De[X],De[se]),S=K,_=ye,T=X,b=se),(Pe.equals(E)===!1||oe!==N)&&(s.blendColor(Pe.r,Pe.g,Pe.b,oe),E.copy(Pe),N=oe),m=B,P=!1}function Et(B,pe){B.side===Kt?je(s.CULL_FACE):ge(s.CULL_FACE);let K=B.side===wn;pe&&(K=!K),z(K),B.blending===_s&&B.transparent===!1?xe(Mi):xe(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let ye=B.stencilWrite;o.setTest(ye),ye&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),ie(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ge(s.SAMPLE_ALPHA_TO_COVERAGE):je(s.SAMPLE_ALPHA_TO_COVERAGE)}function z(B){C!==B&&(B?s.frontFace(s.CW):s.frontFace(s.CCW),C=B)}function F(B){B!==wd?(ge(s.CULL_FACE),B!==R&&(B===Xl?s.cullFace(s.BACK):B===Ed?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):je(s.CULL_FACE),R=B}function re(B){B!==O&&(V&&s.lineWidth(B),O=B)}function ie(B,pe,K){B?(ge(s.POLYGON_OFFSET_FILL),(I!==pe||H!==K)&&(I=pe,H=K,a.getReversed()&&(pe=-pe,K=-K),s.polygonOffset(pe,K))):je(s.POLYGON_OFFSET_FILL)}function ce(B){B?ge(s.SCISSOR_TEST):je(s.SCISSOR_TEST)}function fe(B){B===void 0&&(B=s.TEXTURE0+W-1),Z!==B&&(s.activeTexture(B),Z=B)}function Ie(B,pe,K){K===void 0&&(Z===null?K=s.TEXTURE0+W-1:K=Z);let ye=$[K];ye===void 0&&(ye={type:void 0,texture:void 0},$[K]=ye),(ye.type!==B||ye.texture!==pe)&&(Z!==K&&(s.activeTexture(K),Z=K),s.bindTexture(B,pe||Te[B]),ye.type=B,ye.texture=pe)}function L(){let B=$[Z];B!==void 0&&B.type!==void 0&&(s.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Be(){try{s.compressedTexImage2D(...arguments)}catch(B){_t("WebGLState:",B)}}function ve(){try{s.compressedTexImage3D(...arguments)}catch(B){_t("WebGLState:",B)}}function ke(){try{s.texSubImage2D(...arguments)}catch(B){_t("WebGLState:",B)}}function he(){try{s.texSubImage3D(...arguments)}catch(B){_t("WebGLState:",B)}}function mt(){try{s.compressedTexSubImage2D(...arguments)}catch(B){_t("WebGLState:",B)}}function He(){try{s.compressedTexSubImage3D(...arguments)}catch(B){_t("WebGLState:",B)}}function Ve(){try{s.texStorage2D(...arguments)}catch(B){_t("WebGLState:",B)}}function A(){try{s.texStorage3D(...arguments)}catch(B){_t("WebGLState:",B)}}function y(){try{s.texImage2D(...arguments)}catch(B){_t("WebGLState:",B)}}function q(){try{s.texImage3D(...arguments)}catch(B){_t("WebGLState:",B)}}function Re(B){return d[B]!==void 0?d[B]:s.getParameter(B)}function me(B,pe){d[B]!==pe&&(s.pixelStorei(B,pe),d[B]=pe)}function ze(B){ne.equals(B)===!1&&(s.scissor(B.x,B.y,B.z,B.w),ne.copy(B))}function Ue(B){Ae.equals(B)===!1&&(s.viewport(B.x,B.y,B.z,B.w),Ae.copy(B))}function de(B,pe){let K=l.get(pe);K===void 0&&(K=new WeakMap,l.set(pe,K));let ye=K.get(B);ye===void 0&&(ye=s.getUniformBlockIndex(pe,B.name),s.uniformBlockBinding(pe,ye,ye),K.set(B,ye))}function ue(B,pe,K){let Se=l.get(pe).get(B);c[Se]!==K&&(s.bindBufferBase(s.UNIFORM_BUFFER,Se,K),c[Se]=K)}function Fe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},d={},Z=null,$={},f={},c={},h=new WeakMap,g=[],v=null,p=!1,m=null,x=null,S=null,_=null,M=null,T=null,b=null,E=new Ze(0,0,0),N=0,P=!1,C=null,R=null,O=null,I=null,H=null,ne.set(0,0,s.canvas.width,s.canvas.height),Ae.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ge,disable:je,bindFramebuffer:ot,drawBuffers:Ke,useProgram:dt,setBlending:xe,setMaterial:Et,setFlipSided:z,setCullFace:F,setLineWidth:re,setPolygonOffset:ie,setScissorTest:ce,activeTexture:fe,bindTexture:Ie,unbindTexture:L,compressedTexImage2D:Be,compressedTexImage3D:ve,texImage2D:y,texImage3D:q,pixelStorei:me,getParameter:Re,updateUBOMapping:de,uniformBlockBinding:ue,texStorage2D:Ve,texStorage3D:A,texSubImage2D:ke,texSubImage3D:he,compressedTexSubImage2D:mt,compressedTexSubImage3D:He,scissor:ze,viewport:Ue,reset:Fe}}function vv(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new it,u=new WeakMap,d=new Set,f,h=new WeakMap,g=new Set,v=new FinalizationRegistry(A=>g.delete(A)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,y){return p?new OffscreenCanvas(A,y):vr("canvas")}function x(A,y,q){let Re=1,me=Ve(A);if((me.width>q||me.height>q)&&(Re=q/Math.max(me.width,me.height)),Re<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ze=Math.floor(Re*me.width),Ue=Math.floor(Re*me.height);f===void 0&&(f=m(ze,Ue));let de=y?m(ze,Ue):f;return de.width=ze,de.height=Ue,de.getContext("2d").drawImage(A,0,0,ze,Ue),pt("WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+ze+"x"+Ue+")."),de}else return"data"in A&&pt("WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),A;return A}function S(A){return A.generateMipmaps}function _(A){s.generateMipmap(A)}function M(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(A,y,q,Re,me,ze=!1){if(A!==null){if(s[A]!==void 0)return s[A];pt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Ue;Re&&(Ue=e.get("EXT_texture_norm16"),Ue||pt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let de=y;if(y===s.RED&&(q===s.FLOAT&&(de=s.R32F),q===s.HALF_FLOAT&&(de=s.R16F),q===s.UNSIGNED_BYTE&&(de=s.R8),q===s.UNSIGNED_SHORT&&Ue&&(de=Ue.R16_EXT),q===s.SHORT&&Ue&&(de=Ue.R16_SNORM_EXT)),y===s.RED_INTEGER&&(q===s.UNSIGNED_BYTE&&(de=s.R8UI),q===s.UNSIGNED_SHORT&&(de=s.R16UI),q===s.UNSIGNED_INT&&(de=s.R32UI),q===s.BYTE&&(de=s.R8I),q===s.SHORT&&(de=s.R16I),q===s.INT&&(de=s.R32I)),y===s.RG&&(q===s.FLOAT&&(de=s.RG32F),q===s.HALF_FLOAT&&(de=s.RG16F),q===s.UNSIGNED_BYTE&&(de=s.RG8),q===s.UNSIGNED_SHORT&&Ue&&(de=Ue.RG16_EXT),q===s.SHORT&&Ue&&(de=Ue.RG16_SNORM_EXT)),y===s.RG_INTEGER&&(q===s.UNSIGNED_BYTE&&(de=s.RG8UI),q===s.UNSIGNED_SHORT&&(de=s.RG16UI),q===s.UNSIGNED_INT&&(de=s.RG32UI),q===s.BYTE&&(de=s.RG8I),q===s.SHORT&&(de=s.RG16I),q===s.INT&&(de=s.RG32I)),y===s.RGB_INTEGER&&(q===s.UNSIGNED_BYTE&&(de=s.RGB8UI),q===s.UNSIGNED_SHORT&&(de=s.RGB16UI),q===s.UNSIGNED_INT&&(de=s.RGB32UI),q===s.BYTE&&(de=s.RGB8I),q===s.SHORT&&(de=s.RGB16I),q===s.INT&&(de=s.RGB32I)),y===s.RGBA_INTEGER&&(q===s.UNSIGNED_BYTE&&(de=s.RGBA8UI),q===s.UNSIGNED_SHORT&&(de=s.RGBA16UI),q===s.UNSIGNED_INT&&(de=s.RGBA32UI),q===s.BYTE&&(de=s.RGBA8I),q===s.SHORT&&(de=s.RGBA16I),q===s.INT&&(de=s.RGBA32I)),y===s.RGB&&(q===s.UNSIGNED_SHORT&&Ue&&(de=Ue.RGB16_EXT),q===s.SHORT&&Ue&&(de=Ue.RGB16_SNORM_EXT),q===s.UNSIGNED_INT_5_9_9_9_REV&&(de=s.RGB9_E5),q===s.UNSIGNED_INT_10F_11F_11F_REV&&(de=s.R11F_G11F_B10F)),y===s.RGBA){let ue=ze?aa:It.getTransfer(me);q===s.FLOAT&&(de=s.RGBA32F),q===s.HALF_FLOAT&&(de=s.RGBA16F),q===s.UNSIGNED_BYTE&&(de=ue===Vt?s.SRGB8_ALPHA8:s.RGBA8),q===s.UNSIGNED_SHORT&&Ue&&(de=Ue.RGBA16_EXT),q===s.SHORT&&Ue&&(de=Ue.RGBA16_SNORM_EXT),q===s.UNSIGNED_SHORT_4_4_4_4&&(de=s.RGBA4),q===s.UNSIGNED_SHORT_5_5_5_1&&(de=s.RGB5_A1)}return(de===s.R16F||de===s.R32F||de===s.RG16F||de===s.RG32F||de===s.RGBA16F||de===s.RGBA32F)&&e.get("EXT_color_buffer_float"),de}function b(A,y){let q;return A?y===null||y===$n||y===Zs?q=s.DEPTH24_STENCIL8:y===Qn?q=s.DEPTH32F_STENCIL8:y===Nr&&(q=s.DEPTH24_STENCIL8,pt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===$n||y===Zs?q=s.DEPTH_COMPONENT24:y===Qn?q=s.DEPTH_COMPONENT32F:y===Nr&&(q=s.DEPTH_COMPONENT16),q}function E(A,y){return S(A)===!0||A.isFramebufferTexture&&A.minFilter!==an&&A.minFilter!==sn?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function N(A){let y=new WeakRef(A);n.get(A).__ref=y,g.add(y),v.register(A,y,y)}function P(A){let y=n.get(A).__ref;y!==void 0&&(g.delete(y),v.unregister(y))}function C(A){O(A.target)}function R(A){I(A.target)}function O(A){A.removeEventListener("dispose",C),P(A),W(A),A.isVideoTexture&&u.delete(A),A.isHTMLTexture&&d.delete(A)}function I(A){A.removeEventListener("dispose",R),P(A),Q(A)}function H(){for(let A of g){let y=A.deref();y!==void 0&&(y.isRenderTarget===!0?I(y):O(y))}g.clear(),d.clear()}function W(A){let y=n.get(A);if(y.__webglInit===void 0)return;let q=A.source,Re=h.get(q);if(Re){let me=Re[y.__cacheKey];me.usedTimes--,me.usedTimes===0&&V(A),Object.keys(Re).length===0&&h.delete(q)}n.remove(A)}function V(A){let y=n.get(A);s.deleteTexture(y.__webglTexture);let q=A.source,Re=h.get(q);delete Re[y.__cacheKey],a.memory.textures--}function Q(A){let y=n.get(A);y.__depthDisposeCallback&&y.__depthDisposeCallback();let q=A.depthTexture;if(q&&q.renderTarget===A&&O(q),A.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(y.__webglFramebuffer[me]))for(let ze=0;ze<y.__webglFramebuffer[me].length;ze++)s.deleteFramebuffer(y.__webglFramebuffer[me][ze]);else s.deleteFramebuffer(y.__webglFramebuffer[me]);y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer[me])}else{if(Array.isArray(y.__webglFramebuffer))for(let me=0;me<y.__webglFramebuffer.length;me++)s.deleteFramebuffer(y.__webglFramebuffer[me]);else s.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let me=0;me<y.__webglColorRenderbuffer.length;me++)y.__webglColorRenderbuffer[me]&&s.deleteRenderbuffer(y.__webglColorRenderbuffer[me]);y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let Re=A.textures;for(let me=0,ze=Re.length;me<ze;me++){let Ue=n.get(Re[me]);Ue.__webglTexture&&(s.deleteTexture(Ue.__webglTexture),a.memory.textures--),n.remove(Re[me])}n.remove(A)}let Y=0;function Z(){Y=0}function $(){return Y}function Ee(A){Y=A}function We(){let A=Y;return A>=i.maxTextures&&pt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+i.maxTextures),Y+=1,A}function ne(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.mipmapsAutoUpdate),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function Ae(A,y){let q=n.get(A);if(A.isVideoTexture&&mt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&q.__version!==A.version){let Re=A.image;if(Re===null)pt("WebGLRenderer: Texture marked for update but no image data found.");else if(Re.complete===!1)pt("WebGLRenderer: Texture marked for update but image is incomplete");else{Et(q,A,y);return}}else A.isExternalTexture&&(q.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,q.__webglTexture,s.TEXTURE0+y)}function le(A,y){let q=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&q.__version!==A.version){Et(q,A,y);return}else A.isExternalTexture&&(q.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,q.__webglTexture,s.TEXTURE0+y)}function Te(A,y){let q=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&q.__version!==A.version){Et(q,A,y);return}t.bindTexture(s.TEXTURE_3D,q.__webglTexture,s.TEXTURE0+y)}function ge(A,y){let q=n.get(A);if(A.version>0&&q.__version!==A.version){z(q,A,y);return}t.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture,s.TEXTURE0+y)}let je={[vi]:s.REPEAT,[ai]:s.CLAMP_TO_EDGE,[br]:s.MIRRORED_REPEAT},ot={[an]:s.NEAREST,[Zo]:s.NEAREST_MIPMAP_NEAREST,[Ys]:s.NEAREST_MIPMAP_LINEAR,[sn]:s.LINEAR,[Fr]:s.LINEAR_MIPMAP_NEAREST,[Ln]:s.LINEAR_MIPMAP_LINEAR},Ke={[tf]:s.NEVER,[mu]:s.ALWAYS,[nf]:s.LESS,[fu]:s.LEQUAL,[sf]:s.EQUAL,[pu]:s.GEQUAL,[rf]:s.GREATER,[af]:s.NOTEQUAL};function dt(A,y){if(y.type===Qn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===sn||y.magFilter===Fr||y.magFilter===Ys||y.magFilter===Ln||y.minFilter===sn||y.minFilter===Fr||y.minFilter===Ys||y.minFilter===Ln)&&pt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,je[y.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,je[y.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,je[y.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,ot[y.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,ot[y.minFilter]),y.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,Ke[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===an||y.minFilter!==Ys&&y.minFilter!==Ln||y.type===Qn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");s.texParameterf(A,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function _e(A,y){let q=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",C),N(y));let Re=y.source,me=h.get(Re);me===void 0&&(me={},h.set(Re,me));let ze=ne(y);if(ze!==A.__cacheKey){me[ze]===void 0&&(me[ze]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,q=!0),me[ze].usedTimes++;let Ue=me[A.__cacheKey];Ue!==void 0&&(me[A.__cacheKey].usedTimes--,Ue.usedTimes===0&&V(y)),A.__cacheKey=ze,A.__webglTexture=me[ze].texture}return q}function De(A,y,q){return Math.floor(Math.floor(A/q)/y)}function xe(A,y,q,Re){let ze=A.updateRanges;if(ze.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,y.width,y.height,q,Re,y.data);else{ze.sort((B,pe)=>B.start-pe.start);let Ue=0;for(let B=1;B<ze.length;B++){let pe=ze[Ue],K=ze[B],ye=pe.start+pe.count,Se=De(K.start,y.width,4),X=De(pe.start,y.width,4);K.start<=ye+1&&Se===X&&De(K.start+K.count-1,y.width,4)===Se?pe.count=Math.max(pe.count,K.start+K.count-pe.start):(++Ue,ze[Ue]=K)}ze.length=Ue+1;let de=t.getParameter(s.UNPACK_ROW_LENGTH),ue=t.getParameter(s.UNPACK_SKIP_PIXELS),Fe=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,y.width);for(let B=0,pe=ze.length;B<pe;B++){let K=ze[B],ye=Math.floor(K.start/4),Se=Math.ceil(K.count/4),X=ye%y.width,se=Math.floor(ye/y.width),Pe=Se,oe=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,X),t.pixelStorei(s.UNPACK_SKIP_ROWS,se),t.texSubImage2D(s.TEXTURE_2D,0,X,se,Pe,oe,q,Re,y.data)}A.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,de),t.pixelStorei(s.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(s.UNPACK_SKIP_ROWS,Fe)}}function Et(A,y,q){let Re=s.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Re=s.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Re=s.TEXTURE_3D);let me=_e(A,y),ze=y.source;t.bindTexture(Re,A.__webglTexture,s.TEXTURE0+q);let Ue=n.get(ze);if(ze.version!==Ue.__version||me===!0){if(t.activeTexture(s.TEXTURE0+q),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let oe=It.getPrimaries(It.workingColorSpace),Le=y.colorSpace===is?null:It.getPrimaries(y.colorSpace),Ye=y.colorSpace===is||oe===Le?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye)}t.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment);let ue=x(y.image,!1,i.maxTextureSize);ue=He(y,ue);let Fe=r.convert(y.format,y.colorSpace),B=r.convert(y.type),pe=T(y.internalFormat,Fe,B,y.normalized,y.colorSpace,y.isVideoTexture);dt(Re,y);let K,ye=y.mipmaps,Se=y.isVideoTexture!==!0,X=Ue.__version===void 0||me===!0,se=ze.dataReady,Pe=E(y,ue);if(y.isDepthTexture)pe=b(y.format===ns,y.type),X&&(Se?t.texStorage2D(s.TEXTURE_2D,1,pe,ue.width,ue.height):t.texImage2D(s.TEXTURE_2D,0,pe,ue.width,ue.height,0,Fe,B,null));else if(y.isDataTexture)if(ye.length>0){Se&&X&&t.texStorage2D(s.TEXTURE_2D,Pe,pe,ye[0].width,ye[0].height);for(let oe=0,Le=ye.length;oe<Le;oe++)K=ye[oe],Se?se&&t.texSubImage2D(s.TEXTURE_2D,oe,0,0,K.width,K.height,Fe,B,K.data):t.texImage2D(s.TEXTURE_2D,oe,pe,K.width,K.height,0,Fe,B,K.data);y.generateMipmaps=!1}else Se?(X&&t.texStorage2D(s.TEXTURE_2D,Pe,pe,ue.width,ue.height),se&&xe(y,ue,Fe,B)):t.texImage2D(s.TEXTURE_2D,0,pe,ue.width,ue.height,0,Fe,B,ue.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Se&&X&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Pe,pe,ye[0].width,ye[0].height,ue.depth);for(let oe=0,Le=ye.length;oe<Le;oe++)if(K=ye[oe],y.format!==ui)if(Fe!==null)if(Se){if(se)if(y.layerUpdates.size>0){let Ye=Tu(K.width,K.height,y.format,y.type);for(let ae of y.layerUpdates){let Qe=K.data.subarray(ae*Ye/K.data.BYTES_PER_ELEMENT,(ae+1)*Ye/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,oe,0,0,ae,K.width,K.height,1,Fe,Qe)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,oe,0,0,0,K.width,K.height,ue.depth,Fe,K.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,oe,pe,K.width,K.height,ue.depth,0,K.data,0,0);else pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?se&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,oe,0,0,0,K.width,K.height,ue.depth,Fe,B,K.data):t.texImage3D(s.TEXTURE_2D_ARRAY,oe,pe,K.width,K.height,ue.depth,0,Fe,B,K.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{Se&&X&&t.texStorage2D(s.TEXTURE_2D,Pe,pe,ye[0].width,ye[0].height);for(let oe=0,Le=ye.length;oe<Le;oe++)K=ye[oe],y.format!==ui?Fe!==null?Se?se&&t.compressedTexSubImage2D(s.TEXTURE_2D,oe,0,0,K.width,K.height,Fe,K.data):t.compressedTexImage2D(s.TEXTURE_2D,oe,pe,K.width,K.height,0,K.data):pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?se&&t.texSubImage2D(s.TEXTURE_2D,oe,0,0,K.width,K.height,Fe,B,K.data):t.texImage2D(s.TEXTURE_2D,oe,pe,K.width,K.height,0,Fe,B,K.data)}else if(y.isDataArrayTexture)if(Se){if(X&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Pe,pe,ue.width,ue.height,ue.depth),se)if(y.layerUpdates.size>0){let oe=Tu(ue.width,ue.height,y.format,y.type);for(let Le of y.layerUpdates){let Ye=ue.data.subarray(Le*oe/ue.data.BYTES_PER_ELEMENT,(Le+1)*oe/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Le,ue.width,ue.height,1,Fe,B,Ye)}y.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,Fe,B,ue.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,pe,ue.width,ue.height,ue.depth,0,Fe,B,ue.data);else if(y.isData3DTexture)Se?(X&&t.texStorage3D(s.TEXTURE_3D,Pe,pe,ue.width,ue.height,ue.depth),se&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,Fe,B,ue.data)):t.texImage3D(s.TEXTURE_3D,0,pe,ue.width,ue.height,ue.depth,0,Fe,B,ue.data);else if(y.isFramebufferTexture){if(X)if(Se)t.texStorage2D(s.TEXTURE_2D,Pe,pe,ue.width,ue.height);else{let oe=ue.width,Le=ue.height;for(let Ye=0;Ye<Pe;Ye++)t.texImage2D(s.TEXTURE_2D,Ye,pe,oe,Le,0,Fe,B,null),oe>>=1,Le>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in s){let oe=s.canvas;if(oe.hasAttribute("layoutsubtree")||oe.setAttribute("layoutsubtree","true"),ue.parentNode!==oe){oe.appendChild(ue),d.add(y),oe.onpaint=Le=>{let Ye=Le.changedElements;for(let ae of d)Ye.includes(ae.image)&&(ae.needsUpdate=!0)},oe.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,ue);else{let Ye=s.RGBA,ae=s.RGBA,Qe=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Ye,ae,Qe,ue)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ye.length>0){if(Se&&X){let oe=Ve(ye[0]);t.texStorage2D(s.TEXTURE_2D,Pe,pe,oe.width,oe.height)}for(let oe=0,Le=ye.length;oe<Le;oe++)K=ye[oe],Se?se&&t.texSubImage2D(s.TEXTURE_2D,oe,0,0,Fe,B,K):t.texImage2D(s.TEXTURE_2D,oe,pe,Fe,B,K);y.generateMipmaps=!1}else if(Se){if(X){let oe=Ve(ue);t.texStorage2D(s.TEXTURE_2D,Pe,pe,oe.width,oe.height)}se&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Fe,B,ue)}else t.texImage2D(s.TEXTURE_2D,0,pe,Fe,B,ue);S(y)&&y.mipmapsAutoUpdate===!0&&_(Re),Ue.__version=ze.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function z(A,y,q){if(y.image.length!==6)return;let Re=_e(A,y),me=y.source;t.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+q);let ze=n.get(me);if(me.version!==ze.__version||Re===!0){t.activeTexture(s.TEXTURE0+q);let Ue=It.getPrimaries(It.workingColorSpace),de=y.colorSpace===is?null:It.getPrimaries(y.colorSpace),ue=y.colorSpace===is||Ue===de?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let Fe=y.isCompressedTexture||y.image[0].isCompressedTexture,B=y.image[0]&&y.image[0].isDataTexture,pe=[];for(let ae=0;ae<6;ae++)!Fe&&!B?pe[ae]=x(y.image[ae],!0,i.maxCubemapSize):pe[ae]=B?y.image[ae].image:y.image[ae],pe[ae]=He(y,pe[ae]);let K=pe[0],ye=r.convert(y.format,y.colorSpace),Se=r.convert(y.type),X=T(y.internalFormat,ye,Se,y.normalized,y.colorSpace),se=y.isVideoTexture!==!0,Pe=ze.__version===void 0||Re===!0,oe=me.dataReady,Le=E(y,K);dt(s.TEXTURE_CUBE_MAP,y);let Ye;if(y.isDepthTexture){if(X=b(y.format===ns,y.type),Pe)if(se)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,X,K.width,K.height);else for(let ae=0;ae<6;ae++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,X,K.width,K.height,0,ye,Se,null)}else if(Fe){se&&Pe&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Le,X,K.width,K.height);for(let ae=0;ae<6;ae++){Ye=pe[ae].mipmaps;for(let Qe=0;Qe<Ye.length;Qe++){let vt=Ye[Qe];y.format!==ui?ye!==null?se?oe&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Qe,0,0,vt.width,vt.height,ye,vt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Qe,X,vt.width,vt.height,0,vt.data):pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):se?oe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Qe,0,0,vt.width,vt.height,ye,Se,vt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Qe,X,vt.width,vt.height,0,ye,Se,vt.data)}}}else{if(Ye=y.mipmaps,se&&Pe){Ye.length>0&&Le++;let ae=Ve(pe[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Le,X,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(B){se?oe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,pe[ae].width,pe[ae].height,ye,Se,pe[ae].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,X,pe[ae].width,pe[ae].height,0,ye,Se,pe[ae].data);for(let Qe=0;Qe<Ye.length;Qe++){let At=Ye[Qe].image[ae].image;se?oe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Qe+1,0,0,At.width,At.height,ye,Se,At.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Qe+1,X,At.width,At.height,0,ye,Se,At.data)}}else{se?oe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,ye,Se,pe[ae]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,X,ye,Se,pe[ae]);for(let Qe=0;Qe<Ye.length;Qe++){let vt=Ye[Qe];se?oe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Qe+1,0,0,ye,Se,vt.image[ae]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Qe+1,X,ye,Se,vt.image[ae])}}}S(y)&&y.mipmapsAutoUpdate===!0&&_(s.TEXTURE_CUBE_MAP),ze.__version=me.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function F(A,y,q,Re,me,ze){let Ue=r.convert(q.format,q.colorSpace),de=r.convert(q.type),ue=T(q.internalFormat,Ue,de,q.normalized,q.colorSpace),Fe=n.get(y),B=n.get(q);if(B.__renderTarget=y,!Fe.__hasExternalTextures){let pe=Math.max(1,y.width>>ze),K=Math.max(1,y.height>>ze);me===s.TEXTURE_3D||me===s.TEXTURE_2D_ARRAY?t.texImage3D(me,ze,ue,pe,K,y.depth,0,Ue,de,null):t.texImage2D(me,ze,ue,pe,K,0,Ue,de,null)}t.bindFramebuffer(s.FRAMEBUFFER,A),he(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Re,me,B.__webglTexture,0,ke(y)):(me===s.TEXTURE_2D||me>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Re,me,B.__webglTexture,ze),t.bindFramebuffer(s.FRAMEBUFFER,null)}function re(A,y,q){if(s.bindRenderbuffer(s.RENDERBUFFER,A),y.depthBuffer){let Re=y.depthTexture,me=Re&&Re.isDepthTexture?Re.type:null,ze=b(y.stencilBuffer,me),Ue=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;he(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ke(y),ze,y.width,y.height):q?s.renderbufferStorageMultisample(s.RENDERBUFFER,ke(y),ze,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,ze,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ue,s.RENDERBUFFER,A)}else{let Re=y.textures;for(let me=0;me<Re.length;me++){let ze=Re[me],Ue=r.convert(ze.format,ze.colorSpace),de=r.convert(ze.type),ue=T(ze.internalFormat,Ue,de,ze.normalized,ze.colorSpace);he(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ke(y),ue,y.width,y.height):q?s.renderbufferStorageMultisample(s.RENDERBUFFER,ke(y),ue,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,ue,y.width,y.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ie(A,y,q){let Re=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let me=n.get(y.depthTexture);me.__renderTarget=y;let ze=Re?y.depthTexture.image[0]:y.depthTexture.image;(!me.__webglTexture||ze.width!==y.width||ze.height!==y.height)&&(ze.width=y.width,ze.height=y.height,y.depthTexture.needsUpdate=!0),Re?ge(y.depthTexture,0):Ae(y.depthTexture,0);let Ue=me.__webglTexture,de=ke(y),ue=Re?s.TEXTURE_CUBE_MAP_POSITIVE_X+q:s.TEXTURE_2D,Fe=y.depthTexture.format===ns?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(y.depthTexture.format===ji)he(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Fe,ue,Ue,0,de):s.framebufferTexture2D(s.FRAMEBUFFER,Fe,ue,Ue,0);else if(y.depthTexture.format===ns)he(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Fe,ue,Ue,0,de):s.framebufferTexture2D(s.FRAMEBUFFER,Fe,ue,Ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ce(A){let y=n.get(A),q=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let Re=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Re){let me=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Re.removeEventListener("dispose",me)};Re.addEventListener("dispose",me),y.__depthDisposeCallback=me}y.__boundDepthTexture=Re}if(A.depthTexture&&!y.__autoAllocateDepthBuffer)if(q)for(let Re=0;Re<6;Re++)ie(y.__webglFramebuffer[Re],A,Re);else A.texture.mipmaps.length>0?ie(y.__webglFramebuffer[0],A,0):ie(y.__webglFramebuffer,A,0);else if(q){y.__webglDepthbuffer=[];for(let Re=0;Re<6;Re++)if(t.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[Re]),y.__webglDepthbuffer[Re]===void 0)y.__webglDepthbuffer[Re]=s.createRenderbuffer(),re(y.__webglDepthbuffer[Re],A,!1);else{let me=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ze=y.__webglDepthbuffer[Re];s.bindRenderbuffer(s.RENDERBUFFER,ze),s.framebufferRenderbuffer(s.FRAMEBUFFER,me,s.RENDERBUFFER,ze)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=s.createRenderbuffer(),re(y.__webglDepthbuffer,A,!1);else{let me=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ze=y.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ze),s.framebufferRenderbuffer(s.FRAMEBUFFER,me,s.RENDERBUFFER,ze)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function fe(A,y,q){let Re=n.get(A);y!==void 0&&F(Re.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),q!==void 0&&ce(A)}function Ie(A){let y=A.texture,q=n.get(A),Re=n.get(y);A.addEventListener("dispose",R),N(A);let me=A.textures,ze=A.isWebGLCubeRenderTarget===!0,Ue=me.length>1;if(Ue||(Re.__webglTexture===void 0&&(Re.__webglTexture=s.createTexture()),Re.__version=y.version,a.memory.textures++),ze){q.__webglFramebuffer=[];for(let de=0;de<6;de++)if(y.mipmaps.length>0){q.__webglFramebuffer[de]=[];for(let ue=0;ue<y.mipmaps.length;ue++)q.__webglFramebuffer[de][ue]=s.createFramebuffer()}else q.__webglFramebuffer[de]=s.createFramebuffer()}else{if(y.mipmaps.length>0){q.__webglFramebuffer=[];for(let de=0;de<y.mipmaps.length;de++)q.__webglFramebuffer[de]=s.createFramebuffer()}else q.__webglFramebuffer=s.createFramebuffer();if(Ue)for(let de=0,ue=me.length;de<ue;de++){let Fe=n.get(me[de]);Fe.__webglTexture===void 0&&(Fe.__webglTexture=s.createTexture(),a.memory.textures++)}if(A.samples>0&&he(A)===!1){q.__webglMultisampledFramebuffer=s.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let de=0;de<me.length;de++){let ue=me[de];q.__webglColorRenderbuffer[de]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,q.__webglColorRenderbuffer[de]);let Fe=r.convert(ue.format,ue.colorSpace),B=r.convert(ue.type),pe=T(ue.internalFormat,Fe,B,ue.normalized,ue.colorSpace,A.isXRRenderTarget===!0),K=ke(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,K,pe,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+de,s.RENDERBUFFER,q.__webglColorRenderbuffer[de])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(q.__webglDepthRenderbuffer=s.createRenderbuffer(),re(q.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ze){t.bindTexture(s.TEXTURE_CUBE_MAP,Re.__webglTexture),dt(s.TEXTURE_CUBE_MAP,y);for(let de=0;de<6;de++)if(y.mipmaps.length>0)for(let ue=0;ue<y.mipmaps.length;ue++)F(q.__webglFramebuffer[de][ue],A,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+de,ue);else F(q.__webglFramebuffer[de],A,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);S(y)?_(s.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(Ue){for(let de=0,ue=me.length;de<ue;de++){let Fe=me[de],B=n.get(Fe),pe=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(pe=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(pe,B.__webglTexture),dt(pe,Fe),F(q.__webglFramebuffer,A,Fe,s.COLOR_ATTACHMENT0+de,pe,0),S(Fe)&&_(pe)}t.unbindTexture()}else{let de=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(de=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(de,Re.__webglTexture),dt(de,y),y.mipmaps.length>0)for(let ue=0;ue<y.mipmaps.length;ue++)F(q.__webglFramebuffer[ue],A,y,s.COLOR_ATTACHMENT0,de,ue);else F(q.__webglFramebuffer,A,y,s.COLOR_ATTACHMENT0,de,0);S(y)?_(de):y.mipmaps.length>0&&s.texParameteri(de,s.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&ce(A)}function L(A){let y=A.textures;for(let q=0,Re=y.length;q<Re;q++){let me=y[q];if(S(me)&&me.mipmapsAutoUpdate===!0){let ze=M(A),Ue=n.get(me).__webglTexture;t.bindTexture(ze,Ue),_(ze),t.unbindTexture()}}}let Be=[];function ve(A){if(A.samples>0){if(he(A)===!1){let y=A.textures,q=A.width,Re=A.height,me=s.COLOR_BUFFER_BIT,ze=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ue=n.get(A),de=y.length>1;if(de)for(let Fe=0;Fe<y.length;Fe++)t.bindFramebuffer(s.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ue.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Fe=0;Fe<y.length;Fe++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(me|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(me|=s.STENCIL_BUFFER_BIT)),de){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ue.__webglColorRenderbuffer[Fe]);let B=n.get(y[Fe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,B,0)}s.blitFramebuffer(0,0,q,Re,0,0,q,Re,me,s.NEAREST),c===!0&&(Be.length=0,Be.push(s.COLOR_ATTACHMENT0+Fe),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Be.push(ze),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Be))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),de)for(let Fe=0;Fe<y.length;Fe++){t.bindFramebuffer(s.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.RENDERBUFFER,Ue.__webglColorRenderbuffer[Fe]);let B=n.get(y[Fe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ue.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.TEXTURE_2D,B,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&c){let y=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[y])}}}function ke(A){return Math.min(i.maxSamples,A.samples)}function he(A){let y=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function mt(A){let y=a.render.frame;u.get(A)!==y&&(u.set(A,y),A.update())}function He(A,y){let q=A.colorSpace,Re=A.format,me=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||q!==Bn&&q!==is&&(It.getTransfer(q)===Vt?(Re!==ui||me!==Gn)&&pt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):_t("WebGLTextures: Unsupported texture color space:",q)),y}function Ve(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=We,this.resetTextureUnits=Z,this.getTextureUnits=$,this.setTextureUnits=Ee,this.setTexture2D=Ae,this.setTexture2DArray=le,this.setTexture3D=Te,this.setTextureCube=ge,this.rebindTextures=fe,this.setupRenderTarget=Ie,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=F,this.useMultisampledRTT=he,this.dispose=H}function _v(s,e){function t(n,i=is){let r,a=It.getTransfer(i);if(n===Gn)return s.UNSIGNED_BYTE;if(n===Qo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===ec)return s.UNSIGNED_SHORT_5_5_5_1;if(n===cu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===lu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===au)return s.BYTE;if(n===ou)return s.SHORT;if(n===Nr)return s.UNSIGNED_SHORT;if(n===$o)return s.INT;if(n===$n)return s.UNSIGNED_INT;if(n===Qn)return s.FLOAT;if(n===dn)return s.HALF_FLOAT;if(n===uu)return s.ALPHA;if(n===hu)return s.RGB;if(n===ui)return s.RGBA;if(n===ji)return s.DEPTH_COMPONENT;if(n===ns)return s.DEPTH_STENCIL;if(n===tc)return s.RED;if(n===nc)return s.RED_INTEGER;if(n===ys)return s.RG;if(n===ic)return s.RG_INTEGER;if(n===sc)return s.RGBA_INTEGER;if(n===Ca||n===Pa||n===Ia||n===La)if(a===Vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===La)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===rc||n===ac||n===oc||n===cc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===rc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ac)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===oc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===cc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===lc||n===uc||n===hc||n===dc||n===fc||n===Da||n===pc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===lc||n===uc)return a===Vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===hc)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===dc)return r.COMPRESSED_R11_EAC;if(n===fc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Da)return r.COMPRESSED_RG11_EAC;if(n===pc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===mc||n===gc||n===xc||n===bc||n===vc||n===_c||n===yc||n===Mc||n===Sc||n===wc||n===Ec||n===Tc||n===Ac||n===Rc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===mc)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===gc)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xc)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===bc)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===vc)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_c)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===yc)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Mc)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sc)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wc)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ec)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Tc)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ac)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Rc)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Cc||n===Pc||n===Ic)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Cc)return a===Vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ic)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Lc||n===Dc||n===Fa||n===Fc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Lc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Dc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var yv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mv=`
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

}`,Nu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new va(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Bt({vertexShader:yv,fragmentShader:Mv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xt(new Xt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uu=class extends _i{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,d=null,f=null,h=null,g=null,v=typeof XRWebGLBinding<"u",p=new Nu,m={},x=t.getContextAttributes(),S=null,_=null,M=[],T=[],b=new it,E=null,N=null,P=new tn;P.viewport=new wt;let C=new tn;C.viewport=new wt;let R=[P,C],O=new Xo,I=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let Ae=M[ne];return Ae===void 0&&(Ae=new Mr,M[ne]=Ae),Ae.getTargetRaySpace()},this.getControllerGrip=function(ne){let Ae=M[ne];return Ae===void 0&&(Ae=new Mr,M[ne]=Ae),Ae.getGripSpace()},this.getHand=function(ne){let Ae=M[ne];return Ae===void 0&&(Ae=new Mr,M[ne]=Ae),Ae.getHandSpace()};function W(ne){let Ae=T.indexOf(ne.inputSource);if(Ae===-1)return;let le=M[Ae];le!==void 0&&(le.update(ne.inputSource,ne.frame,l||a),le.dispatchEvent({type:ne.type,data:ne.inputSource}))}function V(){i.removeEventListener("select",W),i.removeEventListener("selectstart",W),i.removeEventListener("selectend",W),i.removeEventListener("squeeze",W),i.removeEventListener("squeezestart",W),i.removeEventListener("squeezeend",W),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",Q);for(let ne=0;ne<M.length;ne++){let Ae=T[ne];Ae!==null&&(T[ne]=null,M[ne].disconnect(Ae))}I=null,H=null,p.reset();for(let ne in m)delete m[ne];if(e.setRenderTarget(S),h=null,f=null,d=null,i=null,_=null,We.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(b.width,b.height,!1),N!==null){let ne=N.camera;ne.fov=N.fov,ne.zoom=N.zoom,ne.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){r=ne,n.isPresenting===!0&&pt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){o=ne,n.isPresenting===!0&&pt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(ne){l=ne},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(ne){if(i=ne,i!==null){if(S=e.getRenderTarget(),i.addEventListener("select",W),i.addEventListener("selectstart",W),i.addEventListener("selectend",W),i.addEventListener("squeeze",W),i.addEventListener("squeezestart",W),i.addEventListener("squeezeend",W),i.addEventListener("end",V),i.addEventListener("inputsourceschange",Q),x.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(b),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,Te=null,ge=null;x.depth&&(ge=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=x.stencil?ns:ji,Te=x.stencil?Zs:$n);let je={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(je),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new hn(f.textureWidth,f.textureHeight,{format:ui,type:Gn,depthTexture:new yi(f.textureWidth,f.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let le={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(i,t,le),i.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),_=new hn(h.framebufferWidth,h.framebufferHeight,{format:ui,type:Gn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),We.setContext(i),We.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Q(ne){for(let Ae=0;Ae<ne.removed.length;Ae++){let le=ne.removed[Ae],Te=T.indexOf(le);Te>=0&&(T[Te]=null,M[Te].disconnect(le))}for(let Ae=0;Ae<ne.added.length;Ae++){let le=ne.added[Ae],Te=T.indexOf(le);if(Te===-1){for(let je=0;je<M.length;je++)if(je>=T.length){T.push(le),Te=je;break}else if(T[je]===null){T[je]=le,Te=je;break}if(Te===-1)break}let ge=M[Te];ge&&ge.connect(le)}}function Y(ne,Ae){Ae===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(Ae.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(i===null)return;let Ae=ne.near,le=ne.far;p.texture!==null&&(p.depthNear>0&&(Ae=p.depthNear),p.depthFar>0&&(le=p.depthFar)),O.near=C.near=P.near=Ae,O.far=C.far=P.far=le,(I!==O.near||H!==O.far)&&(i.updateRenderState({depthNear:O.near,depthFar:O.far}),I=O.near,H=O.far),O.layers.mask=ne.layers.mask|6,P.layers.mask=O.layers.mask&-5,C.layers.mask=O.layers.mask&-3;let Te=ne.parent,ge=O.cameras;Y(O,Te);for(let je=0;je<ge.length;je++)Y(ge[je],Te);O.projectionMatrix.copy(P.projectionMatrix),O.projectionMatrixInverse.copy(P.projectionMatrixInverse),N===null&&ne.isPerspectiveCamera&&(N={camera:ne,fov:ne.fov,zoom:ne.zoom}),Z(ne,O,Te)};function Z(ne,Ae,le){le===null?ne.matrix.copy(Ae.matrixWorld):(ne.matrix.copy(le.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(Ae.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(Ae.projectionMatrix),ne.projectionMatrixInverse.copy(Ae.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=Bs*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(f===null&&h===null))return c},this.setFoveation=function(ne){c=ne,f!==null&&(f.fixedFoveation=ne),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=ne)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(O)},this.getCameraTexture=function(ne){return m[ne]};let $=null;function Ee(ne,Ae){if(u=Ae.getViewerPose(l||a),g=Ae,u!==null){let le=u.views;h!==null&&(e.setRenderTargetFramebuffer(_,h.framebuffer),e.setRenderTarget(_));let Te=!1;le.length!==O.cameras.length&&(O.cameras.length=0,Te=!0);for(let Ke=0;Ke<le.length;Ke++){let dt=le[Ke],_e=null;if(h!==null)_e=h.getViewport(dt);else{let xe=d.getViewSubImage(f,dt);_e=xe.viewport,Ke===0&&(e.setRenderTargetTextures(_,xe.colorTexture,xe.depthStencilTexture),e.setRenderTarget(_))}let De=R[Ke];De===void 0&&(De=new tn,De.layers.enable(Ke),De.viewport=new wt,R[Ke]=De),De.matrix.fromArray(dt.transform.matrix),De.matrix.decompose(De.position,De.quaternion,De.scale),De.projectionMatrix.fromArray(dt.projectionMatrix),De.projectionMatrixInverse.copy(De.projectionMatrix).invert(),De.viewport.set(_e.x,_e.y,_e.width,_e.height),Ke===0&&(O.matrix.copy(De.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Te===!0&&O.cameras.push(De)}let ge=i.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let Ke=d.getDepthInformation(le[0]);Ke&&Ke.isValid&&Ke.texture&&p.init(Ke,i.renderState)}if(ge&&ge.includes("camera-access")&&v){e.state.unbindTexture(),d=n.getBinding();for(let Ke=0;Ke<le.length;Ke++){let dt=le[Ke].camera;if(dt){let _e=m[dt];_e||(_e=new va,m[dt]=_e);let De=d.getCameraImage(dt);_e.sourceTexture=De}}}}for(let le=0;le<M.length;le++){let Te=T[le],ge=M[le];Te!==null&&ge!==void 0&&ge.update(Te,Ae,l||a)}$&&$(ne,Ae),Ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ae}),g=null}let We=new Uf;We.setAnimationLoop(Ee),this.setAnimationLoop=function(ne){$=ne},this.dispose=function(){}}},Sv=new tt,Xf=new Mt;Xf.set(-1,0,0,0,1,0,0,0,1);function wv(s,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Su(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,x,S,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&h(p,m,_)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?c(p,m,x,S):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===wn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===wn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let x=e.get(m),S=x.envMap,_=x.envMapRotation;S&&(p.envMap.value=S,p.envMapRotation.value.setFromMatrix4(Sv.makeRotationFromEuler(_)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Xf),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,x,S){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*x,p.scale.value=S*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function h(p,m,x){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===wn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){let x=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Ev(s,e,t,n){let i={},r={};function a(x,S){let _=S.program;n.uniformBlockBinding(x,_,i[x.id])}function o(x,S){let _=i[x.id];_===void 0&&(g(x),_=c(x),i[x.id]=_,x.addEventListener("dispose",p));let M=S.program;n.updateUBOMapping(x,M);let T=e.render.frame;r[x.id]!==T&&(l(x),r[x.id]=T)}function c(x){let S=s.createBuffer(),_=x.__size,M=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,_,M),s.bindBuffer(s.UNIFORM_BUFFER,null),S}function l(x){let S=i[x.id],_=x.uniforms,M=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let T=0,b=_.length;T<b;T++){let E=_[T];if(Array.isArray(E))for(let N=0,P=E.length;N<P;N++)u(E[N],T,N,M);else u(E,T,0,M)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(x,S,_,M){if(f(x,S,_,M)===!0){let T=x.__offset,b=x.value;if(Array.isArray(b)){let E=0;for(let N=0;N<b.length;N++){let P=b[N],C=v(P,!0);d(P,x.__data,E),E+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else d(b,x.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,T,x.__data)}}function d(x,S,_){typeof x=="number"||typeof x=="boolean"?S[_]=x:x.isMatrix3?(S[_]=x.elements[0],S[_+1]=x.elements[1],S[_+2]=x.elements[2],S[_+3]=0,S[_+4]=x.elements[3],S[_+5]=x.elements[4],S[_+6]=x.elements[5],S[_+7]=0,S[_+8]=x.elements[6],S[_+9]=x.elements[7],S[_+10]=x.elements[8],S[_+11]=0):ArrayBuffer.isView(x)?S.set(x.subarray(0,S.length-_),_):x.toArray(S,_)}function f(x,S,_,M){let T=x.value,b=S+"_"+_;if(Array.isArray(T)){M[b]===void 0&&(M[b]=[]);let E=M[b],N=!1;for(let P=0;P<T.length;P++)h(T[P],E,P)===!0&&(N=!0);return N}return h(T,M,b)}function h(x,S,_){if(S[_]===void 0)return typeof x=="number"||typeof x=="boolean"?S[_]=x:ArrayBuffer.isView(x)?S[_]=x.slice():S[_]=x.clone(),!0;{let M=S[_];if(typeof x=="number"||typeof x=="boolean"){if(M!==x)return S[_]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(M.equals(x)===!1)return M.copy(x),!0}}return!1}function g(x){let S=x.uniforms,_=0,M=16;for(let b=0,E=S.length;b<E;b++){let N=Array.isArray(S[b])?S[b]:[S[b]];for(let P=0,C=N.length;P<C;P++){let R=N[P],O=Array.isArray(R.value)?R.value:[R.value],I=Array.isArray(S[b])||Array.isArray(R.value),H=_;for(let V=0,Q=O.length;V<Q;V++){let Y=O[V],Z=v(Y,I),$=_%M,Ee=$%Z.boundary,We=$+Ee;_+=Ee,We!==0&&M-We<Z.storage&&(_+=M-We),V===0&&(H=_),_+=Z.storage}let W=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new W((_-H)/Float32Array.BYTES_PER_ELEMENT),R.__offset=H}}let T=_%M;return T>0&&(_+=M-T),x.__size=_,x.__cache={},this}function v(x,S){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=16,_.storage=48):x.isMatrix4?(_.boundary=16,_.storage=64):x.isTexture?pt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(_.boundary=16,_.storage=x.byteLength):pt("WebGLRenderer: Unsupported uniform value type.",x),S===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function p(x){let S=x.target;S.removeEventListener("dispose",p),s.deleteBuffer(i[S.id]),delete i[S.id],delete r[S.id]}function m(){for(let x in i)s.deleteBuffer(i[x]);i={},r={}}return{bind:a,update:o,dispose:m}}var Tv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ni=null;function Av(){return Ni===null&&(Ni=new Tr(Tv,16,16,ys,dn),Ni.name="DFG_LUT",Ni.minFilter=sn,Ni.magFilter=sn,Ni.wrapS=ai,Ni.wrapT=ai,Ni.generateMipmaps=!1,Ni.needsUpdate=!0),Ni}var zc=class{constructor(e={}){let{canvas:t=of(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:h=Gn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let v=h,p=new Set([sc,ic,nc]),m=new Set([Gn,$n,Nr,Zs,Qo,ec]),x=new Uint32Array(4),S=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},M=null,T=null,b=[],E=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,C=!1,R=null,O=null,I=null,H=null;this._outputColorSpace=Qt;let W=0,V=0,Q=null,Y=-1,Z=null,$=new wt,Ee=new wt,We=null,ne=new Ze(0),Ae=0,le=t.width,Te=t.height,ge=1,je=null,ot=null,Ke=new wt(0,0,le,Te),dt=new wt(0,0,le,Te),_e=!1,De=new ci,xe=new Fo,Et=!1,z=!1,F=new tt,re=new U,ie=new wt,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},fe=!1;function Ie(){return Q===null?ge:1}let L=n;function Be(w,k){return t.getContext(w,k)}let ve,ke,he,mt,He,Ve,A,y,q,Re,me,ze,Ue,de,ue,Fe,B,pe,K,ye,Se,X,se;try{let w={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Le,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",ae,!1),L===null){let k="webgl2";if(L=Be(k,w),L===null)throw Be(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Pe()}catch(w){throw t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),_t("WebGLRenderer: "+w.message),w}function Pe(){ve=new Bx(L),ve.init(),Se=new _v(L,ve),ke=new Ax(L,ve,e,Se),he=new bv(L,ve),ke.reversedDepthBuffer&&f&&he.buffers.depth.setReversed(!0),O=L.createFramebuffer(),I=L.createFramebuffer(),H=L.createFramebuffer(),mt=new Hx(L),He=new sv,Ve=new vv(L,ve,he,He,ke,Se,mt),A=new Ox(P),y=new Vm(L),X=new Ex(L,y),q=new kx(L,y,mt,X),Re=new Vx(L,q,y,X,mt),pe=new Gx(L,ke,Ve),ue=new Rx(He),me=new iv(P,A,ve,ke,X,ue),ze=new wv(P,He),Ue=new av,de=new dv(ve),B=new wx(P,A,he,Re,g,c),Fe=new xv(P,Re,ke),se=new Ev(L,mt,ke,he),K=new Tx(L,ve,mt),ye=new zx(L,ve,mt),mt.programs=me.programs,P.capabilities=ke,P.extensions=ve,P.properties=He,P.renderLists=Ue,P.shadowMap=Fe,P.state=he,P.info=mt}v!==Gn&&(N=new qx(v,t.width,t.height,o,i,r));let oe=new Uu(P,L);this.xr=oe,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let w=ve.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ve.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(w){w!==void 0&&(ge=w,this.setSize(le,Te,!1))},this.getSize=function(w){return w.set(le,Te)},this.setSize=function(w,k,ee=!0){if(oe.isPresenting){pt("WebGLRenderer: Can't change size while VR device is presenting.");return}le=w,Te=k,t.width=Math.floor(w*ge),t.height=Math.floor(k*ge),ee===!0&&(t.style.width=w+"px",t.style.height=k+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,w,k)},this.getDrawingBufferSize=function(w){return w.set(le*ge,Te*ge).floor()},this.setDrawingBufferSize=function(w,k,ee){le=w,Te=k,ge=ee,t.width=Math.floor(w*ee),t.height=Math.floor(k*ee),this.setViewport(0,0,w,k)},this.setEffects=function(w){if(v===Gn){_t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let k=0;k<w.length;k++)if(w[k].isOutputPass===!0){pt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy($)},this.getViewport=function(w){return w.copy(Ke)},this.setViewport=function(w,k,ee,j){w.isVector4?Ke.set(w.x,w.y,w.z,w.w):Ke.set(w,k,ee,j),he.viewport($.copy(Ke).multiplyScalar(Ie()).round())},this.getScissor=function(w){return w.copy(dt)},this.setScissor=function(w,k,ee,j){w.isVector4?dt.set(w.x,w.y,w.z,w.w):dt.set(w,k,ee,j),he.scissor(Ee.copy(dt).multiplyScalar(Ie()).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(w){he.setScissorTest(_e=w)},this.setOpaqueSort=function(w){je=w},this.setTransparentSort=function(w){ot=w},this.getClearColor=function(w){return w.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(w=!0,k=!0,ee=!0){let j=0;if(w){let te=!1;if(Q!==null){let Ne=Q.texture.format;te=p.has(Ne)}if(te){let Ne=Q.texture.type,st=m.has(Ne),Ge=B.getClearColor(),$e=B.getClearAlpha(),ct=Ge.r,yt=Ge.g,Ut=Ge.b;st?(x[0]=ct,x[1]=yt,x[2]=Ut,x[3]=$e,L.clearBufferuiv(L.COLOR,0,x)):(S[0]=ct,S[1]=yt,S[2]=Ut,S[3]=$e,L.clearBufferiv(L.COLOR,0,S))}else j|=L.COLOR_BUFFER_BIT}k&&(j|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(j|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&L.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),R=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),B.dispose(),Ue.dispose(),de.dispose(),Ve.dispose(),He.dispose(),A.dispose(),Re.dispose(),q.dispose(),X.dispose(),se.dispose(),me.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",Fn),oe.removeEventListener("sessionend",D),J.stop()};function Le(w){w.preventDefault(),oa("WebGLRenderer: Context Lost."),C=!0}function Ye(){oa("WebGLRenderer: Context Restored."),C=!1;let w=mt.autoReset,k=Fe.enabled,ee=Fe.autoUpdate,j=Fe.needsUpdate,te=Fe.type;Pe(),mt.autoReset=w,Fe.enabled=k,Fe.autoUpdate=ee,Fe.needsUpdate=j,Fe.type=te}function ae(w){_t("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Qe(w){let k=w.target;k.removeEventListener("dispose",Qe),vt(k)}function vt(w){At(w),He.remove(w)}function At(w){let k=He.get(w).programs;k!==void 0&&(k.forEach(function(ee){me.releaseProgram(ee)}),w.isShaderMaterial&&me.releaseShaderCache(w))}this.renderBufferDirect=function(w,k,ee,j,te,Ne){k===null&&(k=ce);let st=te.isMesh&&te.matrixWorld.determinantAffine()<0,Ge=Tt(w,k,ee,j,te);he.setMaterial(j,st);let $e=ee.index,ct=1;if(j.wireframe===!0){if($e=q.getWireframeAttribute(ee),$e===void 0)return;ct=2}let yt=ee.drawRange,Ut=ee.attributes.position,lt=yt.start*ct,Ot=(yt.start+yt.count)*ct;Ne!==null&&(lt=Math.max(lt,Ne.start*ct),Ot=Math.min(Ot,(Ne.start+Ne.count)*ct)),$e!==null?(lt=Math.max(lt,0),Ot=Math.min(Ot,$e.count)):Ut!=null&&(lt=Math.max(lt,0),Ot=Math.min(Ot,Ut.count));let ln=Ot-lt;if(ln<0||ln===1/0)return;X.setup(te,j,Ge,ee,$e);let Jt,jt=K;if($e!==null&&(Jt=y.get($e),jt=ye,jt.setIndex(Jt)),te.isMesh)j.wireframe===!0?(he.setLineWidth(j.wireframeLinewidth*Ie()),jt.setMode(L.LINES)):jt.setMode(L.TRIANGLES);else if(te.isLine){let An=j.linewidth;An===void 0&&(An=1),he.setLineWidth(An*Ie()),te.isLineSegments?jt.setMode(L.LINES):te.isLineLoop?jt.setMode(L.LINE_LOOP):jt.setMode(L.LINE_STRIP)}else te.isPoints?jt.setMode(L.POINTS):te.isSprite&&jt.setMode(L.TRIANGLES);if(te.isBatchedMesh)if(ve.get("WEBGL_multi_draw"))jt.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let An=te._multiDrawStarts,ut=te._multiDrawCounts,Un=te._multiDrawCount,zt=$e?y.get($e).bytesPerElement:1,As=He.get(j).currentProgram.getUniforms();for(let Rn=0;Rn<Un;Rn++)As.setValue(L,"_gl_DrawID",Rn),jt.render(An[Rn]/zt,ut[Rn])}else if(te.isInstancedMesh)jt.renderInstances(lt,ln,te.count);else if(ee.isInstancedBufferGeometry){let An=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,ut=Math.min(ee.instanceCount,An);jt.renderInstances(lt,ln,ut)}else jt.render(lt,ln)};function Dt(w,k,ee,j){R!==null&&w.isNodeMaterial&&R.setObject(j,w),Et===!0&&ue.setState(w,ee,!1),w.transparent===!0&&w.side===Kt&&w.forceSinglePass===!1?(w.side=wn,w.needsUpdate=!0,Je(w,k,j),w.side=Di,w.needsUpdate=!0,Je(w,k,j),w.side=Kt):Je(w,k,j)}this.compile=function(w,k,ee=null){ee===null&&(ee=w),R!==null&&R.renderStart(w,k,ee),T=de.get(ee),T.init(k),E.push(T),ee.traverseVisible(function(te){te.isLight&&te.layers.test(k.layers)&&(T.pushLight(te),te.castShadow&&T.pushShadow(te))}),w!==ee&&w.traverseVisible(function(te){te.isLight&&te.layers.test(k.layers)&&(T.pushLight(te),te.castShadow&&T.pushShadow(te))}),T.setupLights(),R!==null&&R.updateLights(T.state.lightsArray),z=this.localClippingEnabled,Et=ue.init(this.clippingPlanes,z),Et===!0&&ue.setGlobalState(this.clippingPlanes,k),R!==null&&Fe.render(T.state.shadowsArray,ee,k);let j=new Set;return w.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let Ne=te.material;if(Ne)if(Array.isArray(Ne))for(let st=0;st<Ne.length;st++){let Ge=Ne[st];Dt(Ge,ee,k,te),j.add(Ge)}else Dt(Ne,ee,k,te),j.add(Ne)}),T=E.pop(),R!==null&&R.renderEnd(),j},this.compileAsync=function(w,k,ee=null){let j=this.compile(w,k,ee);return new Promise(te=>{function Ne(){if(j.forEach(function(st){let $e=He.get(st).currentProgram;($e===void 0||$e.isReady())&&j.delete(st)}),j.size===0){te(w);return}setTimeout(Ne,10)}ve.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let rn=null;function si(w){rn&&rn(w)}function Fn(){J.stop()}function D(){J.start()}let J=new Uf;J.setAnimationLoop(si),typeof self<"u"&&J.setContext(self),this.setAnimationLoop=function(w){rn=w,oe.setAnimationLoop(w),w===null?J.stop():J.start()},oe.addEventListener("sessionstart",Fn),oe.addEventListener("sessionend",D),this.render=function(w,k){if(k!==void 0&&k.isCamera!==!0){_t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;R!==null&&R.renderStart(w,k);let ee=oe.enabled===!0&&oe.isPresenting===!0,j=N!==null&&(Q===null||ee)&&N.begin(P,Q);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(k),k=oe.getCamera()),w.isScene===!0&&w.onBeforeRender(P,w,k,Q),T=de.get(w,E.length),T.init(k),T.state.textureUnits=Ve.getTextureUnits(),E.push(T),F.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?xe.setFromArrayCamera(k):De.setFromProjectionMatrix(F,oi,k.reversedDepth),z=this.localClippingEnabled,Et=ue.init(this.clippingPlanes,z),M=Ue.get(w,b.length),M.init(),b.push(M),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let st=P.xr.getDepthSensingMesh();st!==null&&be(st,k,-1/0,P.sortObjects)}be(w,k,0,P.sortObjects),M.finish(),R!==null&&R.updateLights(T.state.lightsArray),P.sortObjects===!0&&M.sort(je,ot),fe=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,fe&&B.addToRenderList(M,w),this.info.autoReset===!0&&this.info.reset(),Et===!0&&ue.beginShadows();let te=T.state.shadowsArray;if(Fe.render(te,w,k),Et===!0&&ue.endShadows(),(j&&N.hasRenderPass())===!1){let st=M.opaque,Ge=M.transmissive;if(T.setupLights(),k.isArrayCamera){let $e=k.cameras;if(Ge.length>0)for(let ct=0,yt=$e.length;ct<yt;ct++){let Ut=$e[ct];Ce(st,Ge,w,Ut)}fe&&B.render(w);for(let ct=0,yt=$e.length;ct<yt;ct++){let Ut=$e[ct];we(M,w,Ut,Ut.viewport)}}else Ge.length>0&&Ce(st,Ge,w,k),fe&&B.render(w),we(M,w,k)}Q!==null&&V===0&&(Ve.updateMultisampleRenderTarget(Q),Ve.updateRenderTargetMipmap(Q)),j&&N.end(P),w.isScene===!0&&w.onAfterRender(P,w,k),X.resetDefaultState(),Y=-1,Z=null,E.pop(),E.length>0?(T=E[E.length-1],Ve.setTextureUnits(T.state.textureUnits),Et===!0&&ue.setGlobalState(P.clippingPlanes,T.state.camera)):T=null,b.pop(),b.length>0?M=b[b.length-1]:M=null,R!==null&&R.renderEnd()};function be(w,k,ee,j){if(w.visible===!1)return;if(w.layers.test(k.layers)){if(w.isGroup)ee=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(k);else if(w.isLight)T.pushLight(w),w.castShadow&&T.pushShadow(w);else if(w.isSprite){let st=k.isArrayCamera?xe:De;if(!w.frustumCulled||w.intersectsFrustum(st)){j&&ie.setFromMatrixPosition(w.matrixWorld).applyMatrix4(F);let Ge=Re.update(w),$e=w.material;$e.visible&&M.push(w,Ge,$e,ee,ie.z,null,k)}}else if(w.isMesh||w.isLine||w.isPoints){let st=k.isArrayCamera?xe:De;if(!w.frustumCulled||w.intersectsFrustum(st)){let Ge=Re.update(w),$e=w.material;if(j&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ie.copy(w.boundingSphere.center)):(Ge.boundingSphere===null&&Ge.computeBoundingSphere(),ie.copy(Ge.boundingSphere.center)),ie.applyMatrix4(w.matrixWorld).applyMatrix4(F)),Array.isArray($e)){let ct=Ge.groups;for(let yt=0,Ut=ct.length;yt<Ut;yt++){let lt=ct[yt],Ot=$e[lt.materialIndex];Ot&&Ot.visible&&M.push(w,Ge,Ot,ee,ie.z,lt,k)}}else $e.visible&&M.push(w,Ge,$e,ee,ie.z,null,k)}}}let Ne=w.children;for(let st=0,Ge=Ne.length;st<Ge;st++)be(Ne[st],k,ee,j)}function we(w,k,ee,j){let{opaque:te,transmissive:Ne,transparent:st}=w;T.setupLightsView(ee),Et===!0&&ue.setGlobalState(P.clippingPlanes,ee),j&&he.viewport($.copy(j)),te.length>0&&Me(te,k,ee),Ne.length>0&&Me(Ne,k,ee),st.length>0&&Me(st,k,ee),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function Ce(w,k,ee,j){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[j.id]===void 0){let lt=ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[j.id]=new hn(1,1,{generateMipmaps:!0,type:lt?dn:Gn,minFilter:Ln,samples:Math.max(4,ke.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:It.workingColorSpace})}let Ne=T.state.transmissionRenderTarget[j.id],st=j.viewport||$;Ne.setSize(st.z*P.transmissionResolutionScale,st.w*P.transmissionResolutionScale);let Ge=P.getRenderTarget(),$e=P.getActiveCubeFace(),ct=P.getActiveMipmapLevel();P.setRenderTarget(Ne),P.getClearColor(ne),Ae=P.getClearAlpha(),Ae<1&&P.setClearColor(16777215,.5),P.clear(),fe&&B.render(ee);let yt=P.toneMapping;P.toneMapping=li;let Ut=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),T.setupLightsView(j),Et===!0&&ue.setGlobalState(P.clippingPlanes,j),Me(w,ee,j),Ve.updateMultisampleRenderTarget(Ne),Ve.updateRenderTargetMipmap(Ne),ve.has("WEBGL_multisampled_render_to_texture")===!1){let lt=!1;for(let Ot=0,ln=k.length;Ot<ln;Ot++){let Jt=k[Ot],{object:jt,geometry:An,material:ut,group:Un}=Jt;if(ut.side===Kt&&jt.layers.test(j.layers)){let zt=ut.side;ut.side=wn,ut.needsUpdate=!0,gt(jt,ee,j,An,ut,Un),ut.side=zt,ut.needsUpdate=!0,lt=!0}}lt===!0&&(Ve.updateMultisampleRenderTarget(Ne),Ve.updateRenderTargetMipmap(Ne))}P.setRenderTarget(Ge,$e,ct),P.setClearColor(ne,Ae),Ut!==void 0&&(j.viewport=Ut),P.toneMapping=yt}function Me(w,k,ee){let j=k.isScene===!0?k.overrideMaterial:null;for(let te=0,Ne=w.length;te<Ne;te++){let st=w[te],{object:Ge,geometry:$e,group:ct}=st,yt=st.material;yt.allowOverride===!0&&j!==null&&(yt=j),Ge.layers.test(ee.layers)&&gt(Ge,k,ee,$e,yt,ct)}}function gt(w,k,ee,j,te,Ne){R!==null&&te.isNodeMaterial&&R.setObject(w,te),w.onBeforeRender(P,k,ee,j,te,Ne),w.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),te.onBeforeRender(P,k,ee,j,w,Ne),te.transparent===!0&&te.side===Kt&&te.forceSinglePass===!1?(te.side=wn,te.needsUpdate=!0,P.renderBufferDirect(ee,k,j,te,w,Ne),te.side=Di,te.needsUpdate=!0,P.renderBufferDirect(ee,k,j,te,w,Ne),te.side=Kt):P.renderBufferDirect(ee,k,j,te,w,Ne),w.onAfterRender(P,k,ee,j,te,Ne)}function ft(w){let k=0;for(let ee of w)ee.texture!==null&&k++;return k}function Je(w,k,ee){k.isScene!==!0&&(k=ce);let j=He.get(w),te=T.state.lights,Ne=T.state.shadowsArray,st=te.state.version,Ge=me.getParameters(w,te.state,Ne,k,ee,T.state.lightProbeGridArray),$e=me.getProgramCacheKey(Ge),ct=j.programs;j.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?k.environment:null,j.fog=k.fog;let yt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;j.envMap=A.get(w.envMap||j.environment,yt),j.envMapRotation=j.environment!==null&&w.envMap===null?k.environmentRotation:w.envMapRotation,ct===void 0&&(w.addEventListener("dispose",Qe),ct=new Map,j.programs=ct,j.programVariants=new Map);let Ut=ct.get($e);if(Ut!==void 0){if(j.currentProgram===Ut&&j.lightsStateVersion===st)return nt(w,Ge),Ut}else Ge.uniforms=me.getUniforms(w),R!==null&&w.isNodeMaterial&&R.build(w,ee,Ge),w.onBeforeCompile(Ge,P),Ut=me.acquireProgram(Ge,$e),ct.set($e,Ut),j.uniforms=Ge.uniforms;let lt=j.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(lt.clippingPlanes=ue.uniform),nt(w,Ge),j.needsLights=Ft(w),j.lightsStateVersion=st,j.needsLights&&(lt.ambientLightColor.value=te.state.ambient,lt.lightProbe.value=te.state.probe,lt.sunLights.value=te.state.sun,lt.sunLightShadows.value=te.state.sunShadow,lt.directionalLights.value=te.state.directional,lt.directionalLightShadows.value=te.state.directionalShadow,lt.spotLights.value=te.state.spot,lt.spotLightShadows.value=te.state.spotShadow,lt.rectAreaLights.value=te.state.rectArea,lt.ltc_1.value=te.state.rectAreaLTC1,lt.ltc_2.value=te.state.rectAreaLTC2,lt.pointLights.value=te.state.point,lt.pointLightShadows.value=te.state.pointShadow,lt.hemisphereLights.value=te.state.hemi,lt.sunShadowMatrix.value=te.state.sunShadowMatrix,lt.sunShadowCascade.value=te.state.sunShadowCascade,lt.directionalShadowMatrix.value=te.state.directionalShadowMatrix,lt.spotLightMatrix.value=te.state.spotLightMatrix,lt.spotLightMap.value=te.state.spotLightMap,lt.pointShadowMatrix.value=te.state.pointShadowMatrix),j.numLightProbeGrids=ft(T.state.lightProbeGridArray),j.currentProgram=Ut,j.uniformsList=null,Ut}function rt(w,k,ee,j,te){let Ne=He.get(w),st=Ne.currentProgram.id+","+j+","+te,Ge=Ne.programVariants.get(st);return Ge===void 0?(Ge=Je(w,k,ee),Ne.programVariants.set(st,Ge)):(Ne.currentProgram=Ge,Ne.uniformsList=null,Ne.outputColorSpace=j,Ne.toneMapping=te),Ge}function at(w){if(w.uniformsList===null){let k=w.currentProgram.getUniforms();w.uniformsList=Br.seqWithValue(k.seq,w.uniforms)}return w.uniformsList}function nt(w,k){let ee=He.get(w);ee.outputColorSpace=k.outputColorSpace,ee.batching=k.batching,ee.batchingColor=k.batchingColor,ee.instancing=k.instancing,ee.instancingColor=k.instancingColor,ee.instancingMorph=k.instancingMorph,ee.skinning=k.skinning,ee.morphTargets=k.morphTargets,ee.morphNormals=k.morphNormals,ee.morphColors=k.morphColors,ee.morphTargetsCount=k.morphTargetsCount,ee.numClippingPlanes=k.numClippingPlanes,ee.numIntersection=k.numClipIntersection,ee.vertexAlphas=k.vertexAlphas,ee.vertexTangents=k.vertexTangents,ee.toneMapping=k.toneMapping}function Tt(w,k,ee,j,te){k.isScene!==!0&&(k=ce),Ve.resetTextureUnits();let Ne=k.fog,st=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?k.environment:null,Ge=Q===null?P.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:It.workingColorSpace,$e=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,ct=A.get(j.envMap||st,$e),yt=j.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,Ut=!!ee.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),lt=!!ee.morphAttributes.position,Ot=!!ee.morphAttributes.normal,ln=!!ee.morphAttributes.color,Jt=li;j.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Jt=P.toneMapping);let jt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,An=jt!==void 0?jt.length:0,ut=He.get(j),Un=T.state.lights;if(Et===!0&&(z===!0||w!==Z)){let en=w===Z&&j.id===Y;ue.setState(j,w,en)}let zt=!1,As=!1;j.version===ut.__version?ut.needsLights&&ut.lightsStateVersion!==Un.state.version||te.isBatchedMesh&&ut.batching===!1||!te.isBatchedMesh&&ut.batching===!0||te.isBatchedMesh&&ut.batchingColor===!0&&te._colorsTexture===null||te.isBatchedMesh&&ut.batchingColor===!1&&te._colorsTexture!==null||te.isInstancedMesh&&ut.instancing===!1||!te.isInstancedMesh&&ut.instancing===!0||te.isSkinnedMesh&&ut.skinning===!1||!te.isSkinnedMesh&&ut.skinning===!0||te.isInstancedMesh&&ut.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&ut.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&ut.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&ut.instancingMorph===!1&&te.morphTexture!==null||ut.envMap!==ct||j.fog===!0&&ut.fog!==Ne||ut.numClippingPlanes!==void 0&&(ut.numClippingPlanes!==ue.numPlanes||ut.numIntersection!==ue.numIntersection)||ut.vertexAlphas!==yt||ut.vertexTangents!==Ut||ut.morphTargets!==lt||ut.morphNormals!==Ot||ut.morphColors!==ln||ut.morphTargetsCount!==An||ut.numLightProbeGrids!==ft(T.state.lightProbeGridArray)?zt=!0:(ut.outputColorSpace!==Ge||ut.toneMapping!==Jt)&&(As=!0):(zt=!0,ut.__version=j.version);let Rn=ut.currentProgram;(zt===!0||As===!0)&&(Rn=As===!0?rt(j,k,te,Ge,Jt):Je(j,k,te),R&&j.isNodeMaterial&&R.onUpdateProgram(j,Rn,ut));let Ja=!1,cs=!1,Rs=!1,kt=Rn.getUniforms(),Mn=ut.uniforms;if(he.useProgram(Rn.program)&&(Ja=!0,cs=!0,Rs=!0),j.id!==Y&&(Y=j.id,cs=!0),Ja||Z!==w){he.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),kt.setValue(L,"projectionMatrix",w.projectionMatrix),kt.setValue(L,"viewMatrix",w.matrixWorldInverse);let bn=kt.map.cameraPosition;bn!==void 0&&bn.setValue(L,re.setFromMatrixPosition(w.matrixWorld)),ke.logarithmicDepthBuffer&&kt.setValue(L,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&kt.setValue(L,"isOrthographic",w.isOrthographicCamera===!0),Z!==w&&(Z=w,cs=!0,Rs=!0)}if(ut.needsLights&&(Un.state.sunShadowMap.length>0&&kt.setValue(L,"sunShadowMap",Un.state.sunShadowMap,Ve),Un.state.directionalShadowMap.length>0&&kt.setValue(L,"directionalShadowMap",Un.state.directionalShadowMap,Ve),Un.state.spotShadowMap.length>0&&kt.setValue(L,"spotShadowMap",Un.state.spotShadowMap,Ve),Un.state.pointShadowMap.length>0&&kt.setValue(L,"pointShadowMap",Un.state.pointShadowMap,Ve)),te.isSkinnedMesh){kt.setOptional(L,te,"bindMatrix"),kt.setOptional(L,te,"bindMatrixInverse");let en=te.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),kt.setValue(L,"boneTexture",en.boneTexture,Ve))}te.isBatchedMesh&&(kt.setOptional(L,te,"batchingTexture"),kt.setValue(L,"batchingTexture",te._matricesTexture,Ve),kt.setOptional(L,te,"batchingIdTexture"),kt.setValue(L,"batchingIdTexture",te._indirectTexture,Ve),kt.setOptional(L,te,"batchingColorTexture"),te._colorsTexture!==null&&kt.setValue(L,"batchingColorTexture",te._colorsTexture,Ve));let mi=ee.morphAttributes;if((mi.position!==void 0||mi.normal!==void 0||mi.color!==void 0)&&pe.update(te,ee,Rn),(cs||ut.receiveShadow!==te.receiveShadow)&&(ut.receiveShadow=te.receiveShadow,kt.setValue(L,"receiveShadow",te.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&k.environment!==null&&(Mn.envMapIntensity.value=k.environmentIntensity),Mn.dfgLUT!==void 0&&(Mn.dfgLUT.value=Av()),cs){if(kt.setValue(L,"toneMappingExposure",P.toneMappingExposure),ut.needsLights&&Nn(Mn,Rs),Ne&&j.fog===!0&&ze.refreshFogUniforms(Mn,Ne),ze.refreshMaterialUniforms(Mn,j,ge,Te,T.state.transmissionRenderTarget[w.id]),ut.needsLights&&ut.numLightProbeGrids>0){let en=_,bn=0;for(let ki of T.state.lightProbeGridArray)ki.texture!==null&&(en.textures[bn]=ki.texture,en.min[bn]=ki.boundingBox.min,en.max[bn]=ki.boundingBox.max,en.resolution[bn]=ki.resolution,bn++);for(let ki in en)en[ki].length=bn;Mn.probesSH.value=en.textures,Mn.probesMin.value=en.min,Mn.probesMax.value=en.max,Mn.probesResolution.value=en.resolution}Br.upload(L,at(ut),Mn,Ve)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Br.upload(L,at(ut),Mn,Ve),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&kt.setValue(L,"center",te.center),kt.setValue(L,"modelViewMatrix",te.modelViewMatrix),kt.setValue(L,"normalMatrix",te.normalMatrix),kt.setValue(L,"modelMatrix",te.matrixWorld),j.uniformsGroups!==void 0){let en=j.uniformsGroups;for(let bn=0,ki=en.length;bn<ki;bn++){let Nh=en[bn];se.update(Nh,Rn),se.bind(Nh,Rn)}}return Rn}function Nn(w,k){w.ambientLightColor.needsUpdate=k,w.lightProbe.needsUpdate=k,w.sunLights.needsUpdate=k,w.sunLightShadows.needsUpdate=k,w.directionalLights.needsUpdate=k,w.directionalLightShadows.needsUpdate=k,w.pointLights.needsUpdate=k,w.pointLightShadows.needsUpdate=k,w.spotLights.needsUpdate=k,w.spotLightShadows.needsUpdate=k,w.rectAreaLights.needsUpdate=k,w.hemisphereLights.needsUpdate=k}function Ft(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(w,k,ee){let j=He.get(w);j.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),He.get(w.texture).__webglTexture=k,He.get(w.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:ee,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,k){let ee=He.get(w);ee.__webglFramebuffer=k,ee.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(w,k=0,ee=0){Q=w,W=k,V=ee;let j=null,te=!1,Ne=!1;if(w){let Ge=He.get(w);if(Ge.__useDefaultFramebuffer!==void 0){he.bindFramebuffer(L.FRAMEBUFFER,Ge.__webglFramebuffer),$.copy(w.viewport),Ee.copy(w.scissor),We=w.scissorTest,he.viewport($),he.scissor(Ee),he.setScissorTest(We),Y=-1;return}else if(Ge.__webglFramebuffer===void 0)Ve.setupRenderTarget(w);else if(Ge.__hasExternalTextures)Ve.rebindTextures(w,He.get(w.texture).__webglTexture,He.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let yt=w.depthTexture;if(Ge.__boundDepthTexture!==yt){if(yt!==null&&He.has(yt)&&(w.width!==yt.image.width||w.height!==yt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(w)}}let $e=w.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(Ne=!0);let ct=He.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(ct[k])?j=ct[k][ee]:j=ct[k],te=!0):w.samples>0&&Ve.useMultisampledRTT(w)===!1?j=He.get(w).__webglMultisampledFramebuffer:Array.isArray(ct)?j=ct[ee]:j=ct,$.copy(w.viewport),Ee.copy(w.scissor),We=w.scissorTest}else $.copy(Ke).multiplyScalar(ge).floor(),Ee.copy(dt).multiplyScalar(ge).floor(),We=_e;if(ee!==0&&(j=O),he.bindFramebuffer(L.FRAMEBUFFER,j)&&he.drawBuffers(w,j),he.viewport($),he.scissor(Ee),he.setScissorTest(We),te){let Ge=He.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ge.__webglTexture,ee)}else if(Ne){let Ge=k;for(let $e=0;$e<w.textures.length;$e++){let ct=He.get(w.textures[$e]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+$e,ct.__webglTexture,ee,Ge)}}else if(w!==null&&ee!==0){let Ge=He.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ge.__webglTexture,ee)}Y=-1};function qe(w){let k=He.get(w);return(k.__readFormat!==w.format||k.__readType!==w.type)&&(k.__readFormat=w.format,k.__readType=w.type,k.__formatReadable=ke.textureFormatReadable(w.format),k.__typeReadable=ke.textureTypeReadable(w.type)),k}this.readRenderTargetPixels=function(w,k,ee,j,te,Ne,st,Ge=0){if(!(w&&w.isWebGLRenderTarget)){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $e=He.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&st!==void 0&&($e=$e[st],Array.isArray($e)&&($e=$e[0])),$e){he.bindFramebuffer(L.FRAMEBUFFER,$e);try{let ct=w.textures[Ge],yt=ct.format,Ut=ct.type;w.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ge);let lt=qe(ct);if(lt.__formatReadable===!1){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(lt.__typeReadable===!1){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=w.width-j&&ee>=0&&ee<=w.height-te&&L.readPixels(k,ee,j,te,Se.convert(yt),Se.convert(Ut),Ne)}finally{let ct=Q!==null?He.get(Q).__webglFramebuffer:null;he.bindFramebuffer(L.FRAMEBUFFER,ct)}}},this.readRenderTargetPixelsAsync=async function(w,k,ee,j,te,Ne,st,Ge=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let $e=He.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&st!==void 0&&($e=$e[st],Array.isArray($e)&&($e=$e[0])),$e)if(k>=0&&k<=w.width-j&&ee>=0&&ee<=w.height-te){he.bindFramebuffer(L.FRAMEBUFFER,$e);let ct=w.textures[Ge],yt=ct.format,Ut=ct.type;w.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ge);let lt=qe(ct);if(lt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(lt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ot=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ot),L.bufferData(L.PIXEL_PACK_BUFFER,Ne.byteLength,L.STREAM_READ),L.readPixels(k,ee,j,te,Se.convert(yt),Se.convert(Ut),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);let ln=Q!==null?He.get(Q).__webglFramebuffer:null;he.bindFramebuffer(L.FRAMEBUFFER,ln);let Jt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await lf(L,Jt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ot),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Ne),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(Ot),L.deleteSync(Jt),Ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,k=null,ee=0){let j=Math.pow(2,-ee),te=Math.floor(w.image.width*j),Ne=Math.floor(w.image.height*j),st=k!==null?k.x:0,Ge=k!==null?k.y:0;Ve.setTexture2D(w,0),L.copyTexSubImage2D(L.TEXTURE_2D,ee,0,0,st,Ge,te,Ne),he.unbindTexture()},this.copyTextureToTexture=function(w,k,ee=null,j=null,te=0,Ne=0){let st,Ge,$e,ct,yt,Ut,lt,Ot,ln,Jt=w.isCompressedTexture?w.mipmaps[Ne]:w.image;if(ee!==null)st=ee.max.x-ee.min.x,Ge=ee.max.y-ee.min.y,$e=ee.isBox3?ee.max.z-ee.min.z:1,ct=ee.min.x,yt=ee.min.y,Ut=ee.isBox3?ee.min.z:0;else{let kt=Math.pow(2,-te);st=Math.floor(Jt.width*kt),Ge=Math.floor(Jt.height*kt),w.isDataArrayTexture?$e=Jt.depth:w.isData3DTexture?$e=Math.floor(Jt.depth*kt):$e=1,ct=0,yt=0,Ut=0}j!==null?(lt=j.x,Ot=j.y,ln=j.z):(lt=0,Ot=0,ln=0);let jt=Se.convert(k.format),An=Se.convert(k.type),ut;k.isData3DTexture?(Ve.setTexture3D(k,0),ut=L.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Ve.setTexture2DArray(k,0),ut=L.TEXTURE_2D_ARRAY):(Ve.setTexture2D(k,0),ut=L.TEXTURE_2D),he.activeTexture(L.TEXTURE0),he.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,k.flipY),he.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),he.pixelStorei(L.UNPACK_ALIGNMENT,k.unpackAlignment);let Un=he.getParameter(L.UNPACK_ROW_LENGTH),zt=he.getParameter(L.UNPACK_IMAGE_HEIGHT),As=he.getParameter(L.UNPACK_SKIP_PIXELS),Rn=he.getParameter(L.UNPACK_SKIP_ROWS),Ja=he.getParameter(L.UNPACK_SKIP_IMAGES);he.pixelStorei(L.UNPACK_ROW_LENGTH,Jt.width),he.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Jt.height),he.pixelStorei(L.UNPACK_SKIP_PIXELS,ct),he.pixelStorei(L.UNPACK_SKIP_ROWS,yt),he.pixelStorei(L.UNPACK_SKIP_IMAGES,Ut);let cs=w.isDataArrayTexture||w.isData3DTexture,Rs=k.isDataArrayTexture||k.isData3DTexture;if(w.isDepthTexture){let kt=He.get(w),Mn=He.get(k),mi=He.get(kt.__renderTarget),en=He.get(Mn.__renderTarget);he.bindFramebuffer(L.READ_FRAMEBUFFER,mi.__webglFramebuffer),he.bindFramebuffer(L.DRAW_FRAMEBUFFER,en.__webglFramebuffer);for(let bn=0;bn<$e;bn++)cs&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,He.get(w).__webglTexture,te,Ut+bn),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,He.get(k).__webglTexture,Ne,ln+bn)),L.blitFramebuffer(ct,yt,ct+st,yt+Ge,lt,Ot,lt+st,Ot+Ge,L.DEPTH_BUFFER_BIT,L.NEAREST);he.bindFramebuffer(L.READ_FRAMEBUFFER,null),he.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(te!==0||w.isRenderTargetTexture||He.has(w)){let kt=He.get(w),Mn=He.get(k);he.bindFramebuffer(L.READ_FRAMEBUFFER,I),he.bindFramebuffer(L.DRAW_FRAMEBUFFER,H);for(let mi=0;mi<$e;mi++)cs?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,kt.__webglTexture,te,Ut+mi):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,kt.__webglTexture,te),Rs?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Mn.__webglTexture,Ne,ln+mi):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Mn.__webglTexture,Ne),te!==0?L.blitFramebuffer(ct,yt,ct+st,yt+Ge,lt,Ot,lt+st,Ot+Ge,L.COLOR_BUFFER_BIT,L.NEAREST):Rs?L.copyTexSubImage3D(ut,Ne,lt,Ot,ln+mi,ct,yt,st,Ge):L.copyTexSubImage2D(ut,Ne,lt,Ot,ct,yt,st,Ge);he.bindFramebuffer(L.READ_FRAMEBUFFER,null),he.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Rs?w.isDataTexture||w.isData3DTexture?L.texSubImage3D(ut,Ne,lt,Ot,ln,st,Ge,$e,jt,An,Jt.data):k.isCompressedArrayTexture?L.compressedTexSubImage3D(ut,Ne,lt,Ot,ln,st,Ge,$e,jt,Jt.data):L.texSubImage3D(ut,Ne,lt,Ot,ln,st,Ge,$e,jt,An,Jt):w.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Ne,lt,Ot,st,Ge,jt,An,Jt.data):w.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Ne,lt,Ot,Jt.width,Jt.height,jt,Jt.data):L.texSubImage2D(L.TEXTURE_2D,Ne,lt,Ot,st,Ge,jt,An,Jt);he.pixelStorei(L.UNPACK_ROW_LENGTH,Un),he.pixelStorei(L.UNPACK_IMAGE_HEIGHT,zt),he.pixelStorei(L.UNPACK_SKIP_PIXELS,As),he.pixelStorei(L.UNPACK_SKIP_ROWS,Rn),he.pixelStorei(L.UNPACK_SKIP_IMAGES,Ja),Ne===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&L.generateMipmap(ut),he.unbindTexture()},this.initRenderTarget=function(w){He.get(w).__webglFramebuffer===void 0&&Ve.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ve.setTextureCube(w,0):w.isData3DTexture?Ve.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ve.setTexture2DArray(w,0):Ve.setTexture2D(w,0),he.unbindTexture()},this.resetState=function(){W=0,V=0,Q=null,he.reset(),X.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=It._getDrawingBufferColorSpace(e),t.unpackColorSpace=It._getUnpackColorSpace()}};var Vc=new tt,Ou=new tt,Bu=new U,Wc=new U,hi=new U,ku=[new U,new U,new U,new U],zu=[new U,new U,new U,new U],Hr=[new U,new U,new U,new U,new U,new U,new U,new U],ss=2,Rv=.1,qc=class extends vs{constructor(){super(new In(-5,5,5,-5,.5,500)),this.isSunLightShadow=!0,this.mapSize.set(1024,1024),this._cameras=[],this._matrices=[],this._frustums=[],this._cascadeSplits=new Array(ss+1).fill(0),this._cascadeData=[],this._viewportCount=ss,this._frameExtents.set(2,1);for(let e=0;e<ss;e++)this._cameras.push(new In),this._matrices.push(new tt),this._frustums.push(new ci),this._cascadeData.push(new wt);for(;this._viewports.length<ss;)this._viewports.push(new wt)}getCamera(e=0){return this._cameras[e]}getMatrix(e=0){return this._matrices[e]}getFrustum(e=0){return this._frustums[e]}updateMatrices(e,t){if(t===void 0)return;let n=Math.min(.25,(Math.ceil(this.radius)+1)/this.mapSize.x),i=Math.min(.25,(Math.ceil(this.radius)+1)/this.mapSize.y);for(let p=0;p<ss;p++)this._viewports[p].set(p+n,i,1-2*n,1-2*i);let r=this.mapSize.x*(1-2*n),a=this.mapSize.y*(1-2*i),o=Math.min(r,a),c=this.camera,l=t.near,u=Math.max(l+1e-6,Math.min(c.far,t.far)),d=this._cascadeSplits;d[0]=l;for(let p=1;p<ss;p++){let m=p/ss,x=l+(u-l)*m,S=l>0?l*Math.pow(u/l,m):x;d[p]=(x+S)*.5}d[ss]=u,Bu.setFromMatrixPosition(e.matrixWorld).negate().normalize(),Wc.set(0,1,0),Math.abs(Wc.dot(Bu))>.99&&Wc.set(0,0,1),Vc.lookAt(hi.set(0,0,0),Bu,Wc),Ou.copy(Vc).transpose().multiply(t.matrixWorld);let f=t.reversedDepth?1:t.coordinateSystem===gs?0:-1,h=t.projectionMatrixInverse,g=-1/0;for(let p=0;p<4;p++){let m=p===0||p===1?1:-1,x=p===0||p===3?1:-1,S=ku[p].set(m,x,f).applyMatrix4(h),_=zu[p];t.isPerspectiveCamera===!0?_.copy(S).multiplyScalar(u/l):_.set(S.x,S.y,-u),S.applyMatrix4(Ou),_.applyMatrix4(Ou),g=Math.max(g,S.z,_.z)}g+=u;let v=c.near;for(let p=0;p<ss;p++){let m=p===0?d[0]:this._cascadeData[p-1].z,x=d[p+1],S=x-Rv*(x-d[p]);this._cascadeData[p].set(p===0?-1e10:m,x,S,0);let _=(m-l)/(u-l),M=(x-l)/(u-l);hi.set(0,0,0);for(let P=0;P<4;P++)Hr[P*2].lerpVectors(ku[P],zu[P],_),Hr[P*2+1].lerpVectors(ku[P],zu[P],M),hi.add(Hr[P*2]).add(Hr[P*2+1]);hi.multiplyScalar(1/8);let T=0,b=1/0;for(let P=0;P<8;P++)T=Math.max(T,Hr[P].distanceToSquared(hi)),b=Math.min(b,Hr[P].z);let E=Math.sqrt(T);if(o>1){E/=1-1/o;let P=2*E/r,C=2*E/a;hi.x=Math.round(hi.x/P)*P,hi.y=Math.round(hi.y/C)*C}hi.z=g+v,hi.applyMatrix4(Vc);let N=this._cameras[p];N.position.copy(hi),N.quaternion.setFromRotationMatrix(Vc),N.left=-E,N.right=E,N.top=E,N.bottom=-E,N.near=v,N.far=g-b+2*v,N.coordinateSystem=c.coordinateSystem,N._reversedDepth=c.reversedDepth,N.updateProjectionMatrix(),N.updateMatrixWorld(),this._updateMatrix(N,this._matrices[p],this._frustums[p],this._viewports[p])}}};var Xc=class extends bs{constructor(e,t){super(e,t),this.isSunLight=!0,this.type="SunLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.shadow=new qc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t}};function Kf(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,c=new Gt;c.morphTargetsRelative=o;let l=0;for(let u=0;u<s.length;++u){let d=s[u],f=0,h=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in d.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(d.attributes[g]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in d.morphAttributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[g].length!==s[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(d.morphAttributes[g]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=d.index.count;else if(d.attributes.position!==void 0)g=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,g,u),l+=g}}if(t){let u=0,d=[];for(let f=0;f<s.length;++f){let h=s[f].index;for(let g=0;g<h.count;++g)d.push(h.getX(g)+u);u+=s[f].attributes.position.count}c.setIndex(d)}for(let u in r){let d=jf(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,d)}for(let u in a){let d=a[u][0].length;if(d!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<d;++f){let h=[];for(let v=0;v<a[u].length;++v)h.push(a[u][v][f]);let g=jf(h);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}}return c}function jf(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){let u=s[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new qt(a,t,n),c=0;for(let l=0;l<s.length;++l){let u=s[l];if(u.isInterleavedBufferAttribute){let d=c/t;for(let f=0,h=u.count;f<h;f++)for(let g=0;g<t;g++){let v=u.getComponent(f,g);o.setComponent(f+d,g,v)}}else a.set(u.array,c);c+=u.count*t}return i!==void 0&&(o.gpuType=i),o}function Hu(s,e){if(e===du)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Ur||e===Na){let t=s.getIndex();if(t===null){let r=[],a=s.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Ur)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var G=(s,e,t)=>new U(s,e,t),Yt=(s,e=0,t=1)=>Math.min(t,Math.max(e,s)),ht=(s,e,t)=>s+(e-s)*t,bt=(s,e,t)=>{let n=Yt((t-s)/(e-s));return n*n*(3-2*n)},Xe=.6,Vn={x0:346,step:26,n:9,skip:1,z:1.25,y:Xe+7.4},$f=(s,e)=>{let t=.12+.36*Yt((s-400)/170)+.09*((s*.1373%1+1)%1);return bt(t,t+.22,e)},za=s=>()=>(s=s*16807%2147483647)/2147483647,Jf=new Float64Array(1<<22),Yf=(s,e)=>{let t=Math.sin(s*127.1+e*311.7)*43758.5453;return t-Math.floor(t)},jc=(s,e)=>{let t=s+1024,n=e+1024;if(t<0||n<0||t>2047||n>2047)return Yf(s,e);let i=t*2048+n;return Jf[i]||(Jf[i]=Yf(s,e))},Kc=(s,e)=>{let t=Math.floor(s),n=Math.floor(e),i=s-t,r=e-n,a=i*i*(3-2*i),o=r*r*(3-2*r);return ht(ht(jc(t,n),jc(t+1,n),a),ht(jc(t,n+1),jc(t+1,n+1),a),o)},rs=(s,e)=>Kc(s,e)*.53+Kc(s*2.1+7,e*2.1+3)*.27+Kc(s*4.3+1,e*4.3+9)*.13+Kc(s*8.7+5,e*8.7+2)*.07,ni=G(664,27,-24),En=G(560,0,-250),Jc=-.75,Ms=s=>150+17*Math.sin(s/34)+9*Math.sin(s/13+1),ka=[[80,-8],[92,-2],[105,5],[117,9.5],[130,11.6],[145,11.2]],Gu=(s,e)=>{let t=1e9;for(let n=1;n<ka.length;n++){let[i,r]=ka[n-1],[a,o]=ka[n],c=a-i,l=o-r,u=Yt(((s-i)*c+(e-r)*l)/(c*c+l*l));t=Math.min(t,Math.hypot(s-i-c*u,e-r-l*u))}return t},Qf=[[-36,36,-27,25,26],[312,616,-86,38,34]],Yc=(s,e,t)=>{let[n,i,r,a]=Qf[t];return Math.max(n-s,s-i,r-e,e-a,0)};function Wn(s,e){let t=Math.max(0,-e-44),n=Math.max(0,e-64),i=1.3+rs(s/75,e/75)*8*bt(20,90,Math.abs(e+4)+Math.max(0,Math.abs(s-175)<118?38:0));i+=rs(s/120+4,e/120)*ht(33,42,bt(380,560,s))*bt(0,150,t),i+=Math.pow(1-Math.abs(rs(s/260+9,e/260)*2-1),1.7)*ht(68,165,bt(380,560,s))*bt(110,350,t)*(.8+.35*rs(s/46,e/46)),i+=rs(s/90,e/90+20)*11*bt(0,120,n);let r=Math.abs(s-Ms(e)),a=1-bt(-90,-190,e);i=ht(i,ht(-2.7+r*.09,i,bt(11,33,r)),a),Qf.forEach((c,l)=>{i=ht(Xe,i,bt(0,c[4],Yc(s,e,l)))});let o=(c,l,u)=>{let d=Math.hypot(s-c.x,e-c.z);i=ht(Math.max(i,l),i,bt(12,u,d))};return o(ni,ni.y,66),o(En,74,120),i}var Vu=G(0,1,0),Zf=(s,e,t,n)=>{let i=e.clone().sub(s),r=i.length()||1e-4;return new tt().compose(s.clone().add(e).multiplyScalar(.5),new Ht().setFromUnitVectors(Vu,i.divideScalar(r)),G(t,r,n??t))},zn=(s,e,t,n=0,i=1)=>new tt().compose(G(s,e,t),new Ht().setFromAxisAngle(Vu,n),G(i,i,i)),Cv=()=>{let e=new _n(1,1,.13).translate(0,0,-.435),t=new _n(.13,1,1).translate(-.5+.13/2,0,0);for(let n of[e,t])n.setIndex([...n.index.array].filter((i,r)=>r<12||r>=24));return Kf([e,t])},Pv=s=>new Gs((s?[[.05,0],[.09,.055],[.13,.095],[.045,.12],[.04,.16]]:[[0,0],[.05,0],[.055,.05],[.09,.055],[.128,.085],[.13,.1],[.09,.115],[.045,.12],[.04,.16],[0,.16]]).map(([e,t])=>new it(e,t)),s?10:16),er=class{constructor(e,t){let n=e,i=r=>r;this.B={angle:[i(Cv()),n.acero],round:[new Ci(1,1,1,t?8:12,1,t),n.acero],plate:[new _n(1,1,1),n.acero],disc:[Pv(t),n.aislador],block:[new _n(1,1,1),n.concreto]},this.L={}}put(e,t,n="#ffffff"){let i=(this.L[e]||={})[Math.floor(t.elements[12]/70)]||=[[],[]];i[0].push(t),i[1].push(n)}bar(e,t,n,i){this.put("angle",Zf(e,t,n),i)}rod(e,t,n,i){this.put("round",Zf(e,t,n),i)}box(e,t,n,i,r,a,o,c="plate"){this.put(c,new tt().compose(G(e,t+r/2,n),new Ht,G(i,r,a)),o)}lattice(e,t,n,i,r=()=>"#ffffff",{plates:a=!0,k:o=!1}={}){let c=([l,u],d)=>G(e.x+(d===0||d===3?-u:u),e.y+l,e.z+(d<2?u:-u));for(let l=0;l<t.length-1;l++){let u=t[l],d=t[l+1],f=r((u[0]+d[0])/2);for(let h=0;h<4;h++){let g=(h+1)%4,v=c(u,h),p=c(d,h),m=c(u,g),x=c(d,g);if(this.bar(v,p,n,f),o){let S=m.clone().add(v).multiplyScalar(.5);this.bar(S,p,i,f),this.bar(S,x,i,f)}else this.bar(v,x,i,f),this.bar(m,p,i,f);if(this.bar(p,x,i,f),a){let S=Math.min(.42,n*2.1),_=x.clone().sub(p).normalize();for(let[M,T]of[[p,1],[x,-1]]){let b=M.clone().addScaledVector(_,T*S*.5);this.put("plate",new tt().compose(b,new Ht,h%2?G(.025,S,S):G(S,S,.025)),f)}}}}}string(e,t){let n=Math.max(2,Math.round(e.distanceTo(t)/.15)),i=t.clone().sub(e),r=new Ht().setFromUnitVectors(Vu,e.clone().sub(t).normalize());for(let a=0;a<n;a++)this.put("disc",new tt().compose(e.clone().addScaledVector(i,(a+1)/n),r,G(1,1,1)))}build(e){let t=new Ze;for(let n in this.L)for(let[i,r]of Object.values(this.L[n])){let[a,o]=this.B[n],c=new pn(a,o,i.length);i.forEach((l,u)=>{c.setMatrixAt(u,l),c.setColorAt(u,t.set(r[u]))}),c.castShadow=!0,c.receiveShadow=n==="block",c.computeBoundingSphere(),e.add(c)}}};function Zc(s){let e=[],t=[],n=[],i=[],r=[],a=[];return{add:(l,u,d=2,f=.02,h=22,g=1)=>{let v=m=>{let x=m/h;return G(ht(l.x,u.x,x),ht(l.y,u.y,x)-d*4*x*(1-x),ht(l.z,u.z,x))},p=e.length/3;for(let m=0;m<=h;m++){let x=v(m),S=v(Math.min(h,m+.5)).sub(v(Math.max(0,m-.5))).normalize();for(let _ of[-1,1])e.push(x.x,x.y,x.z),t.push(S.x,S.y,S.z),n.push(_),i.push(x.x+x.y*.2),r.push(g?f:-f);if(m<h){let _=p+m*2;a.push(_,_+1,_+2,_+1,_+3,_+2)}}},build:l=>{let u=new Gt;for(let[f,h,g]of[["position",e,3],["aTan",t,3],["aSide",n,1],["aRun",i,1],["aW",r,1]])u.setAttribute(f,new Ct(h,g));u.setIndex(a);let d=new xt(u,new Bt({uniforms:s,side:Kt,transparent:!0,depthWrite:!0,vertexShader:`attribute vec3 aTan; attribute float aSide, aRun, aW; uniform vec2 uRes; uniform float uT, uMin; varying float vR, vA, vS, vL;
        void main(){ vec4 p = projectionMatrix * modelViewMatrix * vec4( position, 1. ), q = projectionMatrix * modelViewMatrix * vec4( position + aTan * .2, 1. );
          float w = max( p.w, .05 ); vec2 d = ( q.xy / max( q.w, .05 ) - p.xy / w ) * uRes; d = length( d ) > 1e-5 ? normalize( d ) : vec2( 1., 0. );
          vR = aRun / 88.; vL = step( 0., aW ); float px = abs( aW ) * uRes.y * projectionMatrix[1][1] / w; vA = clamp( px / uMin, .4, 1. ); px = max( px, uMin ) * mix( 1., 2.1, vL );
          p.xy += vec2( -d.y, d.x ) * aSide * px / uRes * w; vS = aSide; gl_Position = p; }`,fragmentShader:`uniform vec3 uWire, uSky, uPulse; uniform float uPower, uT; varying float vR, vA, vS, vL;
        void main(){ float f = fract( vR - uT * .5 ), k = vL * pow( smoothstep( .72, .985, f ), 2.2 ) * ( 1. - smoothstep( .985, 1., f ) ), h = vL * smoothstep( .95, .985, f ) * ( 1. - smoothstep( .992, 1., f ) );
          float wide = mix( 1., 2.1, vL ), s = vS * wide, edge = 1. + k * 1.1, aa = max( fwidth( s ), 1e-4 ), in1 = 1. - smoothstep( edge - aa * .5, edge + aa * .5, abs( s ) ); if( in1 < .01 ) discard;
          vec3 c = mix( uWire, uSky, .35 * smoothstep( -.2, 1., -s ) ); c = mix( c, uPulse * uPower * ( .35 + h * 1.6 ) + vec3( h * k * max( uPower - 1.1, 0. ) * .6 ), clamp( k * 1.4, 0., 1. ) ); gl_FragColor = vec4( c, mix( vA, 1., k ) * in1 ); }`}));return d.frustumCulled=!1,d.renderOrder=2,l.add(d),d}}}function $c(s){let e=new Map,t=new Map,n=s.clone();return ep(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,a=e.get(i),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function ep(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)ep(s.children[n],e.children[n],t)}var Qc=class extends Ii{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Yu(t)}),this.register(function(t){return new Zu(t)}),this.register(function(t){return new $u(t)}),this.register(function(t){return new oh(t)}),this.register(function(t){return new ch(t)}),this.register(function(t){return new lh(t)}),this.register(function(t){return new eh(t)}),this.register(function(t){return new th(t)}),this.register(function(t){return new nh(t)}),this.register(function(t){return new ih(t)}),this.register(function(t){return new Ju(t)}),this.register(function(t){return new sh(t)}),this.register(function(t){return new Qu(t)}),this.register(function(t){return new ah(t)}),this.register(function(t){return new rh(t)}),this.register(function(t){return new ju(t)}),this.register(function(t){return new el(t,Lt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new el(t,Lt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new uh(t)})}load(e,t,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=ts.extractUrlBase(e);a=ts.resolveURL(l,this.path)}else a=ts.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Pr(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===rp){try{a[Lt.KHR_BINARY_GLTF]=new hh(e)}catch(d){i&&i(d);return}r=JSON.parse(a[Lt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new bh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let d=this.pluginCallbacks[u](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,a[d.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let d=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(d){case Lt.KHR_MATERIALS_UNLIT:a[d]=new Ku;break;case Lt.KHR_DRACO_MESH_COMPRESSION:a[d]=new dh(r,this.dracoLoader);break;case Lt.KHR_TEXTURE_TRANSFORM:a[d]=new fh;break;case Lt.KHR_MESH_QUANTIZATION:a[d]=new ph;break;default:f.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function Iv(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function nn(s,e,t){let n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Lt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ju=class{constructor(e){this.parser=e,this.name=Lt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new Ze(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Bn);let d=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Xs(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new es(u),l.distance=d;break;case"spot":l=new qs(u),l.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Ui(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},Ku=class{constructor(){this.name=Lt.KHR_MATERIALS_UNLIT}getMaterialType(){return Ri}extendParams(e,t,n){let i=[];e.color=new Ze(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Bn),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Qt))}return Promise.all(i)}},Ju=class{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Yu=class{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new it(r,r)}return Promise.all(i)}},Zu=class{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},$u=class{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Qu=class{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},eh=class{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_SHEEN}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new Ze(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Bn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Qt)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},th=class{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},nh=class{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_VOLUME}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ze().setRGB(r[0],r[1],r[2],Bn),Promise.all(i)}},ih=class{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_IOR}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},sh=class{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ze().setRGB(r[0],r[1],r[2],Bn),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Qt)),Promise.all(i)}},rh=class{constructor(e){this.parser=e,this.name=Lt.EXT_MATERIALS_BUMP}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},ah=class{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},oh=class{constructor(e){this.parser=e,this.name=Lt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},ch=class{constructor(e){this.parser=e,this.name=Lt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},lh=class{constructor(e){this.parser=e,this.name=Lt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},el=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=i.byteOffset||0,l=i.byteLength||0,u=i.count,d=i.byteStride,f=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,d,f,i.mode,i.filter).then(function(h){return h.buffer}):a.ready.then(function(){let h=new ArrayBuffer(u*d);return a.decodeGltfBuffer(new Uint8Array(h),u,d,f,i.mode,i.filter),h})})}else return null}},uh=class{constructor(e){this.name=Lt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==di.TRIANGLES&&l.mode!==di.TRIANGLE_STRIP&&l.mode!==di.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(u=>(c[l]=u,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let u=l.pop(),d=u.isGroup?u.children:[u],f=l[0].count,h=[];for(let g of d){let v=new tt,p=new U,m=new Ht,x=new U(1,1,1),S=new pn(g.geometry,g.material,f);for(let M=0;M<f;M++)c.TRANSLATION&&p.fromBufferAttribute(c.TRANSLATION,M),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,M),c.SCALE&&x.fromBufferAttribute(c.SCALE,M),S.setMatrixAt(M,v.compose(p,m,x));let _=null;for(let M in c)if(M==="_COLOR_0"){let T=c[M];S.instanceColor=new fn(T.array,T.itemSize,T.normalized)}else if(M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"){if(_===null){let b=S.geometry;_=new Gt,_.name=b.name;for(let E in b.attributes)_.setAttribute(E,b.attributes[E]);for(let E in b.morphAttributes)_.morphAttributes[E]=b.morphAttributes[E];b.index!==null&&_.setIndex(b.index),_.morphTargetsRelative=b.morphTargetsRelative;for(let E of b.groups)_.addGroup(E.start,E.count,E.materialIndex);b.boundingBox!==null&&(_.boundingBox=b.boundingBox.clone()),b.boundingSphere!==null&&(_.boundingSphere=b.boundingSphere.clone()),_.drawRange.start=b.drawRange.start,_.drawRange.count=b.drawRange.count,_.userData=Object.assign({},b.userData),S.geometry=_}let T=c[M];_.setAttribute(M,new fn(T.array,T.itemSize,T.normalized))}Zt.prototype.copy.call(S,g),this.parser.assignFinalMaterial(S),h.push(S)}return u.isGroup?(u.clear(),u.add(...h),u):h[0]}))}},rp="glTF",Ha=12,tp={JSON:1313821514,BIN:5130562},hh=class{constructor(e){this.name=Lt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ha),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==rp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Ha,r=new DataView(e,Ha),a=0;for(;a<i;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===tp.JSON){let l=new Uint8Array(e,Ha+a,o);this.content=n.decode(l)}else if(c===tp.BIN){let l=Ha+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},dh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Lt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let u in a){let d=gh[u]||u.toLowerCase();o[d]=a[u]}for(let u in e.attributes){let d=gh[u]||u.toLowerCase();if(a[u]!==void 0){let f=n.accessors[e.attributes[u]],h=Gr[f.componentType];l[d]=h.name,c[d]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(d,f){i.decodeDracoFile(u,function(h){for(let g in h.attributes){let v=h.attributes[g],p=c[g];p!==void 0&&(v.normalized=p)}d(h)},o,l,Bn,f)})})}},fh=class{constructor(){this.name=Lt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},ph=class{constructor(){this.name=Lt.KHR_MESH_QUANTIZATION}},tl=class extends Pi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,u=i-t,d=(n-t)/u,f=d*d,h=f*d,g=e*l,v=g-l,p=-2*h+3*f,m=h-f,x=1-p,S=m-f+d;for(let _=0;_!==o;_++){let M=a[v+_+o],T=a[v+_+c]*u,b=a[g+_+o],E=a[g+_]*u;r[_]=x*M+S*T+p*b+m*E}return r}},Lv=new Ht,mh=class extends tl{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return Lv.fromArray(r).normalize().toArray(r),r}},di={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Gr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},np={9728:an,9729:sn,9984:Zo,9985:Fr,9986:Ys,9987:Ln},ip={33071:ai,33648:br,10497:vi},Wu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},gh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ss={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Dv={CUBICSPLINE:void 0,LINEAR:Os,STEP:Us},qu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Fv(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Nt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Di})),s.DefaultMaterial}function tr(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ui(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Nv(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let d=e[l];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(i=!0),d.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],o=[],c=[];for(let l=0,u=e.length;l<u;l++){let d=e[l];if(n){let f=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):s.attributes.position;a.push(f)}if(i){let f=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):s.attributes.normal;o.push(f)}if(r){let f=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):s.attributes.color;c.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let u=l[0],d=l[1],f=l[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=d),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function Uv(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Ov(s){let e,t=s.extensions&&s.extensions[Lt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Xu(t.attributes):e=s.indices+":"+Xu(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Xu(s.targets[n]);return e}function Xu(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function xh(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Bv(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var kv=new tt,bh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Iv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?(this.textureLoader=new Ea(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Aa(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Pr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return tr(r,o,i),Ui(o,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,u]of a.children.entries())r(u,o.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Lt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(ts.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=Wu[i.type],o=Gr[i.componentType],c=i.normalized===!0,l=new o(i.count*a);return Promise.resolve(new qt(l,a,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=Wu[i.type],l=Gr[i.componentType],u=l.BYTES_PER_ELEMENT,d=u*c,f=i.byteOffset||0,h=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,v,p;if(h&&h!==d){let m=Math.floor(f/h),x="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count,S=t.cache.get(x);S||(v=new l(o,m*h,i.count*h/u),S=new Sr(v,h/u),t.cache.add(x,S)),p=new wr(S,c,f%h/u,g)}else o===null?v=new l(i.count*c):v=new l(o,f,i.count*c),p=new qt(v,c,g);if(i.sparse!==void 0){let m=Wu.SCALAR,x=Gr[i.sparse.indices.componentType],S=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,M=new x(a[1],S,i.sparse.count*m),T=new l(a[2],_,i.sparse.count*c);o!==null&&(p=new qt(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let b=0,E=M.length;b<E;b++){let N=M[b];if(p.setX(N,T[b*c]),c>=2&&p.setY(N,T[b*c+1]),c>=3&&p.setZ(N,T[b*c+2]),c>=4&&p.setW(N,T[b*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let i=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return u.magFilter=np[f.magFilter]||sn,u.minFilter=np[f.minFilter]||Ln,u.wrapS=ip[f.wrapS]||vi,u.wrapT=ip[f.wrapT]||vi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==an&&u.minFilter!==sn,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let a=i.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(h,g){t.parse(f,h,g)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(f){l=!0;let h=new Blob([f],{type:a.mimeType});return c=o.createObjectURL(h),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(c).then(function(f){return new Promise(function(h,g){let v=h;t.isImageBitmapLoader===!0&&(v=function(p){let m=new on(p);m.needsUpdate=!0,h(m)}),t.load(ts.resolveURL(f,r.path),v,void 0,g)})})}let d=u.then(function(f){return l===!0&&o.revokeObjectURL(c),Ui(f,a),f.userData.mimeType=a.mimeType||Bv(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=d,d}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Lt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Lt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[Lt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Rr,kn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Ar,kn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Nt}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[Lt.KHR_MATERIALS_UNLIT]){let d=i[Lt.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),l.push(d.extendParams(o,r,t))}else{let d=r.pbrMetallicRoughness||{};if(o.color=new Ze(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){let f=d.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],Bn),o.opacity=f[3]}d.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",d.baseColorTexture,Qt)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Kt);let u=r.alphaMode||qu.OPAQUE;if(u===qu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===qu.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Ri&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new it(1,1),r.normalTexture.scale!==void 0)){let d=r.normalTexture.scale;o.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&a!==Ri&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Ri){let d=r.emissiveFactor;o.emissive=new Ze().setRGB(d[0],d[1],d[2],Bn)}return r.emissiveTexture!==void 0&&a!==Ri&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Qt)),Promise.all(l).then(function(){let d=new a(o);return r.name&&(d.name=r.name),Ui(d,r),t.associations.set(d,{materials:e}),r.extensions&&tr(i,d,r),d})}createUniqueName(e){let t=Wt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[Lt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return sp(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],u=Ov(l),d=i[u];if(d)a.push(d.promise);else{let f;l.extensions&&l.extensions[Lt.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=sp(new Gt,l,t),l.mode===di.TRIANGLE_STRIP?f=f.then(h=>Hu(h,Na)):l.mode===di.TRIANGLE_FAN&&(f=f.then(h=>Hu(h,Ur))),i[u]={primitive:l,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let u=a[c].material===void 0?Fv(this.cache):this.getDependency("material",a[c].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],d=[];for(let h=0,g=u.length;h<g;h++){let v=u[h],p=a[h],m,x=l[h];if(p.mode===di.TRIANGLES||p.mode===di.TRIANGLE_STRIP||p.mode===di.TRIANGLE_FAN||p.mode===void 0){let S=r.isSkinnedMesh===!0,_=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");S&&_===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=S&&_?new da(v,x):new xt(v,x),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(p.mode===di.LINES)m=new pa(v,x);else if(p.mode===di.LINE_STRIP)m=new zs(v,x);else if(p.mode===di.LINE_LOOP)m=new ma(v,x);else if(p.mode===di.POINTS)m=new ga(v,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&Uv(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Ui(m,r),p.extensions&&tr(i,m,p),t.assignFinalMaterial(m),d.push(m)}for(let h=0,g=d.length;h<g;h++)t.associations.set(d[h],{meshes:e,primitives:h});if(d.length===1)return r.extensions&&tr(i,d[0],r),d[0];let f=new Rt;r.extensions&&tr(i,f,r),t.associations.set(f,{meshes:e});for(let h=0,g=d.length;h<g;h++)f.add(d[h]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new tn(Or.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new In(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ui(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,o=[],c=[];for(let l=0,u=a.length;l<u;l++){let d=a[l];if(d){o.push(d);let f=new tt;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new fa(o,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],c=[],l=[],u=[];for(let d=0,f=i.channels.length;d<f;d++){let h=i.channels[d],g=i.samplers[h.sampler],v=h.target,p=v.node,m=i.parameters!==void 0?i.parameters[g.input]:g.input,x=i.parameters!==void 0?i.parameters[g.output]:g.output;v.node!==void 0&&(a.push(this.getDependency("node",p)),o.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",x)),l.push(g),u.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(d){let f=d[0],h=d[1],g=d[2],v=d[3],p=d[4],m=[];for(let S=0,_=f.length;S<_;S++){let M=f[S],T=h[S],b=g[S],E=v[S],N=p[S];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let P=n._createAnimationTracks(M,T,b,E,N);if(P)for(let C=0;C<P.length;C++)m.push(P[C])}let x=new Ws(r,void 0,m);return Ui(x,i),x})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=i.weights.length;c<l;c++)o.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let l=0,u=o.length;l<u;l++)a.push(n.getDependency("node",o[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let u=l[0],d=l[1],f=l[2];f!==null&&u.traverse(function(h){h.isSkinnedMesh&&h.bind(f,kv)});for(let h=0,g=d.length;h<g;h++)u.add(d[h]);if(u.userData.pivot!==void 0&&d.length>0){let h=u.userData.pivot,g=d[0];u.pivot=new U().fromArray(h),u.position.x-=h[0],u.position.y-=h[1],u.position.z-=h[2],g.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let u;if(r.isBone===!0?u=new Er:l.length>1?u=new Rt:l.length===1?u=l[0]:u=new Zt,u!==l[0])for(let d=0,f=l.length;d<f;d++)u.add(l[d]);if(r.name&&(u.userData.name=r.name,u.name=a),Ui(u,r),r.extensions&&tr(n,u,r),r.matrix!==void 0){let d=new tt;d.fromArray(r.matrix),u.applyMatrix4(d)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let d=i.associations.get(u);i.associations.set(u,{...d})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Rt;n.name&&(r.name=i.createUniqueName(n.name)),Ui(r,n),n.extensions&&tr(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(i.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let u=0,d=c.length;u<d;u++){let f=c[u];f.parent!==null?r.add($c(f)):r.add(f)}let l=u=>{let d=new Map;for(let[f,h]of i.associations)(f instanceof kn||f instanceof on)&&d.set(f,h);return u.traverse(f=>{let h=i.associations.get(f);h!=null&&d.set(f,h)}),d};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let a=[],o=e.name?e.name:e.uuid,c=[];function l(h){h.morphTargetInfluences&&c.push(h.name?h.name:h.uuid)}Ss[r.path]===Ss.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let u;switch(Ss[r.path]){case Ss.weights:u=Zi;break;case Ss.rotation:u=$i;break;case Ss.translation:case Ss.scale:u=xs;break;default:n.itemSize===1?u=Zi:u=xs;break}let d=i.interpolation!==void 0?Dv[i.interpolation]:Os,f=this._getArrayFromAccessor(n);for(let h=0,g=c.length;h<g;h++){let v=new u(c[h]+"."+Ss[r.path],t.array,f,d);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),a.push(v)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=xh(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof $i?mh:tl;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function zv(s,e,t){let n=e.attributes,i=new Yn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new U(c[0],c[1],c[2]),new U(l[0],l[1],l[2])),o.normalized){let u=xh(Gr[o.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new U,c=new U;for(let l=0,u=r.length;l<u;l++){let d=r[l];if(d.POSITION!==void 0){let f=t.json.accessors[d.POSITION],h=f.min,g=f.max;if(h!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(h[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(h[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(h[2]),Math.abs(g[2]))),f.normalized){let v=xh(Gr[f.componentType]);c.multiplyScalar(v)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;let a=new cn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function sp(s,e,t){let n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){s.setAttribute(o,c)})}for(let a in n){let o=gh[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return It.workingColorSpace!==Bn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${It.workingColorSpace}" not supported.`),Ui(s,e),zv(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Nv(s,e.targets,t):s})}var Vr=(function(){var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?o(e):o(s),r,a=WebAssembly.instantiate(i,{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function o(m){for(var x=new Uint8Array(m.length),S=0;S<m.length;++S){var _=m.charCodeAt(S);x[S]=_>96?_-97:_>64?_-39:_+4}for(var M=0,S=0;S<m.length;++S)x[M++]=x[S]<60?n[x[S]]:(x[S]-60)*64+x[++S];return x.buffer.slice(0,M)}function c(m,x,S,_,M,T,b){var E=m.exports.sbrk,N=_+3&-4,P=E(N*M),C=E(T.length),R=new Uint8Array(m.exports.memory.buffer);R.set(T,C);var O=x(P,_,M,C,T.length);if(O==0&&b&&b(P,N,M),S.set(R.subarray(P,P+_*M)),E(P-E(0)),O!=0)throw new Error("Malformed buffer data: "+O)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],f=0;function h(m){var x={object:new Worker(m),pending:0,requests:{}};return x.object.onmessage=function(S){var _=S.data;x.pending-=_.count,x.requests[_.id][_.action](_.value),delete x.requests[_.id]},x}function g(m){for(var x="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+p.name+";"+c.toString()+p.toString(),S=new Blob([x],{type:"text/javascript"}),_=URL.createObjectURL(S),M=d.length;M<m;++M)d[M]=h(_);for(var M=m;M<d.length;++M)d[M].object.postMessage({});d.length=m,URL.revokeObjectURL(_)}function v(m,x,S,_,M){for(var T=d[0],b=1;b<d.length;++b)d[b].pending<T.pending&&(T=d[b]);return new Promise(function(E,N){var P=new Uint8Array(S),C=++f;T.pending+=m,T.requests[C]={resolve:E,reject:N},T.object.postMessage({id:C,count:m,size:x,source:P,mode:_,filter:M},[P.buffer])})}function p(m){var x=m.data;self.ready.then(function(S){if(!x.id)return self.close();try{var _=new Uint8Array(x.count*x.size);c(S,S.exports[x.mode],_,x.count,x.size,x.source,S.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:_},[_.buffer])}catch(M){self.postMessage({id:x.id,count:x.count,action:"reject",value:M})}})}return{ready:a,supported:!0,useWorkers:function(m){g(m)},decodeVertexBuffer:function(m,x,S,_,M){c(r,r.exports.meshopt_decodeVertexBuffer,m,x,S,_,r.exports[l[M]])},decodeIndexBuffer:function(m,x,S,_){c(r,r.exports.meshopt_decodeIndexBuffer,m,x,S,_)},decodeIndexSequence:function(m,x,S,_){c(r,r.exports.meshopt_decodeIndexSequence,m,x,S,_)},decodeGltfBuffer:function(m,x,S,_,M,T){c(r,r.exports[u[M]],m,x,S,_,r.exports[l[T]])},decodeGltfBufferAsync:function(m,x,S,_,M){return d.length>0?v(m,x,S,u[_],l[M]):a.then(function(){var T=new Uint8Array(m*x);return c(r,r.exports[u[_]],T,m,x,S,r.exports[l[M]]),T})}}})();async function vh(s,e,t=4){for(let n=1;;n++)try{let i=await fetch(s,e);if(!i.ok)throw new Error(`${i.status} ${s}`);return await i.arrayBuffer()}catch(i){if(n===t)throw i;await new Promise(r=>setTimeout(r,350*n*n))}}async function nl(s){let e=new Uint8Array(await vh(s));return e[0]===31&&e[1]===139?new Uint8Array(await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()):e}async function _h(s){await Vr.ready;let e=new DataView(s.buffer).getUint32(0,!0),t=JSON.parse(new TextDecoder().decode(s.subarray(4,4+e))),n=4+e,i={},r=([o,c])=>s.subarray(n+o,n+o+c),a=(o,c,l,u)=>{let d=new Uint8Array(l*u);return Vr.decodeVertexBuffer(d,l,u,r(c)),new o(d.buffer)};for(let o in t){let{s:c,o:l,e:u,p:d}=t[o],f=c*65535,h=new tt().makeScale(f,f,f).setPosition(...l);i[o]=d.map(g=>{let v=g.n,p=a(Uint16Array,g.v,v,8),m=new Gt,x;if(g.c){let M=new Uint8Array(v*2);for(let T=0;T<v;T++)M[T*2]=p[T*4+3]&255,M[T*2+1]=p[T*4+3]>>8;m.setAttribute("aWin",new qt(M,2,!0))}if(g.u)x=a(Float32Array,g.u,v,8);else{x=new Float32Array(v*2);for(let M=0;M<v;M++){let T=p[M*4]*c+l[0],b=p[M*4+1]*c+l[1],E=p[M*4+2]*c+l[2],N=p[M*4+3];x[M*2]=N?T:-E,x[M*2+1]=N===2?1+E:1-b}}m.setAttribute("position",new qt(p,4,!0)),m.setAttribute("normal",new qt(a(Int8Array,g.k,v,4),4,!0)),m.setAttribute("uv",new qt(x,2));let S=v>65535,_=g.i.map(([M,...T])=>{let b=new Uint8Array(M*(S?4:2));return M&&Vr.decodeIndexBuffer(b,M,S?4:2,r(T)),new qt(new(S?Uint32Array:Uint16Array)(b.buffer),1)});return m.setIndex(_[0]),{geometry:m,matrix:h,material:g.m,levels:_}}),i[o].errors=[0,...u]}return i}function Ga(s,e,t,n,i){let r=new U,a=-1,o=0,c=()=>{if(a!==i.frame){a=i.frame,o=1/0;for(let u of e)o=Math.min(o,r.copy(u).distanceToSquared(i.eye));o=Math.max(.5,Math.sqrt(o)-t)}return o},l=u=>{let d=c();for(let f=n.length-1;f>0;f--)if(n[f]*i.focal*u/d<i.px)return f;return 0};for(let[u,d]of s){let f=h=>{u.geometry.index=d[Math.min(h,d.length-1)]};u.onBeforeRender=(h,g,v)=>f(l(v===i.mirror?i.mirrorScale:1)),u.onBeforeShadow=()=>f(c()<60?1:2)}}var Oi={x0:405,w:13.2,n:12},Va=4,il=3,fi={state:new Float32Array(4),porch:new Float32Array((Oi.n*Va+1)*4),foco:new Float32Array(il*12)},Wr="float townOn( float x, float lit ){ float a = .12 + .36 * clamp( ( x - 400. ) / 170., 0., 1. ) + .09 * fract( x * .1373 ); return smoothstep( a, a + .22, lit ); }",Si=s=>Number(s).toFixed(3),ap=`uniform vec4 uTown; uniform vec4 uPorch[ ${Oi.n*Va+1} ]; uniform vec4 uFoco[ ${il*3} ]; ${Wr}
  vec4 focus( vec3 p, int i ){ vec4 a = uFoco[ i * 3 ], b = uFoco[ i * 3 + 1 ]; if( a.w <= 0. ) return vec4( 0. ); vec3 L = a.xyz - p; float d = length( L ), w = clamp( 1. - pow( d / 80., 4. ), 0., 1. ); L /= d; return vec4( L, a.w * smoothstep( b.w, uFoco[ i * 3 + 2 ].w, -dot( L, b.xyz ) ) * w * w * pow( max( d, .5 ), -1.8 ) ); }
  bool inTown( vec3 p ){ return uTown.x > .02 && p.x > 326. && p.x < 625. && p.z > -96. && p.z < 46.; }
  vec4 streetLamp( vec3 p, int i ){ float k = floor( ( p.x - ${Si(Vn.x0)} ) / ${Si(Vn.step)} ) + float( i ); if( k < 0. || k > ${Si(Vn.n-1)} || k == ${Si(Vn.skip)} ) return vec4( 0. ); float x = ${Si(Vn.x0)} + k * ${Si(Vn.step)}; vec3 L = vec3( x, ${Si(Vn.y)}, ${Si(Vn.z)} ) - p; float d2 = dot( L, L ), w = clamp( 1. - d2 / 1100., 0., 1. ); L /= sqrt( d2 ); return vec4( L, townOn( x, uTown.x ) * uTown.y * smoothstep( .0, .42, L.y ) * w * w / ( d2 + 2. ) ); }
  vec4 porchLamp( vec3 p, int i ){ int k; if( i == 2 ) k = ${Oi.n*Va}; else { int r = p.z > -21.3 ? 0 : p.z > -41.5 ? 1 : p.z > -64. ? 2 : 3, c = int( floor( ( p.x - ${Si(Oi.x0+1)} ) / ${Si(Oi.w)} ) ) + i; if( c < 0 || c > ${Oi.n-1} ) return vec4( 0. ); k = r * ${Oi.n} + c; } vec4 q = uPorch[ k ]; if( q.w < .5 ) return vec4( 0. ); vec3 L = vec3( q.x, ${Si(Xe+2.5)}, q.y ) - p; float d2 = dot( L, L ), w = clamp( 1. - d2 / 90., 0., 1. ); L /= sqrt( d2 ); return vec4( L, townOn( q.z + 4., uTown.x ) * uTown.z * w * w / ( d2 + .7 ) ); }
  const vec3 LAMP = vec3( 1., .76, .50 ), PORCH = vec3( 1., .66, .36 );`,op=ap+` vec3 townLight( vec3 p ){ vec3 c = vec3( 0. ); if( uTown.w > .5 ) for( int i = 0; i < ${il}; i ++ ) c += uFoco[ i * 3 + 2 ].rgb * focus( p, i ).w * .6; if( ! inTown( p ) ) return c; for( int i = 0; i < 2; i ++ ) c += LAMP * streetLamp( p, i ).w; for( int i = 0; i < 2; i ++ ) c += PORCH * porchLamp( p, i ).w; return c; }`,sl={uTown:{value:fi.state},uPorch:{value:fi.porch},uFoco:{value:fi.foco}};Object.assign(ei.physical.uniforms,sl);Object.assign(ei.standard.uniforms,sl);St.lights_physical_pars_fragment+=`
`+ap;{let s=St.lights_fragment_begin,e=s.indexOf("#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )"),t=s.indexOf("RE_Direct( directLight,",e);e>0&&t>0&&(St.lights_fragment_begin=s.slice(0,t)+"if ( directLight.visible ) "+s.slice(t))}St.lights_fragment_end=`
  #ifdef RE_Direct
  { vec3 wp = cameraPosition + ( vec4( - vViewPosition, 0. ) * viewMatrix ).xyz; bool near = inTown( wp ); if( near || uTown.w > .5 ) for( int i = 0; i < ${5+il}; i ++ ){ vec4 q = i > 4 ? focus( wp, i - 5 ) : ! near ? vec4( 0. ) : i < 2 ? streetLamp( wp, i ) : porchLamp( wp, i - 2 ); if( q.w < .0004 ) continue;
      directLight.color = ( i > 4 ? uFoco[ ( i - 5 ) * 3 + 2 ].rgb : i < 2 ? LAMP : PORCH ) * q.w; directLight.direction = normalize( ( viewMatrix * vec4( q.xyz, 0. ) ).xyz ); directLight.visible = true; RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight ); } }
  #endif
`+St.lights_fragment_end;var $t={w:0,h:0,dpr:1,vw:1,vh:1,phone:!1,hover:!1,mx:.5,my:.5,rects:{}},rl=(s,e)=>typeof OffscreenCanvas>"u"?Object.assign(document.createElement("canvas"),{width:s,height:e}):new OffscreenCanvas(s,e),cp=async()=>{try{if(typeof document<"u")await document.fonts.load("600 40px Saira");else{let s=new FontFace("Saira",`url(${new URL("../fonts/saira.woff2",import.meta.url)})`,{weight:"300 800",stretch:"50% 125%"});self.fonts.add(s),await s.load()}}catch{}};var Wa=new URL("../3d/",import.meta.url).href,as=s=>(s.catch(()=>{}),s),lp=as(nl(Wa+"kit-1.bin")),up=as(nl(Wa+"obreros.bin"));function hp(s,e,t=()=>{}){let n=0,i=[],r=()=>{for(;n<4&&i.length;)n++,i.shift()().finally(()=>{n--,r()})},a=P=>new Promise((C,R)=>{i.push(()=>o(P).then(C,R)),r()}),o=P=>createImageBitmap(new Blob([P],{type:"image/avif"}),{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"}),c=new Qc().setMeshoptDecoder(Vr),l=Math.min(e.lite?4:8,s.capabilities.getMaxAnisotropy()),u=e.lite?"m/":"tex/",d={},f=[],h=[],g=0,v=0,p=(P,C)=>as(vh(P,C).then(R=>{let O=4+new DataView(R).getUint32(0,!0),I=JSON.parse(new TextDecoder().decode(new Uint8Array(R,4,O-4)));return H=>{if(!I[H])throw new Error("falta "+H);return new Uint8Array(R,O+I[H][0],I[H][1])}})),m=p(Wa+u+"tex-1.bin"),x=P=>(v++,P.then(C=>(t(++g/v),C))),S=(P,C,R=!0)=>{let O=d[P]=new on,I=/^(zinc|teja|asfalto|acera)_/.test(P);C&&(O.colorSpace=Qt),R&&(O.wrapS=O.wrapT=vi),O.anisotropy=l;let H=(I?M:m).then(W=>a(W(P))).then(W=>{O.image=W,O.needsUpdate=!0});I?h.push(H):f.push(x(H))},_=Promise.all([lp,up,m]),M=as(_.then(()=>p(Wa+u+"tex-2.bin"))),T=as(_.then(()=>nl(Wa+"kit-2.bin")).then(_h)),b=x(lp.then(_h)),E=x(up.then(P=>c.parseAsync(P.buffer,"")));for(let P of["zacate","monte","tierra","grava","concreto","repello","bloque","madera","asfalto","zinc","teja","acera"])for(let C of["d","n","a"])!(C==="a"&&["zacate","monte","tierra","grava"].includes(P))&&!(C==="n"&&P==="monte")&&S(P+"_"+C,C==="d");for(let P of["pintura_a","pintura_n","acero_a","ruido"])S(P,!1);S("acero_d",!0);for(let P of["jacaranda","arbol","mango","laurel","guanacaste","ocote"])S("p_"+P,!0,!1),S("p_"+P+"_n",!1,!1);S("p_follaje",!0,!1),S("corteza_d",!0),S("corteza_n",!1),S("nubes",!1,!1);let N=Promise.all(h);return{T:d,font:cp(),kit:as(b),kit2:T,men:as(E),early:as(Promise.all(f)),late:as(N)}}async function yh(s,e,t){let n=performance.now();for(let i in e)!e[i].image||e[i].userData.up||(e[i].userData.up=!0,s.initTexture(e[i]),performance.now()-n>9&&(await t(),n=performance.now()))}var dp=s=>{for(let e in s)s[e].source.data?.close?.()};function fp(s,e){let t=(h,g)=>{let v=h.clone();return v.repeat.set(1/g,1/g),v},n={},i=(h,g)=>n[h]=new Nt(g),r=(h,g,v,p={})=>{let m=t(s[g+"_a"],v);return i(h,{map:t(s[g+"_d"],v),normalMap:t(s[g+"_n"],v),roughnessMap:m,aoMap:m,roughness:1,metalness:0,...p})},a=t(s.pintura_a,1.6),o=t(s.pintura_n,.5),c=(h,g,v=.55,p={})=>i(h,{color:g,roughness:v*1.7,roughnessMap:a,normalMap:o,normalScale:new it(.12,.12),...p}),l=(h,g,v,p=0,m={})=>i(h,{color:g,roughness:v,metalness:p,...m});i("corteza",{map:s.corteza_d,normalMap:s.corteza_n,roughness:.95,color:new Ze(1.3,1.12,.95)}),i("follaje",{map:s.p_follaje,alphaTest:.42,alphaToCoverage:!0,side:Kt,roughness:.72,envMapIntensity:.7,color:new Ze(2.1,2.2,1.75)}),n.follaje.onBeforeCompile=h=>{Object.assign(h.uniforms,{uT:e.t,uSunW:e.sunDir,uSunC:e.sunCol}),h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aWin; varying vec2 vC; varying vec3 vWn; uniform float uT; uniform vec3 uSunW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vC = aWin; vWn = normal;
      #ifdef USE_INSTANCING
      vWn = normalize( mat3( instanceMatrix ) * normal ); { float a = uT * 1.5 + aWin.y * 6.28 + instanceMatrix[3].x; transformed += vec3( sin( a ), sin( a * 1.7 ) * .5, cos( a * .8 ) ) * .035 * uv.y / length( instanceMatrix[0].xyz ); }
      #endif`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
worldPosition.xyz += uSunW * 2.2;`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vC; varying vec3 vWn; uniform vec3 uSunW, uSunC;`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb *= mix( vec3( .84, .95, .9 ), vec3( 1.18, 1.06, .82 ), vC.y );`).replace("#include <normal_fragment_begin>","vec3 normal = normalize( vNormal ); vec3 nonPerturbedNormal = normal;").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
{ float back = max( dot( -normalize( vWn ), uSunW ), 0. ); reflectedLight.directDiffuse *= .5 + .5 * vC.x; reflectedLight.directDiffuse += diffuseColor.rgb * uSunC * ( .4 + .6 * vC.x ) * ( .07 + .15 * back ); reflectedLight.indirectDiffuse *= .85 + .45 * vC.x; }`)},i("carro",{color:"#ffffff",roughness:.24,metalness:.15,envMapIntensity:1.25}),i("acero",{color:"#c3c9cd",map:t(s.acero_d,.34),roughnessMap:t(s.acero_a,.34),roughness:1,metalness:.78}),c("pintura","#9ea8ab",.52),c("blanco","#e4e7e8",.45),c("amarillo","#e09a10",.4),c("azul","#0b1e66",.4),c("naranja","#c8401a",.5),c("cartel","#e8ebee",.6),l("negro","#15171b",.55,.15),l("goma","#141416",.88),l("cromo","#dfe3e6",.16,1),l("plastico","#23272d",.5),l("polimero","#77858f",.5),l("ceramica","#4a2015",.14,0,{envMapIntensity:1.3}),l("cobre","#b8693c",.38,.95),l("rojo","#a50e0e",.3),l("varilla","#6b3a22",.75,.5),l("vidrio","#0a0f14",.08),l("cortina","#d8cfb8",.9),r("concreto","concreto",2.6,{color:new Ze(1.5,1.47,1.4)}),r("bloque","bloque",1.2,{color:"#cfcac0"}),r("repello","repello",2.4,{color:"#ffffff",normalScale:new it(.8,.8)}),r("teja","teja",2.1),r("madera","madera",1.4,{color:"#e2c4a0"}),r("zinc","zinc",1.5,{metalness:.55,color:"#dfe5ea"}),i("tierra",{map:t(s.tierra_d,2.4),normalMap:t(s.tierra_n,2.4),roughness:.96}),i("aislador",{color:"#5f8f86",roughness:.08,metalness:.05,envMapIntensity:1.6}),l("aluminio","#c4cacf",.36,.88,{envMapIntensity:1.15}),l("luz","#fff4dd",.4,0,{emissive:"#ffd9a0",emissiveIntensity:0}),n.luz.onBeforeCompile=h=>{h.uniforms.uLit=e.lit,h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
varying float vOn; uniform float uLit; `+Wr).replace("#include <begin_vertex>",`#include <begin_vertex>
      vOn = smoothstep( .3, .5, uLit );
      #ifdef USE_INSTANCING
      vOn = townOn( instanceMatrix[3].x, uLit );
      #endif`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
varying float vOn;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance *= vOn;`)},n.cristal=new Sn({color:"#dfeaf5",roughness:.03,metalness:0,transparent:!0,opacity:.2,envMapIntensity:2.4,clearcoat:1,clearcoatRoughness:.03,depthWrite:!1});let u=(h,g,v)=>{let p=rl(h,g);v(p.getContext("2d"));let m=new Hs(p);return m.flipY=!1,m.anisotropy=8,m.colorSpace=Qt,m},d="M36 0H11C5 0 0 4 0 8V24H36V18H8.200V15.600H36V9H8.200C8.400 7.600 10.500 6.200 14 6.200H36ZM37.300 9H39.500C45 9 48 11.600 51 14.900V9H55V21H51C47.500 17.800 45 14.200 41 13.900V21H37.300ZM74.700 9H62.500C59.200 9 57 11.500 57 14V21H74.700V18H61V16.300H74.700V14H61.300C61.600 12.800 62.600 12 64 12H74.700ZM76.900 9H94.600V13C94.600 16 93 17.900 90.300 17.900L92.900 21H88.300L85.800 17.900H81.900V15H89C90.200 15 90.700 14.200 90.700 13.300V12H80.500V21H76.900ZM114 9H102C98.500 9 96 11.200 96 14V21H114V14H110V18H100.300V15C100.300 13 101.500 12 103.500 12H114ZM116 9H119.800V12C119.800 13.300 120.600 13.900 122 13.900H127.500C129 13.900 130 13.300 130 12V9H133.800V13.500C133.800 15.400 132.300 16.900 130 16.900H126.700V21H123V16.900H120C117.500 16.900 116 15.300 116 13.500ZM123 7.800H126V11H123Z";n.logo=new Nt({map:u(1024,192,h=>{h.scale(1024/133.8,192/24),h.fillStyle="#0b1e66",h.fill(new Path2D(d))}),transparent:!0,roughness:.5,polygonOffset:!0,polygonOffsetFactor:-2,depthWrite:!1}),n.logoB=n.logo.clone(),n.logoB.map=u(1024,192,h=>{h.scale(1024/133.8,192/24),h.fillStyle="#ffffff",h.fill(new Path2D(d))});let f=u(256,256,h=>{h.strokeStyle="#c9ced2",h.lineWidth=9;for(let g=-4;g<8;g++)h.beginPath(),h.moveTo(g*64,0),h.lineTo(g*64+256,256),h.moveTo(g*64+256,0),h.lineTo(g*64,256),h.stroke()});return f.wrapS=f.wrapT=vi,f.repeat.set(.5,.5),n.parabrisas=new Nt({color:"#0b1217",roughness:.05,metalness:0,envMapIntensity:1.7}),n.aviso=new Nt({roughness:.5,map:u(768,560,h=>{h.fillStyle="#f2b90c",h.fillRect(0,0,768,560),h.strokeStyle="#14161a",h.lineWidth=16,h.strokeRect(20,20,728,520),h.fillStyle="#14161a",h.beginPath(),h.moveTo(384,60),h.lineTo(560,340),h.lineTo(208,340),h.closePath(),h.fill(),h.fillStyle="#f2b90c",h.beginPath(),h.moveTo(384,104),h.lineTo(524,320),h.lineTo(244,320),h.closePath(),h.fill(),h.fillStyle="#14161a",h.beginPath(),h.moveTo(400,150),h.lineTo(344,236),h.lineTo(380,236),h.lineTo(362,306),h.lineTo(424,214),h.lineTo(388,214),h.closePath(),h.fill(),h.textAlign="center",h.font="700 74px Saira, sans-serif",h.fillText("PELIGRO",384,430),h.font="600 42px Saira, sans-serif",h.fillText("RIESGO EL\xC9CTRICO",384,492)})}),n.rotulo=new Nt({roughness:.5,transparent:!0,polygonOffset:!0,polygonOffsetFactor:-2,map:u(768,100,h=>{h.fillStyle="#ffffff",h.textAlign="center",h.font="700 74px Saira, sans-serif",h.fillText("PULPER\xCDA",384,78)})}),n.placa=new Nt({roughness:.4,metalness:.3,map:u(512,300,h=>{h.fillStyle="#d6dade",h.fillRect(0,0,512,300),h.strokeStyle="#0b1e66",h.lineWidth=8,h.strokeRect(12,12,488,276),h.fillStyle="#0b1e66",h.font="700 44px Saira, sans-serif",h.fillText("SERVICIO 240 V",36,78),h.font="500 34px Saira, sans-serif",h.fillText("Monof\xE1sico, 3 hilos",36,132),h.fillText("200 A, NEMA 3R",36,180),h.fillText("N.\xBA 9724-0293",36,236)})}),n.malla=new Nt({map:f,transparent:!0,side:Kt,roughness:.5,metalness:.6,depthWrite:!1}),n.ventana=new Nt({color:"#0a1016",roughness:.07,metalness:0,envMapIntensity:1.5}),n.ventana.onBeforeCompile=h=>{h.uniforms.uLit=e.lit,h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aWin; varying vec2 vWin; varying vec2 vU; varying float vOn; uniform float uLit; `+Wr).replace("#include <begin_vertex>",`#include <begin_vertex>
      vU = uv; vWin = aWin; vOn = 0.;
      #ifdef USE_INSTANCING
      { float h = fract( sin( dot( instanceMatrix[3].xz, vec2( 12.7, 41.3 ) ) ) * 4375.5 ); vWin.x = fract( aWin.x + h ); vWin.y = fract( aWin.y + h * 1.7 ); vOn = townOn( instanceMatrix[3].x, uLit - vWin.x * .16 ); }      // cada casa enciende sus cuartos uno tras otro
      #endif`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vWin; varying vec2 vU; varying float vOn;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      { float on = vOn * step( vWin.x, .66 ), gap = .12 + vWin.y * .5, x = abs( vU.x - .5 ) * 2.; float fold = .72 + .28 * sin( vU.x * 74. + vWin.y * 9. ), cur = smoothstep( gap, gap + .04, x );
        vec3 warm = mix( vec3( 1., .47, .14 ), vec3( 1., .66, .32 ), vWin.y ); warm = mix( warm, vec3( .62, .78, 1. ), step( .9, vWin.y ) ); float lamp = .45 + .9 * exp( -length( vec2( ( vU.x - .5 ) * 1.4, vU.y - .92 ) ) * 2.6 ); vec3 room = warm * lamp * ( .5 + .5 * step( .34, vU.y + .1 * sin( vU.x * 9. + vWin.y * 20. ) ) );
        totalEmissiveRadiance += mix( room * 1.5, warm * fold * lamp * .95, cur ) * on * 1.05; diffuseColor.rgb = mix( diffuseColor.rgb, vec3( .42, .4, .36 ) * fold, cur * .30 ); }`)},n}var Sh="uniform sampler2D tN;",pp="smoothstep( .84, .95, dot( uSunW, vec3( -.8297, .5531, .0790 ) ) )";function mp(s,e){let n=((i,r,a,o,c)=>1-bt(0,c,Math.max(i-s,s-r,a-e,e-o,0)))(562,608,-36,-2,12);for(let i of[66,123,180,237,292])n=Math.max(n,.85*(1-bt(5,15,Math.hypot(s-i,e+5))));if(n=Math.max(n,.9*(1-bt(13,20,Math.abs(s-Ms(e))))*(1-bt(-100,-190,e))),s>596&&s<674&&e>-32&&e<20)for(let i of Gv)n=Math.max(n,.95*(1-bt(2.2,5.5,Math.hypot(s-i.x,e-i.z))));return n=Math.max(n,.8*(1-bt(1.6,3.4,Gu(s,e)))),Math.max(n,.9*(1-bt(11,19,Math.hypot(s-ni.x,e-ni.z))),.5*(1-bt(0,14,Math.abs(e-7.5)-3))*bt(300,330,s)*(1-bt(606,625,s)))}var Mh=(s,e)=>rs(s/52,e/52)-ht(.52,.04,bt(-46,-140,e)),Hv=s=>{let e=ht(604,ni.x+1,s),t=ht(6,ni.z+10,Math.pow(s,1.4))+Math.sin(s*6.3)*6;return G(e,0,t)},Gv=[...Array(21)].map((s,e)=>Hv(e/20)),al=G(-.84,.56,.08).normalize();async function gp(s,e,t,n){let i=new Rt,r,a;{let H=t.low?7.5:t.lite?6:4,W=Math.round(1400/H),V=Math.round(780/H),Q=new Xt(1400,780,W,V).rotateX(-Math.PI/2).translate(680/2,0,-420/2),Y=Q.attributes.position,Z=new Float32Array(Y.count*4);for(let _e=0;_e<Y.count;_e++){_e%9e3===8999&&await n();let De=Y.getX(_e),xe=Y.getZ(_e);Y.setY(_e,Wn(De,xe)),Z[_e*4]=mp(De,xe),Z[_e*4+3]=xe<-34?Math.max(bt(-.1,.1,Mh(De,xe)),bt(26,40,Y.getY(_e))*bt(-100,-130,xe))*bt(-40,-62,xe):0,Z[_e*4+1]=Math.max(1-bt(-1,3,Math.max(Math.abs(De+1)-34,Math.abs(xe+1.5)-23.5)),1-bt(-1,3,Math.max(Math.abs(De-327)-15.5,Math.abs(xe-4)-15.5)),1-bt(9,12,Math.max(Math.abs(De-ni.x),Math.abs(xe-ni.z)))),Z[_e*4+2]=bt(70,190,-xe)}Q.setAttribute("aS",new qt(Z,4)),Q.computeVertexNormals();let $=Y.array,Ee=Q.attributes.normal.array,We=W+1,ne=new Float32Array(Y.count),Ae=al.x,le=al.z,Te=Math.hypot(Ae,le),ge=al.y/Te;await n();for(let _e=0;_e<=V;_e++)for(let De=0;De<=W;De++){let xe=_e*We+De,Et=$[xe*3+1]+1.5,z=1;if(-600+_e*H<-30)for(let re=H*1.5;re<260;re*=1.16){let ie=Math.round(De+Ae/Te*re/H),ce=Math.round(_e+le/Te*re/H);if(ie<0||ce<0||ie>W||ce>V||(z=Math.min(z,1-($[(ce*We+ie)*3+1]-Et-ge*re)/(2+re*.1)),z<=0))break}let F=Ee[xe*3]*Ae+Ee[xe*3+1]*al.y+Ee[xe*3+2]*le;ne[xe]=Yt(z)*bt(-.05,.62,F)}Q.setAttribute("aV",new qt(ne,1));let je=(_e,De,xe,Et,z)=>{let F=Yt((_e- -360)/H,0,W-.001),re=Yt((De- -600)/H,0,V-.001),ie=Math.floor(F),ce=Math.floor(re),fe=F-ie,Ie=re-ce,L=(Be,ve)=>xe[(Be*We+ve)*Et+z];return ht(ht(L(ce,ie),L(ce,ie+1),fe),ht(L(ce+1,ie),L(ce+1,ie+1),fe),Ie)};r=(_e,De)=>je(_e,De,$,3,1),a=(_e,De)=>je(_e,De,ne,1,0);let ot=new Nt({roughness:1,metalness:0});ot.onBeforeCompile=_e=>{Object.assign(_e.uniforms,{gD:{value:s.zacate_d},gN:{value:s.zacate_n},mD:{value:s.monte_d},tD:{value:s.tierra_d},tNn:{value:s.tierra_n},rD:{value:s.grava_d},rN:{value:s.grava_n},tN:{value:s.ruido},uSunW:e.sunDir}),_e.vertexShader=_e.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aS; attribute float aV; varying vec4 vS; varying vec3 vW, vNW; varying float vV;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vS = aS; vW = position; vNW = normal; vV = aV;`),_e.fragmentShader=_e.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vS; varying vec3 vW, vNW; varying float vV; uniform vec3 uSunW; uniform sampler2D gD, gN, mD, tD, tNn, rD, rN; ${Sh} vec3 gBump; float gRough;`).replace("#include <map_fragment>",`{ vec2 p = vW.xz; float far = smoothstep( 30., 190., vViewPosition.z ); vec3 n1 = texture2D( tN, p * .0041 ).rgb, n2 = texture2D( tN, p * .031 ).rgb, n3 = texture2D( tN, p * .19 ).rgb; float br = n2.r * .6 + n3.g * .4 - .5;
          vec3 g = ${t.lite?"texture2D( gD, p * .21 ).rgb":"mix( texture2D( gD, p * .34 ).rgb, texture2D( gD, p * .071 + .3 ).rgb, .35 + .4 * far )"}; float lum = dot( g, vec3( .33 ) ); g = mix( vec3( lum ), g, .55 ) * mix( vec3( .60, .98, .28 ), vec3( 1.02, 1.12, .42 ), smoothstep( .38, .68, n1.g * .6 + n2.b * .4 ) ) * ( .78 + .5 * n2.g );
          vec3 mo = texture2D( mD, p * .021 ).rgb * vec3( .27, .50, .19 ) * ( .55 + .8 * n1.b ); g = mix( g, mo, clamp( vS.z * 1.1 + smoothstep( .72, .5, vNW.y ), 0., 1. ) * .85 );
          float d = smoothstep( .36, .62, vS.x + br * .75 ), r = smoothstep( .42, .56, vS.y + br * .35 ), rock = smoothstep( .70, .56, vNW.y + br * .25 );
          vec3 so = ${t.lite?"texture2D( tD, p * .2 ).rgb":"mix( texture2D( tD, p * .29 ).rgb, texture2D( tD, p * .063 ).rgb, .4 )"} * vec3( 1.12, 1.22, 1.05 ); so = mix( so, so * vec3( .52, .47, .44 ), smoothstep( .7, -.4, vW.y ) ); vec3 gr = ${t.lite?"texture2D( rD, p * .36 ).rgb":"mix( texture2D( rD, p * .42 ).rgb, texture2D( rD, p * .09 ).rgb, .3 )"} * vec3( .86, .87, .88 );
          vec3 c = mix( g, so, max( d, rock * .8 * ( 1. - vS.z ) ) ); c = mix( c, gr, r ); c = mix( c, vec3( .040, .072, .020 ) * ( .6 + .9 * n2.g ), vS.w * .82 ); diffuseColor.rgb = c;
          vec3 a = ${t.lite?"vec3( 0., 0., 1. )":"texture2D( gN, p * .34 ).rgb * 2. - 1."}, b = texture2D( tNn, p * .29 ).rgb * 2. - 1., e = texture2D( rN, p * .42 ).rgb * 2. - 1.; gBump = mix( mix( a, b, d ), e, r ) * ( 1. - far * .7 ); gRough = mix( .95, .86, r ); }`).replace("#include <lights_fragment_end>",`reflectedLight.directDiffuse *= mix( 1., .25 + .75 * vV, ${pp} * smoothstep( 60., 190., vViewPosition.z ) );
#include <lights_fragment_end>`).replace("#include <roughnessmap_fragment>","float roughnessFactor = gRough;").replace("#include <normal_fragment_maps>","normal = normalize( normal + ( viewMatrix * vec4( gBump.x, 0., -gBump.y, 0. ) ).xyz * .95 );")};let Ke=Q.index.array,dt=Math.ceil(W/7);for(let _e=0;_e<W;_e+=dt){let De=Math.min(W,_e+dt),xe=new Uint32Array((De-_e)*V*6),Et=0;for(let ce=0;ce<V;ce++){let fe=(ce*W+_e)*6;xe.set(Ke.subarray?Ke.subarray(fe,fe+(De-_e)*6):Ke.slice(fe,fe+(De-_e)*6),Et),Et+=(De-_e)*6}let z=new Gt;for(let ce in Q.attributes)z.setAttribute(ce,Q.attributes[ce]);z.setIndex(new qt(xe,1));let F=-360+_e*H,re=-360+De*H;z.boundingSphere=new cn(G((F+re)/2,60,-420/2),Math.hypot((re-F)/2,110,780/2));let ie=new xt(z,ot);ie.receiveShadow=!0,ie.castShadow=!t.lite,ie.userData.noMirror=!0,ie.layers.enable(3),i.add(ie)}}{let C=new Xt(130,380,1,1).rotateX(-Math.PI/2).translate(150,Jc,-10),R=new Nt({color:"#16302a",roughness:.05,metalness:0});R.onBeforeCompile=I=>{Object.assign(I.uniforms,e.mirror,{tN:{value:s.ruido},uT:e.t}),I.vertexShader=I.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW = position;`),I.fragmentShader=I.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; uniform float uT, uMirror; uniform sampler2D tMirror; uniform mat4 uMM; ${Sh} vec2 rip( vec2 p ){ vec2 e = vec2( .35, 0. ); float a = 0.; vec2 g = vec2( 0. ); for( int i = 0; i < 2; i ++ ){ float f = i == 0 ? .034 : .11, s = i == 0 ? .9 : .5; vec2 o = vec2( uT * .012, uT * .02 ) * ( i == 0 ? 1. : -1.3 ); float c = texture2D( tN, p * f + o ).g; g += vec2( texture2D( tN, ( p + e.xy ) * f + o ).g - c, texture2D( tN, ( p + e.yx ) * f + o ).g - c ) * s; } return g; }`).replace("#include <normal_fragment_maps>","vec2 rp = rip( vW.xz ); normal = normalize( ( viewMatrix * vec4( -rp.x * .5, 1., -rp.y * .5, 0. ) ).xyz );").replace("#include <opaque_fragment>",`{ vec4 k = uMM * vec4( vW, 1. ); float D = length( vViewPosition ); vec2 u = k.xy / k.w + rp * vec2( .035, .11 ) * clamp( 26. / D, .15, 1. ); vec3 R = textureLod( tMirror, clamp( u, .002, .998 ), .6 ).rgb; vec3 up = normalize( ( viewMatrix * vec4( 0., 1., 0., 0. ) ).xyz ); float F = .22 + .78 * pow( 1. - clamp( dot( up, normalize( vViewPosition ) ), 0., 1. ), 3. ); outgoingLight = mix( outgoingLight, R * vec3( .90, .96, .95 ), F * uMirror ); }
#include <opaque_fragment>`)};let O=new xt(C,R);O.receiveShadow=!0,O.name="agua",e.reflective.push(O),i.add(O)}let o=(C,R,O,I,{shadow:H=!0,cheap:W=!1,sway:V=.02,tint:Q="#ffffff",layer:Y=0,cut:Z=.5,up:$=.45}={})=>{let Ee=I.length;if(!Ee)return;let We=new Li,ne=new Xt(1,1).translate(0,.5,0);We.index=ne.index,We.setAttribute("position",ne.attributes.position),We.setAttribute("uv",ne.attributes.uv),We.setAttribute("normal",ne.attributes.normal);let Ae=new Float32Array(Ee*4),le=new Float32Array(Ee*4);I.forEach(([_e,De,xe,Et,z,F,re],ie)=>{Ae.set([_e,De,xe,R*Et],ie*4),le.set([z,F??1,re??0,xe<-34?a(_e,xe):1],ie*4)}),We.setAttribute("aP",new fn(Ae,4)),We.setAttribute("aR",new fn(le,4)),We.instanceCount=Ee;let Te={uT:e.t,uSunW:e.sunDir,uSunC:e.sunCol,tN:{value:s.ruido},tNor:{value:s[`p_${C}_n`]}},ge=(_e,De)=>_e.replace("#include <common>",`#include <common>
attribute vec4 aP, aR; uniform float uT; uniform vec3 uSunW; varying vec2 vA, vB; varying float vMix, vTone, vHue, vSun; varying vec3 vRi, vFw; varying vec2 vL;`).replace("#include <begin_vertex>",`vec3 F = ${De?"vec3( viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2] )":"cameraPosition - aP.xyz"}; F.y = 0.; F = normalize( F + vec3( 1e-5, 0., 0. ) ); vec3 Ri = normalize( cross( vec3( 0., 1., 0. ), F ) ); vRi = Ri; vFw = F; vL = position.xy; vTone = aR.y; vHue = aR.z; vSun = mix( 1., .22 + .78 * aR.w, ${pp} );
        float w = sin( uT * 1.3 + aP.x * .7 + aP.z * .5 ) * .6 + sin( uT * 2.9 + aP.x * 1.9 ) * .4; vec3 transformed = aP.xyz + Ri * ( position.x + w * ${V.toFixed(3)} * position.y * position.y ) * aP.w + vec3( 0., position.y * aP.w, 0. );
        ${O>1?"float az = mod( ( atan( -F.z, F.x ) - aR.x ) / 1.5707963 + 8., 4. ), k0 = floor( az ), k1 = mod( k0 + 1., 4. ); vMix = smoothstep( .12, .88, az - k0 ); vA = vec2( ( mod( k0, 2. ) + uv.x ) * .5, 1. - ( floor( k0 / 2. ) + 1. - uv.y ) * .5 ); vB = vec2( ( mod( k1, 2. ) + uv.x ) * .5, 1. - ( floor( k1 / 2. ) + 1. - uv.y ) * .5 );":"vMix = 0.; vA = vB = vec2( aR.x > 3.14 ? uv.x : 1. - uv.x, uv.y );"}`),je="float nz = smoothstep( .30, .70, texture2D( tN, vL * vec2( .85, .85 ) + vTone * 7.3 ).g ), sel = smoothstep( nz - .05, nz + .05, vMix * 1.12 - .06 ); vec2 tz = vec2( textureSize( map, 0 ) ), dA = dFdx( vA * tz ), dB = dFdy( vA * tz ); float mp = max( 0., .5 * log2( max( dot( dA, dA ), dot( dB, dB ) ) ) ); vec4 pc = mix( texture2D( map, vA ), texture2D( map, vB ), sel ); pc.a = min( 1., pc.a * ( 1. + .20 * mp ) );",ot=_e=>{_e.castShadow=!0;let De=new Cr({map:s["p_"+C],alphaTest:.5,side:Kt});De.onBeforeCompile=xe=>{Object.assign(xe.uniforms,Te),xe.vertexShader=ge(xe.vertexShader,!0),xe.fragmentShader=xe.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vA, vB, vL; varying float vMix, vTone; uniform sampler2D tN;`).replace("#include <map_fragment>",`${je} diffuseColor *= pc;`)},_e.customDepthMaterial=De};if(W){let _e=new Bt({uniforms:{...Te,...sl,map:{value:s["p_"+C]},uAmb:e.amb,uTint:{value:new Ze(...Q)}},alphaToCoverage:t.msaa>0,vertexShader:ge(`#include <common>
varying vec3 vTown; ${op}
void main(){
#include <begin_vertex>
vTown = townLight( vec3( aP.x, aP.y + position.y * aP.w, aP.z ) ); gl_Position = projectionMatrix * viewMatrix * vec4( transformed, 1. ); }`,!1),fragmentShader:`varying vec2 vA, vB; varying float vMix, vTone, vHue, vSun; varying vec3 vRi, vFw, vTown; varying vec2 vL; uniform sampler2D map, tNor, tN; uniform vec3 uSunW, uSunC, uAmb, uTint;
          void main(){ ${je} vec4 c = pc; float a = clamp( ( c.a - .42 ) / max( fwidth( c.a ), .10 ) + .5, 0., 1. ); if( a < .06 ) discard; vec3 tn = texture2D( tNor, sel < .5 ? vA : vB ).xyz * 2. - 1., n = normalize( vRi * ( tn.x * .75 + vL.x * 1.9 ) + vec3( 0., tn.y * .7 + ( vL.y - .42 ) * 1.7, 0. ) + vFw * ( tn.z * .45 + .12 ) );
            vec3 al = c.rgb * uTint * vTone * mix( vec3( .9, 1.03, .92 ), vec3( 1.14, 1.02, .66 ), vHue ); float d = max( dot( n, uSunW ), 0. ), ao = mix( .30, 1., smoothstep( .12, .80, vL.y ) ) * ( .62 + .38 * tn.z ); d = smoothstep( .02, .95, d ) * mix( .40, 1., ao ) * vSun; gl_FragColor = vec4( al * ( uSunC * ( d * .44 + .012 * vSun ) + uAmb * ao * ( .46 + .30 * n.y ) + uSunC * vSun * ao * .055 * pow( max( dot( -vFw, uSunW ), 0. ), 2. ) + vTown * ao * .30 ), a ); }`});_e.map=s["p_"+C],_e.alphaTest=.5;let De=new xt(We,_e);return De.frustumCulled=!1,De.userData.noMirror=!0,De.layers.enable(3),H&&ot(De),i.add(De),De}let Ke=new Nt({map:s["p_"+C],roughness:.82,metalness:0,alphaTest:Z,alphaToCoverage:t.msaa>0,color:new Ze(...Array.isArray(Q)?Q:[1,1,1]),envMapIntensity:.75});Ke.onBeforeCompile=_e=>{Object.assign(_e.uniforms,Te),_e.vertexShader=ge(_e.vertexShader,!1).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
worldPosition.xyz = vec3( aP.x, aP.y + position.y * aP.w, aP.z ) + uSunW * aP.w * .42;`),_e.fragmentShader=_e.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vA, vB; varying float vMix, vTone, vHue, vSun; varying vec3 vRi, vFw; varying vec2 vL; uniform sampler2D tNor, tN; uniform vec3 uSunW, uSunC; float gAo;`).replace("#include <map_fragment>",`${je} diffuseColor *= pc; diffuseColor.rgb *= vTone * mix( vec3( .9, 1.03, .92 ), vec3( 1.14, 1.02, .66 ), vHue );`).replace("#include <normal_fragment_maps>",`vec3 tn = texture2D( tNor, sel < .5 ? vA : vB ).xyz * 2. - 1.; vec3 nW = normalize( vRi * ( tn.x * .8 + vL.x * 1.3 ) + vec3( 0., tn.y * .8 + ${$.toFixed(2)} * .5 + ( vL.y - .42 ) * 1.1, 0. ) + vFw * ( tn.z * .55 + .1 ) ); gAo = mix( .38, 1., smoothstep( .10, .72, vL.y ) ) * ( .66 + .34 * tn.z ); normal = normalize( ( viewMatrix * vec4( nW, 0. ) ).xyz );`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.directDiffuse += diffuseColor.rgb * uSunC * gAo * ( .035 + .26 * pow( max( dot( -vFw, uSunW ), 0. ), 2. ) ); reflectedLight.indirectDiffuse *= gAo;`)};let dt=new xt(We,Ke);return dt.frustumCulled=!1,dt.receiveShadow=!0,dt.layers.set(Y),H&&ot(dt),i.add(dt),dt},c=(C,[R,O,I])=>{if(!C.length)return;let H=[],W=[],V=[],Q=za(3),Y=C.length;for(let Ae=0;Ae<9;Ae++){let le=Q()*6.28,Te=Q()*.16,ge=Math.cos(le)*Te,je=Math.sin(le)*Te,ot=.55+Q()*.45,Ke=.1+Q()*.34,dt=.01+Q()*.007,_e=Math.cos(le+Q()),De=Math.sin(le+Q()),xe=H.length/3;[[0,1],[.5,.8],[1,0]].forEach(([Et,z])=>{let F=ot*Et*(1-.18*Et),re=Ke*Et*Et;for(let ie of z?[-1,1]:[0])H.push(ge+_e*re-De*dt*ie*z,F,je+De*re+_e*dt*ie*z),W.push(Et)}),V.push(xe,xe+1,xe+2,xe+1,xe+3,xe+2,xe+2,xe+3,xe+4)}let Z=new Li;Z.setIndex(V),Z.setAttribute("position",new Ct(H,3)),Z.setAttribute("aH",new Ct(W,1)),Z.setAttribute("normal",new Ct(H.map((Ae,le)=>le%3===1?1:0),3));let $=new Float32Array(Y*4),Ee=new Float32Array(Y*3);C.forEach(([Ae,le,Te,ge,je,ot,Ke],dt)=>{$.set([Ae,le,Te,ge*.36],dt*4),Ee.set([je,ot,Ke],dt*3)}),Z.setAttribute("aP",new fn($,4)),Z.setAttribute("aR",new fn(Ee,3)),Z.instanceCount=Y;let We=new Nt({roughness:.75,side:Kt,envMapIntensity:.8});We.onBeforeCompile=Ae=>{Object.assign(Ae.uniforms,{uT:e.t,uSunW:e.sunDir,uSunC:e.sunCol}),Ae.vertexShader=Ae.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aP; attribute vec3 aR; attribute float aH; uniform float uT; varying vec3 vC; varying float vH;`).replace("#include <begin_vertex>","float c = cos( aR.x ), sn = sin( aR.x ); vec3 q = position; q.xz = mat2( c, sn, -sn, c ) * q.xz; float w = sin( uT * 1.7 + aP.x * .45 + aP.z * .6 ) * .6 + sin( uT * 3.3 + aP.x * 1.7 ) * .3; q.x += w * .10 * aH * aH; vec3 transformed = aP.xyz + q * aP.w * vec3( 1.15, 1., 1.15 ); vH = aH; vC = mix( vec3( .055, .105, .018 ), vec3( .16, .23, .045 ), aH ) * aR.y; vC = mix( vC, vC * vec3( 1.7, 1.2, .8 ), aR.z * .7 );"),Ae.fragmentShader=Ae.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vC; varying float vH; uniform vec3 uSunW, uSunC;`).replace("#include <map_fragment>","diffuseColor.rgb = vC;").replace("#include <normal_fragment_begin>","vec3 normal = normalize( ( viewMatrix * vec4( .0, 1., .0, 0. ) ).xyz ); vec3 nonPerturbedNormal = normal;").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.directDiffuse += diffuseColor.rgb * uSunC * .10 * vH; reflectedLight.indirectDiffuse *= .45 + .55 * vH;`)},Z.boundingSphere=new cn(G(R,Wn(R,O),O),I+6);let ne=new xt(Z,We);ne.receiveShadow=!0,ne.layers.set(1),i.add(ne),e.grass.push({mesh:ne,x:R,z:O,r:I})},l=za(9),u=[],d=t.plants,f=(C,R)=>Yc(C,R,0)<5||C>306&&C<618&&R>-92&&R<44||Math.abs(R+5)<21&&C>20&&C<330||Math.hypot(C-ni.x,R-ni.z)<22||Math.hypot(C-En.x,R-En.z)<14||Math.abs(C-Ms(R))<17&&R>-170||Gu(C,R)<6||C>600&&C<680&&R>-26&&R<20||R>17&&C>-80&&C<330,h={jacaranda:24.83,arbol:4.68,mango:10.84,laurel:14.53,guanacaste:18.49,ocote:19.01},g={jacaranda:[.36,.6],arbol:[1.3,2.3],mango:[.78,1.2],laurel:[.7,1.08],guanacaste:[.56,.9],ocote:[.66,1.08]},v={},p=e.close=[],m=["mango","jacaranda","laurel","arbol","mango","guanacaste","jacaranda","laurel"],x=["mango","laurel","guanacaste","mango"],S=t.low?30:t.lite?34:48,_=Float32Array.from(e.path,C=>C.x),M=Float32Array.from(e.path,C=>C.z),T=(C,R,O,I,H=9)=>{let W=1e18;if(O>-110)for(let V=0;V<_.length;V++){let Q=_[V]-R,Y=M[V]-O,Z=Q*Q+Y*Y;Z<W&&(W=Z)}if(W=Math.sqrt(W),!(W<H)){if(I??=ht(...g[C],l()),W<S){(!h[C]||C==="jacaranda"||C==="arbol")&&(C=x[Math.floor(l()*4)],I=ht(...g[C],l())),p.push([C,R,Wn(R,O)-.12,O,l()*6.28,I]);return}(v[C]||=[]).push([R,r(R,O)-.25,O,I,l()*6.28,.74+l()*.5,l()*.55])}},b=(C,R)=>{let O=rs(C/44+11,R/44+5),I=r(C,R);return I>30&&O*.8+l()*.45+(I-30)/260>.72?"ocote":m[Math.floor((O*9+l()*3.2)*2.3)%8]};for(let C=0;C<21e3*d;C++){C%3e3===2999&&await n();let R=ht(-340,1020,l()),O=l()>.14?ht(-410,-34,Math.pow(l(),.85)):ht(-570,-400,l());f(R,O)||Mh(R,O)<0||T(b(R,O),R,O)}for(let C=0,R=0;R<10500*Math.max(d,.72)&&C<6e4;C++){C%5e3===4999&&await n();let O=ht(-340,1020,l()),I=ht(-520,-110,l()),H=r(O,I);H<34||f(O,I)||(R++,(v[l()>.3?"ocote":"laurel"]||=[]).push([O,H-.5,I,ht(.42,.92,l()),l()*6.28,.7+l()*.45,l()*.4]))}for(let C=0;C<9e3*d;C++){C%3e3===2999&&await n();let R=ht(-340,1020,l()),O=ht(-400,-70,l());if(f(R,O)||Mh(R,O)<.03||Math.abs(R-Ms(O))<60&&O>-200)continue;let I=l()>.5?"mango":"laurel";(v[I]||=[]).push([R,r(R,O)-.9,O,ht(.26,.46,l()),l()*6.28,.55+l()*.4,l()*.4])}for(let C=0;C<1300*Math.max(d,.7);C++){let R=ht(-215,-58,l()),O=Ms(R)+(l()>.5?1:-1)*ht(16,78,Math.pow(l(),.8));Math.abs(O-Ms(R))<17||Math.hypot(O-En.x,R-En.z)<14||T(["laurel","mango","mango","guanacaste","laurel"][Math.floor(l()*5)],O,R,ht(.5,.95,l()))}for(let C=0;C<260*d;C++){let R=ht(-200,900,l()),O=ht(20,150,l());f(R,O)||O<60&&l()>.3||T(m[Math.floor(l()*8)],R,O)}[[-48,-20],[-52,8],[-43,-34],[44,-36],[48,27],[378,-20],[391,-34],[334,-28],[318,-44],[352,-52],[606,-44],[616,14],[104,-40],[178,-44],[186,12],[184,-20],[92,-34],[372,-12],[386,-46],[345,-40],[360,-70],[399,26],[446,27],[523,29],[556,-52],[560,-78],[622,-12]].forEach(([C,R],O)=>T(["guanacaste","mango","laurel","mango","ocote"][O%5],C,R,void 0,11)),[[405,-31],[431,-30.5],[470,-31],[509,-31],[548,-30],[418,-7.8],[457.5,-7.5],[496,-7.5],[533,-7.6]].forEach(([C,R],O)=>T(O%2?"mango":"laurel",C,R,R>-10?.42:.62,4));let E=[[148,30,34],[132,4,30],[352,8,34],[486,14,26],[574,2,34],[-40,32,40],[30,30,30],[650,-16,26]];for(let C=0;C<t.grass;C++){C%6e3===5999&&await n();let[R,O,I]=E[C%E.length],H=l()*6.28,W=I*Math.sqrt(l()),V=R+Math.cos(H)*W,Q=O+Math.sin(H)*W;Yc(V,Q,0)<1||V>306&&Q>.8&&Q<12.7||Math.abs(V-Ms(Q))<9||V>398&&V<566&&Q<.8||Math.abs(V-484)<2.2&&Math.abs(Q-13.8)<1.5||V>312&&V<343&&Q>-4&&Q<20||mp(V,Q)>.42||rs(V/6,Q/6)<.4||(u[C%E.length]||=[]).push([V,Wn(V,Q)-.03,Q,ht(1.2,2.7,l()*l()),l()*6.28,.75+l()*.6,l()*.8])}let N=C=>C[2]>-96&&!(C[0]>300&&C[2]<-84),P={jacaranda:[1.18,1.42,.95],arbol:[1.05,1.3,.9],mango:[1.5,1.62,1.3],laurel:[1.5,1.55,1.25],guanacaste:[1.55,1.6,1.2],ocote:[1.5,1.55,1.55]};for(let C in v){let R=v[C].sort((O,I)=>I[2]-O[2]);o(C,h[C],4,R.filter(N),{sway:.004,tint:P[C],cheap:t.lite}),o(C,h[C],4,R.filter(O=>!N(O)),{sway:.004,tint:P[C],cheap:!0,shadow:!1})}return E.forEach((C,R)=>c(u[R]||[],C)),i}function xp(s,e,t){let n=new Rt,i=(x,S)=>{let _=x.clone();return _.repeat.set(1/S,1/S),_},r=i(s.asfalto_a,3.2),a=new Nt({map:i(s.asfalto_d,3.2),normalMap:i(s.asfalto_n,3.2),roughnessMap:r,aoMap:r,color:"#b9bcc0",roughness:1});a.onBeforeCompile=x=>{Object.assign(x.uniforms,e.mirror,{tN:{value:s.ruido},uWet:e.wet}),x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW = position;`),x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; uniform float uWet, uMirror; uniform sampler2D tMirror; uniform mat4 uMM; ${Sh} float gP;`).replace("#include <map_fragment>",`#include <map_fragment>
{ float a = texture2D( tN, vW.xz * vec2( .021, .06 ) ).r * .62 + texture2D( tN, vW.xz * .17 ).g * .38; gP = smoothstep( .52, .72, a ) * uWet; diffuseColor.rgb *= 1. - .45 * uWet * ( .5 + .5 * gP ); diffuseColor.rgb *= .8 + .4 * texture2D( tN, vW.xz * .043 ).b; }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix( roughnessFactor, .34, uWet * .5 ); roughnessFactor = mix( roughnessFactor, .10, gP );`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
vec3 up = normalize( ( viewMatrix * vec4( 0., 1., 0., 0. ) ).xyz ); vec3 dn = normal - up; normal = normalize( mix( normal, up, gP * .94 ) );`).replace("#include <opaque_fragment>",`{ vec4 k = uMM * vec4( vW, 1. ); float near = clamp( 14. / length( vViewPosition ), .1, 1. ), lod = mix( 4.2, 1.6, gP ); vec2 u = k.xy / k.w + dn.xy * mix( .035, .004, gP ) * near, st = vec2( 0., mix( .050, .012, gP ) * near ); vec3 R = vec3( 0. ); float W = 0.; for( int i = -2; i <= 2; i ++ ){ float w = 1. - abs( float( i ) ) * .28; R += min( textureLod( tMirror, clamp( u + st * float( i ), .002, .998 ), lod ).rgb, vec3( 5. ) ) * w; W += w; } R /= W; vec3 up2 = normalize( ( viewMatrix * vec4( 0., 1., 0., 0. ) ).xyz ); float F = .03 + .97 * pow( 1. - clamp( dot( up2, normalize( vViewPosition ) ), 0., 1. ), 5. ); outgoingLight = mix( outgoingLight, R, clamp( F * 1.15, 0., .82 ) * uMirror * uWet * mix( .42, 1., gP ) ); }
#include <opaque_fragment>`)};let o=(x,S,_,M,T,b)=>{let E=new Xt(S-x,M-_,Math.ceil((S-x)/8),1).rotateX(-Math.PI/2).translate((x+S)/2,T,(_+M)/2),N=E.attributes.position,P=E.attributes.uv;for(let R=0;R<N.count;R++)P.setXY(R,N.getX(R),N.getZ(R));let C=new xt(E,b);return C.receiveShadow=!0,n.add(C),C},c=o(300,612,4.3,10.7,Xe+.06,a);c.name="calle",e.reflective.push(c);let l=o(396,572,-43,-37,Xe+.05,a);e.reflective.push(l);let u=o(566,572,-90,4.3,Xe+.045,a);e.reflective.push(u);let d=i(s.acera_a,1.8),f=new Nt({map:i(s.acera_d,1.8),normalMap:i(s.acera_n,1.8),roughnessMap:d,aoMap:d,color:"#d8d5ce",roughness:1});o(340,566,2.2,4.1,Xe+.2,f).name="acera",o(340,612,10.9,12.6,Xe+.2,f);let h=new _n(1,1,1),g=(x,S,_,M,T,b,E)=>{let N=Math.round((S-x)/3),P=new pn(h,E,N),C=new tt;for(let R=0;R<N;R++)P.setMatrixAt(R,C.compose(G(x+(R+.5)*3,b,_),new Ht,G(2.975,T,M)));P.castShadow=P.receiveShadow=!0,n.add(P)};g(340,566,4.2,.2,.32,Xe+.05,t.concreto),g(340,612,10.8,.2,.32,Xe+.05,t.concreto),g(340,566,2.15,.1,.22,Xe+.1,t.concreto),g(340,612,12.65,.1,.22,Xe+.1,t.concreto);let v=new Nt({color:"#d9d6c8",roughness:.7,polygonOffset:!0,polygonOffsetFactor:-3}),p=new pn(new Xt(2.6,.13).rotateX(-Math.PI/2),v,44),m=new tt;for(let x=0;x<44;x++)p.setMatrixAt(x,m.makeTranslation(304+x*7,Xe+.072,7.5));return p.receiveShadow=!0,n.add(p),n}var Vv=s=>Math.atan2(Math.sin(s),Math.cos(s)),os=new U,ws=new U,Es=new U,pi=new U,qa=new U,ol=new U,bp=new Ht,Ah=new Ht,cl=new Ht,Wv=new tt,qv=new tt,wh=new Ht,Eh=new U,Rh=(s,e,t)=>{bp.setFromUnitVectors(e.normalize(),t.normalize()),s.getWorldQuaternion(Ah).premultiply(bp),s.parent.getWorldQuaternion(cl).invert(),s.quaternion.copy(cl.multiply(Ah)),s.updateWorldMatrix(!1,!0)},vp=(s,e,t)=>(pi.copy(e).normalize(),qa.copy(t).addScaledVector(pi,-t.dot(pi)).normalize(),ol.crossVectors(pi,qa),s.makeBasis(pi,qa,ol));function Xv(s,e){s.updateWorldMatrix(!0,!0);let t=s.getWorldQuaternion(new Ht).invert(),n=s.getWorldPosition(new U),i=h=>h.getWorldPosition(new U).sub(n).applyQuaternion(t),r=e.map(i),a=r.reduce((h,g)=>h.add(g),new U).multiplyScalar(1/r.length),o=a.clone().normalize(),c=r[0].clone().sub(r.at(-1));c.addScaledVector(o,-c.dot(o)).normalize();let l=[],u=[];e.forEach(h=>h.traverse(g=>u.push(g))),u.forEach(h=>{l.push(h.quaternion.clone()),h.rotateZ(.8)}),s.updateWorldMatrix(!0,!0);let d=new U;e.forEach((h,g)=>{let v=h;for(;v.children[0];)v=v.children[0];d.add(i(v).sub(r[g]))}),u.forEach((h,g)=>h.quaternion.copy(l[g])),s.updateWorldMatrix(!0,!0);let f=d.addScaledVector(o,-d.dot(o));return f.addScaledVector(c,-f.dot(c)).normalize(),{finger:o,palm:f,side:c,grip:o.clone().multiplyScalar(.62).addScaledVector(c,.78).normalize(),hold:a.clone().multiplyScalar(.95).addScaledVector(f,.024).addScaledVector(c,-.004)}}function jv(s,{fingers:e,thumb:t}){let n=f=>{let h=[s.children.find(g=>g.name.endsWith("Finger"+f))];for(;h.at(-1).children[0];)h.push(h.at(-1).children[0]);return h};e.forEach(([f,h,g,v],p)=>{let[m,x,S]=n(p+1);m.rotateZ(f).rotateY(v),x.rotateZ(h),S.rotateZ(g)});let[i,r,a]=n(0),[o,c,l,u,d]=t;i.rotateX(o).rotateY(c).rotateZ(l),r.rotateZ(u),a.rotateZ(d)}function Kv([s,e,t],n,{goal:i,hold:r,pole:a,finger:o,grip:c,palm:l}){wh.setFromRotationMatrix(vp(Wv,c||o,l).multiply(vp(qv,c?n.grip:n.finger,n.palm).transpose())),Eh.copy(i||r),r&&Eh.sub(Es.copy(n.hold).applyQuaternion(wh)),s.getWorldPosition(os),e.getWorldPosition(ws),t.getWorldPosition(Es);let u=os.distanceTo(ws),d=ws.distanceTo(Es);pi.copy(Eh).sub(os);let f=Math.min(pi.length(),(u+d)*.995);pi.normalize(),qa.copy(a).addScaledVector(pi,-a.dot(pi)).normalize();let h=Or.clamp((u*u+f*f-d*d)/(2*u*f),-1,1);ol.copy(os).addScaledVector(pi,u*h).addScaledVector(qa,u*Math.sqrt(1-h*h)),Es.copy(os).addScaledVector(pi,f);let g=Es.clone();Rh(s,ws.sub(os),ol.clone().sub(os)),e.getWorldPosition(ws),t.getWorldPosition(Es),Rh(e,Es.sub(ws),g.sub(ws)),e.getWorldQuaternion(cl).invert(),t.quaternion.copy(cl.multiply(wh)),t.updateWorldMatrix(!1,!0)}var Th=new Map,NM=new U(0,0,1);function Jv(s){if(Th.has(s.geometry))return Th.get(s.geometry);let e=v=>{let p=s.skeleton.bones.findIndex(m=>m.name==="Bip01_"+v);return new U().setFromMatrixPosition(s.skeleton.boneInverses[p].clone().invert())},t=e("L_Foot").add(e("R_Foot")).multiplyScalar(.5),n=e("Head"),i=e("L_Hand"),r=e("R_Hand"),a=n.clone().sub(t),o=a.length();a.divideScalar(o);let c=i.clone().sub(r);c.addScaledVector(a,-c.dot(a));let l=c.length()/2;c.normalize();let u=new U().crossVectors(c,a);e("L_Toe0").sub(e("L_Foot")).dot(u)<0&&u.negate();let f=i.clone().add(r).multiplyScalar(.5),h=(v,p,m)=>new wt(v.x/p,v.y/p,v.z/p,-v.dot(m)/p),g={up:h(a,o,t),side:h(c,l,f),front:h(u,o,n),waist:e("Pelvis").sub(t).dot(a)/o+.055,elbow:Math.abs(e("L_Forearm").sub(f).dot(c))/l};return Th.set(s.geometry,g),g}function Yv(s,e){s.traverse(t=>{if(!t.isMesh)return;let n=t.material.name.split("_").pop();if(n==="helmet"||n==="tools"){t.visible=!1;return}if(n!=="body"&&!(n==="head"&&e.hair))return;let i=Jv(t),r=t.material=t.material.clone(),a=c=>({value:new Ze(c)}),o=n==="head";r.onBeforeCompile=c=>{Object.assign(c.uniforms,{uUp:{value:i.up},uSide:{value:i.side},uFront:{value:i.front},uCut:{value:new it(i.waist,i.elbow*(e.long?3:.92))},uShirt:a(e.shirt),uPants:a(e.pants),uSkin:a(e.skin),uHair:a(e.hair||"#000"),uBand:{value:e.band||0}}),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
uniform vec4 uUp, uSide, uFront; varying vec3 vR;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vR = vec3( dot( position, uUp.xyz ) + uUp.w, abs( dot( position, uSide.xyz ) + uSide.w ), dot( position, uFront.xyz ) + uFront.w );`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vR; uniform vec2 uCut; uniform vec3 uShirt, uPants, uSkin, uHair; uniform float uBand;`).replace("#include <map_fragment>",o?`#include <map_fragment>
{ float k = clamp( smoothstep( .012, -.004, vR.z ) + smoothstep( 1.075, 1.095, vR.x ), 0., 1. ); float L = dot( diffuseColor.rgb, vec3( .3, .5, .2 ) ); diffuseColor.rgb = mix( diffuseColor.rgb, uHair * ( .35 + 1.6 * L ), k ); }`:`#include <map_fragment>
{ vec3 g = vec3( .3, .5, .2 ); float L = clamp( dot( diffuseColor.rgb, g ) / max( dot( textureLod( map, vMapUv, 5. ).rgb, g ), .01 ), .55, 1.35 ), arm = smoothstep( uCut.y - .01, uCut.y + .01, vR.y ), top = smoothstep( uCut.x - .004, uCut.x + .004, vR.x ); vec3 sh = uShirt * ( 1. - uBand * .55 * step( .5, fract( vR.x * 34. ) ) ), c = mix( uPants, sh, top ) * L; c = mix( c, uSkin * mix( 1., L, .3 ), arm * step( .3, vR.x ) ); diffuseColor.rgb = vR.x < .035 ? diffuseColor.rgb * .8 : c; }`)},r.customProgramCacheKey=()=>"vecino"+o})}function _p(s,e,t={}){let n={},i={},r=[],a=1.36;s.scene.children.forEach(p=>{n[p.name]=p,p.traverse(m=>{/^Bip01/.test(m.name)&&(m.name=m.name.replace(/_[12]$/,""))})}),s.animations.forEach(p=>{let m=new Set;p.tracks.forEach(x=>x.name=x.name.replace(/_[12](?=\.\w+$)/,"")),p.tracks=p.tracks.filter(x=>!m.has(x.name)&&m.add(x.name)&&!/scale$/.test(x.name)&&!(/position$/.test(x.name)&&!/Pelvis/.test(x.name))),i[p.name]=p});{let p=i.camina.tracks.find(M=>/Pelvis\.position$/.test(M.name)),m=p.times.length,x=p.values,S=p.times[m-1]-p.times[0],_=[0,1,2].map(M=>x[(m-1)*3+M]-x[M]);x.set(Float32Array.from(x,(M,T)=>M-_[T%3]*(p.times[T/3|0]-p.times[0])/S)),a=Math.hypot(..._)*.01/S}s.scene.traverse(p=>{p.isMesh&&(p.castShadow=p.receiveShadow=!0,p.material.envMapIntensity=.9,p.material.map&&(p.material.map.anisotropy=4))});let o=({who:p="obrero",clip:m="mira",x=0,y:S,z:_=0,ry:M=0,s:T=1,t:b=Math.random()*9,walk:E,hold:N,parent:P=e,speed:C=1,work:R,look:O,dress:I,hat:H})=>{let W=new Rt,V=$c(n[p]);W.add(V),W.position.set(x,S,_),W.rotation.y=M,W.scale.setScalar(T),P.add(W);let Q=new Ra(V),Y=Q.clipAction(i[m]);Y.play(),Q.setTime(b),Y.timeScale=C,V.traverse($=>{$.isMesh&&($.frustumCulled=!1)}),I&&(Yv(V,I),V.traverse($=>{$.isMesh&&($.userData.noMirror=!0)})),H&&t[H]&&V.getObjectByName("Bip01_Head")?.add(t[H].make());let Z={g:W,mixer:Q,a:Y,body:V,work:R,look:O,dress:I};if(N&&t[N]){let $=t[N];V.getObjectByName($.bone)?.add($.make())}return E&&(Z.path=new Ji(E.map(([$,Ee])=>new U($,S,Ee)),!0,"centripetal"),Z.path.arcLengthDivisions=400,Z.len=Z.path.getLength(),Z.d=b*1.2),R&&(Z.arm=Object.fromEntries(["L","R"].map($=>[$,["UpperArm","Forearm","Hand"].map(Ee=>V.getObjectByName(`Bip01_${$}_${Ee}`))])),Z.grip=["L","R"].map($=>[$,V.getObjectByName(`Bip01_${$}_Hand`)?.children.flatMap(Ee=>{let We=[];return Ee.traverse(ne=>We.push(ne)),We})])),R&&(Z.base=[...Z.arm.L,...Z.arm.R,...Z.grip.flatMap($=>$[1])].map($=>[$,$.quaternion.clone()]),Z.spine=V.getObjectByName("Bip01_Spine1"),Z.base.push([Z.spine,Z.spine.quaternion.clone()]),Z.head=V.getObjectByName("Bip01_Head"),W.updateWorldMatrix(!0,!0),Z.shape=Object.fromEntries(["L","R"].map($=>[$,Xv(Z.arm[$][2],[1,2,3,4].map(Ee=>V.getObjectByName(`Bip01_${$}_Finger${Ee}`)))])),Z.ahead=new U(Math.sin(M),0,Math.cos(M)).applyQuaternion(Z.head.getWorldQuaternion(new Ht).invert())),r.push(Z),Z},c=new cn(new U,5),l=new ci,u=new tt,d=new U,f=new U,h=new U,g=0;return{add:o,update:(p,m)=>{g+=p,l.setFromProjectionMatrix(u.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse));for(let x of r){x.g.getWorldPosition(c.center);let S=c.center.distanceTo(m.position);if(x.g.visible=S<(x.dress?85:200)&&l.intersectsSphere(c),x.dress&&x.near!==S<40&&(x.near=S<40,x.body.traverse(_=>{_.isMesh&&(_.castShadow=x.near)})),x.path){x.path.getTangentAt(x.d%x.len/x.len,f),x.path.getTangentAt((x.d+.5)%x.len/x.len,h);let _=Math.abs(Vv(Math.atan2(h.x,h.z)-Math.atan2(f.x,f.z))),M=1/(1+_*.8);x.a.timeScale=M,x.d=(x.d+p*a*M)%x.len,x.path.getPointAt(x.d/x.len,d),x.g.position.x=d.x,x.g.position.z=d.z,x.g.rotation.y=Math.atan2(f.x+h.x,f.z+h.z)}if(x.g.visible&&(x.mixer.update(p),x.work&&S<40)){x.g.updateWorldMatrix(!0,!0);for(let[_,M]of x.base)_.quaternion.copy(M);x.spine.rotateZ(Math.sin(g*1.5)*.012),x.spine.rotateX(Math.sin(g*.6)*.014),x.head.updateWorldMatrix(!0,!0),x.look&&(x.head.getWorldPosition(os),Rh(x.head,ws.copy(x.ahead).applyQuaternion(x.head.getWorldQuaternion(Ah)),Es.copy(x.look).sub(os).normalize())),x.work(g,(_,M)=>{if(M.fist)jv(x.arm[_][2],M.fist);else for(let[T,b]of x.grip)if(T===_)for(let E of b)/Finger0/.test(E.name)||E.rotateZ(M.curl);Kv(x.arm[_],M.fist?{...x.shape[_],...M.fist}:x.shape[_],M)})}}},list:r,stride:()=>a}}var xn=s=>({value:s}),yp="float h1( float n ){ return fract( sin( n * 91.345 ) * 47453.545 ); } vec3 h3( float n ){ return vec3( h1( n ), h1( n + 17.3 ), h1( n + 41.9 ) ); }",Xa=s=>({transparent:!0,depthWrite:!1,side:Kt,blending:s?_s:Zn}),ja=(s,e,t,n=4)=>{let i=new xt(s,e);return i.frustumCulled=!1,i.renderOrder=n,i.userData.noMirror=!0,t.add(i),i},Mp=(s,e)=>{let t=new Li,n=new Xt(2,2),i=new Float32Array(s*4);t.index=n.index,t.setAttribute("position",n.attributes.position);for(let r=0;r<i.length;r++)i[r]=Math.sin((r+1)*12.9898+e)*43758.5453%1;for(let r=0;r<i.length;r++)i[r]=Math.abs(i[r]);return t.setAttribute("aS",new fn(i,4)),t.instanceCount=s,t},Ch="vec3 ember( float r, float t, vec3 edge, vec3 mid ){ vec3 c = mix( edge, mid, smoothstep( 1.05, .55, r + t * .55 ) ); return mix( c, vec3( 3.2 ), smoothstep( .44, .1, r + t * .45 ) ); }";function qr(s,{uT:e,uRes:t},{at:n,dir:i=[0,1,0],n:r=60,spread:a=.9,speed:o=4,life:c=.9,period:l=2.6,burst:u=.5,chance:d=.75,gravity:f=9.8,floor:h=0,width:g=.012,px:v=1.2,hot:p="#ffb45a",core:m="#dbe9ff",power:x=9,flare:S=.5,day:_=!1}){let M={uT:e,uRes:t,uO:xn(new U(...n)),uD:xn(new U(...i).normalize()),uA:xn(new wt(a,o,c,f)),uB:xn(new wt(l,u,d,h)),uW:xn(new it(g,v)),uHot:xn(new Ze(p)),uCore:xn(new Ze(m)),uP:xn(_?1:x),uF:xn(S)},T=new Rt;s.add(T);let b=`uniform float uT, uP, uF; uniform vec2 uRes, uW; uniform vec3 uO, uD, uHot, uCore; uniform vec4 uA, uB; ${yp}`;return ja(Mp(r,1),new Bt({...Xa(_),uniforms:M,vertexShader:`${b} attribute vec4 aS; varying vec2 u; varying float vE; varying float vK;
    void main(){ u = position.xy; float b = aS.x * uB.y, c = floor( ( uT - b ) / uB.x ), age = uT - b - c * uB.x, s = aS.y * 53. + c * 7.13; vec3 r = h3( s ), q = h3( s + 5.7 ); float life = uA.z * ( .35 + .65 * r.x ), on = step( h1( c * 3.7 + 1.3 ), uB.z );
      vE = age / life; vK = r.y; vec3 v = normalize( uD + ( q * 2. - 1. ) * uA.x ) * uA.y * ( .35 + .65 * r.z ); float e = exp( -1.6 * age ); vec3 p = uO + v * ( 1. - e ) / 1.6 - vec3( 0., .5 * uA.w * age * age, 0. ), w = v * e - vec3( 0., uA.w * age, 0. );
      if( p.y < uB.w ){ float back = uB.w - p.y; p.y = uB.w + .02 + back * .12 * step( back, .7 ); w.y *= -.2; if( back > .7 ) vE = 2.; }
      vec4 a = projectionMatrix * modelViewMatrix * vec4( p, 1. ), z = projectionMatrix * modelViewMatrix * vec4( p - w * .05, 1. ); vec2 d = ( a.xy / a.w - z.xy / z.w ) * uRes; float l = length( d ); d = l > 1e-4 ? d / l : vec2( 1., 0. );
      float t = ${_?"1.7 * ":""}max( uW.x * uRes.y * projectionMatrix[1][1] / a.w, uW.y ) * ( 1. - .6 * clamp( vE, 0., 1. ) ); vec4 o = mix( z, a, position.y * .5 + .5 ); o.xy += ( vec2( -d.y, d.x ) * position.x + d * position.y ) * t / uRes * o.w; gl_Position = vE < 1. && on > .5 ? o : vec4( 2., 2., 2., 1. ); }`,fragmentShader:_?`${b} ${Ch} varying vec2 u; varying float vE, vK; void main(){ float r = abs( u.x ), tail = smoothstep( -1., .3, u.y ), a = ( 1. - smoothstep( .72, 1., r ) ) * ( .25 + .75 * tail ) * ( 1. - vE * vE * vE ); gl_FragColor = vec4( ember( r, vE * .8 + vK * .25 + ( 1. - tail ) * .5, uHot, uCore ), clamp( a, 0., 1. ) ); }`:`${b} varying vec2 u; varying float vE, vK; void main(){ float k = ( 1. - abs( u.x ) ) * ( .4 + .6 * smoothstep( -1., 1., u.y ) ), f = 1. - vE * vE; vec3 c = mix( uCore, uHot, smoothstep( 0., .35, vE + vK * .3 ) ); gl_FragColor = vec4( c * uP * f, clamp( k, 0., 1. ) ); }`}),T,6),S&&ja(new Xt(2,2),new Bt({...Xa(_),uniforms:M,vertexShader:`${b} varying vec2 u; varying float vF; void main(){ u = position.xy; float c = floor( uT / uB.x ), a = uT - c * uB.x, w = uB.y + .12; vF = step( h1( c * 3.7 + 1.3 ), uB.z ) * smoothstep( 0., .03, a ) * ( 1. - smoothstep( w * .7, w, a ) ) * ( .35 + .65 * h1( floor( uT * 26. ) ) ); vec4 p = modelViewMatrix * vec4( uO, 1. ); p.xy += position.xy * uF * ( .6 + .4 * vF ); gl_Position = projectionMatrix * p; }`,fragmentShader:_?`${b} ${Ch} varying vec2 u; varying float vF; void main(){ float r = length( u ), ray = pow( max( 1. - r, 0. ), 1.2 ) * exp( -26. * min( abs( u.x ), abs( u.y ) ) ), k = pow( max( 1. - r, 0. ), 1.7 ) * 1.5 + .5 * ray; gl_FragColor = vec4( ember( min( r * 2.1, 1. ), 0., uHot, uCore ), clamp( k * vF, 0., 1. ) ); }`:`${b} varying vec2 u; varying float vF; void main(){ float r = length( u ), k = pow( max( 1. - r, 0. ), 3. ) + .5 * pow( max( 1. - r, 0. ), 1.2 ) * exp( -26. * min( abs( u.x ), abs( u.y ) ) ); gl_FragColor = vec4( uCore * uP, clamp( k * vF, 0., 1. ) ); }`}),T,7),T}function Sp(s,{uT:e,uRes:t},n,{amp:i=.35,period:r=1.7,on:a=.42,px:o=1.5,color:c="#2f7dff",mid:l=c,power:u=9,day:d=!1}={}){let h=[],g=[],v=[],p=[];n.forEach(([x,S],_)=>{for(let M=0;M<2;M++){let T=h.length/3;for(let b=0;b<=14;b++)for(let E of[-1,1])h.push(b/14,E,_*5.3+M*2.1+.7),g.push(...x),v.push(...S);for(let b=0;b<14;b++){let E=T+b*2;p.push(E,E+1,E+2,E+1,E+3,E+2)}}});let m=new Gt;return m.setAttribute("position",new Ct(h,3)),m.setAttribute("aA",new Ct(g,3)),m.setAttribute("aB",new Ct(v,3)),m.setIndex(p),ja(m,new Bt({...Xa(d),uniforms:{uT:e,uRes:t,uC:xn(new Ze(c).multiplyScalar(d?1:u)),uK:xn(new wt(i,r,a,o)),uM:xn(new Ze(l))},vertexShader:`${yp} attribute vec3 aA, aB; uniform float uT; uniform vec2 uRes; uniform vec4 uK; varying float vS, vF; vec3 way( float t, float k, float f ){ float i = floor( t * 14. + .5 ); return mix( aA, aB, t ) + ( h3( i * 3.1 + k * 11. + f * 1.7 ) - .5 ) * 2. * uK.x * sin( 3.1416 * t ) + vec3( 0., uK.x * 1.5 * sin( 3.1416 * t ), 0. ); }
      void main(){ float t = position.x, k = position.z, z = uT + k * uK.y * .37, c = floor( z / uK.y ), q = z - c * uK.y, f = floor( uT * 17. ); vS = position.y; vF = step( q, uK.z ) * step( h1( c + k * 9.1 ), .8 ) * ( .45 + .55 * h1( f + k ) );
        vec4 p = projectionMatrix * modelViewMatrix * vec4( way( t, k, f ), 1. ), n = projectionMatrix * modelViewMatrix * vec4( way( min( t + ${(1/14).toFixed(4)}, 1. ), k, f ) + ( aB - aA ) * .001, 1. ); vec2 d = ( n.xy / n.w - p.xy / p.w ) * uRes; float l = length( d ); d = l > 1e-4 ? d / l : vec2( 1., 0. ); p.xy += vec2( -d.y, d.x ) * position.y * uK.w * ( 1. + fract( k ) ) / uRes * p.w; gl_Position = vF > .01 ? p : vec4( 2., 2., 2., 1. ); }`,fragmentShader:d?`uniform vec3 uC, uM; varying float vS, vF; ${Ch} void main(){ float r = abs( vS ); gl_FragColor = vec4( ember( r, 0., uC, uM ), clamp( vF * 1.4, 0., 1. ) * ( 1. - smoothstep( .75, 1., r ) ) ); }`:"uniform vec3 uC; varying float vS, vF; void main(){ gl_FragColor = vec4( uC, vF * ( 1. - vS * vS * .7 ) ); }"}),s,6)}function wp(s,{uT:e},{at:t,size:n=2.6,color:i="#7d8fbd",alpha:r=.5}){return ja(new Xt(2,2),new Bt({...Xa(!0),uniforms:{uT:e,uO:xn(new U(...t)),uC:xn(new Ze(i)),uS:xn(n),uA:xn(r)},vertexShader:"uniform vec3 uO; uniform float uS; varying vec2 u; void main(){ u = position.xy; vec4 p = modelViewMatrix * vec4( uO, 1. ); p.xy += position.xy * uS; gl_Position = projectionMatrix * p; }",fragmentShader:"uniform float uT, uA; uniform vec3 uC; varying vec2 u; void main(){ float r = length( u ), a = abs( u.x ) / max( r, 1e-4 ), side = smoothstep( .80, .93, a ), px = max( fwidth( r ), 1e-4 ), k = 0.; for( int i = 0; i < 3; i ++ ){ float f = fract( uT * .26 + float( i ) * .13 ), R = mix( .26, 1., f ); k += ( 1. - smoothstep( px * .45, px * 1.25, abs( r - R ) ) ) * smoothstep( 0., .12, f ) * pow( 1. - f, 1.4 ); } gl_FragColor = vec4( uC, clamp( k, 0., 1. ) * side * uA ); }"}),s,5)}function Ep(s,{uT:e,uRes:t},{at:n,size:i,n:r=200,color:a="#ffe7ad",sun:o}){return ja(Mp(r,3),new Bt({...Xa(!1),uniforms:{uT:e,uRes:t,uSun:o,uO:xn(new U(...n)),uB:xn(new U(...i)),uC:xn(new Ze(a))},vertexShader:`attribute vec4 aS; uniform float uT; uniform vec2 uRes; uniform vec3 uO, uB, uSun; varying vec2 u; varying float vA; void main(){ u = position.xy; float gust = uT * .75 + sin( uT * .37 ) * .7 + sin( uT * .83 + aS.z * 3. ) * .22; vec3 s = vec3( aS.x, aS.y * aS.y, aS.z ), q = fract( s + vec3( gust * ( .8 + .4 * aS.w ), 0., gust * .22 ) / uB ); vec3 e = smoothstep( 0., .1, q ) * smoothstep( 1., .9, q ); e.y = 1. - smoothstep( .75, 1., q.y );
      vec3 p = uO + ( q - .5 ) * uB; p.y += ( sin( uT * .9 + aS.w * 40. + q.x * 9. ) + .5 * sin( uT * 1.7 + aS.x * 60. ) ) * .22; p.x += sin( uT * 1.3 + aS.y * 50. ) * .1; vec4 v = modelViewMatrix * vec4( p, 1. ); float far = -v.z, near = smoothstep( 7., 15., far ) * ( 1. - smoothstep( 44., 62., far ) ), back = pow( max( dot( normalize( p - cameraPosition ), uSun ) * .5 + .5, 0. ), 2. ); vA = e.x * e.y * e.z * near * ( .3 + .9 * back ) * ( .45 + .55 * sin( uT * ( 1.1 + aS.w * 1.4 ) + aS.z * 60. ) * .9 );
      vec4 c = projectionMatrix * v; float t = clamp( ( .024 + .03 * aS.w * aS.w ) * uRes.y * projectionMatrix[1][1] / c.w, 1., uRes.y * .0042 ); c.xy += position.xy * t * 2. / uRes * c.w; gl_Position = c; }`,fragmentShader:"uniform vec3 uC; varying vec2 u; varying float vA; void main(){ float r = dot( u, u ), k = exp( -r * 5. ) * 2.1 + .35 * max( 1. - r, 0. ) * exp( -r * 1.5 ); gl_FragColor = vec4( uC * 2.6, k * max( vA, 0. ) * step( r, 1. ) ); }"}),s,4)}var Ph={pickup:{fx:1.66,rx:-1.62,w:.8,k:1},sedan:{fx:1.36,rx:-1.34,w:.765,k:.842}},Ka=.38,wi=(s,e)=>{let t=new Bt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,vertexShader:`varying vec2 u; void main(){ u = uv * 2. - 1.; vec4 p = vec4( position, 1. );
#ifdef USE_INSTANCING
p = instanceMatrix * p;
#endif
gl_Position = projectionMatrix * modelViewMatrix * p; }`,fragmentShader:"varying vec2 u; void main(){ vec2 q = abs( u ); float a = ( 1. - smoothstep( .55, 1., q.x ) ) * ( 1. - smoothstep( .40, 1., q.y ) ); gl_FragColor = vec4( 0., 0., 0., a * .72 ); }"}),n=new Xt(5.7,2.6).rotateX(-Math.PI/2),i=new pn(n,t,s.length);return s.forEach((r,a)=>i.setMatrixAt(a,r)),i.renderOrder=1,i.userData.noMirror=!0,i.computeBoundingSphere(),e.add(i),i};function Tp(s,e,t,n,{x0:i,x1:r,y:a,z:o,speed:c,paint:l}){let u=Ph.sedan,d=new Rt,f=[G(0,0,0)],h=Math.sign(r-i),g=[],v=i;d.rotation.y=h>0?0:Math.PI;let p=e.carro.clone();p.color.set(l);let m=(S,_)=>Ga(s[S].map(M=>{let T=new xt(M.geometry,M.material==="carro"?p:M.material==="luz"?new Nt({color:"#fff",emissive:"#ffe6b8",emissiveIntensity:7}):M.material==="rojo"?new Nt({color:"#7a0808",emissive:"#ff1a10",emissiveIntensity:1.6}):e[M.material]||e.acero);return T.matrixAutoUpdate=!1,T.matrix.copy(M.matrix),T.castShadow=!0,T.receiveShadow=!0,_.add(T),[T,M.levels]}),f,2.6,s[S].errors,n);m("sedan",d);for(let S of[u.fx,u.rx])for(let _ of[-1,1]){let M=new Rt,T=new Rt;M.position.set(S,Ka*u.k,_*u.w),M.rotation.y=_>0?0:Math.PI,M.scale.setScalar(u.k),M.add(T),m("rueda",T),d.add(M),g.push([T,_])}wi([zn(0,.012,0,0,.86)],d).frustumCulled=!1;let x=new xt(new Xt(13,5.4).rotateX(-Math.PI/2).translate(8.6,.03,0),new Bt({transparent:!0,depthWrite:!1,blending:Zn,polygonOffset:!0,polygonOffsetFactor:-3,vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1. ); }",fragmentShader:"varying vec2 u; void main(){ float w = mix( .16, .46, u.x ), a = 0.; for( int i = 0; i < 2; i ++ ){ float c = .5 + ( i == 0 ? -.13 : .13 ); a += smoothstep( w, 0., abs( u.y - c ) ); } a *= smoothstep( 0., .12, u.x ) * pow( 1. - u.x, 1.6 ); gl_FragColor = vec4( vec3( 1., .82, .56 ) * a * .5, 1. ); }"}));return x.userData.noMirror=!0,d.add(x),t.add(d),(S,_)=>{if(d.visible=S>2.95&&S<4.3,!d.visible){v=i;return}v+=h*c*_,(r-v)*h<0&&(v=i),d.position.set(v,a,o),f[0].set(v,a+.7,o);for(let[M,T]of g)M.rotation.z=-(v-i)*h/(Ka*u.k)*T}}var Ap=(s,e)=>(t,n,i,r,a=0,o)=>{e.push(zn(n,i+.012,r,a,t==="sedan"?.86:1));let c=Ph[t],l=Math.cos(a),u=Math.sin(a);s(t,n,i,r,a,1,o);for(let d of[c.fx,c.rx])for(let f of[-1,1])s("rueda",n+d*l+f*c.w*u,i+Ka*c.k,r-d*u+f*c.w*l,a+(f>0?0:Math.PI),c.k)};function Rp(s,e,t,n){let i=Ph.pickup,r=new Rt,a=new Rt,o=new Ji(ka.map(([le,Te])=>G(le,0,Te)),!1,"centripetal"),c=o.getLength(),l=c-5.4,u=l-27,d=8.8,f=3.3,h=[G(0,0,0)],g=(le,Te)=>{let ge=s[le].map(je=>{let ot=new xt(je.geometry,e[je.material]||e.acero);return ot.matrixAutoUpdate=!1,ot.matrix.copy(je.matrix),ot.castShadow=je.material!=="logo",ot.receiveShadow=!0,Te.add(ot),[ot,je.levels]});Ga(ge,h,2.6,s[le].errors,n)};r.add(a),g("pickup",a);let v=wi([zn(0,0,0)],r);v.frustumCulled=!1,t.add(r);let p=[[i.fx,-1],[i.fx,1],[i.rx,-1],[i.rx,1]].map(([le,Te])=>{let ge=new Rt,je=new Rt;return ge.add(je),g("rueda",je),r.add(ge),{x:le,s:Te,g:ge,spin:je,y:0}}),m=G(0,0,0),x=G(0,0,0),S=G(0,0,0),_=l,M=0,T=!1,b=0,E=0,N=0,P=0,C=0,R={y:0,vy:0,p:0,vp:0,r:0,vr:0},O=(le,Te)=>Wn(le,Te)+.015+(Math.sin(le*1.5+Te*.7)+Math.sin(le*3.1+Te*1.7)*.6+Math.sin(le*6.1-Te*4.1)*.3)*.026,I=le=>{let Te=l-_,ge=Te<=0?0:Te<d*d/(2*f)?-Math.min(M*M/(2*Math.max(Te,.05)),5):Math.min(1.5,(d-M)*2);M=Math.max(0,M+ge*le),(Te<.02||M<.04&&Te<1)&&(M=0),_=Math.min(l,_+M*le),o.getPointAt(Yt(_/c),m),o.getTangentAt(Yt(_/c),S),o.getTangentAt(Yt((_+3)/c),x),b=Math.atan2(-S.z,S.x),E=Math.asin(Yt(S.z*x.x-S.x*x.z,-1,1))*.9;let je=Math.cos(b),ot=Math.sin(b),Ke=p.map(z=>z.y=O(m.x+z.x*je+z.s*i.w*ot,m.z-z.x*ot+z.s*i.w*je)),dt=i.fx-i.rx,_e=(Ke[0]+Ke[1]+Ke[2]+Ke[3])/4,De=Math.atan((Ke[0]+Ke[1]-Ke[2]-Ke[3])/2/dt)+Yt(ge,-4.5,2)*.017,xe=Math.atan((Ke[1]+Ke[3]-Ke[0]-Ke[2])/2/(2*i.w))+Yt(E*M*M*.02,-.075,.075),Et=(z,F,re,ie,ce)=>(re-z)*ie-F*ce;if(R.vy+=Et(R.y,R.vy,_e,88,4.4)*le,R.y+=R.vy*le,R.vp+=Et(R.p,R.vp,De,62,3.6)*le,R.p+=R.vp*le,R.vr+=Et(R.r,R.vr,xe,62,3.6)*le,R.r+=R.vr*le,N=ge<-.6?1:0,M>1.2)for(C+=M*le;C>.42;C-=.42){let z=p[2+(P&1)],F=W[P++%H];F.x=m.x+(z.x-.2)*je+z.s*i.w*ot,F.z=m.z-(z.x-.2)*ot+z.s*i.w*je,F.y=z.y+.12,F.t=0,F.k=Yt(M/7)*(1+N*.5)}},H=46,W=[...Array(H)].map((le,Te)=>({x:0,y:-50,z:0,t:9,k:0,r:Te*.618%1})),V=new fn(new Float32Array(H*4),4),Q=new fn(new Float32Array(H*2),2),Y=new Li,Z=new Xt(1,1);Y.index=Z.index,Y.setAttribute("position",Z.attributes.position),Y.setAttribute("aD",V),Y.setAttribute("aK",Q),Y.instanceCount=H;let $=new xt(Y,new Bt({transparent:!0,depthWrite:!1,uniforms:{uSunC:n.sunC,uAmb:n.amb},vertexShader:"attribute vec4 aD; attribute vec2 aK; varying vec2 u; varying vec2 k; void main(){ u = position.xy * 2.; k = aK; vec4 p = viewMatrix * vec4( aD.xyz, 1. ); p.xy += position.xy * aD.w; gl_Position = projectionMatrix * p; }",fragmentShader:"varying vec2 u; varying vec2 k; uniform vec3 uSunC, uAmb; void main(){ vec2 q = u * ( 1. + .18 * sin( u.yx * 5. + k.y * 40. ) ); float a = smoothstep( 1., .1, length( q ) ) * k.x; if( a < .004 ) discard; gl_FragColor = vec4( vec3( .56, .40, .28 ) * ( uSunC * .13 + uAmb * .55 ), a ); }"}));$.frustumCulled=!1,$.renderOrder=3,$.userData.noMirror=!0,t.add($);let Ee=le=>{let Te=!1;W.forEach((ge,je)=>{ge.t+=le;let ot=ge.t/1.9;ot<1&&(Te=!0),V.setXYZW(je,ge.x+ge.t*.35,ge.y+ge.t*.42,ge.z-ge.t*.2,ot<1?.5+ot*2.3:0),Q.setXY(je,ot<1?ge.k*.34*Math.min(1,ot*7)*(1-ot)**1.4:0,ge.r)}),V.needsUpdate=Q.needsUpdate=!0,$.visible=Te&&r.visible},We=()=>{r.position.set(m.x,0,m.z),r.rotation.y=b,a.position.y=R.y,a.rotation.set(-R.r,0,R.p),v.position.y=(p[0].y+p[1].y+p[2].y+p[3].y)/4+.03,v.rotation.copy(a.rotation),h[0].set(m.x,R.y+.9,m.z);for(let le of p)le.g.position.set(le.x,le.y+Ka,le.s*i.w),le.g.rotation.y=(le.x>0?E:0)+(le.s>0?0:Math.PI),le.spin.rotation.z=-_/Ka*le.s},ne=le=>{_=le,M=le<l?d:0,I(1e-4),R.y=(p[0].y+p[1].y+p[2].y+p[3].y)/4,R.vy=R.vp=R.vr=0,R.p=Math.atan((p[0].y+p[1].y-p[2].y-p[3].y)/2/(i.fx-i.rx)),R.r=Math.atan((p[1].y+p[3].y-p[0].y-p[2].y)/2/(2*i.w)),We()};return ne(l),{update:(le,Te,ge)=>{if(r.visible=le>1.05&&le<2.9,Ee(Te),le<1.28&&!ge){T||(T=!0,ne(u));return}if(ge||le>2.5){_<l&&ne(l),T=!1,$.visible=!1;return}if(T=!1,Te>0&&(M>0||_<l||Math.abs(R.vy)+Math.abs(R.vp)>1e-4)){for(let je=Math.min(Te,.1);je>1e-6;je-=1/120)I(Math.min(je,1/120));We()}},state:()=>({s:_,STOP:l,v:M,body:R.y,wheels:p.map(le=>le.y),ground:p.map(le=>{let Te=Math.cos(b),ge=Math.sin(b);return O(m.x+le.x*Te+le.s*i.w*ge,m.z-le.x*ge+le.s*i.w*Te)})})}}var Zv={hold:G(.0854,.0318,0),grip:G(.374,-.116,.92),fingers:[[.165,1.07,.421,-.012],[.493,1.094,.59,.002],[.668,.37,.559,.036],[.458,.405,.104,-.023]],thumb:[.586,-.112,.315,-.5,-.4]},$v=(s,e,t)=>{let n=G(s+.19,Xe+1.285,e+.369),i=G(.46,.02,.88).normalize(),r=i.clone().negate(),a=G(0,0,0),o=G(0,1,0),c=h=>h*h*(3-2*h),l=G(0,0,0),u=.222,d={goal:G(s+.262,Xe+1.655,e+.425),pole:G(.25,-1,.35),finger:G(-.62,.75,-.08),palm:G(-.08,-.12,-1),curl:.12},f={hold:a,pole:G(.9,-1,.5),grip:r,palm:l,fist:Zv};return{who:"electricista",clip:"mira",x:s+.63,y:Xe+.1,z:e+.8,ry:Math.PI+.66,t:.35,speed:0,look:G(s+.15,Xe+1.34,e+.3),work:(h,g)=>{let v=h%2.4/2.4,p=v<.62?c(v/.62):v<.72?1:1-c((v-.72)/.28),m=(p-.5)*.8,x=v>.72?.003*Math.sin((v-.72)/.28*Math.PI):0;a.copy(n).addScaledVector(i,u+x),l.set(-.38,.91,.18).applyAxisAngle(r,m),g("L",d),g("R",f),t.position.copy(n).addScaledVector(i,x),t.quaternion.setFromUnitVectors(o,i),t.rotateY(-m)}}};async function Cp(s,e,t,n){let i=[],r=D=>i.push(D),a=s.T,o=await gp(a,e,t,n);performance.mark("3d paisaje");let c=await s.kit,l=await s.men;await s.font;let u=new Rt,d=fp(a,e),f=c,h=new er(d,t.lite),g=Zc(e.wire),v=za(7),p=Math.PI,m=p/2;await n(),u.add(o,xp(a,e,d)),await n();let x={},S="sub",_=(D,J,be,we,Ce=0,Me=1,gt)=>{((x[S]||={})[D]||=[]).push([zn(J,be,we,Ce,Me),gt])},M=[],T=Ap(_,M),b=new Set(["negro","cromo","plastico","cartel","cobre","luz","rojo","ventana","parabrisas","aviso","placa","caratula"]),E=/^(casa|edificio|cerca|caseta|pulperia)/,N=(D,J,be=!0,we=!1)=>{let Ce=new Ze;for(let Me in J){if(!f[Me]){console.warn("falta",Me);continue}let gt={};for(let ft of J[Me])(gt[Math.floor(ft[0].elements[12]/55)]||=[]).push(ft);for(let ft of Object.values(gt)){let Je=[];for(let rt of f[Me]){if((we||t.low&&E.test(Me))&&["negro","cromo","plastico","acero"].includes(rt.material))continue;let at=new pn(rt.geometry,Me==="murete"&&rt.material==="logo"?d.logoB:d[rt.material]||d.acero,ft.length),nt=["cristal","logo","malla"].includes(rt.material);ft.forEach(([Tt,Nn],Ft)=>{at.setMatrixAt(Ft,Tt.clone().multiply(rt.matrix)),(rt.material==="repello"||rt.material==="carro")&&at.setColorAt(Ft,Ce.set(Nn||"#e9e4d8"))}),at.castShadow=be&&!nt&&!(b.has(rt.material)&&(t.lite||E.test(Me))),at.receiveShadow=!0,at.computeBoundingSphere(),at.userData.noMirror=t.lite&&b.has(rt.material)&&!["ventana","luz"].includes(rt.material),at.name=Me,D.add(at),Je.push([at,rt.levels])}if(D.isWorld){let rt=0,at=new cn,nt=new U;for(let Tt of f[Me])Tt.geometry.boundingSphere||Tt.geometry.computeBoundingSphere(),at.copy(Tt.geometry.boundingSphere).applyMatrix4(Tt.matrix),rt=Math.max(rt,at.center.length()+at.radius),nt.y=Math.max(nt.y,at.center.y);rt=Math.max(1,rt-nt.y),Ga(Je,ft.map(([Tt])=>nt.clone().applyMatrix4(Tt)),rt*ft[0][0].getMaxScaleOnAxis(),f[Me].errors,e.view)}}delete J[Me]}};S="bosque";for(let[D,J,be,we,Ce,Me]of e.close)_("arbol_"+D,J,be,we,Ce,Me);S="sub";let P=[-3,0,3],C=[-9,7],R=Xe+.02,O=[],I=(D,J,be=.35,we=10)=>g.add(D,J,be,.017,we),H=(D,J,be,we=R)=>{J.forEach(ft=>{h.lattice(G(D,we,ft),[[.3,.62],[2.4,.56],[4.4,.5],[6.4,.45],[8.4,.4],[be,.36]],.1,.055),h.box(D,we-.3,ft,1.9,.62,1.9,"#ffffff","block")});let Ce=J[0],Me=J.at(-1),gt=Math.round((Me-Ce)/1.05);for(let ft of[0,.72])for(let Je of[-.36,.36])h.bar(G(D+Je,we+be-ft,Ce),G(D+Je,we+be-ft,Me),.09);for(let ft=0;ft<gt;ft++){let Je=ht(Ce,Me,ft/gt),rt=ht(Ce,Me,(ft+1)/gt);for(let at of[-.36,.36])h.bar(G(D+at,we+be-(ft%2?.72:0),Je),G(D+at,we+be-(ft%2?0:.72),rt),.05);h.bar(G(D-.36,we+be,Je),G(D+.36,we+be,rt),.045)}J.forEach(ft=>{h.lattice(G(D,we+be,ft),[[0,.36],[1.4,.2],[2.8,.03]],.07,.04,void 0,{plates:!1})})};H(23,[-13.5,-1,11.5],11.6),C.forEach((D,J)=>{_("trafo",-14,R-.3,D,m),_("interruptor",7,R,D,m),h.box(3,R,D,34,.06,.5,"#8d9399","block"),P.forEach((we,Ce)=>{let Me=D+we,gt=G(-14+1.05+.06,R-.3+6.42,D-[-1.75,0,1.75][Ce]*-1.22);gt.x=-12.8,[-9,-2.5].forEach(rt=>_("apoyo_barra",rt,R,Me)),_("seccionador",1.8,R,Me,m),_("tc",11.5,R,Me,m),_("seccionador",15.2,R,Me,m),_("pararrayos",19.2,R,Me),h.rod(G(-10,R+5.28,Me),G(-1.6,R+5.28,Me),.05,"#dfe5ea"),I(gt,G(-10,R+5.28,Me),.5),I(G(-1.6,R+5.28,Me),G(.75,R+4.44,Me),.25),I(G(2.85,R+4.44,Me),G(6.66,R+4.46,Me),.3),I(G(7.34,R+5.84,Me),G(11.02,R+4.62,Me),.3),I(G(11.98,R+4.62,Me),G(14.15,R+4.44,Me),.2),I(G(16.25,R+4.44,Me),G(19.2,R+4.36,Me),.3);let ft=G(23.36,R+11.1,Me),Je=G(24.9,R+10.5,Me);h.string(ft,Je),O.push(Je),I(G(19.2,R+4.36,Me),Je,-.5,14)});let be=G(23,R+14.4,D+(J?4.5:-4.5));O[`g${J}`]=be}),_("caseta",-25,R,-17.5,0,1,"#e8e6e0"),T("pickup",-27,R,14.5,.55),_("materiales",-20,R,18,.3);{let we=(Ce,Me)=>_(Ce,-22.8+Me*Math.cos(1.15),R+1.13,4.2-Me*Math.sin(1.15),1.15);_("camion_plataforma",-22.8,R,4.2,1.15),M.push(zn(-22.8-.6*Math.cos(1.15),R+.012,4.2+.6*Math.sin(1.15),1.15,1.32)),we("tarima_sacos",.3),we("tarima_bloque",-1.05),we("tarima_bloque",-2.4),we("tarima_cajas",-3.6)}[["tarima_bloque",-13.2,17.6,.1],["tarima_bloque",-11.7,17.8,.04],["tarima_sacos",-13.1,19.1,.12],["tarima_sacos",-11.6,19.3,-.05],["tarima_cajas",-10,18.1,.2],["tarima_bloque",-4.6,18.6,-.08],["tarima_cajas",-3,18.7,.1]].forEach(([D,J,be,we])=>_(D,J,R,be,we)),_("carrete",-7.6,R,18.7,.5),_("carrete",-6.9,R,17.2,1,.82);let W=(D,J,be,we,Ce)=>{let Me=(Je,rt)=>{for(let at=0;at<Je;at++)rt(at)},gt=Math.round((J-D)/3),ft=Math.round((we-be)/3);Me(gt,Je=>{_("cerca",D+Je*3,Ce,we),_("cerca",J-Je*3,Ce,be,p)}),Me(ft,Je=>{_("cerca",J,Ce,we-Je*3,m),_("cerca",D,Ce,be+Je*3,-m)})};W(-34,32,-24,21,R),[[-33,-23],[31,-23],[31,20]].forEach(([D,J],be)=>{h.rod(G(D,R,J),G(D,R+8.5,J),.07),_("luminaria",D,R+8.4,J,be<2?0:p)}),S="lin";let V=[66,123,180,237,292],Q=V.map((D,J)=>{let be=[-3,-7,-5,-9,-4][J],we=Wn(D,be)-.1,Ce=G(D,we,be),Me=.95+J%2*.06,gt=[[0,3.6],[6,2.9],[11,2.32],[15.2,1.83],[18.6,1.44],[21.4,1.12],[23.6,1.08],[25.8,1.03],[28,.98],[30.2,.93],[32.4,.86],[36.2,.05]].map(([Je,rt])=>[Je*Me,rt]);h.lattice(Ce,gt.slice(0,4),.2,.1,void 0,{k:!1}),h.lattice(Ce,gt.slice(3),.15,.075);for(let Je of[-3.6,3.6])for(let rt of[-3.6,3.6]){let at=Wn(D+Je,be+rt);h.box(D+Je,at-.8,be+rt,.95,1.3,.95,"#ffffff","block"),we>at+.4&&h.bar(G(D+Je,at+.4,be+rt),G(D+Je,we+.15,be+rt),.2)}let ft=[];return[[21.4,6.2],[25.8,7.4],[30.2,5.4]].forEach(([Je,rt])=>{Je*=Me;for(let at of[-1,1]){let nt=G(D,we+Je,be+at*rt),Tt=1.05;for(let qe of[-Tt,Tt]){h.bar(G(D+qe,we+Je,be+at*Tt),nt,.11),h.bar(G(D+qe*.92,we+Je+1.85,be+at*Tt*.95),nt,.085);for(let w of[.3,.55,.78]){let k=G(D+qe*(1-w),we+Je,be+at*ht(Tt,rt,w)),ee=G(D+qe*.92*(1-w),we+Je+1.85*(1-w),be+at*ht(Tt*.95,rt,w));h.bar(k,ee,.05)}}for(let qe of[.3,.55,.78])h.bar(G(D+Tt*(1-qe),we+Je,be+at*ht(Tt,rt,qe)),G(D-Tt*(1-qe),we+Je,be+at*ht(Tt,rt,qe)),.05);let Nn=nt.clone().setY(nt.y-.2),Ft=nt.clone().setY(nt.y-1.9);h.rod(nt,Nn,.02),h.string(Nn,Ft),h.box(Ft.x,Ft.y-.12,Ft.z,.5,.06,.06),ft.push(Ft.setY(Ft.y-.1));for(let qe of[-1.5,1.5])h.rod(G(Ft.x+qe-.16,Ft.y-.1,Ft.z),G(Ft.x+qe+.16,Ft.y-.1,Ft.z),.012),h.rod(G(Ft.x+qe-.2,Ft.y-.1,Ft.z),G(Ft.x+qe-.11,Ft.y-.1,Ft.z),.035),h.rod(G(Ft.x+qe+.11,Ft.y-.1,Ft.z),G(Ft.x+qe+.2,Ft.y-.1,Ft.z),.035)}}),ft.push(G(D,we+36.2*Me,be)),h.box(D,we+3,be+3.3,.5,.4,.03,"#ffffff"),ft}),Y=[[0,2,4],[1,3,5]];C.forEach((D,J)=>P.forEach((be,we)=>g.add(O[J*3+we],Q[0][Y[J][we]],1.4,.02,26))),[0,1].forEach(D=>g.add(O[`g${D}`],Q[0][6],1,.009,20,0));for(let D=0;D<Q.length-1;D++)for(let J=0;J<7;J++)g.add(Q[D][J],Q[D+1][J],J===6?1.8:3.2,J===6?.009:.02,32,J!==6);let Z=Rp(f,d,u,e.view);H(318,[-7,7],9.6,Xe);let $=[-3,0,3].map(D=>{let J=G(318.36,Xe+9.1,D),be=G(319.8,Xe+8.6,D);h.string(J,be);let we=G(317.64,Xe+9.1,D),Ce=G(316.2,Xe+8.7,D);return h.string(we,Ce),g.add(Ce,be,.9,.017,12),[Ce,be]});_("trafo",330,Xe-.3,11.5,0,.74);for(let D=0;D<6;D++)g.add(Q[4][D],$[[0,2,0,2,1,1][D]][0],1.2,.02,22);[-1.75,0,1.75].forEach((D,J)=>g.add($[J][1],G(330+D*1.22*.74,Xe+4.6,11.5+1.05*.74),.9,.015,14)),W(312,342,-11,19,Xe);let Ee=[];for(let D=0;D<9;D++)Ee.push(Vn.x0+D*Vn.step);let We=Ee.map((D,J)=>(_(J%2?"poste_trafo":"poste",D,Xe,-1),[1.12,-.42,-1.12].map(be=>G(D+.17,Xe+11.2,-1+be)).concat(G(D+.26,Xe+7.6,-1))));for(let D=0;D<3;D++)g.add($[2-D][1],We[0][D],.7,.012,18);for(let D=0;D<We.length-1;D++)for(let J=0;J<4;J++)g.add(We[D][J],We[D+1][J],J===3?.8:.6,J===3?.022:.011,18);for(let D=0;D<We.length-1;D++)g.add(G(Ee[D],Xe+6.38,-.8),G(Ee[D+1],Xe+6.38,-.8),.9,.02,16,0);Ee.forEach((D,J)=>{J!==1&&(_("luminaria",D,Xe+7.05,-.82,0),e.lamps.push(G(D,Vn.y+.05,Vn.z)))}),S="pue";let ne=["#f0e6d0","#e9d2a8","#d9e3ea","#e8c9b4","#cfe0d4","#f3efe6","#b9cfe2","#ecdca6","#e3b8a0","#c9d6c0"],Ae=["casa_a","casa_b","casa_c","casa_d"],le=0,Te=0,ge=(D,J,be,we)=>fi.porch.set([J,be,we,1],D*4),je=(D,J,be,we,Ce=[])=>{for(let Me=be,gt=0;Me<we;Me+=13.2,gt++){let Je=Ce[gt]||Ae[(le*7+gt*3+(gt>>1))%4],rt=Math.cos(J);_(Je,Me,Xe,D,J,1,ne[(le*3+gt*7)%10]),le++;let at={casa_a:[-.125,3.95],casa_b:[.925,4.25],casa_c:[1.7,4.35],casa_d:[1.075,4.75]}[Je];at&&ge(Te*Oi.n+gt,Me+at[0]*rt,D+(at[1]-.1)*rt,Me)}Te++};je(-14.5,0,405,560),je(-28,p,405,560),t.lite&&(S="pue2"),je(-55,0,403,560,[,"edificio_a",,,"edificio_b",,,"edificio_a",,,,"edificio_b"]),je(-73,p,405,560,[,,,"edificio_b",,,,,"edificio_a"]),S="pue",[0,2,4,6,8,10].forEach((D,J)=>{let be=405+D*13.2,we=We[Math.min(8,Math.max(2,Math.round((be-346)/26)))][3];g.add(we,G(be+1.5,Xe+3.3,-10.3),.5,.012,12)}),T("sedan",446,Xe+.06,6,0,"#3c5a86"),T("pickup",522,Xe+.06,5.6,0),_("pulperia",500,Xe,-2.6,0,1,"#7fc4d6"),ge(Va*Oi.n,500,-.75,500),T("sedan",424,Xe+.05,-38.5,p,"#9aa3ab"),T("pickup",520,Xe+.05,-41.5,0);let ot=Ee[1];_("camion_canasta",ot-.6,Xe+.06,4.95,0),_("canasta_brazo",ot-1.7,Xe+1.11,4.95,1.27);for(let D=0;D<6;D++)_("cono",ot-6+D*2.6,Xe+.065,6.7+(D===0||D===5?-.9:0));let Ke=484,dt=13.9;_("murete",Ke,Xe,dt),_("medidor_cara",Ke,Xe,dt),_("medidor_vidrio",Ke,Xe,dt);{let D=G(Ke+.02,Xe+5.42,dt+.55);g.add(We[5][3],D,.9,.014,20)}let _e=rl(t.lite?512:1024,t.lite?512:1024),De=new Hs(_e);De.flipY=!1,De.colorSpace=Qt,De.anisotropy=8,d.caratula=new Nt({map:De,emissiveMap:De,emissive:"#ffffff",emissiveIntensity:.05,roughness:.5,color:"#a9aeb6"}),e.face=d.caratula;let xe=_e.getContext("2d");xe.scale(_e.width/1024,_e.width/1024);let Et=48213.4,z=0,F=()=>{Et+=.1,z++;let D=(Ce,Me)=>xe.font=`${Ce} ${Me}px Saira, sans-serif`;xe.fillStyle="#e9edf2",xe.fillRect(0,0,1024,1024),xe.strokeStyle="#c3cad3",xe.lineWidth=6,xe.beginPath(),xe.arc(512,512,488,0,7),xe.stroke(),xe.textAlign="center",xe.fillStyle="#0b1e66",D(700,74),xe.fillText("ENERGY",512,180),D(500,28),xe.fillText("MEDIDOR ELECTR\xD3NICO MULTIFUNCI\xD3N",512,222),xe.fillStyle="#23282f",xe.beginPath(),xe.roundRect(206,258,612,282,22),xe.fill();let J=xe.createLinearGradient(0,280,0,520);J.addColorStop(0,"#b9c8a4"),J.addColorStop(1,"#a5b58f"),xe.fillStyle=J,xe.beginPath(),xe.roundRect(232,282,560,234,10),xe.fill();let be=(Ce,Me,gt,ft,Je,rt)=>{let at=[[1,1,1,1,1,1,0],[0,1,1,0,0,0,0],[1,1,0,1,1,0,1],[1,1,1,1,0,0,1],[0,1,1,0,0,1,1],[1,0,1,1,0,1,1],[1,0,1,1,1,1,1],[1,1,1,0,0,0,0],[1,1,1,1,1,1,1],[1,1,1,1,0,1,1]][Ce],nt=ft*.17,Tt=Je/2;[[nt,0,ft-2*nt,nt],[ft-nt,nt,nt,Tt-nt*1.2],[ft-nt,Tt+nt*.2,nt,Tt-nt*1.2],[nt,Je-nt,ft-2*nt,nt],[0,Tt+nt*.2,nt,Tt-nt*1.2],[0,nt,nt,Tt-nt*1.2],[nt,Tt-nt/2,ft-2*nt,nt]].forEach(([Nn,Ft,qe,w],k)=>{xe.fillStyle=at[k]?"#1c2418":"rgba(28,36,24,.07)",xe.fillRect(Me+Nn,gt+Ft,qe,w)})};[...Et.toFixed(1).replace(".","")].forEach((Ce,Me)=>be(+Ce,262+Me*80+(Me===5?12:0),336,60,118)),xe.fillStyle="#1c2418",xe.fillRect(664,444,11,11),D(600,34),xe.textAlign="right",xe.fillText("kWh",780,500),xe.textAlign="left",D(600,26),xe.fillText("240 V",256,318),xe.fillText("A  B  N",400,318),xe.fillText(["\u25B8","\u25B8\u25B8","\u25B8\u25B8\u25B8"][z%3],690,318),xe.fillText("01  ENERG\xCDA ACTIVA",256,500),xe.fillStyle="#0b1e66",xe.textAlign="center",D(600,34),xe.fillText("CL200   240 V   3W   60 Hz",512,606),D(500,27),xe.fillText("TIPO 2S   TA 30   Kh 1",512,646),xe.fillStyle="#fff",xe.fillRect(300,676,424,122),xe.fillStyle="#14161a";let we=322;for(let Ce=0;we<700;Ce++){let Me=[3,6,3,9,4,3,7][Ce*5%7];Ce%2===0&&xe.fillRect(we,690,Me,66),we+=Me}D(500,26),xe.fillText("504  2564  9918",512,786),xe.fillStyle=z%2?"#d11a1a":"#5a1212",xe.beginPath(),xe.arc(250,736,13,0,7),xe.fill(),xe.fillStyle="#2c333b",xe.beginPath(),xe.arc(774,736,24,0,7),xe.fill(),xe.fillStyle="#0c0f12",xe.beginPath(),xe.arc(774,736,15,0,7),xe.fill(),De.needsUpdate=!0};F(),await n(),S="tel";let re=586,ie=-20,ce=(D,J=6)=>be=>Math.floor(be/D*J)%2?"#f1f2f2":"#c43d16";_("cimiento",re,Xe,ie),_("armado",571,Xe,-28),_("materiales",597,Xe,-3.5,.4),_("reflector",578.5,Xe,-11.5,2.35),_("reflector",597.5,Xe,-28,-.9),_("materiales",604,Xe,-24,1.9);let fe="#c43d16",Ie="#f1f2f2",L=(D,J,be,we)=>{let Ce=([Je,rt],at)=>G(J.x+(at===0||at===3?-rt:rt),J.y+Je,J.z+(at<2?rt:-rt)),Me=(Je,rt,at=.5)=>Je.clone().lerp(rt,at),gt=be.length-1,ft=(Je,rt,at)=>{D.rod(Je.clone().add(G(0,-.035*at,0)),Je.clone().add(G(0,.02*at,0)),.23,rt);for(let nt=0;nt<8;nt++){let Tt=nt*p/4;D.rod(G(Je.x+Math.cos(Tt)*.185,Je.y-.06,Je.z+Math.sin(Tt)*.185),G(Je.x+Math.cos(Tt)*.185,Je.y+.06,Je.z+Math.sin(Tt)*.185),.018,"#9aa2a8")}};for(let Je=0;Je<gt;Je++){let rt=be[Je],at=be[Je+1],nt=we(Je);for(let qe=0;qe<4;qe++){let w=(qe+1)%4,k=Ce(rt,qe),ee=Ce(at,qe),j=Ce(rt,w),te=Ce(at,w),Ne=Me(ee,te),st=qe%2?[.03,.46,.46]:[.46,.46,.03];D.rod(k,ee,.115,nt),ft(k,nt,1),ft(ee,nt,-1),D.bar(k,Ne,.13,nt),D.bar(j,Ne,.13,nt),D.bar(ee,te,.12,nt);for(let[Ge,$e]of[[k,ee],[j,te]]){let ct=Me(Ge,Ne,.5),yt=Me(Ge,Ne,.75);D.bar(Me(Ge,$e,.5),ct,.07,nt),D.bar($e,ct,.07,nt),D.bar(Me($e,Ne,.5),yt,.06,nt)}D.box(Ne.x,Ne.y-.3,Ne.z,...st,nt);for(let[Ge,$e]of[[k,.16],[j,.16],[ee,-.62],[te,-.62]])D.box(ht(Ge.x,Ne.x,.06),Ge.y+$e,ht(Ge.z,Ne.z,.06),st[0]*(qe%2?1:.85),.42,st[2]*(qe%2?.85:1),nt);D.bar(Ne,Me(Ce(at,w),Ce(at,(w+1)%4)),.075,nt)}let Tt=G(J.x,J.y+rt[0],J.z+rt[1]-.28),Nn=G(J.x,J.y+at[0],J.z+at[1]-.28),Ft=Math.round((at[0]-rt[0])/.3);for(let qe of[-.22,.22])D.rod(Tt.clone().add(G(qe,0,0)),Nn.clone().add(G(qe,0,0)),.022,"#d6dbdf");for(let qe=0;qe<Ft;qe++){let w=Me(Tt,Nn,(qe+.5)/Ft);D.rod(w.clone().add(G(-.22,0,0)),w.clone().add(G(.22,0,0)),.014,"#d6dbdf")}for(let qe=0;qe<3;qe++){let w=Me(Tt,Nn,(qe+.5)/3),k=[];for(let ee=0;ee<=6;ee++){let j=p*ee/6;k.push(G(w.x+Math.cos(j)*.36,w.y,w.z-Math.sin(j)*.62))}for(let ee=0;ee<6;ee++)D.rod(k[ee],k[ee+1],.013,"#d6dbdf")}for(let qe of[.3,.5,.7]){let w=G(Math.cos(p*qe)*.36,0,-Math.sin(p*qe)*.62);D.rod(Tt.clone().add(w),Nn.clone().add(w),.011,"#d6dbdf")}for(let qe=0;qe<4;qe++)D.rod(G(J.x+.42+qe*.06,J.y+rt[0],J.z+rt[1]-.2),G(J.x+.42+qe*.06,J.y+at[0],J.z+at[1]-.2),.02,"#1b1d21")}},Be=G(re,Xe+1.42,ie);L(h,Be,[[0,3],[3.2,2.74],[6.4,2.48]],D=>D?Ie:fe);{let D=Be.y+6.4,J=2.3;for(let be=0;be<13;be++)h.box(re-J+.18+be*.355,D+.02,ie+1.05,.33,.04,1.7,"#8f979d");for(let be of[-J,0,J])for(let we of[.25,1.9])h.rod(G(re+be,D,ie+we),G(re+be,D+1.05,ie+we),.024,"#e0a51c");for(let be of[.55,1.05]){h.rod(G(re-J,D+be,ie+1.9),G(re+J,D+be,ie+1.9),.02,"#e0a51c");for(let we of[-J,J])h.rod(G(re+we,D+be,ie+.25),G(re+we,D+be,ie+1.9),.02,"#e0a51c")}}let ve=G(re+7.81,0,ie+7.81),ke=G(.55,0,.835);_("grua_base",ve.x+ke.x*1.55,Xe,ve.z+ke.z*1.55,Math.atan2(-ke.z,ke.x)),_("grua_torre",ve.x,Xe+1.5,ve.z,p*.75);let he=new Rt,mt=new er(d),He=Xe+1.5+e.tip[1];he.position.set(re,He,ie),u.add(he),L(mt,G(0,10.9-He,0),[[0,2.46],[2.5,2.26],[5,2.06]],D=>D?Ie:fe);let Ve=18.4-He;for(let D of[-2.05,2.05])for(let J of[-2.05,2.05])mt.rod(G(0,Ve-.85,0),G(D,15.9-He,J),.016,"#4a4f55");for(let D of[-.09,.09])mt.rod(G(D,Ve+.1,0),G(D,-.2,0),.011,"#4a4f55");mt.build(he);{let D={grua_gancho:[[zn(0,Ve,0,.4)]]};r(()=>N(he,D))}T("pickup",577,Xe,-41,.32);for(let D=0;D<5;D++)_("cono",566+D*4.2,Xe,1.5);let A=ni,y=A.y+.25,q=46;h.box(A.x,A.y-.8,A.z,20,1.02,18,"#ffffff","block"),W(A.x-9,A.x+9,A.z-9,A.z+9,A.y+.2);let Re=[];for(let D=0;D<=15;D++){let J=D/15;Re.push([q*(1-Math.pow(1-J,1.14)),ht(2.7,.62,Math.pow(J,.82))])}h.lattice(G(A.x,y,A.z),Re,.17,.078,ce(q,7));for(let D of[-2.7,2.7])for(let J of[-2.7,2.7])h.box(A.x+D,A.y+.1,A.z+J,.9,.4,.9,"#ffffff","block");let me=D=>{let J=1-Math.pow(1-Yt(D/q),.8771929824561404);return ht(2.7,.62,Math.pow(J,.82))};for(let D=0;D<40;D++){let J=D*q/40,be=me(J)+.12,we=me(J+q/40)+.12;for(let Ce of[-.2,.2])h.rod(G(A.x+Ce,y+J,A.z+be),G(A.x+Ce,y+J+q/40,A.z+we),.02,"#9aa2a8");for(let Ce=0;Ce<4;Ce++){let Me=Ce/4,gt=ht(be,we,Me);h.rod(G(A.x-.2,y+J+Me*q/40,A.z+gt),G(A.x+.2,y+J+Me*q/40,A.z+gt),.011,"#9aa2a8")}for(let Ce=0;Ce<6;Ce++)h.rod(G(A.x-.5-Ce*.055,y+J,A.z+be-.08),G(A.x-.5-Ce*.055,y+J+q/40,A.z+we-.08),.02,"#1b1d21");h.bar(G(A.x-.86,y+J,A.z+be-.11),G(A.x+.25,y+J,A.z+be-.11),.04,"#9aa2a8")}for(let D of[q-1.9,q-8.4])for(let J=0;J<3;J++){let be=J*p*2/3+.5,we=Math.sin(be),Ce=Math.cos(be),Me=1.75;for(let gt of[-.75,.75]){h.rod(G(A.x+we*.4,y+D+gt,A.z+Ce*.4),G(A.x+we*Me,y+D+gt,A.z+Ce*Me),.045),h.rod(G(A.x+we*Me+Ce*1.55,y+D+gt,A.z+Ce*Me-we*1.55),G(A.x+we*Me-Ce*1.55,y+D+gt,A.z+Ce*Me+we*1.55),.042);for(let ft of[-1,1])h.rod(G(A.x+we*.5,y+D+gt,A.z+Ce*.5),G(A.x+we*Me+Ce*ft*1.2,y+D+gt,A.z+Ce*Me-we*ft*1.2),.03)}for(let gt of[-1,0,1])_("antena",A.x+we*(Me+.06)+Ce*gt*1.32,y+D,A.z+Ce*(Me+.06)-we*gt*1.32,be)}let ze=Wn(En.x,En.z),Ue=G(En.x,ze+26,En.z),de=G(A.x,y+32,A.z),ue=Ue.clone().sub(de).setY(0).normalize(),Fe=(D,J,be)=>{let we=me(D)+.55,Ce=Math.sin(J),Me=Math.cos(J);return _("parabola",A.x+Ce*we,y+D,A.z+Me*we,J,be),h.rod(G(A.x+Ce*(we-.5),y+D+.4,A.z+Me*(we-.5)),G(A.x+Ce*we,y+D+.4,A.z+Me*we),.04),h.rod(G(A.x+Ce*(we-.5),y+D-.4,A.z+Me*(we-.5)),G(A.x+Ce*we,y+D-.4,A.z+Me*we),.04),G(A.x+Ce*(we+1.05*be),y+D,A.z+Me*(we+1.05*be))},B=Fe(32,Math.atan2(ue.x,ue.z),1.45);Fe(27,-1.45,1),Fe(34.5,1.05,1.1),Fe(24,-.45,1.15),Fe(29.5,.25,.85),h.lattice(G(En.x,ze-.3,En.z),[[0,2],[5,1.7],[10,1.4],[15,1.1],[20,.85],[25,.7],[28,.6]],.2,.1,ce(28,4));let pe=Math.atan2(-ue.x,-ue.z),K=G(En.x+Math.sin(pe)*2,Ue.y,En.z+Math.cos(pe)*2);_("parabola",En.x+Math.sin(pe)*1.1,Ue.y,En.z+Math.cos(pe)*1.1,pe,1.8);for(let D=0;D<4;D++)_("gabinete",A.x-6.2+D*1.35,A.y+.22,A.z+5.6,0,1.25);_("planta",A.x+5.8,A.y+.22,A.z-5.8,0),_("bastidor",A.x-4.2,A.y+.22,A.z+3.9,0),h.rod(G(A.x,y+q,A.z),G(A.x,y+q+3.4,A.z),.025),e.beacons.push(G(A.x+.55,y+q+.35,A.z+.55),G(Ue.x,Ue.y+2.6,Ue.z),G(A.x-me(23)-.1,y+23,A.z+me(23)+.1)),h.rod(G(A.x+.55,y+q,A.z+.55),G(A.x+.55,y+q+.25,A.z+.55),.04);let ye={};for(let D in x){ye[D]=new Rt,ye[D].isWorld=!0,u.add(ye[D]);let J=()=>N(ye[D],x[D],!0,D==="pue2");D==="sub"||D==="bosque"?(await n(),J()):r(J)}await n(),h.build(u),g.build(u),wi(M,u);let Se=D=>{ye.sub.visible=D<2.3,ye.pue.visible=D>1.95,ye.pue2&&(ye.pue2.visible=D>1.95),ye.tel.visible=D>2.4};await n();let X=_p(l,u,{sombrero:{bone:"Bip01_Head",make:()=>{let D=new xt(new Gs([[0,12.5],[6,12.3],[8.6,10],[9.6,4.2],[10,3.4],[17,2.4],[20.5,4.4],[20.7,4],[17,1.8],[9.8,2.6]].map(([be,we])=>new it(be,we)),26),new Nt({color:"#cbb078",roughness:.9,side:Kt})),J=new Rt;return D.castShadow=!0,D.rotation.z=-m,D.position.set(9.5,0,0),J.add(D),J}},bolsa:{bone:"Bip01_R_Hand",make:()=>{let D=new Rt,J=new Nt({color:"#d9dde2",roughness:.6}),be=new xt(new _n(24,13,26),J);be.castShadow=!0,be.position.set(30,0,0),D.add(be);for(let we of[-1,1]){let Ce=new xt(new ya(7,.5,5,12,Math.PI),J);Ce.rotation.set(m,0,-m),Ce.position.set(18,we*5,0),D.add(Ce)}return D}},tablilla:{bone:"Bip01_L_Hand",make:()=>{let D=new Rt;return f.tablilla.forEach(J=>{let be=new xt(J.geometry,d[J.material]);be.applyMatrix4(J.matrix),D.add(be)}),D.scale.setScalar(100),D.rotation.set(...e.board.r),D.position.set(...e.board.p),D.traverse(J=>J.castShadow=!0),D}}}),se=X.add,Pe=G(ot-1.7,0,4.95);se({who:"ingeniera",clip:"revisa",x:-7.2,y:R,z:13.4,ry:-1.9,hold:"tablilla",t:2}),se({who:"obrero",clip:"senala",x:-8.7,y:R,z:12.7,ry:1,t:4}),se({who:"electricista",clip:"trabaja",x:6.1,y:R,z:7,ry:m,t:1}),se({who:"obrero",clip:"camina",x:0,y:R,z:16,walk:[[-12,14.6],[14,14.6],[15.4,15.4],[14,16.2],[-12,16.2],[-13.4,15.4]],t:4}),se({who:"electricista",clip:"camina",x:0,y:R,z:-1,walk:[[14,.4],[-6,.4],[-7.6,-.9],[-6,-2.2],[14,-2.2],[15.6,-.9]],t:1});{let D=(J,be)=>Wn(J,be);se({who:"obrero",clip:"habla",x:146.2,y:D(146.2,7.4),z:7.4,ry:-1.1,t:3}),se({who:"electricista",clip:"escucha",x:144.9,y:D(144.9,8.1),z:8.1,ry:1.9,t:7}),se({who:"ingeniera",clip:"mira",x:144.8,y:D(144.8,6),z:6,ry:.8,t:1})}let oe=e.bucket,Le=1.27;se({who:"electricista",clip:"trabaja",x:Pe.x+Math.cos(Le)*oe[0],y:Xe+1.11+oe[2],z:Pe.z-Math.sin(Le)*oe[0],ry:p-.3,t:5}),se({who:"obrero",clip:"senala",x:ot-5.2,y:Xe+.06,z:6.6,ry:2.3,t:9}),se({who:"ingeniera",clip:"revisa",x:ot-6.6,y:Xe+.06,z:6,ry:1.9,hold:"tablilla",t:6});let Ye=null;r(()=>{Ye=Tp(f,d,u,e.view,{x0:590,x1:335,y:Xe+.06,z:9,speed:10.5,paint:"#8c2f2a"})});{let D=new Rt,J=(be,we,Ce,Me)=>{let gt=new xt(new Ci(be,be,we,12).translate(0,Ce+we/2,0),Me);gt.castShadow=!0,D.add(gt)};J(.0034,.165,0,d.cromo),J(.0105,.014,.158,d.negro),J(.0148,.098,.17,d.amarillo),J(.0158,.02,.196,d.negro),J(.0128,.012,.266,d.negro),D.traverse(be=>{be.userData.noMirror=!0}),u.add(D),se($v(Ke,dt,D))}{let D=(Me,gt,ft,Je)=>{let rt={obrero:"#8a5a3c",electricista:"#4a2c1e",ingeniera:"#b98262"}[Me];se({who:Me,y:Xe+.2,dress:{shirt:gt,pants:ft,skin:rt,hair:Me==="ingeniera"?"#1d120c":"",band:Je.band,long:Je.long},...Je})},J=(Me,gt,ft,Je=.42)=>[[Me,ft-Je],[gt,ft-Je],[gt+.8,ft],[gt,ft+Je],[Me,ft+Je],[Me-.8,ft]],be="#2f466e",we="#4b4438",Ce="#1f242c";D("electricista","#c9402f",be,{clip:"camina",walk:J(392,452,3.15),t:20}),D("ingeniera","#e7d9c4",be,{clip:"camina",walk:J(392,452,3.15,.2),t:20.4,s:.94}),D("obrero","#3f7a5a",we,{clip:"camina",walk:J(430,512,3.1),t:66,hat:"sombrero",long:1,s:.97}),D("ingeniera","#b5495b",Ce,{clip:"camina",walk:J(404,470,11.75),t:30,hold:"bolsa",s:.93}),D("electricista","#e9ecef",Ce,{clip:"camina",walk:J(462,556,3.2),t:14,band:1}),D("obrero","#d8b13a",be,{clip:"camina",walk:J(520,562,3),t:6,s:.96}),D("ingeniera","#4f7fb8",be,{clip:"habla",x:455.6,y:Xe,z:.4,ry:1.9,t:3,s:.94}),D("obrero","#ece7dc",we,{clip:"escucha",x:456.9,y:Xe,z:-.1,ry:-1.3,t:5,hat:"sombrero"}),D("electricista","#2f6f73",Ce,{clip:"escucha",x:456.2,y:Xe,z:-1.1,ry:.1,t:9,band:1}),D("ingeniera","#d98a4a",Ce,{clip:"habla",x:412.4,y:Xe,z:-.6,ry:1.2,t:8,s:.92}),D("ingeniera","#6b4d86",be,{clip:"escucha",x:413.6,y:Xe,z:-.2,ry:-1.8,t:2,s:.95}),D("obrero","#b9c7d6",be,{clip:"mira",x:499.2,y:Xe,z:-.1,ry:3,t:1,s:.97}),D("ingeniera","#cf5f6d",be,{clip:"habla",x:500.5,y:Xe,z:.1,ry:3.4,t:6,s:.93}),D("electricista","#f0efe8",Ce,{clip:"escucha",x:500,y:Xe+.1,z:-3,ry:0,t:4}),D("obrero","#7d8b4e",we,{clip:"habla",x:538.5,y:Xe,z:.3,ry:.9,t:7}),D("electricista","#d5533f",be,{clip:"escucha",x:539.7,y:Xe,z:.9,ry:-2.2,t:3})}se({who:"obrero",clip:"senala",x:re-6.2,y:Xe,z:ie+9,ry:2.6,t:12}),se({who:"ingeniera",clip:"revisa",x:re-7.7,y:Xe,z:ie+8.3,ry:2.2,hold:"tablilla",t:3}),se({who:"electricista",clip:"agachado",x:re-3,y:Xe+.33,z:ie+4.5,ry:p,t:2}),se({who:"obrero",clip:"trabaja",x:571.5,y:Xe+.02,z:-23.3,ry:p,t:6}),se({who:"electricista",clip:"camina",x:575,y:Xe,z:-12,walk:[[566,-13.4],[575,-11.4],[589,-10.6],[591,-9.2],[589,-7.8],[575,-7.6],[566,-9.4],[564,-11.4]],t:2}),se({who:"electricista",clip:"trabaja",x:A.x-3.5,y:A.y+.22,z:A.z+6.9,ry:p,t:3}),se({who:"obrero",clip:"mira",x:A.x+1.5,y:A.y+.22,z:A.z+6.5,ry:.4}),se({who:"electricista",clip:"senala",x:re-1.3,y:Xe+1.42+6.45,z:ie+1.1,ry:.5,t:5});let ae={uT:e.t,uRes:e.wire.uRes},Qe=t.lite?.6:1,vt=[[2.35,3.62,qr(u,ae,{at:[ot-.02,Xe+11.02,-.12],dir:[-.1,.55,.5],n:Math.round(210*Qe),speed:5,spread:.95,life:1.9,period:2.3,burst:.7,chance:.8,floor:Xe+.1,width:.03,px:1.4,power:24,hot:"#ff7a1c",core:"#ffe9c4",flare:.8})],[4.3,5.75,qr(u,ae,{at:[re-3,Xe+1.3,ie+3.45],dir:[.45,.8,.75],n:Math.round(260*Qe),speed:5.4,spread:.75,life:1.3,period:1.9,burst:1.3,chance:.88,floor:Xe+.32,width:.026,px:1.3,power:20,hot:"#ff7a1c",core:"#ffe9c4",flare:.75})],[1.3,2.75,Ep(u,ae,{at:[146,3.4,20],size:[46,6.4,30],n:Math.round(240*Qe),sun:e.sunDir})]],At=(D,J)=>{for(let[be,we,Ce]of vt)Ce.visible=!J&&D>be&&D<we},Dt=(D,J)=>Ye?.(D,J),rn=s.kit2.then(D=>Object.assign(f,D)),si=async D=>{await rn;for(let J of i)await D(),J()},Fn=D=>{he.rotation.set(Math.sin(D*.62)*.012,Math.sin(D*.31)*.1,Math.sin(D*.5+1)*.012)};return rn.catch(()=>{}),{root:u,P:f,full:rn,more:si,sparks:At,read:F,crew:X,wind:Fn,zone:Se,drive:Z,cars:Dt,M:d,link:{from:B,to:K}}}function Pp(s,e,t){let n=p=>({value:new Ze(p)}),i={uTop:n("#fff"),uHor:n("#fff"),uLow:n("#444"),uSun:n("#fff"),uDusk:n("#000"),uDir:{value:new U(0,1,0)},uDisc:{value:1},uStar:{value:0},uCloud:{value:.5},uT:{value:0},tN:{value:e},tC:{value:t}},r=p=>new xt(new Vs(1600,40,28),new Bt({side:wn,depthWrite:!1,uniforms:i,vertexShader:"varying vec3 d; void main(){ d = position; vec4 p = projectionMatrix * vec4( mat3( modelViewMatrix ) * position, 1. ); gl_Position = p.xyww; gl_Position.z = p.w * .999999; }",fragmentShader:`varying vec3 d; uniform vec3 uTop, uHor, uLow, uSun, uDir, uDusk; uniform float uDisc, uStar, uCloud, uT; uniform sampler2D tN, tC; float h( vec3 p ){ return fract( sin( dot( p, vec3( 12.99, 78.23, 37.72 ) ) ) * 43758.5453 ); }
      void main(){ vec3 n = normalize( d ); float y = n.y, s = max( dot( n, uDir ), 0. ); vec3 c = mix( uHor, uTop, pow( smoothstep( -.02, .75, y ), .58 ) );
        c += uDusk * pow( max( dot( normalize( n.xz + 1e-5 ), normalize( uDir.xz + 1e-5 ) ) * .5 + .5, 0. ), 3. ) * exp( -max( y, 0. ) * 4.2 );
        c += uSun * ( pow( s, 5. ) * .10 + pow( s, 40. ) * .22 ) * ( .35 + .65 * exp( -max( y, 0. ) * 5. ) );
        ${p?"":`vec3 g = n * 210., i = floor( g ); float st = step( .9972, h( i ) ) * smoothstep( .42, .05, length( fract( g ) - .5 ) ) * smoothstep( .03, .3, y ); c += st * uStar * ( .5 + 2. * h( i + 3. ) );
        c += uSun * uDisc * ( smoothstep( .99955, .99975, s ) * 26. + pow( s, 900. ) * 1.2 );
        if( y > .005 && uCloud > .01 ){ vec2 q = n.xz / ( 1. + y ); q.y = -abs( q.y ); vec2 t = vec2( atan( abs( n.z ), -n.x ) / 3.14159265, pow( asin( y ) / 1.3, .66667 ) ), e = ( texture2D( tN, t * vec2( 9., 3.4 ) + uT * .0011 ).rg - .5 ) * vec2( .0016, .0045 ); t += e; t.x = .5 + ( t.x - .5 ) * .985 + sin( uT * .011 ) * .006; t = clamp( t, vec2( .0005 ), vec2( .9995 ) );
          float L = texture2D( tC, vec2( t.x, clamp( t.y, .002, .998 ) * .5 + .5 ) ).r, A = smoothstep( .03, .80, texture2D( tC, vec2( t.x, clamp( t.y, .002, .998 ) * .5 ) ).r ) * uCloud; vec3 amb = uHor * .72 + uTop * .30, cl = mix( amb * .70, amb * .80 + uSun * .46, smoothstep( .24, .80, L ) ) + uDusk * .55 * smoothstep( .3, .9, L ) + uSun * pow( s, 7. ) * .45 * ( 1. - A * .5 ); cl = mix( cl, uHor, .42 * exp( -y * 11. ) );
          float ci = texture2D( tN, vec2( q.x * .9 + q.y * .5, q.y * 2.6 ) + uT * .0004 ).r * .6 + texture2D( tN, q * 3.1 ).g * .4; c = mix( c, amb + uSun * .16, smoothstep( .52, .86, ci ) * .34 * smoothstep( .10, .45, y ) * uCloud ); c = mix( c, cl, A ); }`}
        c = mix( c, uLow, smoothstep( .0, -.12, y ) * ${p?"1.":".0"} ); gl_FragColor = vec4( c, 1. ); }`})),a=r(!1);a.renderOrder=-10,a.frustumCulled=!1;let o=new Jn,c=r(!0);o.add(c);let l=new kr(s),u=()=>l.fromScene(o,0,.1,4e3).texture,d=null,f=new xt(new Xt(2,2),new Bt({depthTest:!1,depthWrite:!1,blending:Mi,uniforms:{a:{value:null},b:{value:null},k:{value:0},f:{value:0},l:{value:0}},vertexShader:"varying vec2 u; void main(){ u = position.xy; gl_Position = vec4( position.xy, 0., 1. ); }",fragmentShader:"varying vec2 u; uniform samplerCube a, b; uniform float k, l; uniform int f; void main(){ vec3 d = f == 0 ? vec3( 1., -u.y, -u.x ) : f == 1 ? vec3( -1., -u.y, u.x ) : f == 2 ? vec3( u.x, 1., u.y ) : f == 3 ? vec3( u.x, -1., -u.y ) : f == 4 ? vec3( u.x, -u.y, 1. ) : vec3( -u.x, -u.y, -1. ); gl_FragColor = mix( textureLod( a, d, l ), textureLod( b, d, l ), k ); }"})),h=new Jn,g=new In(-1,1,1,-1,0,1);return f.frustumCulled=!1,h.add(f),{mesh:a,U:i,bake:u,blend:(p,m,x)=>{d||(d=new Qs(p.mipmaps[0].width,{type:dn,minFilter:Ln,generateMipmaps:!1,depthBuffer:!1}),d.texture.mipmaps=p.mipmaps.map(_=>({..._})),d.texture.isPMREMTexture=!0);let S=f.material.uniforms;return S.a.value=p,S.b.value=m,S.k.value=x,d.texture.mipmaps.forEach((_,M)=>{S.l.value=M,d.viewport.set(0,0,_.width,_.width);for(let T=0;T<6;T++)S.f.value=T,s.setRenderTarget(d,T,M),s.render(h,g)}),s.setRenderTarget(null),d.texture}}}var Ip=new Gt;Ip.setAttribute("position",new Ct([-1,-1,0,3,-1,0,-1,3,0],3));var Qv="varying vec2 vUv; void main(){ vUv = position.xy * .5 + .5; gl_Position = vec4( position.xy, 0., 1. ); }",Xr=14,jr=(s,e,t={})=>{let n=new xt(Ip,new Bt({uniforms:s,vertexShader:Qv,fragmentShader:e,depthTest:!1,depthWrite:!1,...t}));n.frustumCulled=!1;let i=new Jn;return i.add(n),{s:i,u:s,m:n.material}},Ih=`uniform sampler2D tDepth; uniform mat4 uPI; vec3 viewAt( vec2 uv ){ float d = texture2D( tDepth, uv ).x; vec4 p = uPI * vec4( uv * 2. - 1., d * 2. - 1., 1. ); return p.xyz / p.w; }
  float ign( vec2 p ){ return fract( 52.9829189 * fract( dot( p, vec2( .06711056, .00583715 ) ) ) ); }`;function Lp(s,e){let t=new In(-1,1,1,-1,0,1),n=dn,i=(C={})=>new hn(4,4,{type:n,depthBuffer:!1,minFilter:sn,magFilter:sn,...C}),r=C=>({value:C}),a=i({depthBuffer:!0,samples:e.msaa});a.depthTexture=new yi(4,4,$n);let o=i(),c=i(),l=i(),u=e.lite?5:6,d=[...Array(u)].map(()=>i()),f=[...Array(u-1)].map(()=>i()),h={tDepth:r(a.depthTexture),uPI:r(new tt),uVI:r(new tt)},g=jr({...h,tCol:r(a.texture),uRes:r(new it),uP:r(new it),uSh:r(new it),uT:r(0),uAO:r(1),tShadow:r(null),uSM:r(new tt),uHas:r(0),uSunDir:r(new U(0,1,0)),uSunCol:r(new Ze),uVol:r(.5),uFar:r(120),uLamp:r([...Array(Xr)].map(()=>new wt)),uLampC:r([...Array(Xr)].map(()=>new U))},`precision highp sampler2DShadow; varying vec2 vUv; ${Ih} uniform mat4 uVI, uSM; uniform vec2 uRes, uP, uSh; uniform float uT, uAO, uVol, uFar, uHas; uniform sampler2D tCol; uniform sampler2DShadow tShadow; uniform vec3 uSunDir, uSunCol; uniform vec4 uLamp[ ${Xr} ]; uniform vec3 uLampC[ ${Xr} ];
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
      for( int i = 0; i < ${Xr}; i ++ ){ vec4 l = uLamp[ i ]; if( l.w <= 0. ) continue; vec3 q = ro - l.xyz; float b = dot( rd, q ), c2 = dot( q, q ), s = 1. / sqrt( max( c2 - b * b, .012 ) ); vol += uLampC[ i ] * l.w * s * ( atan( ( D + b ) * s ) - atan( b * s ) ); }
      gl_FragColor = vec4( vol + gi, ao ); }`),v=jr({...h,t:r(o.texture),uPx:r(new it)},`varying vec2 vUv; ${Ih} uniform sampler2D t; uniform vec2 uPx; void main(){ float z = viewAt( vUv ).z, W = 0.; vec4 s = vec4( 0. ); for( int x = -2; x <= 2; x ++ ) for( int y = -2; y <= 2; y ++ ){ vec2 u = vUv + vec2( x, y ) * uPx; float w = 1. / ( 1. + abs( viewAt( u ).z - z ) * 6. / max( -z * .06, .25 ) ); s += texture2D( t, u ) * w; W += w; } gl_FragColor = s / W; }`),p=jr({...h,t:r(a.texture),tL:r(c.texture),uFog:r(new Ze),uGlow:r(new Ze),uSunDir:g.u.uSunDir,uDens:r(.0011),uFall:r(.012)},`varying vec2 vUv; ${Ih} uniform mat4 uVI; uniform sampler2D t, tL; uniform vec3 uFog, uGlow, uSunDir; uniform float uDens, uFall;
    void main(){ vec3 c = texture2D( t, vUv ).rgb; vec4 l = texture2D( tL, vUv ); float d = texture2D( tDepth, vUv ).x; vec3 p = viewAt( vUv ), ro = uVI[3].xyz, rd = ( uVI * vec4( normalize( p ), 0. ) ).xyz; float D = length( p );
      c *= mix( l.a, 1., smoothstep( 1.2, 3., max( c.r, max( c.g, c.b ) ) ) );
      if( d < .99999 ){ float k = rd.y * uFall, od = uDens * exp( -max( ro.y, 0. ) * uFall ) * ( abs( k ) > 1e-4 ? ( 1. - exp( -D * k ) ) / k : D ); float s = pow( max( dot( rd, uSunDir ), 0. ), 6. ); c = mix( c, uFog + uGlow * s, 1. - exp( -max( od, 0. ) ) ); }
      c = min( max( c + l.rgb, vec3( 0. ) ), vec3( 60. ) ); gl_FragColor = vec4( c.r + c.g + c.b >= 0. ? c : vec3( 0. ), 1. ); }`),m=jr({t:r(null),uPx:r(new it),uFirst:r(0)},`varying vec2 vUv; uniform sampler2D t; uniform vec2 uPx; uniform float uFirst; vec3 s( float x, float y ){ return texture2D( t, vUv + vec2( x, y ) * uPx ).rgb; }
    vec3 k( vec3 c ){ float b = max( c.r, max( c.g, c.b ) ); return c * mix( 1., max( b - 1.15, 0. ) / max( b, 1e-3 ), uFirst ); }
    void main(){ vec3 a = k( s( 0., 0. ) ) * .125 + ( k( s( -1., -1. ) ) + k( s( 1., -1. ) ) + k( s( -1., 1. ) ) + k( s( 1., 1. ) ) ) * .125 + ( k( s( -2., 0. ) ) + k( s( 2., 0. ) ) + k( s( 0., -2. ) ) + k( s( 0., 2. ) ) ) * .0625 + ( k( s( -2., -2. ) ) + k( s( 2., -2. ) ) + k( s( -2., 2. ) ) + k( s( 2., 2. ) ) ) * .03125; gl_FragColor = vec4( min( a, vec3( 24. ) ), 1. ); }`),x=jr({t:r(null),tB:r(null),uPx:r(new it),uK:r(.8)},"varying vec2 vUv; uniform sampler2D t, tB; uniform vec2 uPx; uniform float uK; vec3 s( float x, float y ){ return texture2D( t, vUv + vec2( x, y ) * uPx ).rgb; } void main(){ vec3 a = s( 0., 0. ) * .25 + ( s( -1., 0. ) + s( 1., 0. ) + s( 0., -1. ) + s( 0., 1. ) ) * .125 + ( s( -1., -1. ) + s( 1., -1. ) + s( -1., 1. ) + s( 1., 1. ) ) * .0625; gl_FragColor = vec4( texture2D( tB, vUv ).rgb + a * uK, 1. ); }"),S=jr({t:r(l.texture),tB:r(f[0].texture),uBloom:r(.16),toneMappingExposure:r(1),uLift:r(new U),uGain:r(new U(1,1,1)),uSat:r(1.15),uCon:r(1.08),uVig:r(.25),uT:r(0),uPx:r(new it),uSharp:r(0)},`varying vec2 vUv; uniform sampler2D t, tB; uniform float uBloom, uSat, uCon, uVig, uT; uniform vec3 uLift, uGain; uniform vec2 uPx; uniform float uSharp;
    #include <tonemapping_pars_fragment>
    float ign( vec2 p ){ return fract( 52.9829189 * fract( dot( p, vec2( .06711056, .00583715 ) ) ) ); }
    void main(){ vec3 c = texture2D( t, vUv ).rgb;
      if( uSharp > .01 ){ vec3 a = texture2D( t, vUv + vec2( uPx.x, 0. ) ).rgb, b = texture2D( t, vUv - vec2( uPx.x, 0. ) ).rgb, d = texture2D( t, vUv + vec2( 0., uPx.y ) ).rgb, e = texture2D( t, vUv - vec2( 0., uPx.y ) ).rgb; vec3 lo = min( c, min( min( a, b ), min( d, e ) ) ), hi = max( c, max( max( a, b ), max( d, e ) ) ); c = clamp( c + ( c - ( a + b + d + e ) * .25 ) * uSharp, mix( lo, c, .35 ), mix( hi, c, .35 ) ); }
      c += texture2D( tB, vUv ).rgb * uBloom; vec2 q = vUv - .5; c *= 1. - uVig * smoothstep( .15, .75, dot( q, q ) * 1.6 ); c = AgXToneMapping( c );
      c = pow( max( c, 0. ), vec3( 1. / 2.2 ) ); c = c * uGain + uLift * ( 1. - c ); c = ( c - .5 ) * uCon + .5; float l = dot( c, vec3( .2126, .7152, .0722 ) ); c = mix( vec3( l ), c, uSat ); c = pow( clamp( c, 0., 1. ), vec3( 2.2 ) );
      gl_FragColor = vec4( c, 1. );
      #include <colorspace_fragment>
      gl_FragColor.rgb += ( ign( gl_FragCoord.xy + fract( uT ) * 60. ) - .5 ) / 160.; }`,{toneMapped:!1}),_=0,M=0,T=new it,b=(C,R)=>{if(C===_&&R===M)return;_=C,M=R,a.setSize(C,R),l.setSize(C,R);let O=Math.max(2,C>>1),I=Math.max(2,R>>1);o.setSize(O,I),c.setSize(O,I),g.u.uRes.value.set(O,I),v.u.uPx.value.set(1/O,1/I),d.forEach((H,W)=>H.setSize(Math.max(2,C>>W+1),Math.max(2,R>>W+1))),f.forEach((H,W)=>H.setSize(d[W].width,d[W].height))},E=(C,R)=>{s.setRenderTarget(R),s.render(C.s,t)};return{size:b,render:(C,R,O)=>{s.setRenderTarget(a),s.clear(),s.render(C,R),h.uPI.value.copy(R.projectionMatrixInverse),h.uVI.value.copy(R.matrixWorld),g.u.uP.value.set(R.projectionMatrix.elements[0],R.projectionMatrix.elements[5]),g.u.uSh.value.set(R.projectionMatrix.elements[8],R.projectionMatrix.elements[9]);let I=O.shadow.map;g.u.uHas.value=I?.depthTexture?1:0,I?.depthTexture&&(g.u.tShadow.value=I.depthTexture,g.u.uSM.value.copy(O.shadow.getMatrix(1))),E(g,o),E(v,c),E(p,l),d.forEach((H,W)=>{let V=W?d[W-1]:l;m.u.t.value=V.texture,m.u.uPx.value.set(1/V.width,1/V.height),m.u.uFirst.value=W?0:1,E(m,H)});for(let H=u-2;H>=0;H--){let W=H===u-2?d[u-1]:f[H+1];x.u.t.value=W.texture,x.u.tB.value=d[H].texture,x.u.uPx.value.set(1/W.width,1/W.height),E(x,f[H])}E(S,null)},compile:()=>[g,v,p,m,x,S].map(C=>{s.setRenderTarget(C===S?null:o);let R=s.compileAsync(C.s,t);return s.setRenderTarget(null),R}),light:g.u,mix:p.u,out:S.u,LAMPS:Xr,target:a}}var Tn=Math.PI,Dp=13,Fp=.38,e_={pickup:{fx:1.66,rx:-1.62,w:.8,k:1},sedan:{fx:1.36,rx:-1.34,w:.765,k:.842}},ii=s=>({value:s});function Lh(s,e,t,n,i){let{renderer:r,world:a,envs:o,tier:c}=s,{P:l,M:u,crew:d}=a,f=[],h=s.bakeAt(4.46),g=s.bakeAt(3.4),v=a.root.getObjectByName("calle").material,p=a.root.getObjectByName("acera").material,m=z=>{let F={};return re=>F[re]||=(()=>{let ie=u[re]||u.acero,ce=ie.clone(),fe=ie.onBeforeCompile;return/^(luz|ventana|follaje)$/.test(re)&&(ce.onBeforeCompile=(Ie,L)=>{fe.call(ce,Ie,L),Ie.uniforms.uLit&&(Ie.uniforms.uLit=ii(z))},ce.customProgramCacheKey=()=>"mini-"+re),re==="luz"&&(ce.emissiveIntensity=z*7),ce})()},x=new Map,S=z=>(x.has(z)||x.set(z,z.clone()),x.get(z));function _(z,{H:F,foot:re=1.2,tilt:ie=.085,night:ce=!1,dusk:fe=!1},Ie){let L=n[z],Be=L.canvas,ve=new Jn,ke=new tn(Dp,2,1,400),he=m(ce?1:0),mt=[],He={uRes:ii(new it(1,1)),uT:ii(.35),uMin:ii(1.3),uWire:ii(new Ze(ce?"#85888d":"#55585d")),uSky:ii(new Ze(ce?"#b4b6ba":"#a3a6ab")),uPulse:ii(new Ze("#2f7dff")),uPower:ii(ce?7:1.1)};ve.environment=fe?g:ce?h:o[0][1],ve.environmentIntensity=fe?1.15:ce?1.5:.85;let Ve=new Xs(fe?"#ffb489":ce?"#a9c0ff":"#ffeacb",fe?2.1:ce?1.5:4.4);Ve.position.set(ce&&!fe?22:-24,fe?24:34,26),Ve.castShadow=!0,Ve.shadow.mapSize.set(c.low?1024:2048,c.low?512:1024),Ve.shadow.bias=-6e-4,Ve.shadow.normalBias=.03,Ve.shadow.radius=2.5,ve.add(Ve,Ve.target);let A=new xt(new Xt(260,34).rotateX(-Tn/2),new Ma({color:"#050e33",opacity:fe?.3:ce?.55:.24}));A.receiveShadow=!0,ve.add(A);let y={id:z,slot:L,canvas:Be,ctx:Be.getContext("2d"),scene:ve,cam:ke,sun:Ve,H:F,own:He,ticks:mt,foot:re,tilt:ie,night:ce,dusk:fe,on:!1,dirty:!0,half:40,w:0,h:0,t:0},q=(K,{x:ye=0,y:Se=0,z:X=0,ry:se=0,s:Pe=1,tint:oe,cut:Le,parent:Ye=ve}={})=>{let ae=new Rt;ae.position.set(ye,Se,X),ae.rotation.y=se,ae.scale.setScalar(Pe);for(let Qe of l[K]){let vt=he(Qe.material);oe&&/^(repello|carro)$/.test(Qe.material)&&(vt=vt.clone(),vt.color.set(oe));let At=Le?M(Qe,Le):Qe.geometry,Dt=/^(luz|ventana)$/.test(Qe.material)?new pn(At,vt,1):new xt(At,vt);Dt.isInstancedMesh?(Dt.setMatrixAt(0,Qe.matrix),Dt.frustumCulled=!1):(Dt.matrixAutoUpdate=!1,Dt.matrix.copy(Qe.matrix));let rn=si=>{At.index=Qe.levels[Math.min(si,Qe.levels.length-1)],At.index.count||(At.index=Qe.levels[0])};Dt.onBeforeRender=()=>rn(F<7?0:1),Dt.onBeforeShadow=()=>rn(1),Dt.castShadow=!/^(logo|cristal|malla)$/.test(Qe.material),Dt.receiveShadow=Qe.material!=="cristal",ae.add(Dt)}return Ye.add(ae),ae},Re=({dress:K,...ye})=>{let Se=d.add({y:0,parent:ve,dress:K,...ye});return d.list.splice(d.list.indexOf(Se),1),Se.g.traverse(X=>{X.isMesh&&(X.frustumCulled=!1,X.castShadow=!0,K||(X.material=S(X.material)))}),Se.mixer.update(0),mt.push(X=>Se.mixer.update(X)),Se},me=(K,ye,Se,X)=>mt.push(se=>{let Pe=y.half+X;K.position.x+=ye*Se*se,K.position.x*ye>Pe&&(K.position.x=-ye*Pe)}),ze=K=>{let ye=K.dir||1,Se=Re({clip:"camina",...K,ry:ye*Tn/2});return me(Se.g,ye,d.stride()*(K.s||1),2),Se},Ue=(K,{x:ye=0,z:Se=0,dir:X=1,ry:se=X>0?0:Tn,speed:Pe=0,tint:oe}={})=>{let Le=e_[K],Ye=new Rt,ae=q(K,{tint:oe,parent:Ye}),Qe=[];Ye.position.set(ye,0,Se),Ye.rotation.y=se,ve.add(Ye);for(let vt of[Le.fx,Le.rx])for(let At of[-1,1]){let Dt=new Rt;Dt.position.set(vt,Fp*Le.k,At*Le.w),Dt.rotation.y=At>0?0:Tn,Dt.scale.setScalar(Le.k),Qe.push([q("rueda",{parent:Dt}),At]),Ye.add(Dt)}if(wi([zn(0,.012,0,0,K==="sedan"?.86:1)],Ye).frustumCulled=!1,ce){let vt=new xt(new Xt(11,4.4).rotateX(-Tn/2).translate(7.6,.03,0),new Bt({transparent:!0,depthWrite:!1,blending:Zn,vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1. ); }",fragmentShader:"varying vec2 u; void main(){ float k = pow( max( 1. - u.x, 0. ), 1.6 ) * smoothstep( 0., .06, u.x ) * smoothstep( .5, .12, abs( u.y - .5 ) ); gl_FragColor = vec4( vec3( 1., .86, .62 ) * 1.4, k * .5 ); }"}));Ye.add(vt)}if(Pe){me(Ye,X,Pe,9);let vt=0;mt.push((At,Dt)=>{vt+=Pe*At;for(let[rn,si]of Qe)rn.rotation.z=-vt/(Fp*Le.k)*si;ae.position.y=Math.sin(Dt*7)*.008,ae.rotation.z=Math.sin(Dt*2.3)*.004})}return Ye},de=new Bt({transparent:!0,depthWrite:!1,blending:Zn,vertexShader:"varying vec2 u; void main(){ u = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1. ); }",fragmentShader:"varying vec2 u; void main(){ float d = 1. - smoothstep( 0., 1., length( u ) ); gl_FragColor = vec4( vec3( 1., .72, .4 ), d * d * .55 ); }"}),ue=(K,ye,Se,X)=>{if(q("luminaria",{x:K,y:ye,z:Se}),!ce)return;let se=new xt(new Xt(13,8).rotateX(-Tn/2),de);if(se.position.set(K,.02,Se+2),ve.add(se),X){let Pe=new es("#ffc182",90,17,1.7);Pe.position.set(K,ye-.3,Se+2.4),ve.add(Pe)}},Fe=()=>{let K=(ae,Qe)=>new Nt({map:ae.map,normalMap:ae.normalMap,roughnessMap:ae.roughnessMap,aoMap:ae.aoMap,roughness:1,color:Qe}),Se=(ae,Qe,vt,At)=>{let Dt=new Xt(260,Qe-ae).rotateX(-Tn/2).translate(0,vt,(ae+Qe)/2),rn=Dt.attributes.position,si=Dt.attributes.uv;for(let D=0;D<rn.count;D++)si.setXY(D,rn.getX(D),rn.getZ(D));let Fn=new xt(Dt,At);Fn.receiveShadow=!0,ve.add(Fn)},X=K(p,ce?"#c2c6cf":"#e6e3dc"),se=(ae,Qe=.2,vt=.18)=>{let At=new xt(new _n(260,Qe,vt).translate(0,Qe/2-.04,ae),he("concreto"));At.receiveShadow=At.castShadow=!0,ve.add(At)};Se(3.1,9.8,0,K(v,ce?"#a4a9b4":"#b9bcc0")),Se(-1.3,3,.14,X),se(-1.35,.2,.1),se(3.05),se(9.85),Se(9.9,46,.14,X);let Pe=new Nt({color:"#e9e6da",roughness:.7,polygonOffset:!0,polygonOffsetFactor:-3}),oe=38,Le=new pn(new Xt(2.6,.15).rotateX(-Tn/2),Pe,oe),Ye=new tt;for(let ae=0;ae<oe;ae++)Le.setMatrixAt(ae,Ye.makeTranslation((ae-oe/2)*6.8,.012,6.45));Le.receiveShadow=!0,Le.frustumCulled=!1,ve.add(Le)},B={uT:ii(0),uRes:He.uRes};if(e||mt.push((K,ye)=>{B.uT.value=ye}),y.clock=B,Ie({s:y,scene:ve,model:q,person:Re,walker:ze,vehicle:Ue,lamp:ue,street:Fe,steel:()=>new er({acero:he("acero"),aislador:he("aislador"),concreto:he("concreto")},!0),mat:he,clock:B,wires:()=>Zc(He),tick:K=>mt.push(K)}),ce){let K=0;for(ve.traverse(ye=>{ye.isPointLight&&K++});K<4;K++)ve.add(new es("#000",0,1))}return f.push(y),y}function M(z,[F,re,ie]){let ce=z.geometry.clone(),fe=ce.attributes.position,Ie=z.matrix.elements[5],L=z.matrix.elements[13];for(let Be=0;Be<fe.count;Be++){let ve=fe.getY(Be)*Ie+L;ve>F&&fe.setY(Be,((ve<re?F+(ve-F)*ie:ve-(re-F)*(1-ie))-L)/Ie)}return ce.computeBoundingSphere(),ce.computeBoundingBox(),ce}let T=(z,F)=>re=>Math.floor(re/z*F)%2?"#f1f2f2":"#c43d16",b=(z,F,re,ie=10.5)=>{let ce=z.steel(),fe=ve=>ht(1.15,.34,Math.pow(ve/ie,.85)),Ie=[...Array(9)].map((ve,ke)=>[ie*ke/8,fe(ie*ke/8)]);ce.lattice(G(F,0,re),Ie,.11,.05,T(ie,7),{plates:!1}),ce.rod(G(F,ie,re),G(F,ie+1.4,re),.025),ce.build(z.scene);for(let ve=0;ve<3;ve++){let ke=ve*Tn*2/3+.5;z.model("antena",{x:F+Math.sin(ke)*.85,y:ie-.9,z:re+Math.cos(ke)*.85,ry:ke,s:.75})}[[6.4,.7,.8],[7.6,-.9,.62],[4.9,-.35,.7]].forEach(([ve,ke,he])=>z.model("parabola",{x:F+Math.sin(ke)*(fe(ve)+.3),y:ve,z:re+Math.cos(ke)*(fe(ve)+.3),ry:ke,s:he}));let L=new Nt({color:"#5a0806",emissive:"#ff2a12"}),Be=new xt(new Vs(.13,12,8),L);Be.position.set(F,ie+.2,re),z.scene.add(Be),z.tick((ve,ke)=>{L.emissiveIntensity=.4+9*Math.pow(.5+.5*Math.sin(ke*4.4),2)}),e||wp(z.scene,z.clock,{at:[F,ie-.7,re+1.4],color:z.s.night?"#a9b8de":"#7084b8",alpha:z.s.night?.42:.6})},E=z=>({hot:"#ff6a00",core:z?"#ffb938":"#ffc814",day:!z}),N={n:150,speed:4.6,life:1.7,burst:.65,chance:.82,width:.045,px:1.5,power:3.2,flare:1},P=(z,F,{y:re=.1,z:ie=2.2,cones:ce=[-10.4,-8.8,.4,2]}={})=>{let fe=new Rt;fe.position.set(F,0,ie),z.scene.add(fe),z.model("poste_trafo",{y:re,parent:fe}),z.model("camion_canasta",{x:-4.6,z:2.6,parent:fe}),wi([zn(-4.9,.012,2.6,0,1.25)],fe).frustumCulled=!1;let Ie=z.model("canasta_brazo",{x:-5.7,y:1.05,z:2.6,ry:.42,parent:fe});z.person({who:"electricista",clip:"trabaja",x:4.8,y:8.1,ry:Tn/2-.1,t:5,parent:Ie}),e||z.tick((L,Be)=>{Ie.rotation.y=.42+Math.sin(Be*.35)*.05}),ce.forEach((L,Be)=>z.model("cono",{x:L,z:3.9+(Be%3?.1:-.6),parent:fe})),e||qr(fe,z.clock,{at:[-.25,10.75,.35],dir:[-.2,.5,.5],period:2.5,floor:.05,...N,...E(z.s.night)})},C=(z,F,re,ie,ce,fe,Ie,L)=>{let Be=z.mat(L);L==="bloque"&&Be.color.setRGB(2.3,2.4,2.5);let ve=new _n(ce,fe,Ie),ke=ve.attributes.uv,he=ve.attributes.normal,mt=ve.attributes.position;for(let Ve=0;Ve<ke.count;Ve++){let A=Math.abs(he.getX(Ve))>.5,y=Math.abs(he.getY(Ve))>.5;ke.setXY(Ve,(A?mt.getZ(Ve):mt.getX(Ve))+F,(y?mt.getZ(Ve):mt.getY(Ve))+re)}let He=new xt(ve,Be);He.position.set(F,re+fe/2,ie),He.castShadow=He.receiveShadow=!0,z.scene.add(He)},R=(z,F)=>F.forEach(([re,ie,ce,fe],Ie)=>z.model("arbol_"+ie,{x:re,z:fe,s:ce,ry:Ie*1.7})),O="#2b3a55",I="#6b6048",H={obrero:"#8a5a3c",electricista:"#4a2c1e",ingeniera:"#b98262"},W=(z,F,re=O)=>({who:z,y:.14,dress:{shirt:F,pants:re,skin:H[z],hair:z==="ingeniera"?"#1d120c":""}}),V={"mini-calle":z=>_(z,{H:17.65,foot:5.2,tilt:.185,night:!0},F=>{F.street();let re=F.wires(),ie=[-78,-52,-26,0,26,52,78].map(fe=>fe+14);ie.forEach((fe,Ie)=>{fe!==14&&(F.model(Ie%2?"poste":"poste_trafo",{x:fe,y:.1,z:2.2}),F.lamp(fe,7.05,2.4,Math.abs(fe)<45))});for(let fe=0;fe<ie.length-1;fe++)for(let[Ie,L,Be]of[[11.3,3.32,.02],[11.3,1.78,.02],[11.3,1.08,.02],[7.7,2.2,.03]])re.add(G(ie[fe]+.17,Ie,L),G(ie[fe+1]+.17,Ie,L),.7,Be,18);re.build(F.scene),P(F,14);let ce=new es("#ffe2b8",160,22,1.6);ce.position.set(8,6,10),F.scene.add(ce),F.person({who:"obrero",clip:"senala",x:17.4,y:.14,z:1.6,ry:-2.2,t:9}),F.person({who:"ingeniera",clip:"revisa",hold:"tablilla",x:18.8,y:.14,z:1.9,ry:-1.6,t:3}),F.walker({...W("obrero","#3f7a5a",I),x:-14,z:.6,t:2}),F.vehicle("sedan",{x:-20,z:8.2,speed:6.4,tint:"#a12a26"}),F.vehicle("sedan",{x:22,z:8.2,speed:6.4,tint:"#dfe4ea"})}),"mini-tres":z=>_(z,{H:12.7,foot:1.25},F=>{b(F,-9.6,-.6,9.4),F.model("gabinete",{x:-7.5,z:.6}),F.model("gabinete",{x:-6.4,z:.6}),F.person({who:"electricista",clip:"trabaja",x:-7,z:1.75,ry:Tn,t:3});let re=F.model("trafo",{x:0,y:-.32,z:-1.6,ry:.28,s:.86}),ie=[-2.135,0,2.135].map(L=>[L,6.36,1.1]);F.person({who:"ingeniera",clip:"revisa",hold:"tablilla",x:-2.2,z:3.2,ry:.6,t:2}),F.person({who:"obrero",clip:"senala",x:-.7,z:3.3,ry:-1.2,t:4}),e||(Sp(re,F.clock,[[ie[0],ie[1]],[ie[1],ie[2]]],{day:!0,amp:.34,px:3,on:.6,period:1.7,color:"#ff6a00",mid:"#ffc814"}),ie.forEach((L,Be)=>qr(re,F.clock,{at:L,dir:[0,.6,.5],period:2.1+Be*.37,floor:.4,...N,n:110,...E(!1)})));let ce=.52,fe=new Rt;fe.position.set(10.2,0,-1),fe.scale.setScalar(ce),F.scene.add(fe),F.model("grua_base",{x:1.55,parent:fe}),wi([zn(0,.02,0,0,2)],fe).frustumCulled=!1;let Ie=F.model("grua_torre",{y:1.5,ry:2.5,parent:fe});e||F.tick((L,Be)=>{Ie.rotation.y=2.55+Math.sin(Be*.3)*.55}),F.model("tarima_bloque",{x:7,z:2.6}),F.model("tarima_sacos",{x:8.5,z:2.7,ry:.1}),F.person({who:"obrero",clip:"habla",x:10.4,z:2.9,ry:1,t:6}),F.person({who:"electricista",clip:"escucha",x:11.8,z:2.7,ry:-1.3,t:1})}),"mini-linea":z=>_(z,{H:17.95,foot:5.2,tilt:.185},F=>{F.street();let re=.3,ie=new Rt;ie.scale.setScalar(re),ie.position.z=-7,F.scene.add(ie);let ce=F.steel(),fe=F.wires(),Ie=[-300,-210,-120,-30,60,150,240,330],L=Ie.map(Be=>{let ve=G(Be,0,0),ke=[[0,3.6],[6,2.9],[11,2.32],[15.2,1.83],[18.6,1.44],[21.4,1.12],[25.8,1.03],[30.2,.93],[32.4,.86],[36.2,.05]];ce.lattice(ve,ke,.26,.13,void 0,{plates:!1});let he=[];for(let[mt,He]of[[21.4,6.2],[25.8,7.4],[30.2,5.4]])for(let Ve of[-1,1]){let A=G(Be+Ve*He*.55,mt,Ve*He*.6);for(let q of[-1.05,1.05])ce.bar(G(Be+q,mt,Ve),A,.15),ce.bar(G(Be+q*.9,mt+1.85,Ve),A,.12);let y=A.clone().setY(mt-2);ce.string(A,y),he.push(y)}return he.push(G(Be,36.2,0)),he});for(let Be=0;Be<Ie.length-1;Be++)for(let ve=0;ve<7;ve++)fe.add(L[Be][ve],L[Be+1][ve],ve===6?2:4,ve===6?.02:.03,26,ve!==6);ce.build(ie),fe.build(ie),[[-62,"ocote",.42],[-54,"mango",.36],[-47,"laurel",.4],[-33.5,"mango",.42],[-22,"ocote",.36],[-15,"laurel",.34],[-4,"guanacaste",.4],[8,"laurel",.36],[25,"ocote",.44],[31,"laurel",.34],[37,"mango",.4],[52,"guanacaste",.42],[66,"ocote",.4]].forEach(([Be,ve,ke],he)=>F.model("arbol_"+ve,{x:Be,z:-8+he%3*1.7,s:ke,ry:he*1.7})),F.vehicle("pickup",{x:-16,z:8.2,speed:6}),F.vehicle("sedan",{x:24,z:4.75,dir:-1,speed:7,tint:"#3c5a86"}),F.person({who:"obrero",clip:"senala",x:13.6,y:.14,z:1.4,ry:-.9,t:2}),F.person({who:"electricista",clip:"mira",x:15,y:.14,z:1.1,ry:-.5,t:5}),F.model("carrete",{x:17.2,y:.14,z:.8,ry:.4}),F.model("materiales",{x:18.8,y:.14,z:.6})}),"mini-subestacion":z=>_(z,{H:17.95,foot:5.2,tilt:.185},F=>{F.street();let re=F.steel(),ie=F.wires(),ce=-6.4,fe=Tn/2,Ie=(Be,ve,ke=.35,he=12)=>ie.add(Be,ve,ke,.017,he),L=-4;F.model("trafo",{x:L-14,y:-.3,z:ce,ry:fe}),F.model("interruptor",{x:L+7,z:ce,ry:fe}),re.box(L+3,0,ce,34,.06,.5,"#ffffff","block");for(let Be of[ce-4.4,ce+4.4])re.lattice(G(L+23,0,Be),[[0,.6],[2.2,.54],[4.4,.48],[6.6,.42],[8.6,.36]],.1,.055,void 0,{plates:!1}),re.lattice(G(L+23,8.6,Be),[[0,.36],[1.7,.04]],.07,.04,void 0,{plates:!1});for(let Be of[-.36,.36])for(let ve of[0,.7])re.bar(G(L+23+Be,8.6-ve,ce-4.4),G(L+23+Be,8.6-ve,ce+4.4),.09);[-3,0,3].forEach((Be,ve)=>{let ke=ce+Be;[-9,-2.5].forEach(He=>F.model("apoyo_barra",{x:L+He,z:ke}));for(let He of[1.8,15.2])F.model("seccionador",{x:L+He,z:ke,ry:fe});F.model("tc",{x:L+11.5,z:ke,ry:fe}),F.model("pararrayos",{x:L+19.2,z:ke}),re.rod(G(L-10,5.28,ke),G(L-1.6,5.28,ke),.05);let he=(He,Ve)=>G(L+He,Ve,ke),mt=G(L+22.4,7.6,ke);Ie(G(L-12.8,6.12,ce+[-1.75,0,1.75][ve]*1.22),he(-10,5.28),.5),Ie(he(-1.6,5.28),he(.75,4.44),.25),Ie(he(2.85,4.44),he(6.66,4.46),.3),Ie(he(7.34,5.84),he(11.02,4.62),.3),Ie(he(11.98,4.62),he(14.15,4.44),.2),Ie(he(16.25,4.44),he(19.2,4.36),.3),re.string(G(L+22.8,8.2,ke),mt),Ie(he(19.2,4.36),mt,.3),ie.add(G(L+23.2,8.2,ke),G(L+110,10.4,ke),3.2,.02,50)}),re.build(F.scene),ie.build(F.scene),F.model("caseta",{x:-29,z:-8.6,tint:"#e8e6e0"}),R(F,[[-60,"mango",.5,-7],[-50,"ocote",.44,-9],[-40,"guanacaste",.5,-10],[27,"laurel",.46,-4],[35,"mango",.5,-11],[43,"ocote",.46,-5],[54,"guanacaste",.5,-10],[64,"laurel",.46,-6]]),F.model("camion_plataforma",{x:9.6,z:4.55}),wi([zn(9,.012,4.55,0,1.32)],F.scene).frustumCulled=!1,[["tarima_sacos",9.3],["tarima_bloque",7.9],["tarima_cajas",6.6]].forEach(([Be,ve])=>F.model(Be,{x:ve,y:1.13,z:4.55})),F.person({who:"ingeniera",clip:"revisa",hold:"tablilla",x:-9.6,y:.14,z:.9,ry:.5,t:2}),F.person({who:"obrero",clip:"senala",x:-8.1,y:.14,z:.7,ry:-2.4,t:5}),F.person({who:"electricista",clip:"mira",x:4.6,y:.14,z:.6,ry:Tn-.5,t:1}),F.model("carrete",{x:14.6,y:.14,z:.5,ry:.5}),F.vehicle("pickup",{x:-20,z:8.2,speed:6}),F.vehicle("sedan",{x:12,z:8.2,speed:6,tint:"#b7bcc4"})}),"mini-obra":z=>_(z,{H:17.95,foot:5.2,tilt:.185},F=>{F.street();let re=(...ve)=>C(F,...ve),ie=[-12,-7,-2,3],ce=[-11,-5.4],fe=F.steel();re(-4.5,0,-8.2,16.4,.16,7,"concreto");for(let[ve,ke,he]of[[.16,3,4],[3.4,2.9,3]]){for(let Ve of ie.slice(0,he))for(let A of ce)re(Ve,ve,A,.42,ke,.42,"concreto");let mt=ie[he-1],He=ie[0];re((He+mt)/2,ve+ke,-8.2,mt-He+1.4,.24,7,"concreto")}re(-9.5,.16,-5.4,4.5,2.2,.18,"bloque"),re(-4.5,.16,-5.4,4.5,1.2,.18,"bloque"),re(-4.5,.16,-11,14.5,3,.18,"bloque"),re(-9.5,3.4,-11,4.5,1.8,.18,"bloque");for(let ve of ie)for(let ke of ce)for(let he of[-.13,.13])for(let mt of[-.13,.13]){let He=ve>0?3.4:6.5;fe.rod(G(ve+he,He,ke+mt),G(ve+he,He+1,ke+mt),.02,"#8a5230")}fe.build(F.scene);let Ie=new Rt,L=.55;Ie.position.set(13,0,-7),Ie.scale.setScalar(L),F.scene.add(Ie),F.model("grua_base",{x:1.55,parent:Ie}),wi([zn(0,.02,0,0,2)],Ie).frustumCulled=!1;let Be=F.model("grua_torre",{y:1.5,ry:2.7,parent:Ie});e||F.tick((ve,ke)=>{Be.rotation.y=2.75+Math.sin(ke*.28)*.4}),F.person({who:"obrero",clip:"senala",x:.8,y:3.4,z:-6.2,ry:.9,t:2}),F.person({who:"electricista",clip:"trabaja",x:-5.2,y:.16,z:-4.6,ry:Tn,t:4}),F.person({who:"ingeniera",clip:"habla",x:5.4,y:.14,z:.6,ry:1.2,t:4}),F.person({who:"obrero",clip:"escucha",x:6.7,y:.14,z:.6,ry:-1.3,t:7}),F.walker({...W("obrero","#3f7a5a",I),x:-16,z:1.2,t:2}),F.model("armado",{x:24,z:-7}),F.model("materiales",{x:5.6,z:-3.4}),[["tarima_bloque",-15.6,-3.6],["tarima_bloque",-14.1,-3.5],["tarima_sacos",-17.2,-3.4],["tarima_cajas",19,-2.8]].forEach(([ve,ke,he])=>F.model(ve,{x:ke,z:he})),[-2.6,-.6,1.4].forEach(ve=>F.model("cono",{x:ve,y:.14,z:2.4})),R(F,[[-62,"guanacaste",.5,-10],[-52,"laurel",.46,-5],[-43,"mango",.5,-9],[-33,"ocote",.46,-6],[-23,"mango",.46,-10],[33,"laurel",.46,-5],[41,"guanacaste",.5,-10],[52,"ocote",.46,-6],[62,"mango",.5,-9]]),F.model("camion_plataforma",{x:-10,z:4.55}),wi([zn(-10.6,.012,4.55,0,1.32)],F.scene).frustumCulled=!1,[["tarima_bloque",-10.3],["tarima_bloque",-11.7],["tarima_sacos",-13]].forEach(([ve,ke])=>F.model(ve,{x:ke,y:1.13,z:4.55})),F.vehicle("pickup",{x:16,z:8.2,speed:5.6}),F.vehicle("sedan",{x:-18,z:8.2,speed:5.6,tint:"#a12a26"})}),"mini-ciudad":z=>_(z,{H:17.95,foot:5.2,tilt:.185,night:!0,dusk:!0},F=>{F.street();let re=["#f0e6d0","#d9e3ea","#e8c9b4","#cfe0d4","#f3efe6"];for(let fe=-6;fe<=6;fe++)fe!==1&&F.model(fe%2?"edificio_a":"edificio_b",{x:fe*11.5,z:-11-(fe&1)*1.6,s:fe%3?.42:.36,tint:re[(fe+10)%5]});b(F,11.5,-8.6,9.6),F.model("pulperia",{x:-6.6,z:-4.2,tint:"#7fc4d6"}),F.model("gabinete",{x:8.6,z:-5.4}),F.model("gabinete",{x:7.4,z:-5.4}),F.model("planta",{x:15.6,z:-5.6}),R(F,[[-60,"mango",.42,-5],[-46,"laurel",.4,-4.4],[-29,"mango",.42,-5],[-17,"laurel",.4,-4.4],[.6,"mango",.4,-5.2],[21,"laurel",.4,-4.4],[30,"mango",.42,-5],[44,"guanacaste",.42,-5.6],[58,"laurel",.4,-4.4]]);let ie=F.wires(),ce=[-75,-49,-23,3,29,55,81].map(fe=>fe-1.6);ce.forEach((fe,Ie)=>{F.model(Ie%2?"poste":"poste_trafo",{x:fe,y:.1,z:2.2}),F.lamp(fe,7.05,2.4,Math.abs(fe)<50)});for(let fe=0;fe<ce.length-1;fe++)for(let[Ie,L,Be]of[[11.3,3.3,.02],[11.3,1.1,.02],[7.7,2.2,.03]])ie.add(G(ce[fe]+.17,Ie,L),G(ce[fe+1]+.17,Ie,L),.7,Be,18);ie.build(F.scene),F.person({who:"electricista",clip:"trabaja",x:8.4,z:-4.2,ry:Tn,t:3}),F.person({...W("ingeniera","#4f7fb8"),clip:"habla",x:-5.6,z:.3,ry:1.3,t:3,s:.94}),F.person({...W("obrero","#c9402f",I),clip:"escucha",x:-4.4,z:.3,ry:-1.4,t:5}),F.walker({...W("electricista","#3f7a5a"),x:14,z:1,dir:-1,t:3}),F.vehicle("sedan",{x:-12,z:8.2,speed:6.2,tint:"#dfe4ea"}),F.vehicle("pickup",{x:16,z:8.2,speed:6.2}),F.vehicle("sedan",{x:4,z:4.75,dir:-1,speed:5.4,tint:"#3c5a86"})}),"mini-poste":z=>_(z,{H:13.4,foot:1.35},F=>{P(F,4.6,{y:0,z:-.4,cones:[-9.6,.6]}),F.model("poste",{x:-11,z:-.4});let re=F.wires();for(let[ie,ce,fe]of[[11.2,.7,.02],[11.2,-.84,.02],[11.2,-1.52,.02],[7.6,-.4,.03]])re.add(G(-10.83,ie,ce),G(4.77,ie,ce),.55,fe,40);re.build(F.scene),F.person({who:"obrero",clip:"senala",x:7.2,z:2.2,ry:-1.8,t:9}),F.person({who:"ingeniera",clip:"revisa",hold:"tablilla",x:8.5,z:2,ry:-1,t:3}),F.model("carrete",{x:10.9,z:.8,ry:.5}),F.model("tarima_cajas",{x:9.6,z:-.6,ry:.1}),F.person({who:"obrero",clip:"habla",x:-9,z:1.9,ry:1.2,t:4}),F.person({who:"electricista",clip:"escucha",x:-7.7,z:1.9,ry:-1.3,t:1})}),"mini-equipo":z=>_(z,{H:4.75,foot:.62},F=>{for(let re of["murete","medidor_cara","medidor_vidrio"])F.model(re,{x:3.4,z:-.4,ry:-.18,cut:re==="murete"?[2.75,5.05,.2]:void 0});F.person({who:"electricista",clip:"trabaja",x:3.55,z:.85,ry:Tn-.1,t:1}),F.vehicle("pickup",{x:-3.1,z:-1.2,ry:.22}),F.person({who:"ingeniera",clip:"habla",x:.3,z:1.3,ry:1.2,t:4}),F.person({who:"obrero",clip:"escucha",x:1.5,z:1.2,ry:-1.3,t:7}),F.model("cono",{x:5.2,z:1.2})}),"mini-barrio":z=>_(z,{H:17.95,foot:5.2,tilt:.185,night:!0},F=>{F.street();let re=["casa_a","casa_c","casa_b","casa_d"],ie=["#f0e6d0","#d9e3ea","#e9d2a8","#cfe0d4","#e8c9b4","#f3efe6"];for(let Ie=-5;Ie<=5;Ie++)Ie!==1&&F.model(re[(Ie+8)%4],{x:Ie*14,z:-9.6,tint:ie[(Ie+12)%6]});b(F,14,-8.6,10.4),[[-63,"mango",.62,-3.4],[-49,"laurel",.5,-3],[-35,"mango",.66,-17],[-21,"laurel",.52,-3],[-7,"mango",.5,-3.2],[-13,"guanacaste",.8,-18],[7.4,"laurel",.54,-3.2],[10.4,"mango",.62,-14],[18.6,"ocote",.5,-12],[20.6,"mango",.52,-4],[26,"guanacaste",.8,-18],[35,"mango",.55,-3.2],[42,"ocote",.6,-17],[49,"laurel",.5,-3],[62,"mango",.6,-3.4]].forEach(([Ie,L,Be,ve],ke)=>F.model("arbol_"+L,{x:Ie,z:ve,s:Be,ry:ke*1.3}));let ce=F.wires(),fe=[-75,-49,-23,3,29,55,81];fe.forEach((Ie,L)=>{F.model(L%2?"poste_trafo":"poste",{x:Ie,y:.1,z:2.2}),F.lamp(Ie,7.05,2.4,Math.abs(Ie)<50)});for(let Ie=0;Ie<fe.length-1;Ie++)for(let[L,Be,ve]of[[11.3,3.3,.02],[11.3,1.1,.02],[7.7,2.2,.03]])ce.add(G(fe[Ie]+.17,L,Be),G(fe[Ie+1]+.17,L,Be),.7,ve,18);ce.build(F.scene),F.walker({...W("electricista","#c9402f"),x:-12,z:1.3,t:3}),F.walker({...W("ingeniera","#e7d9c4"),x:16,z:.5,dir:-1,t:6,s:.94}),F.person({...W("obrero","#3f7a5a",I),clip:"habla",x:-5.6,z:.4,ry:1.3,t:3}),F.person({...W("ingeniera","#4f7fb8"),clip:"escucha",x:-4.4,z:.4,ry:-1.4,t:5,s:.94}),F.vehicle("sedan",{x:6,z:8.2,speed:6,tint:"#3c5a86"}),F.vehicle("pickup",{x:-14,z:4.75,dir:-1,speed:5}),F.vehicle("sedan",{x:-30,z:8.2,speed:6,tint:"#b7bcc4"})})},Q=new hn(4,4,{type:dn,samples:4}),Y=r.domElement,Z=new In(-1,1,1,-1,0,1),$=new Jn,Ee=new Bt({depthTest:!1,depthWrite:!1,blending:Mi,toneMapped:!1,uniforms:{t:ii(Q.texture),uBox:ii(new wt),toneMappingExposure:ii(1.15),uNight:ii(0)},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = vec4( position.xy, 0., 1. ); }",fragmentShader:`varying vec2 u; uniform sampler2D t; uniform vec4 uBox; uniform float uNight;
    #include <tonemapping_pars_fragment>
    void main(){ vec4 p = texture2D( t, uBox.xy + u * uBox.zw ); float a = clamp( p.a, 0., 1. ); vec3 c = AgXToneMapping( max( p.rgb, 0. ) / max( a, 1e-3 ) );
      c = pow( max( c, 0. ), vec3( 1. / 2.2 ) ); c = ( c - .5 ) * mix( 1.34, 1.2, uNight ) + .5 + uNight * vec3( 0., .004, .02 ); float l = dot( c, vec3( .2126, .7152, .0722 ) ); c = pow( clamp( mix( vec3( l ), c, 1.3 ), 0., 1. ), vec3( 2.2 ) );
      gl_FragColor = vec4( c, 1. );
      #include <colorspace_fragment>
      gl_FragColor = vec4( gl_FragColor.rgb * a, a ); }`});$.add(new xt(new Xt(2,2),Ee)),$.children[0].frustumCulled=!1;let We=new Ze,ne={x:0,to:0},Ae=1;function le(z){let F=$t.rects[z.id],re=Math.min($t.dpr||1,c.low?2:c.lite?1.5:2)*Ae,ie=Math.round(F.width*re),ce=Math.round(F.height*re);if(!ie||!ce)return!1;if(ie===z.w&&ce===z.h)return F;z.w=z.canvas.width=ie,z.h=z.canvas.height=ce,z.dirty=!0,z.own.uRes.value.set(ie,ce),z.own.uMin.value=1.1*re;let fe=[Math.max(Q.width,ie),Math.max(Q.height,ce)];(fe[0]!==Q.width||fe[1]!==Q.height)&&Q.setSize(...fe);let Ie=z.slot.span||0;z.view=Math.max(z.H,Ie*ce/ie),z.half=z.view*ie/ce/2,z.cam.aspect=ie/ce,z.pan=z.half<22&&z.slot.pan||0;let L=z.sun.shadow.camera,Be=Math.min(z.half+5,62);return L.left=-Be,L.right=Be,L.top=24,L.bottom=-16,L.near=1,L.far=110,L.updateProjectionMatrix(),F}function Te(z,F){let re=z.view/2/Math.tan(Dp*Tn/360),ie=e?0:(F.top+F.height/2)/$t.vh-.5,ce=ie*.09+ne.x*.1,fe=(z.view/2-z.foot*z.view/z.H)/Math.cos(z.tilt);z.cam.position.set(z.pan+Math.sin(ce)*re,fe+Math.sin(z.tilt)*re,Math.cos(ce)*Math.cos(z.tilt)*re),z.cam.lookAt(z.pan,fe,0),z.cam.far=re+60,z.cam.near=Math.max(1,re-40),z.cam.updateProjectionMatrix(),z.own.uT.value=e?.35:z.t;let Ie=r.getClearAlpha();r.getClearColor(We),r.setClearColor(0,0),Q.viewport.set(0,0,z.w,z.h),Q.scissor.set(0,0,z.w,z.h),Q.scissorTest=!0,r.shadowMap.needsUpdate=!0,r.setRenderTarget(Q),r.clear(),r.render(z.scene,z.cam),r.setRenderTarget(null),Ee.uniforms.uNight.value=z.dusk?.5:z.night?1:0,z.ctx.clearRect(0,0,z.w,z.h);let L=Y.width,Be=Y.height,ve=r.getPixelRatio();for(let ke=0;ke<z.h;ke+=Be)for(let he=0;he<z.w;he+=L){let mt=Math.min(L,z.w-he),He=Math.min(Be,z.h-ke);Ee.uniforms.uBox.value.set(he/Q.width,(z.h-ke-He)/Q.height,mt/Q.width,He/Q.height),r.setViewport(0,0,mt/ve,He/ve),r.render($,Z),z.ctx.drawImage(Y,0,Be-He,mt,He,he,ke,mt,He)}r.setViewport(0,0,L/ve,Be/ve),r.setClearColor(We,Ie),z.live||(z.live=!0,i(z.id))}let ge=z=>z.top<$t.vh+60&&z.top+z.height>-60,je=async z=>{let F=[],re=new Map;z.scene.traverse(ce=>{ce.isMesh&&F.push(ce)});for(let ce of F){let fe=[ce.material.uuid,!!ce.isInstancedMesh,!!ce.isSkinnedMesh,ce.receiveShadow,Object.keys(ce.geometry.attributes)].join();re.has(fe)||re.set(fe,ce)}let ie=[...re.values()];for(;ie.length;){await t();let ce=performance.now(),fe=F.map(L=>L.visible),Ie=F.map(L=>L.frustumCulled);for(F.forEach(L=>{L.visible=!1});ie.length&&performance.now()-ce<7;){let L=ie.shift();L.visible=!0,L.frustumCulled=!1,r.shadowMap.needsUpdate=!0,Q.viewport.set(0,0,8,8),r.setRenderTarget(Q),r.render(z.scene,z.cam),r.getContext().finish(),L.visible=!1}r.setRenderTarget(null),F.forEach((L,Be)=>{L.visible=fe[Be],L.frustumCulled=Ie[Be]})}await t()},ot=(async()=>{await s.late,await s.full;let z=Object.keys(V).filter(F=>n[F]);for(;z.length;){let F=Ie=>{let L=$t.rects[Ie];return Math.abs(L.top+L.height/2-$t.vh*.6)};z.sort((Ie,L)=>F(Ie)-F(L));let re=z.shift();await t();let ie=V[re](re);await t(),le(ie),r.setRenderTarget(Q);let ce=r.compileAsync(ie.scene,ie.cam);r.setRenderTarget(null),await ce,await je(ie),ie.ticks.forEach(Ie=>Ie(0,ie.t));let fe=le(ie);fe&&Te(ie,fe),ie.made=!0}})(),Ke=0,dt=0,_e=0,De=!1,xe=!1;return ot.then(()=>setTimeout(()=>{xe=!0},1500),()=>{}),{list:f,render:Te,ready:ot,still:(z,F)=>{$t.rects[z.id]=F;let re=le(z);z.t=0,ne.x=0,Te(z,re)},resize:()=>f.forEach(z=>{z.dirty=!0}),draw(z){for(let re of f){let ie=!!(re.made&&ge($t.rects[re.id]));ie!==re.on&&(re.on=ie,re.dirty=!0)}if(xe&&f.some(re=>re.on)&&(z>.028&&z<.2?_e++:_e=Math.max(0,_e-.4),_e>30&&(_e=0,Ae>.7?Ae-=.15:De=!0)),dt+=z,Ke++,De&&Ke%2)return;let F=Math.min(dt,.1);dt=0,!e&&$t.hover&&(ne.to=$t.mx-.5),ne.x=ht(ne.x,ne.to,1-Math.exp(-F*3)),r.info.reset();for(let re of f){if(!re.on||!F&&!re.dirty)continue;let ie=le(re);ie&&(re.t+=F,re.dirty=!1,F&&re.ticks.forEach(ce=>ce(F,re.t)),Te(re,ie))}}}}var Ei=[{p:[-47,10.5,40],t:[12,9.6,-17],f:39},{p:[-25,4.6,24],t:[-7,4.4,4],f:40},{p:[146.5,6.6,42],t:[151,9,-14],f:47},{p:[357.5,3.2,15.5],t:[373,7.2,-2],f:43},{p:[482.6,1.95,16.35],t:[484.6,1.7,13.6],f:37},{p:[565.5,4.2,5],t:[588.5,8.4,-19],f:47},{p:[693,74,4],t:[660,66.5,-27],f:42}].map(s=>({p:G(...s.p),t:G(...s.t),f:s.f})),t_=(s,e=.36)=>{let t=i=>i/2-e/(2*Math.PI)*Math.sin(Math.PI*i/e);return(s<e?t(s):s<1-e?e/2+s-e:1-e-t(1-s))/(1-e)},yn=Ei.length-1,Dh=new Ji(Ei.map(s=>s.p),!1,"centripetal"),n_=s=>s*s*s*(s*(s*6-15)+10),i_=[1.5,13,16,2.5,5,0],s_=[0,.1,.13,0,.03,0],r_=Ei.slice(1).map((s,e)=>{let t=[0],n=Dh.getPoint(e/yn);for(let i=1;i<=120;i++){let r=Dh.getPoint((e+i/120)/yn);t.push(t[i-1]+n.distanceTo(r)),n=r}return t}),a_=(s,e)=>{let t=e.clone().sub(s).normalize();return{yaw:Math.atan2(t.x,-t.z),pitch:Math.asin(t.y),far:s.distanceTo(e)}},ll=Ei.map(s=>a_(s.p,s.t)),Np=s=>Math.atan2(Math.sin(s),Math.cos(s)),o_=.84,Up=[0,0,-.135,0,.055,0,0,0];function Op(s,e){if(s>=yn){let u=Yt(s-yn),d=ll[yn],f=ll[0],h=u<.5,g=bt(0,.42,u)*(1-bt(.58,1,u));return e.pos.copy(h?Ei[yn].p:Ei[0].p),e.pos.y+=h?7*bt(0,.5,u):11*(1-bt(.5,1,u)),e.yaw=d.yaw+Np(f.yaw-d.yaw)*n_(u),e.pitch=ht(h?d.pitch:f.pitch,o_,g),e.far=h?d.far:f.far,e.f=ht(Ei[yn].f,Ei[0].f,u),e}let t=Math.min(yn-1,Math.floor(s)),n=s-t,i=r_[t],r=n*i[120],a=0;for(;a<119&&i[a+1]<r;)a++;Dh.getPoint(Yt((t+(a+(r-i[a])/Math.max(1e-6,i[a+1]-i[a]))/120)/yn),e.pos);let o=Math.sin(Math.PI*n)**2,c=ll[t],l=ll[t+1];return e.pos.y+=i_[t]*o,e.yaw=c.yaw+Np(l.yaw-c.yaw)*n,e.pitch=ht(c.pitch,l.pitch,n)-s_[t]*o,e.far=ht(c.far,l.far,n),e.f=ht(Ei[t].f,Ei[t+1].f,n),e}var Oe=s=>new Ze(s),qn=(s,e,t)=>G(s,e,t).normalize(),Ts=[{k:0,dir:qn(-.84,.56,.08),sunC:Oe("#ffe9c8"),sun:6.2,top:Oe("#1a58b4"),hor:Oe("#a5c6ea"),low:Oe("#6b6f55"),fog:Oe("#b4cde6"),glow:Oe("#1c160c"),dens:32e-5,env:.72,lit:0,wet:0,vol:.07,cloud:.96,star:0,exp:1.16,lift:[0,.002,.01],gain:[1.02,1.01,.99],sat:1.34,con:1.38},{k:2.1,dir:qn(-.84,.56,.08),sunC:Oe("#fff0d6"),sun:6.3,top:Oe("#1853ae"),hor:Oe("#a2c5ec"),low:Oe("#6b6f55"),fog:Oe("#aecae6"),glow:Oe("#141008"),dens:3e-4,env:.72,lit:0,wet:0,vol:.06,cloud:.96,star:0,exp:1.14,lift:[0,.002,.01],gain:[1.02,1.01,.99],sat:1.34,con:1.38},{k:3,dir:qn(-.88,.38,.05),sunC:Oe("#ffc684"),sun:5.2,top:Oe("#3a70ba"),hor:Oe("#efcfa8"),low:Oe("#6d5c45"),fog:Oe("#c8bcb2"),glow:Oe("#4a2c10"),dens:45e-5,env:.74,lit:0,wet:0,vol:.55,cloud:.92,star:0,dusk:.2,exp:1.17,lift:[.002,.002,.012],gain:[1.02,1,.97],sat:1.28,con:1.32},{k:3.28,dir:qn(-.91,.22,.03),sunC:Oe("#ff9e52"),sun:3.9,top:Oe("#2b559f"),hor:Oe("#d9b196"),low:Oe("#4c4746"),fog:Oe("#a39aa6"),glow:Oe("#5c2f14"),dens:5e-4,env:.8,lit:.1,wet:.15,vol:.5,cloud:.92,star:0,dusk:.62,exp:1.16,lift:[.001,.003,.016],gain:[1.02,1,.99],sat:1.28,con:1.3},{k:3.5,dir:qn(-.93,.1,.02),sunC:Oe("#ff7038"),sun:1.3,top:Oe("#1c3f88"),hor:Oe("#8f8aa6"),low:Oe("#2d3346"),fog:Oe("#646c96"),glow:Oe("#5a2c18"),dens:55e-5,env:.92,lit:.42,wet:.6,vol:.2,cloud:.88,star:.05,dusk:.8,exp:1.15,lift:[0,.004,.02],gain:[1,1,1.01],sat:1.26,con:1.26},{k:3.68,dir:qn(-.94,.045,.01),sunC:Oe("#ff5a30"),sun:0,top:Oe("#132d70"),hor:Oe("#55689e"),low:Oe("#1e263a"),fog:Oe("#38477c"),glow:Oe("#38202a"),dens:6e-4,env:.98,lit:.74,wet:1,vol:0,cloud:.8,star:.15,dusk:.55,exp:1.16,lift:[0,.005,.026],gain:[.99,1,1.03],sat:1.12,con:1.24},{k:4,dir:qn(-.94,.03,0),sunC:Oe("#ff5a30"),sun:0,top:Oe("#0d2158"),hor:Oe("#465480"),low:Oe("#1c2130"),fog:Oe("#2a3560"),glow:Oe("#1c1830"),dens:7e-4,env:.98,lit:.98,wet:1,vol:0,cloud:.64,star:.32,dusk:.2,exp:1.18,lift:[0,.004,.03],gain:[.99,.99,1.05],sat:1.06,con:1.2},{k:4.45,dir:qn(-.9,.03,-.2),sunC:Oe("#ff7a50"),sun:0,top:Oe("#0a1846"),hor:Oe("#364470"),low:Oe("#181d2e"),fog:Oe("#212c54"),glow:Oe("#141a34"),dens:8e-4,env:1.02,lit:1,wet:1,vol:0,cloud:.55,star:.5,dusk:0,exp:1.2,lift:[0,.004,.03],gain:[.99,.99,1.04],sat:1.06,con:1.18},{k:4.46,dir:qn(.45,.62,.55),sunC:Oe("#9db8ff"),sun:0,top:Oe("#0a1846"),hor:Oe("#364470"),low:Oe("#181d2e"),fog:Oe("#212c54"),glow:Oe("#141a34"),dens:8e-4,env:1.02,lit:1,wet:1,vol:0,cloud:.55,star:.5,dusk:0,exp:1.2,lift:[0,.004,.03],gain:[.99,.99,1.04],sat:1.06,con:1.18},{k:5,dir:qn(.45,.62,.55),sunC:Oe("#9db8ff"),sun:1,top:Oe("#050d2a"),hor:Oe("#1b2858"),low:Oe("#12162a"),fog:Oe("#121b3e"),glow:Oe("#10183a"),dens:7e-4,env:1.1,lit:1,wet:1,vol:.5,cloud:.5,star:.8,exp:1.24,lift:[0,.005,.034],gain:[.98,.99,1.06],sat:1.12,con:1.16},{k:6,dir:qn(.42,.6,.6),sunC:Oe("#a9c0ff"),sun:1.05,top:Oe("#030820"),hor:Oe("#101c46"),low:Oe("#0d1124"),fog:Oe("#0b1434"),glow:Oe("#0c1434"),dens:5e-4,env:.95,lit:1,wet:1,vol:.35,cloud:.46,star:1,exp:1.28,lift:[0,.005,.034],gain:[.98,.99,1.06],sat:1.12,con:1.16},{k:6.36,dir:qn(.42,.6,.6),sunC:Oe("#a9c0ff"),sun:0,top:Oe("#0a1a4c"),hor:Oe("#3a4a86"),low:Oe("#1a2036"),fog:Oe("#2a3768"),glow:Oe("#1a1c34"),dens:5e-4,env:.95,lit:.8,wet:0,vol:0,cloud:.7,star:.7,exp:1.24,lift:[0,.005,.034],gain:[.98,.99,1.06],sat:1.12,con:1.16},{k:6.361,dir:qn(-.84,.3,-.45),sunC:Oe("#ffb27a"),sun:0,top:Oe("#0a1a4c"),hor:Oe("#3a4a86"),low:Oe("#1a2036"),fog:Oe("#2a3768"),glow:Oe("#1a1c34"),dens:5e-4,env:.95,lit:.8,wet:0,vol:0,cloud:.7,star:.7,exp:1.24,lift:[0,.005,.034],gain:[.98,.99,1.06],sat:1.12,con:1.16},{k:6.56,dir:qn(-.84,.42,-.2),sunC:Oe("#ffc48e"),sun:3,top:Oe("#5b86c0"),hor:Oe("#f3c4a4"),low:Oe("#5a5148"),fog:Oe("#b8a8a8"),glow:Oe("#3a2010"),dens:5e-4,env:.8,lit:0,wet:0,vol:.1,cloud:.92,star:0,exp:1.18,lift:[0,.003,.014],gain:[1.02,1,.98],sat:1.02,con:1.16}];Ts.push({...Ts[0],k:7});Ts.forEach(s=>s.dusk??=0);var c_=Oe("#ff8a4a"),l_=s=>{try{let e=s.getExtension("WEBGL_debug_renderer_info");return String(s.getParameter(e?e.UNMASKED_RENDERER_WEBGL:s.RENDERER))}catch{return""}},u_=s=>/SwiftShader|llvmpipe|softpipe|Basic Render|Software/i.test(s)?"cpu":/Vega \d+ Graphics|\bMX ?\d{3}|GeForce (GT )?\d{3}M|GeForce GT /i.test(s)?"modest":/NVIDIA|GeForce|Quadro|Radeon (RX|Pro|R9|VII)|Arc(\(TM\))? [AB]\d{3}|Apple (M\d|GPU)/i.test(s)?"dedicated":"modest",Bi=s=>performance.mark("3d "+s);async function Bp(s,e,t){Bi("inicio");let n=$t.phone,i=new zc({canvas:s,alpha:!0,antialias:!1,powerPreference:"high-performance",stencil:!1}),r=i.getContext(),a=l_(r),o=u_(a);if(o==="cpu")throw i.dispose(),i.forceContextLoss(),new Error("Sin aceleraci\xF3n gr\xE1fica: "+a);let c=n?{low:!0,lite:!0,msaa:4,dpr:1.15,shadow:1024,mirror:.3,plants:.45,grass:9e3}:o==="dedicated"?{low:!1,lite:!1,msaa:4,dpr:1.5,shadow:3072,mirror:.5,plants:1,grass:8e4}:{low:!1,lite:!0,msaa:2,dpr:1,shadow:1024,mirror:.35,plants:.8,grass:26e3};i.shadowMap.enabled=!0,i.shadowMap.type=js,i.toneMapping=li,i.info.autoReset=!1,i.shadowMap.autoUpdate=!1;let l=()=>globalThis.scheduler?.yield?scheduler.yield():new Promise(X=>setTimeout(X)),u=hp(i,c,t),d=X=>({value:X}),f={lamps:[],beacons:[],reflective:[],grass:[],view:{frame:0,eye:G(0,0,0),focal:1e3,px:c.lite?.9:.55,mirror:null,mirrorScale:c.mirror},t:d(0),lit:d(0),wet:d(0),sunDir:d(G(0,1,0)),sunCol:d(Oe("#fff")),amb:d(Oe("#fff")),mirror:{tMirror:d(null),uMirror:d(0),uMM:d(new tt)},path:[...Array(420)].map((X,se)=>Op(se/420*yn,{pos:G(0,0,0)}).pos.clone()),tip:[11.05,19.2],bucket:[4.8,0,8.1],board:{p:[6,3,4],r:[0,0,0]},wire:{uRes:d(new it),uT:d(0),uMin:d(1.2),uWire:d(Oe("#2a2d31")),uSky:d(Oe("#8fa3b8")),uPulse:d(Oe("#2f7dff")),uPower:d(6)}};f.view.sunC=f.sunCol,f.view.amb=f.amb;let h=await Cp(u,f,c,l);Bi("escena");let g=new Jn;g.add(h.root);let v=new tn(40,1,.25,2600),p=new tn;v.layers.enable(1),f.view.mirror=p;let m=new Xc("#fff",3);m.castShadow=!0,m.shadow.mapSize.set(c.shadow,c.shadow),m.shadow.bias=-35e-5,m.shadow.normalBias=.045,m.shadow.radius=2.4,g.add(m);let x=new tn,S=m.shadow.updateMatrices.bind(m.shadow),_=G(0,0,0);x.near=.3,m.shadow.updateMatrices=(X,se)=>{se===v&&(x.fov=ne?74:54,x.aspect=v.aspect*1.32,x.far=c.low?95:c.lite?125:175,x.updateProjectionMatrix(),x.matrixWorld.copy(se.matrixWorld),x.matrixWorldInverse.copy(se.matrixWorldInverse),m.shadow.camera.far=x.far),S(X,se===v?x:se)};let M=Pp(i,u.T.ruido,u.T.nubes);g.add(M.mesh),M.mesh.layers.enable(2);let T=X=>X.traverse(se=>{se.isMesh&&!se.layers.isEnabled(1)&&!se.userData.noMirror&&se.layers.enable(2),se.isLight&&se.layers.enableAll()});T(g);let b=Lp(i,c),E=new qs("#ffdcb0",0,22,.6,.85,1.8);E.position.set(480.9,6.4,19.4),E.target.position.set(484.4,1.3,13.6),E.castShadow=!0,E.shadow.mapSize.set(2048,2048),E.shadow.bias=-9e-4,E.shadow.normalBias=.03,E.shadow.camera.near=.5,E.shadow.radius=2.2,g.add(E,E.target);let N=G(578.5,4.2,-11.5),P=[[[578.5,4.2,-11.5],[586,5,-20],"#fff0d8",1250,.85,.8],[[582,7,4],[596,5,-12],"#ffe9cc",1500,.7,.9],[[668,29,-12],[664,60,-24],"#cfdcff",5200,.42,.9]];P.forEach(([X,se,Pe,,oe,Le],Ye)=>{let ae=G(...se).sub(G(...X)).normalize(),Qe=Oe(Pe);fi.foco.set([...X,0,ae.x,ae.y,ae.z,Math.cos(oe),Qe.r,Qe.g,Qe.b,Math.cos(oe*(1-Le))],Ye*12)});let R=((X,se)=>new Bt({transparent:!0,depthWrite:!1,blending:Zn,side:Kt,uniforms:{uC:d(Oe(X)),uK:d(0),uLit:f.lit},vertexShader:"varying vec2 vUv; varying vec3 n, v; void main(){ vUv = uv; vec4 p = modelViewMatrix * vec4( position, 1. ); n = normalize( normalMatrix * normal ); v = normalize( -p.xyz ); gl_Position = projectionMatrix * p; }",fragmentShader:`varying vec2 vUv; varying vec3 n, v; uniform vec3 uC; uniform float uK; void main(){ float f = pow( clamp( abs( dot( normalize( n ), normalize( v ) ) ), 0., 1. ), 2.4 ); gl_FragColor = vec4( uC * uK * f * ${se}, 1. ); }`}))("#ffcf94","pow( max( vUv.y, 0. ), 2.2 ) * .55"),O=new Ci(.16,3.3,7.2,28,1,!0).translate(0,-3.6,0),I=new pn(O,R,f.lamps.length);R.vertexShader=R.vertexShader.replace("modelViewMatrix * vec4","modelViewMatrix * instanceMatrix * vec4").replace("varying vec2 vUv;",`uniform float uLit; varying float vOn; ${Wr} varying vec2 vUv;`).replace("vUv = uv;","vUv = uv; vOn = townOn( instanceMatrix[3].x, uLit );"),R.fragmentShader=R.fragmentShader.replace("varying vec2 vUv;","varying vec2 vUv; varying float vOn;").replace("uC * uK","uC * uK * vOn"),f.lamps.forEach((X,se)=>I.setMatrixAt(se,new tt().makeTranslation(X.x,X.y-.06,X.z))),I.frustumCulled=!1,I.renderOrder=4,g.add(I);let H=f.beacons.map((X,se)=>{let Pe=new xt(new _a(se===1?.5:.11,se===1?.4:.16,6,16),new Nt({color:"#5a0806",roughness:.2,emissive:"#ff2a12",emissiveIntensity:0}));return Pe.position.copy(X),g.add(Pe),Pe}),{from:W,to:V}=h.link,Q=V.clone().sub(W),Y=Q.length(),Z=new xt(new Ci(1.1,.3,Y,40,1,!0).rotateX(Math.PI/2).translate(0,0,Y/2),new Bt({transparent:!0,depthWrite:!1,blending:Zn,side:Kt,uniforms:{uT:f.t,uK:d(0)},vertexShader:"varying float z; varying vec3 n, v; void main(){ z = position.z; vec4 p = modelViewMatrix * vec4( position, 1. ); n = normalize( normalMatrix * normal ); v = normalize( -p.xyz ); gl_Position = projectionMatrix * p; }",fragmentShader:"varying float z; varying vec3 n, v; uniform float uT, uK; void main(){ float f = pow( abs( dot( normalize( n ), normalize( v ) ) ), 3. ), a = fract( z / 44. - uT * .5 ), pk = pow( smoothstep( .35, .985, a ), 4. ) * smoothstep( 1., .985, a ), wv = .6 + .4 * sin( z * 1.1 - uT * 9. ); float e = smoothstep( 0., 3., z ); gl_FragColor = vec4( vec3( .16, .42, 1.6 ) * f * e * uK * ( .05 * wv + pk * 1.3 ) + vec3( .8, .95, 1.2 ) * pk * pow( f, 4. ) * uK * 3., 1. ); }"}));Z.position.copy(W),Z.lookAt(V),Z.frustumCulled=!1,Z.renderOrder=5,g.add(Z),g.traverse(X=>{X.isLight&&X.layers.enableAll()});let $=0,Ee=0,We=Math.min(Math.max(1,$t.dpr),c.dpr),ne=!1,Ae=new hn(4,4,{type:dn,samples:0,generateMipmaps:!0,minFilter:Ln});f.mirror.tMirror.value=Ae.texture;function le(){if(Math.abs($t.w-$)<1&&Math.abs($t.h-Ee)<1||($=$t.w,Ee=$t.h,!$||!Ee))return;i.setPixelRatio(We),i.setSize($,Ee,!1);let X=i.getDrawingBufferSize(f.wire.uRes.value);f.wire.uMin.value=.95*We,b.size(X.x,X.y),Ae.setSize(Math.round(X.x*c.mirror),Math.round(X.y*c.mirror)),ne=$/Ee<.95,v.aspect=$/Ee}let Te=new Kn,ge=new wt,je=new wt,ot=G(),Ke=G();function dt(X,se){p.position.set(v.position.x,2*X-v.position.y,v.position.z),v.getWorldDirection(ot),ot.y*=-1,p.layers.set(2),se&&p.layers.enable(3),Ke.set(0,1,0).applyQuaternion(v.quaternion),Ke.y*=-1,p.up.copy(Ke),p.lookAt(ot.add(p.position)),p.near=v.near,p.far=v.far,p.updateMatrixWorld(),p.projectionMatrix.copy(v.projectionMatrix),f.mirror.uMM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(p.projectionMatrix).multiply(p.matrixWorldInverse),Te.setComponents(0,1,0,-X-.01).applyMatrix4(p.matrixWorldInverse),ge.set(Te.normal.x,Te.normal.y,Te.normal.z,Te.constant);let Pe=p.projectionMatrix.elements;je.set((Math.sign(ge.x)+Pe[8])/Pe[0],(Math.sign(ge.y)+Pe[9])/Pe[5],-1,(1+Pe[10])/Pe[14]),ge.multiplyScalar(2/ge.dot(je)),Pe[2]=ge.x,Pe[6]=ge.y,Pe[10]=ge.z+1,Pe[14]=ge.w,p.projectionMatrixInverse.copy(p.projectionMatrix).invert(),f.reflective.forEach(oe=>oe.visible=!1),i.setRenderTarget(Ae),i.clear(),i.render(g,p),f.reflective.forEach(oe=>oe.visible=!0)}let _e=G(),De=G(),xe=G(),Et=G(),z={pos:G(0,0,0)},F={x:0,y:0,tx:0,ty:0},re=G(),ie=null,ce=!1,fe=0,Ie=-1,L=-1,Be=!1;function ve(X){let se=0;for(;se<Ts.length-2&&X>Ts[se+1].k;)se++;let Pe=Ts[se],oe=Ts[se+1],Le=Yt((X-Pe.k)/(oe.k-Pe.k)),Ye=Dt=>ht(Pe[Dt],oe[Dt],Le),ae=(Dt,rn)=>rn.copy(Pe[Dt]).lerp(oe[Dt],Le),Qe=Ye("lit"),vt=f.sunDir.value.copy(Pe.dir).lerp(oe.dir,Le).normalize(),At=M.U;return _.dot(vt)<.99999&&_.copy(vt),m.position.copy(_),ae("sunC",m.color),m.intensity=Ye("sun"),f.sunCol.value.copy(m.color).multiplyScalar(m.intensity),f.amb.value.copy(he.copy(Pe.hor).lerp(oe.hor,Le)).lerp(mt.copy(Pe.top).lerp(oe.top,Le),.45).multiplyScalar(Ye("env")*.85),ae("top",At.uTop.value),ae("hor",At.uHor.value).multiplyScalar(1.12),ae("low",At.uLow.value),At.uDusk.value.copy(c_).multiplyScalar(Ye("dusk")),At.uSun.value.copy(m.color).multiplyScalar(Yt(m.intensity/4)*(1-.8*bt(4.45,5,X)*(1-bt(6.3,6.36,X)))),At.uDir.value.copy(vt),At.uDisc.value=X>4.46&&X<6.36?.12:1,At.uStar.value=Ye("star"),At.uCloud.value=Ye("cloud"),{A:Pe,B:oe,k:Le,n:Ye,col:ae,lit:Qe,dir:vt,S:At}}function ke(X,se,Pe){if(le(),!$||!Ee)return;i.info.reset();let oe=Math.min(yn,Math.floor(X)),Le=X-oe,Ye=oe===yn?yn+Le:oe+(Le<=0?0:t_(Le)),ae=Ye>yn+.5?0:Math.min(yn,Ye);Op(Ye,z),_e.copy(z.pos),ne&&(z.yaw+=ht(Up[oe],Up[oe+1],Ye-oe));let Qe=z.far,vt=oe===yn&&Le>0?0:1;!e&&$t.hover&&(F.tx=$t.mx*2-1,F.ty=$t.my*2-1),F.x=ht(F.x,F.tx,1-Math.exp(-Pe*3)),F.y=ht(F.y,F.ty,1-Math.exp(-Pe*3)),xe.set(Math.sin(z.yaw)*Math.cos(z.pitch),Math.sin(z.pitch),-Math.cos(z.yaw)*Math.cos(z.pitch)),De.copy(_e).addScaledVector(xe,Qe);let At=Qe*.022;e||(_e.x+=Math.sin(se*.23)*Qe*.009*vt,_e.y+=Math.sin(se*.17+1)*Qe*.004*vt),_e.x+=F.x*At,_e.y-=F.y*At*.5,ne&&_e.addScaledVector(xe,-.12*Qe*(vt||1)),_e.y=Math.max(_e.y,Wn(_e.x,_e.z)+1.5),v.position.copy(_e),v.lookAt(vt?De:Et.copy(_e).add(xe)),ne?v.setViewOffset($,Ee,0,Ee*(.17+.09*(1-Yt(ae))),$,Ee):v.setViewOffset($,Ee,-$*Yt(($-700)/5200,.04,.12),0,$,Ee),v.fov=ne?Math.min(66,z.f*1.42):z.f,v.updateProjectionMatrix(),v.updateMatrixWorld(),f.view.frame++,f.view.eye.copy(_e),f.view.focal=v.projectionMatrix.elements[5]*Ee*We/2;for(let qe of f.grass)qe.mesh.visible=Math.hypot(qe.x-_e.x,qe.z-_e.z)-qe.r<(c.lite?70:130);ie=Ye;let{A:Dt,B:rn,k:si,n:Fn,col:D,lit:J,dir:be,S:we}=ve(Ye);we.uT.value=se,M.mesh.position.copy(_e);{let qe=0;for(;qe<Ve.length-2&&Ye>Ve[qe+1][0];)qe++;let w=Yt((Ye-Ve[qe][0])/(Ve[qe+1][0]-Ve[qe][0])),k=qe+w;Math.abs(k-Ie)>.012&&(g.environment=M.blend(Ve[qe][1],Ve[qe+1][1],w),Ie=k),g.environmentIntensity=Fn("env")}f.t.value=e?3:se,f.lit.value=J,f.wet.value=Fn("wet");let Ce=bt(.3,.85,J),Me=qe=>$f(qe.x,J);h.M.luz.emissiveIntensity=9*(1-.75*bt(4.8,5.6,ae)),f.face.emissiveIntensity=.05+Ce*.22,f.wire.uT.value=e?.35:se,f.wire.uPower.value=ht(10,7,Ce),f.wire.uWire.value.set("#25282c").lerp(he.set("#12161f"),Ce),f.wire.uSky.value.copy(we.uHor.value).multiplyScalar(.6),m.shadow.intensity=1,m.shadow.autoUpdate=m.intensity>.01;{let qe=bt(3.4,3.85,ae)*(1-bt(4.3,4.6,ae)),w=bt(4.3,4.7,ae)*(1-bt(5.6,5.9,ae)),k=bt(5.1,5.75,ae);E.intensity=235*qe*Ce,E.shadow.autoUpdate=qe>0,[w,w,k].forEach((ee,j)=>fi.foco[j*12+3]=P[j][3]*ee*Ce),fi.state[3]=ae>4.3?1:0}re.copy(_e).lerp(De,.55),fi.state[0]=ae>2.9?J:0,fi.state[1]=290,fi.state[2]=26,R.uniforms.uK.value=.085*(1-bt(4.6,5.2,ae)),I.visible=J>.1;let gt=e?1:.3+.7*Math.pow(.5+.5*Math.sin(se*2.1),3);H.forEach(qe=>{qe.material.emissiveIntensity=(.15+Ce*14)*gt});let ft=bt(5.1,5.8,ae)*(1-bt(6,6.3,Ye));Z.material.uniforms.uK.value=ft,Z.visible=ft>.01,h.zone(ae),h.drive.update(ae,Pe,e),h.cars(ae,e?0:Pe),h.sparks(ae,e),h.crew.update(e?0:Pe,v),e||h.wind(se);let Je=b.light,rt=[...f.lamps.map(qe=>({q:qe,c:[1,.72,.42],k:.017*Me(qe)})),{q:N,c:[1,.9,.74],k:.025},...f.beacons.map((qe,w)=>({q:qe,c:[1,.1,.05],k:(w===1?.03:.007)*gt}))].map(qe=>({...qe,e:qe.q.distanceTo(re)})).sort((qe,w)=>qe.e-w.e);for(let qe=0;qe<b.LAMPS;qe++){let w=rt[qe];w&&J>.06?(Je.uLamp.value[qe].set(w.q.x,w.q.y,w.q.z,w.k*(w.c[0]===1&&w.c[1]===.72?1:Ce)*(w.c[1]>.5&&w.k>.02?1-.85*bt(4.7,5.4,ae):1)),Je.uLampC.value[qe].set(...w.c)):Je.uLamp.value[qe].w=0}Je.uSunDir.value.copy(be),Je.uSunCol.value.copy(f.sunCol.value),Je.uVol.value=Fn("vol"),Je.uFar.value=Math.min(m.shadow.camera.far*.95,190),Je.uT.value=e?0:se,Je.uAO.value=1;let at=b.mix;D("fog",at.uFog.value),D("glow",at.uGlow.value),at.uDens.value=Fn("dens");let nt=b.out;nt.toneMappingExposure.value=Fn("exp"),nt.uLift.value.fromArray(Dt.lift).lerp(He.fromArray(rn.lift),si),nt.uGain.value.fromArray(Dt.gain).lerp(He.fromArray(rn.gain),si),nt.uSat.value=Fn("sat"),nt.uCon.value=Fn("con"),nt.uT.value=e?0:se,nt.uPx.value.set(1/f.wire.uRes.value.x,1/f.wire.uRes.value.y),nt.uSharp.value=Yt(($t.dpr-We)*.9,0,.75),nt.uBloom.value=ht(.2,.2,Ce);let Tt=ae>1.1&&ae<2.95,Nn=f.wet.value;f.mirror.uMirror.value=0,fe++;let Ft=Math.abs(Ye-L)>2e-4;L=Ye,Be&&!ce&&(Tt||Nn>.02&&ae<5.4)&&((!c.lite||Ft||fe%2===1)&&dt(Tt?Jc:Xe+.06,Tt),f.mirror.uMirror.value=Tt?bt(1.1,1.3,ae)*(1-bt(2.75,2.95,ae)):1),i.shadowMap.needsUpdate=!Be||fe%(c.lite?Ft?2:4:1)===0,b.render(g,v,m),Be=!0}let he=new Ze,mt=new Ze,He=G(),Ve=[],A=X=>{ve(X),Ve.push([X,M.bake()])},y=X=>{ve(X);let se=M.bake();return ie!==null&&ve(ie),se};A(0),await l(),A(2.3),await l(),Bi("cielos");let q=new Set,Re=async(X,se=l)=>{g.environment||=Ve[0][1];let Pe=[],oe=performance.now();for(let Le of X){let Ye=Le.material.uuid+!!Le.isInstancedMesh+!!Le.instanceColor+Le.receiveShadow;q.has(Ye)||(q.add(Ye),i.setRenderTarget(b.target),Pe.push(i.compileAsync(Le,v,g)),i.setRenderTarget(null),performance.now()-oe>7&&(await se(),oe=performance.now()))}await Promise.all(Pe)},me=()=>{let X=[];return g.traverse(se=>{se.isMesh&&X.push(se)}),X},ze=X=>{for(;X;X=X.parent)if(!X.visible)return!1;return!0},Ue=new hn(4,4,{type:dn,samples:c.msaa}),de=X=>{let se=me(),Pe=se.map(ae=>[ae.visible,ae.frustumCulled]),oe=new Set(X),Le=[];for(let ae of X)for(let Qe=ae.parent;Qe;Qe=Qe.parent)Qe.visible||(Le.push(Qe),Qe.visible=!0);se.forEach(ae=>{ae.visible=oe.has(ae),ae.frustumCulled=!1});let Ye=i.shadowMap.needsUpdate;i.shadowMap.needsUpdate=!1,i.setRenderTarget(Ue),i.render(g,v),i.setRenderTarget(null),i.shadowMap.needsUpdate=Ye,Le.forEach(ae=>ae.visible=!1),se.forEach((ae,Qe)=>{[ae.visible,ae.frustumCulled]=Pe[Qe]})},ue=null,Fe=async()=>{ve(0),h.zone(0),h.drive.update(1.1,.016,e);let X=me().filter(ze),se=Promise.all(b.compile());ue=new Set(X);let Pe=Re(X);await u.early,Bi("texturas"),await yh(i,u.T,l),Bi("subidas"),await Pe,await se,Bi("compilado"),ke(0,0,.016),Bi("primer cuadro"),await l();for(let oe of[1.5,1,.5,0,0])ke(oe,0,.016),await l();Be=!1,ke(0,0,.016),ke(0,0,.016),Bi("listo")},B=0,pe=async X=>{await h.more(X),T(h.root),h.zone(ie??0),Bi("pueblo");let se=me(),Pe=c.low?4:6;se.sort((oe,Le)=>ue.has(Le)-ue.has(oe)),await Re(se,X);for(let oe=0;oe<se.length;oe+=Pe)oe%(Pe*4)===0&&ue.has(se[oe])===!1&&(B=1),de(se.slice(oe,oe+Pe)),await X();B=1,await u.late,await yh(i,u.T,X),B=2;for(let oe of[2.7,3,3.14,3.28,3.4,3.5,3.6,3.68,3.8,4,4.2,4.46,4.75,5.1,6,6.36,6.46,6.56,7])await X(),A(oe),ie!==null&&ve(ie);dp(u.T),B=yn+1,Bi("completo")},K=0,ye=0;return{draw:ke,pace:X=>{if(B<=yn||ye<150){ye++;return}X>.036&&X<.2?K++:K=Math.max(0,K-.5),!(K<50)&&(K=0,We>.8?(We=Math.max(.75,We-.12),$=0):ce||(ce=!0,v.layers.disable(1),m.shadow.mapSize.set(1024,1024),m.shadow.map?.dispose(),m.shadow.map=null))},full:h.full,envs:Ve,bakeAt:y,late:u.late,read:h.read,tier:c,gpu:a,kind:o,prepare:Fe,finish:pe,get open(){return B},SHOTS:Ei,renderer:i,scene:g,cam:v,U:f,world:h,DAY:Ts,info:()=>i.info.render,size:()=>[$,Ee,We,ce],setScale:X=>{We=X,$=0,ce=!1,v.layers.enable(1)}}}var Fh=s=>(globalThis.requestAnimationFrame||(e=>setTimeout(()=>e(performance.now()),16)))(s),h_=()=>new Promise(s=>Fh(()=>setTimeout(s)));function d_(s){let e=null,t=null,n=!1,i=!1,r=1,a=!1,o=0,c=[2.6,1.6,2,1.6,2,1.6,1.8],l=[2.3,3.7,4.3,3.6,3.1,3.2,3.5],u=c.length-1,d=P=>e.open>=P,f=0,h=0,g=!1,v=!0,p=0,m=-1,x=()=>g?f+Math.min(1,h):f,S=P=>{clearTimeout(p),s({cut:!0}),p=setTimeout(function C(){if(!d(P)){p=setTimeout(C,60);return}p=0,f=P,h=0,g=!1,setTimeout(()=>s({cut:!1}),90)},n?0:340)},_=P=>{!v||p||i||(g?(h+=P/l[f],h>=1&&(f=(f+1)%(u+1),h=0,g=!1)):(h+=P)>c[f]&&d(f+1)&&(h=0,g=!0))},M=0,T=0,b=0,E=P=>{Fh(E);let C=Math.min(.1,(P-M)/1e3||.016),R=v||n?C:0;if(M=P,t?.draw(v?C:0,r>0),r<=0)return;_(C),b+=R;let O=x();O!==m&&s({p:m=O}),e.draw(O,b,R),e.pace(C),O>3.4&&O<4.6&&(T+=R)>1.5&&(T=0,e.read())},N=async P=>{n=P.still,v=!n,e=await Bp(P.canvas,n,H=>s({load:H*.8})),await e.prepare(),s({load:1,live:!0,gpu:e.gpu,kind:e.kind}),Fh(E);let C=!1,R=()=>r>0?!g:performance.now()-o>160,O=async H=>{do await h_();while(!H()||!R())},I=(async()=>{t=Lh(e,n,()=>O(()=>a||r<=0),P.minis,H=>s({mini:H})),await t.ready})().catch(H=>{console.error(H),t=null}).then(()=>{C=!0});await e.finish(()=>O(()=>r>0||C)),a=!0,await I,s({done:!0})};return{on(P){if(P.view&&Object.assign($t,P.view),"trip"in P&&(r=P.trip,P.resized||(o=performance.now())),P.resized&&t?.resize(),"hold"in P&&(i=P.hold),"on"in P&&(v=P.on),"go"in P&&e){let C=P.go;v&&!g&&C===f+1&&d(C)?(h=0,g=!0):(g||C!==f)&&S(C)}P.start&&N(P.start).catch(C=>{console.error(C),s({fail:String(C?.message||C),cpu:/aceleración/.test(C?.message)})})},peek:()=>({line:e,minis:t,view:$t,p:x(),jump:P=>{f=Math.min(u,Math.floor(P)),h=P-f,g=h>0,g||(h=0)}})}}if(typeof document>"u"){let s=d_(e=>self.postMessage(e));self.onmessage=e=>s.on(e.data),self.__engine=s}export{d_ as makeEngine};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
