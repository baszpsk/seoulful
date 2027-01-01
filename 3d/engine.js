/* Seoulful Staff 3D characters; three.js (MIT, mrdoob and contributors) */
var Jm=Object.defineProperty;var ju=(i,e)=>{for(var t in e)Jm(i,t,{get:e[t],enumerable:!0})};var Nu={};ju(Nu,{FACE_SHAPES:()=>Sl,FACE_STYLES:()=>Wa,Figure:()=>bl,MOVES:()=>Mt,R3:()=>i2,SPIN_PAD:()=>dl,VARIANTS:()=>nr,baseOf:()=>Je,bleed:()=>CM,broken:()=>TM,calm:()=>AM,crowd:()=>ZM,cutCount:()=>yM,emblem:()=>HM,face:()=>IM,frameOf:()=>_M,has:()=>Sv,hasThing:()=>ul,headV:()=>FM,hold:()=>SM,lookKey:()=>Ur,manifest:()=>Av,moveClock:()=>Hm,ok:()=>hM,rest:()=>mM,setBase:()=>dv,stage:()=>YM,staged:()=>JM,steps:()=>pM,still:()=>RM,thing:()=>zM,tuckDrop:()=>e2,tune:()=>QM,version:()=>$M,whole:()=>Am});var Fd=0,bh=1,Dd=2;var yr=1,Nd=2,bs=3,Tn=0,Ft=1,Zt=2,ii=0,xs=1,ya=2,xh=3,va=4,Ud=5;var vr=100,Od=101,kd=102,Bd=103,zd=104,Gd=200,Hd=201,Vd=202,Wd=203,_h=204,yh=205,qd=206,Xd=207,jd=208,Kd=209,Yd=210,Jd=211,Zd=212,Qd=213,$d=214,Eo=0,To=1,Ro=2,ts=3,Co=4,Io=5,Po=6,Lo=7,Zo=0,e0=1,t0=2,ln=0,vh=1,Mh=2,wh=3,Sh=4,Ah=5,Eh=6,Mr=7,rh="attached",n0="detached",Th=300,Ji=301,wr=302,Qo=303,$o=304,Ma=306,Zn=1e3,Sn=1001,ns=1002,Ot=1003,ec=1004;var Sr=1005;var Et=1006,_s=1007;var _n=1008;var mn=1009,Rh=1010,Ch=1011,ys=1012,tc=1013,Gn=1014,yn=1015,Hn=1016,nc=1017,ic=1018,vs=1020,Ih=35902,Ph=35899,Lh=1021,Fh=1022,vn=1023,Qn=1026,Zi=1027,Ms=1028,rc=1029,Qi=1030,sc=1031;var ac=1033,wa=33776,Sa=33777,Aa=33778,Ea=33779,oc=35840,cc=35841,lc=35842,hc=35843,fc=36196,uc=37492,dc=37496,pc=37488,mc=37489,Ta=37490,gc=37491,bc=37808,xc=37809,_c=37810,yc=37811,vc=37812,Mc=37813,wc=37814,Sc=37815,Ac=37816,Ec=37817,Tc=37818,Rc=37819,Cc=37820,Ic=37821,Pc=36492,Lc=36494,Fc=36495,Dc=36283,Nc=36284,Ra=36285,Uc=36286;var hr=2300,fr=2301,wo=2302,sh=2303,ah=2400,oh=2401,ch=2402,i0=2500;var Dh=0,Ca=1,ws=2,r0=3200;var Ss=0,s0=1,Ri="",_t="srgb",on="srgb-linear",ta="linear",ot="srgb";var So=7680;var a0=519,o0=512,c0=513,l0=514,Oc=515,h0=516,f0=517,kc=518,u0=519,Nh=35044;var Uh="300 es",Bn=2e3,is=2001;function Zm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Qm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function rs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function d0(){let i=rs("canvas");return i.style.display="block",i}var Ku={},ss=null;function na(...i){let e="THREE."+i.shift();ss?ss("log",e,...i):console.log(e,...i)}function p0(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function De(...i){i=p0(i);let e="THREE."+i.shift();if(ss)ss("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ze(...i){i=p0(i);let e="THREE."+i.shift();if(ss)ss("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function lr(...i){let e=i.join(" ");e in Ku||(Ku[e]=!0,De(...i))}function m0(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var g0={[Eo]:To,[Ro]:Po,[Co]:Lo,[ts]:Io,[To]:Eo,[Po]:Ro,[Lo]:Co,[Io]:ts},$n=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},$t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Yu=1234567,$s=Math.PI/180,ur=180/Math.PI;function zn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($t[i&255]+$t[i>>8&255]+$t[i>>16&255]+$t[i>>24&255]+"-"+$t[e&255]+$t[e>>8&255]+"-"+$t[e>>16&15|64]+$t[e>>24&255]+"-"+$t[t&63|128]+$t[t>>8&255]+"-"+$t[t>>16&255]+$t[t>>24&255]+$t[n&255]+$t[n>>8&255]+$t[n>>16&255]+$t[n>>24&255]).toLowerCase()}function $e(i,e,t){return Math.max(e,Math.min(t,i))}function Oh(i,e){return(i%e+e)%e}function $m(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function eg(i,e,t){return i!==e?(t-i)/(e-i):0}function ea(i,e,t){return(1-t)*i+t*e}function tg(i,e,t,n){return ea(i,e,1-Math.exp(-t*n))}function ng(i,e=1){return e-Math.abs(Oh(i,e*2)-e)}function ig(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function rg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function sg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function ag(i,e){return i+Math.random()*(e-i)}function og(i){return i*(.5-Math.random())}function cg(i){i!==void 0&&(Yu=i);let e=Yu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function lg(i){return i*$s}function hg(i){return i*ur}function fg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function ug(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function dg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function pg(i,e,t,n,r){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),h=a((e+n)/2),u=s((e-n)/2),f=a((e-n)/2),p=s((n-e)/2),g=a((n-e)/2);switch(r){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*p,o*c);break;case"YXY":i.set(l*p,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*p,o*h,o*c);break;default:De("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function kn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function ct(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var kh={DEG2RAD:$s,RAD2DEG:ur,generateUUID:zn,clamp:$e,euclideanModulo:Oh,mapLinear:$m,inverseLerp:eg,lerp:ea,damp:tg,pingpong:ng,smoothstep:ig,smootherstep:rg,randInt:sg,randFloat:ag,randFloatSpread:og,seededRandom:cg,degToRad:lg,radToDeg:hg,isPowerOfTwo:fg,ceilPowerOfTwo:ug,floorPowerOfTwo:dg,setQuaternionFromProperEuler:pg,normalize:ct,denormalize:kn},Vh=class Vh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Vh.prototype.isVector2=!0;var Ve=Vh,ut=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3],f=s[a+0],p=s[a+1],g=s[a+2],b=s[a+3];if(u!==b||l!==f||c!==p||h!==g){let m=l*f+c*p+h*g+u*b;m<0&&(f=-f,p=-p,g=-g,b=-b,m=-m);let d=1-o;if(m<.9995){let M=Math.acos(m),y=Math.sin(M);d=Math.sin(d*M)/y,o=Math.sin(o*M)/y,l=l*d+f*o,c=c*d+p*o,h=h*d+g*o,u=u*d+b*o}else{l=l*d+f*o,c=c*d+p*o,h=h*d+g*o,u=u*d+b*o;let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],u=s[a],f=s[a+1],p=s[a+2],g=s[a+3];return e[t]=o*g+h*u+l*p-c*f,e[t+1]=l*g+h*f+c*u-o*p,e[t+2]=c*g+h*p+o*f-l*u,e[t+3]=h*g-o*u-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),u=o(s/2),f=l(n/2),p=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"YZX":this._x=f*h*u+c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u-f*p*g;break;case"XZY":this._x=f*h*u-c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u+f*p*g;break;default:De("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-r*o,this._w=a*h-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Wh=class Wh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ju.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ju.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),h=2*(o*t-s*r),u=2*(s*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=r+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Dl.copy(this).projectOnVector(e),this.sub(Dl)}reflect(e){return this.sub(Dl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Wh.prototype.isVector3=!0;var N=Wh,Dl=new N,Ju=new ut,qh=class qh{constructor(e,t,n,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],g=n[8],b=r[0],m=r[3],d=r[6],M=r[1],y=r[4],x=r[7],v=r[2],S=r[5],w=r[8];return s[0]=a*b+o*M+l*v,s[3]=a*m+o*y+l*S,s[6]=a*d+o*x+l*w,s[1]=c*b+h*M+u*v,s[4]=c*m+h*y+u*S,s[7]=c*d+h*x+u*w,s[2]=f*b+p*M+g*v,s[5]=f*m+p*y+g*S,s[8]=f*d+p*x+g*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*s,p=c*s-a*l,g=t*u+n*f+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/g;return e[0]=u*b,e[1]=(r*c-h*n)*b,e[2]=(o*n-r*a)*b,e[3]=f*b,e[4]=(h*t-r*l)*b,e[5]=(r*s-o*t)*b,e[6]=p*b,e[7]=(n*l-c*t)*b,e[8]=(a*t-n*s)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return lr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Nl.makeScale(e,t)),this}rotate(e){return lr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Nl.makeRotation(-e)),this}translate(e,t){return lr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Nl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};qh.prototype.isMatrix3=!0;var Ge=qh,Nl=new Ge,Zu=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qu=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mg(){let i={enabled:!0,workingColorSpace:on,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ot&&(r.r=_i(r.r),r.g=_i(r.g),r.b=_i(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ot&&(r.r=es(r.r),r.g=es(r.g),r.b=es(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ri?ta:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return lr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return lr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[on]:{primaries:e,whitePoint:n,transfer:ta,toXYZ:Zu,fromXYZ:Qu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:_t},outputColorSpaceConfig:{drawingBufferColorSpace:_t}},[_t]:{primaries:e,whitePoint:n,transfer:ot,toXYZ:Zu,fromXYZ:Qu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:_t}}}),i}var Ye=mg();function _i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function es(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var zr,Fo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{zr===void 0&&(zr=rs("canvas")),zr.width=e.width,zr.height=e.height;let r=zr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=zr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=rs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=_i(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(_i(t[n]/255)*255):t[n]=_i(t[n]);return{data:t,width:e.width,height:e.height}}else return De("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},gg=0,as=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gg++}),this.uuid=zn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Ul(r[a].image)):s.push(Ul(r[a]))}else s=Ul(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Ul(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Fo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(De("Texture: Unable to serialize Texture."),{})}var bg=0,Ol=new N,qt=class i extends $n{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Sn,r=Sn,s=Et,a=_n,o=vn,l=mn,c=i.DEFAULT_ANISOTROPY,h=Ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bg++}),this.uuid=zn(),this.name="",this.source=new as(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ve(0,0),this.repeat=new Ve(1,1),this.center=new Ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Ol).x}get height(){return this.source.getSize(Ol).y}get depth(){return this.source.getSize(Ol).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){De(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){De(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Th)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zn:e.x=e.x-Math.floor(e.x);break;case Sn:e.x=e.x<0?0:1;break;case ns:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zn:e.y=e.y-Math.floor(e.y);break;case Sn:e.y=e.y<0?0:1;break;case ns:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};qt.DEFAULT_IMAGE=null;qt.DEFAULT_MAPPING=Th;qt.DEFAULT_ANISOTROPY=1;var Xh=class Xh{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],g=l[9],b=l[2],m=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-b)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+b)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,x=(p+1)/2,v=(d+1)/2,S=(h+f)/4,w=(u+b)/4,_=(g+m)/4;return y>x&&y>v?y<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(y),r=S/n,s=w/n):x>v?x<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),n=S/r,s=_/r):v<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(v),n=w/s,r=_/s),this.set(n,r,s,t),this}let M=Math.sqrt((m-g)*(m-g)+(u-b)*(u-b)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-b)/M,this.z=(f-h)/M,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Xh.prototype.isVector4=!0;var it=Xh,Do=class extends $n{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Et,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new it(0,0,e,t),this.scissorTest=!1,this.viewport=new it(0,0,e,t),this.textures=[];let r={width:e,height:t,depth:n.depth},s=new qt(r),a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Et,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new as(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xt=class extends Do{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ia=class extends qt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=Sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var No=class extends qt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=Sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Jo=class Jo{constructor(e,t,n,r,s,a,o,l,c,h,u,f,p,g,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,h,u,f,p,g,b,m)}set(e,t,n,r,s,a,o,l,c,h,u,f,p,g,b,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=r,d[1]=s,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=b,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Jo().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Gr.setFromMatrixColumn(e,0).length(),s=1/Gr.setFromMatrixColumn(e,1).length(),a=1/Gr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let f=a*h,p=a*u,g=o*h,b=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=f-b*c,t[9]=-o*l,t[2]=b-f*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,p=l*u,g=c*h,b=c*u;t[0]=f+b*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=b+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,p=l*u,g=c*h,b=c*u;t[0]=f-b*o,t[4]=-a*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=b-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,p=a*u,g=o*h,b=o*u;t[0]=l*h,t[4]=g*c-p,t[8]=f*c+b,t[1]=l*u,t[5]=b*c+f,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,p=a*c,g=o*l,b=o*c;t[0]=l*h,t[4]=b-f*u,t[8]=g*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+g,t[10]=f-b*u}else if(e.order==="XZY"){let f=a*l,p=a*c,g=o*l,b=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+b,t[5]=a*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*h,t[10]=b*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xg,e,_g)}lookAt(e,t,n){let r=this.elements;return bn.subVectors(e,t),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Ui.crossVectors(n,bn),Ui.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Ui.crossVectors(n,bn)),Ui.normalize(),Za.crossVectors(bn,Ui),r[0]=Ui.x,r[4]=Za.x,r[8]=bn.x,r[1]=Ui.y,r[5]=Za.y,r[9]=bn.y,r[2]=Ui.z,r[6]=Za.z,r[10]=bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],g=n[2],b=n[6],m=n[10],d=n[14],M=n[3],y=n[7],x=n[11],v=n[15],S=r[0],w=r[4],_=r[8],E=r[12],C=r[1],T=r[5],I=r[9],L=r[13],P=r[2],D=r[6],k=r[10],U=r[14],z=r[3],V=r[7],Y=r[11],J=r[15];return s[0]=a*S+o*C+l*P+c*z,s[4]=a*w+o*T+l*D+c*V,s[8]=a*_+o*I+l*k+c*Y,s[12]=a*E+o*L+l*U+c*J,s[1]=h*S+u*C+f*P+p*z,s[5]=h*w+u*T+f*D+p*V,s[9]=h*_+u*I+f*k+p*Y,s[13]=h*E+u*L+f*U+p*J,s[2]=g*S+b*C+m*P+d*z,s[6]=g*w+b*T+m*D+d*V,s[10]=g*_+b*I+m*k+d*Y,s[14]=g*E+b*L+m*U+d*J,s[3]=M*S+y*C+x*P+v*z,s[7]=M*w+y*T+x*D+v*V,s[11]=M*_+y*I+x*k+v*Y,s[15]=M*E+y*L+x*U+v*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],p=e[14],g=e[3],b=e[7],m=e[11],d=e[15],M=l*p-c*f,y=o*p-c*u,x=o*f-l*u,v=a*p-c*h,S=a*f-l*h,w=a*u-o*h;return t*(b*M-m*y+d*x)-n*(g*M-m*v+d*S)+r*(g*y-b*v+d*w)-s*(g*x-b*S+m*w)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(s*h-o*l)+r*(s*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],p=e[11],g=e[12],b=e[13],m=e[14],d=e[15],M=t*o-n*a,y=t*l-r*a,x=t*c-s*a,v=n*l-r*o,S=n*c-s*o,w=r*c-s*l,_=h*b-u*g,E=h*m-f*g,C=h*d-p*g,T=u*m-f*b,I=u*d-p*b,L=f*d-p*m,P=M*L-y*I+x*T+v*C-S*E+w*_;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/P;return e[0]=(o*L-l*I+c*T)*D,e[1]=(r*I-n*L-s*T)*D,e[2]=(b*w-m*S+d*v)*D,e[3]=(f*S-u*w-p*v)*D,e[4]=(l*C-a*L-c*E)*D,e[5]=(t*L-r*C+s*E)*D,e[6]=(m*x-g*w-d*y)*D,e[7]=(h*w-f*x+p*y)*D,e[8]=(a*I-o*C+c*_)*D,e[9]=(n*C-t*I-s*_)*D,e[10]=(g*S-b*x+d*M)*D,e[11]=(u*x-h*S-p*M)*D,e[12]=(o*E-a*T-l*_)*D,e[13]=(t*T-n*E+r*_)*D,e[14]=(b*y-g*v-m*M)*D,e[15]=(h*v-u*y+f*M)*D,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,u=o+o,f=s*c,p=s*h,g=s*u,b=a*h,m=a*u,d=o*u,M=l*c,y=l*h,x=l*u,v=n.x,S=n.y,w=n.z;return r[0]=(1-(b+d))*v,r[1]=(p+x)*v,r[2]=(g-y)*v,r[3]=0,r[4]=(p-x)*S,r[5]=(1-(f+d))*S,r[6]=(m+M)*S,r[7]=0,r[8]=(g+y)*w,r[9]=(m-M)*w,r[10]=(1-(f+b))*w,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let a=Gr.set(r[0],r[1],r[2]).length(),o=Gr.set(r[4],r[5],r[6]).length(),l=Gr.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Dn.copy(this);let c=1/a,h=1/o,u=1/l;return Dn.elements[0]*=c,Dn.elements[1]*=c,Dn.elements[2]*=c,Dn.elements[4]*=h,Dn.elements[5]*=h,Dn.elements[6]*=h,Dn.elements[8]*=u,Dn.elements[9]*=u,Dn.elements[10]*=u,t.setFromRotationMatrix(Dn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,r,s,a,o=Bn,l=!1){let c=this.elements,h=2*s/(t-e),u=2*s/(n-r),f=(t+e)/(t-e),p=(n+r)/(n-r),g,b;if(l)g=s/(a-s),b=a*s/(a-s);else if(o===Bn)g=-(a+s)/(a-s),b=-2*a*s/(a-s);else if(o===is)g=-a/(a-s),b=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=Bn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-r),f=-(t+e)/(t-e),p=-(n+r)/(n-r),g,b;if(l)g=1/(a-s),b=a/(a-s);else if(o===Bn)g=-2/(a-s),b=-(a+s)/(a-s);else if(o===is)g=-1/(a-s),b=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Jo.prototype.isMatrix4=!0;var Se=Jo,Gr=new N,Dn=new Se,xg=new N(0,0,0),_g=new N(1,1,1),Ui=new N,Za=new N,bn=new N,$u=new Se,ed=new ut,fn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin($e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin($e(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-$e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:De("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return $u.makeRotationFromQuaternion(e),this.setFromRotationMatrix($u,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ed.setFromEuler(this),this.setFromQuaternion(ed,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fn.DEFAULT_ORDER="XYZ";var os=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},yg=0,td=new N,Hr=new ut,di=new Se,Qa=new N,qs=new N,vg=new N,Mg=new ut,nd=new N(1,0,0),id=new N(0,1,0),rd=new N(0,0,1),sd={type:"added"},wg={type:"removed"},Vr={type:"childadded",child:null},kl={type:"childremoved",child:null},yt=class i extends $n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new fn,n=new ut,r=new N(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Se},normalMatrix:{value:new Ge}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new os,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hr.setFromAxisAngle(e,t),this.quaternion.multiply(Hr),this}rotateOnWorldAxis(e,t){return Hr.setFromAxisAngle(e,t),this.quaternion.premultiply(Hr),this}rotateX(e){return this.rotateOnAxis(nd,e)}rotateY(e){return this.rotateOnAxis(id,e)}rotateZ(e){return this.rotateOnAxis(rd,e)}translateOnAxis(e,t){return td.copy(e).applyQuaternion(this.quaternion),this.position.add(td.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(nd,e)}translateY(e){return this.translateOnAxis(id,e)}translateZ(e){return this.translateOnAxis(rd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Qa.copy(e):Qa.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(qs,Qa,this.up):di.lookAt(Qa,qs,this.up),this.quaternion.setFromRotationMatrix(di),r&&(di.extractRotation(r.matrixWorld),Hr.setFromRotationMatrix(di),this.quaternion.premultiply(Hr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(sd),Vr.child=e,this.dispatchEvent(Vr),Vr.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wg),kl.child=e,this.dispatchEvent(kl),kl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),di.multiply(e.parent.matrixWorld)),e.applyMatrix4(di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(sd),Vr.child=e,this.dispatchEvent(Vr),Vr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,e,vg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,Mg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};yt.DEFAULT_UP=new N(0,1,0);yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ct=class extends yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sg={type:"move"},cs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,n),d=this._getHandJoint(c,b);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Sg)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ct;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},b0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oi={h:0,s:0,l:0},$a={h:0,s:0,l:0};function Bl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Pe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ye.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Ye.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ye.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Ye.workingColorSpace){if(e=Oh(e,1),t=$e(t,0,1),n=$e(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Bl(a,s,e+1/3),this.g=Bl(a,s,e),this.b=Bl(a,s,e-1/3)}return Ye.colorSpaceToWorking(this,r),this}setStyle(e,t=_t){function n(s){s!==void 0&&parseFloat(s)<1&&De("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:De("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);De("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_t){let n=b0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):De("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_i(e.r),this.g=_i(e.g),this.b=_i(e.b),this}copyLinearToSRGB(e){return this.r=es(e.r),this.g=es(e.g),this.b=es(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_t){return Ye.workingToColorSpace(en.copy(this),e),Math.round($e(en.r*255,0,255))*65536+Math.round($e(en.g*255,0,255))*256+Math.round($e(en.b*255,0,255))}getHexString(e=_t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ye.workingColorSpace){Ye.workingToColorSpace(en.copy(this),t);let n=en.r,r=en.g,s=en.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ye.workingColorSpace){return Ye.workingToColorSpace(en.copy(this),t),e.r=en.r,e.g=en.g,e.b=en.b,e}getStyle(e=_t){Ye.workingToColorSpace(en.copy(this),e);let t=en.r,n=en.g,r=en.b;return e!==_t?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Oi),this.setHSL(Oi.h+e,Oi.s+t,Oi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Oi),e.getHSL($a);let n=ea(Oi.h,$a.h,t),r=ea(Oi.s,$a.s,t),s=ea(Oi.l,$a.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new Pe;Pe.NAMES=b0;var yi=class extends yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Nn=new N,pi=new N,zl=new N,mi=new N,Wr=new N,qr=new N,ad=new N,Gl=new N,Hl=new N,Vl=new N,Wl=new it,ql=new it,Xl=new it,Hi=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Nn.subVectors(e,t),r.cross(Nn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Nn.subVectors(r,t),pi.subVectors(n,t),zl.subVectors(e,t);let a=Nn.dot(Nn),o=Nn.dot(pi),l=Nn.dot(zl),c=pi.dot(pi),h=pi.dot(zl),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let f=1/u,p=(c*l-o*h)*f,g=(a*h-o*l)*f;return s.set(1-p-g,g,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,mi.x),l.addScaledVector(a,mi.y),l.addScaledVector(o,mi.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return Wl.setScalar(0),ql.setScalar(0),Xl.setScalar(0),Wl.fromBufferAttribute(e,t),ql.fromBufferAttribute(e,n),Xl.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Wl,s.x),a.addScaledVector(ql,s.y),a.addScaledVector(Xl,s.z),a}static isFrontFacing(e,t,n,r){return Nn.subVectors(n,t),pi.subVectors(e,t),Nn.cross(pi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Nn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Nn.cross(pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;Wr.subVectors(r,n),qr.subVectors(s,n),Gl.subVectors(e,n);let l=Wr.dot(Gl),c=qr.dot(Gl);if(l<=0&&c<=0)return t.copy(n);Hl.subVectors(e,r);let h=Wr.dot(Hl),u=qr.dot(Hl);if(h>=0&&u<=h)return t.copy(r);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Wr,a);Vl.subVectors(e,s);let p=Wr.dot(Vl),g=qr.dot(Vl);if(g>=0&&p<=g)return t.copy(s);let b=p*c-l*g;if(b<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(qr,o);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return ad.subVectors(s,r),o=(u-h)/(u-h+(p-g)),t.copy(r).addScaledVector(ad,o);let d=1/(m+b+f);return a=b*d,o=f*d,t.copy(n).addScaledVector(Wr,a).addScaledVector(qr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},It=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Un):Un.fromBufferAttribute(s,a),Un.applyMatrix4(e.matrixWorld),this.expandByPoint(Un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),eo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),eo.copy(n.boundingBox)),eo.applyMatrix4(e.matrixWorld),this.union(eo)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Un),Un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xs),to.subVectors(this.max,Xs),Xr.subVectors(e.a,Xs),jr.subVectors(e.b,Xs),Kr.subVectors(e.c,Xs),ki.subVectors(jr,Xr),Bi.subVectors(Kr,jr),sr.subVectors(Xr,Kr);let t=[0,-ki.z,ki.y,0,-Bi.z,Bi.y,0,-sr.z,sr.y,ki.z,0,-ki.x,Bi.z,0,-Bi.x,sr.z,0,-sr.x,-ki.y,ki.x,0,-Bi.y,Bi.x,0,-sr.y,sr.x,0];return!jl(t,Xr,jr,Kr,to)||(t=[1,0,0,0,1,0,0,0,1],!jl(t,Xr,jr,Kr,to))?!1:(no.crossVectors(ki,Bi),t=[no.x,no.y,no.z],jl(t,Xr,jr,Kr,to))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},gi=[new N,new N,new N,new N,new N,new N,new N,new N],Un=new N,eo=new It,Xr=new N,jr=new N,Kr=new N,ki=new N,Bi=new N,sr=new N,Xs=new N,to=new N,no=new N,ar=new N;function jl(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){ar.fromArray(i,s);let o=r.x*Math.abs(ar.x)+r.y*Math.abs(ar.y)+r.z*Math.abs(ar.z),l=e.dot(ar),c=t.dot(ar),h=n.dot(ar);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Gt=new N,io=new Ve,Ag=0,qe=class extends $n{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ag++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Nh,this.updateRanges=[],this.gpuType=yn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)io.fromBufferAttribute(this,t),io.applyMatrix3(e),this.setXY(t,io.x,io.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=kn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ct(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=kn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=kn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=kn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=kn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),r=ct(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),r=ct(r,this.array),s=ct(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var ra=class extends qe{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var sa=class extends qe{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var an=class extends qe{constructor(e,t,n){super(new Float32Array(e),t,n)}},Eg=new It,js=new N,Kl=new N,un=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Eg.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;js.subVectors(e,this.center);let t=js.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(js,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Kl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(js.copy(e.center).add(Kl)),this.expandByPoint(js.copy(e.center).sub(Kl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Tg=0,wn=new Se,Yl=new yt,Yr=new N,xn=new It,Ks=new It,Yt=new N,vt=class i extends $n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Zm(e)?sa:ra)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ge().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,t,n){return wn.makeTranslation(e,t,n),this.applyMatrix4(wn),this}scale(e,t,n){return wn.makeScale(e,t,n),this.applyMatrix4(wn),this}lookAt(e){return Yl.lookAt(e),Yl.updateMatrix(),this.applyMatrix4(Yl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yr).negate(),this.translate(Yr.x,Yr.y,Yr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new an(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&De("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new It);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];xn.setFromBufferAttribute(s),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(xn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Ks.setFromBufferAttribute(o),this.morphTargetsRelative?(Yt.addVectors(xn.min,Ks.min),xn.expandByPoint(Yt),Yt.addVectors(xn.max,Ks.max),xn.expandByPoint(Yt)):(xn.expandByPoint(Ks.min),xn.expandByPoint(Ks.max))}xn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Yt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Yt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Yt.fromBufferAttribute(o,c),l&&(Yr.fromBufferAttribute(e,c),Yt.add(Yr)),r=Math.max(r,n.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new qe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[];for(let _=0;_<n.count;_++)o[_]=new N,l[_]=new N;let c=new N,h=new N,u=new N,f=new Ve,p=new Ve,g=new Ve,b=new N,m=new N;function d(_,E,C){c.fromBufferAttribute(n,_),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,C),f.fromBufferAttribute(s,_),p.fromBufferAttribute(s,E),g.fromBufferAttribute(s,C),h.sub(c),u.sub(c),p.sub(f),g.sub(f);let T=1/(p.x*g.y-g.x*p.y);isFinite(T)&&(b.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(T),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(T),o[_].add(b),o[E].add(b),o[C].add(b),l[_].add(m),l[E].add(m),l[C].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let _=0,E=M.length;_<E;++_){let C=M[_],T=C.start,I=C.count;for(let L=T,P=T+I;L<P;L+=3)d(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let y=new N,x=new N,v=new N,S=new N;function w(_){v.fromBufferAttribute(r,_),S.copy(v);let E=o[_];y.copy(E),y.sub(v.multiplyScalar(v.dot(E))).normalize(),x.crossVectors(S,E);let T=x.dot(l[_])<0?-1:1;a.setXYZW(_,y.x,y.y,y.z,T)}for(let _=0,E=M.length;_<E;++_){let C=M[_],T=C.start,I=C.count;for(let L=T,P=T+I;L<P;L+=3)w(e.getX(L+0)),w(e.getX(L+1)),w(e.getX(L+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new qe(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let r=new N,s=new N,a=new N,o=new N,l=new N,c=new N,h=new N,u=new N;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),b=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,b),a.fromBufferAttribute(t,m),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yt.fromBufferAttribute(e,t),Yt.normalize(),e.setXYZ(t,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),p=0,g=0;for(let b=0,m=l.length;b<m;b++){o.isInterleavedBufferAttribute?p=l[b]*o.data.stride+o.offset:p=l[b]*h;for(let d=0;d<h;d++)f[g++]=c[p++]}return new qe(f,h,u)}if(this.index===null)return De("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=e(f,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ls=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Nh,this.updateRanges=[],this.version=0,this.uuid=zn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}},sn=new N,hs=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=kn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ct(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=kn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=kn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=kn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=kn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),r=ct(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),r=ct(r,this.array),s=ct(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){na("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new qe(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){na("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Jl=new N,Rg=new N,Cg=new Ge,On=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Jl.subVectors(n,t).cross(Rg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Jl),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Cg.getNormalMatrix(e),r=this.coplanarPoint(Jl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ig=0,tn=class extends $n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ig++}),this.uuid=zn(),this.name="",this.type="Material",this.blending=xs,this.side=Tn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_h,this.blendDst=yh,this.blendEquation=vr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=a0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=So,this.stencilZFail=So,this.stencilZPass=So,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){De(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){De(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Pe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new On().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ve().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ve().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var bi=new N,Zl=new N,ro=new N,so=new N,Vi=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bi.copy(this.origin).addScaledVector(this.direction,t),bi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Zl.copy(e).add(t).multiplyScalar(.5),ro.copy(t).sub(e).normalize(),so.copy(this.origin).sub(Zl);let s=e.distanceTo(t)*.5,a=-this.direction.dot(ro),o=so.dot(this.direction),l=-so.dot(ro),c=so.lengthSq(),h=Math.abs(1-a*a),u,f,p,g;if(h>0)if(u=a*l-o,f=a*o-l,g=s*h,u>=0)if(f>=-g)if(f<=g){let b=1/h;u*=b,f*=b,p=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=s,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*s+o)),f=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-s,-l),s),p=f*(f+2*l)+c):(u=Math.max(0,-(a*s+o)),f=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+f*(f+2*l)+c);else f=a>0?-s:s,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Zl).addScaledVector(ro,f),p}intersectSphere(e,t){if(e.radius<0)return null;bi.subVectors(e.center,this.origin);let n=bi.dot(this.direction),r=bi.dot(bi)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),h>=0?(s=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,bi)!==null}intersectTriangle(e,t,n,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,f=e.y-a.y,p=e.z-a.z,g=t.x-a.x,b=t.y-a.y,m=t.z-a.z,d=n.x-a.x,M=n.y-a.y,y=n.z-a.z,x=Math.abs(l),v=Math.abs(c),S=Math.abs(h),w,_,E,C,T,I,L,P,D,k,U,z;if(x>=v&&x>=S?(E=l,I=u,D=g,z=d,l>=0?(w=c,_=h,C=f,T=p,L=b,P=m,k=M,U=y):(w=h,_=c,C=p,T=f,L=m,P=b,k=y,U=M)):v>=S?(E=c,I=f,D=b,z=M,c>=0?(w=h,_=l,C=p,T=u,L=m,P=g,k=y,U=d):(w=l,_=h,C=u,T=p,L=g,P=m,k=d,U=y)):(E=h,I=p,D=m,z=y,h>=0?(w=l,_=c,C=u,T=f,L=g,P=b,k=d,U=M):(w=c,_=l,C=f,T=u,L=b,P=g,k=M,U=d)),E===0)return null;let V=w/E,Y=_/E,J=1/E,ce=C-V*I,he=T-Y*I,oe=L-V*D,ae=P-Y*D,ve=k-V*z,O=U-Y*z,W=ve*ae-O*oe,$=ce*O-he*ve,re=oe*he-ae*ce;if(r){if(W<0||$<0||re<0)return null}else if((W<0||$<0||re<0)&&(W>0||$>0||re>0))return null;let te=W+$+re;if(te===0)return null;let Ae=J*(W*I+$*D+re*z);return(te>0?Ae<0:Ae>0)?null:this.at(Ae/te,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Jt=class extends tn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=Zo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},od=new Se,or=new Vi,ao=new un,cd=new N,oo=new N,co=new N,lo=new N,Ql=new N,ho=new N,ld=new N,fo=new N,nt=class extends yt{constructor(e=new vt,t=new Jt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){ho.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(Ql.fromBufferAttribute(u,e),a?ho.addScaledVector(Ql,h):ho.addScaledVector(Ql.sub(t),h))}t.add(ho)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(s),or.copy(e.ray).recast(e.near),!(ao.containsPoint(or.origin)===!1&&(or.intersectSphere(ao,cd)===null||or.origin.distanceToSquared(cd)>(e.far-e.near)**2))&&(od.copy(s).invert(),or.copy(e.ray).applyMatrix4(od),!(n.boundingBox!==null&&or.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,or)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,b=f.length;g<b;g++){let m=f[g],d=a[m.materialIndex],M=Math.max(m.start,p.start),y=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let x=M,v=y;x<v;x+=3){let S=o.getX(x),w=o.getX(x+1),_=o.getX(x+2);r=uo(this,d,e,n,c,h,u,S,w,_),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),b=Math.min(o.count,p.start+p.count);for(let m=g,d=b;m<d;m+=3){let M=o.getX(m),y=o.getX(m+1),x=o.getX(m+2);r=uo(this,a,e,n,c,h,u,M,y,x),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,b=f.length;g<b;g++){let m=f[g],d=a[m.materialIndex],M=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let x=M,v=y;x<v;x+=3){let S=x,w=x+1,_=x+2;r=uo(this,d,e,n,c,h,u,S,w,_),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),b=Math.min(l.count,p.start+p.count);for(let m=g,d=b;m<d;m+=3){let M=m,y=m+1,x=m+2;r=uo(this,a,e,n,c,h,u,M,y,x),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function Pg(i,e,t,n,r,s,a,o){let l;if(e.side===Ft?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===Tn,o),l===null)return null;fo.copy(o),fo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(fo);return c<t.near||c>t.far?null:{distance:c,point:fo.clone(),object:i}}function uo(i,e,t,n,r,s,a,o,l,c){i.getVertexPosition(o,oo),i.getVertexPosition(l,co),i.getVertexPosition(c,lo);let h=Pg(i,e,t,n,oo,co,lo,ld);if(h){let u=new N;Hi.getBarycoord(ld,oo,co,lo,u),r&&(h.uv=Hi.getInterpolatedAttribute(r,o,l,c,u,new Ve)),s&&(h.uv1=Hi.getInterpolatedAttribute(s,o,l,c,u,new Ve)),a&&(h.normal=Hi.getInterpolatedAttribute(a,o,l,c,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new N,materialIndex:0};Hi.getNormal(oo,co,lo,f.normal),h.face=f,h.barycoord=u}return h}var Ys=new it,hd=new it,fd=new it,Lg=new it,ud=new Se,po=new N,$l=new un,dd=new Se,eh=new Vi,Wi=class extends nt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=rh,this.bindMatrix=new Se,this.bindMatrixInverse=new Se,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new It),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,po),this.boundingBox.expandByPoint(po)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new un),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,po),this.boundingSphere.expandByPoint(po)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$l.copy(this.boundingSphere),$l.applyMatrix4(r),e.ray.intersectsSphere($l)!==!1&&(dd.copy(r).invert(),eh.copy(e.ray).applyMatrix4(dd),!(this.boundingBox!==null&&eh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,eh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new it,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===rh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===n0?this.bindMatrixInverse.copy(this.bindMatrix).invert():De("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;hd.fromBufferAttribute(r.attributes.skinIndex,e),fd.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Ys.copy(t),t.set(0,0,0,0)):(Ys.set(...t,1),t.set(0,0,0)),Ys.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let a=fd.getComponent(s);if(a!==0){let o=hd.getComponent(s);ud.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Lg.copy(Ys).applyMatrix4(ud),a)}}return t.isVector4&&(t.w=Ys.w),t.applyMatrix4(this.bindMatrixInverse)}},qi=class extends yt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Xi=class extends qt{constructor(e=null,t=1,n=1,r,s,a,o,l,c=Ot,h=Ot,u,f){super(null,a,o,l,c,h,r,s,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},pd=new Se,Fg=new Se,dr=class i{constructor(e=[],t=[]){this.uuid=zn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){De("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new Se)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Se;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:Fg;pd.multiplyMatrices(o,t[s]),pd.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Xi(t,e,e,vn,yn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],a=t[s];a===void 0&&(De("Skeleton: No bone found with UUID:",s),a=new qi),this.bones.push(a),this.boneInverses.push(new Se().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let a=t[r];e.bones.push(a.uuid);let o=n[r];e.boneInverses.push(o.toArray())}return e}},vi=class extends qe{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Jr=new Se,md=new Se,mo=[],gd=new It,Dg=new Se,Js=new nt,Zs=new un,pr=class extends nt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Dg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new It),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Jr),gd.copy(e.boundingBox).applyMatrix4(Jr),this.boundingBox.union(gd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new un),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Jr),Zs.copy(e.boundingSphere).applyMatrix4(Jr),this.boundingSphere.union(Zs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Js.geometry=this.geometry,Js.material=this.material,Js.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zs.copy(this.boundingSphere),Zs.applyMatrix4(n),e.ray.intersectsSphere(Zs)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Jr),md.multiplyMatrices(n,Jr),Js.matrixWorld=md,Js.raycast(e,mo);for(let a=0,o=mo.length;a<o;a++){let l=mo[a];l.instanceId=s,l.object=this,t.push(l)}mo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new vi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Xi(new Float32Array(r*this.count),r,this.count,Ms,yn));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;return s[l]=o,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},cr=new un,Ng=new Ve(.5,.5),go=new N,fs=class{constructor(e=new On,t=new On,n=new On,r=new On,s=new On,a=new On){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Bn,n=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],f=s[6],p=s[7],g=s[8],b=s[9],m=s[10],d=s[11],M=s[12],y=s[13],x=s[14],v=s[15];if(r[0].setComponents(c-a,p-h,d-g,v-M).normalize(),r[1].setComponents(c+a,p+h,d+g,v+M).normalize(),r[2].setComponents(c+o,p+u,d+b,v+y).normalize(),r[3].setComponents(c-o,p-u,d-b,v-y).normalize(),n)r[4].setComponents(l,f,m,x).normalize(),r[5].setComponents(c-l,p-f,d-m,v-x).normalize();else if(r[4].setComponents(c-l,p-f,d-m,v-x).normalize(),t===Bn)r[5].setComponents(c+l,p+f,d+m,v+x).normalize();else if(t===is)r[5].setComponents(l,f,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),cr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),cr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(cr)}intersectsSprite(e){cr.center.set(0,0,0);let t=Ng.distanceTo(e.center);return cr.radius=.7071067811865476+t,cr.applyMatrix4(e.matrixWorld),this.intersectsSphere(cr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(go.x=r.normal.x>0?e.max.x:e.min.x,go.y=r.normal.y>0?e.max.y:e.min.y,go.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(go)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var us=class extends tn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Uo=new N,Oo=new N,bd=new Se,Qs=new Vi,bo=new un,th=new N,xd=new N,mr=class extends yt{constructor(e=new vt,t=new us){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Uo.fromBufferAttribute(t,r-1),Oo.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Uo.distanceTo(Oo);e.setAttribute("lineDistance",new an(n,1))}else De("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bo.copy(n.boundingSphere),bo.applyMatrix4(r),bo.radius+=s,e.ray.intersectsSphere(bo)===!1)return;bd.copy(r).invert(),Qs.copy(e.ray).applyMatrix4(bd);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let b=p,m=g-1;b<m;b+=c){let d=h.getX(b),M=h.getX(b+1),y=xo(this,e,Qs,l,d,M,b);y&&t.push(y)}if(this.isLineLoop){let b=h.getX(g-1),m=h.getX(p),d=xo(this,e,Qs,l,b,m,g-1);d&&t.push(d)}}else{let p=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let b=p,m=g-1;b<m;b+=c){let d=xo(this,e,Qs,l,b,b+1,b);d&&t.push(d)}if(this.isLineLoop){let b=xo(this,e,Qs,l,g-1,p,g-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function xo(i,e,t,n,r,s,a){let o=i.geometry.attributes.position;if(Uo.fromBufferAttribute(o,r),Oo.fromBufferAttribute(o,s),t.distanceSqToSegment(Uo,Oo,th,xd)>n)return;th.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(th);if(!(c<e.near||c>e.far))return{distance:c,point:xd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var _d=new N,yd=new N,aa=class extends mr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)_d.fromBufferAttribute(t,r),yd.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+_d.distanceTo(yd);e.setAttribute("lineDistance",new an(n,1))}else De("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},oa=class extends mr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ds=class extends tn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},vd=new Se,lh=new Vi,_o=new un,yo=new N,ca=class extends yt{constructor(e=new vt,t=new ds){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(r),_o.radius+=s,e.ray.intersectsSphere(_o)===!1)return;vd.copy(r).invert(),lh.copy(e.ray).applyMatrix4(vd);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=f,b=p;g<b;g++){let m=c.getX(g);yo.fromBufferAttribute(u,m),Md(yo,m,l,r,e,t,this)}}else{let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=f,b=p;g<b;g++)yo.fromBufferAttribute(u,g),Md(yo,g,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Md(i,e,t,n,r,s,a){let o=lh.distanceSqToPoint(i);if(o<t){let l=new N;lh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var la=class extends qt{constructor(e=[],t=Ji,n,r,s,a,o,l,c,h){super(e,t,n,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},gr=class extends qt{constructor(e,t,n,r,s,a,o,l,c){super(e,t,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ji=class extends qt{constructor(e,t,n=Gn,r,s,a,o=Ot,l=Ot,c,h=Qn,u=1){if(h!==Qn&&h!==Zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,r,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new as(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ko=class extends ji{constructor(e,t=Gn,n=Ji,r,s,a=Ot,o=Ot,l,c=Qn){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,r,s,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ha=class extends qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},An=class i extends vt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,p=0;g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,r,a,2),g("x","z","y",1,-1,e,n,-t,r,a,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new an(c,3)),this.setAttribute("normal",new an(h,3)),this.setAttribute("uv",new an(u,2));function g(b,m,d,M,y,x,v,S,w,_,E){let C=x/w,T=v/_,I=x/2,L=v/2,P=S/2,D=w+1,k=_+1,U=0,z=0,V=new N;for(let Y=0;Y<k;Y++){let J=Y*T-L;for(let ce=0;ce<D;ce++){let he=ce*C-I;V[b]=he*M,V[m]=J*y,V[d]=P,c.push(V.x,V.y,V.z),V[b]=0,V[m]=0,V[d]=S>0?1:-1,h.push(V.x,V.y,V.z),u.push(ce/w),u.push(1-Y/_),U+=1}}for(let Y=0;Y<_;Y++)for(let J=0;J<w;J++){let ce=f+J+D*Y,he=f+J+D*(Y+1),oe=f+(J+1)+D*(Y+1),ae=f+(J+1)+D*Y;l.push(ce,he,ae),l.push(he,oe,ae),z+=6}o.addGroup(p,z,E),p+=z,f+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Mi=class i extends vt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,u=e/o,f=t/l,p=[],g=[],b=[],m=[];for(let d=0;d<h;d++){let M=d*f-a;for(let y=0;y<c;y++){let x=y*u-s;g.push(x,-M,0),b.push(0,0,1),m.push(y/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let M=0;M<o;M++){let y=M+c*d,x=M+c*(d+1),v=M+1+c*(d+1),S=M+1+c*d;p.push(y,x,S),p.push(x,v,S)}this.setIndex(p),this.setAttribute("position",new an(g,3)),this.setAttribute("normal",new an(b,3)),this.setAttribute("uv",new an(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function Ar(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(wd(r))r.isRenderTargetTexture?(De("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(wd(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function nn(i){let e={};for(let t=0;t<i.length;t++){let n=Ar(i[t]);for(let r in n)e[r]=n[r]}return e}function wd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ug(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Bh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ye.workingColorSpace}var x0={clone:Ar,merge:nn},Og=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,cn=class extends tn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Og,this.fragmentShader=kg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ar(e.uniforms),this.uniformsGroups=Ug(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new Pe().setHex(r.value);break;case"v2":this.uniforms[n].value=new Ve().fromArray(r.value);break;case"v3":this.uniforms[n].value=new N().fromArray(r.value);break;case"v4":this.uniforms[n].value=new it().fromArray(r.value);break;case"m3":this.uniforms[n].value=new Ge().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Se().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Bo=class extends cn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},En=class extends tn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ss,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},dn=class extends En{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ve(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return $e(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var fa=class extends tn{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Pe(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ss,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var ua=class extends tn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ss,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=Zo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ps=class extends tn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=r0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},zo=class extends tn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Gi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ao(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Bg(i){function e(r,s){return i[r]-i[s]}let t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function Sd(i,e,t){let n=i.length,r=new i.constructor(n);for(let s=0,a=0;a!==n;++s){let o=t[s]*e;for(let l=0;l!==e;++l)r[a++]=i[o+l]}return r}function zg(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push(...a)),s=i[r++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=i[r++];while(s!==void 0)}var ei=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Go=class extends ei{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ah,endingEnd:ah}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case oh:s=e,o=2*t-n;break;case ch:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case oh:a=e,l=2*n-t;break;case ch:a=1,l=n+r[1]-r[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-t)/(r-t),b=g*g,m=b*g,d=-f*m+2*f*b-f*g,M=(1+f)*m+(-1.5-2*f)*b+(-.5+f)*g+1,y=(-1-p)*m+(1.5+p)*b+.5*g,x=p*m-p*b;for(let v=0;v!==o;++v)s[v]=d*a[h+v]+M*a[c+v]+y*a[l+v]+x*a[u+v];return s}},Ho=class extends ei{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(r-t),u=1-h;for(let f=0;f!==o;++f)s[f]=a[c+f]*u+a[l+f]*h;return s}},Vo=class extends ei{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Wo=class extends ei{interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-t)/(r-t),b=1-g;for(let m=0;m!==o;++m)s[m]=a[c+m]*b+a[l+m]*g;return s}let f=o*2,p=e-1;for(let g=0;g!==o;++g){let b=a[c+g],m=a[l+g],d=p*f+g*2,M=u[d],y=u[d+1],x=e*f+g*2,v=h[x],S=h[x+1],w=Hg(n,t,M,v,r);s[g]=_0(w,b,y,S,m)}return s}};function _0(i,e,t,n,r){let s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*r}function Gg(i,e,t,n,r){let s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(r-n)}function Hg(i,e,t,n,r){let s=(i-e)/(r-e);for(let a=0;a<8;a++){let o=_0(s,e,t,n,r)-i;if(Math.abs(o)<1e-10)break;let l=Gg(s,e,t,n,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var pn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Gi(t,this.TimeBufferType),this.values=Gi(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Gi(e.times,Array),values:Gi(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),Ao(e.settings)&&(n.settings={inTangents:Gi(e.settings.inTangents,Array),outTangents:Gi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ho(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Go(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Wo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case hr:t=this.InterpolantFactoryMethodDiscrete;break;case fr:t=this.InterpolantFactoryMethodLinear;break;case wo:t=this.InterpolantFactoryMethodSmooth;break;case sh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return De("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hr;case this.InterpolantFactoryMethodLinear:return fr;case this.InterpolantFactoryMethodSmooth:return wo;case this.InterpolantFactoryMethodBezier:return sh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Ao(this.settings)&&(Ad(this.settings.inTangents,e),Ad(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ze("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ze("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&Qm(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){ze("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===wo,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(r)l=!0;else{let u=o*n,f=u-n,p=u+n;for(let g=0;g!==n;++g){let b=t[u+g];if(b!==t[f+g]||b!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let p=0;p!==n;++p)t[f+p]=t[u+p]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,Ao(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Ad(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}pn.prototype.ValueTypeName="";pn.prototype.TimeBufferType=Float32Array;pn.prototype.ValueBufferType=Float32Array;pn.prototype.DefaultInterpolation=fr;var wi=class extends pn{constructor(e,t,n){super(e,t,n)}};wi.prototype.ValueTypeName="bool";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=hr;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var da=class extends pn{constructor(e,t,n,r){super(e,t,n,r)}};da.prototype.ValueTypeName="color";var Si=class extends pn{constructor(e,t,n,r){super(e,t,n,r)}};Si.prototype.ValueTypeName="number";var qo=class extends ei{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)ut.slerpFlat(s,0,a,c-o,a,c,l);return s}},Ai=class extends pn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new qo(this.times,this.values,this.getValueSize(),e)}};Ai.prototype.ValueTypeName="quaternion";Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var Ei=class extends pn{constructor(e,t,n){super(e,t,n)}};Ei.prototype.ValueTypeName="string";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=hr;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var Ki=class extends pn{constructor(e,t,n,r){super(e,t,n,r)}};Ki.prototype.ValueTypeName="vector";var pa=class{constructor(e="",t=-1,n=[],r=i0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=zn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Wg(n[a]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,a=n.length;s!==a;++s)t.push(pn.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let s=t.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);let h=Bg(l);l=Sd(l,1,h),c=Sd(c,1,h),!r&&l[0]===0&&(l.push(s),c.push(c[0])),a.push(new Si(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(s);if(h&&h.length>1){let u=h[1],f=r[u];f||(r[u]=f=[]),f.push(c)}}let a=[];for(let o in r)a.push(this.CreateFromMorphTargetSequence(o,r[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Vg(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Si;case"vector":case"vector2":case"vector3":case"vector4":return Ki;case"color":return da;case"quaternion":return Ai;case"bool":case"boolean":return wi;case"string":return Ei}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Wg(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Vg(i.type);if(i.times===void 0){let n=[],r=[];zg(i.keys,n,r,"value"),i.times=n,i.values=r}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Ao(i.settings)&&(t.settings={inTangents:Gi(i.settings.inTangents,Float32Array),outTangents:Gi(i.settings.outTangents,Float32Array)}),t}var Jn={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Ed(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Ed(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Ed(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Xo=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},y0=new Xo,ti=class{constructor(e){this.manager=e!==void 0?e:y0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ti.DEFAULT_MATERIAL_NAME="__DEFAULT";var xi={},hh=class extends Error{constructor(e,t){super(e),this.response=t}},ms=class extends ti{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Jn.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(xi[e]!==void 0){xi[e].push({onLoad:t,onProgress:n,onError:r});return}xi[e]=[],xi[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&De("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=xi[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=f?parseInt(f):0,g=p!==0,b=0,m=new ReadableStream({start(d){M();function M(){u.read().then(({done:y,value:x})=>{if(y)d.close();else{b+=x.byteLength;let v=new ProgressEvent("progress",{lengthComputable:g,loaded:b,total:p});for(let S=0,w=h.length;S<w;S++){let _=h[S];_.onProgress&&_.onProgress(v)}d.enqueue(x),M()}},y=>{d.error(y)})}}});return new Response(m)}else throw new hh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(f);return c.arrayBuffer().then(g=>p.decode(g))}}}).then(c=>{Jn.add(`file:${e}`,c);let h=xi[e];delete xi[e];for(let u=0,f=h.length;u<f;u++){let p=h[u];p.onLoad&&p.onLoad(c)}}).catch(c=>{let h=xi[e];if(h===void 0)throw this.manager.itemError(e),c;delete xi[e];for(let u=0,f=h.length;u<f;u++){let p=h[u];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Zr=new WeakMap,jo=class extends ti{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Jn.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let u=Zr.get(a);u===void 0&&(u=[],Zr.set(a,u)),u.push({onLoad:t,onError:r})}return a}let o=rs("img");function l(){h(),t&&t(this);let u=Zr.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onLoad&&p.onLoad(this)}Zr.delete(this),s.manager.itemEnd(e)}function c(u){h(),r&&r(u),Jn.remove(`image:${e}`);let f=Zr.get(this)||[];for(let p=0;p<f.length;p++){let g=f[p];g.onError&&g.onError(u)}Zr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Jn.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}};var ma=class extends ti{constructor(e){super(e)}load(e,t,n,r){let s=new qt,a=new jo(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},br=class extends yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},xr=class extends br{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},nh=new Se,Td=new N,Rd=new N,gs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ve(512,512),this.mapType=mn,this.map=null,this.mapPass=null,this.matrix=new Se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fs,this._frameExtents=new Ve(1,1),this._viewportCount=1,this._viewports=[new it(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Td.setFromMatrixPosition(e.matrixWorld),t.position.copy(Td),Rd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){nh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(nh,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===is||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(nh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},vo=new N,Mo=new ut,Yn=new N,ga=class extends yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(vo,Mo,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vo,Mo,Yn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(vo,Mo,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vo,Mo,Yn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},zi=new N,Cd=new Ve,Id=new Ve,At=class extends ga{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ur*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan($s*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ur*2*Math.atan(Math.tan($s*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zi.x,zi.y).multiplyScalar(-e/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zi.x,zi.y).multiplyScalar(-e/zi.z)}getViewSize(e,t){return this.getViewBounds(e,Cd,Id),t.subVectors(Id,Cd)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan($s*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},fh=class extends gs{constructor(){super(new At(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ur*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ba=class extends br{constructor(e,t,n=0,r=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.distance=n,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new fh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},uh=class extends gs{constructor(){super(new At(90,1,.5,500)),this.isPointLightShadow=!0}},_r=class extends br{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new uh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Yi=class extends ga{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},dh=class extends gs{constructor(){super(new Yi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ni=class extends br{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.shadow=new dh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ti=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var ih=new WeakMap,xa=class extends ti{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&De("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&De("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Jn.get(`image-bitmap:${e}`);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(c=>{ih.has(a)===!0?(r&&r(ih.get(a)),s.manager.itemError(e),s.manager.itemEnd(e)):(t&&t(c),s.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);return}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(c){return Jn.add(`image-bitmap:${e}`,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){r&&r(c),ih.set(l,c),Jn.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});Jn.add(`image-bitmap:${e}`,l),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Qr=-90,$r=1,Ko=class extends yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new At(Qr,$r,e,t);r.layers=this.layers,this.add(r);let s=new At(Qr,$r,e,t);s.layers=this.layers,this.add(s);let a=new At(Qr,$r,e,t);a.layers=this.layers,this.add(a);let o=new At(Qr,$r,e,t);o.layers=this.layers,this.add(o);let l=new At(Qr,$r,e,t);l.layers=this.layers,this.add(l);let c=new At(Qr,$r,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===is)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=b,e.setRenderTarget(n,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Yo=class extends At{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var zh="\\[\\]\\.:\\/",qg=new RegExp("["+zh+"]","g"),Gh="[^"+zh+"]",Xg="[^"+zh.replace("\\.","")+"]",jg=/((?:WC+[\/:])*)/.source.replace("WC",Gh),Kg=/(WCOD+)?/.source.replace("WCOD",Xg),Yg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gh),Jg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gh),Zg=new RegExp("^"+jg+Kg+Yg+Jg+"$"),Qg=["material","materials","bones","map"],ph=class{constructor(e,t,n){let r=n||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},gt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(qg,"")}static parseTrackName(e){let t=Zg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Qg.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){De("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;ze("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gt.Composite=ph;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var s2=new Float32Array(1);var Pd=new Se,_a=class{constructor(e,t,n=0,r=1/0){this.ray=new Vi(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new os,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ze("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Pd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Pd),this}intersectObject(e,t=!0,n=[]){return mh(e,this,n,t),n.sort(Ld),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)mh(e[r],this,n,t);return n.sort(Ld),n}};function Ld(i,e){return i.distance-e.distance}function mh(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)mh(s[a],e,t,!0)}}var jh=class jh{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};jh.prototype.isMatrix2=!0;var gh=jh;function Hh(i,e,t,n){let r=$g(n);switch(t){case Lh:return i*e;case Ms:return i*e/r.components*r.byteLength;case rc:return i*e/r.components*r.byteLength;case Qi:return i*e*2/r.components*r.byteLength;case sc:return i*e*2/r.components*r.byteLength;case Fh:return i*e*3/r.components*r.byteLength;case vn:return i*e*4/r.components*r.byteLength;case ac:return i*e*4/r.components*r.byteLength;case wa:case Sa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Aa:case Ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cc:case hc:return Math.max(i,16)*Math.max(e,8)/4;case oc:case lc:return Math.max(i,8)*Math.max(e,8)/2;case fc:case uc:case pc:case mc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case dc:case Ta:case gc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case _c:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case yc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case vc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Mc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case wc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Sc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ac:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ec:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Tc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Rc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Cc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ic:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Pc:case Lc:case Fc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Dc:case Nc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ra:case Uc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function $g(i){switch(i){case mn:case Rh:return{byteLength:1,components:1};case ys:case Ch:case Hn:return{byteLength:2,components:1};case nc:case ic:return{byteLength:2,components:4};case Gn:case tc:case yn:return{byteLength:4,components:1};case Ih:case Ph:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?De("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function H0(){let i=null,e=!1,t=null,n=null;function r(s,a){n=i.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function t1(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){let g=u[f],b=u[p];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++f,u[f]=b)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){let b=u[p];i.bufferSubData(c,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var n1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,i1=`#ifdef USE_ALPHAHASH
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
#endif`,r1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,s1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,a1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,o1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,c1=`#ifdef USE_AOMAP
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
#endif`,l1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,h1=`#ifdef USE_BATCHING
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
#endif`,f1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,u1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,d1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,p1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,m1=`#ifdef USE_IRIDESCENCE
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
#endif`,g1=`#ifdef USE_BUMPMAP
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
#endif`,b1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,x1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,y1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,v1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,M1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,w1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,S1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,A1=`#define PI 3.141592653589793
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
} // validated`,E1=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,T1=`vec3 transformedNormal = objectNormal;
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
#endif`,R1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,C1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,I1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,P1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,L1="gl_FragColor = linearToOutputTexel( gl_FragColor );",F1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,D1=`#ifdef USE_ENVMAP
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
#endif`,N1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,U1=`#ifdef USE_ENVMAP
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
#endif`,O1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,k1=`#ifdef USE_ENVMAP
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
#endif`,B1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,z1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,G1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,H1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,V1=`#ifdef USE_GRADIENTMAP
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
}`,W1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,q1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,X1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,j1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,K1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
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
				#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Y1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,J1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Z1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Q1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
#endif`,eb=`uniform sampler2D dfgLUT;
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
		float roughness = material.clearcoatRoughness;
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
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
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
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,tb=`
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,nb=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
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
#endif`,ib=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rb=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
#endif`,sb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ab=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ob=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ub=`#if defined( USE_POINTS_UV )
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
#endif`,db=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xb=`#ifdef USE_MORPHTARGETS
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
#endif`,_b=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Mb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ab=`#ifdef USE_NORMALMAP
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
#endif`,Eb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ib=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Lb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Db=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Nb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ub=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ob=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,Bb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gb=`float getShadowMask() {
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
}`,Hb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vb=`#ifdef USE_SKINNING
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
#endif`,Wb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qb=`#ifdef USE_SKINNING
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
#endif`,Xb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jb=`#ifdef USE_TRANSMISSION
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
#endif`,Zb=`#ifdef USE_TRANSMISSION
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
#endif`,Qb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$b=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,nx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ix=`uniform sampler2D t2D;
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
}`,rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sx=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ox=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cx=`#include <common>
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
}`,lx=`#if DEPTH_PACKING == 3200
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
}`,hx=`#define DISTANCE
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
}`,fx=`#define DISTANCE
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
}`,ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,px=`uniform float scale;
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
}`,mx=`uniform vec3 diffuse;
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
}`,gx=`#include <common>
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
}`,bx=`uniform vec3 diffuse;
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
}`,xx=`#define LAMBERT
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
}`,_x=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,yx=`#define MATCAP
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
}`,vx=`#define MATCAP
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
}`,Mx=`#define NORMAL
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
}`,wx=`#define NORMAL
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
}`,Sx=`#define PHONG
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
}`,Ax=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,Ex=`#define STANDARD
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
}`,Tx=`#define STANDARD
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
#include <cube_uv_reflection_fragment>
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
}`,Rx=`#define TOON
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
}`,Cx=`#define TOON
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
}`,Ix=`uniform float size;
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
}`,Px=`uniform vec3 diffuse;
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
}`,Lx=`#include <common>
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
}`,Fx=`uniform vec3 color;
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
}`,Dx=`uniform float rotation;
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
}`,Nx=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:n1,alphahash_pars_fragment:i1,alphamap_fragment:r1,alphamap_pars_fragment:s1,alphatest_fragment:a1,alphatest_pars_fragment:o1,aomap_fragment:c1,aomap_pars_fragment:l1,batching_pars_vertex:h1,batching_vertex:f1,begin_vertex:u1,beginnormal_vertex:d1,bsdfs:p1,iridescence_fragment:m1,bumpmap_pars_fragment:g1,clipping_planes_fragment:b1,clipping_planes_pars_fragment:x1,clipping_planes_pars_vertex:_1,clipping_planes_vertex:y1,color_fragment:v1,color_pars_fragment:M1,color_pars_vertex:w1,color_vertex:S1,common:A1,cube_uv_reflection_fragment:E1,defaultnormal_vertex:T1,displacementmap_pars_vertex:R1,displacementmap_vertex:C1,emissivemap_fragment:I1,emissivemap_pars_fragment:P1,colorspace_fragment:L1,colorspace_pars_fragment:F1,envmap_fragment:D1,envmap_common_pars_fragment:N1,envmap_pars_fragment:U1,envmap_pars_vertex:O1,envmap_physical_pars_fragment:K1,envmap_vertex:k1,fog_vertex:B1,fog_pars_vertex:z1,fog_fragment:G1,fog_pars_fragment:H1,gradientmap_pars_fragment:V1,lightmap_pars_fragment:W1,lights_lambert_fragment:q1,lights_lambert_pars_fragment:X1,lights_pars_begin:j1,lights_toon_fragment:Y1,lights_toon_pars_fragment:J1,lights_phong_fragment:Z1,lights_phong_pars_fragment:Q1,lights_physical_fragment:$1,lights_physical_pars_fragment:eb,lights_fragment_begin:tb,lights_fragment_maps:nb,lights_fragment_end:ib,lightprobes_pars_fragment:rb,logdepthbuf_fragment:sb,logdepthbuf_pars_fragment:ab,logdepthbuf_pars_vertex:ob,logdepthbuf_vertex:cb,map_fragment:lb,map_pars_fragment:hb,map_particle_fragment:fb,map_particle_pars_fragment:ub,metalnessmap_fragment:db,metalnessmap_pars_fragment:pb,morphinstance_vertex:mb,morphcolor_vertex:gb,morphnormal_vertex:bb,morphtarget_pars_vertex:xb,morphtarget_vertex:_b,normal_fragment_begin:yb,normal_fragment_maps:vb,normal_pars_fragment:Mb,normal_pars_vertex:wb,normal_vertex:Sb,normalmap_pars_fragment:Ab,clearcoat_normal_fragment_begin:Eb,clearcoat_normal_fragment_maps:Tb,clearcoat_pars_fragment:Rb,iridescence_pars_fragment:Cb,opaque_fragment:Ib,packing:Pb,premultiplied_alpha_fragment:Lb,project_vertex:Fb,dithering_fragment:Db,dithering_pars_fragment:Nb,roughnessmap_fragment:Ub,roughnessmap_pars_fragment:Ob,shadowmap_pars_fragment:kb,shadowmap_pars_vertex:Bb,shadowmap_vertex:zb,shadowmask_pars_fragment:Gb,skinbase_vertex:Hb,skinning_pars_vertex:Vb,skinning_vertex:Wb,skinnormal_vertex:qb,specularmap_fragment:Xb,specularmap_pars_fragment:jb,tonemapping_fragment:Kb,tonemapping_pars_fragment:Yb,transmission_fragment:Jb,transmission_pars_fragment:Zb,uv_pars_fragment:Qb,uv_pars_vertex:$b,uv_vertex:ex,worldpos_vertex:tx,background_vert:nx,background_frag:ix,backgroundCube_vert:rx,backgroundCube_frag:sx,cube_vert:ax,cube_frag:ox,depth_vert:cx,depth_frag:lx,distance_vert:hx,distance_frag:fx,equirect_vert:ux,equirect_frag:dx,linedashed_vert:px,linedashed_frag:mx,meshbasic_vert:gx,meshbasic_frag:bx,meshlambert_vert:xx,meshlambert_frag:_x,meshmatcap_vert:yx,meshmatcap_frag:vx,meshnormal_vert:Mx,meshnormal_frag:wx,meshphong_vert:Sx,meshphong_frag:Ax,meshphysical_vert:Ex,meshphysical_frag:Tx,meshtoon_vert:Rx,meshtoon_frag:Cx,points_vert:Ix,points_frag:Px,shadow_vert:Lx,shadow_frag:Fx,sprite_vert:Dx,sprite_frag:Nx},xe={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new Ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new N},probesMax:{value:new N},probesResolution:{value:new N}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new Ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},si={basic:{uniforms:nn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:nn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Pe(0)},envMapIntensity:{value:1}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:nn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:nn([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:nn([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Pe(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:nn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:nn([xe.points,xe.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:nn([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:nn([xe.common,xe.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:nn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:nn([xe.sprite,xe.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distance:{uniforms:nn([xe.common,xe.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distance_vert,fragmentShader:Xe.distance_frag},shadow:{uniforms:nn([xe.lights,xe.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};si.physical={uniforms:nn([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new Ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new Ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new Ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};var Bc={r:0,b:0,g:0},Ux=new Se,V0=new Ge;V0.set(-1,0,0,0,1,0,0,0,1);function Ox(i,e,t,n,r,s){let a=new Pe(0),o=r===!0?0:1,l,c,h=null,u=0,f=null;function p(M){let y=M.isScene===!0?M.background:null;if(y&&y.isTexture){let x=M.backgroundBlurriness>0;y=e.get(y,x)}return y}function g(M){let y=!1,x=p(M);x===null?m(a,o):x&&x.isColor&&(m(x,1),y=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,s):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(M,y){let x=p(y);x&&(x.isCubeTexture||x.mapping===Ma)?(c===void 0&&(c=new nt(new An(1,1,1),new cn({name:"BackgroundCubeMaterial",uniforms:Ar(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:Ft,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,S,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ux.makeRotationFromEuler(y.backgroundRotation)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(V0),c.material.toneMapped=Ye.getTransfer(x.colorSpace)!==ot,(h!==x||u!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new nt(new Mi(2,2),new cn({name:"BackgroundMaterial",uniforms:Ar(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Ye.getTransfer(x.colorSpace)!==ot,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,y){M.getRGB(Bc,Bh(i)),t.buffers.color.setClear(Bc.r,Bc.g,Bc.b,y,s)}function d(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,y=1){a.set(M),o=y,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,m(a,o)},render:g,addToRenderList:b,dispose:d}}function kx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,a=!1;function o(T,I,L,P,D){let k=!1,U=u(T,P,L,I);s!==U&&(s=U,c(s.object)),k=p(T,P,L,D),k&&g(T,P,L,D),D!==null&&e.update(D,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,x(T,I,L,P),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function l(){return i.createVertexArray()}function c(T){return i.bindVertexArray(T)}function h(T){return i.deleteVertexArray(T)}function u(T,I,L,P){let D=P.wireframe===!0,k=n[I.id];k===void 0&&(k={},n[I.id]=k);let U=T.isInstancedMesh===!0?T.id:0,z=k[U];z===void 0&&(z={},k[U]=z);let V=z[L.id];V===void 0&&(V={},z[L.id]=V);let Y=V[D];return Y===void 0&&(Y=f(l()),V[D]=Y),Y}function f(T){let I=[],L=[],P=[];for(let D=0;D<t;D++)I[D]=0,L[D]=0,P[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:L,attributeDivisors:P,object:T,attributes:{},index:null}}function p(T,I,L,P){let D=s.attributes,k=I.attributes,U=0,z=L.getAttributes();for(let V in z)if(z[V].location>=0){let J=D[V],ce=k[V];if(ce===void 0&&(V==="instanceMatrix"&&T.instanceMatrix&&(ce=T.instanceMatrix),V==="instanceColor"&&T.instanceColor&&(ce=T.instanceColor)),J===void 0||J.attribute!==ce||ce&&J.data!==ce.data)return!0;U++}return s.attributesNum!==U||s.index!==P}function g(T,I,L,P){let D={},k=I.attributes,U=0,z=L.getAttributes();for(let V in z)if(z[V].location>=0){let J=k[V];J===void 0&&(V==="instanceMatrix"&&T.instanceMatrix&&(J=T.instanceMatrix),V==="instanceColor"&&T.instanceColor&&(J=T.instanceColor));let ce={};ce.attribute=J,J&&J.data&&(ce.data=J.data),D[V]=ce,U++}s.attributes=D,s.attributesNum=U,s.index=P}function b(){let T=s.newAttributes;for(let I=0,L=T.length;I<L;I++)T[I]=0}function m(T){d(T,0)}function d(T,I){let L=s.newAttributes,P=s.enabledAttributes,D=s.attributeDivisors;L[T]=1,P[T]===0&&(i.enableVertexAttribArray(T),P[T]=1),D[T]!==I&&(i.vertexAttribDivisor(T,I),D[T]=I)}function M(){let T=s.newAttributes,I=s.enabledAttributes;for(let L=0,P=I.length;L<P;L++)I[L]!==T[L]&&(i.disableVertexAttribArray(L),I[L]=0)}function y(T,I,L,P,D,k,U){U===!0?i.vertexAttribIPointer(T,I,L,D,k):i.vertexAttribPointer(T,I,L,P,D,k)}function x(T,I,L,P){b();let D=P.attributes,k=L.getAttributes(),U=I.defaultAttributeValues;for(let z in k){let V=k[z];if(V.location>=0){let Y=D[z];if(Y===void 0&&(z==="instanceMatrix"&&T.instanceMatrix&&(Y=T.instanceMatrix),z==="instanceColor"&&T.instanceColor&&(Y=T.instanceColor)),Y!==void 0){let J=Y.normalized,ce=Y.itemSize,he=e.get(Y);if(he===void 0)continue;let oe=he.buffer,ae=he.type,ve=he.bytesPerElement,O=ae===i.INT||ae===i.UNSIGNED_INT||Y.gpuType===tc;if(Y.isInterleavedBufferAttribute){let W=Y.data,$=W.stride,re=Y.offset;if(W.isInstancedInterleavedBuffer){for(let te=0;te<V.locationSize;te++)d(V.location+te,W.meshPerAttribute);T.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let te=0;te<V.locationSize;te++)m(V.location+te);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let te=0;te<V.locationSize;te++)y(V.location+te,ce/V.locationSize,ae,J,$*ve,(re+ce/V.locationSize*te)*ve,O)}else{if(Y.isInstancedBufferAttribute){for(let W=0;W<V.locationSize;W++)d(V.location+W,Y.meshPerAttribute);T.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let W=0;W<V.locationSize;W++)m(V.location+W);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let W=0;W<V.locationSize;W++)y(V.location+W,ce/V.locationSize,ae,J,ce*ve,ce/V.locationSize*W*ve,O)}}else if(U!==void 0){let J=U[z];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(V.location,J);break;case 3:i.vertexAttrib3fv(V.location,J);break;case 4:i.vertexAttrib4fv(V.location,J);break;default:i.vertexAttrib1fv(V.location,J)}}}}M()}function v(){E();for(let T in n){let I=n[T];for(let L in I){let P=I[L];for(let D in P){let k=P[D];for(let U in k)h(k[U].object),delete k[U];delete P[D]}}delete n[T]}}function S(T){if(n[T.id]===void 0)return;let I=n[T.id];for(let L in I){let P=I[L];for(let D in P){let k=P[D];for(let U in k)h(k[U].object),delete k[U];delete P[D]}}delete n[T.id]}function w(T){for(let I in n){let L=n[I];for(let P in L){let D=L[P];if(D[T.id]===void 0)continue;let k=D[T.id];for(let U in k)h(k[U].object),delete k[U];delete D[T.id]}}}function _(T){for(let I in n){let L=n[I],P=T.isInstancedMesh===!0?T.id:0,D=L[P];if(D!==void 0){for(let k in D){let U=D[k];for(let z in U)h(U[z].object),delete U[z];delete D[k]}delete L[P],Object.keys(L).length===0&&delete n[I]}}}function E(){C(),a=!0,s!==r&&(s=r,c(s.object))}function C(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:E,resetDefaultState:C,dispose:v,releaseStatesOfGeometry:S,releaseStatesOfObject:_,releaseStatesOfProgram:w,initAttributes:b,enableAttribute:m,disableUnusedAttributes:M}}function Bx(i,e,t){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let p=0;p<h;p++)f+=c[p];t.update(f,n,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function zx(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(w){return!(w!==vn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){let _=w===Hn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==mn&&w!==yn&&!_&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(De("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&f===!1&&De("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:x,maxSamples:v,samples:S}}function Gx(i){let e=this,t=null,n=0,r=!1,s=!1,a=new On,o=new Ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||r;return r=f,n=u.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,p){let g=u.clippingPlanes,b=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!r||g===null||g.length===0||s&&!m)s?h(null):c();else{let M=s?0:n,y=M*4,x=d.clippingState||null;l.value=x,x=h(g,f,y,p);for(let v=0;v!==y;++v)x[v]=t[v];d.clippingState=x,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,p,g){let b=u!==null?u.length:0,m=null;if(b!==0){if(m=l.value,g!==!0||m===null){let d=p+b*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<d)&&(m=new Float32Array(d));for(let y=0,x=p;y!==b;++y,x+=4)a.copy(u[y]).applyMatrix4(M,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}var Es=4,Hx=6,Vx=20,Wx=256,Ia=new Yi,v0=new Pe,Kh=null,Yh=0,Jh=0,Zh=!1,qx=new N,Er=new N,Tr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:o=qx}=s;Kh=this._renderer.getRenderTarget(),Yh=this._renderer.getActiveCubeFace(),Jh=this._renderer.getActiveMipmapLevel(),Zh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=S0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=w0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Kh,Yh,Jh),this._renderer.xr.enabled=Zh,e.scissorTest=!1,As(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ji||e.mapping===wr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Kh=this._renderer.getRenderTarget(),Yh=this._renderer.getActiveCubeFace(),Jh=this._renderer.getActiveMipmapLevel(),Zh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Et,minFilter:Et,generateMipmaps:!1,type:Hn,format:vn,colorSpace:on,depthBuffer:!1},r=M0(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=M0(e,t,n);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Xx(s)),this._blurMaterial=Kx(s,e,t),this._ggxMaterial=jx(s,e,t)}return r}_compileMaterial(e){let t=new nt(new vt,e);this._renderer.compile(t,Ia)}_sceneToCubeUV(e,t,n,r,s){let l=new At(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(v0),u.toneMapping=ln,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new nt(new An,new Jt({name:"PMREM.Background",side:Ft,depthWrite:!1,depthTest:!1})));let b=this._backgroundBox,m=b.material,d=!1,M=e.background;M?M.isColor&&(m.color.copy(M),e.background=null,d=!0):(m.color.copy(v0),d=!0);for(let y=0;y<6;y++){let x=y%3;x===0?(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[y],s.y,s.z)):x===1?(l.up.set(0,0,c[y]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[y],s.z)):(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[y]));let v=this._cubeSize;As(r,x*v,y>2?v:0,v,v),u.setRenderTarget(r),d&&u.render(b,l),u.render(e,l)}u.toneMapping=p,u.autoClear=f,e.background=M}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Ji||e.mapping===wr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=S0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=w0());let s=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s;let o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;As(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Ia)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-h*h),f=c*1.25,p=u*f,{_lodMax:g}=this,b=this._sizeLods[n],m=3*b*(n>g-Es?n-g+Es:0),d=4*(this._cubeSize-b);l.envMap.value=e.texture,l.roughness.value=p,l.mipInt.value=g-t,As(s,m,d,3*b,2*b),r.setRenderTarget(s),r.render(o,Ia),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=g-n,As(e,m,d,3*b,2*b),r.setRenderTarget(e),r.render(o,Ia)}_blur(e,t,n,r){let s=this._pingPongRenderTarget,a=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(e,s,t,n,a),this._blurPass(s,e,n,n,a)}_blurPass(e,t,n,r,s){let a=this._renderer,o=this._blurMaterial,l=this._lodMeshes[r];l.material=o;let c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=s,c.mipInt.value=this._lodMax-n;let h=this._sizeLods[r],u=3*h*(r>this._lodMax-Es?r-this._lodMax+Es:0),f=4*(this._cubeSize-h);As(t,u,f,3*h,2*h),a.setRenderTarget(t),a.render(l,Ia)}};function Xx(i){let e=[],t=[],n=i,r=i-Es+1+Hx;for(let s=0;s<r;s++){let a=Math.pow(2,n);e.push(a);let o=1/(a-2),l=-o,c=1+o,h=[l,l,c,l,c,c,l,l,c,c,l,c],u=6,f=6,p=3,g=new Float32Array(p*f*u),b=new Float32Array(p*f*u);for(let d=0;d<u;d++){let M=d%3*2/3-1,y=d>2?0:-1,x=[M,y,0,M+2/3,y,0,M+2/3,y+1,0,M,y,0,M+2/3,y+1,0,M,y+1,0];g.set(x,p*f*d);for(let v=0;v<f;v++){let S=h[v*2]*2-1,w=h[v*2+1]*2-1;d===0?Er.set(1,w,S):d===1?Er.set(-S,1,-w):d===2?Er.set(-S,w,1):d===3?Er.set(-1,w,-S):d===4?Er.set(-S,-1,w):Er.set(S,w,-1),Er.toArray(b,(d*f+v)*p)}}let m=new vt;m.setAttribute("position",new qe(g,p)),m.setAttribute("outputDirection",new qe(b,p)),t.push(new nt(m,null)),n>Es&&n--}return{lodMeshes:t,sizeLods:e}}function M0(i,e,t){let n=new Xt(i,e,t);return n.texture.mapping=Ma,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function As(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function jx(i,e,t){return new cn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Wx,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Vc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:ii,depthTest:!1,depthWrite:!1})}function Kx(i,e,t){return new cn({name:"SphericalGaussianBlur",defines:{SAMPLES:Vx,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Vc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:ii,depthTest:!1,depthWrite:!1})}function w0(){return new cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ii,depthTest:!1,depthWrite:!1})}function S0(){return new cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ii,depthTest:!1,depthWrite:!1})}function Vc(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Gc=class extends Xt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new la(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new An(5,5,5),s=new cn({name:"CubemapFromEquirect",uniforms:Ar(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ft,blending:ii});s.uniforms.tEquirect.value=t;let a=new nt(r,s),o=t.minFilter;return t.minFilter===_n&&(t.minFilter=Et),new Ko(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}};function Yx(i){let e=new WeakMap,t=new WeakMap,n=null;function r(f,p=!1){return f==null?null:p?a(f):s(f)}function s(f){if(f&&f.isTexture){let p=f.mapping;if(p===Qo||p===$o)if(e.has(f)){let g=e.get(f).texture;return o(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let b=new Gc(g.height);return b.fromEquirectangularTexture(i,f),e.set(f,b),f.addEventListener("dispose",c),o(b.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture){let p=f.mapping,g=p===Qo||p===$o,b=p===Ji||p===wr;if(g||b){let m=t.get(f),d=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==d)return n===null&&(n=new Tr(i)),m=g?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let M=f.image;return g&&M&&M.height>0||b&&M&&l(M)?(n===null&&(n=new Tr(i)),m=g?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,p){return p===Qo?f.mapping=Ji:p===$o&&(f.mapping=wr),f}function l(f){let p=0,g=6;for(let b=0;b<g;b++)f[b]!==void 0&&p++;return p===g}function c(f){let p=f.target;p.removeEventListener("dispose",c);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function h(f){let p=f.target;p.removeEventListener("dispose",h);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:u}}function Jx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&lr("WebGLRenderer: "+n+" extension not supported."),r}}}function Zx(i,e,t,n){let r={},s=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete r[f.id];let p=s.get(f);p&&(e.remove(p),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return r[f.id]===!0||(f.addEventListener("dispose",a),r[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let p in f)e.update(f[p],i.ARRAY_BUFFER)}function c(u){let f=[],p=u.index,g=u.attributes.position,b=0;if(g===void 0)return;if(p!==null){let M=p.array;b=p.version;for(let y=0,x=M.length;y<x;y+=3){let v=M[y+0],S=M[y+1],w=M[y+2];f.push(v,S,S,w,w,v)}}else{let M=g.array;b=g.version;for(let y=0,x=M.length/3-1;y<x;y+=3){let v=y+0,S=y+1,w=y+2;f.push(v,S,S,w,w,v)}}let m=new(g.count>=65535?sa:ra)(f,1);m.version=b;let d=s.get(u);d&&e.remove(d),s.set(u,m)}function h(u){let f=s.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return s.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Qx(i,e,t){let n;function r(u){n=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,s,u*a),t.update(f,n,1)}function c(u,f,p){p!==0&&(i.drawElementsInstanced(n,f,s,u*a,p),t.update(f,n,p))}function h(u,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,u,0,p);let b=0;for(let m=0;m<p;m++)b+=f[m];t.update(b,n,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function $x(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:ze("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function e_(i,e,t){let n=new WeakMap,r=new it;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let E=function(){w.dispose(),n.delete(o),o.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],y=0;p===!0&&(y=1),g===!0&&(y=2),b===!0&&(y=3);let x=o.attributes.position.count*y,v=1;x>e.maxTextureSize&&(v=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let S=new Float32Array(x*v*4*u),w=new ia(S,x,v,u);w.type=yn,w.needsUpdate=!0;let _=y*4;for(let C=0;C<u;C++){let T=m[C],I=d[C],L=M[C],P=x*v*4*C;for(let D=0;D<T.count;D++){let k=D*_;p===!0&&(r.fromBufferAttribute(T,D),S[P+k+0]=r.x,S[P+k+1]=r.y,S[P+k+2]=r.z,S[P+k+3]=0),g===!0&&(r.fromBufferAttribute(I,D),S[P+k+4]=r.x,S[P+k+5]=r.y,S[P+k+6]=r.z,S[P+k+7]=0),b===!0&&(r.fromBufferAttribute(L,D),S[P+k+8]=r.x,S[P+k+9]=r.y,S[P+k+10]=r.z,S[P+k+11]=L.itemSize===4?r.w:1)}}f={count:u,texture:w,size:new Ve(x,v)},n.set(o,f),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let b=0;b<c.length;b++)p+=c[b];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function t_(i,e,t,n,r){let s=new WeakMap;function a(c){let h=r.render.frame,u=c.geometry,f=e.get(c,u);if(s.get(f)!==h&&(e.update(f),s.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==h&&(p.update(),s.set(p,h))}return f}function o(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var n_={[vh]:"LINEAR_TONE_MAPPING",[Mh]:"REINHARD_TONE_MAPPING",[wh]:"CINEON_TONE_MAPPING",[Sh]:"ACES_FILMIC_TONE_MAPPING",[Eh]:"AGX_TONE_MAPPING",[Mr]:"NEUTRAL_TONE_MAPPING",[Ah]:"CUSTOM_TONE_MAPPING"};function i_(i,e,t,n,r,s){let a=new Xt(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=new vt;c.setAttribute("position",new an([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new an([0,2,0,0,2,0],2));let h=new Bo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new nt(c,h),f=new Yi(-1,1,1,-1,0,1),p=null,g=null,b=!1,m,d=null,M=[],y=!1;this.setSize=function(x,v){a.setSize(x,v),o!==null&&o.setSize(x,v),l!==null&&l.setSize(x,v);for(let S=0;S<M.length;S++){let w=M[S];w.setSize&&w.setSize(x,v)}},this.setEffects=function(x){M=x,y=M.length>0&&M[0].isRenderPass===!0;let v=a.width,S=a.height;M.length>0&&o===null&&(o=new Xt(v,S,{type:Hn,depthBuffer:!1,stencilBuffer:!1}),l=new Xt(v,S,{type:Hn,depthBuffer:!1,stencilBuffer:!1}));for(let w=0;w<M.length;w++){let _=M[w];_.setSize&&_.setSize(v,S)}},this.begin=function(x,v){if(b||x.toneMapping===ln&&M.length===0)return!1;if(d=v,v!==null){let S=v.width,w=v.height;(a.width!==S||a.height!==w)&&this.setSize(S,w)}return y===!1&&x.setRenderTarget(a),m=x.toneMapping,x.toneMapping=ln,!0},this.hasRenderPass=function(){return y},this.end=function(x,v){x.toneMapping=m,b=!0;let S=a,w=o;for(let _=0;_<M.length;_++){let E=M[_];E.enabled!==!1&&(E.render(x,w,S,v),E.needsSwap!==!1&&(S=w,w=w===o?l:o))}if(p!==x.outputColorSpace||g!==x.toneMapping){p=x.outputColorSpace,g=x.toneMapping,h.defines={},Ye.getTransfer(p)===ot&&(h.defines.SRGB_TRANSFER="");let _=n_[g];_&&(h.defines[_]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=S.texture,x.setRenderTarget(d),x.render(u,f),d=null,b=!1},this.isCompositing=function(){return b},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}var W0=new qt,ef=new ji(1,1),q0=new ia,X0=new No,j0=new la,A0=[],E0=[],T0=new Float32Array(16),R0=new Float32Array(9),C0=new Float32Array(4);function Rs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=A0[r];if(s===void 0&&(s=new Float32Array(r),A0[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Wc(i,e){let t=E0[e];t===void 0&&(t=new Int32Array(e),E0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function r_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function s_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2fv(this.addr,e),Kt(t,e)}}function a_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;i.uniform3fv(this.addr,e),Kt(t,e)}}function o_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4fv(this.addr,e),Kt(t,e)}}function c_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if(jt(t,n))return;C0.set(n),i.uniformMatrix2fv(this.addr,!1,C0),Kt(t,n)}}function l_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if(jt(t,n))return;R0.set(n),i.uniformMatrix3fv(this.addr,!1,R0),Kt(t,n)}}function h_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if(jt(t,n))return;T0.set(n),i.uniformMatrix4fv(this.addr,!1,T0),Kt(t,n)}}function f_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function u_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2iv(this.addr,e),Kt(t,e)}}function d_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3iv(this.addr,e),Kt(t,e)}}function p_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4iv(this.addr,e),Kt(t,e)}}function m_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function g_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2uiv(this.addr,e),Kt(t,e)}}function b_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3uiv(this.addr,e),Kt(t,e)}}function x_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4uiv(this.addr,e),Kt(t,e)}}function __(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(ef.compareFunction=t.isReversedDepthBuffer()?kc:Oc,s=ef):s=W0,t.setTexture2D(e||s,r)}function y_(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||X0,r)}function v_(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||j0,r)}function M_(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||q0,r)}function w_(i){switch(i){case 5126:return r_;case 35664:return s_;case 35665:return a_;case 35666:return o_;case 35674:return c_;case 35675:return l_;case 35676:return h_;case 5124:case 35670:return f_;case 35667:case 35671:return u_;case 35668:case 35672:return d_;case 35669:case 35673:return p_;case 5125:return m_;case 36294:return g_;case 36295:return b_;case 36296:return x_;case 35678:case 36198:case 36298:case 36306:case 35682:return __;case 35679:case 36299:case 36307:return y_;case 35680:case 36300:case 36308:case 36293:return v_;case 36289:case 36303:case 36311:case 36292:return M_}}function S_(i,e){i.uniform1fv(this.addr,e)}function A_(i,e){let t=Rs(e,this.size,2);i.uniform2fv(this.addr,t)}function E_(i,e){let t=Rs(e,this.size,3);i.uniform3fv(this.addr,t)}function T_(i,e){let t=Rs(e,this.size,4);i.uniform4fv(this.addr,t)}function R_(i,e){let t=Rs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function C_(i,e){let t=Rs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function I_(i,e){let t=Rs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function P_(i,e){i.uniform1iv(this.addr,e)}function L_(i,e){i.uniform2iv(this.addr,e)}function F_(i,e){i.uniform3iv(this.addr,e)}function D_(i,e){i.uniform4iv(this.addr,e)}function N_(i,e){i.uniform1uiv(this.addr,e)}function U_(i,e){i.uniform2uiv(this.addr,e)}function O_(i,e){i.uniform3uiv(this.addr,e)}function k_(i,e){i.uniform4uiv(this.addr,e)}function B_(i,e,t){let n=this.cache,r=e.length,s=Wc(t,r);jt(n,s)||(i.uniform1iv(this.addr,s),Kt(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=ef:a=W0;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function z_(i,e,t){let n=this.cache,r=e.length,s=Wc(t,r);jt(n,s)||(i.uniform1iv(this.addr,s),Kt(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||X0,s[a])}function G_(i,e,t){let n=this.cache,r=e.length,s=Wc(t,r);jt(n,s)||(i.uniform1iv(this.addr,s),Kt(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||j0,s[a])}function H_(i,e,t){let n=this.cache,r=e.length,s=Wc(t,r);jt(n,s)||(i.uniform1iv(this.addr,s),Kt(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||q0,s[a])}function V_(i){switch(i){case 5126:return S_;case 35664:return A_;case 35665:return E_;case 35666:return T_;case 35674:return R_;case 35675:return C_;case 35676:return I_;case 5124:case 35670:return P_;case 35667:case 35671:return L_;case 35668:case 35672:return F_;case 35669:case 35673:return D_;case 5125:return N_;case 36294:return U_;case 36295:return O_;case 36296:return k_;case 35678:case 36198:case 36298:case 36306:case 35682:return B_;case 35679:case 36299:case 36307:return z_;case 35680:case 36300:case 36308:case 36293:return G_;case 36289:case 36303:case 36311:case 36292:return H_}}var tf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=w_(t.type)}},nf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=V_(t.type)}},rf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},Qh=/(\w+)(\])?(\[|\.)?/g;function I0(i,e){i.seq.push(e),i.map[e.id]=e}function W_(i,e,t){let n=i.name,r=n.length;for(Qh.lastIndex=0;;){let s=Qh.exec(n),a=Qh.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){I0(t,c===void 0?new tf(o,i,e):new nf(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new rf(o),I0(t,u)),t=u}}}var Ts=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);W_(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function P0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var q_=37297,X_=0;function j_(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var L0=new Ge;function K_(i){Ye._getMatrix(L0,Ye.workingColorSpace,i);let e=`mat3( ${L0.elements.map(t=>t.toFixed(4))} )`;switch(Ye.getTransfer(i)){case ta:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return De("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function F0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+j_(i.getShaderSource(e),o)}else return s}function Y_(i,e){let t=K_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var J_={[vh]:"Linear",[Mh]:"Reinhard",[wh]:"Cineon",[Sh]:"ACESFilmic",[Eh]:"AgX",[Mr]:"Neutral",[Ah]:"Custom"};function Z_(i,e){let t=J_[e];return t===void 0?(De("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var zc=new N;function Q_(){Ye.getLuminanceCoefficients(zc);let i=zc.x.toFixed(4),e=zc.y.toFixed(4),t=zc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(La).join(`
`)}function ey(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ty(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function La(i){return i!==""}function D0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function N0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ny=/^[ \t]*#include +<([\w\d./]+)>/gm;function sf(i){return i.replace(ny,ry)}var iy=new Map;function ry(i,e){let t=Xe[e];if(t===void 0){let n=iy.get(e);if(n!==void 0)t=Xe[n],De('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return sf(t)}var sy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function U0(i){return i.replace(sy,ay)}function ay(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function O0(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var oy={[yr]:"SHADOWMAP_TYPE_PCF",[bs]:"SHADOWMAP_TYPE_VSM"};function cy(i){return oy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ly={[Ji]:"ENVMAP_TYPE_CUBE",[wr]:"ENVMAP_TYPE_CUBE",[Ma]:"ENVMAP_TYPE_CUBE_UV"};function hy(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":ly[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var fy={[wr]:"ENVMAP_MODE_REFRACTION"};function uy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":fy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var dy={[Zo]:"ENVMAP_BLENDING_MULTIPLY",[e0]:"ENVMAP_BLENDING_MIX",[t0]:"ENVMAP_BLENDING_ADD"};function py(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":dy[i.combine]||"ENVMAP_BLENDING_NONE"}function my(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function gy(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=cy(t),c=hy(t),h=uy(t),u=py(t),f=my(t),p=$_(t),g=ey(s),b=r.createProgram(),m,d,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(La).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(La).join(`
`),d.length>0&&(d+=`
`)):(m=[O0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(La).join(`
`),d=[O0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ln?"#define TONE_MAPPING":"",t.toneMapping!==ln?Xe.tonemapping_pars_fragment:"",t.toneMapping!==ln?Z_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,Y_("linearToOutputTexel",t.outputColorSpace),Q_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(La).join(`
`)),a=sf(a),a=D0(a,t),a=N0(a,t),o=sf(o),o=D0(o,t),o=N0(o,t),a=U0(a),o=U0(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===Uh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Uh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let y=M+m+a,x=M+d+o,v=P0(r,r.VERTEX_SHADER,y),S=P0(r,r.FRAGMENT_SHADER,x);r.attachShader(b,v),r.attachShader(b,S),t.index0AttributeName!==void 0?r.bindAttribLocation(b,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(b,0,"position"),r.linkProgram(b);function w(T){if(i.debug.checkShaderErrors){let I=r.getProgramInfoLog(b)||"",L=r.getShaderInfoLog(v)||"",P=r.getShaderInfoLog(S)||"",D=I.trim(),k=L.trim(),U=P.trim(),z=!0,V=!0;if(r.getProgramParameter(b,r.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,b,v,S);else{let Y=F0(r,v,"vertex"),J=F0(r,S,"fragment");ze("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(b,r.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+D+`
`+Y+`
`+J)}else D!==""?De("WebGLProgram: Program Info Log:",D):(k===""||U==="")&&(V=!1);V&&(T.diagnostics={runnable:z,programLog:D,vertexShader:{log:k,prefix:m},fragmentShader:{log:U,prefix:d}})}r.deleteShader(v),r.deleteShader(S),_=new Ts(r,b),E=ty(r,b)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=r.getProgramParameter(b,q_)),C},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=X_++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=v,this.fragmentShader=S,this}var by=0,af=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new of(e),t.set(e,n)),n}},of=class{constructor(e){this.id=by++,this.code=e,this.usedTimes=0}};function xy(i){return i===Qi||i===Ta||i===Ra}function _y(i,e,t,n,r,s){let a=new os,o=new af,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f=n.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return l.add(_),_===0?"uv":`uv${_}`}function b(_,E,C,T,I,L){let P=T.fog,D=I.geometry,k=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?T.environment:null,U=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,z=e.get(_.envMap||k,U),V=z&&z.mapping===Ma?z.image.height:null,Y=p[_.type];_.precision!==null&&(f=n.getMaxPrecision(_.precision),f!==_.precision&&De("WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));let J=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ce=J!==void 0?J.length:0,he=0;D.morphAttributes.position!==void 0&&(he=1),D.morphAttributes.normal!==void 0&&(he=2),D.morphAttributes.color!==void 0&&(he=3);let oe,ae,ve,O;if(Y){let bt=si[Y];oe=bt.vertexShader,ae=bt.fragmentShader}else{oe=_.vertexShader,ae=_.fragmentShader;let bt=o.getVertexShaderStage(_),st=o.getFragmentShaderStage(_);o.update(_,bt,st),ve=bt.id,O=st.id}let W=i.getRenderTarget(),$=i.state.buffers.depth.getReversed(),re=I.isInstancedMesh===!0,te=I.isBatchedMesh===!0,Ae=!!_.map,He=!!_.matcap,ge=!!z,Ee=!!_.aoMap,je=!!_.lightMap,Be=!!_.bumpMap&&_.wireframe===!1,Me=!!_.normalMap,Rt=!!_.displacementMap,Vt=!!_.emissiveMap,wt=!!_.metalnessMap,Lt=!!_.roughnessMap,G=_.anisotropy>0,Wt=_.clearcoat>0,et=_.dispersion>0,F=_.retroreflectivity>0,A=_.iridescence>0,q=_.sheen>0,K=_.transmission>0,Q=G&&!!_.anisotropyMap,le=Wt&&!!_.clearcoatMap,fe=Wt&&!!_.clearcoatNormalMap,ee=Wt&&!!_.clearcoatRoughnessMap,ie=A&&!!_.iridescenceMap,ue=A&&!!_.iridescenceThicknessMap,Ne=q&&!!_.sheenColorMap,be=q&&!!_.sheenRoughnessMap,de=!!_.specularMap,Ue=!!_.specularColorMap,ke=!!_.specularIntensityMap,We=K&&!!_.transmissionMap,H=K&&!!_.thicknessMap,pe=!!_.gradientMap,ne=!!_.alphaMap,me=_.alphaTest>0,we=!!_.alphaHash,se=!!_.extensions,Oe=ln;_.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Oe=i.toneMapping);let Le={shaderID:Y,shaderType:_.type,shaderName:_.name,vertexShader:oe,fragmentShader:ae,defines:_.defines,customVertexShaderID:ve,customFragmentShaderID:O,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:te,batchingColor:te&&I._colorsTexture!==null,instancing:re,instancingColor:re&&I.instanceColor!==null,instancingMorph:re&&I.morphTexture!==null,outputColorSpace:W===null?i.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:Ye.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ae,matcap:He,envMap:ge,envMapMode:ge&&z.mapping,envMapCubeUVHeight:V,aoMap:Ee,lightMap:je,bumpMap:Be,normalMap:Me,displacementMap:Rt,emissiveMap:Vt,normalMapObjectSpace:Me&&_.normalMapType===s0,normalMapTangentSpace:Me&&_.normalMapType===Ss,packedNormalMap:Me&&_.normalMapType===Ss&&xy(_.normalMap.format),metalnessMap:wt,roughnessMap:Lt,anisotropy:G,anisotropyMap:Q,clearcoat:Wt,clearcoatMap:le,clearcoatNormalMap:fe,clearcoatRoughnessMap:ee,dispersion:et,retroreflection:F,iridescence:A,iridescenceMap:ie,iridescenceThicknessMap:ue,sheen:q,sheenColorMap:Ne,sheenRoughnessMap:be,specularMap:de,specularColorMap:Ue,specularIntensityMap:ke,transmission:K,transmissionMap:We,thicknessMap:H,gradientMap:pe,opaque:_.transparent===!1&&_.blending===xs&&_.alphaToCoverage===!1,alphaMap:ne,alphaTest:me,alphaHash:we,combine:_.combine,mapUv:Ae&&g(_.map.channel),aoMapUv:Ee&&g(_.aoMap.channel),lightMapUv:je&&g(_.lightMap.channel),bumpMapUv:Be&&g(_.bumpMap.channel),normalMapUv:Me&&g(_.normalMap.channel),displacementMapUv:Rt&&g(_.displacementMap.channel),emissiveMapUv:Vt&&g(_.emissiveMap.channel),metalnessMapUv:wt&&g(_.metalnessMap.channel),roughnessMapUv:Lt&&g(_.roughnessMap.channel),anisotropyMapUv:Q&&g(_.anisotropyMap.channel),clearcoatMapUv:le&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:fe&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:ie&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ne&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:be&&g(_.sheenRoughnessMap.channel),specularMapUv:de&&g(_.specularMap.channel),specularColorMapUv:Ue&&g(_.specularColorMap.channel),specularIntensityMapUv:ke&&g(_.specularIntensityMap.channel),transmissionMapUv:We&&g(_.transmissionMap.channel),thicknessMapUv:H&&g(_.thicknessMap.channel),alphaMapUv:ne&&g(_.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Me||G),vertexNormals:!!D.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!D.attributes.uv&&(Ae||ne),fog:!!P,useFog:_.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||D.attributes.normal===void 0&&Me===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:$,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:he,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:L.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Oe,decodeVideoTexture:Ae&&_.map.isVideoTexture===!0&&Ye.getTransfer(_.map.colorSpace)===ot,decodeVideoTextureEmissive:Vt&&_.emissiveMap.isVideoTexture===!0&&Ye.getTransfer(_.emissiveMap.colorSpace)===ot,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Zt,flipSided:_.side===Ft,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:se&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&_.extensions.multiDraw===!0||te)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Le.vertexUv1s=l.has(1),Le.vertexUv2s=l.has(2),Le.vertexUv3s=l.has(3),l.clear(),Le}function m(_){let E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(let C in _.defines)E.push(C),E.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(d(E,_),M(E,_),E.push(i.outputColorSpace)),E.push(_.customProgramCacheKey),E.join()}function d(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapCubeUVHeight),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.morphAttributeCount),_.push(E.numSunLights),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numSunLightShadows),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbes),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function M(_,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function y(_){let E=p[_.type],C;if(E){let T=si[E];C=x0.clone(T.uniforms)}else C=_.uniforms;return C}function x(_,E){let C=h.get(E);return C!==void 0?++C.usedTimes:(C=new gy(i,E,_,r),c.push(C),h.set(E,C)),C}function v(_){if(--_.usedTimes===0){let E=c.indexOf(_);c[E]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function S(_){o.remove(_)}function w(){o.dispose()}return{getParameters:b,getProgramCacheKey:m,getUniforms:y,acquireProgram:x,releaseProgram:v,releaseShaderCache:S,programs:c,dispose:w}}function yy(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function vy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function k0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function B0(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,g,b,m,d){let M=i[e];return M===void 0?(M={id:f.id,object:f,geometry:p,material:g,materialVariant:a(f),groupOrder:b,renderOrder:f.renderOrder,z:m,group:d},i[e]=M):(M.id=f.id,M.object=f,M.geometry=p,M.material=g,M.materialVariant=a(f),M.groupOrder=b,M.renderOrder=f.renderOrder,M.z=m,M.group=d),e++,M}function l(f,p,g,b,m,d,M){M.reversedDepth===!0&&(m=-m);let y=o(f,p,g,b,m,d);g.transmission>0?n.push(y):g.transparent===!0?r.push(y):t.push(y)}function c(f,p,g,b,m,d){let M=o(f,p,g,b,m,d);g.transmission>0?n.unshift(M):g.transparent===!0?r.unshift(M):t.unshift(M)}function h(f,p){t.length>1&&t.sort(f||vy),n.length>1&&n.sort(p||k0),r.length>1&&r.sort(p||k0)}function u(){for(let f=e,p=i.length;f<p;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:u,sort:h}}function My(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new B0,i.set(n,[a])):r>=s.length?(a=new B0,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function wy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new Pe};break;case"SpotLight":t={position:new N,direction:new N,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":t={color:new Pe,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function Sy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Ay=0;function Ey(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Ty(i){let e=new wy,t=Sy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let r=new N,s=new Se,a=new Se;function o(c){let h=0,u=0,f=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let p=0,g=0,b=0,m=0,d=0,M=0,y=0,x=0,v=0,S=0,w=0,_=0,E=0,C=0;c.sort(Ey);for(let I=0,L=c.length;I<L;I++){let P=c[I],D=P.color,k=P.intensity,U=P.distance,z=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Qi?z=P.shadow.map.texture:z=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=D.r*k,u+=D.g*k,f+=D.b*k;else if(P.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(P.sh.coefficients[V],k);C++}else if(P.isSunLight){let V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Y=P.shadow,J=t.get(P);J.shadowIntensity=Y.intensity,J.shadowBias=Y.bias,J.shadowNormalBias=Y.normalBias,J.shadowRadius=Y.radius,J.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[g]=J,n.sunShadowMap[g]=z;let ce=Y.getViewportCount();for(let he=0;he<ce;he++)n.sunShadowMatrix[b+he]=Y.getMatrix(he),n.sunShadowCascade[b+he]=Y._cascadeData[he];b+=ce,g++}n.sun[p]=V,p++}else if(P.isDirectionalLight){let V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Y=P.shadow,J=t.get(P);J.shadowIntensity=Y.intensity,J.shadowBias=Y.bias,J.shadowNormalBias=Y.normalBias,J.shadowRadius=Y.radius,J.shadowMapSize=Y.mapSize,n.directionalShadow[m]=J,n.directionalShadowMap[m]=z,n.directionalShadowMatrix[m]=P.shadow.matrix,v++}n.directional[m]=V,m++}else if(P.isSpotLight){let V=e.get(P);V.position.setFromMatrixPosition(P.matrixWorld),V.color.copy(D).multiplyScalar(k),V.distance=U,V.coneCos=Math.cos(P.angle),V.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),V.decay=P.decay,n.spot[M]=V;let Y=P.shadow;if(P.map&&(n.spotLightMap[_]=P.map,_++,Y.updateMatrices(P),P.castShadow&&E++),n.spotLightMatrix[M]=Y.matrix,P.castShadow){let J=t.get(P);J.shadowIntensity=Y.intensity,J.shadowBias=Y.bias,J.shadowNormalBias=Y.normalBias,J.shadowRadius=Y.radius,J.shadowMapSize=Y.mapSize,n.spotShadow[M]=J,n.spotShadowMap[M]=z,w++}M++}else if(P.isRectAreaLight){let V=e.get(P);V.color.copy(D).multiplyScalar(k),V.halfWidth.set(P.width*.5,0,0),V.halfHeight.set(0,P.height*.5,0),n.rectArea[y]=V,y++}else if(P.isPointLight){let V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),V.distance=P.distance,V.decay=P.decay,P.castShadow){let Y=P.shadow,J=t.get(P);J.shadowIntensity=Y.intensity,J.shadowBias=Y.bias,J.shadowNormalBias=Y.normalBias,J.shadowRadius=Y.radius,J.shadowMapSize=Y.mapSize,J.shadowCameraNear=Y.camera.near,J.shadowCameraFar=Y.camera.far,n.pointShadow[d]=J,n.pointShadowMap[d]=z,n.pointShadowMatrix[d]=P.shadow.matrix,S++}n.point[d]=V,d++}else if(P.isHemisphereLight){let V=e.get(P);V.skyColor.copy(P.color).multiplyScalar(k),V.groundColor.copy(P.groundColor).multiplyScalar(k),n.hemi[x]=V,x++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xe.LTC_FLOAT_1,n.rectAreaLTC2=xe.LTC_FLOAT_2):(n.rectAreaLTC1=xe.LTC_HALF_1,n.rectAreaLTC2=xe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let T=n.hash;(T.sunLength!==p||T.directionalLength!==m||T.pointLength!==d||T.spotLength!==M||T.rectAreaLength!==y||T.hemiLength!==x||T.numSunShadows!==g||T.numDirectionalShadows!==v||T.numPointShadows!==S||T.numSpotShadows!==w||T.numSpotMaps!==_||T.numLightProbes!==C)&&(n.sun.length=p,n.directional.length=m,n.spot.length=M,n.rectArea.length=y,n.point.length=d,n.hemi.length=x,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.directionalShadowMatrix.length=v,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=w,n.spotShadowMap.length=w,n.spotLightMatrix.length=w+_-E,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=C,T.sunLength=p,T.directionalLength=m,T.pointLength=d,T.spotLength=M,T.rectAreaLength=y,T.hemiLength=x,T.numSunShadows=g,T.numDirectionalShadows=v,T.numPointShadows=S,T.numSpotShadows=w,T.numSpotMaps=_,T.numLightProbes=C,n.version=Ay++)}function l(c,h){let u=0,f=0,p=0,g=0,b=0,m=0,d=h.matrixWorldInverse;for(let M=0,y=c.length;M<y;M++){let x=c[M];if(x.isSunLight){let v=n.sun[u];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(d),u++}else if(x.isDirectionalLight){let v=n.directional[f];v.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(d),f++}else if(x.isSpotLight){let v=n.spot[g];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(d),v.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(d),g++}else if(x.isRectAreaLight){let v=n.rectArea[b];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(d),a.identity(),s.copy(x.matrixWorld),s.premultiply(d),a.extractRotation(s),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),b++}else if(x.isPointLight){let v=n.point[p];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(d),p++}else if(x.isHemisphereLight){let v=n.hemi[m];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(d),m++}}}return{setup:o,setupView:l,state:n}}function z0(i){let e=new Ty(i),t=[],n=[],r=[];function s(f){u.camera=f,t.length=0,n.length=0,r.length=0}function a(f){t.push(f)}function o(f){n.push(f)}function l(f){r.push(f)}function c(){e.setup(t)}function h(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function Ry(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new z0(i),e.set(r,[o])):s>=a.length?(o=new z0(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Cy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Iy=`uniform sampler2D shadow_pass;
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
}`,Py=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],Ly=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],G0=new Se,Pa=new N,$h=new N;function Fy(i,e,t){let n=new fs,r=new Ve,s=new Ve,a=new it,o=new ps,l=new zo,c={},h=t.maxTextureSize,u={[Tn]:Ft,[Ft]:Tn,[Zt]:Zt},f=new cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ve},radius:{value:4}},vertexShader:Cy,fragmentShader:Iy}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new vt;g.setAttribute("position",new qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new nt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yr;let d=this.type;this.render=function(S,w,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Nd&&(De("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=yr);let E=i.getRenderTarget(),C=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),I=i.state;I.setBlending(ii),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let L=d!==this.type;L&&w.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(D=>D.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,D=S.length;P<D;P++){let k=S[P],U=k.shadow;if(U===void 0){De("WebGLShadowMap:",k,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;r.copy(U.mapSize);let z=U.getFrameExtents();r.multiply(z),s.copy(U.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/z.x),r.x=s.x*z.x,U.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/z.y),r.y=s.y*z.y,U.mapSize.y=s.y));let V=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=V,U.map===null||L===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===bs){if(k.isPointLight){De("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Xt(r.x,r.y,{format:Qi,type:Hn,minFilter:Et,magFilter:Et,generateMipmaps:!1}),U.map.texture.name=k.name+".shadowMap",U.map.depthTexture=new ji(r.x,r.y,yn),U.map.depthTexture.name=k.name+".shadowMapDepth",U.map.depthTexture.format=Qn,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Ot,U.map.depthTexture.magFilter=Ot}else k.isPointLight?(U.map=new Gc(r.x),U.map.depthTexture=new ko(r.x,Gn)):(U.map=new Xt(r.x,r.y),U.map.depthTexture=new ji(r.x,r.y,Gn)),U.map.depthTexture.name=k.name+".shadowMap",U.map.depthTexture.format=Qn,this.type===yr?(U.map.depthTexture.compareFunction=V?kc:Oc,U.map.depthTexture.minFilter=Et,U.map.depthTexture.magFilter=Et):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Ot,U.map.depthTexture.magFilter=Ot);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==r.x||U.map.height!==r.y)&&U.map.setSize(r.x,r.y);let Y=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();k.isPointLight!==!0&&U.updateMatrices(k,_);for(let J=0;J<Y;J++){let ce=U.getCamera(J);if(k.isPointLight){let he=U.camera,oe=U.matrix,ae=k.distance||he.far;ae!==he.far&&(he.far=ae,he.updateProjectionMatrix()),Pa.setFromMatrixPosition(k.matrixWorld),he.position.copy(Pa),$h.copy(he.position),$h.add(Py[J]),he.up.copy(Ly[J]),he.lookAt($h),he.updateMatrixWorld(),oe.makeTranslation(-Pa.x,-Pa.y,-Pa.z),G0.multiplyMatrices(he.projectionMatrix,he.matrixWorldInverse),U._frustum.setFromProjectionMatrix(G0,he.coordinateSystem,he.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,J),i.clear();else{J===0&&(i.setRenderTarget(U.map),i.clear());let he=U.getViewport(J);a.set(s.x*he.x,s.y*he.y,s.x*he.z,s.y*he.w),I.viewport(a)}n=U.getFrustum(J),x(w,_,ce,k,this.type)}U.isPointLightShadow!==!0&&this.type===bs&&M(U,_),U.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(E,C,T)};function M(S,w){let _=e.update(b);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null?S.mapPass=new Xt(r.x,r.y,{format:Qi,type:Hn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(w,null,_,f,b,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(w,null,_,p,b,null)}function y(S,w,_,E){let C=null,T=_.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(T!==void 0)C=T;else if(C=_.isPointLight===!0?l:o,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let I=C.uuid,L=w.uuid,P=c[I];P===void 0&&(P={},c[I]=P);let D=P[L];D===void 0&&(D=C.clone(),P[L]=D,w.addEventListener("dispose",v)),C=D}if(C.visible=w.visible,C.wireframe=w.wireframe,E===bs?C.side=w.shadowSide!==null?w.shadowSide:w.side:C.side=w.shadowSide!==null?w.shadowSide:u[w.side],C.alphaMap=w.alphaMap,C.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,C.map=w.map,C.clipShadows=w.clipShadows,C.clippingPlanes=w.clippingPlanes,C.clipIntersection=w.clipIntersection,C.displacementMap=w.displacementMap,C.displacementScale=w.displacementScale,C.displacementBias=w.displacementBias,C.wireframeLinewidth=w.wireframeLinewidth,C.linewidth=w.linewidth,_.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let I=i.properties.get(C);I.light=_}return C}function x(S,w,_,E,C){if(S.visible===!1)return;if(S.layers.test(w.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&C===bs)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,S.matrixWorld);let L=e.update(S),P=S.material;if(Array.isArray(P)){let D=L.groups;for(let k=0,U=D.length;k<U;k++){let z=D[k],V=P[z.materialIndex];if(V&&V.visible){let Y=y(S,V,E,C);S.onBeforeShadow(i,S,w,_,L,Y,z),i.renderBufferDirect(_,null,L,Y,S,z),S.onAfterShadow(i,S,w,_,L,Y,z)}}}else if(P.visible){let D=y(S,P,E,C);S.onBeforeShadow(i,S,w,_,L,D,null),i.renderBufferDirect(_,null,L,D,S,null),S.onAfterShadow(i,S,w,_,L,D,null)}}let I=S.children;for(let L=0,P=I.length;L<P;L++)x(I[L],w,_,E,C)}function v(S){S.target.removeEventListener("dispose",v);for(let _ in c){let E=c[_],C=S.target.uuid;C in E&&(E[C].dispose(),delete E[C])}}}function Dy(i,e){function t(){let H=!1,pe=new it,ne=null,me=new it(0,0,0,0);return{setMask:function(we){ne!==we&&!H&&(i.colorMask(we,we,we,we),ne=we)},setLocked:function(we){H=we},setClear:function(we,se,Oe,Le,bt){bt===!0&&(we*=Le,se*=Le,Oe*=Le),pe.set(we,se,Oe,Le),me.equals(pe)===!1&&(i.clearColor(we,se,Oe,Le),me.copy(pe))},reset:function(){H=!1,ne=null,me.set(-1,0,0,0)}}}function n(){let H=!1,pe=!1,ne=null,me=null,we=null;return{setReversed:function(se){if(pe!==se){let Oe=e.get("EXT_clip_control");se?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),pe=se;let Le=we;we=null,this.setClear(Le)}},getReversed:function(){return pe},setTest:function(se){se?W(i.DEPTH_TEST):$(i.DEPTH_TEST)},setMask:function(se){ne!==se&&!H&&(i.depthMask(se),ne=se)},setFunc:function(se){if(pe&&(se=g0[se]),me!==se){switch(se){case Eo:i.depthFunc(i.NEVER);break;case To:i.depthFunc(i.ALWAYS);break;case Ro:i.depthFunc(i.LESS);break;case ts:i.depthFunc(i.LEQUAL);break;case Co:i.depthFunc(i.EQUAL);break;case Io:i.depthFunc(i.GEQUAL);break;case Po:i.depthFunc(i.GREATER);break;case Lo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}me=se}},setLocked:function(se){H=se},setClear:function(se){we!==se&&(we=se,pe&&(se=1-se),i.clearDepth(se))},reset:function(){H=!1,ne=null,me=null,we=null,pe=!1}}}function r(){let H=!1,pe=null,ne=null,me=null,we=null,se=null,Oe=null,Le=null,bt=null;return{setTest:function(st){H||(st?W(i.STENCIL_TEST):$(i.STENCIL_TEST))},setMask:function(st){pe!==st&&!H&&(i.stencilMask(st),pe=st)},setFunc:function(st,Fn,jn){(ne!==st||me!==Fn||we!==jn)&&(i.stencilFunc(st,Fn,jn),ne=st,me=Fn,we=jn)},setOp:function(st,Fn,jn){(se!==st||Oe!==Fn||Le!==jn)&&(i.stencilOp(st,Fn,jn),se=st,Oe=Fn,Le=jn)},setLocked:function(st){H=st},setClear:function(st){bt!==st&&(i.clearStencil(st),bt=st)},reset:function(){H=!1,pe=null,ne=null,me=null,we=null,se=null,Oe=null,Le=null,bt=null}}}let s=new t,a=new n,o=new r,l=new WeakMap,c=new WeakMap,h={},u={},f={},p=new WeakMap,g=[],b=null,m=!1,d=null,M=null,y=null,x=null,v=null,S=null,w=null,_=new Pe(0,0,0),E=0,C=!1,T=null,I=null,L=null,P=null,D=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,z=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(V)[1]),U=z>=1):V.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),U=z>=2);let Y=null,J={},ce=i.getParameter(i.SCISSOR_BOX),he=i.getParameter(i.VIEWPORT),oe=new it().fromArray(ce),ae=new it().fromArray(he);function ve(H,pe,ne,me){let we=new Uint8Array(4),se=i.createTexture();i.bindTexture(H,se),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Oe=0;Oe<ne;Oe++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(pe,0,i.RGBA,1,1,me,0,i.RGBA,i.UNSIGNED_BYTE,we):i.texImage2D(pe+Oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,we);return se}let O={};O[i.TEXTURE_2D]=ve(i.TEXTURE_2D,i.TEXTURE_2D,1),O[i.TEXTURE_CUBE_MAP]=ve(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),O[i.TEXTURE_2D_ARRAY]=ve(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),O[i.TEXTURE_3D]=ve(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),W(i.DEPTH_TEST),a.setFunc(ts),Be(!1),Me(bh),W(i.CULL_FACE),Ee(ii);function W(H){h[H]!==!0&&(i.enable(H),h[H]=!0)}function $(H){h[H]!==!1&&(i.disable(H),h[H]=!1)}function re(H,pe){return f[H]!==pe?(i.bindFramebuffer(H,pe),f[H]=pe,H===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=pe),H===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=pe),!0):!1}function te(H,pe){let ne=g,me=!1;if(H){ne=p.get(pe),ne===void 0&&(ne=[],p.set(pe,ne));let we=H.textures;if(ne.length!==we.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let se=0,Oe=we.length;se<Oe;se++)ne[se]=i.COLOR_ATTACHMENT0+se;ne.length=we.length,me=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,me=!0);me&&i.drawBuffers(ne)}function Ae(H){return b!==H?(i.useProgram(H),b=H,!0):!1}let He={[vr]:i.FUNC_ADD,[Od]:i.FUNC_SUBTRACT,[kd]:i.FUNC_REVERSE_SUBTRACT};He[Bd]=i.MIN,He[zd]=i.MAX;let ge={[Gd]:i.ZERO,[Hd]:i.ONE,[Vd]:i.SRC_COLOR,[_h]:i.SRC_ALPHA,[Yd]:i.SRC_ALPHA_SATURATE,[jd]:i.DST_COLOR,[qd]:i.DST_ALPHA,[Wd]:i.ONE_MINUS_SRC_COLOR,[yh]:i.ONE_MINUS_SRC_ALPHA,[Kd]:i.ONE_MINUS_DST_COLOR,[Xd]:i.ONE_MINUS_DST_ALPHA,[Jd]:i.CONSTANT_COLOR,[Zd]:i.ONE_MINUS_CONSTANT_COLOR,[Qd]:i.CONSTANT_ALPHA,[$d]:i.ONE_MINUS_CONSTANT_ALPHA};function Ee(H,pe,ne,me,we,se,Oe,Le,bt,st){if(H===ii){m===!0&&($(i.BLEND),m=!1);return}if(m===!1&&(W(i.BLEND),m=!0),H!==Ud){if(H!==d||st!==C){if((M!==vr||v!==vr)&&(i.blendEquation(i.FUNC_ADD),M=vr,v=vr),st)switch(H){case xs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ya:i.blendFunc(i.ONE,i.ONE);break;case xh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case va:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ze("WebGLState: Invalid blending: ",H);break}else switch(H){case xs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ya:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case xh:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case va:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",H);break}y=null,x=null,S=null,w=null,_.set(0,0,0),E=0,d=H,C=st}return}we=we||pe,se=se||ne,Oe=Oe||me,(pe!==M||we!==v)&&(i.blendEquationSeparate(He[pe],He[we]),M=pe,v=we),(ne!==y||me!==x||se!==S||Oe!==w)&&(i.blendFuncSeparate(ge[ne],ge[me],ge[se],ge[Oe]),y=ne,x=me,S=se,w=Oe),(Le.equals(_)===!1||bt!==E)&&(i.blendColor(Le.r,Le.g,Le.b,bt),_.copy(Le),E=bt),d=H,C=!1}function je(H,pe){H.side===Zt?$(i.CULL_FACE):W(i.CULL_FACE);let ne=H.side===Ft;pe&&(ne=!ne),Be(ne),H.blending===xs&&H.transparent===!1?Ee(ii):Ee(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),s.setMask(H.colorWrite);let me=H.stencilWrite;o.setTest(me),me&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Vt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?W(i.SAMPLE_ALPHA_TO_COVERAGE):$(i.SAMPLE_ALPHA_TO_COVERAGE)}function Be(H){T!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),T=H)}function Me(H){H!==Fd?(W(i.CULL_FACE),H!==I&&(H===bh?i.cullFace(i.BACK):H===Dd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):$(i.CULL_FACE),I=H}function Rt(H){H!==L&&(U&&i.lineWidth(H),L=H)}function Vt(H,pe,ne){H?(W(i.POLYGON_OFFSET_FILL),(P!==pe||D!==ne)&&(P=pe,D=ne,a.getReversed()&&(pe=-pe),i.polygonOffset(pe,ne))):$(i.POLYGON_OFFSET_FILL)}function wt(H){H?W(i.SCISSOR_TEST):$(i.SCISSOR_TEST)}function Lt(H){H===void 0&&(H=i.TEXTURE0+k-1),Y!==H&&(i.activeTexture(H),Y=H)}function G(H,pe,ne){ne===void 0&&(Y===null?ne=i.TEXTURE0+k-1:ne=Y);let me=J[ne];me===void 0&&(me={type:void 0,texture:void 0},J[ne]=me),(me.type!==H||me.texture!==pe)&&(Y!==ne&&(i.activeTexture(ne),Y=ne),i.bindTexture(H,pe||O[H]),me.type=H,me.texture=pe)}function Wt(){let H=J[Y];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function et(){try{i.compressedTexImage2D(...arguments)}catch(H){ze("WebGLState:",H)}}function F(){try{i.compressedTexImage3D(...arguments)}catch(H){ze("WebGLState:",H)}}function A(){try{i.texSubImage2D(...arguments)}catch(H){ze("WebGLState:",H)}}function q(){try{i.texSubImage3D(...arguments)}catch(H){ze("WebGLState:",H)}}function K(){try{i.compressedTexSubImage2D(...arguments)}catch(H){ze("WebGLState:",H)}}function Q(){try{i.compressedTexSubImage3D(...arguments)}catch(H){ze("WebGLState:",H)}}function le(){try{i.texStorage2D(...arguments)}catch(H){ze("WebGLState:",H)}}function fe(){try{i.texStorage3D(...arguments)}catch(H){ze("WebGLState:",H)}}function ee(){try{i.texImage2D(...arguments)}catch(H){ze("WebGLState:",H)}}function ie(){try{i.texImage3D(...arguments)}catch(H){ze("WebGLState:",H)}}function ue(H){return u[H]!==void 0?u[H]:i.getParameter(H)}function Ne(H,pe){u[H]!==pe&&(i.pixelStorei(H,pe),u[H]=pe)}function be(H){oe.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),oe.copy(H))}function de(H){ae.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),ae.copy(H))}function Ue(H,pe){let ne=c.get(pe);ne===void 0&&(ne=new WeakMap,c.set(pe,ne));let me=ne.get(H);me===void 0&&(me=i.getUniformBlockIndex(pe,H.name),ne.set(H,me))}function ke(H,pe){let me=c.get(pe).get(H);l.get(pe)!==me&&(i.uniformBlockBinding(pe,me,H.__bindingPointIndex),l.set(pe,me))}function We(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},Y=null,J={},f={},p=new WeakMap,g=[],b=null,m=!1,d=null,M=null,y=null,x=null,v=null,S=null,w=null,_=new Pe(0,0,0),E=0,C=!1,T=null,I=null,L=null,P=null,D=null,oe.set(0,0,i.canvas.width,i.canvas.height),ae.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:W,disable:$,bindFramebuffer:re,drawBuffers:te,useProgram:Ae,setBlending:Ee,setMaterial:je,setFlipSided:Be,setCullFace:Me,setLineWidth:Rt,setPolygonOffset:Vt,setScissorTest:wt,activeTexture:Lt,bindTexture:G,unbindTexture:Wt,compressedTexImage2D:et,compressedTexImage3D:F,texImage2D:ee,texImage3D:ie,pixelStorei:Ne,getParameter:ue,updateUBOMapping:Ue,uniformBlockBinding:ke,texStorage2D:le,texStorage3D:fe,texSubImage2D:A,texSubImage3D:q,compressedTexSubImage2D:K,compressedTexSubImage3D:Q,scissor:be,viewport:de,reset:We}}function Ny(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ve,h=new WeakMap,u=new Set,f,p=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(F,A){return g?new OffscreenCanvas(F,A):rs("canvas")}function m(F,A,q){let K=1,Q=et(F);if((Q.width>q||Q.height>q)&&(K=q/Math.max(Q.width,Q.height)),K<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let le=Math.floor(K*Q.width),fe=Math.floor(K*Q.height);f===void 0&&(f=b(le,fe));let ee=A?b(le,fe):f;return ee.width=le,ee.height=fe,ee.getContext("2d").drawImage(F,0,0,le,fe),De("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+le+"x"+fe+")."),ee}else return"data"in F&&De("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),F;return F}function d(F){return F.generateMipmaps}function M(F){i.generateMipmap(F)}function y(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(F,A,q,K,Q,le=!1){if(F!==null){if(i[F]!==void 0)return i[F];De("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let fe;K&&(fe=e.get("EXT_texture_norm16"),fe||De("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=A;if(A===i.RED&&(q===i.FLOAT&&(ee=i.R32F),q===i.HALF_FLOAT&&(ee=i.R16F),q===i.UNSIGNED_BYTE&&(ee=i.R8),q===i.UNSIGNED_SHORT&&fe&&(ee=fe.R16_EXT),q===i.SHORT&&fe&&(ee=fe.R16_SNORM_EXT)),A===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(ee=i.R8UI),q===i.UNSIGNED_SHORT&&(ee=i.R16UI),q===i.UNSIGNED_INT&&(ee=i.R32UI),q===i.BYTE&&(ee=i.R8I),q===i.SHORT&&(ee=i.R16I),q===i.INT&&(ee=i.R32I)),A===i.RG&&(q===i.FLOAT&&(ee=i.RG32F),q===i.HALF_FLOAT&&(ee=i.RG16F),q===i.UNSIGNED_BYTE&&(ee=i.RG8),q===i.UNSIGNED_SHORT&&fe&&(ee=fe.RG16_EXT),q===i.SHORT&&fe&&(ee=fe.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(ee=i.RG8UI),q===i.UNSIGNED_SHORT&&(ee=i.RG16UI),q===i.UNSIGNED_INT&&(ee=i.RG32UI),q===i.BYTE&&(ee=i.RG8I),q===i.SHORT&&(ee=i.RG16I),q===i.INT&&(ee=i.RG32I)),A===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),q===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),q===i.UNSIGNED_INT&&(ee=i.RGB32UI),q===i.BYTE&&(ee=i.RGB8I),q===i.SHORT&&(ee=i.RGB16I),q===i.INT&&(ee=i.RGB32I)),A===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),q===i.UNSIGNED_INT&&(ee=i.RGBA32UI),q===i.BYTE&&(ee=i.RGBA8I),q===i.SHORT&&(ee=i.RGBA16I),q===i.INT&&(ee=i.RGBA32I)),A===i.RGB&&(q===i.UNSIGNED_SHORT&&fe&&(ee=fe.RGB16_EXT),q===i.SHORT&&fe&&(ee=fe.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(ee=i.R11F_G11F_B10F)),A===i.RGBA){let ie=le?ta:Ye.getTransfer(Q);q===i.FLOAT&&(ee=i.RGBA32F),q===i.HALF_FLOAT&&(ee=i.RGBA16F),q===i.UNSIGNED_BYTE&&(ee=ie===ot?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&fe&&(ee=fe.RGBA16_EXT),q===i.SHORT&&fe&&(ee=fe.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function v(F,A){let q;return F?A===null||A===Gn||A===vs?q=i.DEPTH24_STENCIL8:A===yn?q=i.DEPTH32F_STENCIL8:A===ys&&(q=i.DEPTH24_STENCIL8,De("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Gn||A===vs?q=i.DEPTH_COMPONENT24:A===yn?q=i.DEPTH_COMPONENT32F:A===ys&&(q=i.DEPTH_COMPONENT16),q}function S(F,A){return d(F)===!0||F.isFramebufferTexture&&F.minFilter!==Ot&&F.minFilter!==Et?Math.log2(Math.max(A.width,A.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?A.mipmaps.length:1}function w(F){let A=F.target;A.removeEventListener("dispose",w),E(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function _(F){let A=F.target;A.removeEventListener("dispose",_),T(A)}function E(F){let A=n.get(F);if(A.__webglInit===void 0)return;let q=F.source,K=p.get(q);if(K){let Q=K[A.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&C(F),Object.keys(K).length===0&&p.delete(q)}n.remove(F)}function C(F){let A=n.get(F);i.deleteTexture(A.__webglTexture);let q=F.source,K=p.get(q);delete K[A.__cacheKey],a.memory.textures--}function T(F){let A=n.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),n.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(A.__webglFramebuffer[K]))for(let Q=0;Q<A.__webglFramebuffer[K].length;Q++)i.deleteFramebuffer(A.__webglFramebuffer[K][Q]);else i.deleteFramebuffer(A.__webglFramebuffer[K]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[K])}else{if(Array.isArray(A.__webglFramebuffer))for(let K=0;K<A.__webglFramebuffer.length;K++)i.deleteFramebuffer(A.__webglFramebuffer[K]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let K=0;K<A.__webglColorRenderbuffer.length;K++)A.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[K]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let q=F.textures;for(let K=0,Q=q.length;K<Q;K++){let le=n.get(q[K]);le.__webglTexture&&(i.deleteTexture(le.__webglTexture),a.memory.textures--),n.remove(q[K])}n.remove(F)}let I=0;function L(){I=0}function P(){return I}function D(F){I=F}function k(){let F=I;return F>=r.maxTextures&&De("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+r.maxTextures),I+=1,F}function U(F){let A=[];return A.push(F.wrapS),A.push(F.wrapT),A.push(F.wrapR||0),A.push(F.magFilter),A.push(F.minFilter),A.push(F.anisotropy),A.push(F.internalFormat),A.push(F.format),A.push(F.type),A.push(F.generateMipmaps),A.push(F.premultiplyAlpha),A.push(F.flipY),A.push(F.unpackAlignment),A.push(F.colorSpace),A.join()}function z(F,A){let q=n.get(F);if(F.isVideoTexture&&G(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&q.__version!==F.version){let K=F.image;if(K===null)De("WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)De("WebGLRenderer: Texture marked for update but image is incomplete");else{$(q,F,A);return}}else F.isExternalTexture&&(q.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+A)}function V(F,A){let q=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&q.__version!==F.version){$(q,F,A);return}else F.isExternalTexture&&(q.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+A)}function Y(F,A){let q=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&q.__version!==F.version){$(q,F,A);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+A)}function J(F,A){let q=n.get(F);if(F.isCubeDepthTexture!==!0&&F.version>0&&q.__version!==F.version){re(q,F,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+A)}let ce={[Zn]:i.REPEAT,[Sn]:i.CLAMP_TO_EDGE,[ns]:i.MIRRORED_REPEAT},he={[Ot]:i.NEAREST,[ec]:i.NEAREST_MIPMAP_NEAREST,[Sr]:i.NEAREST_MIPMAP_LINEAR,[Et]:i.LINEAR,[_s]:i.LINEAR_MIPMAP_NEAREST,[_n]:i.LINEAR_MIPMAP_LINEAR},oe={[o0]:i.NEVER,[u0]:i.ALWAYS,[c0]:i.LESS,[Oc]:i.LEQUAL,[l0]:i.EQUAL,[kc]:i.GEQUAL,[h0]:i.GREATER,[f0]:i.NOTEQUAL};function ae(F,A){if(A.type===yn&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Et||A.magFilter===_s||A.magFilter===Sr||A.magFilter===_n||A.minFilter===Et||A.minFilter===_s||A.minFilter===Sr||A.minFilter===_n)&&De("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,ce[A.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,ce[A.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,ce[A.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,he[A.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,he[A.minFilter]),A.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,oe[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Ot||A.minFilter!==Sr&&A.minFilter!==_n||A.type===yn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(F,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function ve(F,A){let q=!1;F.__webglInit===void 0&&(F.__webglInit=!0,A.addEventListener("dispose",w));let K=A.source,Q=p.get(K);Q===void 0&&(Q={},p.set(K,Q));let le=U(A);if(le!==F.__cacheKey){Q[le]===void 0&&(Q[le]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,q=!0),Q[le].usedTimes++;let fe=Q[F.__cacheKey];fe!==void 0&&(Q[F.__cacheKey].usedTimes--,fe.usedTimes===0&&C(A)),F.__cacheKey=le,F.__webglTexture=Q[le].texture}return q}function O(F,A,q){return Math.floor(Math.floor(F/q)/A)}function W(F,A,q,K){let le=F.updateRanges;if(le.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,q,K,A.data);else{le.sort((Ne,be)=>Ne.start-be.start);let fe=0;for(let Ne=1;Ne<le.length;Ne++){let be=le[fe],de=le[Ne],Ue=be.start+be.count,ke=O(de.start,A.width,4),We=O(be.start,A.width,4);de.start<=Ue+1&&ke===We&&O(de.start+de.count-1,A.width,4)===ke?be.count=Math.max(be.count,de.start+de.count-be.start):(++fe,le[fe]=de)}le.length=fe+1;let ee=t.getParameter(i.UNPACK_ROW_LENGTH),ie=t.getParameter(i.UNPACK_SKIP_PIXELS),ue=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let Ne=0,be=le.length;Ne<be;Ne++){let de=le[Ne],Ue=Math.floor(de.start/4),ke=Math.ceil(de.count/4),We=Ue%A.width,H=Math.floor(Ue/A.width),pe=ke,ne=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,We),t.pixelStorei(i.UNPACK_SKIP_ROWS,H),t.texSubImage2D(i.TEXTURE_2D,0,We,H,pe,ne,q,K,A.data)}F.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ee),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,ue)}}function $(F,A,q){let K=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(K=i.TEXTURE_3D);let Q=ve(F,A),le=A.source;t.bindTexture(K,F.__webglTexture,i.TEXTURE0+q);let fe=n.get(le);if(le.version!==fe.__version||Q===!0){if(t.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let ne=Ye.getPrimaries(Ye.workingColorSpace),me=A.colorSpace===Ri?null:Ye.getPrimaries(A.colorSpace),we=A.colorSpace===Ri||ne===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,we)}t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let ie=m(A.image,!1,r.maxTextureSize);ie=Wt(A,ie);let ue=s.convert(A.format,A.colorSpace),Ne=s.convert(A.type),be=x(A.internalFormat,ue,Ne,A.normalized,A.colorSpace,A.isVideoTexture);ae(K,A);let de,Ue=A.mipmaps,ke=A.isVideoTexture!==!0,We=fe.__version===void 0||Q===!0,H=le.dataReady,pe=S(A,ie);if(A.isDepthTexture)be=v(A.format===Zi,A.type),We&&(ke?t.texStorage2D(i.TEXTURE_2D,1,be,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,be,ie.width,ie.height,0,ue,Ne,null));else if(A.isDataTexture)if(Ue.length>0){ke&&We&&t.texStorage2D(i.TEXTURE_2D,pe,be,Ue[0].width,Ue[0].height);for(let ne=0,me=Ue.length;ne<me;ne++)de=Ue[ne],ke?H&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,de.width,de.height,ue,Ne,de.data):t.texImage2D(i.TEXTURE_2D,ne,be,de.width,de.height,0,ue,Ne,de.data);A.generateMipmaps=!1}else ke?(We&&t.texStorage2D(i.TEXTURE_2D,pe,be,ie.width,ie.height),H&&W(A,ie,ue,Ne)):t.texImage2D(i.TEXTURE_2D,0,be,ie.width,ie.height,0,ue,Ne,ie.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ke&&We&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,be,Ue[0].width,Ue[0].height,ie.depth);for(let ne=0,me=Ue.length;ne<me;ne++)if(de=Ue[ne],A.format!==vn)if(ue!==null)if(ke){if(H)if(A.layerUpdates.size>0){let we=Hh(de.width,de.height,A.format,A.type);for(let se of A.layerUpdates){let Oe=de.data.subarray(se*we/de.data.BYTES_PER_ELEMENT,(se+1)*we/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,se,de.width,de.height,1,ue,Oe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,de.width,de.height,ie.depth,ue,de.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,be,de.width,de.height,ie.depth,0,de.data,0,0);else De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ke?H&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,de.width,de.height,ie.depth,ue,Ne,de.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,be,de.width,de.height,ie.depth,0,ue,Ne,de.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{ke&&We&&t.texStorage2D(i.TEXTURE_2D,pe,be,Ue[0].width,Ue[0].height);for(let ne=0,me=Ue.length;ne<me;ne++)de=Ue[ne],A.format!==vn?ue!==null?ke?H&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,de.width,de.height,ue,de.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,be,de.width,de.height,0,de.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ke?H&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,de.width,de.height,ue,Ne,de.data):t.texImage2D(i.TEXTURE_2D,ne,be,de.width,de.height,0,ue,Ne,de.data)}else if(A.isDataArrayTexture)if(ke){if(We&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,be,ie.width,ie.height,ie.depth),H)if(A.layerUpdates.size>0){let ne=Hh(ie.width,ie.height,A.format,A.type);for(let me of A.layerUpdates){let we=ie.data.subarray(me*ne/ie.data.BYTES_PER_ELEMENT,(me+1)*ne/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,me,ie.width,ie.height,1,ue,Ne,we)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,ue,Ne,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,be,ie.width,ie.height,ie.depth,0,ue,Ne,ie.data);else if(A.isData3DTexture)ke?(We&&t.texStorage3D(i.TEXTURE_3D,pe,be,ie.width,ie.height,ie.depth),H&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,ue,Ne,ie.data)):t.texImage3D(i.TEXTURE_3D,0,be,ie.width,ie.height,ie.depth,0,ue,Ne,ie.data);else if(A.isFramebufferTexture){if(We)if(ke)t.texStorage2D(i.TEXTURE_2D,pe,be,ie.width,ie.height);else{let ne=ie.width,me=ie.height;for(let we=0;we<pe;we++)t.texImage2D(i.TEXTURE_2D,we,be,ne,me,0,ue,Ne,null),ne>>=1,me>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in i){let ne=i.canvas;if(ne.hasAttribute("layoutsubtree")||ne.setAttribute("layoutsubtree","true"),ie.parentNode!==ne){ne.appendChild(ie),u.add(A),ne.onpaint=me=>{let we=me.changedElements;for(let se of u)we.includes(se.image)&&(se.needsUpdate=!0)},ne.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ie);else{let we=i.RGBA,se=i.RGBA,Oe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,we,se,Oe,ie)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ue.length>0){if(ke&&We){let ne=et(Ue[0]);t.texStorage2D(i.TEXTURE_2D,pe,be,ne.width,ne.height)}for(let ne=0,me=Ue.length;ne<me;ne++)de=Ue[ne],ke?H&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,ue,Ne,de):t.texImage2D(i.TEXTURE_2D,ne,be,ue,Ne,de);A.generateMipmaps=!1}else if(ke){if(We){let ne=et(ie);t.texStorage2D(i.TEXTURE_2D,pe,be,ne.width,ne.height)}H&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ue,Ne,ie)}else t.texImage2D(i.TEXTURE_2D,0,be,ue,Ne,ie);d(A)&&M(K),fe.__version=le.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function re(F,A,q){if(A.image.length!==6)return;let K=ve(F,A),Q=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+q);let le=n.get(Q);if(Q.version!==le.__version||K===!0){t.activeTexture(i.TEXTURE0+q);let fe=Ye.getPrimaries(Ye.workingColorSpace),ee=A.colorSpace===Ri?null:Ye.getPrimaries(A.colorSpace),ie=A.colorSpace===Ri||fe===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let ue=A.isCompressedTexture||A.image[0].isCompressedTexture,Ne=A.image[0]&&A.image[0].isDataTexture,be=[];for(let se=0;se<6;se++)!ue&&!Ne?be[se]=m(A.image[se],!0,r.maxCubemapSize):be[se]=Ne?A.image[se].image:A.image[se],be[se]=Wt(A,be[se]);let de=be[0],Ue=s.convert(A.format,A.colorSpace),ke=s.convert(A.type),We=x(A.internalFormat,Ue,ke,A.normalized,A.colorSpace),H=A.isVideoTexture!==!0,pe=le.__version===void 0||K===!0,ne=Q.dataReady,me=S(A,de);ae(i.TEXTURE_CUBE_MAP,A);let we;if(ue){H&&pe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,me,We,de.width,de.height);for(let se=0;se<6;se++){we=be[se].mipmaps;for(let Oe=0;Oe<we.length;Oe++){let Le=we[Oe];A.format!==vn?Ue!==null?H?ne&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Oe,0,0,Le.width,Le.height,Ue,Le.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Oe,We,Le.width,Le.height,0,Le.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Oe,0,0,Le.width,Le.height,Ue,ke,Le.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Oe,We,Le.width,Le.height,0,Ue,ke,Le.data)}}}else{if(we=A.mipmaps,H&&pe){we.length>0&&me++;let se=et(be[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,me,We,se.width,se.height)}for(let se=0;se<6;se++)if(Ne){H?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,be[se].width,be[se].height,Ue,ke,be[se].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,We,be[se].width,be[se].height,0,Ue,ke,be[se].data);for(let Oe=0;Oe<we.length;Oe++){let bt=we[Oe].image[se].image;H?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Oe+1,0,0,bt.width,bt.height,Ue,ke,bt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Oe+1,We,bt.width,bt.height,0,Ue,ke,bt.data)}}else{H?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Ue,ke,be[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,We,Ue,ke,be[se]);for(let Oe=0;Oe<we.length;Oe++){let Le=we[Oe];H?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Oe+1,0,0,Ue,ke,Le.image[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Oe+1,We,Ue,ke,Le.image[se])}}}d(A)&&M(i.TEXTURE_CUBE_MAP),le.__version=Q.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function te(F,A,q,K,Q,le){let fe=s.convert(q.format,q.colorSpace),ee=s.convert(q.type),ie=x(q.internalFormat,fe,ee,q.normalized,q.colorSpace),ue=n.get(A),Ne=n.get(q);if(Ne.__renderTarget=A,!ue.__hasExternalTextures){let be=Math.max(1,A.width>>le),de=Math.max(1,A.height>>le);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,le,ie,be,de,A.depth,0,fe,ee,null):t.texImage2D(Q,le,ie,be,de,0,fe,ee,null)}t.bindFramebuffer(i.FRAMEBUFFER,F),Lt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,Q,Ne.__webglTexture,0,wt(A)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,Q,Ne.__webglTexture,le),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ae(F,A,q){if(i.bindRenderbuffer(i.RENDERBUFFER,F),A.depthBuffer){let K=A.depthTexture,Q=K&&K.isDepthTexture?K.type:null,le=v(A.stencilBuffer,Q),fe=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Lt(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt(A),le,A.width,A.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt(A),le,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,le,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,F)}else{let K=A.textures;for(let Q=0;Q<K.length;Q++){let le=K[Q],fe=s.convert(le.format,le.colorSpace),ee=s.convert(le.type),ie=x(le.internalFormat,fe,ee,le.normalized,le.colorSpace);Lt(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt(A),ie,A.width,A.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt(A),ie,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ie,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function He(F,A,q){let K=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,F),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(A.depthTexture);if(Q.__renderTarget=A,(!Q.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),K){if(Q.__webglInit===void 0&&(Q.__webglInit=!0,A.depthTexture.addEventListener("dispose",w)),Q.__webglTexture===void 0){Q.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),ae(i.TEXTURE_CUBE_MAP,A.depthTexture);let ue=s.convert(A.depthTexture.format),Ne=s.convert(A.depthTexture.type),be;A.depthTexture.format===Qn?be=i.DEPTH_COMPONENT24:A.depthTexture.format===Zi&&(be=i.DEPTH24_STENCIL8);for(let de=0;de<6;de++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,be,A.width,A.height,0,ue,Ne,null)}}else z(A.depthTexture,0);let le=Q.__webglTexture,fe=wt(A),ee=K?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,ie=A.depthTexture.format===Zi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===Qn)Lt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,ee,le,0,fe):i.framebufferTexture2D(i.FRAMEBUFFER,ie,ee,le,0);else if(A.depthTexture.format===Zi)Lt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,ee,le,0,fe):i.framebufferTexture2D(i.FRAMEBUFFER,ie,ee,le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ge(F){let A=n.get(F),q=F.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==F.depthTexture){let K=F.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),K){let Q=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,K.removeEventListener("dispose",Q)};K.addEventListener("dispose",Q),A.__depthDisposeCallback=Q}A.__boundDepthTexture=K}if(F.depthTexture&&!A.__autoAllocateDepthBuffer)if(q)for(let K=0;K<6;K++)He(A.__webglFramebuffer[K],F,K);else{let K=F.texture.mipmaps;K&&K.length>0?He(A.__webglFramebuffer[0],F,0):He(A.__webglFramebuffer,F,0)}else if(q){A.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[K]),A.__webglDepthbuffer[K]===void 0)A.__webglDepthbuffer[K]=i.createRenderbuffer(),Ae(A.__webglDepthbuffer[K],F,!1);else{let Q=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=A.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,le)}}else{let K=F.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),Ae(A.__webglDepthbuffer,F,!1);else{let Q=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,le)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ee(F,A,q){let K=n.get(F);A!==void 0&&te(K.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&ge(F)}function je(F){let A=F.texture,q=n.get(F),K=n.get(A);F.addEventListener("dispose",_);let Q=F.textures,le=F.isWebGLCubeRenderTarget===!0,fe=Q.length>1;if(fe||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=A.version,a.memory.textures++),le){q.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(A.mipmaps&&A.mipmaps.length>0){q.__webglFramebuffer[ee]=[];for(let ie=0;ie<A.mipmaps.length;ie++)q.__webglFramebuffer[ee][ie]=i.createFramebuffer()}else q.__webglFramebuffer[ee]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){q.__webglFramebuffer=[];for(let ee=0;ee<A.mipmaps.length;ee++)q.__webglFramebuffer[ee]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(fe)for(let ee=0,ie=Q.length;ee<ie;ee++){let ue=n.get(Q[ee]);ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture(),a.memory.textures++)}if(F.samples>0&&Lt(F)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ee=0;ee<Q.length;ee++){let ie=Q[ee];q.__webglColorRenderbuffer[ee]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[ee]);let ue=s.convert(ie.format,ie.colorSpace),Ne=s.convert(ie.type),be=x(ie.internalFormat,ue,Ne,ie.normalized,ie.colorSpace,F.isXRRenderTarget===!0),de=wt(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,de,be,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,q.__webglColorRenderbuffer[ee])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),Ae(q.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(le){t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),ae(i.TEXTURE_CUBE_MAP,A);for(let ee=0;ee<6;ee++)if(A.mipmaps&&A.mipmaps.length>0)for(let ie=0;ie<A.mipmaps.length;ie++)te(q.__webglFramebuffer[ee][ie],F,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ie);else te(q.__webglFramebuffer[ee],F,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);d(A)&&M(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(fe){for(let ee=0,ie=Q.length;ee<ie;ee++){let ue=Q[ee],Ne=n.get(ue),be=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(be=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(be,Ne.__webglTexture),ae(be,ue),te(q.__webglFramebuffer,F,ue,i.COLOR_ATTACHMENT0+ee,be,0),d(ue)&&M(be)}t.unbindTexture()}else{let ee=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(ee=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,K.__webglTexture),ae(ee,A),A.mipmaps&&A.mipmaps.length>0)for(let ie=0;ie<A.mipmaps.length;ie++)te(q.__webglFramebuffer[ie],F,A,i.COLOR_ATTACHMENT0,ee,ie);else te(q.__webglFramebuffer,F,A,i.COLOR_ATTACHMENT0,ee,0);d(A)&&M(ee),t.unbindTexture()}F.depthBuffer&&ge(F)}function Be(F){let A=F.textures;for(let q=0,K=A.length;q<K;q++){let Q=A[q];if(d(Q)){let le=y(F),fe=n.get(Q).__webglTexture;t.bindTexture(le,fe),M(le),t.unbindTexture()}}}let Me=[],Rt=[];function Vt(F){if(F.samples>0){if(Lt(F)===!1){let A=F.textures,q=F.width,K=F.height,Q=i.COLOR_BUFFER_BIT,le=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=n.get(F),ee=A.length>1;if(ee)for(let ue=0;ue<A.length;ue++)t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer);let ie=F.texture.mipmaps;ie&&ie.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let ue=0;ue<A.length;ue++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),ee){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,fe.__webglColorRenderbuffer[ue]);let Ne=n.get(A[ue]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ne,0)}i.blitFramebuffer(0,0,q,K,0,0,q,K,Q,i.NEAREST),l===!0&&(Me.length=0,Rt.length=0,Me.push(i.COLOR_ATTACHMENT0+ue),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&(Me.push(le),Rt.push(le),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Rt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Me))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ee)for(let ue=0;ue<A.length;ue++){t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,fe.__webglColorRenderbuffer[ue]);let Ne=n.get(A[ue]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,Ne,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&l){let A=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function wt(F){return Math.min(r.maxSamples,F.samples)}function Lt(F){let A=n.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function G(F){let A=a.render.frame;h.get(F)!==A&&(h.set(F,A),F.update())}function Wt(F,A){let q=F.colorSpace,K=F.format,Q=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||q!==on&&q!==Ri&&(Ye.getTransfer(q)===ot?(K!==vn||Q!==mn)&&De("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",q)),A}function et(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=L,this.getTextureUnits=P,this.setTextureUnits=D,this.setTexture2D=z,this.setTexture2DArray=V,this.setTexture3D=Y,this.setTextureCube=J,this.rebindTextures=Ee,this.setupRenderTarget=je,this.updateRenderTargetMipmap=Be,this.updateMultisampleRenderTarget=Vt,this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=te,this.useMultisampledRTT=Lt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Uy(i,e){function t(n,r=Ri){let s,a=Ye.getTransfer(r);if(n===mn)return i.UNSIGNED_BYTE;if(n===nc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ic)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ih)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ph)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Rh)return i.BYTE;if(n===Ch)return i.SHORT;if(n===ys)return i.UNSIGNED_SHORT;if(n===tc)return i.INT;if(n===Gn)return i.UNSIGNED_INT;if(n===yn)return i.FLOAT;if(n===Hn)return i.HALF_FLOAT;if(n===Lh)return i.ALPHA;if(n===Fh)return i.RGB;if(n===vn)return i.RGBA;if(n===Qn)return i.DEPTH_COMPONENT;if(n===Zi)return i.DEPTH_STENCIL;if(n===Ms)return i.RED;if(n===rc)return i.RED_INTEGER;if(n===Qi)return i.RG;if(n===sc)return i.RG_INTEGER;if(n===ac)return i.RGBA_INTEGER;if(n===wa||n===Sa||n===Aa||n===Ea)if(a===ot)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===wa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Sa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Aa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ea)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===wa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Sa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Aa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ea)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===oc||n===cc||n===lc||n===hc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===oc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===cc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===lc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===hc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fc||n===uc||n===dc||n===pc||n===mc||n===Ta||n===gc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===fc||n===uc)return a===ot?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===dc)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===pc)return s.COMPRESSED_R11_EAC;if(n===mc)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Ta)return s.COMPRESSED_RG11_EAC;if(n===gc)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===bc||n===xc||n===_c||n===yc||n===vc||n===Mc||n===wc||n===Sc||n===Ac||n===Ec||n===Tc||n===Rc||n===Cc||n===Ic)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===bc)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xc)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_c)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===yc)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===vc)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Mc)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wc)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sc)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ac)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ec)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Tc)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Rc)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Cc)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ic)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Pc||n===Lc||n===Fc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Pc)return a===ot?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Lc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Dc||n===Nc||n===Ra||n===Uc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Dc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Nc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ra)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Uc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Oy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ky=`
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

}`,cf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ha(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new cn({vertexShader:Oy,fragmentShader:ky,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nt(new Mi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lf=class extends $n{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,g=null,b=typeof XRWebGLBinding<"u",m=new cf,d={},M=t.getContextAttributes(),y=null,x=null,v=[],S=[],w=new Ve,_=null,E=null,C=new At;C.viewport=new it;let T=new At;T.viewport=new it;let I=[C,T],L=new Yo,P=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let W=v[O];return W===void 0&&(W=new cs,v[O]=W),W.getTargetRaySpace()},this.getControllerGrip=function(O){let W=v[O];return W===void 0&&(W=new cs,v[O]=W),W.getGripSpace()},this.getHand=function(O){let W=v[O];return W===void 0&&(W=new cs,v[O]=W),W.getHandSpace()};function k(O){let W=S.indexOf(O.inputSource);if(W===-1)return;let $=v[W];$!==void 0&&($.update(O.inputSource,O.frame,c||a),$.dispatchEvent({type:O.type,data:O.inputSource}))}function U(){r.removeEventListener("select",k),r.removeEventListener("selectstart",k),r.removeEventListener("selectend",k),r.removeEventListener("squeeze",k),r.removeEventListener("squeezestart",k),r.removeEventListener("squeezeend",k),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",z);for(let O=0;O<v.length;O++){let W=S[O];W!==null&&(S[O]=null,v[O].disconnect(W))}P=null,D=null,m.reset();for(let O in d)delete d[O];if(e.setRenderTarget(y),p=null,f=null,u=null,r=null,x=null,ve.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(w.width,w.height,!1),E!==null){let O=E.camera;O.fov=E.fov,O.zoom=E.zoom,O.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){s=O,n.isPresenting===!0&&De("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){o=O,n.isPresenting===!0&&De("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(O){c=O},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&b&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(O){if(r=O,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",k),r.addEventListener("selectstart",k),r.addEventListener("selectend",k),r.addEventListener("squeeze",k),r.addEventListener("squeezestart",k),r.addEventListener("squeezeend",k),r.addEventListener("end",U),r.addEventListener("inputsourceschange",z),M.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(w),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let $=null,re=null,te=null;M.depth&&(te=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=M.stencil?Zi:Qn,re=M.stencil?vs:Gn);let Ae={colorFormat:t.RGBA8,depthFormat:te,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(Ae),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new Xt(f.textureWidth,f.textureHeight,{format:vn,type:mn,depthTexture:new ji(f.textureWidth,f.textureHeight,re,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let $={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,$),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Xt(p.framebufferWidth,p.framebufferHeight,{format:vn,type:mn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),ve.setContext(r),ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function z(O){for(let W=0;W<O.removed.length;W++){let $=O.removed[W],re=S.indexOf($);re>=0&&(S[re]=null,v[re].disconnect($))}for(let W=0;W<O.added.length;W++){let $=O.added[W],re=S.indexOf($);if(re===-1){for(let Ae=0;Ae<v.length;Ae++)if(Ae>=S.length){S.push($),re=Ae;break}else if(S[Ae]===null){S[Ae]=$,re=Ae;break}if(re===-1)break}let te=v[re];te&&te.connect($)}}let V=new N,Y=new N;function J(O,W,$){V.setFromMatrixPosition(W.matrixWorld),Y.setFromMatrixPosition($.matrixWorld);let re=V.distanceTo(Y),te=W.projectionMatrix.elements,Ae=$.projectionMatrix.elements,He=te[14]/(te[10]-1),ge=te[14]/(te[10]+1),Ee=(te[9]+1)/te[5],je=(te[9]-1)/te[5],Be=(te[8]-1)/te[0],Me=(Ae[8]+1)/Ae[0],Rt=He*Be,Vt=He*Me,wt=re/(-Be+Me),Lt=wt*-Be;if(W.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(Lt),O.translateZ(wt),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert(),te[10]===-1)O.projectionMatrix.copy(W.projectionMatrix),O.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{let G=He+wt,Wt=ge+wt,et=Rt-Lt,F=Vt+(re-Lt),A=Ee*ge/Wt*G,q=je*ge/Wt*G;O.projectionMatrix.makePerspective(et,F,A,q,G,Wt),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}}function ce(O,W){W===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(W.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(r===null)return;let W=O.near,$=O.far;m.texture!==null&&(m.depthNear>0&&(W=m.depthNear),m.depthFar>0&&($=m.depthFar)),L.near=T.near=C.near=W,L.far=T.far=C.far=$,(P!==L.near||D!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),P=L.near,D=L.far),L.layers.mask=O.layers.mask|6,C.layers.mask=L.layers.mask&-5,T.layers.mask=L.layers.mask&-3;let re=O.parent,te=L.cameras;ce(L,re);for(let Ae=0;Ae<te.length;Ae++)ce(te[Ae],re);te.length===2?J(L,C,T):L.projectionMatrix.copy(C.projectionMatrix),E===null&&O.isPerspectiveCamera&&(E={camera:O,fov:O.fov,zoom:O.zoom}),he(O,L,re)};function he(O,W,$){$===null?O.matrix.copy(W.matrixWorld):(O.matrix.copy($.matrixWorld),O.matrix.invert(),O.matrix.multiply(W.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(W.projectionMatrix),O.projectionMatrixInverse.copy(W.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=ur*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(O){l=O,f!==null&&(f.fixedFoveation=O),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=O)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(O){return d[O]};let oe=null;function ae(O,W){if(h=W.getViewerPose(c||a),g=W,h!==null){let $=h.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let re=!1;$.length!==L.cameras.length&&(L.cameras.length=0,re=!0);for(let ge=0;ge<$.length;ge++){let Ee=$[ge],je=null;if(p!==null)je=p.getViewport(Ee);else{let Me=u.getViewSubImage(f,Ee);je=Me.viewport,ge===0&&(e.setRenderTargetTextures(x,Me.colorTexture,Me.depthStencilTexture),e.setRenderTarget(x))}let Be=I[ge];Be===void 0&&(Be=new At,Be.layers.enable(ge),Be.viewport=new it,I[ge]=Be),Be.matrix.fromArray(Ee.transform.matrix),Be.matrix.decompose(Be.position,Be.quaternion,Be.scale),Be.projectionMatrix.fromArray(Ee.projectionMatrix),Be.projectionMatrixInverse.copy(Be.projectionMatrix).invert(),Be.viewport.set(je.x,je.y,je.width,je.height),ge===0&&(L.matrix.copy(Be.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),re===!0&&L.cameras.push(Be)}let te=r.enabledFeatures;if(te&&te.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&b){u=n.getBinding();let ge=u.getDepthInformation($[0]);ge&&ge.isValid&&ge.texture&&m.init(ge,r.renderState)}if(te&&te.includes("camera-access")&&b){e.state.unbindTexture(),u=n.getBinding();for(let ge=0;ge<$.length;ge++){let Ee=$[ge].camera;if(Ee){let je=d[Ee];je||(je=new ha,d[Ee]=je);let Be=u.getCameraImage(Ee);je.sourceTexture=Be}}}}for(let $=0;$<v.length;$++){let re=S[$],te=v[$];re!==null&&te!==void 0&&te.update(re,W,c||a)}oe&&oe(O,W),W.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:W}),g=null}let ve=new H0;ve.setAnimationLoop(ae),this.setAnimationLoop=function(O){oe=O},this.dispose=function(){}}},By=new Se,K0=new Ge;K0.set(-1,0,0,0,1,0,0,0,1);function zy(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Bh(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function r(m,d,M,y,x){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?s(m,d):d.isMeshLambertMaterial?(s(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(s(m,d),u(m,d)):d.isMeshPhongMaterial?(s(m,d),h(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(s(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,x)):d.isMeshMatcapMaterial?(s(m,d),g(m,d)):d.isMeshDepthMaterial?s(m,d):d.isMeshDistanceMaterial?(s(m,d),b(m,d)):d.isMeshNormalMaterial?s(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,M,y):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Ft&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Ft&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let M=e.get(d),y=M.envMap,x=M.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(By.makeRotationFromEuler(x)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(K0),m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,M,y){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*M,m.scale.value=y*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,M){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ft&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.retroreflectivity>0&&(m.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function b(m,d){let M=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Gy(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,v){let S=v.program;n.uniformBlockBinding(x,S)}function c(x,v){let S=r[x.id];S===void 0&&(m(x),S=h(x),r[x.id]=S,x.addEventListener("dispose",M));let w=v.program;n.updateUBOMapping(x,w);let _=e.render.frame;s[x.id]!==_&&(f(x),s[x.id]=_)}function h(x){let v=u();x.__bindingPointIndex=v;let S=i.createBuffer(),w=x.__size,_=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,w,_),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,S),S}function u(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return ze("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){let v=r[x.id],S=x.uniforms,w=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let _=0,E=S.length;_<E;_++){let C=S[_];if(Array.isArray(C))for(let T=0,I=C.length;T<I;T++)p(C[T],_,T,w);else p(C,_,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(x,v,S,w){if(b(x,v,S,w)===!0){let _=x.__offset,E=x.value;if(Array.isArray(E)){let C=0;for(let T=0;T<E.length;T++){let I=E[T],L=d(I);g(I,x.__data,C),typeof I!="number"&&typeof I!="boolean"&&!I.isMatrix3&&!ArrayBuffer.isView(I)&&(C+=L.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(E,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,x.__data)}}function g(x,v,S){typeof x=="number"||typeof x=="boolean"?v[0]=x:x.isMatrix3?(v[0]=x.elements[0],v[1]=x.elements[1],v[2]=x.elements[2],v[3]=0,v[4]=x.elements[3],v[5]=x.elements[4],v[6]=x.elements[5],v[7]=0,v[8]=x.elements[6],v[9]=x.elements[7],v[10]=x.elements[8],v[11]=0):ArrayBuffer.isView(x)?v.set(new x.constructor(x.buffer,x.byteOffset,v.length)):x.toArray(v,S)}function b(x,v,S,w){let _=x.value,E=v+"_"+S;if(w[E]===void 0)return typeof _=="number"||typeof _=="boolean"?w[E]=_:ArrayBuffer.isView(_)?w[E]=_.slice():w[E]=_.clone(),!0;{let C=w[E];if(typeof _=="number"||typeof _=="boolean"){if(C!==_)return w[E]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(C.equals(_)===!1)return C.copy(_),!0}}return!1}function m(x){let v=x.uniforms,S=0,w=16;for(let E=0,C=v.length;E<C;E++){let T=Array.isArray(v[E])?v[E]:[v[E]];for(let I=0,L=T.length;I<L;I++){let P=T[I],D=Array.isArray(P.value)?P.value:[P.value];for(let k=0,U=D.length;k<U;k++){let z=D[k],V=d(z),Y=S%w,J=Y%V.boundary,ce=Y+J;S+=J,ce!==0&&w-ce<V.storage&&(S+=w-ce),P.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=S,S+=V.storage}}}let _=S%w;return _>0&&(S+=w-_),x.__size=S,x.__cache={},this}function d(x){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=48,v.storage=48):x.isMatrix4?(v.boundary=64,v.storage=64):x.isTexture?De("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(v.boundary=16,v.storage=x.byteLength):De("WebGLRenderer: Unsupported uniform value type.",x),v}function M(x){let v=x.target;v.removeEventListener("dispose",M);let S=a.indexOf(v.__bindingPointIndex);a.splice(S,1),i.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function y(){for(let x in r)i.deleteBuffer(r[x]);a=[],r={},s={}}return{bind:l,update:c,dispose:y}}var Hy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ri=null;function Vy(){return ri===null&&(ri=new Xi(Hy,16,16,Qi,Hn),ri.name="DFG_LUT",ri.minFilter=Et,ri.magFilter=Et,ri.wrapS=Sn,ri.wrapT=Sn,ri.generateMipmaps=!1,ri.needsUpdate=!0),ri}var Hc=class{constructor(e={}){let{canvas:t=d0(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:p=mn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let b=p,m=new Set([ac,sc,rc]),d=new Set([mn,Gn,ys,vs,nc,ic]),M=new Uint32Array(4),y=new Int32Array(4),x=new N,v=null,S=null,w=[],_=[],E=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ln,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,T=!1,I=null,L=null,P=null,D=null;this._outputColorSpace=_t;let k=0,U=0,z=null,V=-1,Y=null,J=new it,ce=new it,he=null,oe=new Pe(0),ae=0,ve=t.width,O=t.height,W=1,$=null,re=null,te=new it(0,0,ve,O),Ae=new it(0,0,ve,O),He=!1,ge=new fs,Ee=!1,je=!1,Be=new Se,Me=new N,Rt=new it,Vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},wt=!1;function Lt(){return z===null?W:1}let G=n;function Wt(R,B){return t.getContext(R,B)}let et,F,A,q,K,Q,le,fe,ee,ie,ue,Ne,be,de,Ue,ke,We,H,pe,ne,me,we,se;try{let R={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",bt,!1),t.addEventListener("webglcontextrestored",st,!1),t.addEventListener("webglcontextcreationerror",Fn,!1),G===null){let B="webgl2";if(G=Wt(B,R),G===null)throw Wt(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Oe()}catch(R){throw t.removeEventListener("webglcontextlost",bt,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",Fn,!1),ze("WebGLRenderer: "+R.message),R}function Oe(){et=new Jx(G),et.init(),me=new Uy(G,et),F=new zx(G,et,e,me),A=new Dy(G,et),F.reversedDepthBuffer&&f&&A.buffers.depth.setReversed(!0),L=G.createFramebuffer(),P=G.createFramebuffer(),D=G.createFramebuffer(),q=new $x(G),K=new yy,Q=new Ny(G,et,A,K,F,me,q),le=new Yx(C),fe=new t1(G),we=new kx(G,fe),ee=new Zx(G,fe,q,we),ie=new t_(G,ee,fe,we,q),H=new e_(G,F,Q),Ue=new Gx(K),ue=new _y(C,le,et,F,we,Ue),Ne=new zy(C,K),be=new My,de=new Ry(et),We=new Ox(C,le,A,ie,g,l),ke=new Fy(C,ie,F),se=new Gy(G,q,F,A),pe=new Bx(G,et,q),ne=new Qx(G,et,q),q.programs=ue.programs,C.capabilities=F,C.extensions=et,C.properties=K,C.renderLists=be,C.shadowMap=ke,C.state=A,C.info=q}b!==mn&&(E=new i_(b,t.width,t.height,o,r,s));let Le=new lf(C,G);this.xr=Le,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let R=et.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=et.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(R){R!==void 0&&(W=R,this.setSize(ve,O,!1))},this.getSize=function(R){return R.set(ve,O)},this.setSize=function(R,B,Z=!0){if(Le.isPresenting){De("WebGLRenderer: Can't change size while VR device is presenting.");return}ve=R,O=B,t.width=Math.floor(R*W),t.height=Math.floor(B*W),Z===!0&&(t.style.width=R+"px",t.style.height=B+"px"),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,R,B)},this.getDrawingBufferSize=function(R){return R.set(ve*W,O*W).floor()},this.setDrawingBufferSize=function(R,B,Z){ve=R,O=B,W=Z,t.width=Math.floor(R*Z),t.height=Math.floor(B*Z),this.setViewport(0,0,R,B)},this.setEffects=function(R){if(b===mn){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let B=0;B<R.length;B++)if(R[B].isOutputPass===!0){De("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(J)},this.getViewport=function(R){return R.copy(te)},this.setViewport=function(R,B,Z,X){R.isVector4?te.set(R.x,R.y,R.z,R.w):te.set(R,B,Z,X),A.viewport(J.copy(te).multiplyScalar(W).round())},this.getScissor=function(R){return R.copy(Ae)},this.setScissor=function(R,B,Z,X){R.isVector4?Ae.set(R.x,R.y,R.z,R.w):Ae.set(R,B,Z,X),A.scissor(ce.copy(Ae).multiplyScalar(W).round())},this.getScissorTest=function(){return He},this.setScissorTest=function(R){A.setScissorTest(He=R)},this.setOpaqueSort=function(R){$=R},this.setTransparentSort=function(R){re=R},this.getClearColor=function(R){return R.copy(We.getClearColor())},this.setClearColor=function(){We.setClearColor(...arguments)},this.getClearAlpha=function(){return We.getClearAlpha()},this.setClearAlpha=function(){We.setClearAlpha(...arguments)},this.clear=function(R=!0,B=!0,Z=!0){let X=0;if(R){let j=!1;if(z!==null){let ye=z.texture.format;j=m.has(ye)}if(j){let ye=z.texture.type,Re=d.has(ye),_e=We.getClearColor(),Ce=We.getClearAlpha(),Fe=_e.r,Ke=_e.g,Qe=_e.b;Re?(M[0]=Fe,M[1]=Ke,M[2]=Qe,M[3]=Ce,G.clearBufferuiv(G.COLOR,0,M)):(y[0]=Fe,y[1]=Ke,y[2]=Qe,y[3]=Ce,G.clearBufferiv(G.COLOR,0,y))}else X|=G.COLOR_BUFFER_BIT}B&&(X|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(X|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&G.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),I=R},this.dispose=function(){t.removeEventListener("webglcontextlost",bt,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",Fn,!1),We.dispose(),be.dispose(),de.dispose(),K.dispose(),le.dispose(),ie.dispose(),we.dispose(),se.dispose(),ue.dispose(),Le.dispose(),Le.removeEventListener("sessionstart",ku),Le.removeEventListener("sessionend",Bu),rr.stop()};function bt(R){R.preventDefault(),na("WebGLRenderer: Context Lost."),T=!0}function st(){na("WebGLRenderer: Context Restored."),T=!1;let R=q.autoReset,B=ke.enabled,Z=ke.autoUpdate,X=ke.needsUpdate,j=ke.type;Oe(),q.autoReset=R,ke.enabled=B,ke.autoUpdate=Z,ke.needsUpdate=X,ke.type=j}function Fn(R){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function jn(R){let B=R.target;B.removeEventListener("dispose",jn),Vm(B)}function Vm(R){Wm(R),K.remove(R)}function Wm(R){let B=K.get(R).programs;B!==void 0&&(B.forEach(function(Z){ue.releaseProgram(Z)}),R.isShaderMaterial&&ue.releaseShaderCache(R))}this.renderBufferDirect=function(R,B,Z,X,j,ye){B===null&&(B=Vt);let Re=j.isMesh&&j.matrixWorld.determinantAffine()<0,_e=jm(R,B,Z,X,j);A.setMaterial(X,Re);let Ce=Z.index,Fe=1;if(X.wireframe===!0){if(Ce=ee.getWireframeAttribute(Z),Ce===void 0)return;Fe=2}let Ke=Z.drawRange,Qe=Z.attributes.position,Ie=Ke.start*Fe,at=(Ke.start+Ke.count)*Fe;ye!==null&&(Ie=Math.max(Ie,ye.start*Fe),at=Math.min(at,(ye.start+ye.count)*Fe)),Ce!==null?(Ie=Math.max(Ie,0),at=Math.min(at,Ce.count)):Qe!=null&&(Ie=Math.max(Ie,0),at=Math.min(at,Qe.count));let zt=at-Ie;if(zt<0||zt===1/0)return;we.setup(j,X,_e,Z,Ce);let St,mt=pe;if(Ce!==null&&(St=fe.get(Ce),mt=ne,mt.setIndex(St)),j.isMesh)X.wireframe===!0?(A.setLineWidth(X.wireframeLinewidth*Lt()),mt.setMode(G.LINES)):mt.setMode(G.TRIANGLES);else if(j.isLine){let Qt=X.linewidth;Qt===void 0&&(Qt=1),A.setLineWidth(Qt*Lt()),j.isLineSegments?mt.setMode(G.LINES):j.isLineLoop?mt.setMode(G.LINE_LOOP):mt.setMode(G.LINE_STRIP)}else j.isPoints?mt.setMode(G.POINTS):j.isSprite&&mt.setMode(G.TRIANGLES);if(j.isBatchedMesh)if(et.get("WEBGL_multi_draw"))mt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Qt=j._multiDrawStarts,Te=j._multiDrawCounts,rn=j._multiDrawCount,tt=Ce?fe.get(Ce).bytesPerElement:1,Mn=K.get(X).currentProgram.getUniforms();for(let Kn=0;Kn<rn;Kn++)Mn.setValue(G,"_gl_DrawID",Kn),mt.render(Qt[Kn]/tt,Te[Kn])}else if(j.isInstancedMesh)mt.renderInstances(Ie,zt,j.count);else if(Z.isInstancedBufferGeometry){let Qt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Te=Math.min(Z.instanceCount,Qt);mt.renderInstances(Ie,zt,Te)}else mt.render(Ie,zt)};function Ou(R,B,Z,X){I!==null&&R.isNodeMaterial&&I.setObject(X,R),Ee===!0&&Ue.setState(R,Z,!1),R.transparent===!0&&R.side===Zt&&R.forceSinglePass===!1?(R.side=Ft,R.needsUpdate=!0,Ja(R,B,X),R.side=Tn,R.needsUpdate=!0,Ja(R,B,X),R.side=Zt):Ja(R,B,X)}this.compile=function(R,B,Z=null){Z===null&&(Z=R),I!==null&&I.renderStart(R,B,Z),S=de.get(Z),S.init(B),_.push(S),Z.traverseVisible(function(j){j.isLight&&j.layers.test(B.layers)&&(S.pushLight(j),j.castShadow&&S.pushShadow(j))}),R!==Z&&R.traverseVisible(function(j){j.isLight&&j.layers.test(B.layers)&&(S.pushLight(j),j.castShadow&&S.pushShadow(j))}),S.setupLights(),I!==null&&I.updateLights(S.state.lightsArray),je=this.localClippingEnabled,Ee=Ue.init(this.clippingPlanes,je),Ee===!0&&Ue.setGlobalState(this.clippingPlanes,B),I!==null&&ke.render(S.state.shadowsArray,Z,B);let X=new Set;return R.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let ye=j.material;if(ye)if(Array.isArray(ye))for(let Re=0;Re<ye.length;Re++){let _e=ye[Re];Ou(_e,Z,B,j),X.add(_e)}else Ou(ye,Z,B,j),X.add(ye)}),S=_.pop(),I!==null&&I.renderEnd(),X},this.compileAsync=function(R,B,Z=null){let X=this.compile(R,B,Z);return new Promise(j=>{function ye(){if(X.forEach(function(Re){let Ce=K.get(Re).currentProgram;(Ce===void 0||Ce.isReady())&&X.delete(Re)}),X.size===0){j(R);return}setTimeout(ye,10)}et.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let Ll=null;function qm(R){Ll&&Ll(R)}function ku(){rr.stop()}function Bu(){rr.start()}let rr=new H0;rr.setAnimationLoop(qm),typeof self<"u"&&rr.setContext(self),this.setAnimationLoop=function(R){Ll=R,Le.setAnimationLoop(R),R===null?rr.stop():rr.start()},Le.addEventListener("sessionstart",ku),Le.addEventListener("sessionend",Bu),this.render=function(R,B){if(B!==void 0&&B.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;I!==null&&I.renderStart(R,B);let Z=Le.enabled===!0&&Le.isPresenting===!0,X=E!==null&&(z===null||Z)&&E.begin(C,z);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Le.enabled===!0&&Le.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(Le.cameraAutoUpdate===!0&&Le.updateCamera(B),B=Le.getCamera()),R.isScene===!0&&R.onBeforeRender(C,R,B,z),S=de.get(R,_.length),S.init(B),S.state.textureUnits=Q.getTextureUnits(),_.push(S),Be.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),ge.setFromProjectionMatrix(Be,Bn,B.reversedDepth),je=this.localClippingEnabled,Ee=Ue.init(this.clippingPlanes,je),v=be.get(R,w.length),v.init(),w.push(v),Le.enabled===!0&&Le.isPresenting===!0){let Re=C.xr.getDepthSensingMesh();Re!==null&&Fl(Re,B,-1/0,C.sortObjects)}Fl(R,B,0,C.sortObjects),v.finish(),I!==null&&I.updateLights(S.state.lightsArray),C.sortObjects===!0&&v.sort($,re),wt=Le.enabled===!1||Le.isPresenting===!1||Le.hasDepthSensing()===!1,wt&&We.addToRenderList(v,R),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Ee===!0&&Ue.beginShadows();let j=S.state.shadowsArray;if(ke.render(j,R,B),Ee===!0&&Ue.endShadows(),(X&&E.hasRenderPass())===!1){let Re=v.opaque,_e=v.transmissive;if(S.setupLights(),B.isArrayCamera){let Ce=B.cameras;if(_e.length>0)for(let Fe=0,Ke=Ce.length;Fe<Ke;Fe++){let Qe=Ce[Fe];Gu(Re,_e,R,Qe)}wt&&We.render(R);for(let Fe=0,Ke=Ce.length;Fe<Ke;Fe++){let Qe=Ce[Fe];zu(v,R,Qe,Qe.viewport)}}else _e.length>0&&Gu(Re,_e,R,B),wt&&We.render(R),zu(v,R,B)}z!==null&&U===0&&(Q.updateMultisampleRenderTarget(z),Q.updateRenderTargetMipmap(z)),X&&E.end(C),R.isScene===!0&&R.onAfterRender(C,R,B),we.resetDefaultState(),V=-1,Y=null,_.pop(),_.length>0?(S=_[_.length-1],Q.setTextureUnits(S.state.textureUnits),Ee===!0&&Ue.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,w.pop(),w.length>0?v=w[w.length-1]:v=null,I!==null&&I.renderEnd()};function Fl(R,B,Z,X){if(R.visible===!1)return;if(R.layers.test(B.layers)){if(R.isGroup)Z=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(B);else if(R.isLightProbeGrid)S.pushLightProbeGrid(R);else if(R.isLight)S.pushLight(R),R.castShadow&&S.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||R.intersectsFrustum(ge)){X&&Rt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Be);let Re=ie.update(R),_e=R.material;_e.visible&&v.push(R,Re,_e,Z,Rt.z,null,B)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||R.intersectsFrustum(ge))){let Re=ie.update(R),_e=R.material;if(X&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Rt.copy(R.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),Rt.copy(Re.boundingSphere.center)),Rt.applyMatrix4(R.matrixWorld).applyMatrix4(Be)),Array.isArray(_e)){let Ce=Re.groups;for(let Fe=0,Ke=Ce.length;Fe<Ke;Fe++){let Qe=Ce[Fe],Ie=_e[Qe.materialIndex];Ie&&Ie.visible&&v.push(R,Re,Ie,Z,Rt.z,Qe,B)}}else _e.visible&&v.push(R,Re,_e,Z,Rt.z,null,B)}}let ye=R.children;for(let Re=0,_e=ye.length;Re<_e;Re++)Fl(ye[Re],B,Z,X)}function zu(R,B,Z,X){let{opaque:j,transmissive:ye,transparent:Re}=R;S.setupLightsView(Z),Ee===!0&&Ue.setGlobalState(C.clippingPlanes,Z),X&&A.viewport(J.copy(X)),j.length>0&&Ya(j,B,Z),ye.length>0&&Ya(ye,B,Z),Re.length>0&&Ya(Re,B,Z),A.buffers.depth.setTest(!0),A.buffers.depth.setMask(!0),A.buffers.color.setMask(!0),A.setPolygonOffset(!1)}function Gu(R,B,Z,X){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[X.id]===void 0){let Ie=et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[X.id]=new Xt(1,1,{generateMipmaps:!0,type:Ie?Hn:mn,minFilter:_n,samples:Math.max(4,F.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ye.workingColorSpace})}let ye=S.state.transmissionRenderTarget[X.id],Re=X.viewport||J;ye.setSize(Re.z*C.transmissionResolutionScale,Re.w*C.transmissionResolutionScale);let _e=C.getRenderTarget(),Ce=C.getActiveCubeFace(),Fe=C.getActiveMipmapLevel();C.setRenderTarget(ye),C.getClearColor(oe),ae=C.getClearAlpha(),ae<1&&C.setClearColor(16777215,.5),C.clear(),wt&&We.render(Z);let Ke=C.toneMapping;C.toneMapping=ln;let Qe=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),S.setupLightsView(X),Ee===!0&&Ue.setGlobalState(C.clippingPlanes,X),Ya(R,Z,X),Q.updateMultisampleRenderTarget(ye),Q.updateRenderTargetMipmap(ye),et.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let at=0,zt=B.length;at<zt;at++){let St=B[at],{object:mt,geometry:Qt,material:Te,group:rn}=St;if(Te.side===Zt&&mt.layers.test(X.layers)){let tt=Te.side;Te.side=Ft,Te.needsUpdate=!0,Hu(mt,Z,X,Qt,Te,rn),Te.side=tt,Te.needsUpdate=!0,Ie=!0}}Ie===!0&&(Q.updateMultisampleRenderTarget(ye),Q.updateRenderTargetMipmap(ye))}C.setRenderTarget(_e,Ce,Fe),C.setClearColor(oe,ae),Qe!==void 0&&(X.viewport=Qe),C.toneMapping=Ke}function Ya(R,B,Z){let X=B.isScene===!0?B.overrideMaterial:null;for(let j=0,ye=R.length;j<ye;j++){let Re=R[j],{object:_e,geometry:Ce,group:Fe}=Re,Ke=Re.material;Ke.allowOverride===!0&&X!==null&&(Ke=X),_e.layers.test(Z.layers)&&Hu(_e,B,Z,Ce,Ke,Fe)}}function Hu(R,B,Z,X,j,ye){I!==null&&j.isNodeMaterial&&I.setObject(R,j),R.onBeforeRender(C,B,Z,X,j,ye),R.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),j.onBeforeRender(C,B,Z,X,R,ye),j.transparent===!0&&j.side===Zt&&j.forceSinglePass===!1?(j.side=Ft,j.needsUpdate=!0,C.renderBufferDirect(Z,B,X,j,R,ye),j.side=Tn,j.needsUpdate=!0,C.renderBufferDirect(Z,B,X,j,R,ye),j.side=Zt):C.renderBufferDirect(Z,B,X,j,R,ye),R.onAfterRender(C,B,Z,X,j,ye)}function Ja(R,B,Z){B.isScene!==!0&&(B=Vt);let X=K.get(R),j=S.state.lights,ye=S.state.shadowsArray,Re=j.state.version,_e=ue.getParameters(R,j.state,ye,B,Z,S.state.lightProbeGridArray),Ce=ue.getProgramCacheKey(_e),Fe=X.programs;X.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?B.environment:null,X.fog=B.fog;let Ke=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;X.envMap=le.get(R.envMap||X.environment,Ke),X.envMapRotation=X.environment!==null&&R.envMap===null?B.environmentRotation:R.envMapRotation,Fe===void 0&&(R.addEventListener("dispose",jn),Fe=new Map,X.programs=Fe);let Qe=Fe.get(Ce);if(Qe!==void 0){if(X.currentProgram===Qe&&X.lightsStateVersion===Re)return Wu(R,_e),Qe}else _e.uniforms=ue.getUniforms(R),I!==null&&R.isNodeMaterial&&I.build(R,Z,_e),R.onBeforeCompile(_e,C),Qe=ue.acquireProgram(_e,Ce),Fe.set(Ce,Qe),X.uniforms=_e.uniforms;let Ie=X.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ie.clippingPlanes=Ue.uniform),Wu(R,_e),X.needsLights=Ym(R),X.lightsStateVersion=Re,X.needsLights&&(Ie.ambientLightColor.value=j.state.ambient,Ie.lightProbe.value=j.state.probe,Ie.sunLights.value=j.state.sun,Ie.sunLightShadows.value=j.state.sunShadow,Ie.directionalLights.value=j.state.directional,Ie.directionalLightShadows.value=j.state.directionalShadow,Ie.spotLights.value=j.state.spot,Ie.spotLightShadows.value=j.state.spotShadow,Ie.rectAreaLights.value=j.state.rectArea,Ie.ltc_1.value=j.state.rectAreaLTC1,Ie.ltc_2.value=j.state.rectAreaLTC2,Ie.pointLights.value=j.state.point,Ie.pointLightShadows.value=j.state.pointShadow,Ie.hemisphereLights.value=j.state.hemi,Ie.sunShadowMatrix.value=j.state.sunShadowMatrix,Ie.sunShadowCascade.value=j.state.sunShadowCascade,Ie.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ie.spotLightMatrix.value=j.state.spotLightMatrix,Ie.spotLightMap.value=j.state.spotLightMap,Ie.pointShadowMatrix.value=j.state.pointShadowMatrix),X.lightProbeGrid=S.state.lightProbeGridArray.length>0,X.currentProgram=Qe,X.uniformsList=null,Qe}function Vu(R){if(R.uniformsList===null){let B=R.currentProgram.getUniforms();R.uniformsList=Ts.seqWithValue(B.seq,R.uniforms)}return R.uniformsList}function Wu(R,B){let Z=K.get(R);Z.outputColorSpace=B.outputColorSpace,Z.batching=B.batching,Z.batchingColor=B.batchingColor,Z.instancing=B.instancing,Z.instancingColor=B.instancingColor,Z.instancingMorph=B.instancingMorph,Z.skinning=B.skinning,Z.morphTargets=B.morphTargets,Z.morphNormals=B.morphNormals,Z.morphColors=B.morphColors,Z.morphTargetsCount=B.morphTargetsCount,Z.numClippingPlanes=B.numClippingPlanes,Z.numIntersection=B.numClipIntersection,Z.vertexAlphas=B.vertexAlphas,Z.vertexTangents=B.vertexTangents,Z.toneMapping=B.toneMapping}function Xm(R,B){if(R.length===0)return null;if(R.length===1)return R[0].texture!==null?R[0]:null;x.setFromMatrixPosition(B.matrixWorld);for(let Z=0,X=R.length;Z<X;Z++){let j=R[Z];if(j.texture!==null&&j.boundingBox.containsPoint(x))return j}return null}function jm(R,B,Z,X,j){B.isScene!==!0&&(B=Vt),Q.resetTextureUnits();let ye=B.fog,Re=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?B.environment:null,_e=z===null?C.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Ye.workingColorSpace,Ce=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Fe=le.get(X.envMap||Re,Ce),Ke=X.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Qe=!!Z.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ie=!!Z.morphAttributes.position,at=!!Z.morphAttributes.normal,zt=!!Z.morphAttributes.color,St=ln;X.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(St=C.toneMapping);let mt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Qt=mt!==void 0?mt.length:0,Te=K.get(X),rn=S.state.lights;if(Ee===!0&&(je===!0||R!==Y)){let xt=R===Y&&X.id===V;Ue.setState(X,R,xt)}let tt=!1;X.version===Te.__version?(Te.needsLights&&Te.lightsStateVersion!==rn.state.version||Te.outputColorSpace!==_e||j.isBatchedMesh&&Te.batching===!1||!j.isBatchedMesh&&Te.batching===!0||j.isBatchedMesh&&Te.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Te.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Te.instancing===!1||!j.isInstancedMesh&&Te.instancing===!0||j.isSkinnedMesh&&Te.skinning===!1||!j.isSkinnedMesh&&Te.skinning===!0||j.isInstancedMesh&&Te.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Te.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Te.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Te.instancingMorph===!1&&j.morphTexture!==null||Te.envMap!==Fe||X.fog===!0&&Te.fog!==ye||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==Ue.numPlanes||Te.numIntersection!==Ue.numIntersection)||Te.vertexAlphas!==Ke||Te.vertexTangents!==Qe||Te.morphTargets!==Ie||Te.morphNormals!==at||Te.morphColors!==zt||Te.toneMapping!==St||Te.morphTargetsCount!==Qt||!!Te.lightProbeGrid!=S.state.lightProbeGridArray.length>0)&&(tt=!0):(tt=!0,Te.__version=X.version);let Mn=Te.currentProgram;tt===!0&&(Mn=Ja(X,B,j),I&&X.isNodeMaterial&&I.onUpdateProgram(X,Mn,Te));let Kn=!1,Fi=!1,kr=!1,ft=Mn.getUniforms(),Ut=Te.uniforms;if(A.useProgram(Mn.program)&&(Kn=!0,Fi=!0,kr=!0),X.id!==V&&(V=X.id,Fi=!0),Te.needsLights){let xt=Xm(S.state.lightProbeGridArray,j);Te.lightProbeGrid!==xt&&(Te.lightProbeGrid=xt,Fi=!0)}if(Kn||Y!==R){A.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),ft.setValue(G,"projectionMatrix",R.projectionMatrix),ft.setValue(G,"viewMatrix",R.matrixWorldInverse);let Ni=ft.map.cameraPosition;Ni!==void 0&&Ni.setValue(G,Me.setFromMatrixPosition(R.matrixWorld)),F.logarithmicDepthBuffer&&ft.setValue(G,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ft.setValue(G,"isOrthographic",R.isOrthographicCamera===!0),Y!==R&&(Y=R,Fi=!0,kr=!0)}if(Te.needsLights&&(rn.state.sunShadowMap.length>0&&ft.setValue(G,"sunShadowMap",rn.state.sunShadowMap,Q),rn.state.directionalShadowMap.length>0&&ft.setValue(G,"directionalShadowMap",rn.state.directionalShadowMap,Q),rn.state.spotShadowMap.length>0&&ft.setValue(G,"spotShadowMap",rn.state.spotShadowMap,Q),rn.state.pointShadowMap.length>0&&ft.setValue(G,"pointShadowMap",rn.state.pointShadowMap,Q)),j.isSkinnedMesh){ft.setOptional(G,j,"bindMatrix"),ft.setOptional(G,j,"bindMatrixInverse");let xt=j.skeleton;xt&&(xt.boneTexture===null&&xt.computeBoneTexture(),ft.setValue(G,"boneTexture",xt.boneTexture,Q))}j.isBatchedMesh&&(ft.setOptional(G,j,"batchingTexture"),ft.setValue(G,"batchingTexture",j._matricesTexture,Q),ft.setOptional(G,j,"batchingIdTexture"),ft.setValue(G,"batchingIdTexture",j._indirectTexture,Q),ft.setOptional(G,j,"batchingColorTexture"),j._colorsTexture!==null&&ft.setValue(G,"batchingColorTexture",j._colorsTexture,Q));let Di=Z.morphAttributes;if((Di.position!==void 0||Di.normal!==void 0||Di.color!==void 0)&&H.update(j,Z,Mn),(Fi||Te.receiveShadow!==j.receiveShadow)&&(Te.receiveShadow=j.receiveShadow,ft.setValue(G,"receiveShadow",j.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&B.environment!==null&&(Ut.envMapIntensity.value=B.environmentIntensity),Ut.dfgLUT!==void 0&&(Ut.dfgLUT.value=Vy()),Fi){if(ft.setValue(G,"toneMappingExposure",C.toneMappingExposure),Te.needsLights&&Km(Ut,kr),ye&&X.fog===!0&&Ne.refreshFogUniforms(Ut,ye),Ne.refreshMaterialUniforms(Ut,X,W,O,S.state.transmissionRenderTarget[R.id]),Te.needsLights&&Te.lightProbeGrid){let xt=Te.lightProbeGrid;Ut.probesSH.value=xt.texture,Ut.probesMin.value.copy(xt.boundingBox.min),Ut.probesMax.value.copy(xt.boundingBox.max),Ut.probesResolution.value.copy(xt.resolution)}Ts.upload(G,Vu(Te),Ut,Q)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Ts.upload(G,Vu(Te),Ut,Q),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ft.setValue(G,"center",j.center),ft.setValue(G,"modelViewMatrix",j.modelViewMatrix),ft.setValue(G,"normalMatrix",j.normalMatrix),ft.setValue(G,"modelMatrix",j.matrixWorld),X.uniformsGroups!==void 0){let xt=X.uniformsGroups;for(let Ni=0,Br=xt.length;Ni<Br;Ni++){let Xu=xt[Ni];se.update(Xu,Mn),se.bind(Xu,Mn)}}return Mn}function Km(R,B){R.ambientLightColor.needsUpdate=B,R.lightProbe.needsUpdate=B,R.sunLights.needsUpdate=B,R.sunLightShadows.needsUpdate=B,R.directionalLights.needsUpdate=B,R.directionalLightShadows.needsUpdate=B,R.pointLights.needsUpdate=B,R.pointLightShadows.needsUpdate=B,R.spotLights.needsUpdate=B,R.spotLightShadows.needsUpdate=B,R.rectAreaLights.needsUpdate=B,R.hemisphereLights.needsUpdate=B}function Ym(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(R,B,Z){let X=K.get(R);X.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),K.get(R.texture).__webglTexture=B,K.get(R.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Z,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,B){let Z=K.get(R);Z.__webglFramebuffer=B,Z.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(R,B=0,Z=0){z=R,k=B,U=Z;let X=null,j=!1,ye=!1;if(R){let _e=K.get(R);if(_e.__useDefaultFramebuffer!==void 0){A.bindFramebuffer(G.FRAMEBUFFER,_e.__webglFramebuffer),J.copy(R.viewport),ce.copy(R.scissor),he=R.scissorTest,A.viewport(J),A.scissor(ce),A.setScissorTest(he),V=-1;return}else if(_e.__webglFramebuffer===void 0)Q.setupRenderTarget(R);else if(_e.__hasExternalTextures)Q.rebindTextures(R,K.get(R.texture).__webglTexture,K.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Ke=R.depthTexture;if(_e.__boundDepthTexture!==Ke){if(Ke!==null&&K.has(Ke)&&(R.width!==Ke.image.width||R.height!==Ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Q.setupDepthRenderbuffer(R)}}let Ce=R.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(ye=!0);let Fe=K.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Fe[B])?X=Fe[B][Z]:X=Fe[B],j=!0):R.samples>0&&Q.useMultisampledRTT(R)===!1?X=K.get(R).__webglMultisampledFramebuffer:Array.isArray(Fe)?X=Fe[Z]:X=Fe,J.copy(R.viewport),ce.copy(R.scissor),he=R.scissorTest}else J.copy(te).multiplyScalar(W).floor(),ce.copy(Ae).multiplyScalar(W).floor(),he=He;if(Z!==0&&(X=L),A.bindFramebuffer(G.FRAMEBUFFER,X)&&A.drawBuffers(R,X),A.viewport(J),A.scissor(ce),A.setScissorTest(he),j){let _e=K.get(R.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+B,_e.__webglTexture,Z)}else if(ye){let _e=B;for(let Ce=0;Ce<R.textures.length;Ce++){let Fe=K.get(R.textures[Ce]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Ce,Fe.__webglTexture,Z,_e)}}else if(R!==null&&Z!==0){let _e=K.get(R.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,_e.__webglTexture,Z)}V=-1};function qu(R){let B=K.get(R);return(B.__readFormat!==R.format||B.__readType!==R.type)&&(B.__readFormat=R.format,B.__readType=R.type,B.__formatReadable=F.textureFormatReadable(R.format),B.__typeReadable=F.textureTypeReadable(R.type)),B}this.readRenderTargetPixels=function(R,B,Z,X,j,ye,Re,_e=0){if(!(R&&R.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=K.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Re!==void 0&&(Ce=Ce[Re]),Ce){A.bindFramebuffer(G.FRAMEBUFFER,Ce);try{let Fe=R.textures[_e],Ke=Fe.format,Qe=Fe.type;R.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+_e);let Ie=qu(Fe);if(Ie.__formatReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ie.__typeReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=R.width-X&&Z>=0&&Z<=R.height-j&&G.readPixels(B,Z,X,j,me.convert(Ke),me.convert(Qe),ye)}finally{let Fe=z!==null?K.get(z).__webglFramebuffer:null;A.bindFramebuffer(G.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(R,B,Z,X,j,ye,Re,_e=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=K.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Re!==void 0&&(Ce=Ce[Re]),Ce)if(B>=0&&B<=R.width-X&&Z>=0&&Z<=R.height-j){A.bindFramebuffer(G.FRAMEBUFFER,Ce);let Fe=R.textures[_e],Ke=Fe.format,Qe=Fe.type;R.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+_e);let Ie=qu(Fe);if(Ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let at=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,at),G.bufferData(G.PIXEL_PACK_BUFFER,ye.byteLength,G.STREAM_READ),G.readPixels(B,Z,X,j,me.convert(Ke),me.convert(Qe),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let zt=z!==null?K.get(z).__webglFramebuffer:null;A.bindFramebuffer(G.FRAMEBUFFER,zt);let St=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await m0(G,St,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,at),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,ye),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(at),G.deleteSync(St),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,B=null,Z=0){let X=Math.pow(2,-Z),j=Math.floor(R.image.width*X),ye=Math.floor(R.image.height*X),Re=B!==null?B.x:0,_e=B!==null?B.y:0;Q.setTexture2D(R,0),G.copyTexSubImage2D(G.TEXTURE_2D,Z,0,0,Re,_e,j,ye),A.unbindTexture()},this.copyTextureToTexture=function(R,B,Z=null,X=null,j=0,ye=0){let Re,_e,Ce,Fe,Ke,Qe,Ie,at,zt,St=R.isCompressedTexture?R.mipmaps[ye]:R.image;if(Z!==null)Re=Z.max.x-Z.min.x,_e=Z.max.y-Z.min.y,Ce=Z.isBox3?Z.max.z-Z.min.z:1,Fe=Z.min.x,Ke=Z.min.y,Qe=Z.isBox3?Z.min.z:0;else{let Ut=Math.pow(2,-j);Re=Math.floor(St.width*Ut),_e=Math.floor(St.height*Ut),R.isDataArrayTexture?Ce=St.depth:R.isData3DTexture?Ce=Math.floor(St.depth*Ut):Ce=1,Fe=0,Ke=0,Qe=0}X!==null?(Ie=X.x,at=X.y,zt=X.z):(Ie=0,at=0,zt=0);let mt=me.convert(B.format),Qt=me.convert(B.type),Te;B.isData3DTexture?(Q.setTexture3D(B,0),Te=G.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Q.setTexture2DArray(B,0),Te=G.TEXTURE_2D_ARRAY):(Q.setTexture2D(B,0),Te=G.TEXTURE_2D),A.activeTexture(G.TEXTURE0),A.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,B.flipY),A.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),A.pixelStorei(G.UNPACK_ALIGNMENT,B.unpackAlignment);let rn=A.getParameter(G.UNPACK_ROW_LENGTH),tt=A.getParameter(G.UNPACK_IMAGE_HEIGHT),Mn=A.getParameter(G.UNPACK_SKIP_PIXELS),Kn=A.getParameter(G.UNPACK_SKIP_ROWS),Fi=A.getParameter(G.UNPACK_SKIP_IMAGES);A.pixelStorei(G.UNPACK_ROW_LENGTH,St.width),A.pixelStorei(G.UNPACK_IMAGE_HEIGHT,St.height),A.pixelStorei(G.UNPACK_SKIP_PIXELS,Fe),A.pixelStorei(G.UNPACK_SKIP_ROWS,Ke),A.pixelStorei(G.UNPACK_SKIP_IMAGES,Qe);let kr=R.isDataArrayTexture||R.isData3DTexture,ft=B.isDataArrayTexture||B.isData3DTexture;if(R.isDepthTexture){let Ut=K.get(R),Di=K.get(B),xt=K.get(Ut.__renderTarget),Ni=K.get(Di.__renderTarget);A.bindFramebuffer(G.READ_FRAMEBUFFER,xt.__webglFramebuffer),A.bindFramebuffer(G.DRAW_FRAMEBUFFER,Ni.__webglFramebuffer);for(let Br=0;Br<Ce;Br++)kr&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,K.get(R).__webglTexture,j,Qe+Br),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,K.get(B).__webglTexture,ye,zt+Br)),G.blitFramebuffer(Fe,Ke,Re,_e,Ie,at,Re,_e,G.DEPTH_BUFFER_BIT,G.NEAREST);A.bindFramebuffer(G.READ_FRAMEBUFFER,null),A.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(j!==0||R.isRenderTargetTexture||K.has(R)){let Ut=K.get(R),Di=K.get(B);A.bindFramebuffer(G.READ_FRAMEBUFFER,P),A.bindFramebuffer(G.DRAW_FRAMEBUFFER,D);for(let xt=0;xt<Ce;xt++)kr?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ut.__webglTexture,j,Qe+xt):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ut.__webglTexture,j),ft?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Di.__webglTexture,ye,zt+xt):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Di.__webglTexture,ye),j!==0?G.blitFramebuffer(Fe,Ke,Re,_e,Ie,at,Re,_e,G.COLOR_BUFFER_BIT,G.NEAREST):ft?G.copyTexSubImage3D(Te,ye,Ie,at,zt+xt,Fe,Ke,Re,_e):G.copyTexSubImage2D(Te,ye,Ie,at,Fe,Ke,Re,_e);A.bindFramebuffer(G.READ_FRAMEBUFFER,null),A.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else ft?R.isDataTexture||R.isData3DTexture?G.texSubImage3D(Te,ye,Ie,at,zt,Re,_e,Ce,mt,Qt,St.data):B.isCompressedArrayTexture?G.compressedTexSubImage3D(Te,ye,Ie,at,zt,Re,_e,Ce,mt,St.data):G.texSubImage3D(Te,ye,Ie,at,zt,Re,_e,Ce,mt,Qt,St):R.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,ye,Ie,at,Re,_e,mt,Qt,St.data):R.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,ye,Ie,at,St.width,St.height,mt,St.data):G.texSubImage2D(G.TEXTURE_2D,ye,Ie,at,Re,_e,mt,Qt,St);A.pixelStorei(G.UNPACK_ROW_LENGTH,rn),A.pixelStorei(G.UNPACK_IMAGE_HEIGHT,tt),A.pixelStorei(G.UNPACK_SKIP_PIXELS,Mn),A.pixelStorei(G.UNPACK_SKIP_ROWS,Kn),A.pixelStorei(G.UNPACK_SKIP_IMAGES,Fi),ye===0&&B.generateMipmaps&&G.generateMipmap(Te),A.unbindTexture()},this.initRenderTarget=function(R){K.get(R).__webglFramebuffer===void 0&&Q.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Q.setTextureCube(R,0):R.isData3DTexture?Q.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Q.setTexture2DArray(R,0):Q.setTexture2D(R,0),A.unbindTexture()},this.resetState=function(){k=0,U=0,z=null,A.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ye._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ye._getUnpackColorSpace()}};function hf(i,e){if(e===Dh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===ws||e===Ca){let t=i.getIndex();if(t===null){let s=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)s.push(o);i.setIndex(s),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===ws)for(let s=1;s<=n;s++)r.push(t.getX(0)),r.push(t.getX(s)),r.push(t.getX(s+1));else for(let s=0;s<n;s++)s%2===0?(r.push(t.getX(s)),r.push(t.getX(s+1)),r.push(t.getX(s+2))):(r.push(t.getX(s+2)),r.push(t.getX(s+1)),r.push(t.getX(s)));return r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(r),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function qc(i){let e=new Map,t=new Map,n=i.clone();return Y0(i,n,function(r,s){e.set(s,r),t.set(r,s)}),n.traverse(function(r){if(!r.isSkinnedMesh)return;let s=r,a=e.get(r),o=a.skeleton.bones;s.skeleton=a.skeleton.clone(),s.bindMatrix.copy(a.bindMatrix),s.skeleton.bones=o.map(function(l){return t.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),n}function Y0(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Y0(i.children[n],e.children[n],t)}var Xc=class extends ti{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new bf(t)}),this.register(function(t){return new xf(t)}),this.register(function(t){return new Tf(t)}),this.register(function(t){return new Rf(t)}),this.register(function(t){return new Cf(t)}),this.register(function(t){return new yf(t)}),this.register(function(t){return new vf(t)}),this.register(function(t){return new Mf(t)}),this.register(function(t){return new wf(t)}),this.register(function(t){return new gf(t)}),this.register(function(t){return new Sf(t)}),this.register(function(t){return new _f(t)}),this.register(function(t){return new Ef(t)}),this.register(function(t){return new Af(t)}),this.register(function(t){return new pf(t)}),this.register(function(t){return new jc(t,Ze.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new jc(t,Ze.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new If(t)})}load(e,t,n,r){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=Ti.extractUrlBase(e);a=Ti.resolveURL(c,this.path)}else a=Ti.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){r?r(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new ms(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,a,function(h){t(h),s.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let s,a={},o={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===ep){try{a[Ze.KHR_BINARY_GLTF]=new Pf(e)}catch(u){r&&r(u);return}s=JSON.parse(a[Ze.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new kf(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let u=s.extensionsUsed[h],f=s.extensionsRequired||[];switch(u){case Ze.KHR_MATERIALS_UNLIT:a[u]=new mf;break;case Ze.KHR_DRACO_MESH_COMPRESSION:a[u]=new Lf(s,this.dracoLoader);break;case Ze.KHR_TEXTURE_TRANSFORM:a[u]=new Ff;break;case Ze.KHR_MESH_QUANTIZATION:a[u]=new Df;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,s){n.parse(e,t,r,s)})}};function Wy(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function kt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Ze={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},pf=class{constructor(e){this.parser=e,this.name=Ze.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,h=new Pe(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],on);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new ni(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new _r(h),c.distance=u;break;case"spot":c=new ba(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),ai(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),r=Promise.resolve(c),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},mf=class{constructor(){this.name=Ze.KHR_MATERIALS_UNLIT}getMaterialType(){return Jt}extendParams(e,t,n){let r=[];e.color=new Pe(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],on),e.opacity=a[3]}s.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",s.baseColorTexture,_t))}return Promise.all(r)}},gf=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=kt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},bf=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return kt(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let s=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ve(s,s)}return Promise.all(r)}},xf=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_DISPERSION}getMaterialType(e){return kt(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=kt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},_f=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return kt(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(r)}},yf=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_SHEEN}getMaterialType(e){return kt(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new Pe(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let s=n.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],on)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,_t)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(r)}},vf=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return kt(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(r)}},Mf=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_VOLUME}getMaterialType(e){return kt(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let s=n.attenuationColor||[1,1,1];return t.attenuationColor=new Pe().setRGB(s[0],s[1],s[2],on),Promise.all(r)}},wf=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_IOR}getMaterialType(e){return kt(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=kt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Sf=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_SPECULAR}getMaterialType(e){return kt(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let s=n.specularColorFactor||[1,1,1];return t.specularColor=new Pe().setRGB(s[0],s[1],s[2],on),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,_t)),Promise.all(r)}},Af=class{constructor(e){this.parser=e,this.name=Ze.EXT_MATERIALS_BUMP}getMaterialType(e){return kt(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(r)}},Ef=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return kt(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(r)}},Tf=class{constructor(e){this.parser=e,this.name=Ze.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},Rf=class{constructor(e){this.parser=e,this.name=Ze.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=r.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Cf=class{constructor(e){this.parser=e,this.name=Ze.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=r.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},jc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let l=r.byteOffset||0,c=r.byteLength||0,h=r.count,u=r.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,r.mode,r.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(p),h,u,f,r.mode,r.filter),p})})}else return null}},If=class{constructor(e){this.name=Ze.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let c of r.primitives)if(c.mode!==Rn.TRIANGLES&&c.mode!==Rn.TRIANGLE_STRIP&&c.mode!==Rn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,p=[];for(let g of u){let b=new Se,m=new N,d=new ut,M=new N(1,1,1),y=new pr(g.geometry,g.material,f);for(let v=0;v<f;v++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&d.fromBufferAttribute(l.ROTATION,v),l.SCALE&&M.fromBufferAttribute(l.SCALE,v),y.setMatrixAt(v,b.compose(m,d,M));let x=null;for(let v in l)if(v==="_COLOR_0"){let S=l[v];y.instanceColor=new vi(S.array,S.itemSize,S.normalized)}else if(v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"){if(x===null){let w=y.geometry;x=new vt,x.name=w.name;for(let _ in w.attributes)x.setAttribute(_,w.attributes[_]);for(let _ in w.morphAttributes)x.morphAttributes[_]=w.morphAttributes[_];w.index!==null&&x.setIndex(w.index),x.morphTargetsRelative=w.morphTargetsRelative;for(let _ of w.groups)x.addGroup(_.start,_.count,_.materialIndex);w.boundingBox!==null&&(x.boundingBox=w.boundingBox.clone()),w.boundingSphere!==null&&(x.boundingSphere=w.boundingSphere.clone()),x.drawRange.start=w.drawRange.start,x.drawRange.count=w.drawRange.count,x.userData=Object.assign({},w.userData),y.geometry=x}let S=l[v];x.setAttribute(v,new vi(S.array,S.itemSize,S.normalized))}yt.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),p.push(y)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},ep="glTF",Fa=12,J0={JSON:1313821514,BIN:5130562},Pf=class{constructor(e){this.name=Ze.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Fa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ep)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-Fa,s=new DataView(e,Fa),a=0;for(;a<r;){let o=s.getUint32(a,!0);a+=4;let l=s.getUint32(a,!0);if(a+=4,l===J0.JSON){let c=new Uint8Array(e,Fa+a,o);this.content=n.decode(c)}else if(l===J0.BIN){let c=Fa+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Lf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ze.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=Uf[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Uf[h]||h.toLowerCase();if(a[h]!==void 0){let f=n.accessors[e.attributes[h]],p=Cs[f.componentType];c[u]=p.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,f){r.decodeDracoFile(h,function(p){for(let g in p.attributes){let b=p.attributes[g],m=l[g];m!==void 0&&(b.normalized=m)}u(p)},o,c,on,f)})})}},Ff=class{constructor(){this.name=Ze.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),r=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*r,e.offset.x,-e.repeat.x*r,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Df=class{constructor(){this.name=Ze.KHR_MESH_QUANTIZATION}},Kc=class extends ei{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let a=0;a!==r;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=r-t,u=(n-t)/h,f=u*u,p=f*u,g=e*c,b=g-c,m=-2*p+3*f,d=p-f,M=1-m,y=d-f+u;for(let x=0;x!==o;x++){let v=a[b+x+o],S=a[b+x+l]*h,w=a[g+x+o],_=a[g+x]*h;s[x]=M*v+y*S+m*w+d*_}return s}},qy=new ut,Nf=class extends Kc{interpolate_(e,t,n,r){let s=super.interpolate_(e,t,n,r);return qy.fromArray(s).normalize().toArray(s),s}},Rn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Cs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Z0={9728:Ot,9729:Et,9984:ec,9985:_s,9986:Sr,9987:_n},Q0={33071:Sn,33648:ns,10497:Zn},ff={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Uf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},$i={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Xy={CUBICSPLINE:void 0,LINEAR:fr,STEP:hr},uf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function jy(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new En({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Tn})),i.DefaultMaterial}function Rr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ai(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Ky(i,e,t){let n=!1,r=!1,s=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(r=!0),u.COLOR_0!==void 0&&(s=!0),n&&r&&s)break}if(!n&&!r&&!s)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(f)}if(r){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(f)}if(s){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),r&&(i.morphAttributes.normal=u),s&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function Yy(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Jy(i){let e,t=i.extensions&&i.extensions[Ze.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+df(t.attributes):e=i.indices+":"+df(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+df(i.targets[n]);return e}function df(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Of(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Zy(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Qy=new Se,kf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Wy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,s=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);r=n&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||s&&a<98?this.textureLoader=new ma(this.options.manager):this.textureLoader=new xa(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ms(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][r.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:r.asset,parser:n,userData:{}};return Rr(s,o,r),ai(o,r),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let a=t[r].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let a=e[r];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),s=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())s(h,o.children[c])};return s(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ze.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,a){n.load(Ti.resolveURL(t.uri,r.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let a=ff[r.type],o=Cs[r.componentType],l=r.normalized===!0,c=new o(r.count*a);return Promise.resolve(new qe(c,a,l))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(a){let o=a[0],l=ff[r.type],c=Cs[r.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=r.byteOffset||0,p=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,g=r.normalized===!0,b,m;if(p&&p!==u){let d=Math.floor(f/p),M="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+d+":"+r.count,y=t.cache.get(M);y||(b=new c(o,d*p,r.count*p/h),y=new ls(b,p/h),t.cache.add(M,y)),m=new hs(y,l,f%p/h,g)}else o===null?b=new c(r.count*l):b=new c(o,f,r.count*l),m=new qe(b,l,g);if(r.sparse!==void 0){let d=ff.SCALAR,M=Cs[r.sparse.indices.componentType],y=r.sparse.indices.byteOffset||0,x=r.sparse.values.byteOffset||0,v=new M(a[1],y,r.sparse.count*d),S=new c(a[2],x,r.sparse.count*l);o!==null&&(m=new qe(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let w=0,_=v.length;w<_;w++){let E=v[w];if(m.setX(E,S[w*l]),l>=2&&m.setY(E,S[w*l+1]),l>=3&&m.setZ(E,S[w*l+2]),l>=4&&m.setW(E,S[w*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){let r=this,s=this.json,a=s.textures[e],o=s.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(s.samplers||{})[a.sampler]||{};return h.magFilter=Z0[f.magFilter]||Et,h.minFilter=Z0[f.minFilter]||_n,h.wrapS=Q0[f.wrapS]||Zn,h.wrapT=Q0[f.wrapT]||Zn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Ot&&h.minFilter!==Et,r.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=r.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,p){let g=f;t.isImageBitmapLoader===!0&&(g=function(b){let m=new qt(b);m.needsUpdate=!0,f(m)}),t.load(Ti.resolveURL(u,s.path),g,void 0,p)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),ai(u,a),u.userData.mimeType=a.mimeType||Zy(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,r){let s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[Ze.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Ze.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=s.associations.get(a);a=s.extensions[Ze.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,l)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new ds,tn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new us,tn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(r||s||a){let o="ClonedMaterial:"+n.uuid+":";r&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return En}loadMaterial(e){let t=this,n=this.json,r=this.extensions,s=n.materials[e],a,o={},l=s.extensions||{},c=[];if(l[Ze.KHR_MATERIALS_UNLIT]){let u=r[Ze.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,s,t))}else{let u=s.pbrMetallicRoughness||{};if(o.color=new Pe(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],on),o.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,_t)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=Zt);let h=s.alphaMode||uf.OPAQUE;if(h===uf.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===uf.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==Jt&&(c.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new Ve(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;o.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&a!==Jt&&(c.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==Jt){let u=s.emissiveFactor;o.emissive=new Pe().setRGB(u[0],u[1],u[2],on)}return s.emissiveTexture!==void 0&&a!==Jt&&c.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,_t)),Promise.all(c).then(function(){let u=new a(o);return s.name&&(u.name=s.name),ai(u,s),t.associations.set(u,{materials:e}),s.extensions&&Rr(r,u,s),u})}createUniqueName(e){let t=gt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function s(o){return n[Ze.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return $0(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=Jy(c),u=r[h];if(u)a.push(u.promise);else{let f;c.extensions&&c.extensions[Ze.KHR_DRACO_MESH_COMPRESSION]?f=s(c):f=$0(new vt,c,t),c.mode===Rn.TRIANGLE_STRIP?f=f.then(p=>hf(p,Ca)):c.mode===Rn.TRIANGLE_FAN&&(f=f.then(p=>hf(p,ws))),r[h]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,s=n.meshes[e],a=s.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?jy(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let p=0,g=h.length;p<g;p++){let b=h[p],m=a[p],d,M=c[p];if(m.mode===Rn.TRIANGLES||m.mode===Rn.TRIANGLE_STRIP||m.mode===Rn.TRIANGLE_FAN||m.mode===void 0){let y=s.isSkinnedMesh===!0,x=b.hasAttribute("skinIndex")&&b.hasAttribute("skinWeight");y&&x===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),d=y&&x?new Wi(b,M):new nt(b,M),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(m.mode===Rn.LINES)d=new aa(b,M);else if(m.mode===Rn.LINE_STRIP)d=new mr(b,M);else if(m.mode===Rn.LINE_LOOP)d=new oa(b,M);else if(m.mode===Rn.POINTS)d=new ca(b,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(d.geometry.morphAttributes).length>0&&Yy(d,s),d.name=t.createUniqueName(s.name||"mesh_"+e),ai(d,s),m.extensions&&Rr(r,d,m),t.assignFinalMaterial(d),u.push(d)}for(let p=0,g=u.length;p<g;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return s.extensions&&Rr(r,u[0],s),u[0];let f=new Ct;s.extensions&&Rr(r,f,s),t.associations.set(f,{meshes:e});for(let p=0,g=u.length;p<g;p++)f.add(u[p]);return f})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new At(kh.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new Yi(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ai(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,s=t.joints.length;r<s;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let s=r.pop(),a=r,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let f=new Se;s!==null&&f.fromArray(s.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new dr(o,l)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,f=r.channels.length;u<f;u++){let p=r.channels[u],g=r.samplers[p.sampler],b=p.target,m=b.node,d=r.parameters!==void 0?r.parameters[g.input]:g.input,M=r.parameters!==void 0?r.parameters[g.output]:g.output;b.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",d)),l.push(this.getDependency("accessor",M)),c.push(g),h.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],p=u[1],g=u[2],b=u[3],m=u[4],d=[];for(let y=0,x=f.length;y<x;y++){let v=f[y],S=p[y],w=g[y],_=b[y],E=m[y];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let C=n._createAnimationTracks(v,S,w,_,E);if(C)for(let T=0;T<C.length;T++)d.push(C[T])}let M=new pa(s,void 0,d);return ai(M,r),M})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(s){let a=n._getNodeRef(n.meshCache,r.mesh,s);return r.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=r.weights.length;l<c;l++)o.morphTargetInfluences[l]=r.weights[l]}),a})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],s=n._loadNodeShallow(e),a=[],o=r.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([s,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(f,Qy)});for(let p=0,g=u.length;p<g;p++)h.add(u[p]);if(h.userData.pivot!==void 0&&u.length>0){let p=h.userData.pivot,g=u[0];h.pivot=new N().fromArray(p),h.position.x-=p[0],h.position.y-=p[1],h.position.z-=p[2],g.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?r.createUniqueName(s.name):"",o=[],l=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),s.camera!==void 0&&o.push(r.getDependency("camera",s.camera).then(function(c){return r._getNodeRef(r.cameraCache,s.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(s.isBone===!0?h=new qi:c.length>1?h=new Ct:c.length===1?h=c[0]:h=new yt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=a),ai(h,s),s.extensions&&Rr(n,h,s),s.matrix!==void 0){let u=new Se;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!r.associations.has(h))r.associations.set(h,{});else if(s.mesh!==void 0&&r.meshCache.refs[s.mesh]>1){let u=r.associations.get(h);r.associations.set(h,{...u})}return r.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,s=new Ct;n.name&&(s.name=r.createUniqueName(n.name)),ai(s,n),n.extensions&&Rr(t,s,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(r.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){let f=l[h];f.parent!==null?s.add(qc(f)):s.add(f)}let c=h=>{let u=new Map;for(let[f,p]of r.associations)(f instanceof tn||f instanceof qt)&&u.set(f,p);return h.traverse(f=>{let p=r.associations.get(f);p!=null&&u.set(f,p)}),u};return r.associations=c(s),s})}_createAnimationTracks(e,t,n,r,s){let a=[],o=e.name?e.name:e.uuid,l=[];function c(p){p.morphTargetInfluences&&l.push(p.name?p.name:p.uuid)}$i[s.path]===$i.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch($i[s.path]){case $i.weights:h=Si;break;case $i.rotation:h=Ai;break;case $i.translation:case $i.scale:h=Ki;break;default:switch(n.itemSize){case 1:h=Si;break;case 2:case 3:default:h=Ki;break}break}let u=r.interpolation!==void 0?Xy[r.interpolation]:fr,f=this._getArrayFromAccessor(n);for(let p=0,g=l.length;p<g;p++){let b=new h(l[p]+"."+$i[s.path],t.array,f,u);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(b),a.push(b)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Of(t.constructor),r=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)r[s]=t[s]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof Ai?Nf:Kc;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function $y(i,e,t){let n=e.attributes,r=new It;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(r.set(new N(l[0],l[1],l[2]),new N(c[0],c[1],c[2])),o.normalized){let h=Of(Cs[o.componentType]);r.min.multiplyScalar(h),r.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new N,l=new N;for(let c=0,h=s.length;c<h;c++){let u=s[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],p=f.min,g=f.max;if(p!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),f.normalized){let b=Of(Cs[f.componentType]);l.multiplyScalar(b)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(o)}i.boundingBox=r;let a=new un;r.getCenter(a.center),a.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=a}function $0(i,e,t){let n=e.attributes,r=[];function s(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=Uf[a]||a.toLowerCase();o in i.attributes||r.push(s(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});r.push(a)}return Ye.workingColorSpace!==on&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ye.workingColorSpace}" not supported.`),ai(i,e),$y(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?Ky(i,e.targets,t):i})}var Da=class extends yi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new An;e.deleteAttribute("uv");let t=new En({side:Ft}),n=new En,r=new _r(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new nt(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let a=new pr(e,n,6),o=new yt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new nt(e,Is(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new nt(e,Is(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new nt(e,Is(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new nt(e,Is(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let f=new nt(e,Is(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let p=new nt(e,Is(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Is(i){return new ua({color:0,emissive:16777215,emissiveIntensity:i})}var tp=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var r=WebAssembly.validate(t)?o(e):o(i),s,a=WebAssembly.instantiate(r,{}).then(function(d){s=d.instance,s.exports.__wasm_call_ctors()});function o(d){for(var M=new Uint8Array(d.length),y=0;y<d.length;++y){var x=d.charCodeAt(y);M[y]=x>96?x-97:x>64?x-39:x+4}for(var v=0,y=0;y<d.length;++y)M[v++]=M[y]<60?n[M[y]]:(M[y]-60)*64+M[++y];return M.buffer.slice(0,v)}function l(d,M,y,x,v,S,w){var _=d.exports.sbrk,E=x+3&-4,C=_(E*v),T=_(S.length),I=new Uint8Array(d.exports.memory.buffer);I.set(S,T);var L=M(C,x,v,T,S.length);if(L==0&&w&&w(C,E,v),y.set(I.subarray(C,C+x*v)),_(C-_(0)),L!=0)throw new Error("Malformed buffer data: "+L)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],f=0;function p(d){var M={object:new Worker(d),pending:0,requests:{}};return M.object.onmessage=function(y){var x=y.data;M.pending-=x.count,M.requests[x.id][x.action](x.value),delete M.requests[x.id]},M}function g(d){for(var M="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(r)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+l.toString()+m.toString(),y=new Blob([M],{type:"text/javascript"}),x=URL.createObjectURL(y),v=u.length;v<d;++v)u[v]=p(x);for(var v=d;v<u.length;++v)u[v].object.postMessage({});u.length=d,URL.revokeObjectURL(x)}function b(d,M,y,x,v){for(var S=u[0],w=1;w<u.length;++w)u[w].pending<S.pending&&(S=u[w]);return new Promise(function(_,E){var C=new Uint8Array(y),T=++f;S.pending+=d,S.requests[T]={resolve:_,reject:E},S.object.postMessage({id:T,count:d,size:M,source:C,mode:x,filter:v},[C.buffer])})}function m(d){var M=d.data;self.ready.then(function(y){if(!M.id)return self.close();try{var x=new Uint8Array(M.count*M.size);l(y,y.exports[M.mode],x,M.count,M.size,M.source,y.exports[M.filter]),self.postMessage({id:M.id,count:M.count,action:"resolve",value:x},[x.buffer])}catch(v){self.postMessage({id:M.id,count:M.count,action:"reject",value:v})}})}return{ready:a,supported:!0,useWorkers:function(d){g(d)},decodeVertexBuffer:function(d,M,y,x,v){l(s,s.exports.meshopt_decodeVertexBuffer,d,M,y,x,s.exports[c[v]])},decodeIndexBuffer:function(d,M,y,x){l(s,s.exports.meshopt_decodeIndexBuffer,d,M,y,x)},decodeIndexSequence:function(d,M,y,x){l(s,s.exports.meshopt_decodeIndexSequence,d,M,y,x)},decodeGltfBuffer:function(d,M,y,x,v,S){l(s,s.exports[h[v]],d,M,y,x,s.exports[c[S]])},decodeGltfBufferAsync:function(d,M,y,x,v){return u.length>0?b(d,M,y,h[x],c[v]):a.then(function(){var S=new Uint8Array(d*M);return l(s,s.exports[h[x]],S,d,M,y,s.exports[c[v]]),S})}}})();var Dt={bodies:{f:{height:.93,kb:171,fist:[-.1579,.3258,.0018]},m:{height:.96,kb:158,fist:[-.1769,.3418,.0018]}},parts:{"r-long":{tint:[null,null],kb:{f:117,m:117}},"r-bob":{tint:[null,null],kb:{f:83,m:83}},"r-short":{tint:[null,null],kb:{f:65,m:62}},"r-pony":{tint:[null,null,"#f472b6"],kb:{f:76,m:76}},"r-bun":{tint:[null,null,"#f472b6"],kb:{f:76,m:75}},"r-spiky":{tint:[null,null],kb:{f:54,m:53}},"r-twin":{tint:[null,null,"#60a5fa"],kb:{f:89,m:89}},"r-wave":{tint:[null,null],kb:{f:122,m:122}},"r-swept":{tint:[null,null],kb:{f:80,m:78}},"u-uniform":{tint:["#2f2a28","#b07d4f","#8c5f36","#f6e3c3","#b07d4f"],kb:{f:51,m:51},tucked:!0},"u-tee":{tint:["#7cc4f5","#5aa8de","#ffffff"],kb:{f:33,m:34}},"u-hoodie":{tint:["#f7a9c4","#e88aac","#ffffff"],kb:{f:62,m:64}},"u-sweater":{tint:["#f3e6cf","#e7a39a","#d9c7a7"],kb:{f:47,m:48}},"u-sailor":{tint:["#ffffff","#1e3a8a","#ef4444","#dc2626"],kb:{f:49,m:50}},"u-chef":{tint:["#ffffff","#9ca3af","#e5e7eb","#dc2626"],kb:{f:39,m:39}},"u-dress":{tint:["#fde68a","#f59e0b","#f472b6","#db2777","#fcd34d"],kb:{f:51,m:51},full:!0},"u-hanbok":{tint:["#f9a8d4","#6d5dd3","#ffffff","#dc2626","#ec4899"],kb:{f:45,m:46},full:!0},"u-bomber":{tint:["#1e3a5f","#f1e9d8","#dc2626","#f8fafc","#f5c542","#94a3b8"],kb:{f:75,m:74}},"u-sabai":{tint:["#f59e0b","#7e22ce","#fbbf24","#fde047","#b45309"],kb:{f:49,m:49},full:!0},"u-xmas":{tint:["#b91c1c","#ffffff","#16a34a"],kb:{f:66,m:66}},"u-padding":{tint:["#f3e8d2","#c4a676","#9c8256","#e6d6b4","#b89c6c"],kb:{f:79,m:79},full:!0},"l-skirt":{tint:["#2d3a64","#1f2a4d"],kb:{f:20,m:20}},"l-pleat":{tint:["#9ca3af","#4b5563","#dc2626","#e5e7eb"],kb:{f:29,m:29}},"l-pants":{tint:["#3b3a44","#2a2930"],kb:{f:24,m:24}},"l-jeans":{tint:["#3b6fb6","#2c548f","#6a95d1","#e8b94a"],kb:{f:31,m:31}},"l-shorts":{tint:["#6aa7e0","#4a86bf"],kb:{f:24,m:24}},"l-cargo":{tint:["#7c8b5a","#6b784c","#3f3a2e","#d6d3d1"],kb:{f:30,m:30}},"k-sneaker":{tint:["#ffffff","#eceef2","#f472b6","#f472b6"],kb:{f:50,m:50}},"k-mary":{tint:["#2b2320","#1a1412","#e8b94a","#ffffff"],kb:{f:39,m:39}},"k-boots":{tint:["#8b5a2b","#6b4420","#4a2f17"],kb:{f:50,m:50}},"k-rain":{tint:["#facc15","#eab308","#ca8a04"],kb:{f:50,m:50}},"k-slipper":{tint:["#fbcfe8","#f9d5e5","#f9a8d4","#2b2320","#f472b6"],kb:{f:42,m:42}},"k-high":{tint:["#dc2626","#f8fafc","#f1f5f9","#ffffff"],kb:{f:59,m:59}},"k-furboots":{tint:["#a47148","#6b4420","#ffffff"],kb:{f:51,m:51}}},credits:{},v:"e8dcef9a",props:["a-balloon","a-boba","a-candy","a-fan","a-flower","a-goguma","a-hotteok","a-icecream","a-krathong","a-pinwheel","a-skate","a-sparkler","a-spatula","a-tteok","a-wand","e-2027","e-3d","e-heart","e-round","e-star","e-sticker","e-sun","h-beanie","h-bow","h-bunny","h-cap","h-cat","h-chef","h-earmuff","h-flowers","h-halo","h-horns","h-party","h-pumpkin","h-santa","h-straw","h-witch","j-amulet","j-bowtie","j-chain","j-gold","j-heart","j-jasmine","j-lei","j-pearl","j-scarf","w-angel","w-bag","w-batwing","w-bear","w-butterfly","w-cape","w-champ","w-jetpack","x-cherry","x-flower","x-heart","x-holly","x-ribbon","x-star","x-thaipin","y-board","y-pan"],things:{egg:27,rice:47,shroom:41,chili:28,garlic:29,lime:40,shrimp:44,cheese:29,fries:30,drum:42,melon:24,pine:40,golden:34,mochi:25,pudding:42,donut:44,macaron:38,cone:48,cookie:32,bingsu:37,shortcake:40,pancake:48,tart:30,bungeo:36,toast:27,queen:48,"p-chick":32,"p-hamster":41,"p-cat":43,"p-blackcat":49,"p-bunny":46,"p-shiba":46,"p-penguin":40,"p-panda":47,"p-dragon":52,"p-reindeer":56,"p-polar":50,"d-plant":43,"d-books":17,"d-frame":22,"d-candle":9,"d-lamp":28,"d-jar":40,"d-globe":20,"d-neon":53,"d-trophy":15,"d-family":19,"d-crayon":12,"d-pumpkin":20,"d-krathong":26,"d-xmastree":39,"d-fireworks":22,"d-lanna":29,"d-kimchi":45,"d-cocoa":103,"d-snowman":31,kimchi:37,tteok:34,mandu:55,gimbap:45,ramyeon:43,banana:55,bibim:69,chicken:56,odeng:48,corndog:56,hoppang:51,samgyeop:35,king:48,notepad:48,bell:53,lamp:46,mega:60,magnify:63,trophy:52,hotteok:58,goguma:58,eomuk:58,eggbread:58,gimmari:58,dakkochi:58,tanghulu:58,dalgona:56,croffle:58,bananauyu:58,yakgwa:58,jjinppang:58,moonrabbit:59,polar:59,penguin:59,seal:58,snowbunny:58,squirrel:58,hedgehog:59,redfox:58,reindeer:58,snowowl:58,raccoon:59,redpanda:58,whitetiger:58,icewhale:58}};var Na={f:{"z-1":[-29.5,26.25,-77,-17,0,6.25,1.5,9,-48,-74.75,70],"z-2":[-36.9,20.88,-75.13,-14.52,-.15,15.2,-4.32,16.67,-60.4,-58.54,69.76],"z-3":[-32.75,19.22,-72.67,-17.41,2.81,.89,2.21,7.34,-54.74,-68.25,69.27],"z-4":[-28.5,17.25,-72,-20,2,-3.5,-3.25,9,-50.5,-70.5,69.5],"z-5":[-28.5,19.75,-69,-20,0,-4.75,1,9,-61.25,-69.75,69.75]},m:{"z-1":[-37.39,11.74,-71.78,-14.46,5.45,5.43,-13.72,6.19,-52.07,-64.46,70.92],"z-2":[-31.58,16.53,-77.11,-15.9,1.22,8.16,-13.47,5.3,-48.12,-66.1,72.41],"z-3":[-28.98,14.06,-76.37,-17.4,-.81,7.21,-6.14,2.57,-40.09,-64.91,71.19],"z-4":[-28.5,16.5,-73,-20,0,4,-9.5,4.75,-63.5,-61.25,71],"z-5":[-30.86,15.84,-66.72,-18.2,2.98,-8.91,-8.77,1.55,-64.53,-60.93,70.95]}};var Jc=Math.PI*2,rp=i=>i<0?0:i>1?1:i,Bt=i=>(i=rp(i),i*i*(3-2*i)),dt=(i,e=.14,t=.16)=>Bt(i/e)*Bt((1-i)/t),lt=(i,e,t=0)=>Math.sin(i/1e3*e*Jc+t),np=i=>(i=rp(i),4*i*(1-i)),Ps=(i,e,t)=>i+(e-i)*t,Ua={},Cr={"m-flip":"y-pan","m-skate":"y-board","m-cool":"e-sun","m-fan":"a-fan","m-magic":"a-wand"},sp={"m-wave":"open","m-wai":"happy","m-hop":"happy open","m-heart":"wink","m-spin":"open","m-tease":"wink tongue","m-cool":"","m-kpop":"open","m-disco":"wink","m-float":"happy","m-hiphop":"","m-party":"happy open","m-idol":"wink","m-flip":"open","m-fan":"open","m-magic":"open","m-skate":"wink","m-flex":"wink","m-butt":"wink tongue","m-faint":"dizzy tongue","m-balloon":"happy puff","m-run":"open","m-leap":"happy open","m-drop":"open","m-ouch":"dizzy tongue"};function Ls(i){let e=lt(i,.26);return{Spine2:[1.1*e,0,0],Neck:[-.6*e,1.6*lt(i,.09),0],Head:[0,2.2*lt(i,.11,1),1.2*lt(i,.07,2)],LeftArm:[0,0,1.4+.8*e],RightArm:[0,0,-1.4-.8*e],Hips:[0,0,.8*lt(i,.13)],root:[0,.002*e,0]}}function Tt(i,e,t){return{ms:i,still:e,at:t}}var tv=i=>i&&Na[i.g]&&Na[i.g][i.z]||Na.f["z-3"],Mt={"m-wave":Tt(1800,520,(i,e)=>{let t=dt(i,.18,.2);return{RightArm:[-45*t,0,-80*t],RightForeArm:[-5*t,0,(-24+12*lt(e,2.6))*t],RightHand:[0,0,8*lt(e,2.6,.6)*t],Head:[0,-6*t,-6*t],Spine2:[0,-6*t,-3*t],LeftArm:[0,0,6*t]}}),"m-wai":Tt(1800,820,(i,e,t)=>{let n=tv(t),r=dt(i,.09,.09),s=r,a=Bt((i-.3)/.2)*Bt((.85-i)/.15);return{LeftShoulder:[0,n[0]*r,n[1]*r],RightShoulder:[0,-n[0]*r,-n[1]*r],LeftArm:[n[2]*r,n[3]*s,n[4]*s],RightArm:[n[2]*r,-n[3]*s,-n[4]*s],LeftForeArm:[n[5]*r,n[6]*s,n[7]*s],RightForeArm:[n[5]*r,-n[6]*s,-n[7]*s],LeftHand:[n[8]*s,n[9]*s,n[10]*s],RightHand:[n[8]*s,-n[9]*s,-n[10]*s],Spine:[7*a,0,0],Spine2:[4*a,0,0],Head:[9*a,0,0]}}),"m-hop":Tt(1400,350,i=>{let e=dt(i,.12,.16),t=np(i*2%1)*(i<1?1:0),n=(1-t)*e;return{root:[0,.1*t*e-.02*n,0],LeftArm:[-30*e,0,80*e],RightArm:[-30*e,0,-80*e],LeftForeArm:[-6*e,0,20*e],RightForeArm:[-6*e,0,-20*e],LeftUpLeg:[-20*n,0,0],RightUpLeg:[-20*n,0,0],LeftLeg:[35*n,0,0],RightLeg:[35*n,0,0],Head:[-8*t*e,0,0]}}),"m-heart":Tt(1800,760,i=>{let e=dt(i,.22,.2);return{RightArm:[-62*e,0,-18*e],RightForeArm:[-95*e,0,0],RightHand:[0,-30*e,0],Head:[0,-6*e,-9*e],Spine2:[0,-5*e,0]}}),"m-spin":Tt(1600,470,i=>{let e=dt(i,.12,.16);return{turn:360*Bt((i-.08)/.8),LeftArm:[0,0,62*e],RightArm:[0,0,-62*e],LeftForeArm:[-10*e,0,0],RightForeArm:[-10*e,0,0],Head:[-6*e,0,0]}}),"m-tease":Tt(1800,640,(i,e)=>{let t=dt(i,.18,.18),n=lt(e,3)*t;return{LeftArm:[-25*t,0,50*t],RightArm:[-25*t,0,-50*t],LeftForeArm:[-10*t,0,62*t],RightForeArm:[-10*t,0,-62*t],LeftHand:[0,0,18*n],RightHand:[0,0,-18*n],Head:[0,6*n,0],Spine2:[0,0,4*n]}}),"m-cool":Tt(2e3,1100,i=>{let e=dt(i,.2,.18),t=Bt((i-.35)/.15)*Bt((.8-i)/.12);return{RightArm:[-55*e,0,-22*e],RightForeArm:[-125*e,0,0],RightHand:[10*t,0,0],LeftArm:[0,0,18*e],LeftForeArm:[-80*e,0,0],Head:[-9*e,-8*e,0],Hips:[0,0,5*e],Spine:[0,0,-4*e]}}),"m-kpop":Tt(2400,300,(i,e)=>{let t=dt(i,.1,.12),n=lt(e,1.8),r=n>0?1:-1,s=Math.abs(lt(e,1.8));return{root:[.03*n*t,-.02*s*t,0],Hips:[0,10*n*t,0],Spine2:[0,-14*n*t,0],LeftArm:[r>0?-80*t:0,0,r>0?10*t:70*t],RightArm:[r<0?-80*t:0,0,r<0?-10*t:-70*t],LeftForeArm:[-40*t,0,0],RightForeArm:[-40*t,0,0],LeftUpLeg:[-14*s*t,0,0],RightUpLeg:[-14*s*t,0,0],LeftLeg:[24*s*t,0,0],RightLeg:[24*s*t,0,0],Head:[0,-10*n*t,0]}}),"m-disco":Tt(2400,300,(i,e)=>{let t=dt(i,.1,.12),n=(lt(e,1.25)+1)/2;return{RightArm:[-42*t,0,Ps(-96,-30,n)*t],RightForeArm:[-4*t,0,0],LeftArm:[0,0,32*t],LeftForeArm:[-95*t,0,0],LeftHand:[0,0,-20*t],Hips:[0,0,9*lt(e,2.5)*t],Spine2:[0,0,-6*lt(e,2.5)*t],Head:[0,Ps(-18,10,n)*t,0]}}),"m-float":Tt(2600,1250,(i,e)=>{let t=dt(i,.25,.22);return{root:[0,.19*t+.012*lt(e,.8)*t,0],LeftArm:[0,0,(72+8*lt(e,.8))*t],RightArm:[0,0,-(72+8*lt(e,.8))*t],LeftForeArm:[-12*t,0,0],RightForeArm:[-12*t,0,0],LeftUpLeg:[-10*t,0,0],LeftLeg:[30*t,0,0],RightUpLeg:[4*t,0,0],RightLeg:[12*t,0,0],Head:[-10*t,0,0]}}),"m-hiphop":Tt(2400,330,(i,e)=>{let t=dt(i,.1,.12),n=Math.abs(lt(e,1.6));return{root:[0,-.035*t-.012*n*t,0],LeftUpLeg:[-22*t,0,8*t],RightUpLeg:[-22*t,0,-8*t],LeftLeg:[40*t,0,0],RightLeg:[40*t,0,0],Spine:[8*t,0,0],LeftArm:[-80*t,0,-15*t*t+30*t*(1-t)**2],RightArm:[-80*t,0,15*t*t-30*t*(1-t)**2],LeftForeArm:[-55*t,0,-31*t*t],RightForeArm:[-55*t,0,31*t*t],Head:[14*n*t,0,0],Neck:[0,8*lt(e,.8)*t,0]}}),"m-party":Tt(2e3,560,(i,e)=>{let t=dt(i,.12,.14),n=lt(e,2.2);return{LeftArm:[-35*t,0,(75+7*n)*t],RightArm:[-35*t,0,-(75-7*n)*t],LeftForeArm:[-8*t,0,(14+14*n)*t],RightForeArm:[-8*t,0,(-14+14*n)*t],Hips:[0,0,7*n*t],Spine2:[0,0,-5*n*t],Head:[0,0,6*n*t],root:[0,.012*Math.abs(n)*t,0]}}),"m-idol":Tt(2e3,900,i=>{let e=dt(i,.2,.18);return{RightArm:[-30*e,0,-128*e*e],RightForeArm:[-112*e,0,0],RightHand:[0,0,-16*e],LeftArm:[0,0,22*e],LeftForeArm:[-30*e,0,0],Head:[0,6*e,-12*e],Hips:[0,0,6*e],LeftUpLeg:[-12*e,0,-8*e],LeftLeg:[24*e,0,0]}}),"m-flip":Tt(2200,1320,(i,e)=>{let t=dt(i,.14,.16),n=e/1e3*1.6%1,r=Math.max(0,Math.sin(n*Jc))*t,s=n<.62?Math.sin(n/.62*Math.PI)*t:0;return{RightArm:[(-30-4*r)*t,0,-6*t],RightForeArm:[(-62-6*r)*t,0,0],RightHand:[-16*r,0,0],LeftArm:[-16*t,0,18*t],LeftForeArm:[-48*t,0,0],Head:[(12-18*s)*t,-8*t,0],Spine:[3*t,0,0],toss:[.16*s,n<.62?360*n/.62:0]}}),"m-fan":Tt(2400,560,(i,e)=>{let t=dt(i,.14,.16),n=lt(e,.8);return{turn:22*n*t,RightArm:[-30*t,0,Ps(-48,-82,(n+1)/2)*t],RightForeArm:[-20*t,0,0],RightHand:[0,30*n*t,0],LeftArm:[-20*t,0,Ps(60,25,(n+1)/2)*t],LeftForeArm:[-50*t,0,0],LeftHand:[0,0,20*t],Head:[0,6*n*t,-6*n*t],Hips:[0,0,-4*n*t]}}),"m-magic":Tt(2400,1100,(i,e)=>{let t=dt(i,.14,.14),n=e/1e3*3.2,r=Bt((i-.6)/.12);return{RightArm:[Ps(-30+15*Math.sin(n),-90,r)*t,0,Ps(-77+11*Math.cos(n),-10,r)*t],RightForeArm:[-10*t,0,0],LeftArm:[0,0,40*t],LeftForeArm:[-40*t,0,0],Head:[-6*t,-8*t,0],Spine2:[0,-10*r*t,0]}}),"m-skate":Tt(2400,1080,i=>{let e=dt(i,.1,.12),t=np((i-.3)/.45),n=(1-t)*e;return{root:[0,.19*t-.03*n,0],turn:360*Bt((i-.3)/.45),LeftUpLeg:[-30*n-40*t,0,0],RightUpLeg:[-30*n-40*t,0,0],LeftLeg:[50*n+70*t,0,0],RightLeg:[50*n+70*t,0,0],LeftArm:[0,0,(40+40*t)*e],RightArm:[0,0,-(40+40*t)*e],Spine:[10*n,0,0]}}),"m-flex":Tt(2e3,700,(i,e)=>{let t=dt(i,.18,.16),n=1+.06*lt(e,2.4);return{LeftArm:[-12*t,0,32*t],RightArm:[-12*t,0,-32*t],LeftForeArm:[-10*t,0,92*t*n],RightForeArm:[-10*t,0,-92*t*n],LeftHand:[0,0,20*t],RightHand:[0,0,-20*t],Spine2:[-6*t,0,0],Head:[-6*t,0,0]}}),"m-butt":Tt(2e3,380,(i,e)=>{let t=dt(i,.16,.16),n=lt(e,2.8)*t;return{turn:180*t,Hips:[6*t,0,14*n],Spine:[-8*t,0,-8*n],Neck:[0,40*t,0],Head:[0,20*t,0],LeftArm:[0,0,20*t],RightArm:[0,0,-20*t],LeftUpLeg:[-8*t,0,0],RightUpLeg:[-8*t,0,0],LeftLeg:[16*t,0,0],RightLeg:[16*t,0,0]}}),"m-faint":Tt(2800,1250,(i,e)=>{let t=Bt(i/.1)*Bt((.34-i)/.08),n=Bt((i-.28)/.16)*Bt((.92-i)/.1);return{root:[0,-.15*n,-.05*n],tilt:[0,5*t*lt(e,3)],LeftUpLeg:[-80*n,0,-6*n],RightUpLeg:[-80*n,0,6*n],LeftLeg:[140*n,0,0],RightLeg:[140*n,0,0],LeftFoot:[-40*n,0,0],RightFoot:[-40*n,0,0],Spine:[-38*n,0,0],Spine2:[-18*n,0,6*t*lt(e,2.5)],Head:[0,18*t*lt(e,2),8*n],LeftArm:[0,0,30*t+10*n],RightArm:[0,0,-(30*t+10*n)],LeftForeArm:[-10*n,0,0],RightForeArm:[-10*n,0,0]}}),"m-balloon":Tt(2800,1300,(i,e)=>{let t=dt(i,.18,.2),n=Bt((i-.05)/.3)*Bt((.92-i)/.1);return{size:[1+.15*n,1+.05*n,1+.15*n],grow:{Spine:[1+.06*n,1,1+.07*n],Spine1:[1+.14*n,1+.03*n,1+.16*n]},root:[.012*lt(e,1.1)*n,.05*n,0],LeftArm:[0,0,40*t],RightArm:[0,0,-40*t],LeftUpLeg:[0,0,14*n],RightUpLeg:[0,0,-14*n],Head:[-10*n,0,6*lt(e,1.4)*n]}}),"m-run":Tt(1e3,375,i=>{let e=Jc*(i-.125),t=Math.sin(e),n=Math.cos(e),r=(s,a)=>12+50*Math.max(0,-s)+40*Math.max(0,a);return{root:[0,.014*(1-Math.abs(t)),0],Hips:[0,-6*t,0],Spine:[14,0,0],Spine2:[0,8*t,0],Head:[-9,-4*t,0],LeftUpLeg:[-40*t,0,3],RightUpLeg:[40*t,0,-3],LeftLeg:[r(t,n),0,0],RightLeg:[r(-t,-n),0,0],LeftArm:[36*t,0,14],RightArm:[-36*t,0,-14],LeftForeArm:[-78,0,0],RightForeArm:[-78,0,0]}}),"m-leap":Tt(1e3,500,()=>({Spine:[10,0,0],Head:[-12,0,0],LeftUpLeg:[-78,0,4],LeftLeg:[96,0,0],RightUpLeg:[20,0,-4],RightLeg:[62,0,0],LeftArm:[-112,0,27],LeftForeArm:[-18,0,0],RightArm:[42,0,-26],RightForeArm:[-34,0,0]})),"m-drop":Tt(1e3,500,()=>({Spine:[4,0,0],Head:[8,0,0],LeftUpLeg:[-30,0,6],LeftLeg:[34,0,0],RightUpLeg:[-8,0,-6],RightLeg:[18,0,0],LeftArm:[-16,0,66],RightArm:[-16,0,-66],LeftForeArm:[0,0,18],RightForeArm:[0,0,-18]})),"m-ouch":Tt(1e3,500,()=>({Spine:[-9,0,0],Spine2:[-5,0,0],Head:[-4,0,6],LeftArm:[-38,0,58],RightArm:[-38,0,-58],LeftForeArm:[-10,0,24],RightForeArm:[-10,0,-24],LeftUpLeg:[-40,0,6],LeftLeg:[38,0,0],RightUpLeg:[-10,0,-6],RightLeg:[22,0,0]}))};for(let i of["m-faint"])Mt[i].lie=!0;function Bf(i){let e={};for(let t in i){let n=i[t];t==="root"?e[t]=[-n[0],n[1],n[2]]:t==="turn"?e[t]=-n:t==="tilt"?e[t]=[n[0],-n[1]]:t==="size"||t==="grow"||t==="toss"?e[t]=n:e[/^Left/.test(t)?"Right"+t.slice(4):/^Right/.test(t)?"Left"+t.slice(5):t]=[n[0],-n[1],-n[2]]}return e}var nv=i=>Bt(i/.03)*Bt((1-i)/.03),Yc=(i,e)=>({RightArm:[-10*i,0,-(3*nv(e)+5*i)],RightForeArm:[-16*i,0,0],RightHand:[0,0,0]}),ip={"m-cool":(i,e)=>Object.assign(Bf(Mt["m-cool"].at(i,e)),Yc(dt(i,.2,.18),i)),"m-heart":(i,e)=>Object.assign(Bf(Mt["m-heart"].at(i,e)),Yc(dt(i,.22,.2),i)),"m-idol":(i,e)=>{let t=Bf(Mt["m-idol"].at(i,e)),n=dt(i,.2,.18);return Object.assign(t,{LeftArm:[-58*n,0,104*n*n]},Yc(n,i))},"m-hiphop":(i,e)=>Object.assign(Mt["m-hiphop"].at(i,e),Yc(dt(i,.1,.12),i)),"m-tease":(i,e)=>{let t=dt(i,.18,.18),n=lt(e,3)*t;return Object.assign(Mt["m-tease"].at(i,e),{RightArm:[-25*t,0,-30*t],RightForeArm:[-10*t,0,-30*t],RightHand:[0,0,-18*n]})},"m-kpop":(i,e)=>{let t=dt(i,.1,.12),n=lt(e,1.8)>0?1:-1;return Object.assign(Mt["m-kpop"].at(i,e),{RightArm:n<0?[-55*t,0,-8*t]:[0,0,-44*t],RightForeArm:[-30*t,0,0]})},"m-ouch":(i,e)=>Object.assign(Mt["m-ouch"].at(i,e),{RightArm:[-38,0,-40],RightForeArm:[-10,0,-16]}),"m-drop":(i,e)=>Object.assign(Mt["m-drop"].at(i,e),{RightArm:[-16,0,-48],RightForeArm:[0,0,-12]}),"m-run":(i,e)=>{let t=Math.sin(Jc*(i-.125));return Object.assign(Mt["m-run"].at(i,e),{RightArm:[-30*t,0,-12],RightForeArm:[-50,0,0]})},"m-faint":(i,e)=>{let t=Bt(i/.1)*Bt((.34-i)/.08),n=Bt((i-.28)/.16)*Bt((.92-i)/.1);return Object.assign(Mt["m-faint"].at(i,e),{RightArm:[-20*n,0,-(30*t+20*n)]})},"m-balloon":(i,e)=>Object.assign(Mt["m-balloon"].at(i,e),{RightArm:[0,0,-28*dt(i,.18,.2)]}),"m-butt":(i,e)=>Object.assign(Mt["m-butt"].at(i,e),{RightArm:[0,0,-12*dt(i,.16,.16)]})};for(let i in ip)Mt[i].held=ip[i];Mt["m-wai"].stow=!0;Mt["m-wai"].fit=Na;var ap={"":{"a-balloon":{d:[[0,6,0]]},"a-fan":{d:[[0,18,45]]},"a-pinwheel":{d:[[0,12,90]]},"a-sparkler":{d:[[0,12,0]]},"a-spatula":{d:[[0,12,0]]},"a-wand":{d:[[0,12,0]]},"a-icecream":{d:[[0,6,0]]},"a-candy":{d:[[0,18,90]]}},"m-wave":{"a-fan":{d:[[0,18,45],[.06,18,45],[.1,35,0],[.2083,35,0],[.25,35,45],[.3,35,45],[.35,18,45],[.4,18,45],[.45,35,45],[.5,35,45],[.5417,18,45],[.625,18,45],[.65,35,45],[.7083,35,45],[.75,18,45],[.8,18,45],[.85,35,45],[.875,35,45],[.9,18,45],[1,18,45]]},"a-flower":{d:[[0,0,0],[.06,0,0],[.1,6,0],[.125,6,0],[.15,0,0],[.2083,0,0],[.25,12,0],[.3,12,0],[.35,0,0],[.4,0,0],[.45,12,0],[.5,12,0],[.5417,0,0],[.65,0,0],[.7,12,0],[.7083,12,0],[.75,0,0],[.8,0,0],[.85,6,0],[.875,6,0],[.9,0,0],[1,0,0]]},"a-krathong":{d:[[0,0,0],[.125,0,0],[.15,6,0],[.1611,6,0],[.1667,12,0],[.1833,12,0],[.1889,6,0],[.2,0,0],[.3,0,0],[.35,12,0],[.4,12,0],[.45,35,0],[.5,35,0],[.5417,12,0],[.6,12,0],[.625,6,0],[.65,0,0],[.75,0,0],[.7917,12,0],[.8,12,0],[.85,0,0],[1,0,0]]},"a-pinwheel":{d:[[0,12,90],[.125,12,90],[.15,12,0],[.2083,12,0],[.25,6,0],[.625,6,0],[.65,12,0],[.7,6,0],[.7083,6,0],[.75,12,0],[.7917,6,0],[.8,6,0],[.85,12,90],[1,12,90]]},"a-tteok":{d:[[0,0,0],[.5,0,0],[.5417,6,0],[.55,0,0],[.6,0,0],[.625,6,0],[.65,0,0],[1,0,0]]}},"m-hop":{"a-flower":{d:[[0,0,0],[.8,0,0],[.85,6,0],[.875,12,0],[.9,6,0],[.94,0,0],[1,0,0]]},"a-krathong":{d:[[0,0,0],[.1,0,0],[.1143,6,0],[.45,6,0],[.4586,12,0],[.5414,12,0],[.55,6,0],[.875,6,0],[.9,12,0],[.94,0,0],[1,0,0]]},"a-sparkler":{d:[[0,12,0],[.4,12,0],[.45,35,-45],[.55,35,-45],[.6,12,0],[1,12,0]]}},"m-heart":{"a-balloon":{d:[[0,6,0],[.15,6,0],[.2,12,0],[.8,12,0],[.85,6,0],[1,6,0]]},"a-fan":{d:[[0,18,45],[.125,18,45],[.15,35,45],[.875,35,45],[.9,18,45],[1,18,45]]},"a-flower":{d:[[0,0,0],[.15,0,0],[.2,6,0],[.8,6,0],[.85,0,0],[1,0,0]]},"a-tteok":{d:[[0,0,0],[.06,0,0],[.1,6,0],[.125,6,0],[.15,0,0],[.85,0,0],[.875,6,0],[.9,6,0],[.94,0,0],[1,0,0]]}},"m-spin":{"a-flower":{d:[[0,0,0],[.1,0,0],[.125,6,0],[.85,6,0],[.875,0,0],[1,0,0]]},"a-krathong":{d:[[0,0,0],[.045,0,0],[.05,6,0],[.055,12,0],[.06,18,0],[.1,35,0],[.875,35,0],[.9,18,0],[.94,0,0],[1,0,0]]},"a-fan":{d:[[0,18,45],[.85,18,45],[.875,35,45],[.9,35,45],[.94,18,45],[1,18,45]]}},"m-tease":{"a-boba":{d:[[0,0,0],[.2,0,0],[.2083,6,0],[.25,6,0],[.2917,0,0],[.375,0,0],[.4,12,90],[.45,0,0],[.6,0,0],[.625,6,0],[.65,0,0],[.75,0,0],[.7917,12,90],[.8,12,90],[.85,0,0],[1,0,0]]},"a-fan":{d:[[0,18,45],[.06,18,45],[.1,35,45],[.25,35,45],[.2917,18,45],[.375,18,45],[.4,35,45],[.45,18,45],[.55,18,45],[.6,35,45],[.625,35,45],[.65,18,45],[.75,18,45],[.7917,35,45],[.9,35,45],[.94,18,45],[1,18,45]]},"a-flower":{d:[[0,0,0],[.1,0,0],[.125,12,0],[.15,12,0],[.2,18,0],[.25,18,0],[.2917,6,0],[.3556,6,0],[.375,12,0],[.4,18,0],[.45,12,0],[.55,12,0],[.6,35,0],[.625,18,0],[.65,12,0],[.7917,12,0],[.8,18,0],[.85,12,0],[.875,12,0],[.9,0,0],[1,0,0]]},"a-goguma":{d:[[0,0,0],[.2083,0,0],[.25,6,0],[.2917,0,0],[.375,0,0],[.4,12,90],[.45,0,0],[.75,0,0],[.7917,12,90],[.8,12,90],[.85,0,0],[1,0,0]]},"a-krathong":{d:[[0,0,0],[.1,0,0],[.125,6,0],[.15,12,0],[.2,0,0],[.2083,0,0],[.25,6,0],[.2917,35,45],[.55,35,45],[.6,6,0],[.625,0,0],[.8,0,0],[.85,12,0],[.875,6,0],[.9,0,0],[1,0,0]]},"a-candy":{d:[[0,18,90],[.15,18,90],[.2,0,0],[.25,0,0],[.2917,18,90],[.375,18,90],[.4,0,0],[.4583,0,0],[.5,18,90],[.55,18,90],[.6,0,0],[.625,0,0],[.65,18,90],[.7083,18,90],[.75,0,0],[.8,0,0],[.85,18,90],[1,18,90]]}},"m-kpop":{"a-boba":{d:[[0,0,0],[.055,0,0],[.06,6,0],[.1,6,0],[.125,0,0],[.15,12,0],[.2083,12,0],[.25,6,0],[.2917,12,0],[.3,12,0],[.35,6,0],[.375,12,0],[.4,6,0],[.45,12,0],[.5417,12,0],[.55,6,0],[.6,12,0],[.625,6,0],[.65,6,0],[.7,0,0],[.7083,6,0],[.75,12,0],[.7917,6,0],[.875,6,0],[.9,12,0],[.94,0,0],[1,0,0]]},"a-fan":{d:[[0,18,45],[.06,18,45],[.1,35,45],[.125,18,45],[.2083,18,45],[.25,35,45],[.2917,18,45],[.5,18,45],[.5417,35,45],[.55,35,45],[.6,18,45],[.65,18,45],[.7,35,45],[.8,35,45],[.85,18,45],[1,18,45]]},"a-flower":{d:[[0,0,0],[.045,0,0],[.05,6,0],[.055,12,0],[.06,18,0],[.1,18,0],[.125,35,0],[.65,35,0],[.7,18,0],[.7083,18,0],[.75,35,0],[.9,35,0],[.94,12,0],[.945,6,0],[.95,0,0],[1,0,0]]},"a-goguma":{d:[[0,0,0],[.06,0,0],[.1,6,0],[.125,6,0],[.15,12,0],[.2083,12,0],[.25,6,0],[.2917,12,0],[.3,12,0],[.35,6,0],[.375,12,0],[.4,6,0],[.45,0,0],[.4583,0,0],[.5,12,0],[.5417,12,0],[.55,6,0],[.6,12,0],[.625,6,0],[.65,6,0],[.7,0,0],[.7083,6,0],[.75,12,0],[.7917,6,0],[.8,6,0],[.85,12,0],[.875,6,0],[.9,12,0],[.94,0,0],[1,0,0]]},"a-icecream":{d:[[0,6,0],[.1,6,0],[.125,35,0],[.65,35,0],[.7,6,0],[.8,6,0],[.85,35,0],[.9,35,0],[.94,6,0],[1,6,0]]},"a-krathong":{d:[[0,0,0],[.45,0,0],[.4583,6,0],[.5,35,45],[.8,35,45],[.85,12,0],[.875,12,0],[.9,18,0],[.94,0,0],[1,0,0]]},"a-tteok":{d:[[0,0,0],[.025,0,0],[.03,6,0],[.1,6,0],[.125,12,0],[.15,6,0],[.2,6,0],[.2083,12,0],[.25,0,0],[.2917,6,0],[.3,6,0],[.35,12,0],[.375,6,0],[.4,6,0],[.45,12,0],[.4583,12,0],[.5,6,0],[.55,6,0],[.6,12,0],[.625,6,0],[.65,6,0],[.7,0,0],[.7083,0,0],[.75,6,0],[.7917,0,0],[.8,0,0],[.85,6,0],[.965,6,0],[.97,0,0],[1,0,0]]}},"m-disco":{"a-candy":{d:[[0,18,90],[.625,18,90],[.65,0,0],[.7,18,90],[.8,18,90],[.85,0,0],[.875,18,90],[1,18,90]]},"a-fan":{d:[[0,18,45],[.15,18,45],[.2,35,45],[.2083,35,45],[.25,35,0],[.2917,35,45],[.375,35,45],[.4,18,45],[.5,18,45],[.5417,35,45],[.55,35,45],[.6,35,0],[.625,35,0],[.65,18,45],[.7,35,45],[.7083,35,45],[.75,18,45],[.85,18,45],[.875,35,45],[.9,35,45],[.94,18,45],[1,18,45]]},"a-flower":{d:[[0,0,0],[.125,0,0],[.15,6,0],[.2,35,0],[.3,35,0],[.35,12,0],[.375,6,0],[.4,0,0],[.4583,0,0],[.5,12,0],[.5417,35,0],[.625,35,0],[.65,12,0],[.7,6,0],[.7083,6,0],[.75,0,0],[.8,0,0],[.85,12,0],[.875,35,0],[.9,35,0],[.94,12,0],[.945,12,0],[.95,6,0],[.955,0,0],[1,0,0]]},"a-icecream":{d:[[0,6,0],[.15,6,0],[.2,35,0],[.25,35,0],[.2917,6,0],[.5,6,0],[.5417,35,0],[.6,35,0],[.625,6,0],[1,6,0]]},"a-krathong":{d:[[0,0,0],[.125,0,0],[.15,6,0],[.2,0,0],[.2083,0,0],[.2167,6,0],[.2208,6,0],[.225,12,0],[.25,12,0],[.2917,35,0],[.3,35,0],[.35,6,0],[.375,0,0],[.5417,0,0],[.55,6,0],[.5583,12,0],[.5958,12,0],[.6,6,0],[.625,0,0],[.875,0,0],[.8833,6,0],[.9,6,0],[.94,12,0],[.945,6,0],[.95,0,0],[1,0,0]]},"a-pinwheel":{d:[[0,12,90],[.15,12,90],[.2,35,90],[.25,35,90],[.2917,12,90],[.5,12,90],[.5417,35,90],[.6,35,90],[.625,12,90],[.85,12,90],[.875,12,0],[.9,12,0],[.94,12,90],[1,12,90]]},"a-tteok":{d:[[0,0,0],[.2,0,0],[.2083,6,0],[.25,6,0],[.2917,0,0],[.5,0,0],[.5417,6,0],[.6,6,0],[.625,0,0],[.85,0,0],[.875,6,0],[.9,6,0],[.94,0,0],[1,0,0]]}},"m-float":{"a-boba":{d:[[0,0,0],[.5,0,0],[.5415,12,0],[.65,12,0],[.7,0,0],[1,0,0]]},"a-candy":{d:[[0,18,90],[.5,18,90],[.5415,0,0],[.65,0,0],[.7,18,90],[1,18,90]]},"a-flower":{d:[[0,0,0],[.15,0,0],[.2,6,0],[.5,6,0],[.5415,12,0],[.65,12,0],[.7,6,0],[.8,6,0],[.85,0,0],[1,0,0]]},"a-krathong":{d:[[0,0,0],[.125,0,0],[.15,12,0],[.2,35,45],[.4808,35,45],[.5,18,0],[.5415,0,0],[.65,0,0],[.7,6,0],[.7085,12,0],[.75,35,0],[.8,35,0],[.85,6,0],[.875,0,0],[1,0,0]]}},"m-hiphop":{"a-fan":{d:[[0,18,45],[.035,18,45],[.04,35,45],[.25,35,45],[.2917,18,45],[.5,18,45],[.5417,35,45],[.8,35,45],[.85,18,45],[1,18,45]]},"a-flower":{d:[[0,0,0],[.25,0,0],[.2917,6,0],[.3,12,0],[.35,0,0],[.85,0,0],[.875,12,0],[.9,0,0],[1,0,0]]},"a-icecream":{d:[[0,6,0],[.25,6,0],[.2917,35,0],[.4583,35,0],[.5,6,0],[.8,6,0],[.85,35,0],[.9,35,0],[.94,6,0],[1,6,0]]},"a-pinwheel":{d:[[0,12,90],[.06,12,90],[.1,12,0],[.125,12,90],[.15,12,90],[.2,35,90],[.2083,35,90],[.25,12,90],[.5,12,90],[.5417,12,0],[.6,12,0],[.625,12,90],[.65,12,90],[.7,35,90],[.75,35,90],[.7917,12,90],[1,12,90]]},"a-tteok":{d:[[0,0,0],[.25,0,0],[.2917,6,0],[.4583,6,0],[.5,0,0],[.8,0,0],[.85,6,0],[.945,6,0],[.95,0,0],[1,0,0]]}},"m-party":{"a-hotteok":{d:[[0,0,0],[.06,0,0],[.1,35,90],[.65,35,90],[.7,0,0],[1,0,0]]},"a-krathong":{d:[[0,0,0],[.06,0,0],[.1,35,0],[.15,35,0],[.2,70,0],[.8,70,0],[.85,35,0],[.9,35,0],[.94,0,0],[1,0,0]]}},"m-idol":{"a-boba":{d:[[0,0,0],[.15,0,0],[.2,12,90],[.8,12,90],[.85,0,0],[1,0,0]]},"a-flower":{d:[[0,0,0],[.1,0,0],[.125,6,0],[.15,12,0],[.2,35,0],[.85,35,0],[.875,18,0],[.9,6,0],[.94,0,0],[1,0,0]]},"a-tteok":{d:[[0,0,0],[.055,0,0],[.06,6,0],[.95,6,0],[.955,0,0],[1,0,0]]}},"m-fan":{"a-fan":{d:[[0,18,45],[.3,18,45],[.35,35,45],[.375,18,45],[.4,18,45],[.45,35,45],[.4583,35,45],[.5,18,45],[1,18,45]]}},"m-skate":{"a-boba":{d:[[0,0,0],[.4,0,0],[.45,12,0],[.4583,12,0],[.5,0,0],[.55,0,0],[.6,12,0],[.625,0,0],[1,0,0]]},"a-fan":{d:[[0,18,45],[.4583,18,45],[.5,35,45],[.55,35,45],[.6,18,45],[.875,18,45],[.9,35,45],[.94,18,45],[1,18,45]]},"a-flower":{d:[[0,0,0],[.3,0,0],[.35,12,0],[.4,12,0],[.45,18,0],[.625,18,0],[.65,12,0],[.7083,12,0],[.75,0,0],[1,0,0]]},"a-krathong":{d:[[0,0,0],[.7,0,0],[.7083,6,0],[.75,0,0],[1,0,0]]},"a-candy":{d:[[0,18,90],[.375,18,90],[.4,0,0],[.65,0,0],[.7,18,90],[1,18,90]]}},"m-flex":{"a-balloon":{d:[[0,6,0],[.3,6,0],[.35,18,0],[.375,18,0],[.4,6,0],[.4585,6,0],[.5,12,0],[.5415,35,0],[.625,35,0],[.65,18,0],[.7085,18,0],[.75,35,0],[.7915,18,0],[.8,18,0],[.85,6,0],[.875,12,0],[.9,6,0],[1,6,0]]},"a-boba":{d:[[0,0,0],[.15,0,0],[.2,35,0],[.9,35,0],[.94,0,0],[1,0,0]]},"a-fan":{d:[[0,18,45],[.06,18,45],[.1,35,45],[.3,35,45],[.35,18,45],[.4,18,45],[.45,35,45],[.5,35,45],[.5415,18,45],[.6,18,45],[.625,35,45],[.7085,35,45],[.75,18,45],[.8,18,45],[.85,35,45],[.9,35,45],[.94,18,45],[1,18,45]]},"a-flower":{d:[[0,0,0],[.06,0,0],[.1,12,0],[.15,12,0],[.2,35,0],[.3,35,0],[.35,18,0],[.4,18,0],[.45,35,0],[.5,35,0],[.5415,18,0],[.6,18,0],[.625,35,0],[.7085,35,0],[.75,18,0],[.8,18,0],[.85,35,0],[.9,35,0],[.94,12,0],[.945,6,0],[.95,0,0],[1,0,0]]},"a-goguma":{d:[[0,0,0],[.1,0,0],[.125,6,0],[.15,0,0],[.2085,0,0],[.25,6,0],[.3,6,0],[.35,0,0],[.4,0,0],[.45,6,0],[.5,6,0],[.5415,0,0],[.625,0,0],[.65,6,0],[.7085,6,0],[.75,0,0],[.8,0,0],[.85,6,0],[.875,0,0],[1,0,0]],hide:[[455,505]]},"a-icecream":{d:[[0,6,0],[.2085,6,0],[.25,35,0],[.3,35,0],[.35,6,0],[.4,6,0],[.45,35,0],[.7085,35,0],[.75,6,0],[1,6,0]]},"a-krathong":{d:[[0,0,0],[.055,0,0],[.06,6,0],[.1,35,45],[.15,35,45],[.2,70,45],[.75,70,45],[.7915,35,45],[.875,35,45],[.9,18,0],[.94,0,0],[1,0,0]],hide:[[1650,1725]]},"a-pinwheel":{d:[[0,18,45],[.15,18,45],[.2,35,45],[.2085,35,45],[.25,18,45],[.3,18,45],[.35,35,45],[.4,35,45],[.45,18,45],[.5,18,45],[.5415,35,45],[.625,35,45],[.65,18,45],[.7085,18,45],[.75,35,45],[.8,35,45],[.85,18,45],[1,18,45]]},"a-sparkler":{d:[[0,12,0],[.3,12,0],[.35,35,0],[.4,35,0],[.45,12,0],[.5,12,0],[.5415,35,0],[.6,35,0],[.625,12,0],[.7085,12,0],[.75,35,0],[.8,35,0],[.85,12,0],[1,12,0]]},"a-tteok":{d:[[0,0,0],[.1,0,0],[.125,6,0],[.15,0,0],[.2085,0,0],[.25,6,0],[.3,6,0],[.35,0,0],[.4,0,0],[.45,6,0],[.5,6,0],[.5415,0,0],[.625,0,0],[.65,6,0],[.7085,6,0],[.75,0,0],[1,0,0]]},"a-candy":{d:[[0,18,90],[.06,18,90],[.1,0,0],[.125,18,90],[.875,18,90],[.9,0,0],[.94,18,90],[1,18,90]]}},"m-butt":{"a-icecream":{d:[[0,6,0],[.15,6,0],[.19,35,0],[.8,35,0],[.85,6,0],[1,6,0]]},"a-fan":{d:[[0,18,45],[.06,18,45],[.1,35,45],[.125,18,45],[.875,18,45],[.9,35,45],[.94,18,45],[1,18,45]]}},"m-faint":{"a-boba":{d:[[0,0,0],[.1,0,0],[.125,6,0],[.15,12,0],[.2,0,0],[1,0,0]]},"a-flower":{d:[[0,0,0],[.06,0,0],[.1,6,0],[.125,18,0],[.15,35,0],[.2082,35,0],[.25,6,0],[.2918,0,0],[1,0,0]]},"a-krathong":{d:[[0,0,0],[.055,0,0],[.06,12,90],[.1,0,0],[.4,0,0],[.4464,6,0],[.8,6,0],[.85,0,0],[1,0,0]]},"a-tteok":{d:[[0,0,0],[.125,0,0],[.15,6,0],[.2,0,0],[.2082,6,0],[.25,0,0],[.2918,6,0],[.3,6,0],[.35,0,0],[1,0,0]]},"a-candy":{d:[[0,18,90],[.3,18,90],[.35,0,0],[.4,0,0],[.4464,35,-45],[.8,35,-45],[.85,0,0],[.875,0,0],[.9,18,90],[1,18,90]]}},"m-balloon":{"a-flower":{d:[[0,0,0],[.2918,0,0],[.3,6,0],[.35,0,0],[.5418,0,0],[.55,6,0],[.6,6,0],[.625,0,0],[1,0,0]]},"a-krathong":{d:[[0,0,0],[.2082,0,0],[.25,6,0],[.2918,0,0],[.35,0,0],[.375,6,0],[.4,0,0],[.4643,0,0],[.5,6,0],[.5418,35,45],[.6,35,45],[.625,12,0],[.65,0,0],[.8,0,0],[.85,12,0],[.875,0,0],[1,0,0]]}},"m-run":{"a-boba":{d:[[0,0,0],[.15,0,0],[.2,12,90],[.208,12,90],[.25,6,0],[.292,0,0],[.458,0,0],[.5,6,0],[.542,12,90],[.55,12,90],[.6,0,0],[1,0,0]]},"a-fan":{d:[[0,18,45],[.55,18,45],[.6,35,45],[.9,35,45],[.94,18,45],[1,18,45]]},"a-flower":{d:[[0,0,0],[.06,0,0],[.1,6,0],[.125,0,0],[.15,12,90],[.2,35,90],[.55,35,90],[.6,12,90],[.625,0,0],[.65,6,0],[.7,0,0],[.8,0,0],[.85,6,0],[.9,6,0],[.94,0,0],[1,0,0]]},"a-goguma":{d:[[0,0,0],[.25,0,0],[.292,12,90],[.458,12,90],[.5,0,0],[1,0,0]]},"a-krathong":{d:[[0,0,0],[.208,0,0],[.25,6,0],[.5,6,0],[.542,0,0],[1,0,0]]},"a-pinwheel":{d:[[0,18,45],[.708,18,45],[.75,35,45],[.9,35,45],[.94,18,45],[1,18,45]]},"a-tteok":{d:[[0,0,0],[.005,6,0],[.06,6,0],[.1,12,0],[.15,12,0],[.2,18,0],[.55,18,0],[.6,12,0],[.65,12,0],[.7,6,0],[.995,6,0],[1,0,0]]}},"m-leap":{"a-flower":{d:[[0,0,0],[.005,6,0],[.05,6,0],[.055,12,0],[.06,12,0],[.1,12,90],[.9,12,90],[.94,12,0],[.945,12,0],[.95,6,0],[.995,6,0],[1,0,0]]},"a-krathong":{d:[[0,0,0],[.125,0,0],[.15,12,90],[.2,35,90],[.8,35,90],[.85,12,90],[.875,0,0],[1,0,0]]},"a-pinwheel":{d:[[0,18,45],[.06,18,45],[.1,35,45],[.9,35,45],[.94,18,45],[1,18,45]]},"a-tteok":{d:[[0,0,0],[.005,6,0],[.06,6,0],[.1,12,0],[.9,12,0],[.94,6,0],[.995,6,0],[1,0,0]]}},"m-drop":{"a-boba":{d:[[0,0,0],[.005,6,0],[.995,6,0],[1,0,0]]},"a-fan":{d:[[0,18,45],[.06,18,45],[.1,35,45],[.9,35,45],[.94,18,45],[1,18,45]]},"a-flower":{d:[[0,0,0],[.005,6,0],[.01,12,0],[.015,18,0],[.985,18,0],[.99,12,0],[.995,6,0],[1,0,0]]},"a-candy":{d:[[0,18,90],[.06,18,90],[.1,0,0],[.9,0,0],[.94,18,90],[1,18,90]]}},"m-ouch":{"a-boba":{d:[[0,0,0],[.005,6,0],[.01,12,0],[.99,12,0],[.995,6,0],[1,0,0]]},"a-flower":{d:[[0,0,0],[.005,6,0],[.995,6,0],[1,0,0]]},"a-candy":{d:[[0,18,90],[.06,18,90],[.1,0,0],[.9,0,0],[.94,18,90],[1,18,90]]}}};var Zc={f:{e:{"e-3d":[0,0,.003],"e-heart":[0,0,.0015],"e-star":[0,0,.002],"e-sticker":[0,-.00141,.00141],"e-sun":[0,0,.0015]},x:{"h-beanie|x-cherry":[.0099,.0099,0],"h-beanie|x-flower":[-.00953,.00953,.00953],"h-beanie|x-heart":[.00955,.00955,0],"h-beanie|x-holly":[.00404,.00404,.00404],"h-beanie|x-star":[.00808,.00808,.00808],"h-beanie|x-thaipin":[.00635,.00635,.00635],"h-bow|x-ribbon":[-87e-5,87e-5,-87e-5],"h-cap|x-cherry":[.01167,.01167,0],"h-cap|x-flower":[-.01202,.01202,0],"h-cap|x-heart":[.00884,.00884,0],"h-cap|x-holly":[.00354,.00354,0],"h-cap|x-star":[.01025,.01025,0],"h-cap|x-thaipin":[0,.0155,0],"h-chef|x-flower":0,"h-chef|x-heart":0,"h-chef|x-holly":0,"h-chef|x-star":0,"h-flowers|x-cherry":[.01768,.01768,0],"h-flowers|x-flower":[-.01909,.01909,0],"h-flowers|x-heart":[.00693,.00693,-.00693],"h-flowers|x-holly":[0,.0145,0],"h-flowers|x-star":[0,.022,0],"h-flowers|x-thaipin":[.01559,.01559,.01559],"h-santa|x-cherry":[.00808,.00808,.00808],"h-santa|x-heart":[.0101,.0101,.0101],"h-santa|x-holly":[.00778,.00778,0],"h-santa|x-star":[.0101,.0101,.0101],"h-santa|x-thaipin":[.01097,.01097,.01097],"h-straw|x-cherry":[.0145,.0145,0],"h-straw|x-flower":[-.02121,0,.02121],"h-straw|x-heart":[.01662,0,.01662],"h-straw|x-holly":[.0185,0,0],"h-straw|x-star":[.01617,.01617,.01617],"h-straw|x-thaipin":[.01556,.01556,0],"h-witch|x-cherry":[.00404,.00404,.00404],"h-witch|x-flower":[-.00895,.00895,.00895],"h-witch|x-heart":[.00664,.00664,.00664],"h-witch|x-holly":[.0026,.0026,.0026],"h-witch|x-star":[.00722,.00722,.00722],"h-witch|x-thaipin":[.0046,.0046,0]},c:[-1e-5,.15085,-3e-4],r:{"r-bob|h-bunny":[.935,.98,.935,.00261,-.00957],"r-bun|h-bunny":[.835,.895,.835,.00522,.0213,0],"r-long|h-bunny":[1,.95,1,-.00261,-.00587,-.0349],"r-pony|h-bunny":[.85,.89,.85,.00261,.01196,-.0349],"r-short|h-bunny":[.87,.985,.87,87e-5,-.01543,-.0349],"r-spiky|h-bunny":[.82,1.035,.82,.00609,-.01283,0],"r-swept|h-bunny":[.92,.925,.92,87e-5,-.01283,0],"r-twin|h-bunny":[.895,.875,.895,.00435,.01957,.0349],"r-wave|h-bunny":[.995,.95,.995,0,.00413,0],"r-bob|h-cat":[.95,.95,.95,-.00174,-87e-5,-.0698],"r-bun|h-cat":[.85,.965,.85,-.00696,.04043,0],"r-long|h-cat":[1,.92,1,.00435,-.00435],"r-pony|h-cat":[.85,.895,.85,87e-5,.01783,-.0349],"r-short|h-cat":[.85,.96,.85,.00522,-.00522,-.1396],"r-spiky|h-cat":[.835,1.055,.835,-.00348,-.01283,0],"r-swept|h-cat":[.935,.925,.935,87e-5,-.00609,-.1396],"r-twin|h-cat":[1.105,.86,1.105,.00609,.02043,0],"r-wave|h-cat":[.995,.95,.995,0,-.00261],"r-bob|h-flowers":[.995,.875,.995,87e-5,87e-5],"r-bun|h-flowers":[.845,1.085,.845,-.00348,.00174,-.0698],"r-long|h-flowers":[.94,1.105,.94,0,-.00174],"r-pony|h-flowers":[.855,1.075,.855,-87e-5,.03957,.2094],"r-short|h-flowers":[.895,1.09,.895,.00522,.00522],"r-spiky|h-flowers":[.955,.85,.955,0,-87e-5,-.0349],"r-swept|h-flowers":[.985,.82,.985,.00348,0,-.1047],"r-twin|h-flowers":[.915,1.075,.915,0,.00826,0],"r-wave|h-flowers":[.94,1.085,.94,.00174,-.00174],"r-bob|x-cherry":[-.00387,-.0031,-.00162],"r-bun|x-cherry":[-.00355,-.00284,-.00148],"r-long|x-cherry":[-.00355,-.00284,-.00148],"r-pony|x-cherry":[-.00355,-.00284,-.00148],"r-short|x-cherry":[-.00355,-.00284,-.00148],"r-spiky|x-cherry":[-.00549,-.00439,-.00229],"r-swept|x-cherry":[-.00743,-.00593,-.0031],"r-twin|x-cherry":[-.00355,-.00284,-.00148],"r-wave|x-cherry":[-.00129,-.00103,-54e-5],"r-bob|x-flower":[93e-5,-82e-5,-4e-4],"r-bun|x-flower":[62e-5,-55e-5,-27e-5],"r-long|x-flower":[62e-5,-55e-5,-27e-5],"r-pony|x-flower":[62e-5,-55e-5,-27e-5],"r-short|x-flower":[62e-5,-55e-5,-27e-5],"r-spiky|x-flower":[.0031,-.00274,-.00134],"r-swept|x-flower":[.00465,-.00411,-.002],"r-twin|x-flower":[62e-5,-55e-5,-27e-5],"r-bob|x-heart":[-.00278,-.00249,-.00119],"r-bun|x-heart":[-.00247,-.00221,-.00106],"r-long|x-heart":[-.00247,-.00221,-.00106],"r-pony|x-heart":[-.00247,-.00221,-.00106],"r-short|x-heart":[-.00247,-.00221,-.00106],"r-spiky|x-heart":[-.0037,-.00331,-.00159],"r-swept|x-heart":[-.0071,-.00635,-.00305],"r-twin|x-heart":[-.00247,-.00221,-.00106],"r-wave|x-heart":[-.00154,-.00138,-66e-5],"r-bob|x-holly":[-.00775,-.00687,-.00329],"r-bun|x-holly":[-.00806,-.00715,-.00342],"r-long|x-holly":[-.00806,-.00715,-.00342],"r-pony|x-holly":[-.00806,-.00715,-.00342],"r-short|x-holly":[-.00806,-.00715,-.00342],"r-spiky|x-holly":[-.00899,-.00797,-.00382],"r-swept|x-holly":[-.01209,-.01072,-.00513],"r-twin|x-holly":[-.00775,-.00687,-.00329],"r-wave|x-holly":[-.00682,-.00605,-.0029],"r-bob|x-ribbon":[.965,.96,.965,-.00348,-.00435,-.0349],"r-bun|x-ribbon":[.88,.895,.88,.00435,.02565,0],"r-long|x-ribbon":[1.005,.95,1.005,0,-.005,-.0349],"r-pony|x-ribbon":[.88,.89,.88,.00435,.01783,.0349],"r-short|x-ribbon":[.895,.95,.895,.00609,-.00435,-.0698],"r-spiky|x-ribbon":[.845,1.06,.845,-.00435,.00565,.0698],"r-swept|x-ribbon":[.945,.92,.945,.00348,-.005,-.0349],"r-twin|x-ribbon":[.915,.925,.915,-.00348,.01543,.0349],"r-wave|x-ribbon":[.99,.95,.99,87e-5,-.00696],"r-bob|x-star":[-.0028,-.00246,-.00119],"r-bun|x-star":[-.00249,-.00219,-.00106],"r-long|x-star":[-.00249,-.00219,-.00106],"r-pony|x-star":[-.00249,-.00219,-.00106],"r-short|x-star":[-.00249,-.00219,-.00106],"r-spiky|x-star":[-.00373,-.00328,-.00159],"r-swept|x-star":[-.00716,-.00629,-.00304],"r-twin|x-star":[-.00249,-.00219,-.00106],"r-wave|x-star":[-.00156,-.00137,-66e-5],"r-bob|x-thaipin":[-.00555,-.00479,-.00274],"r-bun|x-thaipin":[-.00555,-.00479,-.00274],"r-long|x-thaipin":[-.00555,-.00479,-.00274],"r-pony|x-thaipin":[-.00555,-.00479,-.00274],"r-short|x-thaipin":[-.00555,-.00479,-.00274],"r-spiky|x-thaipin":[-.00709,-.00613,-.0035],"r-swept|x-thaipin":[-.01078,-.00932,-.00532],"r-twin|x-thaipin":[-.00524,-.00453,-.00259],"r-wave|x-thaipin":[-.00493,-.00426,-.00243],"r-bob|h-earmuff":[.965,1,1,0,0,0],"r-bun|h-earmuff":[.88,1.115,1.115,0,.01304,0],"r-long|h-earmuff":[.995,1,1,0,0,0],"r-pony|h-earmuff":[.86,1,1,0,0,0],"r-short|h-earmuff":[.91,1.005,1.005,0,0,0],"r-spiky|h-earmuff":[.92,1.115,1.115,.00174,-.00217,0],"r-swept|h-earmuff":[.945,1,1,0,0,0],"r-twin|h-earmuff":[1.115,1,1,0,0,0]}},m:{e:{"e-3d":[0,0,.003],"e-heart":[0,0,.0015],"e-sun":[0,0,.0015]},x:{"h-beanie|x-cherry":[.0099,.0099,0],"h-beanie|x-flower":[-.00953,.00953,.00953],"h-beanie|x-heart":[.00955,.00955,0],"h-beanie|x-holly":[.00495,.00495,0],"h-beanie|x-star":[.00955,.00955,0],"h-beanie|x-thaipin":[.00606,.00606,.00606],"h-bow|x-ribbon":[-87e-5,87e-5,-87e-5],"h-cap|x-cherry":[.01167,.01167,0],"h-cap|x-flower":[-.01202,.01202,0],"h-cap|x-heart":[.00849,.00849,0],"h-cap|x-holly":[.00354,.00354,0],"h-cap|x-star":[.01025,.01025,0],"h-cap|x-thaipin":[0,.0155,0],"h-chef|x-flower":0,"h-chef|x-heart":0,"h-chef|x-holly":0,"h-chef|x-star":0,"h-flowers|x-cherry":[.01768,.01768,0],"h-flowers|x-flower":[-.01909,.01909,0],"h-flowers|x-heart":[.00693,.00693,-.00693],"h-flowers|x-holly":[0,.0145,0],"h-flowers|x-star":[0,.022,0],"h-flowers|x-thaipin":[.01559,.01559,.01559],"h-santa|x-cherry":[.00808,.00808,.00808],"h-santa|x-heart":[.0101,.0101,.0101],"h-santa|x-holly":[.00778,.00778,0],"h-santa|x-star":[.0101,.0101,.0101],"h-santa|x-thaipin":[.01097,.01097,.01097],"h-straw|x-cherry":[.0145,.0145,0],"h-straw|x-flower":[-.02121,0,.02121],"h-straw|x-heart":[.01662,0,.01662],"h-straw|x-holly":[.0185,0,0],"h-straw|x-star":[.01588,.01588,.01588],"h-straw|x-thaipin":[.01556,.01556,0],"h-witch|x-cherry":[.00404,.00404,.00404],"h-witch|x-flower":[-.00895,.00895,.00895],"h-witch|x-heart":[.00693,.00693,.00693],"h-witch|x-holly":[.00354,.00354,0],"h-witch|x-star":[.00884,.00884,0],"h-witch|x-thaipin":[.0046,.0046,0]},c:[-1e-5,.14879,-29e-5],r:{"r-bob|h-bunny":[.95,.98,.95,.00261,.0087,.0349],"r-bun|h-bunny":[.88,.865,.88,87e-5,.00739,.0698],"r-long|h-bunny":[.985,.965,.985,-.00522,-.00413,-.0349],"r-pony|h-bunny":[.855,.89,.855,.00348,.00739,.0349],"r-short|h-bunny":[.885,.97,.885,0,-.00522,-.0698],"r-spiky|h-bunny":[.835,1.065,.835,87e-5,-.01261,0],"r-swept|h-bunny":[.945,.92,.945,87e-5,.0137,0],"r-twin|h-bunny":[.91,.87,.91,87e-5,.0187,.0698],"r-wave|h-bunny":[1,.975,1,.00261,-.005,0],"r-bob|h-cat":[.95,.975,.95,.00261,-.00261,-.0349],"r-bun|h-cat":[.845,.94,.845,-87e-5,.0213,0],"r-long|h-cat":[1.005,.92,1.005,.00435,-.01,0],"r-pony|h-cat":[.85,.885,.85,.00261,.01043],"r-short|h-cat":[.855,.99,.855,87e-5,-.00609,-.0698],"r-spiky|h-cat":[.83,1.04,.83,-87e-5,-.0037,-.0349],"r-swept|h-cat":[.94,.925,.94,-87e-5,-.005,-.1571],"r-twin|h-cat":[1.045,.885,1.045,-87e-5,.02043,0],"r-wave|h-cat":[1.01,.95,1.01,0,.00174],"r-bob|h-flowers":[1.005,.845,1.005,.00261,0],"r-bun|h-flowers":[.855,1.03,.855,0,.00674,-.0349],"r-long|h-flowers":[.94,1.07,.94,87e-5,0],"r-pony|h-flowers":[.85,1.03,.85,0,.03348,.2094],"r-short|h-flowers":[.94,.89,.94,0,87e-5,-.1396],"r-spiky|h-flowers":[.895,1.07,.895,.00174,.02043,0],"r-swept|h-flowers":[.915,1.06,.915,.00696,-.00326,.0349],"r-twin|h-flowers":[.91,1.04,.91,0,0,.0698],"r-wave|h-flowers":[.95,1.085,.95,.00696,0],"r-bob|x-cherry":[-.00321,-.0026,-.00134],"r-bun|x-cherry":[-.00354,-.00286,-.00148],"r-long|x-cherry":[-.00354,-.00286,-.00148],"r-pony|x-cherry":[-.00354,-.00286,-.00148],"r-short|x-cherry":[-.00482,-.0039,-.00201],"r-spiky|x-cherry":[-.00482,-.0039,-.00201],"r-swept|x-cherry":[-.00739,-.00599,-.00309],"r-twin|x-cherry":[-.00321,-.0026,-.00134],"r-wave|x-cherry":[-.00129,-.00104,-54e-5],"r-bob|x-flower":[93e-5,-83e-5,-4e-4],"r-bun|x-flower":[31e-5,-28e-5,-13e-5],"r-long|x-flower":[31e-5,-28e-5,-13e-5],"r-pony|x-flower":[31e-5,-28e-5,-13e-5],"r-short|x-flower":[.00401,-.00359,-.00173],"r-spiky|x-flower":[.00401,-.00359,-.00173],"r-swept|x-flower":[.00463,-.00414,-.00199],"r-twin|x-flower":[62e-5,-55e-5,-27e-5],"r-bob|x-heart":[-.00276,-.0025,-.00118],"r-bun|x-heart":[-.00246,-.00223,-.00105],"r-long|x-heart":[-.00246,-.00223,-.00105],"r-pony|x-heart":[-.00246,-.00223,-.00105],"r-short|x-heart":[-.00399,-.00362,-.00171],"r-spiky|x-heart":[-.00399,-.00362,-.00171],"r-swept|x-heart":[-.00706,-.0064,-.00303],"r-twin|x-heart":[-.00246,-.00223,-.00105],"r-wave|x-heart":[-.00154,-.00139,-66e-5],"r-bob|x-holly":[-.00771,-.00692,-.00327],"r-bun|x-holly":[-.00802,-.0072,-.00341],"r-long|x-holly":[-.00802,-.0072,-.00341],"r-pony|x-holly":[-.00802,-.0072,-.00341],"r-short|x-holly":[-.00926,-.00831,-.00393],"r-spiky|x-holly":[-.00926,-.00831,-.00393],"r-swept|x-holly":[-.01203,-.0108,-.00511],"r-twin|x-holly":[-.00771,-.00692,-.00327],"r-wave|x-holly":[-.00648,-.00582,-.00275],"r-bob|x-ribbon":[.97,.95,.97,-.00261,-.00261,-.0349],"r-bun|x-ribbon":[.855,.91,.855,.00261,.02391,0],"r-long|x-ribbon":[1.01,.925,1.01,.00522,.00674,.0349],"r-pony|x-ribbon":[.885,.9,.885,.00261,.01783,.0349],"r-short|x-ribbon":[.89,.95,.89,.00435,-.01435,-.0349],"r-spiky|x-ribbon":[.82,1.07,.82,-.00261,-22e-5,.0698],"r-swept|x-ribbon":[.94,.92,.94,.00522,0,-.0524],"r-twin|x-ribbon":[.935,.87,.935,0,.01696,0],"r-wave|x-ribbon":[.995,.95,.995,-87e-5,-.00696],"r-bob|x-star":[-.00279,-.00248,-.00118],"r-bun|x-star":[-.00248,-.0022,-.00105],"r-long|x-star":[-.00248,-.0022,-.00105],"r-pony|x-star":[-.00248,-.0022,-.00105],"r-short|x-star":[-.00433,-.00386,-.00184],"r-spiky|x-star":[-.00433,-.00386,-.00184],"r-swept|x-star":[-.00681,-.00606,-.00289],"r-twin|x-star":[-.00248,-.0022,-.00105],"r-wave|x-star":[-.00155,-.00138,-66e-5],"r-bob|x-thaipin":[-.00552,-.00483,-.00272],"r-bun|x-thaipin":[-.00552,-.00483,-.00272],"r-long|x-thaipin":[-.00552,-.00483,-.00272],"r-pony|x-thaipin":[-.00552,-.00483,-.00272],"r-short|x-thaipin":[-.00705,-.00618,-.00348],"r-spiky|x-thaipin":[-.00705,-.00618,-.00348],"r-swept|x-thaipin":[-.01073,-.0094,-.0053],"r-twin|x-thaipin":[-.00552,-.00483,-.00272],"r-wave|x-thaipin":[-.00491,-.0043,-.00242],"r-bob|h-earmuff":[.965,1,1,0,0,0],"r-bun|h-earmuff":[.88,1.115,1.115,0,.01087,0],"r-long|h-earmuff":[.995,1,1,0,0,0],"r-pony|h-earmuff":[.86,1,1,0,0,0],"r-short|h-earmuff":[.915,1.005,1.005,0,0,0],"r-spiky|h-earmuff":[.935,1.12,1.12,0,-.00652,.1047],"r-swept|h-earmuff":[.94,1,1,0,0,0],"r-twin|h-earmuff":[1.12,1,1,0,0,0]}}};var Fs={f:{c:[-6e-6,.150847,-302e-6],t:{"r-bun|x-cherry":"CnEf3of36f36f4NDLGf6qf3of4NfzmfsXfraDuHfhrf1Nf9sf9fftTfrafqtESHfhrfhrf9zf9Rfrrfp_fqtE2Hfhrfvvf0Qf3lfw-fq1fp_"},b:{"r-bob|h-bunny":"BEBEFodvd8eLedexfIfdfvf_gMgWgegjgmgmgkgggZgQgEf2flfUfGe6exerenemenereye7fHfVfmf3gGgSgbgigmgogngjgdgUgJf7fqfXfBeseaeKd9dy","r-bob|h-cat":"BEBEFodGdPdbdpd6eOeke9fXfvgEgXgng0g_hHhNhQhRhPhMhGhAg6gygoghgdgbgcgfglgug0g8hEhLhPhRhQhNhIhAg2gpgagIfzfcfCeqeVeCdydkdZdR","r-bob|h-flowers":"AAAAFogXgXgXgYgYgYgYgYgYgZgZgZgZgZgYgYgYgYgXgWgWgVgVgUgTgTgSgQgOgMgIgDf9f0ftfofjfffbfYfWfWfXfZfbfcfcfbfafafafbfcfefgfjfpfxf7gCgIgMgPgRgSgTgTgTgTgSgSgSgSgTgUgUgVgWgWgXgXgXgXgXgXgXgXgXgXgX","r-bob|x-ribbon":"BEBEFocuc6dIdZdseCebe2fRfpf_gSgjgxg8hFhLhPhQhPhLhFg9g1gsgigagVgTgUgWgcgkgvg7hEhLhPhRhQhMhGg9gygkgTgAfqfSe3edeGdydhdSdGc8","r-bun|h-bunny":"BEBEFofSfTfTfTfVfbflf0gHgfg3hKhZhkhrhthrhkhZhThQhThZhkhqhshuh1h3h1huhjhUhBgwgkgcgYgZgegngyg5g7g5gygngYgFfyflfbfWfVfVfVfV","r-bun|h-cat":"BEB0D0iTiTiTiTiTiTiTiUiViXiZich0ici1i2i1ixiqihiViHh2hnhahPhHhChAhAhChIhQhahnh3iFiRiaihilimiliOhqiTiQiOiMiLiKiKiKiKiKiKiK","r-bun|h-flowers":"AAAAFoeReTeaele0fFfRfZfhfmfqftfvfwfxfxfxfyf2f_gMgegzhOhqiCiWiliwi5jAjEjHjJjKjKjKjKjKjKjKjKjKjKjKjKjKjKjKjKjKjKjKjKjKjKjJjIjGjCi9i1isifiNh3hdg_glgQgAf0fsfofmflfkfkfjfifhfefafVfOfDezekeZeT","r-bun|x-ribbon":"BEBEFodsdtdtdudzd8eJebexfLfqgIgig3hIhVhdhhhmhthvhthmhbhMg8gxgpgjgcgWgQgKgFgDgDgDgFgLgVgggngpgngggVgGfzfbe-ekeOd8dvdmdhdg","r-long|h-bunny":"BEBEFofcfdfffiflfrfyf4f9gCgGgKgNgQgTgXgegkgogqgqgngigagQgHgBf9f8f9gBgIgRgbgjgogrgrgqgmghgbgWgSgPgLgHgDf-f5f0fvfrfoflfkfj","r-long|h-cat":"BEBEFofmfmfnfpfsfvfyf1f4f7f9f_gCgEgHgLgSgZghgpgyg4g8g9g7g3gwgrgpgpgsgyg2g3g2gygrgkgegYgSgMgJgGgDgBf-f8f5f3f0fyfwfuftfsfr","r-long|h-flowers":"AAAAFofhfhfififjflfmfofpfqfsftfvfwfxfyfzf0f1f2f3f5f6f8f-gAgCgEgHgJgKgMgNgOgOgPgPgPgPgPgQgQgRgSgTgUgUgVgWgWgWgWgWgWgWgWgWgVgUgSgPgMgJgGgCf_f8f6f4f2f1f0fzfyfxfwfwfvfuftfsfqfpfnfmflfjfififh","r-long|x-ribbon":"BEBEFofkfkfjfjfjfmfrfxf4f-gDgHgKgNgPgSgWgdgiglgmgkgggZgQgFf9f4f1f1f4f9gFgPgXgdggghgfgbgUgPgNgLgJgHgEgBf8f2fwfrfofnfofpfq","r-pony|h-bunny":"BEBEFofNfNfLfLfOfTfbflfxf6gBgFgIgKgMgOgRgSgSgRgOgNgMgLgLgLgKgKgJgJgKgLgOgRgWgagfgjgngpgrgqgoglgfgZgQgEf2fqfhfbfXfVfWfafb","r-pony|h-cat":"BEBEFoe2e2e6e_fHfSfgfsf1f8gAgCgDgHgNgWghgvhAhOhahjhqhuhvhuhqhjhchYhXhYhbhfhhhghchWhNhCg1grgjgdgWgNgBfzfkfYfPfIfEfCfDfFfG","r-pony|h-flowers":"AAAAFogogogngngmglgjghgegagVgPgJgCf7f1fufofjfffbfYfWfUfTfRfPfMfIfDe6eseaeEdpdKcmcDbjbIayafaRaIaCaCaFaMaYaoa9bWbzcUc5dad2eOehewe7fBfDfEfFfHfJfMfQfVfafgflfrfxf3f-gEgKgQgVgageghgjglgmgngngo","r-pony|x-ribbon":"BECCFoh6h6h6h6h6h6h6h6h5h4h2hyhthlhahNgnhIhchlhshwhxhwhshlhchQhCg0gpghgagUgQgNgKgIgGgEgCf-f5fyfofcfNe9evekebeVeReQeSeUeW","r-short|h-bunny":"BEBEFoepepereye8fLfff1gGgTgdgjglgjgdgVgJf4fjfSfFe8e4e4e9fGfRfXfZfXfQfFe8e3e2e6fCfPfgf1gHgUgdgjglgjgdgUgHf2fgfPfCe5e1e0e0","r-short|h-cat":"BEBEFofcfcfbfdfkfwf_gTgmg0g_hFhHhFg_g0glgSf_fyfofjfifmfuf1f3f1fyftfofffWfSfSfXffftf-gUgng1hAhGhIhGhAg2gogWgEf2ftfofofsft","r-short|h-flowers":"AAAAFofmfmfmflflflflflfkfjfifhfffdfbfZfWfSfPfOfQfVfcfmfyf-gIgPgUgWgXgYgZgZgZgZgZgYgYgXgWgVgUgUgVgWgXgYgagbgcgdgdgegegegegegdgcgbgZgVgOgFf5frfgfXfRfNfMfOfSfWfafdfffhfifjfkflflflflflfmfmfm","r-short|x-ribbon":"BEBEFoeIeHeGeFeJeReeevfEfXfmfyf6f-f-f6fxflfefbfcfafbfgfqf4gDgJgLgJgDf4fpfbfRfLfKfNfUfgfuf3f8f9f6fzfnfYfFexeieXeRePeReUeV","r-spiky|h-bunny":"BEByD0jejejejejejdjcjajWjRjLjCiVh0eTdndRdQdQdcd-efeqefd-dTc8c8c8c8c8dKdteOeZeOdtdWdVdVdVdreWhtiJi8jEjKjOjRjTjUjUjUjUjVjV","r-spiky|h-cat":"BEB0D2jNjNjMjMjMjMjLjJjGjCi8i0iFhqgifJePdzd2eXfXgTgwgvgQfSezeJd9eQfBgNg7hKg7gNfOePdudseIfDgchuiOi5jCjIjNjRjTjUjVjVjVjVjV","r-spiky|h-flowers":"AAAAFocpcpcpcpcqcqcrcuc4dKdieBenfJflf6gIgPgPgPgOgOgOgOgNgNgLgDgBgHgTgcgjgpgugyg1g4g6g8g9g_hAhBhBhBhChChChChChChBhAg_g9g5g0gtgkgdgYgWgTgRgQgOgNgMgLgJgIgHgHgBf0fgfFejd-dfdIc3cucrcqcqcpcpcp","r-spiky|x-ribbon":"BEB0D0igigigigigifieibiXiRiIh9hGgpfbe5emekewfNf5gdgyg3hHhmiHiZibiYiFhjg-gogigWf6fPe0epetfBfkgwhGh7iGiPiViZicidieieieieie","r-swept|h-bunny":"BEBEFoczc9dKdadseBeYezfNfkf5gLgbgogyg6g_hChChAg7g0gqgegSgKgDgAf_gAgFgLgVghgtg2g9hBhDhCg_g5gxgmgZgJf2fhfJeveXeCdwdgdTdIdA","r-swept|h-cat":"BEBEFocfcrc6dLdfd1eOeqfEfbfwgCgSgfgqgzg6hAhEhHhJhKhLhJhFg-g4g0gzg1g5g_hGhKhLhKhIhGhEhAg7gzgqgfgSgCfwfbfEeqeQd5dkdSdDc2cs","r-swept|h-flowers":"AAAAFofqfqfqfqfqfqfqfrfrfsfsftfufvfwfxfyf0f2f5f7f-gBgDgFgHgJgLgNgPgSgVgagjg0hIhbhsh7iBiAh4hrhUgygFfWeyeYeIeDeJeYeyfXfxgAgFgIgKgLgMgMgLgKgIgGgEgBf_f8f6f3f1f0fyfxfwfvfuftftfsfsfsfrfrfrfrfq","r-swept|x-ribbon":"BEBEEAcIcScfcvdBdWdueIeke-fVfqf8gLgYgigqgvgygygwgrgkgagOgFf_f6f5f6f-gEgNgZgjgrgwgzgzgwgrgjgZgMf8fqe7eDeiegedecebeaeaeZeZ","r-twin|h-bunny":"BEB4DyglglglglglglgmgmgmgngogrgtgSgrg5hChNhbhrh5iFiOiViZiaiZiViUiWiaibiaiWiPiGh6hshbhMhAg3gzgZgpgmgjgigggggfgfgfgfgfgfgf","r-twin|h-cat":"BEB2DqapapapapapaoamajafaZaSaHZ5aOcgeeexfBfOfZfjfwf_gNgZgigpgtgugtgpgigZgNf_fufffNe5eicNZZZGapbabibobtbwbybzb0b0b0b0b0b0","r-twin|h-flowers":"AAAAFocKcKcKcKcKcKcJcIcHcFcDcBb-b7b7cAcJcXcpc_dZd4eYezfKfcfqf0f5f6f6f6f6f6f6f6f6f5f5f4f3f1f0fzfyfyfyfyfzf1f3f4f6f8f9f-f_gBgCgEgFgGgDf8fwfgfMezeWd0dWc8cmcUcHb-b6b6b-cBcDcFcHcIcJcKcKcKcKcK","r-twin|x-ribbon":"BEBEFodHdLdSdbdnd2eHebexfKfmf-gVgog5hHhThchjhnhohnhjhchThHg8g0gugogigbgVgRgQgSgVgXgXgVgQgJf_fzfkfSe-eneTeBdydldcdUdQdNdO","r-wave|h-bunny":"BEBEFofrfsfufwfzf3f8gCgHgMgRgXgdgkgqgwg2g6g8g8g5g0gsgigWgMgFgBf_gAgDgJgSgdgogxg3g7g8g6g2gvgpgjgdgYgSgNgJgEf_f7f3f0fyfwfv","r-wave|h-cat":"BEBEFofmfnfpfrfufyf4f9gCgHgNgSgYgeglgrgxg3g8g_hBhChBg9g3gugogkgjgkgogug3g9hBhChBg_g8g3gxgrgkgegYgRgMgHgCf-f5f0fwfufrfqfp","r-wave|h-flowers":"AAAAFogOgOgOgPgQgRgSgTgVgWgXgYgagbgcgcgdgegfgfggghghghgigigigigighghgggfgegcgagZgXgVgUgTgTgTgTgUgWgXgYgZgagbgcgcgdgdgegegegegegfgfgfgfgfgegegegdgdgcgbgbgagagZgZgYgYgXgWgVgUgTgSgRgQgPgPgO","r-wave|x-ribbon":"BEBEFof-f_gBgDgGgJgNgRgUgYgcghgngtgzg5hAhFhKhNhOhMhIhBg4gsgjgcgYgWgXgbghgqg1g9hDhGhHhFhCg9g3gxgsgmgggcgYgTgPgLgIgEgCgBgA"}},m:{c:[22e-6,.148792,-292e-6],t:{"r-bob|x-holly":"CoEf7Qf7Sf7Sf7VDLGf7Hf73f7Qf7Vf7Af4nDvGf7Hf7Hf9Nf9Gf4nf4nETGf7Hf6Sf6xf6Df5gf4nE4Ef4af2Df2Pf4JFcEf2Df2Jf2Jf2P","r-short|x-cherry":"CnEf26f2_f2_f3EDLGf5Lf26f3EfzEfsUfrODvGf5Pf7cf8lftafrOfq3ETGf6af5Xf5Pfrefqffq3E3Gf5Xf5Tf0sfvvfq_fqf","r-spiky|x-cherry":"CnEf26f2_f2_f3DDLGf5Mf26f3DfzEfsUfrODvGf5Qf7df8mftafrOfq2ETGf6af5Yf5Qfrsfqffq2E3Gf5Yf5Uf0xfv0frGfqf","r-twin|x-holly":"CoEf6sf6uf6uf6xDLGf67f7xf6sf6xf6_f4pDvGf67f67f9qf9jf4pf4pETGf67f38f8If7Ef3Hf4pE4EfzlfrCfrOfzJFcEfrCfrIfrIfrO"},b:{"r-bob|h-bunny":"BEBEFodNdVdgdud-eRene9fRfifxf9gGgNgRgTgSgOgIf_f0fmfVfHe8ezetepeoeqeue1e-fKfZfpf2gBgJgPgSgTgRgNgGf9fxfifRe9eneSeBdydldbdU","r-bob|h-cat":"BEBEFodNdUdddpd4eJedezfIfbfrf4gDgLgRgUgVgTgPgKgDf8f0fufmfcfVfRfPfQfTfZfifpfxf6gCgJgPgTgVgVgTgOgHf9fxfifQe8eleQd9dtdgdVdN","r-bob|h-flowers":"AAAAFogKgKgKgKgKgKgKgKgKgLgLgLgLgLgLgLgLgLgLgLgLgLgLgLgLgLgKgJgIgGgCf-f4fvfofjfgfcfXfSfQfQfTfZfdfefdfZfXfXfYfZfcfcfdfgfmfuf3f9gCgFgIgKgKgKgKgKgJgHgGgFgFgFgFgGgGgHgIgIgIgJgJgJgJgKgKgKgKgK","r-bob|x-ribbon":"BEBEFocncwc8dKdbdveFeee6fVftgDgWgng1hAhJhPhThUhShOhHg-gygoghgdgbgcgfglgug5hDhLhQhThThQhLhDg5gsgcgKf1fefEeneNd2didQdBc0cq","r-bun|h-bunny":"BEBEFoeVeTeSeTeWedemexfAfQfjfzgBgNgXgggsg7hMhdhrh3iAiJiUiiiui3i-jCjDjCi-i3iuiiiUiDhwhZhCgugcgNgAfyfhfQfBe1eselehefegekem","r-bun|h-cat":"BEBEFoe5e5e5e6e9fFfRfif3gQgog7hKhVhchehchVhKhCg_hAhChAg9g_hFhMhOhMhFg6gtgkgfgegZgUgUgYgggqgvgwgtglgZgJf0fifUfKfFfEfFfFfG","r-bun|h-flowers":"AAAAFoewexe1e7fEfPfYfefjfnfpfqfrfrfsfsfsfrfrfrfrfsfsftftfufvfwfxfxfyfyfyfyfyfyfyfxfxfxfxfwfwfwfwfwfvfvfvfufufuftftftftftftftftftfsfsfsfsfrfrfrfrfrfrfrfsfsfsfsfsfsfsfrfqfnfkfffZfQfFe8e1ex","r-bun|x-ribbon":"BEBEFoeTecene1fGfZfvgHgegxhChQhchlhshwhxhwhshohnhohnhjhchThHg5gsghgZgTgQgQgSgXgegog0g9hEhIhJhIhEg9g0gogagJf2fifRfDe3euen","r-long|h-bunny":"BEBEFof6f6f8f_gEgLgTgaggglgpgrgsgugugwgygzg0gzgvgpgggVgJgAf6f2f1f2f7gBgKgWghgpgvgyg0gzgxgugtgtgsgrgoglgggagTgMgGgDgAf-f9","r-long|h-cat":"BEBEFofNfOfPfSfVfYfcfgfkfofsfvfzf5gCgOgcgrg3hAhHhLhNhMhIhCg7g3g1g1g5g_hDhEhDg_g4gvgjgVgJgAf6f2fyfvfrfofkfhfefbfYfWfVfUfT","r-long|h-flowers":"AAAAFogEgEgEgEgEgEgEgEgEgEgEgEgEgFgFgFgGgGgHgHgIgIgJgJgJgKgKgKgKgKgKgKgKgKgKgKgKgKgLgLgMgNgOgPgPgQgRgSgTgTgUgUgVgVgVgVgVgUgUgTgSgRgPgNgLgKgIgHgGgFgFgEgEgEgEgEgEgEgEgEgEgEgEgEgEgEgEgEgEgE","r-long|x-ribbon":"BEBEFofgfhfifjflfofqftfwfyf1f3f6f8gBgIgRgZgeghghgegZgRgHf-f3fzfyfzf3f-gHgRgZgeghghgegZgRgIgCf-f7f3f0fwfsfofjfgfefffhfjfk","r-pony|h-bunny":"BEBEFofOfMfJfIfLfPfWfgfqfxf2f4f5f5f6f9gCgFgHgIgIgJgNgTgZgdgegdgbgYgUgSgRgRgSgVgXgagdgegfgegbgXgSgMgDf4frfhfafVfTfTfWfafc","r-pony|h-cat":"BEBEFofUfTfQfMfIfHfIfMfTfcfkfqfuf0f9gJgXgjgsgzg3g4g3gzgsgjgcgWgPgLgIgGgEgCgAf-f8f7f5f4f2fzfvfqfjfbfSfLfHfFfGfKfQfZfgflfn","r-pony|h-flowers":"AAAAFogigigigighgggfgdgagXgSgNgHgAf5fzftfnfifefafXfUfSfQfOfMfJfGfCe7eyemeYeHdzdddGcychcScGb8b1bwbvbvbzb5cBcMcacrc-dTdpd9eQegeue5fCfIfNfQfTfVfXfZfcfffjfoftfyf3f8gCgHgMgRgVgZgcgeggghghgigi","r-pony|x-ribbon":"BECCFoh0h0h0h0h0h0h0h0h0hzhxhuhphihZhPgyhRhihrhyh2h3h2hyhrhihWhIg4gqgfgXgQgLgIgFgDgCgAf-f8f4fxfofcfOe9eueheXePeKeIeIeLeM","r-short|h-bunny":"BEBqFogNgNgNgNgNgOgPgQgRgUgAgYgYgXgUgOgEf1fmfbfUfSfUfbfmf1gAgGgIgGgAf1fmfbfVfTfVfcfnf2gDgLgPgQgNgFf5fpfUe_evekedeaebegei","r-short|h-cat":"BEBEFofcfbfZfXfXfefsgBgZgqg0g6g9g6gzgogXf_fjfPfBe7e7fCfQfXfXfZfafafYfPe_e1eye2fBfSfrgIgegtg2g8g9g6g0gqgZgBfufifdfffkfofp","r-short|h-flowers":"AAAAFof4f4f4f4f4f5f5f5f5f5f5f5f5f4f4f4f3f2f1fzfxfuftfufyf4gBgNgbgsg9hLhXhghnhshxh0h2h4h6h7h8h9h-h-h_h_h_h_h_h-h-h8h6h3hzhthlhchQhDgzgigTgHf9f2fyfwfxfzf0f2f3f4f4f4f5f5f5f5f5f5f5f5f5f4f4f4","r-short|x-ribbon":"BEBEFoeBeBeCeHeQedevfFfcfuf9gIgPgSgRgMgCf2fvfsftfrfuf0gAgKgRgWgXgVgPgEf1fofgfcfcfhfqf4gEgNgSgTgQgIf8fufcfFeyejeYeSeQeSeS","r-spiky|h-bunny":"BEB0D0i9i9i9i9i8i8i7i5i2iyisilh1hYeDdUc7c3c3dJdweReceRdwdEctckckckckc4dieDeOeDdidAczczc6dXeJhch2imitizi4i7i9i9i-i-i-i-i-","r-spiky|h-cat":"BEB0D0jTjTjTjTjSjSjRjQjNjJjDi8iMh1gvfWebd_eBeifhgRg_hOg_gZgSghgSgIgdhQh-iNh-hQgEe_eZeSeofdgxh5iMi6jCjHjLjOjQjQjRjRjRjRjR","r-spiky|h-flowers":"AAAAFoepepeoeoenelekeiefeceaeYeZeeeoeye3e4e1eteiebeZeVeUeTeOeLeMeRebeiekeiebeQeFd-d7d4d3d2d1d0d0d0d0d1d2d3d7eCeIeOeTeYeheve-fJfQfSfQfJe-ewenehegeeeheneye5e7e5eyeneeeZeZecefehekemeneoeoep","r-spiky|x-ribbon":"BEB2DyjHjHjHjHjHjHjGjFjCi_i6iziohkglfKeyepewfHftgcg8hMhahnh0h9h7hphIglgSgPgbgZgHfmfJe7e9fOgxhriwi7jAjEjHjJjKjLjLjLjLjLjL","r-swept|h-bunny":"BEBEFoeaeYeTeJd4d2eEehfJfhf3gLgbgpg0g8hChFhGhEg_g3gsgfgQf_fufrf3gUg7hShahShGhIhKhKhKhHhDg9g0gpgcgMf5fkfNeweHdudldrd7eAeD","r-swept|h-cat":"BEBEFocQcRcScUcWcZcrdNd-eifMfzgPgggsg3hAhIhNhRhUhXhYhUhBgmgUgLgJgQgng8hKhVhYhXhUhRhNhHhAg3grgegOf1fNejd-dRcwcfcecgcicjcj","r-swept|h-flowers":"AAAAFofMfMfNfOfOfPfQfSfTfUfWfXfZfafcfdfffgfhfifjfjfjfkfkflfmfnfpfsfwf_gagxhFhThahfhihihihihhhdhVhHgbfQeRdwdueLfGfnfqfrfsftftftfufuftftftfsfrfqfofmfkfifgfdfcfafZfYfWfVfUfTfSfRfQfPfOfNfNfM","r-swept|x-ribbon":"BEBoEAfefefffffgfhfiflfnfHfrgEgQgagigogsgugugsgngggWgJf5fofYfOfKfOfYfof5gJgWghgogtgvgvgtgpgigagPgDfpfFflfifgfefdfcfcfcfc","r-twin|h-bunny":"BEB4Dqg9g9g9g9g9g9g9g8g6g3gzgugogIg0hch0iLieivi9jJjSjZjdjejdjZjZjbjfjgjfjbjUjLi_ixigiNhhgKgWgvg-hFhMhQhThVhWhXhXhXhXhXhX","r-twin|h-cat":"BEB4DwcvcvcvcvcvcucscqcmchcacQb7bNdOfhfygAgLgUgagegggkgrg0g7g_hAg_g7g0grgkgggegagTgKf-fvfedlbxcScacgclcpcrcsctctcucucucu","r-twin|h-flowers":"AAAAFobubububububvbvbvbvbvbvbvbwbwbwbxbyb6cIcec7deeJe1fZf3gOgegngpgqgrgsgsgsgrgqgpgogngmglglgmgngogpgqgrgrgsgsgsgsgtgtgugvgxgzg1g1gugggLfvfNejd0dNcscScAb0bvbubtbtbtbtbtbtbtbtbtbtbtbtbubu","r-twin|x-ribbon":"BEBEFocIcUcjc0dIdfd4eUezfTfxgNglg8hPhghuh6iDiKiOiPiOiLiGiAh8h5h2hwhohehUhMhEg9g0grghgVgJf7ftfcfJezebeCdsdZdIc6cuclcfcbca","r-wave|h-bunny":"BEBEFofYfYfafcfffiflfofrftfwfyf0f2f4f7f8f9f8f4fyfpfefQfFe8e2ezeye0e4e_fJfVfifsf0f5f8f8f7f5f3f1fyfxfvftfrfoflfifffcfafZfY","r-wave|h-cat":"BEBEFofCfDfEfHfKfPfWfdfkfqfxf4gAgIgQgZghgogugygzgygugogfgWgQgMgKgMgQgWgfgogugygzgygugpghgZgQgIf_f3fvfpfjfdfXfRfMfJfGfEfE","r-wave|h-flowers":"AAAAFofvfvfvfvfvfvfvfvfvfvfvfvfvfvfvfvfvfvfvfvfvfvfvfvfvfufufufuftfsfrfqfofmfkfifffdfcfafafZfafbfcfdfffgfifjfkflfmfnfofqfrftfufvfwfwfwfwfwfwfwfwfwfvfvfvfvfvfvfvfvfvfwfwfwfwfwfwfwfwfvfvfv","r-wave|x-ribbon":"BEBEFofufvfxfzf2f7gDgKgRgYgfgmgtg0g8hDhKhQhVhYhZhXhThMhDg4gwgqgngmgogtg0g-hHhNhRhShRhNhHhAg5gxgpghgagVgQgLgGgBf8f5f3f2f1"}}};var zf={f:{"z-1":{"r-long":{"w-angel":.015,"w-bag":.01,"w-batwing":.0179,"w-butterfly":.004,"w-jetpack":.0082},"r-wave":{"w-angel":.0202,"w-bag":.0121,"w-batwing":.024,"w-butterfly":.009,"w-jetpack":.0186}},"z-2":{"r-long":{"w-angel":.0151,"w-bag":.0101,"w-batwing":.0181,"w-butterfly":.004,"w-jetpack":.0066},"r-wave":{"w-angel":.0202,"w-bag":.0121,"w-batwing":.0231,"w-butterfly":.009,"w-jetpack":.018}},"z-3":{"r-long":{"w-angel":.0153,"w-bag":.01,"w-batwing":.0181,"w-butterfly":.0041,"w-jetpack":.0074},"r-wave":{"w-angel":.0203,"w-bag":.012,"w-batwing":.0262,"w-butterfly":.0089,"w-jetpack":.0182}},"z-4":{"r-long":{"w-angel":.0153,"w-bag":.01,"w-batwing":.0182,"w-butterfly":.0041,"w-jetpack":.0084},"r-wave":{"w-angel":.0203,"w-bag":.012,"w-batwing":.0338,"w-butterfly":.0089,"w-jetpack":.0194}},"z-5":{"r-long":{"w-angel":.0153,"w-bag":.0101,"w-batwing":.0182,"w-butterfly":.0041,"w-jetpack":.0065},"r-wave":{"w-angel":.0203,"w-bag":.0121,"w-batwing":.0454,"w-butterfly":.0088,"w-jetpack":.0184}}},m:{"z-1":{"r-long":{"w-angel":.0152,"w-bag":.0101,"w-batwing":.018,"w-butterfly":.004,"w-jetpack":.0066},"r-wave":{"w-angel":.0203,"w-bag":.012,"w-batwing":.0232,"w-butterfly":.009,"w-jetpack":.0176}},"z-2":{"r-long":{"w-angel":.0153,"w-bag":.0101,"w-batwing":.0181,"w-butterfly":.0041,"w-jetpack":.005},"r-wave":{"w-angel":.0203,"w-bag":.0122,"w-batwing":.0232,"w-butterfly":.009,"w-jetpack":.0162}},"z-3":{"r-long":{"w-angel":.0153,"w-bag":.01,"w-batwing":.0182,"w-butterfly":.0041,"w-jetpack":.0065},"r-wave":{"w-angel":.0204,"w-bag":.012,"w-batwing":.0232,"w-butterfly":.0089,"w-jetpack":.0175}},"z-4":{"r-long":{"w-angel":.0154,"w-bag":.0099,"w-batwing":.0182,"w-butterfly":.0041,"w-jetpack":.0049},"r-wave":{"w-angel":.0204,"w-bag":.0118,"w-batwing":.0232,"w-butterfly":.0089,"w-jetpack":.0153}},"z-5":{"r-long":{"w-angel":.0154,"w-bag":.0099,"w-batwing":.0183,"w-butterfly":.0041,"w-jetpack":.0063},"r-wave":{"w-angel":.0204,"w-bag":.0117,"w-batwing":.0242,"w-butterfly":.0088,"w-jetpack":.0169}}}};var Ir={f:{"-":{go:260,bag:[500,5195,-1170,587,5228,-1025,674,5262,-880,761,5295,-736,847,5332,-591,897,5423,-459,900,5533,-327,900,5592,-166,900,5606,5,900,5576,174,900,5502,328,900,5381,450,900,5228,528,900,5061,567,901,4889,564,917,4731,501,956,4583,421,1007,4448,328,1054,4355,193,1076,4323,26,1056,4320,-144,997,4320,-305,903,4320,-450,785,4320,-574,674,4319,-705,597,4316,-859,523,4313,-1014,450,4311,-1170],in:320,bear:[-805,3774,619,-940,3637,505,-1056,3521,355,-1135,3441,163,-1148,3428,-57,-1088,3488,-262,-981,3596,-424,-850,3728,-547,-707,3872,-641,-558,4022,-713,-406,4175,-768,-251,4331,-807,-94,4489,-831,63,4647,-845,220,4805,-842,376,4963,-815,528,5116,-760,672,5261,-670,799,5388,-538,894,5484,-361,948,5538,-152,952,5543,70,906,5496,282,819,5408,468,703,5291,618,569,5157,735,424,5011,820,270,4856,869,113,4698,884,-44,4540,876,-201,4382,856,-356,4225,822,-510,4071,772,-660,3919,706]},"u-uniform":{go:128,bag:[500,5195,-1301,594,5228,-1137,688,5262,-974,783,5296,-810,871,5344,-647,900,5472,-510,900,5584,-355,900,5640,-173,900,5649,19,900,5620,208,900,5538,381,900,5409,522,900,5242,614,900,5056,660,903,4865,662,928,4683,609,982,4526,515,1053,4403,386,1116,4337,219,1142,4321,30,1121,4320,-160,1054,4320,-339,948,4320,-499,813,4320,-635,684,4319,-775,601,4316,-948,526,4314,-1125,450,4311,-1301],in:186,bear:[-858,3719,917,-978,3599,735,-1089,3487,541,-1200,3375,347,-1289,3286,133,-1288,3287,-113,-1194,3382,-321,-1056,3521,-475,-905,3673,-605,-752,3827,-729,-599,3981,-853,-443,4138,-967,-268,4314,-964,-94,4490,-930,82,4667,-925,258,4844,-912,432,5019,-871,600,5188,-795,754,5343,-676,878,5468,-500,962,5552,-281,993,5584,-36,966,5557,210,889,5479,434,784,5374,635,675,5264,831,530,5118,970,363,4949,1044,187,4772,1066,11,4595,1069,-164,4418,1051,-340,4242,1031,-515,4065,1010,-691,3888,986]},"u-tee":{go:201,bag:[500,5195,-1228,596,5233,-1075,692,5272,-922,788,5310,-768,875,5364,-616,900,5487,-482,900,5589,-328,900,5639,-151,900,5645,34,900,5611,215,900,5529,380,900,5403,514,900,5241,601,900,5062,647,902,4878,647,923,4709,578,977,4555,491,1045,4425,379,1105,4346,225,1132,4322,44,1116,4320,-139,1056,4320,-314,959,4320,-471,832,4320,-605,699,4319,-734,609,4317,-894,529,4314,-1061,450,4311,-1228],in:320,bear:[-918,3659,690,-1077,3499,592,-1213,3362,441,-1311,3264,239,-1345,3230,0,-1303,3271,-237,-1200,3376,-432,-1058,3518,-573,-896,3681,-660,-728,3851,-720,-559,4021,-773,-390,4192,-826,-219,4364,-867,-46,4538,-891,127,4712,-905,300,4886,-894,470,5057,-847,633,5221,-764,780,5369,-635,896,5486,-452,969,5560,-231,990,5580,12,952,5542,252,866,5456,465,746,5335,641,601,5189,776,443,5030,875,275,4860,935,102,4686,952,-71,4512,948,-243,4339,912,-412,4169,859,-581,3998,806,-751,3828,753]},"u-hoodie":{go:201,bag:[500,5195,-1228,596,5233,-1075,692,5272,-922,787,5310,-768,875,5365,-616,900,5487,-482,900,5589,-328,900,5639,-151,900,5645,33,900,5611,215,900,5530,380,900,5404,514,900,5241,601,900,5063,646,902,4879,647,924,4710,577,978,4557,489,1046,4427,378,1105,4347,224,1133,4322,43,1116,4320,-140,1056,4320,-315,958,4320,-471,832,4320,-606,699,4319,-733,608,4317,-894,529,4314,-1061,450,4311,-1228],in:276,bear:[-948,3629,704,-1121,3455,618,-1290,3284,518,-1445,3128,386,-1502,3072,142,-1502,3071,-118,-1449,3125,-363,-1294,3281,-494,-1122,3454,-586,-948,3629,-665,-769,3809,-721,-589,3990,-771,-409,4172,-821,-229,4354,-865,-46,4537,-891,136,4721,-905,319,4905,-890,498,5085,-835,668,5257,-739,816,5406,-588,926,5516,-380,983,5574,-135,976,5567,123,913,5503,366,801,5390,571,656,5244,729,493,5080,848,318,4904,924,136,4721,945,-47,4537,931,-229,4353,904,-410,4171,861,-590,3990,811,-770,3809,761]},"u-sweater":{go:188,bag:[500,5195,-1241,595,5233,-1085,691,5272,-929,786,5311,-774,874,5364,-619,900,5486,-482,900,5589,-327,900,5639,-148,900,5644,38,900,5609,221,900,5525,387,900,5395,520,900,5230,605,900,5049,648,901,4863,653,922,4689,594,982,4537,504,1053,4413,385,1115,4341,226,1142,4321,43,1125,4320,-143,1065,4320,-319,968,4320,-478,842,4320,-615,708,4319,-745,614,4317,-906,532,4314,-1073,450,4311,-1241],in:320,bear:[-916,3661,691,-1090,3486,608,-1263,3312,521,-1428,3146,413,-1498,3075,178,-1505,3068,-81,-1462,3111,-333,-1315,3260,-474,-1140,3436,-553,-965,3612,-631,-789,3789,-704,-612,3967,-770,-435,4146,-835,-255,4327,-884,-72,4511,-910,111,4695,-916,293,4879,-895,473,5060,-845,645,5233,-755,797,5387,-613,913,5503,-412,978,5569,-171,981,5572,87,925,5516,334,819,5408,545,677,5266,709,517,5104,834,343,4929,916,162,4747,952,-21,4562,956,-204,4379,932,-385,4196,891,-563,4017,828,-740,3839,762]},"u-sailor":{go:187,bag:[500,5195,-1242,597,5234,-1089,693,5273,-935,790,5313,-781,877,5367,-627,900,5485,-487,900,5587,-332,900,5639,-154,900,5645,31,900,5612,214,900,5530,380,900,5403,515,900,5239,602,900,5059,647,902,4874,647,919,4702,581,973,4547,495,1044,4419,381,1105,4343,224,1133,4322,43,1115,4320,-142,1054,4320,-317,961,4320,-478,838,4320,-617,707,4319,-748,615,4317,-909,532,4314,-1076,450,4311,-1242],in:320,bear:[-911,3666,695,-1072,3504,596,-1211,3365,445,-1310,3265,242,-1345,3230,0,-1302,3272,-239,-1197,3379,-436,-1053,3524,-577,-889,3689,-664,-719,3860,-723,-547,4033,-777,-376,4205,-829,-203,4379,-870,-29,4554,-903,145,4730,-921,320,4906,-904,491,5079,-852,655,5243,-762,799,5388,-622,910,5500,-431,975,5566,-201,986,5577,45,942,5533,285,849,5439,496,722,5311,666,575,5163,801,425,5012,931,270,4856,1045,97,4681,1078,-78,4505,1078,-247,4335,1014,-412,4169,929,-578,4001,851,-745,3833,775]},"u-chef":{go:201,bag:[500,5195,-1229,596,5233,-1075,692,5272,-921,788,5310,-768,875,5365,-615,900,5488,-481,900,5589,-327,900,5639,-149,900,5645,35,900,5611,217,900,5528,382,900,5402,516,900,5239,602,900,5059,647,902,4875,647,920,4704,581,973,4550,495,1043,4422,382,1104,4344,227,1132,4322,46,1116,4320,-138,1057,4320,-312,959,4320,-470,833,4320,-605,701,4319,-734,611,4317,-895,530,4314,-1062,450,4311,-1229],in:320,bear:[-934,3643,696,-1094,3482,600,-1232,3344,447,-1328,3246,242,-1361,3213,0,-1322,3253,-240,-1218,3357,-439,-1076,3500,-581,-912,3665,-666,-742,3837,-722,-570,4009,-773,-399,4182,-823,-227,4356,-865,-53,4531,-890,122,4707,-904,296,4882,-895,468,5055,-847,632,5221,-764,781,5370,-634,897,5487,-449,969,5560,-224,988,5579,21,949,5539,262,860,5450,476,737,5326,650,591,5179,787,441,5028,915,271,4857,955,97,4681,945,-78,4505,927,-252,4330,905,-426,4155,881,-597,3982,831,-766,3813,764]},"u-dress":{go:192,bag:[500,5195,-1238,598,5232,-1082,696,5270,-927,793,5308,-772,880,5367,-618,900,5496,-485,900,5597,-329,900,5644,-149,900,5649,38,900,5616,222,900,5533,389,900,5405,525,900,5241,614,900,5060,660,901,4873,661,920,4700,594,977,4546,506,1050,4419,391,1113,4343,233,1142,4322,50,1127,4320,-136,1067,4320,-313,969,4320,-473,842,4320,-610,707,4319,-739,613,4317,-900,532,4314,-1069,450,4311,-1238],in:305,bear:[-787,3792,807,-933,3645,670,-1076,3500,528,-1199,3376,352,-1291,3283,142,-1295,3280,-101,-1206,3370,-313,-1082,3494,-488,-935,3643,-622,-780,3799,-738,-624,3955,-852,-455,4126,-903,-280,4302,-906,-105,4478,-910,70,4654,-914,245,4831,-912,418,5005,-875,585,5174,-804,740,5330,-689,868,5458,-521,979,5570,-328,1050,5641,-104,1022,5613,138,930,5521,349,825,5414,547,691,5280,707,540,5127,830,375,4962,915,203,4789,960,29,4613,964,-146,4437,972,-316,4265,1031,-488,4092,1062,-641,3939,944]},"u-hanbok":{go:89,bag:[500,5195,-1340,603,5236,-1169,707,5277,-997,810,5320,-825,889,5401,-659,900,5542,-511,900,5636,-331,900,5671,-130,900,5671,74,900,5635,275,900,5543,458,900,5401,603,900,5220,696,900,5021,742,904,4817,755,955,4633,691,1043,4488,577,1135,4382,430,1207,4332,246,1236,4321,44,1218,4320,-159,1153,4320,-352,1047,4320,-527,910,4320,-678,754,4320,-810,634,4317,-975,542,4314,-1158,450,4311,-1340],in:320,bear:[-748,3831,911,-886,3692,752,-1023,3554,591,-1157,3418,426,-1262,3313,223,-1298,3277,-21,-1238,3337,-255,-1120,3456,-442,-976,3601,-590,-816,3762,-702,-648,3932,-781,-477,4103,-854,-307,4275,-926,-136,4447,-996,41,4625,-1013,218,4803,-984,394,4980,-944,565,5153,-878,726,5315,-769,861,5451,-607,961,5552,-399,1009,5601,-157,1010,5601,95,964,5555,338,869,5459,551,740,5329,724,590,5178,858,426,5013,956,253,4839,1018,80,4664,1075,-94,4490,1131,-269,4313,1173,-446,4134,1162,-610,3970,1071]},"u-bomber":{go:171,bag:[500,5195,-1258,600,5234,-1100,701,5272,-942,801,5312,-784,885,5380,-629,900,5513,-493,900,5611,-330,900,5653,-144,900,5656,47,900,5624,235,900,5541,406,900,5412,546,900,5245,638,900,5060,686,903,4870,686,928,4696,613,991,4541,521,1067,4416,400,1132,4343,237,1162,4322,50,1146,4320,-140,1086,4320,-321,986,4320,-484,856,4320,-624,713,4320,-751,613,4317,-912,531,4314,-1085,450,4311,-1258],in:263,bear:[-942,3635,740,-1121,3455,657,-1299,3276,573,-1453,3120,432,-1516,3058,183,-1524,3049,-82,-1481,3092,-341,-1354,3220,-526,-1175,3400,-605,-995,3582,-681,-814,3765,-747,-629,3950,-796,-445,4136,-844,-259,4323,-889,-73,4510,-918,114,4699,-934,302,4888,-924,485,5073,-871,660,5249,-777,814,5404,-626,931,5521,-418,1006,5597,-175,1008,5599,88,942,5533,337,836,5426,555,693,5282,727,530,5117,857,353,4939,943,167,4752,984,-20,4564,979,-206,4376,944,-391,4190,898,-575,4004,850,-760,3819,802]},"u-sabai":{go:144,bag:[500,5195,-1286,608,5277,-1141,716,5359,-997,823,5442,-852,893,5526,-689,900,5567,-496,900,5587,-299,900,5605,-101,900,5602,97,900,5584,294,900,5565,492,900,5519,683,900,5357,778,900,5160,757,901,4964,726,912,4784,648,954,4621,543,1025,4471,435,1096,4366,285,1139,4325,97,1133,4320,-101,1077,4320,-290,978,4320,-461,846,4320,-609,708,4319,-751,613,4317,-924,531,4314,-1105,450,4311,-1286],in:320,bear:[-791,3787,797,-935,3642,667,-1076,3500,529,-1196,3380,356,-1272,3303,141,-1274,3301,-100,-1201,3374,-317,-1081,3495,-489,-940,3638,-625,-795,3783,-755,-650,3929,-884,-489,4091,-955,-318,4264,-961,-147,4436,-966,24,4608,-963,195,4780,-951,362,4948,-901,526,5114,-834,677,5266,-723,796,5385,-548,897,5487,-354,951,5542,-124,946,5536,117,883,5473,341,783,5372,538,671,5260,721,523,5111,841,363,4950,928,199,4784,993,28,4612,1004,-143,4440,1006,-314,4268,1001,-485,4096,996,-646,3933,927]},"u-xmas":{go:147,bag:[500,5195,-1282,596,5221,-1120,692,5246,-957,788,5272,-794,877,5320,-633,900,5459,-508,900,5575,-357,900,5635,-176,900,5645,14,900,5615,202,900,5533,374,900,5404,513,900,5241,610,900,5067,690,903,4882,702,920,4723,599,970,4568,500,1040,4432,388,1103,4348,230,1132,4322,44,1114,4320,-145,1050,4320,-325,947,4320,-485,814,4320,-622,684,4319,-760,601,4316,-932,526,4314,-1107,450,4311,-1282],in:268,bear:[-1003,3574,794,-1168,3407,679,-1322,3252,531,-1459,3114,356,-1505,3069,102,-1498,3075,-161,-1427,3146,-400,-1276,3299,-553,-1119,3457,-694,-944,3634,-767,-758,3821,-773,-574,4005,-815,-391,4190,-861,-207,4376,-890,-22,4562,-917,163,4748,-944,348,4934,-936,520,5108,-837,688,5277,-724,834,5423,-562,938,5529,-345,987,5578,-91,969,5559,170,893,5484,409,772,5362,609,620,5209,760,460,5047,894,289,4875,991,104,4688,974,-81,4502,947,-266,4316,920,-450,4130,885,-633,3947,834,-817,3761,804]},"u-padding":{go:87,bag:[500,5195,-1342,609,5246,-1174,718,5298,-1005,826,5351,-837,894,5447,-670,900,5567,-502,900,5640,-309,900,5671,-104,900,5666,103,900,5625,306,900,5541,494,900,5408,652,900,5221,737,900,5018,774,904,4812,783,954,4631,700,1049,4485,589,1146,4381,440,1222,4332,255,1254,4321,51,1236,4320,-155,1171,4320,-351,1063,4320,-528,923,4320,-679,762,4320,-810,635,4318,-972,542,4314,-1157,450,4311,-1342],in:320,bear:[-858,3720,766,-1010,3567,632,-1147,3428,469,-1258,3317,270,-1323,3252,36,-1277,3298,-205,-1168,3407,-408,-1032,3544,-573,-882,3696,-710,-714,3865,-800,-543,4037,-877,-372,4209,-950,-194,4388,-982,-16,4568,-1007,163,4748,-1023,340,4926,-983,515,5102,-928,685,5274,-852,833,5423,-710,940,5531,-507,1010,5601,-273,1042,5633,-24,1006,5597,225,939,5530,460,836,5426,668,694,5282,820,531,5119,926,361,4948,1007,186,4772,1062,8,4592,1077,-169,4413,1040,-346,4235,999,-518,4062,929,-689,3890,851]}},m:{"-":{go:262,bag:[560,5431,-1217,662,5467,-1066,764,5503,-915,866,5539,-764,965,5584,-613,1007,5706,-485,1008,5826,-345,1008,5889,-171,1008,5901,14,1008,5868,196,1008,5782,360,1008,5646,485,1008,5475,557,1008,5292,589,1009,5107,590,1027,4930,542,1086,4773,462,1159,4641,355,1226,4561,203,1256,4538,22,1235,4536,-162,1165,4536,-334,1056,4536,-484,920,4536,-610,783,4536,-735,685,4536,-892,594,4536,-1055,504,4536,-1217],in:320,bear:[-900,3956,639,-1041,3822,505,-1154,3715,327,-1217,3655,108,-1209,3663,-126,-1132,3736,-337,-1010,3851,-503,-864,3990,-627,-706,4140,-720,-542,4296,-789,-374,4455,-840,-204,4616,-873,-32,4779,-889,140,4942,-893,311,5104,-877,480,5265,-836,645,5420,-766,799,5567,-663,935,5696,-519,1038,5793,-330,1088,5840,-105,1079,5832,131,1010,5767,347,899,5661,525,759,5529,663,605,5383,767,441,5228,839,272,5067,883,101,4905,904,-71,4742,907,-242,4579,894,-413,4418,863,-581,4259,812,-744,4104,739]},"u-uniform":{go:138,bag:[560,5431,-1341,668,5471,-1173,775,5510,-1005,883,5550,-836,981,5611,-670,1008,5756,-532,1008,5874,-368,1008,5932,-173,1008,5939,30,1008,5906,231,1008,5816,412,1008,5673,556,1008,5488,640,1008,5289,678,1012,5086,679,1050,4895,625,1127,4735,525,1217,4615,389,1294,4552,213,1325,4537,13,1298,4536,-188,1219,4536,-375,1097,4536,-538,945,4536,-674,787,4536,-802,681,4536,-974,593,4536,-1158,504,4536,-1341],in:193,bear:[-889,3966,957,-1009,3853,760,-1122,3746,554,-1233,3641,347,-1304,3573,111,-1293,3583,-144,-1203,3668,-368,-1068,3796,-546,-909,3947,-681,-740,4107,-792,-569,4270,-896,-384,4445,-928,-197,4622,-943,-11,4799,-959,176,4976,-961,363,5153,-940,545,5326,-884,720,5492,-795,883,5646,-668,1015,5772,-487,1104,5856,-262,1139,5889,-11,1094,5847,239,1004,5761,463,876,5640,652,740,5511,828,587,5366,975,408,5196,1047,222,5020,1074,36,4843,1094,-151,4666,1081,-337,4489,1060,-524,4313,1039,-710,4136,1018]},"u-tee":{go:195,bag:[560,5431,-1285,671,5472,-1124,783,5513,-964,894,5555,-803,990,5628,-647,1008,5775,-514,1008,5884,-348,1008,5934,-155,1008,5939,44,1008,5903,240,1008,5813,417,1008,5672,557,1008,5491,640,1008,5295,678,1011,5096,678,1046,4913,613,1125,4754,520,1214,4628,396,1290,4557,227,1324,4537,32,1304,4536,-166,1232,4536,-352,1118,4536,-515,974,4536,-652,817,4536,-775,700,4536,-937,602,4536,-1110,504,4536,-1285],in:320,bear:[-1050,3814,730,-1221,3652,615,-1353,3526,427,-1430,3453,187,-1442,3442,-74,-1386,3495,-325,-1269,3606,-531,-1106,3761,-666,-922,3935,-739,-735,4112,-797,-549,4289,-855,-361,4466,-908,-172,4646,-943,19,4827,-960,210,5008,-960,400,5188,-931,586,5364,-868,762,5532,-767,922,5684,-624,1046,5801,-425,1124,5875,-185,1129,5880,75,1068,5821,324,957,5717,538,807,5575,700,638,5414,822,457,5242,907,269,5065,959,79,4884,980,-112,4703,982,-302,4523,953,-491,4344,908,-678,4167,852,-864,3990,796]},"u-hoodie":{go:195,bag:[560,5431,-1285,671,5472,-1124,783,5513,-964,894,5555,-803,990,5628,-647,1008,5774,-514,1008,5884,-348,1008,5934,-156,1008,5939,44,1008,5903,239,1008,5813,417,1008,5672,557,1008,5492,639,1008,5296,678,1011,5097,678,1047,4914,612,1126,4756,519,1214,4629,395,1290,4557,226,1325,4537,32,1304,4536,-166,1232,4536,-352,1118,4536,-515,973,4536,-652,816,4536,-776,700,4536,-937,602,4536,-1110,504,4536,-1285],in:301,bear:[-1050,3813,730,-1221,3652,615,-1353,3526,427,-1430,3453,187,-1442,3442,-74,-1386,3495,-324,-1269,3606,-530,-1106,3760,-666,-923,3934,-739,-736,4111,-797,-550,4288,-854,-363,4465,-907,-174,4645,-942,17,4825,-960,208,5006,-960,398,5186,-931,583,5362,-869,760,5530,-769,920,5682,-627,1045,5800,-429,1116,5868,-186,1122,5873,75,1067,5821,326,956,5716,540,806,5574,701,637,5413,823,456,5242,907,269,5064,958,78,4883,973,-113,4702,971,-303,4522,951,-492,4343,908,-679,4166,852,-865,3989,796]},"u-sweater":{go:180,bag:[560,5431,-1299,670,5472,-1137,781,5513,-974,891,5554,-812,988,5624,-653,1008,5770,-518,1008,5882,-353,1008,5933,-160,1008,5939,41,1008,5904,238,1008,5814,416,1008,5672,557,1008,5490,640,1008,5293,678,1010,5093,683,1047,4909,619,1126,4752,523,1215,4626,396,1291,4556,225,1324,4537,29,1303,4536,-170,1230,4536,-356,1115,4536,-520,970,4536,-658,815,4536,-785,700,4536,-949,602,4536,-1124,504,4536,-1299],in:301,bear:[-1050,3814,730,-1221,3652,615,-1353,3526,427,-1430,3453,187,-1442,3442,-74,-1386,3495,-325,-1269,3606,-531,-1106,3761,-666,-922,3935,-740,-737,4111,-803,-551,4287,-866,-364,4464,-923,-175,4644,-956,16,4825,-973,207,5006,-963,397,5186,-931,583,5362,-869,759,5529,-769,920,5681,-627,1045,5800,-429,1116,5868,-186,1122,5873,75,1067,5821,326,956,5716,540,805,5573,701,636,5412,823,455,5241,907,268,5063,959,77,4882,984,-114,4701,984,-305,4520,965,-493,4342,922,-679,4165,861,-865,3989,799]},"u-sailor":{go:182,bag:[560,5431,-1298,674,5462,-1135,788,5493,-973,902,5525,-811,995,5602,-655,1008,5758,-531,1008,5874,-368,1008,5931,-176,1008,5940,24,1008,5909,222,1008,5823,403,1008,5685,548,1008,5505,635,1008,5309,676,1010,5108,679,1047,4924,614,1124,4764,521,1213,4634,397,1289,4559,229,1324,4538,33,1304,4536,-166,1232,4536,-353,1118,4536,-518,978,4536,-662,821,4536,-787,703,4536,-948,603,4536,-1123,504,4536,-1298],in:320,bear:[-1044,3820,733,-1217,3656,619,-1351,3528,430,-1430,3453,189,-1442,3442,-75,-1385,3496,-327,-1266,3609,-534,-1101,3766,-669,-915,3942,-741,-727,4120,-800,-539,4299,-858,-349,4478,-910,-158,4659,-947,34,4841,-973,226,5024,-974,418,5205,-940,604,5382,-872,781,5550,-767,940,5700,-617,1056,5810,-405,1128,5879,-160,1124,5875,103,1057,5811,351,940,5701,562,785,5553,718,615,5393,845,445,5231,970,269,5064,1077,77,4883,1106,-115,4700,1093,-301,4523,1025,-487,4347,953,-673,4171,880,-858,3995,808]},"u-chef":{go:195,bag:[560,5431,-1285,672,5472,-1124,783,5514,-963,895,5555,-802,991,5629,-646,1008,5776,-513,1008,5885,-346,1008,5934,-153,1008,5939,47,1008,5902,243,1008,5811,420,1008,5669,559,1008,5487,641,1008,5291,678,1010,5091,678,1041,4905,616,1121,4747,525,1212,4624,398,1290,4556,228,1324,4537,33,1305,4536,-166,1232,4536,-352,1118,4536,-515,973,4536,-652,814,4536,-774,694,4536,-933,599,4536,-1109,504,4536,-1285],in:320,bear:[-1049,3815,731,-1220,3652,615,-1353,3526,427,-1430,3453,188,-1442,3442,-74,-1386,3495,-325,-1268,3607,-531,-1105,3761,-667,-921,3936,-739,-735,4113,-797,-548,4290,-855,-360,4467,-908,-171,4647,-943,20,4828,-960,212,5010,-960,402,5190,-930,587,5366,-867,764,5534,-766,924,5685,-622,1048,5803,-422,1118,5869,-178,1121,5872,83,1064,5818,334,952,5711,546,800,5568,706,631,5408,831,459,5244,945,270,5065,974,78,4884,975,-113,4702,971,-304,4521,959,-495,4340,939,-680,4164,874,-865,3989,804]},"u-dress":{go:194,bag:[560,5431,-1285,671,5474,-1125,781,5518,-965,892,5562,-805,988,5634,-648,1008,5777,-512,1008,5885,-345,1008,5934,-153,1008,5939,47,1008,5902,242,1008,5812,419,1008,5671,559,1008,5489,640,1008,5294,678,1011,5095,679,1048,4912,611,1126,4755,519,1215,4628,394,1291,4557,225,1325,4537,30,1304,4536,-168,1232,4536,-353,1117,4536,-516,973,4536,-653,816,4536,-776,699,4536,-937,602,4536,-1111,504,4536,-1285],in:320,bear:[-914,3943,762,-1071,3793,623,-1206,3666,446,-1296,3580,222,-1321,3557,-31,-1270,3605,-277,-1160,3710,-483,-1013,3849,-641,-852,4002,-771,-689,4156,-897,-508,4328,-948,-321,4505,-953,-135,4682,-958,52,4859,-962,239,5036,-958,424,5211,-925,604,5382,-860,776,5545,-758,930,5691,-616,1059,5813,-429,1166,5915,-220,1188,5936,31,1111,5862,263,1001,5758,471,866,5630,647,705,5478,778,533,5314,876,352,5143,941,167,4967,968,-20,4790,976,-207,4613,980,-393,4436,983,-580,4259,983,-752,4096,889]},"u-hanbok":{go:82,bag:[560,5431,-1397,678,5469,-1218,795,5508,-1039,912,5547,-860,1e3,5648,-695,1008,5809,-550,1008,5914,-361,1008,5957,-148,1008,5959,70,1008,5920,284,1008,5824,478,1008,5670,630,1008,5470,714,1008,5256,753,1012,5040,772,1086,4853,704,1194,4704,588,1300,4598,433,1382,4548,238,1415,4537,24,1391,4536,-191,1313,4536,-394,1191,4536,-574,1036,4536,-726,861,4536,-855,718,4536,-1018,610,4536,-1207,504,4536,-1397],in:320,bear:[-870,3984,839,-1022,3840,680,-1166,3704,508,-1278,3597,297,-1320,3558,43,-1294,3583,-216,-1191,3680,-436,-1048,3815,-609,-882,3973,-736,-703,4143,-825,-520,4316,-901,-337,4489,-977,-154,4663,-1051,35,4843,-1068,224,5022,-1034,412,5200,-988,597,5375,-925,773,5542,-823,934,5695,-684,1058,5813,-487,1133,5884,-246,1156,5905,13,1114,5866,269,1027,5783,502,893,5656,688,730,5502,823,556,5336,928,372,5162,997,186,4986,1059,1,4810,1120,-185,4634,1180,-375,4454,1190,-562,4276,1148,-718,4128,999]},"u-bomber":{go:155,bag:[560,5431,-1324,676,5475,-1158,793,5519,-992,909,5564,-826,998,5656,-669,1008,5807,-527,1008,5909,-348,1008,5950,-145,1008,5952,63,1008,5917,267,1008,5825,452,1008,5680,599,1008,5492,685,1008,5289,725,1012,5082,725,1059,4896,652,1149,4739,552,1247,4618,416,1328,4554,238,1364,4537,35,1344,4536,-171,1270,4536,-364,1153,4536,-535,1003,4536,-678,837,4536,-802,707,4536,-962,605,4536,-1143,504,4536,-1324],in:265,bear:[-1045,3819,786,-1217,3655,660,-1355,3525,469,-1442,3442,229,-1464,3421,-38,-1416,3467,-298,-1307,3570,-521,-1152,3717,-683,-969,3891,-779,-778,4072,-837,-585,4254,-890,-393,4436,-941,-199,4620,-979,-4,4805,-999,192,4991,-1001,387,5176,-974,577,5356,-912,759,5529,-812,924,5685,-668,1053,5808,-467,1140,5890,-225,1161,5910,40,1099,5851,295,997,5755,524,852,5617,703,681,5455,836,498,5282,932,308,5101,992,113,4917,1025,-83,4731,1027,-277,4546,997,-471,4363,957,-663,4180,906,-855,3998,854]},"u-sabai":{go:142,bag:[560,5431,-1337,681,5517,-1188,802,5604,-1040,922,5691,-891,1001,5780,-720,1008,5831,-517,1008,5869,-310,1008,5898,-102,1008,5892,108,1008,5859,316,1008,5823,523,1008,5759,722,1008,5577,801,1008,5368,777,1009,5160,744,1023,4968,664,1089,4798,562,1184,4655,442,1273,4567,275,1321,4539,73,1311,4536,-136,1242,4536,-334,1125,4536,-508,973,4536,-653,813,4536,-789,698,4536,-964,601,4536,-1150,504,4536,-1337],in:320,bear:[-885,3970,810,-1035,3828,663,-1175,3695,497,-1277,3598,287,-1322,3556,42,-1292,3584,-207,-1199,3673,-425,-1063,3801,-596,-913,3944,-744,-762,4087,-890,-595,4245,-994,-411,4419,-1003,-227,4594,-1013,-42,4769,-1016,142,4944,-1006,324,5117,-971,502,5285,-903,677,5451,-821,826,5592,-675,954,5714,-491,1055,5810,-280,1091,5843,-32,1060,5814,217,965,5724,433,842,5607,623,699,5472,782,529,5311,880,355,5146,964,176,4976,1020,-8,4801,1031,-193,4626,1034,-377,4451,1033,-562,4277,1038,-734,4114,956]},"u-xmas":{go:152,bag:[560,5431,-1327,671,5465,-1159,782,5498,-991,892,5532,-824,989,5600,-661,1008,5756,-532,1008,5874,-368,1008,5932,-173,1008,5939,30,1008,5906,231,1008,5816,413,1008,5673,556,1008,5490,645,1008,5296,710,1011,5096,716,1041,4917,625,1118,4756,528,1210,4627,401,1289,4556,229,1324,4537,30,1303,4536,-172,1227,4536,-361,1108,4536,-526,959,4536,-664,803,4536,-794,694,4536,-966,599,4536,-1147,504,4536,-1327],in:274,bear:[-1106,3760,778,-1250,3624,608,-1368,3513,397,-1436,3447,149,-1437,3446,-116,-1370,3510,-364,-1252,3623,-573,-1107,3760,-743,-916,3940,-788,-725,4121,-831,-535,4302,-872,-344,4483,-913,-152,4665,-946,41,4848,-968,233,5030,-989,424,5211,-963,604,5382,-865,780,5548,-755,938,5699,-605,1058,5813,-397,1123,5874,-147,1116,5867,117,1051,5806,366,931,5692,574,774,5543,727,602,5380,848,426,5213,959,236,5033,994,43,4850,982,-150,4667,969,-343,4484,944,-534,4303,905,-725,4122,865,-916,3941,824]},"u-padding":{go:90,bag:[560,5431,-1389,683,5488,-1215,806,5544,-1042,927,5604,-868,1003,5715,-698,1008,5848,-525,1008,5927,-320,1008,5959,-103,1008,5953,117,1008,5907,332,1008,5812,530,1008,5661,688,1008,5455,760,1008,5237,792,1020,5019,794,1098,4833,712,1214,4688,596,1329,4589,437,1416,4546,241,1450,4536,25,1426,4536,-194,1346,4536,-398,1220,4536,-578,1061,4536,-729,880,4536,-855,725,4536,-1008,613,4536,-1198,504,4536,-1389],in:320,bear:[-948,3910,780,-1103,3764,624,-1232,3641,429,-1314,3564,192,-1324,3554,-71,-1268,3607,-322,-1148,3721,-527,-1001,3860,-697,-828,4024,-809,-647,4196,-899,-466,4367,-986,-277,4546,-1032,-86,4728,-1052,106,4910,-1071,297,5090,-1048,484,5268,-991,670,5445,-926,846,5612,-823,994,5752,-656,1097,5850,-434,1167,5916,-188,1172,5921,74,1114,5866,326,1023,5779,558,890,5653,747,722,5494,875,540,5322,958,356,5147,1034,168,4968,1084,-23,4787,1098,-215,4606,1073,-405,4425,1042,-589,4251,964,-770,4079,877]}}};var Gf=[];for(let i=-1;i<2;i++)for(let e=-1;e<2;e++)for(let t=-1;t<2;t++)if(i||e||t){let n=Math.hypot(i,e,t);Gf.push([i/n,e/n,t/n])}var Qc=Gf.length,op=()=>({v:new Float64Array(Qc).fill(-1/0),p:new Float64Array(Qc*3)});function cp(i,e,t,n){for(let r=0;r<Qc;r++){let s=Gf[r],a=e*s[0]+t*s[1]+n*s[2];a>i.v[r]&&(i.v[r]=a,i.p[r*3]=e,i.p[r*3+1]=t,i.p[r*3+2]=n)}}function lp(i){let e=[],t=new Set;for(let n=0;n<Qc;n++){let r=i.p[n*3]+","+i.p[n*3+1]+","+i.p[n*3+2];i.v[n]===-1/0||t.has(r)||(t.add(r),e.push(i.p[n*3],i.p[n*3+1],i.p[n*3+2]))}return Float64Array.from(e)}function hp(i){let e=[];return i.updateMatrixWorld(!0),i.traverse(t=>{if(!t.isMesh||t.userData.line)return;let n=t.geometry,r=n&&n.getAttribute("position");if(!r||r.count<=4)return;let s=new Uint8Array(r.count),a=n.index&&n.index.array;if(a)for(let f=0;f<a.length;f++)s[a[f]]=1;else s.fill(1);let o=t.isSkinnedMesh&&t.skeleton&&n.getAttribute("skinIndex"),l=o&&n.getAttribute("skinWeight");if(!o||!l){let f=op();for(let g=0;g<r.count;g++)s[g]&&cp(f,r.getX(g),r.getY(g),r.getZ(g));let p=lp(f);p.length&&e.push({o:t,m:t,p});return}let c=t.bindMatrix.elements,h=new Map,u=r.count>3e3?2:1;for(let f=0;f<r.count;f+=u){if(!s[f])continue;let p=r.getX(f),g=r.getY(f),b=r.getZ(f),m=c[0]*p+c[4]*g+c[8]*b+c[12],d=c[1]*p+c[5]*g+c[9]*b+c[13],M=c[2]*p+c[6]*g+c[10]*b+c[14];for(let y=0;y<4;y++){if(l.getComponent(f,y)<.05)continue;let x=o.getComponent(f,y),v=t.skeleton.boneInverses[x];if(!v)continue;let S=v.elements,w=h.get(x);w||h.set(x,w=op()),cp(w,S[0]*m+S[4]*d+S[8]*M+S[12],S[1]*m+S[5]*d+S[9]*M+S[13],S[2]*m+S[6]*d+S[10]*M+S[14])}}h.forEach((f,p)=>{let g=lp(f);g.length&&t.skeleton.bones[p]&&e.push({o:t.skeleton.bones[p],m:t,p:g})})}),e}var iv=i=>{for(;i;i=i.parent)if(!i.visible)return!1;return!0};function fp(i,e,t,n){let r=e.high-e.low,s=(e.low+e.high)/2,a=e.up==null?.1:e.up,o=Math.tan(e.fov*Math.PI/360),l=r/2/o,c=Math.hypot(a,l),h=-a/c,u=-l/c,f=112/o,p={l:1/0,r:-1/0,t:-1/0,b:1/0};for(let g of i){if(!iv(g.m))continue;let b=g.o.matrixWorld.elements,m=g.p,d=1/0,M=-1/0,y=1/0,x=-1/0;for(let v=0;v<m.length;v+=3){let S=m[v],w=m[v+1],_=m[v+2],E=b[0]*S+b[4]*w+b[8]*_+b[12],C=b[1]*S+b[5]*w+b[9]*_+b[13]-s-a,T=b[2]*S+b[6]*w+b[10]*_+b[14];if(t){let P=Math.hypot(E,T),D=P*f/Math.sqrt(Math.max(.01,l*l-P*P));D>M&&(M=D),-D<d&&(d=-D),T=P}let I=Math.max(.1,C*h+(T-l)*u),L=(C*-u+(T-l)*h)*f/I;if(!t){let P=E*f/I;P<d&&(d=P),P>M&&(M=P)}L<y&&(y=L),L>x&&(x=L)}n&&n(g.m,d,M,x,y),d<p.l&&(p.l=d),M>p.r&&(p.r=M),x>p.t&&(p.t=x),y<p.b&&(p.b=y)}return p}var rv="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_",Vn=new Int8Array(128);for(let i=0;i<64;i++)Vn[rv.charCodeAt(i)]=i;function sv(i){let e=[];for(let t=0;t<i.length;){let n=Vn[i.charCodeAt(t)]*64+Vn[i.charCodeAt(t+1)],r=Vn[i.charCodeAt(t+2)],s=Math.floor(n/36),a=n%36;t+=3;for(let o=0;o<r;o++,t+=3)e.push(s,a+o,Vn[i.charCodeAt(t)]*4096+Vn[i.charCodeAt(t+1)]*64+Vn[i.charCodeAt(t+2)]-131072)}return e}function up(i){typeof i=="string"&&(i=sv(i));let e=new Float32Array(3600).fill(NaN),t=0,n=0,r=0,s=0;for(let a=0;a<i.length;a+=3){let o=i[a+2]*1e-5;e[i[a]*100+i[a+1]]=o,i[a+1]===35&&(t+=o,n++),i[a+1]===0&&(r+=o,s++)}return e.top=n?t/n:NaN,e.bottom=s?r/s:NaN,e}function av(i,e,t){let n=e/10-.5,r=(t+90)/5-.5,s=Math.floor(n),a=Math.floor(r),o=n-s,l=r-a,c=0,h=0;for(let p=0;p<2;p++)for(let g=0;g<2;g++){let b=i[((s+p)%36+36)%36*100+a+g];if(!(b>-1e9))continue;let m=(p?o:1-o)*(g?l:1-l);c+=m*b,h+=m}let u=h>1e-6?c/h:0,f=90-5/2;return t>f&&i.top===i.top?u+(i.top-u)*(t-f)/(5/2):t<-f&&i.bottom===i.bottom?u+(i.bottom-u)*(-f-t)/(5/2):u}function dp(i,e,t,n,r,s){let a=t-e[0],o=n-e[1],l=r-e[2],c=Math.hypot(a,o,l)||1e-9,h=(Math.atan2(a,l)*180/Math.PI+360)%360,u=Math.asin(Math.max(-1,Math.min(1,o/c)))*180/Math.PI,f=(c+av(i,h,u))/c;return s[0]=e[0]+a*f,s[1]=e[1]+o*f,s[2]=e[2]+l*f,s}var ov=4;var cv=1e-4;function Hf(i){let e=r=>Vn[i.charCodeAt(r)]*64+Vn[i.charCodeAt(r+1)]-180,t=e(0),n=new Float32Array((i.length-6)/2);for(let r=0;r<n.length;r++)n[r]=(Vn[i.charCodeAt(6+2*r)]*64+Vn[i.charCodeAt(7+2*r)]-2048)*cv;return{a0:t,lo:e(2),hi:e(4),v:n,ring:t===-180}}function lv(i,e){let t=i.v.length,n=(e-i.a0)/ov,r=Math.floor(n),s=n-r,a=o=>i.v[i.ring?(o%t+t)%t:Math.max(0,Math.min(t-1,o))];return a(r)*(1-s)+a(r+1)*s}function pp(i,e,t,n,r,s){let a=t-e[0],o=n-e[1],l=r-e[2],c=Math.atan2(a,i.ring?l:o)*180/Math.PI;if(!i.ring&&(c<i.lo||c>i.hi)){c=c<i.lo?i.lo:i.hi;let f=Math.hypot(a,o),p=c*Math.PI/180;a=f*Math.sin(p),o=f*Math.cos(p)}let h=Math.hypot(a,o,l)||1e-9,u=(h+lv(i,c))/h;return s[0]=e[0]+a*u,s[1]=e[1]+o*u,s[2]=e[2]+l*u,s}var mp=(i,e,t,n)=>Math.floor((Math.atan2(i,t)*180/Math.PI+360)/2)%180*90+Math.min(89,Math.max(0,Math.floor((Math.asin(Math.max(-1,Math.min(1,e/n)))*180/Math.PI+90)/2)));function Vf(){return{lo:new Float32Array(16200).fill(-1),hi:new Float32Array(16200).fill(-1),hv:new Float32Array(16200).fill(-1)}}function $c(i,e,t,n,r,s){let a=t-e[0],o=n-e[1],l=r-e[2],c=Math.hypot(a,o,l);if(!c)return;let h=mp(a,o,l,c);c>i.hi[h]&&(i.hi[h]=c),s&&c>i.hv[h]&&(i.hv[h]=c),(i.lo[h]<0||c<i.lo[h])&&(i.lo[h]=c)}function Wf(i,e,t){return qf(i.lo,e,t)}function qf(i,e,t){let n=new Float32Array(16200).fill(NaN),r=new Float64Array(16200).fill(1/0);for(let s=0;s<180;s++){let a=s*90;for(let o=-e;o<=e;o++){let l=((s+o)%180+180)%180*90;for(let c=0;c<90;c++){let h=i[l+c];h>=0&&h<r[a+c]&&(r[a+c]=h)}}}for(let s=0;s<180;s++){let a=s*90;for(let o=0;o<90;o++){let l=1/0,c=Math.min(89,o+e);for(let h=Math.max(0,o-e);h<=c;h++){let u=r[a+h];u<l&&(l=u)}l<1/0&&(n[a+o]=l-t)}}return n}function Oa(i,e,t){for(let n=0;n<i.length;n++)i[n]===i[n]&&e.hi[n]>=0&&i[n]<e.hi[n]+t&&(i[n]=e.hi[n]+t);return i}function gp(i,e,t){let n=0;for(let r=0;r<i.length;r+=3){let s=i[r]-e[0],a=i[r+1]-e[1],o=i[r+2]-e[2],l=Math.hypot(s,a,o);if(!l)continue;let c=t[mp(s,a,o,l)];if(!(l>c)||c<=0)continue;let h=c/l;i[r]=e[0]+s*h,i[r+1]=e[1]+a*h,i[r+2]=e[2]+o*h,n++}return n}var Xf=["h-cat","h-bunny","x-ribbon","h-flowers"],jf=.003,bp=5e-4,Kf=.01,Yf=8,xp=["r-twin|h-flowers"],_p=.02,yp=.001;function vp(i,e){let t=Float64Array.from(i),n=new Float64Array(90);for(let o=0;o<90;o++)n[o]=Math.max(.02,Math.cos(((o+.5)*2-90)*Math.PI/180));let r=(o,l,c)=>{let h=o*90+l,u=t[h];for(let f=0;f<c.length;f+=2){let p=l+c[f+1];if(p<0||p>=90)continue;let g=t[((o+c[f])%180+180)%180*90+p]+e*2*Math.hypot(c[f]*n[l],c[f+1]);g<u&&(u=g)}t[h]=u},s=[-1,-1,-1,0,-1,1,0,-1],a=[1,1,1,0,1,-1,0,1];for(let o=0;o<2;o++){for(let l=0;l<180;l++)for(let c=0;c<90;c++)r(l,c,s);for(let l=179;l>=0;l--)for(let c=89;c>=0;c--)r(l,c,a)}return t}var Jf=0,Zf=8;function el(i,e,t,n,r,s,a,o=Zf,l=2){let c=360/l,h=180/l,u=(E,C,T,I)=>Math.floor((Math.atan2(E,T)*180/Math.PI+360)/l)%c*h+Math.min(h-1,Math.max(0,Math.floor((Math.asin(Math.max(-1,Math.min(1,C/I)))*180/Math.PI+90)/l))),f=i.length/3,p=new Map,g=new Int32Array(f);for(let E=0;E<f;E++){let C=Math.round(i[3*E]*1e5)+","+Math.round(i[3*E+1]*1e5)+","+Math.round(i[3*E+2]*1e5),T=p.get(C);T===void 0&&p.set(C,T=p.size),g[E]=T}let b=p.size,m=Math.floor(e?e.length/3:f/3),d=new Float64Array(b),M=new Float64Array(b),y=new Uint8Array(f),x=a*.02,v=E=>e?[e[3*E],e[3*E+1],e[3*E+2]]:[3*E,3*E+1,3*E+2],S=(E,C)=>{let T=3*E[0],I=3*E[1],L=3*E[2],P=Math.max(Math.hypot(i[T]-i[I],i[T+1]-i[I+1],i[T+2]-i[I+2]),Math.hypot(i[I]-i[L],i[I+1]-i[L+1],i[I+2]-i[L+2]),Math.hypot(i[L]-i[T],i[L+1]-i[T+1],i[L+2]-i[T+2])),D=Math.min(16,Math.max(1,Math.ceil(P/a)));for(let k=0;k<=D;k++)for(let U=0;U<=D-k;U++){let z=k/D,V=U/D,Y=1-z-V,J=i[T]*z+i[I]*V+i[L]*Y-t[0],ce=i[T+1]*z+i[I+1]*V+i[L+1]*Y-t[1],he=i[T+2]*z+i[I+2]*V+i[L+2]*Y-t[2],oe=Math.hypot(J,ce,he);oe&&C(z,V,Y,oe,u(J,ce,he,oe))}},w=(E,C)=>{let T=i[3*E]-t[0],I=i[3*E+1]-t[1],L=i[3*E+2]-t[2],P=Math.hypot(T,I,L);if(!P)return;let D=P+C;if(C<0&&s){let U=s[u(T,I,L,P)];U>0&&D<U&&(D=Math.min(P,U))}if(D===P)return;let k=D/P;i[3*E]=t[0]+T*k,i[3*E+1]=t[1]+I*k,i[3*E+2]=t[2]+L*k,y[E]=1};if(r){for(let E=0;E<m;E++){let C=v(E),T=0;if(S(C,(I,L,P,D,k)=>{let U=r[k];U-D>T&&(T=U-D)}),T>0)for(let I of C)T>d[g[I]]&&(d[g[I]]=T)}for(let E=0;E<f;E++)d[g[E]]>0&&w(E,d[g[E]])}if(n){let E=Array.from({length:m},(C,T)=>T);for(let C=0;C<o&&E.length;C++){M.fill(0);let T=[];for(let I of E){let L=v(I),P=!1;S(L,(D,k,U,z,V)=>{let Y=n[V];if(!(Y>0)||z-Y<=x)return;let J=z-Y,ce=D*D+k*k+U*U,he=[D,k,U];for(let oe=0;oe<3;oe++){let ae=g[L[oe]];if(d[ae]>0)continue;let ve=J*he[oe]/ce;ve>M[ae]&&(M[ae]=ve)}P=!0}),P&&T.push(I)}for(let I=0;I<f;I++)M[g[I]]>0&&w(I,-M[g[I]]);E=T}if(E.length){M.fill(0);for(let C of E){let T=v(C),I=0;if(S(T,(L,P,D,k,U)=>{let z=n[U];z>0&&k-z>I&&(I=k-z)}),I>x)for(let L of T){let P=g[L];!(d[P]>0)&&I>M[P]&&(M[P]=I)}}for(let C=0;C<f;C++)M[g[C]]>0&&w(C,-M[g[C]])}}let _=0;for(let E=0;E<f;E++)_+=y[E];return _}function Qf(){return"const fitTris = "+el+`;
onmessage = (e) => { const d = e.data; const k = fitTris(d.P, d.idx, d.c, d.lim, d.floor, d.low, d.step, d.R, d.B); postMessage({ id: d.id, k, P: d.P }, [d.P.buffer]); };
`}function Mp(i,e,t,n,r,s){let a=Math.PI/180,o=n.length,l=u=>Number.isFinite(u),c=(u,f,p,g)=>{let b=u[f],m=u[p];return l(b)&&l(m)?b*(1-g)+m*g:l(b)?b:m},h=0;for(let u=0;u<i.length;u+=3){let f=i[u]-e[0],p=i[u+1]-e[1],g=i[u+2]-e[2],b=Math.hypot(f,p,g);if(!b)continue;let m=Math.atan2(f,g),d=(m/a%360+360)%360/2-.5,M=(Math.floor(d)%o+o)%o,y=(M+1)%o,x=d-Math.floor(d),v=c(n,M,y,x),S=c(s,M,y,x),w=c(r,M,y,x);if(!(v>0)||!l(S)||!l(w))continue;let _=Math.min(1,v/2),E=Math.min(88*a,Math.asin(Math.max(-1,Math.min(1,p/b)))+v*2*a),C=b+_*(S-w);i[u]=e[0]+C*Math.cos(E)*Math.sin(m),i[u+1]=e[1]+C*Math.sin(E),i[u+2]=e[2]+C*Math.cos(E)*Math.cos(m),h++}return h}var Ds={f:{r:["h-beanie|r-long","h-beanie|r-pony","h-beanie|r-bun","h-beanie|r-spiky","h-beanie|r-twin","h-beanie|r-wave","h-cap|r-long","h-cap|r-pony","h-cap|r-bun","h-cap|r-spiky","h-cap|r-twin","h-cap|r-wave","h-cap|r-swept","h-chef|r-pony","h-chef|r-twin","h-santa|r-pony","h-santa|r-bun","h-santa|r-spiky","h-santa|r-twin","h-santa|r-wave","h-santa|r-swept","h-straw|r-long","h-straw|r-bob","h-straw|r-short","h-straw|r-pony","h-straw|r-bun","h-straw|r-spiky","h-straw|r-twin","h-straw|r-wave","h-straw|r-swept","h-witch|r-long","h-witch|r-bob","h-witch|r-short","h-witch|r-pony","h-witch|r-bun","h-witch|r-twin","h-witch|r-wave","h-bunny|r-spiky","h-cat|r-spiky","h-pumpkin|r-long","h-pumpkin|r-bob","h-pumpkin|r-short","h-pumpkin|r-pony","h-pumpkin|r-bun","h-pumpkin|r-spiky","h-pumpkin|r-twin","h-pumpkin|r-wave","h-pumpkin|r-swept","h-santa|r-long"],b:["h-beanie|x-ribbon","h-bunny|x-ribbon","h-cap|x-ribbon","h-cat|x-ribbon","h-chef|x-ribbon","h-flowers|x-ribbon","h-pumpkin|x-ribbon","h-santa|x-ribbon","h-straw|x-ribbon","h-witch|x-ribbon","h-earmuff|x-ribbon"],x:{"h-bow|x-cherry":[0,0,-15],"h-bow|x-heart":[0,0,-10],"h-bow|x-holly":[0,0,-10],"h-bow|x-star":[0,0,-10],"h-bow|x-thaipin":[0,0,-15],"h-chef|x-cherry":[0,0,-25],"h-chef|x-thaipin":[0,0,-30],"h-horns|x-ribbon":[-20,0,0],"h-santa|x-flower":[0,0,35]},w:{"h-cat|r-spiky":2,"h-bunny|r-spiky":2}},m:{r:["h-beanie|r-long","h-beanie|r-pony","h-beanie|r-bun","h-beanie|r-spiky","h-beanie|r-twin","h-beanie|r-wave","h-cap|r-long","h-cap|r-pony","h-cap|r-bun","h-cap|r-spiky","h-cap|r-twin","h-cap|r-wave","h-cap|r-swept","h-chef|r-pony","h-chef|r-twin","h-santa|r-pony","h-santa|r-bun","h-santa|r-spiky","h-santa|r-twin","h-santa|r-wave","h-santa|r-swept","h-straw|r-long","h-straw|r-bob","h-straw|r-pony","h-straw|r-bun","h-straw|r-twin","h-straw|r-wave","h-straw|r-swept","h-witch|r-long","h-witch|r-bob","h-witch|r-pony","h-witch|r-bun","h-witch|r-twin","h-witch|r-wave","h-cat|r-pony","h-flowers|r-bun","h-bunny|r-spiky","h-cat|r-spiky","h-pumpkin|r-long","h-pumpkin|r-bob","h-pumpkin|r-short","h-pumpkin|r-pony","h-pumpkin|r-bun","h-pumpkin|r-spiky","h-pumpkin|r-twin","h-pumpkin|r-wave","h-pumpkin|r-swept","h-santa|r-long"],b:["h-beanie|x-ribbon","h-bunny|x-ribbon","h-cap|x-ribbon","h-cat|x-ribbon","h-chef|x-ribbon","h-flowers|x-ribbon","h-pumpkin|x-ribbon","h-santa|x-ribbon","h-straw|x-ribbon","h-witch|x-ribbon","h-earmuff|x-ribbon"],x:{"h-bow|x-cherry":[0,0,-15],"h-bow|x-heart":[0,0,-10],"h-bow|x-holly":[0,0,-10],"h-bow|x-star":[0,0,-10],"h-bow|x-thaipin":[0,0,-15],"h-chef|x-cherry":[0,0,-25],"h-chef|x-thaipin":[0,0,-25],"h-horns|x-ribbon":[-20,0,0],"h-santa|x-flower":[0,0,35]},w:{"h-cat|r-spiky":3,"h-bunny|r-spiky":2}}};var pl=new URL("./",import.meta.url).href,wl=!1;function dv(i,e){pl=String(i).replace(/\/?$/,"/"),wl=!!e}var Or="e8dcef9a.1dcfc777",ml={"s-1":"#ffe7d6","s-2":"#f7d3b6","s-3":"#e7b58e","s-4":"#c48a62","s-5":"#8fc7f0"},nl={"c-black":"#2e2624","c-brown":"#5b3a24","c-choco":"#7a4a2b","c-blonde":"#e0b25a","c-pink":"#f28fb0","c-lav":"#a98be8","c-mint":"#6fcfb8","c-silver":"#c3c9d3"},Sp={"c-black":"#6b5d5a","c-brown":"#9a6a48","c-choco":"#b98258","c-blonde":"#fbe3a6","c-pink":"#ffd0df","c-lav":"#dccdfc","c-mint":"#c4f2e6","c-silver":"#f2f5fa"},nr={"h-beaniecream":["h-beanie","#f5ebd6","#e7d5b4","#fff7e8"],"h-beanieblack":["h-beanie","#262626","#171717","#52525b"],"h-capblack":["h-cap","#22242a","#14161a","#374151"],"h-cappink":["h-cap","#f48fb1","#e06b95","#fbcfe8"],"l-cargoblack":["l-cargo","#27272a","#1f1f23"],"l-jeanslight":["l-jeans","#7ba7d7","#5a89bd","#a3c4ea"],"l-jogger":["l-pants","#9ca3af","#6b7280"],"k-heels":["k-mary","#d6415b","#a82c44","#f5c2cb"]},pv={"k-heels":.048},Wa={"v-classic":null,"v-sky":{iris:"#2563eb","iris-dark":"#1e3a8a","iris-light":"#60a5fa","iris-glow":"#bfdbfe",cheek:"#ff9ab0"},"v-amber":{iris:"#d97706","iris-dark":"#78350f","iris-light":"#fbbf24","iris-glow":"#fef3c7",cheek:"#fca5a5"},"v-emerald":{iris:"#059669","iris-dark":"#064e3b","iris-light":"#34d399","iris-glow":"#a7f3d0",cheek:"#ff9ab0"},"v-violet":{iris:"#7c3aed","iris-dark":"#4c1d95","iris-light":"#a78bfa","iris-glow":"#ddd6fe",cheek:"#f9a8d4"},"v-rose":{iris:"#db2777","iris-dark":"#831843","iris-light":"#f472b6","iris-glow":"#fbcfe8",cheek:"#ff7b9c"},"v-sweet":{iris:"#4a2b1d","iris-dark":"#2a150c","iris-light":"#c2835b","iris-glow":"#fff1d6",cheek:"#ff8da8"},"v-starry":{iris:"#3b4cca","iris-dark":"#1e2566","iris-light":"#7dd3fc","iris-glow":"#e0f2fe",cheek:"#ff96b4"},"v-honey":{iris:"#b45309","iris-dark":"#6b2c06","iris-light":"#fcd34d","iris-glow":"#fef9c3",cheek:"#ff9c94"},"v-mint":{iris:"#10b981","iris-dark":"#065f46","iris-light":"#6ee7b7","iris-glow":"#d1fae5",cheek:"#ff96b4"}},Sl={"y-classic":null,"y-big":{eye:[1.14,1.18]},"y-smile":{keys:{"happy-L":.62,"happy-R":.62}},"y-sleepy":{keys:{"blink-L":.34,"blink-R":.34}},"o-classic":null,"o-grin":{keys:{open:.92}},"o-cat":{cat:[1.34,.46,1.85]},"o-pout":{keys:{puff:1}},"i-classic":null,"i-arch":{brow:[.06,.16],browB:.045},"i-soft":{brow:[.03,-.3]},"i-thick":{browS:[1.08,2.1]},"n-classic":null,"n-button":{nose:"button"},"n-drop":{nose:"drop"},"n-perk":{nose:"perk"}},rm=["y","o","i","n"],Ap=["happy-L","happy-R","blink-L","blink-R"],sm=new Set(["eye-white","eye-shade","iris","iris-dark","iris-light","iris-glow","pupil","shine","lash"]),Ep=new Set(["mouth","mouth-in","tongue"]);function mv(i){let e={keys:{}};for(let t of rm){let n=Sl[i[t]];if(n)for(let r in n)r==="keys"?Object.assign(e.keys,n.keys):e[r]=n[r]}return e}var gv=1.38;function gl(i){let e=new qe(new Float32Array(i.count*3),3);for(let t=0;t<i.count;t++)e.setXYZ(t,i.getX(t),i.getY(t),i.getZ(t));return e}function $f(i){let e=i.count*i.itemSize;if(!i.isInterleavedBufferAttribute)return new qe(i.array.slice(0,e),i.itemSize,i.normalized);let t=i.data.array,n=i.data.stride,r=new t.constructor(e);for(let s=0;s<i.count;s++)for(let a=0;a<i.itemSize;a++)r[s*i.itemSize+a]=t[s*n+i.offset+a];return new qe(r,i.itemSize,i.normalized)}function Su(i){let e=new vt;e.name=i.name,i.index&&e.setIndex($f(i.index));for(let t in i.attributes)e.setAttribute(t,$f(i.attributes[t]));for(let t in i.morphAttributes)e.morphAttributes[t]=i.morphAttributes[t].map($f);e.morphTargetsRelative=i.morphTargetsRelative;for(let t of i.groups)e.addGroup(t.start,t.count,t.materialIndex);return e.setDrawRange(i.drawRange.start,i.drawRange.count),e}function Pr(i,e,t,n,r){if(!i.length||!e.length||!(n>0))return;let s=1/0,a=-1/0;for(let f of e){let p=f.geometry.getAttribute("position");for(let g=0;g<p.count;g++)s=Math.min(s,p.getX(g)),a=Math.max(a,p.getX(g))}let o=(s+a)/2,l=f=>t?f<o?-1:1:0,c={};for(let f of e){let p=f.geometry.getAttribute("position");for(let g=0;g<p.count;g++){let b=p.getX(g),m=p.getY(g),d=c[l(b)]||(c[l(b)]=[1/0,-1/0,1/0,-1/0]);d[0]=Math.min(d[0],b),d[1]=Math.max(d[1],b),d[2]=Math.min(d[2],m),d[3]=Math.max(d[3],m)}}let h={};for(let f in c)h[f]=[(c[f][0]+c[f][1])/2,(c[f][2]+c[f][3])/2];let u=gv*n;for(let f of i){let p=f.geometry=Su(f.geometry);f.userData.own=!0;let g=gl(p.getAttribute("position")),b=new Int8Array(g.count);for(let m=0;m<g.count;m++)b[m]=l(g.getX(m));for(let m=0;m<g.count;m++){let d=h[b[m]];if(!d)continue;let M=g.getX(m)-d[0],y=g.getY(m)-d[1],x=r(M,y,b[m],!1);g.setXYZ(m,d[0]+x[0],d[1]+x[1],g.getZ(m)+(M*M+y*y-x[0]*x[0]-x[1]*x[1])/(2*u)*.5)}p.setAttribute("position",g),p.morphAttributes.position&&(p.morphAttributes.position=p.morphAttributes.position.map(m=>{let d=gl(m);for(let M=0;M<d.count;M++)if(p.morphTargetsRelative){let y=r(d.getX(M),d.getY(M),b[M],!0);d.setXY(M,y[0],y[1])}else{let y=h[b[M]];if(!y)continue;let x=r(d.getX(M)-y[0],d.getY(M)-y[1],b[M],!1);d.setXY(M,y[0]+x[0],y[1]+x[1])}return d})),p.computeBoundingBox(),p.computeBoundingSphere()}}function bv(i){let e=1/0,t=-1/0;for(let a of i){let o=a.geometry.getAttribute("position");for(let l=0;l<o.count;l++)e=Math.min(e,o.getX(l)),t=Math.max(t,o.getX(l))}let n=(e+t)/2,r={};for(let a of i){let o=a.geometry.getAttribute("position");for(let l=0;l<o.count;l++){let c=o.getX(l),h=c<n?-1:1,u=r[h]||(r[h]=[1/0,-1/0]);u[0]=Math.min(u[0],c),u[1]=Math.max(u[1],c)}}let s={};for(let a in r)s[a]=(r[a][1]-r[a][0])/2;return s}function xv(i){let e=[];for(let t of i){let n=t.geometry.getAttribute("position");for(let r=0;r<n.count;r++)e.push([n.getX(r),n.getY(r)])}return am(e,14)}function am(i,e){let t=1/0,n=-1/0,r=1/0,s=-1/0;for(let[u,f]of i)t=Math.min(t,u),n=Math.max(n,u),r=Math.min(r,f),s=Math.max(s,f);if(!(n>t))return null;let a=(r+s)/2,o=new Array(e).fill(1/0),l=new Array(e).fill(-1/0);for(let[u,f]of i){let p=Math.min(e-1,Math.floor((u-t)/(n-t)*e));o[p]=Math.min(o[p],f-a),l[p]=Math.max(l[p],f-a)}let c=o.map((u,f)=>u<1/0?(u+l[f])/2:null);for(let u=0;u<e;u++)c[u]===null&&(c[u]=c[u-1]??c.find(f=>f!==null)??0);let h=(n-t)/2;return{hw:h,cx:(t+n)/2,cy:a,at(u){let f=Math.max(0,Math.min(e-1,(u+h)/(2*h)*e-.5)),p=Math.min(e-2,Math.floor(f)),g=f-p;return c[p]*(1-g)+c[p+1]*g}}}function om(i){let e=1/0,t=-1/0;for(let n of i){if(n.material.name!=="eye-white")continue;let r=n.geometry.getAttribute("position");for(let s=0;s<r.count;s++)e=Math.min(e,r.getY(s)),t=Math.max(t,r.getY(s))}return t-e}function _v(i,e){let t=a=>i.filter(o=>a.has(o.material.name)),n=i.filter(a=>a.material.name==="eye-white"),r=i.filter(a=>a.material.name==="brow"),s=om(n);if(e.eye&&(Pr(t(sm),n,!0,s,(a,o)=>[a*e.eye[0],o*e.eye[1]]),Pr(r,r,!0,s,(a,o,l,c)=>[a,o+(c?0:s*(e.eye[1]-1)*.5)])),e.mouth){let a=t(Ep);Pr(a,a.filter(o=>o.material.name==="mouth"),!1,s,(o,l)=>[o*e.mouth[0],l*e.mouth[1]])}if(e.cat){let a=t(Ep).filter(l=>l.material.name==="mouth"),o=xv(a);if(o){let[l,c,h]=e.cat;Pr(a,a,!1,s,(u,f,p,g)=>{if(g)return[u*l,f];let b=Math.max(-1,Math.min(1,u/(o.hw*.9)));return[u*l,(f-o.at(u))*h+o.hw*c*(.45-Math.abs(Math.sin(Math.PI*b)))]})}}if(e.browS&&Pr(r,r,!0,s,(a,o,l,c)=>[a*e.browS[0],c?o:o*e.browS[1]]),e.browB){let a=bv(r);Pr(r,r,!0,s,(o,l,c,h)=>h?[o,l]:[o,l+s*e.browB*(1-Math.min(1,(o/(a[c]||1))**2))])}if(e.brow){let a=e.brow[1];Pr(r,r,!0,s,(o,l,c,h)=>{let u=c*a,f=Math.cos(u),p=Math.sin(u);return[o*f-l*p,o*p+l*f+(h?0:s*e.brow[0])]})}}function yv(i,e){if(!i||!e||!e.length)return null;let t=e.find(m=>{if(!m.isMesh||!m.material||m.material.name!=="skin"||!m.geometry||m.geometry.getAttribute("color"))return!1;let d=m.geometry.getAttribute("position");return d&&d.count>=20&&d.count<=2e3});if(!t)return null;let n=t.geometry=Su(t.geometry);t.userData.own=!0;let r=gl(n.getAttribute("position")),s=1/0,a=-1/0,o=1/0,l=-1/0,c=1/0,h=-1/0;for(let m=0;m<r.count;m++){let d=r.getX(m),M=r.getY(m),y=r.getZ(m);d<s&&(s=d),d>a&&(a=d),M<o&&(o=M),M>l&&(l=M),y<c&&(c=y),y>h&&(h=y)}let u=(s+a)*.5,f=(o+l)*.5,p=(c+h)*.5,g=Math.max(.001,(l-o)*.5),b=Math.max(.001,(h-c)*.5);for(let m=0;m<r.count;m++){let d=r.getX(m)-u,M=r.getY(m)-f,y=r.getZ(m)-p,x=d,v=M,S=y;if(i==="button")x=d*1.16,v=M*1.28,S=y*1.42+(y>0?b*.25:0);else if(i==="drop"){let w=Math.max(-1,Math.min(1,M/g)),_=1-.38*w;x=d*1.02*_,v=M*1.56-g*.2,S=y*(1.36-.16*w)+(y>0?b*.18:0)}else if(i==="perk"){let w=Math.max(0,y/b);x=d*.86,v=M*1.14+b*.56*w,S=y*1.64+b*.36*w}r.setXYZ(m,u+x,f+v,p+S)}if(n.setAttribute("position",r),n.deleteAttribute("normal"),n.computeVertexNormals(),n.computeBoundingBox(),n.computeBoundingSphere(),t.material&&t.material.color){let m=i==="button"?["#e28e7d",.18]:i==="drop"?["#c47e63",.16]:["#d89178",.15];t.material.color=t.material.color.clone().lerp(Wn(m[0]),m[1])}return t}function Je(i){return nr[i]?nr[i][0]:i}var zs=1.15,Tp={"z-1":.9,"z-2":.95,"z-3":1,"z-4":1.05,"z-5":1.1},vv=["Spine","Spine1","Spine2","Neck","Head","LeftLeg","LeftFoot","RightLeg","RightFoot","LeftForeArm","LeftHand","RightForeArm","RightHand"];function qa(i){let e=i.g==="m",t=Object.assign({s:"s-1",r:e?"r-short":"r-long",c:"c-black",u:"u-uniform",l:e?"l-pants":"l-skirt",k:"k-sneaker",z:"z-3"},i);return t.g=e?"m":"f",t.u&&Dt.parts[t.u]&&Dt.parts[t.u].full&&delete t.l,t}var bu={"h-santa":2},Mv=["g","z","s","v","r","c","u","l","k","h","e","j","w","x","a","m"];function Ur(i){let e=qa(i||{}),t=n=>Dt.parts[Je(n)]||(Dt.props||[]).includes(Je(n));return Mv.map(n=>e[n]?n==="v"?e[n]!=="v-classic"&&Wa[e[n]]?e[n]:"":n==="g"||n==="z"||n==="s"||n==="c"||(n==="m"?Cr[e[n]]:t(e[n]))?e[n]+(bu[e[n]]?"~"+bu[e[n]]:""):"":"").join("|")+wv(e)}function wv(i){let e=rm.map(t=>i[t]&&Sl[i[t]]?i[t]:"").join("");return e?"|"+e:""}function Sv(i){return!!Dt.parts[Je(i)]||(Dt.props||[]).includes(Je(i))||i in Wa||i in Sl}var Av=Dt,cm=Dt.v||"1",Au=new Xc;Au.setMeshoptDecoder(tp);var il=new Map;function lm(i){return wl?i.text().then(e=>{let t=atob(e.trim()),n=new Uint8Array(t.length);for(let r=0;r<t.length;r++)n[r]=t.charCodeAt(r);return n.buffer}):i.arrayBuffer()}function Ga(i){if(!il.has(i)){let e=pl+i+(wl?".txt":"")+"?v="+cm,t=[600,1500],n=r=>fetch(e,{cache:"force-cache"}).then(s=>{if(!s.ok)throw new Error(i+" "+s.status);return lm(s)}).then(s=>Au.parseAsync(s,pl)).catch(s=>{if(r<t.length)return new Promise(a=>setTimeout(a,t[r])).then(()=>n(r+1));throw il.delete(i),s});il.set(i,n(0))}return il.get(i)}var Wn=i=>new Pe(i),eu=null;function hm(){if(!eu){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d"),n=t.createRadialGradient(64,64,4,64,64,62);n.addColorStop(0,"rgba(40,24,16,.42)"),n.addColorStop(.6,"rgba(40,24,16,.16)"),n.addColorStop(1,"rgba(40,24,16,0)"),t.fillStyle=n,t.fillRect(0,0,128,128),eu=new gr(e)}let i=new nt(new Mi(.5,.34),new Jt({map:eu,transparent:!0,depthWrite:!1}));return i.rotation.x=-Math.PI/2,i.position.y=.002,i.renderOrder=-1,i}var Ns=null;function fm(){if(!Ns){let i=new Uint8Array([138,138,138,141,162,232,255,255]);Ns=new Xi(i,i.length,1,Ms),Ns.minFilter=Ns.magFilter=Et,Ns.needsUpdate=!0}return Ns}function um(i){i.fragmentShader=i.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
    float rimF = 1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
    rimF = smoothstep(0.58, 0.9, rimF) * (0.35 + 0.65 * clamp(normal.y * 0.8 + 0.4, 0.0, 1.0));
    reflectedLight.directDiffuse += rimF * 0.55 * material.diffuseColor;`)}function ir(i,e){let t=new fa({color:e||i.color.clone(),gradientMap:fm(),side:i.side});return i.map&&(t.map=i.map),i.transparent&&(t.transparent=!0,t.opacity=i.opacity,t.depthWrite=i.depthWrite),i.alphaTest&&(t.alphaTest=i.alphaTest),i.emissive&&i.emissive.getHex()&&(t.emissive=i.emissive.clone(),t.emissiveIntensity=i.emissiveIntensity),t.name=i.name,t.onBeforeCompile=um,t.customProgramCacheKey=()=>"seoulful-toon",t}var tu={flapL:["ahead",-24,.8],flapR:["ahead",24,.8],bob:["up",0,.5],spinU:["up",0,.4],spinF:["ahead",0,.6],sway:["side",6,.35],swing:["side",6,.45]},Rp={"j-bowtie":[0,-.021,.005],"j-lei":[0,-.005,0]},er={"r-long":[.3,-1.4],"r-wave":[.3,-1.4]},Ev=new Set(["r-bob","r-long","r-wave"]),nu=new Set(["w-angel","w-batwing","w-butterfly"]),Tv=.01,Cp=i=>i.name==="w-batwing"?.03:.018,Ht={back:{f:-.097,m:-.1025},thin:.11,flat:.05,tip:.21,low:-.08,side:.45,half:.105,wide:.165,top:.07,fade:.09,lay:45,end:.9,ahead:.015,soft:.045,lock:.106};function xu(i,e,t){let n=i.geometry.getAttribute("position").count,r=new Float32Array(n*3),s=new N;for(let l=0;l<n;l++)i.getVertexPosition(l,s).applyMatrix4(i.matrixWorld),r[3*l]=s.x,r[3*l+1]=s.y,r[3*l+2]=s.z,t(s.x,s.y,s.z);let a=i.geometry.index,o=a?a.count:n;for(let l=0;l+2<o;l+=3){let c=3*(a?a.getX(l):l),h=3*(a?a.getX(l+1):l+1),u=3*(a?a.getX(l+2):l+2),f=Math.max(Math.hypot(r[c]-r[h],r[c+1]-r[h+1]),Math.hypot(r[h]-r[u],r[h+1]-r[u+1]),Math.hypot(r[u]-r[c],r[u+1]-r[c+1])),p=Math.ceil(f/(e/2));if(!(p<2))for(let g=0;g<=p;g++)for(let b=0;g+b<=p;b++){let m=g/p,d=b/p,M=1-m-d;t(M*r[c]+m*r[h]+d*r[u],M*r[c+1]+m*r[h+1]+d*r[u+1],M*r[c+2]+m*r[h+2]+d*r[u+2])}}return r}function Ba(i){for(;i.parent&&!i.parent.isBone;)i=i.parent;return i.name}var iu=new Map,Ip={c:.02,x:11,y:14,max:.05};function Pp(i,e,t,n){if(iu.has(i))return iu.get(i);let{c:r,x:s,y:a}=Ip,o=2*s+1,l=new Float32Array(o*(2*a+1));for(let u of e)xu(u,r,(f,p,g)=>{if(g-=.008,g>=n)return;let b=Math.round((f-t.x)/r),m=Math.round((p-t.y)/r);for(let d=Math.max(-s,b-1);d<=Math.min(s,b+1);d++)for(let M=Math.max(-a,m-1);M<=Math.min(a,m+1);M++){let y=(M+a)*o+d+s;n-g>l[y]&&(l[y]=Math.min(Ip.max,n-g))}});let c=(u,f)=>Math.abs(u)>s||Math.abs(f)>a?0:l[(f+a)*o+u+s],h=(u,f)=>{let p=(u-t.x)/r,g=(f-t.y)/r,b=Math.floor(p),m=Math.floor(g),d=p-b,M=g-m;return(c(b,m)*(1-d)+c(b+1,m)*d)*(1-M)+(c(b,m+1)*(1-d)+c(b+1,m+1)*d)*M};return iu.set(i,h),h}var ru=new WeakMap;function Rv(i,[e,t]){if(ru.has(i.geometry))return ru.get(i.geometry);let n=i.skeleton.bones.map(o=>o.name.replace(/^mixamorig:?/,"")),r=n.indexOf("Head"),s=n.indexOf("Neck"),a=null;if(r>=0&&s>=0){let o=i.geometry,l=o.attributes.position,c=l.count,h=new N,u=d=>new N().setFromMatrixPosition(new Se().copy(i.skeleton.boneInverses[d]).invert()).y,f=u(r),p=f-u(s),g=new Uint16Array(c*4),b=new Float32Array(c*4);for(let d=0;d<c;d++){let M=Math.min(1,Math.max(0,((h.fromBufferAttribute(l,d).applyMatrix4(i.bindMatrix).y-f)/p-t)/(e-t)));g[4*d]=r,g[4*d+1]=n.length,b[4*d]=M*M*(3-2*M),b[4*d+1]=1-b[4*d]}let m=new vt;for(let d in o.attributes)m.setAttribute(d,o.attributes[d]);m.setAttribute("skinIndex",new qe(g,4)),m.setAttribute("skinWeight",new qe(b,4)),m.setIndex(o.index);for(let d of o.groups)m.addGroup(d.start,d.count,d.materialIndex);a={geometry:m,inverses:i.skeleton.boneInverses.concat(i.skeleton.boneInverses[r].clone())}}return ru.set(i.geometry,a),a}var Cv={"w-angel":[.4,1],"w-butterfly":[.6,2],"w-batwing":[.55,1.4]},Iv={value:.08};function Pv(i){let e=i.material;e.depthWrite=!1,i.renderOrder=2,e.onBeforeCompile=dm,e.customProgramCacheKey=()=>"seoulful-brow"}function dm(i){i.uniforms.browLift=Iv,i.vertexShader=`uniform float browLift;
`+i.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
      #ifdef USE_SKINNING
        vec3 brN = normalMatrix * objectNormal;
      #else
        vec3 brN = normalMatrix * normal;
      #endif
      float brF = length(brN) > 0.0001 ? clamp(normalize(brN).z * 1.6, 0.0, 1.0) : 1.0;
      vec4 brP = projectionMatrix * vec4(mvPosition.xyz + vec3(0.0, 0.0, browLift * brF), 1.0);
      gl_Position.z = brP.z / brP.w * gl_Position.w;`)}var Lv=.06;function Fv(i,e,t){let n=i.clone();n.geometry=Dv(i.geometry,t*Lv);let r=ir(e);return r.name="brow-rim",r.depthWrite=!1,r.onBeforeCompile=s=>{um(s),dm(s)},r.customProgramCacheKey=()=>"seoulful-brow-rim",n.material=r,n.renderOrder=1,n.frustumCulled=!1,n.userData.own=!0,n}function Dv(i,e){let t=Su(i),n=gl(t.getAttribute("position")),r=1/0,s=-1/0;for(let o=0;o<n.count;o++)r=Math.min(r,n.getX(o)),s=Math.max(s,n.getX(o));let a={L:[],R:[]};for(let o=0;o<n.count;o++)a[n.getX(o)<(r+s)/2?"L":"R"].push(o);for(let o of Object.values(a)){let l=am(o.map(c=>[n.getX(c),n.getY(c)]),8);if(l)for(let c of o){let h=n.getX(c)-l.cx,u=l.cy+l.at(h),f=n.getY(c)-u;n.setXY(c,l.cx+h*(1+e/l.hw),u+f+Math.sign(f)*e)}}return t.setAttribute("position",n),t.computeBoundingBox(),t.computeBoundingSphere(),t}var Lp=new Set(["eye-white","eye-shade","iris","iris-dark","iris-light","iris-glow","pupil","shine","lash","brow","mouth","mouth-in","tongue","cheek"]);function Fp(i,e){let t=new Jt({color:e||i.color.clone(),side:i.side});return i.transparent&&(t.transparent=!0,t.opacity=i.opacity,t.depthWrite=!1),t.name=i.name,t}var Eu={value:.004};function pm(i){let e={};return i.emissive.getHSL(e),e.l*(i.emissiveIntensity||0)>.25}function Nv(i){let e={};return i.getHSL(e,_t),new Pe().setHSL(e.h,Math.min(1,e.s*.85+.12),Math.max(.04,e.l*.34),_t).lerp(Uv,.22)}var Uv=new Pe("#3b2620");function Ov(i){let e=new Jt({color:i,side:Ft});return e.onBeforeCompile=t=>{t.uniforms.olw=Eu,t.vertexShader=`uniform float olw;
`+t.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
      #ifdef USE_SKINNING
        vec3 olN = objectNormal;
      #else
        vec3 olN = normal;
      #endif
      mvPosition.xyz += normalize(normalMatrix * olN) * olw;
      gl_Position = projectionMatrix * mvPosition;`)},e.customProgramCacheKey=()=>"seoulful-line",e}function li(i){let t=(Array.isArray(i.material)?i.material:[i.material]).map(r=>Ov(Nv(r.color||new Pe(3355443)))),n=i.isSkinnedMesh?new Wi(i.geometry,Array.isArray(i.material)?t:t[0]):new nt(i.geometry,Array.isArray(i.material)?t:t[0]);return i.isSkinnedMesh&&n.bind(i.skeleton,i.bindMatrix),n.frustumCulled=!1,n.userData.line=!0,n.renderOrder=i.renderOrder,i.add(n),n}function Al(i,e,t,n=.0016){let r=2*(t||i.position.length())*Math.tan(i.fov*ht/2)/Math.max(1,e);Eu.value=Math.min(.008,Math.max(n,r*1.7))}function kv(i,e){return ir(i,Wn(ml[e.s]||ml["s-1"]))}function Bv(i,e,t){let n=i.getAttribute("color"),r=i.index;if(!n||!r||!e.size&&!(t&&t.size))return r;let s=new Uint8Array(n.count),a=t&&t.size?new Uint8Array(n.count):null;for(let h=0;h<n.count;h++){let u=Math.round(n.getX(h)*255)+256*Math.round(n.getY(h)*255);e.has(u)&&(s[h]=1),a&&t.has(u)&&(a[h]=1)}let o=r.array,l=new o.constructor(o.length),c=0;for(let h=0;h<o.length;h+=3){let u=o[h],f=o[h+1],p=o[h+2];s[u]&&s[f]&&s[p]||a&&a[u]&&a[f]&&a[p]||(l[c++]=u,l[c++]=f,l[c++]=p)}return new qe(l.slice(0,c),1)}function zv(i){i.scene.updateMatrixWorld(!0);let e=1/0,t=-1/0,n=new N;return i.scene.traverse(r=>{if(!r.isMesh||!r.geometry)return;let s=r.geometry.getAttribute("position");if(s)for(let a=0;a<s.count;a++)n.fromBufferAttribute(s,a).applyMatrix4(r.matrixWorld),n.y<e&&(e=n.y),n.y>t&&(t=n.y)}),{minY:e,maxY:t}}function Gv(i){i.updateWorldMatrix(!0,!1);let e=i.geometry.getAttribute("position"),t=i.geometry.getAttribute("color"),n=new Map;if(!e||!t)return n;let r=new N;for(let s=0;s<e.count;s++){r.fromBufferAttribute(e,s).applyMatrix4(i.matrixWorld);let a=Math.round(t.getX(s)*255)+256*Math.round(t.getY(s)*255),o=n.get(a);o?(r.y<o.minY&&(o.minY=r.y),r.y>o.maxY&&(o.maxY=r.y)):n.set(a,{minY:r.y,maxY:r.y})}return n}function Hv(i){let e=new Set;return i.scene.traverse(t=>{let n=t.isMesh&&t.material&&t.material.userData&&t.material.userData.hide;if(n)for(let[r,s]of JSON.parse(n))for(let a=r;a<=s;a++)e.add(a)}),e}var su=new Map,Cn=36;function Vv(i,e,t,n){i.updateMatrixWorld(!0);let r=new N;e.getWorldPosition(r);let s=new N,a=(h,u)=>(Math.atan2(u-r.z,h-r.x)/(2*Math.PI)+.5)*Cn,o=new Array(Cn).fill(1/0);for(let h of t){let u=h.geometry.getAttribute("position"),f=h.geometry.index;if(!f)continue;let p=new Float32Array(u.count*3);for(let b=0;b<u.count;b++)h.getVertexPosition(b,s).applyMatrix4(h.matrixWorld),p[3*b]=s.x,p[3*b+1]=s.y,p[3*b+2]=s.z;let g=f.array;for(let b=0;b<g.length;b+=3){let m=[g[b],g[b+1],g[b+2]];if(m.some(v=>p[3*v+1]>r.y+.3||(p[3*v]-r.x)**2+(p[3*v+2]-r.z)**2>.26*.26))continue;let d=Math.min(p[3*m[0]+1],p[3*m[1]+1],p[3*m[2]+1]),M=m.map(v=>a(p[3*v],p[3*v+2])),y=Math.min(...M),x=Math.max(...M);if(x-y>Cn/2){let v=M.map(S=>S<Cn/2?S+Cn:S);y=Math.min(...v),x=Math.max(...v)}for(let v=Math.floor(y);v<=Math.floor(x);v++){let S=v%Cn;d<o[S]&&(o[S]=d)}}}if(o.some(h=>!Number.isFinite(h)))return null;let l=o.map((h,u)=>Math.max(h,o[(u+1)%Cn],o[(u+Cn-1)%Cn])+.004);return{over:n.map(h=>{let u=h.geometry.getAttribute("position").count,f=new Float32Array(u);for(let p=0;p<u;p++){h.getVertexPosition(p,s).applyMatrix4(h.matrixWorld);let g=a(s.x,s.z)-.5,b=(Math.floor(g)+Cn)%Cn;f[p]=s.y-Math.max(l[b],l[(b+1)%Cn])}return new qe(f,1)}),hem:l}}var au=new Map,oi=12;function Wv(i,e,t,n){i.updateMatrixWorld(!0);let r=new N,s=e.map(f=>f.getWorldPosition(new N)),a=f=>Math.abs(f-s[0].x)<=Math.abs(f-s[1].x)?0:1,o=(f,p,g)=>(Math.atan2(g-s[f].z,p-s[f].x)/(2*Math.PI)+.5)*oi,l=[new Array(oi).fill(1/0),new Array(oi).fill(1/0)];for(let f of t){let p=f.geometry.getAttribute("position"),g=f.geometry.index;if(!g)continue;let b=new Float32Array(p.count*3);for(let d=0;d<p.count;d++)f.getVertexPosition(d,r).applyMatrix4(f.matrixWorld),b[3*d]=r.x,b[3*d+1]=r.y,b[3*d+2]=r.z;let m=g.array;for(let d=0;d<m.length;d+=3){let M=3*m[d],y=3*m[d+1],x=3*m[d+2],v=(b[M]+b[y]+b[x])/3,S=(b[M+2]+b[y+2]+b[x+2])/3,w=a(v);if((v-s[w].x)**2+(S-s[w].z)**2>.16*.16)continue;let _=Math.min(b[M+1],b[y+1],b[x+1]),E=Math.floor(o(w,v,S))%oi;_<l[w][E]&&(l[w][E]=_)}}let c=l.map(f=>f.map((p,g)=>{let b=[p,f[(g+1)%oi],f[(g+oi-1)%oi]].filter(Number.isFinite);return b.length?Math.max(...b)+.004:1/0})),h=!1,u=n.map(f=>{let p=f.geometry.getAttribute("position").count,g=new Float32Array(p);for(let b=0;b<p;b++){f.getVertexPosition(b,r).applyMatrix4(f.matrixWorld);let m=a(r.x),d=(Math.floor(o(m,r.x,r.z)-.5)+oi)%oi;g[b]=r.y-Math.max(c[m][d],c[m][(d+1)%oi]),g[b]>0&&(h=!0)}return new qe(g,1)});return h?{over:u}:null}function qv(i,e,t,n){i.forEach((r,s)=>{let a=r.geometry,o=new vt;for(let c in a.attributes)o.setAttribute(c,a.attributes[c]);o.setAttribute(t,e[s]),o.setIndex(a.index),o.boundingSphere=a.boundingSphere,r.geometry=o;let l=(c,h)=>{let u=c.onBeforeCompile,f=c.customProgramCacheKey?c.customProgramCacheKey():"";c.onBeforeCompile=(p,g)=>{u&&u(p,g),p.vertexShader="attribute float "+t+`;
varying float v_`+t+`;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
v_`+t+" = "+t+";"),p.fragmentShader="varying float v_"+t+`;
`+p.fragmentShader.replace("void main() {",`void main() {
if (v_`+t+" > 0.0) discard;")},c.customProgramCacheKey=()=>f+"|"+h};(Array.isArray(r.material)?r.material:[r.material]).forEach(c=>l(c,n));for(let c of r.children)c.userData.line&&(c.geometry=o,(Array.isArray(c.material)?c.material:[c.material]).forEach(h=>l(h,n+"-line")))})}var mm=i=>i+"/body.glb";function gm(i){let e=["r","u","l","k","h","e","j","w","x","a"].map(o=>i[o]).filter(o=>o&&Dt.parts[Je(o)]),t=Dt.props||[],n=["h","e","j","w","x","a"].map(o=>i[o]).filter(o=>o&&!Dt.parts[Je(o)]&&t.includes(Je(o))),r=i.m&&Cr[i.m],s=r&&t.includes(r)&&!n.includes(r)?r:"";s&&n.push(s);let a=[...new Set(n.map(o=>Je(o)[0]))];return{ids:e,want:n,mp:s,groups:a}}function Tu(i){let e=qa(i||{}),{ids:t,groups:n}=gm(e);return Promise.all([mm(e.g),...t.map(r=>e.g+"/"+Je(r)+".glb"),...n.map(r=>e.g+"/props-"+r+".glb")].map(Ga))}var ou=.006,Dp=[.019,.002];function Xv(i,e){let r=[],s=[],a=[],o=new N,l=new N,c=new N,h=new N;for(let f of i){let p=f.length/3,g=y=>{let x=e?(y+p)%p:Math.max(0,Math.min(p-1,y));return[f[3*x]/1e4,f[3*x+1]/1e4,f[3*x+2]/1e4]},b=[];for(let y=0;y<(e?p:p-1);y++)for(let x=0;x<2;x++){let v=x/2,[S,w,_,E]=[g(y-1),g(y),g(y+1),g(y+2)];b.push(new N(...[0,1,2].map(C=>.5*(2*w[C]+(_[C]-S[C])*v+(2*S[C]-5*w[C]+4*_[C]-E[C])*v*v+(3*w[C]-S[C]-3*_[C]+E[C])*v*v*v))))}e||b.push(new N(...g(p-1)));let m=b.length,d=r.length/3,M=y=>b[e?(y+m)%m:Math.max(0,Math.min(m-1,y))];for(let y=0;y<m;y++){o.subVectors(M(y+1),M(y-1)).normalize(),y||l.set(Math.abs(o.x)>.9?0:1,Math.abs(o.x)>.9?1:0,0),l.addScaledVector(o,-l.dot(o)).normalize(),c.crossVectors(o,l);for(let x=0;x<8;x++){let v=x*2*Math.PI/8;h.copy(l).multiplyScalar(Math.cos(v)).addScaledVector(c,Math.sin(v)),r.push(b[y].x+h.x*ou,b[y].y+h.y*ou,b[y].z+h.z*ou),s.push(h.x,h.y,h.z)}}for(let y=0;y<m-1;y++)for(let x=0;x<8;x++){let v=d+y*8+x,S=d+y*8+(x+1)%8;a.push(v,S,v+8,S,S+8,v+8)}if(e){let y=d+(m-1)*8,x=0,v=1/0;for(let S=0;S<8;S++){let w=[0,1,2].reduce((_,E)=>_+(r[3*y+E]-r[3*(d+S)+E])**2,0);w<v&&(v=w,x=S)}for(let S=0;S<8;S++){let w=y+S,_=y+(S+1)%8,E=d+(S+x)%8,C=d+(S+1+x)%8;a.push(w,_,E,_,C,E)}}else for(let[y,x]of[[d,1],[d+(m-1)*8,0]])for(let v=1;v<7;v++)a.push(y,x?y+v+1:y+v,x?y+v:y+v+1)}let u=new vt;return u.setAttribute("position",new qe(new Float32Array(r),3)),u.setAttribute("normal",new qe(new Float32Array(s),3)),u.setIndex(a),u}var bl=class{constructor(e){this.look=qa(e||{}),this.root=new Ct,this.bones={},this.meshes=[],this.move=null,this.t0=0,this.worn={},this.grown=[]}async build(){let e=this.look,{ids:t,want:n,mp:r,groups:s}=gm(e),[a,...o]=await Promise.all([Ga(mm(e.g)),...t.map(y=>Ga(e.g+"/"+Je(y)+".glb"))]),l=qc(a.scene);if(this.root.add(l),this.root.add(hm()),l.traverse(y=>{y.isBone&&(this.bones[y.name.replace(/^mixamorig:?/,"")]=y)}),this.bones.Spine2&&this.bones.Head){let y=new qi;y.name="HairLow",this.bones.Spine2.add(y),this.bones.HairLow=y}let c=null;l.traverse(y=>{!c&&y.isMesh&&!y.userData.line&&y.material&&y.material.name==="skin"&&y.geometry.getAttribute("color")&&(c=y)});let h=c?Gv(c):null,u=new Set,f=new Set,p=-1/0,g=1/0;o.forEach((y,x)=>{let v=t[x]||"",S=Hv(y);if(!S.size)return;let w=v[0]==="k",_=v[0]==="l",E=v[0]==="u"&&!!(Dt.parts[Je(v)]&&Dt.parts[Je(v)].full),C=w||_||E?zv(y):null;w&&C&&Number.isFinite(C.maxY)&&C.maxY>p&&(p=C.maxY),(_||E)&&C&&Number.isFinite(C.minY)&&C.minY<g&&(g=C.minY);let T=w?f:u;S.forEach(I=>{if(h&&C){let L=h.get(I);if(L&&(w&&L.maxY>C.maxY-.018||(_||E)&&L.minY<C.minY+.014))return}T.add(I)})});let b=Number.isFinite(p)&&Number.isFinite(g)&&p<g-.002;b||(f.forEach(y=>u.add(y)),f.clear());let m=null;this.face=[],l.traverse(y=>{if(!y.isMesh||y.userData.line)return;let x=y.material.name;if(x==="skin")y.material=kv(y.material,e),y.geometry.getAttribute("color")&&(m=y,y.geometry=y.geometry.clone(),y.geometry.setIndex(Bv(y.geometry,u,b?f:null)),li(y));else if(Lp.has(x)){let v=e.v&&Wa[e.v]&&Wa[e.v][x];y.material=Fp(y.material,v?Wn(v):x==="brow"?Wn(nl[e.c]||nl["c-black"]).lerp(Wn("#241812"),.45):null),x==="cheek"&&(y.material.transparent=!0,y.material.depthWrite=!1,y.renderOrder=1),x==="brow"&&Pv(y)}else y.material=ir(y.material);y.morphTargetDictionary&&this.face.push(y),y.frustumCulled=!1,this.meshes.push(y)});let d=mv(e);if(this.faceBase=d.keys,(d.eye||d.mouth||d.cat||d.brow||d.browS||d.browB)&&_v(this.meshes.filter(y=>Lp.has(y.material.name)),d),m){let y=om(this.meshes);for(let x of this.meshes.filter(v=>v.material.name==="brow")){let v=Fv(x,m.material,y);x.parent.add(v),this.face.push(v)}}if(d.nose&&yv(d.nose,this.meshes),o.forEach((y,x)=>this.wear(t[x],y,m)),this.loose(),this.shod(),this.moveProps=[],this.held=[],this.grips=[],this.alive=[],this.tossed=[],this.glasses=[],this.packs=[],(await Promise.all(s.map(y=>Ga(e.g+"/props-"+y+".glb")))).forEach(y=>this.attach(y,n,r)),this.fitHead(),await this.tuck(),await this.hug(),this.tall(Tp[e.z]||1),this.heels(l),this.straps(),this.lowRest(),this.press(),this.onHair(),this.cuffs(),er[e.r])for(let y of this.alive)y.kind==="swing"&&(y.k=[0,y.k[1]]);return this.root.traverse(y=>{!y.isSkinnedMesh||y.frustumCulled||y.boundingSphere||(y.geometry.boundingSphere||y.geometry.computeBoundingSphere(),y.boundingSphere=y.geometry.boundingSphere.clone())}),this.ready=!0,this}wear(e,t,n){let r=e[0]==="r",s=Je(this.look.h),a=(Dt.props||[]).includes(s)&&s!=="h-earmuff";t.scene.traverse(o=>{if(!o.isSkinnedMesh||r&&a&&/~top$/.test(o.material.name))return;let l=o.skeleton.bones.map(g=>this.bones[g.name.replace(/^mixamorig:?/,"")]||this.bones.Head),c=/^p\d/.test(o.material.name)?+String(o.material.name).replace(/^p(\d+).*/,"$1"):-1,h=nr[e]&&c>=0?nr[e][1+c]:null,u=r&&c===1?Fp(o.material,Wn(Sp[this.look.c]||Sp["c-black"])):ir(o.material,r&&c===0?Wn(nl[this.look.c]||nl["c-black"]):h?Wn(h):null);if(u.side=Zt,r)c===1&&(u.polygonOffset=!0,u.polygonOffsetFactor=-1,u.polygonOffsetUnits=-1);else{let g={u:2+Math.max(0,c),k:4}[e[0]]||0;g&&(u.polygonOffset=!0,u.polygonOffsetFactor=-g,u.polygonOffsetUnits=-g)}let f=r&&this.bones.HairLow&&er[e]?Rv(o,er[e]):null,p=new Wi(f?f.geometry:o.geometry,u);p.bind(new dr(f?l.concat(this.bones.HairLow):l,f?f.inverses:o.skeleton.boneInverses),o.bindMatrix),p.frustumCulled=!1,p.userData.part=e,(n?n.parent:this.root).add(p),this.meshes.push(p),!(r&&c===1)&&!u.transparent&&li(p),r||(p.userData.piece=c,(this.worn[e[0]]=this.worn[e[0]]||[]).push(p))})}loose(){let e=this.look,t=Dt.parts[Je(e.u)]||{},n=this.worn.u,r=this.worn.l;if(n&&t.full&&(r=n.filter(l=>l.userData.piece===1),n=n.filter(l=>l.userData.piece===0)),!n||!n.length||!r||!r.length||!this.bones.Hips||t.tucked)return;let s=e.g+"|"+Je(e.u)+"|"+(t.full?"":Je(e.l));su.has(s)||su.set(s,Vv(this.root,this.bones.Hips,n,r));let a=su.get(s);if(!a)return;this.hem=a.hem;let o=a.over;r.forEach((l,c)=>{let h=l.geometry,u=new vt;for(let p in h.attributes)u.setAttribute(p,h.attributes[p]);u.setAttribute("overHem",o[c]),u.setIndex(h.index),u.boundingSphere=h.boundingSphere,l.geometry=u;let f=(p,g)=>{let b=p.onBeforeCompile;p.onBeforeCompile=(m,d)=>{b&&b(m,d),m.vertexShader=`attribute float overHem;
varying float vOverHem;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vOverHem = overHem;`),m.fragmentShader=`varying float vOverHem;
`+m.fragmentShader.replace("void main() {",`void main() {
if (vOverHem > 0.0) discard;`)},p.customProgramCacheKey=()=>g};f(l.material,"seoulful-under-top");for(let p of l.children)p.userData.line&&(p.geometry=u,(Array.isArray(p.material)?p.material:[p.material]).forEach(g=>f(g,"seoulful-under-top-line")))})}heels(e){let t=pv[this.look.k],n=this.worn.k;if(!t||!n||!n.length)return;this.root.updateMatrixWorld(!0);let r=.0215,s=n[0].material,a=nr[this.look.k],o=new N,l=1/0;for(let y of n)for(let x=0,v=y.geometry.getAttribute("position").count;x<v;x++)l=Math.min(l,y.getVertexPosition(x,o).applyMatrix4(y.matrixWorld).y);for(let y of n)y.removeFromParent(),this.meshes.splice(this.meshes.indexOf(y),1);this.worn.k=[];let c=(y,x,v)=>{let S=Math.max(0,Math.min(1,(v-y)/(x-y)));return S*S*(3-2*S)},h=(y,x)=>{let v=1;for(;v<y.length-1&&y[v][0]<x;)v++;let[S,w]=y[v-1],[_,E]=y[v],C=Math.max(0,Math.min(1,(x-S)/(_-S))),T=k=>{let U=y[Math.max(0,k-1)],z=y[Math.min(y.length-1,k+1)];return(z[1]-U[1])/(z[0]-U[0])*(_-S)},I=T(v-1),L=T(v),P=C*C,D=P*C;return(2*D-3*P+1)*w+(D-2*P+C)*I+(3*P-2*D)*E+(D-P)*L},u=[[0,.016],[.06,.031],[.2,.0385],[.42,.036],[.7,.0435],[.86,.033],[.96,.0165],[1,.005]],f=[[0,.05],[.1,.062],[.32,.066],[.55,.055],[.75,.04],[.9,.026],[1,.013]],p=[[0,.7],[.15,.6],[.34,.47],[.48,.55],[.6,.78],[.7,1],[1,1]],g=-.05,b=.128,m=44,d=10,M=y=>l-(t-r)*c(.2,.74,y);[this.bones.LeftFoot,this.bones.RightFoot].forEach((y,x)=>{let v=y.getWorldPosition(new N),S=y.matrixWorld.clone().invert(),w=x?-1:1,_=(oe,ae,ve,O)=>{let W=h(u,oe)-O,$=h(f,oe)-O,re=Math.PI*ae,te=Math.abs(Math.sin(re))**.75*W,Ae=Math.cos(re),He=$/2*(1-Math.sign(Ae)*Math.abs(Ae)**.8);return[v.x+ve*te-w*.004*c(.6,1,oe),M(oe)+He+(O||0),v.z+g+(b-g)*oe+(O?O*(1-2*oe):0)]},E=(oe,ae,ve,O)=>{let W=new Float32Array(oe.length*3);oe.forEach((ge,Ee)=>{o.set(ge[0],ge[1],ge[2]).applyMatrix4(S),W.set([o.x,o.y,o.z],Ee*3)});let $=oe.reduce((ge,Ee)=>[ge[0]+Ee[0],ge[1]+Ee[1],ge[2]+Ee[2]],[0,0,0]).map(ge=>ge/oe.length),re=0;for(let ge=0;ge<ae.length;ge+=3){let[Ee,je,Be]=[ae[ge],ae[ge+1],ae[ge+2]].map(Me=>oe[Me].map((Rt,Vt)=>Rt-$[Vt]));re+=Ee[0]*(je[1]*Be[2]-je[2]*Be[1])+Ee[1]*(je[2]*Be[0]-je[0]*Be[2])+Ee[2]*(je[0]*Be[1]-je[1]*Be[0])}if(re<0)for(let ge=0;ge<ae.length;ge+=3)[ae[ge],ae[ge+1]]=[ae[ge+1],ae[ge]];let te=new vt;te.setAttribute("position",new qe(W,3)),te.setIndex(ae),te.computeVertexNormals();let Ae=ir(s,Wn(ve));Ae.side=Zt,Ae.polygonOffset=!1;let He=new nt(te,Ae);return He.frustumCulled=!1,He.userData.part=this.look.k,O&&(He.userData.heel=!0),y.add(He),this.meshes.push(He),He},C=(oe,ae)=>{let ve=[],O=[],W=2*d+1;for(let $=0;$<=m;$++){let re=$/m,te=Math.min(1,oe(re));for(let Ae=-d;Ae<=d;Ae++)ve.push(_(re,Math.abs(Ae)/d*te,Ae<0?-1:1,ae))}for(let $=0;$<m;$++)for(let re=0;re<W-1;re++){let te=$*W+re;O.push(te,te+1,te+W,te+1,te+W+1,te+W)}for(let $ of[0,m*W])for(let re=1;re<W-1;re++)O.push($,$?$+re:$+re+1,$?$+re+1:$+re);return[ve,O]},T=(oe,ae)=>{let ve=[],O=[];for(let[W,$,re,te]of oe)for(let Ae=0;Ae<ae;Ae++){let He=Ae*2*Math.PI/ae;ve.push([v.x+$*Math.sin(He),W,te+re*Math.cos(He)])}for(let W=0;W<oe.length-1;W++)for(let $=0;$<ae;$++){let re=W*ae+$,te=W*ae+($+1)%ae;O.push(re,re+ae,te,te,re+ae,te+ae)}for(let[W,$]of[[0,1],[(oe.length-1)*ae,0]])for(let re=1;re<ae-1;re++)O.push(W,$?W+re:W+re+1,$?W+re+1:W+re);return[ve,O]},I=Wn(ml[this.look.s]||ml["s-1"]),L=v.y+.0275,P=this.look.g==="m"?1.09:1.02;li(E(...C(oe=>h(p,oe),0),a[1]));let D=E(...C(()=>1,.005),a[1]),k=E(...T([[l+.02,.03,.03,v.z-.004],[l+.055,.0355*P,.0345*P,v.z],[L,.0385*P,.0375*P,v.z+.002],[L+.006,.0385*P,.0375*P,v.z+.002]],20),a[1]);for(let oe of[D,k])oe.material.color.copy(I),li(oe);li(E(...T([[-.0075,.038,.037],[-.006,.0422,.0412],[.006,.0432,.0422],[.0075,.038,.037]].map(([oe,ae,ve])=>[L+oe,ae*P,ve*P,v.z+.002]),24),a[1]));let U=T([[L-.0065,.005,.0055,v.z+.008],[L+.0065,.005,.0055,v.z+.008]],10);U[0].forEach(oe=>{oe[0]+=w*.0402*P}),E(...U,a[3]);let z=l-t,V=v.z+g;li(E(...T([[l+.008,.029,.026,V+.028],[l-.004,.025,.021,V+.024],[l-.016,.0165,.0145,V+.0185],[l-.03,.012,.011,V+.0155],[z,.0115,.0105,V+.0145]],16),a[2],!0));let Y=[],J=[],ce=14,he=.56;for(let oe=0;oe<=ce;oe++){let ae=he+(.96-he)*(oe/ce),ve=_(ae,.3,-1,0),O=_(ae,.3,1,0),W=(ve[0]+O[0])/2;for(let[$,re]of[[ve[0],ve[1]],[O[0],O[1]],[W+(O[0]-W)*.94,z],[W+(ve[0]-W)*.94,z]])Y.push([$,re,ve[2]])}for(let oe=0;oe<ce;oe++)for(let ae=0;ae<4;ae++){let ve=oe*4+ae,O=oe*4+(ae+1)%4;J.push(ve,ve+4,O,O,ve+4,O+4)}J.push(0,1,2,0,2,3,ce*4,ce*4+2,ce*4+1,ce*4,ce*4+3,ce*4+2),li(E(Y,J,a[2],!0))}),e.position.y+=t,this.root.updateMatrixWorld(!0)}shod(){let e=this.look,t=Dt.parts[Je(e.u)]||{},n=t.full?this.worn.u:this.worn.l,r=this.worn.k,s=[this.bones.LeftFoot,this.bones.RightFoot];if(!n||!n.length||!r||!r.length||!s[0]||!s[1])return;let a=e.g+"|"+(t.full?Je(e.u):Je(e.l))+"|"+Je(e.k);au.has(a)||au.set(a,Wv(this.root,s,n,r));let o=au.get(a);o&&qv(r,o.over,"overLeg","seoulful-in-leg")}attach(e,t,n){let r=[];e.scene.traverse(s=>{let a=s.name&&t.find(o=>s.name===Je(o));a&&s.parent&&r.push([a,s])});for(let[s,a]of r){let o=this.bones[a.parent.name.replace(/^mixamorig:?/,"")];if(!o)continue;let l=a.clone();l.name=s;let c=nr[s]?nr[s].slice(1):null,h=0;l.traverse(f=>{f.frustumCulled=!1;let p=f.name.split("~")[1];if(tu[p]&&this.alive.push({node:f,kind:p,k:Cv[Je(s)]||[1,1],kept:/^(flap|sway)/.test(p)}),p==="toss"&&this.tossed.push({node:f}),p==="pack"&&this.packs.push(f),!f.isMesh||f.userData.line)return;let g=c?c[Math.min(h++,c.length-1)]:null;s==="w-bear"&&/8a5a34/.test(f.material.name)&&(f.userData.strap=!0),f.material=ir(f.material,g?Wn(g):null),!f.material.transparent&&!pm(f.material)&&li(f)});let u=s[0]==="a"?this.grip(o,l):s===n?this.about(o,l,s[0]==="e"):(o.add(l),l);s===n?(u.visible=!1,u.userData.s0=u.scale.x,this.moveProps.push(u)):s[0]==="a"?this.held.push(u):s[0]==="e"&&this.glasses.push(u),s==="j-pearl"&&Ev.has(this.look.r)&&(u.visible=!1)}}about(e,t,n){e.add(t),this.root.updateMatrixWorld(!0);let r=new It().setFromObject(t,!0),s=r.getCenter(new N);n&&(s.z=r.max.z);let a=e.worldToLocal(s),o=new Ct;return o.position.copy(a),t.position.sub(a),e.add(o),o.add(t),o}grip(e,t){let n=Dt.bodies&&Dt.bodies[this.look.g];if(!n||!n.fist)return e.add(t),t;t.updateMatrix();let r=new N().fromArray(n.fist).applyMatrix4(t.matrix),s=nM[t.name];if(s){this.root.updateMatrixWorld(!0);let o=new N(0,0,1).transformDirection(this.root.matrixWorld).transformDirection(new Se().copy(e.matrixWorld).invert()),l=new ut().setFromAxisAngle(o,s*ht);t.position.sub(r).applyQuaternion(l).add(r),t.quaternion.premultiply(l),t.updateMatrix()}let a=new Ct;return a.position.copy(r),t.position.sub(r),a.add(t),a.userData.id=t.name,e.add(a),this.grips.push(a),a}lowRest(){let e=this.bones,t=e.HairLow;if(!t)return;let n={},r=this.root.position.clone(),s=this.root.quaternion.clone();for(let a in e)n[a]=[e[a].quaternion.clone(),e[a].position.clone()];Us(this,Ls(0),1),this.root.updateMatrixWorld(!0),new Se().copy(e.Spine2.matrixWorld).invert().multiply(e.Head.matrixWorld).decompose(t.position,t.quaternion,new N);for(let a in n)a!=="HairLow"&&(e[a].quaternion.copy(n[a][0]),e[a].position.copy(n[a][1]));this.root.position.copy(r),this.root.quaternion.copy(s),this.q0.HairLow=t.quaternion.clone(),this.p0.HairLow=t.position.clone(),this.root.updateMatrixWorld(!0)}straps(){let e=Ir[this.look.g]&&(Ir[this.look.g][Je(this.look.u)||"-"]||Ir[this.look.g]["-"]);e&&(this.root.updateMatrixWorld(!0),this.root.traverse(t=>{if(t.isBone||!t.parent||!t.parent.isBone)return;let n=t.name==="w-bag";if(!n&&t.name!=="w-bear")return;let r=null;if(t.traverse(o=>{!r&&o.isMesh&&!o.userData.line&&(n?!this.packs.some(l=>{for(let c=o;c;c=c.parent)if(c===l)return!0;return!1}):o.userData.strap)&&(r=o)}),!r)return;let s=n?e.bag:e.bear;n&&er[this.look.r]&&(s=this.underHair(s));let a=Xv(n?[s,s.map((o,l)=>l%3?o:-o)]:[s],!n);r.geometry=a;for(let o of r.children)o.userData.line&&(o.geometry=a);if(t.add(r),r.position.set(0,0,0),r.quaternion.identity(),r.scale.set(1,1,1),!n)for(let o of t.children)o!==r&&(o.position.z-=e.in/1e4);if(n)for(let o of this.packs)Ba(o)==="w-bag"&&o.traverse(l=>{if(!l.isMesh||l.userData.line||!/fcd34d/.test(l.material.name))return;let c=l.geometry.getAttribute("position"),h=new Float32Array(c.count*3),u=new N,f=new Se().copy(o.matrixWorld).invert().multiply(l.matrixWorld),p=f.clone().invert();for(let b=0;b<c.count;b++)u.fromBufferAttribute(c,b).applyMatrix4(f),u.x-=Math.sign(u.x)*Dp[0]*(this.look.g==="m"?1.12:1),u.z+=Dp[1],u.applyMatrix4(p),h.set([u.x,u.y,u.z],b*3);let g=l.geometry.clone();g.setAttribute("position",new qe(h,3));for(let b of l.children)b.userData.line&&(b.geometry=g);l.geometry=g});if(n)for(let o of this.packs)Ba(o)==="w-bag"&&(o.position.z+=e.go/1e4,o.userData.near=e.go/1e4)}),this.root.updateMatrixWorld(!0))}behind(e){let t=this.look,n=zf[t.g];if(!n)return 0;let r=n[Tp[t.z]?t.z:"z-3"],s=r&&r[t.r]&&r[t.r][e]||0;return er[t.r]?s+this.thick():s}thick(){let e=Ir[this.look.g];return e?(e["-"].go-(e[Je(this.look.u)]||e["-"]).go)/1e4:0}underHair(e){let t=this.look.g,n=[],r=Math.round((Ht.back[t]-this.thick())*1e4)+Ir[t]["-"].go;for(let s=0;s<e.length;s+=3)n.push([e[s],e[s+1],Math.max(e[s+2],r-Ht.lay)]);for(let[s,a]of[[0,1],[n.length-1,-1]]){n[s][0]=Math.round(n[s][0]*Ht.end);let o=s;for(;o!==n.length-1-s&&n[o][2]===r-Ht.lay&&n[o+a][2]===r-Ht.lay;)o+=a;for(let l=s;l!==o;l+=a)n[l][1]=n[o][1]}return n.flat()}press(){let e=this.look,t=Ir[e.g],n=this.bones.HairLow,r=this.bones.Spine2;if(!er[e.r]||!t||!n||!r)return;let s=!1;if(this.root.traverse(x=>{!x.isBone&&nu.has(x.name)&&x.parent&&x.parent.isBone&&(s=!0)}),!this.packs.length&&!s)return;let a=this.bones,o={},l=this.root.position.clone(),c=this.root.quaternion.clone();for(let x in a)o[x]=[a[x].quaternion.clone(),a[x].position.clone(),a[x].scale.clone()];Us(this,Ls(0),1);for(let x of["Head","HairLow"])a[x]&&a[x].scale.setScalar(zs);this.root.updateMatrixWorld(!0);let h=new N().setFromMatrixPosition(r.matrixWorld),u=h.z+Ht.back[e.g]+t["-"].go/1e4-this.thick(),f=x=>(x=x<0?0:x>1?1:x,x*x*(3-2*x)),p=new N,g=new N,b=this.worn.u?Pp([e.g,e.z,Je(e.u)].join("|"),this.worn.u,h.clone(),u):()=>0,m=u+Ht.ahead,d=[];this.root.traverse(x=>{!x.isBone&&x.name==="w-bag"&&x.parent&&x.parent.isBone&&x.traverse(v=>{if(!(!v.isMesh||v.userData.line)){for(let S=v;S;S=S.parent)if(this.packs.includes(S))return;d.push(v)}})});let M=d.length?Pp([e.g,e.z,Je(e.u),"\u0E2A\u0E32\u0E22"].join("|"),d,h.clone(),m):()=>0,y=d.length?Ht.flat:Ht.thin;for(let x of this.meshes){if(x.userData.part!==e.r||!x.isSkinnedMesh)continue;let v=x.skeleton.bones.indexOf(n);if(v<0)continue;let S=new Se().copy(x.matrixWorld).multiply(x.bindMatrixInverse).multiply(n.matrixWorld).multiply(x.skeleton.boneInverses[v]).multiply(x.bindMatrix),w=S.clone().invert(),_=x.geometry,E=_.getAttribute("position"),C=_.getAttribute("normal"),T=E.count,I=new Float32Array(T*3),L=C&&new Float32Array(T*3),P=_.getAttribute("skinIndex"),D=_.getAttribute("skinWeight"),k=new Float32Array(T*4);for(let z=0;z<T;z++){p.fromBufferAttribute(E,z).applyMatrix4(S);let V=1-f((p.y-h.y-Ht.top)/Ht.fade),Y=p.z<u?V:0,J=s?0:f((Math.abs(p.x-h.x)-Ht.half)/(Ht.wide-Ht.half)),ce=y+(Ht.tip-y)*f((Ht.low-p.y+h.y)/.05),he=1-Y*(1-(ce+(Ht.side-ce)*J));Y&&(p.z=u+(p.z-u)*he-Y*b(p.x,p.y));let oe=V&&d.length?V*M(p.x,p.y)*(1-f((Math.abs(p.x-h.x)-Ht.lock)/.012)):0;if(oe){let ae=m-oe,ve=Math.max(0,u-ae),O=ae+ve,W=(p.z-O)/Ht.soft;W<=0?p.z-=ve:W<1&&(p.z+=(ae+(Ht.soft+ve)*Math.max(0,2*W-1)-p.z)*Math.min(1,oe/.01))}p.applyMatrix4(w),I[3*z]=p.x,I[3*z+1]=p.y,I[3*z+2]=p.z,L&&(g.fromBufferAttribute(C,z),Y&&(g.transformDirection(S),g.z/=he,g.normalize().transformDirection(w)),L[3*z]=g.x,L[3*z+1]=g.y,L[3*z+2]=g.z);for(let ae=0;ae<4;ae++){let ve=D.getComponent(z,ae);k[4*z+ae]=P.getComponent(z,ae)===v?1-(1-ve)*(1-V):ve*(1-V)}}let U=new vt;for(let z in _.attributes)U.setAttribute(z,_.attributes[z]);U.setAttribute("position",new qe(I,3)),L&&U.setAttribute("normal",new qe(L,3)),U.setAttribute("skinWeight",new qe(k,4)),U.setIndex(_.index);for(let z of _.groups)U.addGroup(z.start,z.count,z.materialIndex);for(let z of x.children)z.userData.line&&(z.geometry=U);x.geometry=U,x.userData.own=!0}for(let x in o)a[x].quaternion.copy(o[x][0]),a[x].position.copy(o[x][1]),a[x].scale.copy(o[x][2]);this.root.position.copy(l),this.root.quaternion.copy(c),this.root.updateMatrixWorld(!0)}onHair(){let e=this.look,t=[];for(let c of this.packs){let h=this.behind(Ba(c));h&&t.push([c,h+(c.userData.near||0)])}if(er[e.r]&&this.root.traverse(c=>{!c.isBone&&nu.has(c.name)&&this.behind(c.name)&&c.parent&&c.parent.isBone&&t.push([c,this.behind(c.name)])}),!t.length)return;let n=this.bones,r={},s=this.root.position.clone(),a=this.root.quaternion.clone();for(let c in n)r[c]=[n[c].quaternion.clone(),n[c].position.clone(),n[c].scale.clone()];Us(this,Ls(0),1);for(let c of["Head","HairLow"])n[c]&&n[c].scale.setScalar(zs);this.root.updateMatrixWorld(!0);let o=new N,l=t.map(([c,h])=>(c.getWorldPosition(o),o.z-=h,[c,c.parent.worldToLocal(o.clone())]));for(let c in r)n[c].quaternion.copy(r[c][0]),n[c].position.copy(r[c][1]),n[c].scale.copy(r[c][2]);this.root.position.copy(s),this.root.quaternion.copy(a);for(let[c,h]of l)c.position.copy(h);this.root.updateMatrixWorld(!0)}backMeasure(){let e=this.meshes.filter(w=>/^r-/.test(w.userData.part||"")),t=[],n={};if(this.root.traverse(w=>{!w.isBone&&nu.has(w.name)&&w.parent&&w.parent.isBone&&t.push(w)}),!this.packs.length&&!t.length)return null;if(!e.length||!this.bones.Head)return n;let r=er[this.look.r]?t:[];if(!this.packs.length&&!r.length)return n;let s=this.bones,a={},o=this.root.position.clone(),l=this.root.quaternion.clone();for(let w in s)a[w]=[s[w].quaternion.clone(),s[w].position.clone(),s[w].scale.clone()];Us(this,Ls(0),1);for(let w of["Head","HairLow"])s[w]&&s[w].scale.setScalar(zs);this.root.updateMatrixWorld(!0);let c=.01,h=new Map,u=[],f=[],p=[],g=e.map(w=>xu(w,c,(_,E,C)=>{let T=Math.round(_/c),I=Math.round(E/c),L=T*8192+I,P=h.get(L);P===void 0?(h.set(L,u.length),u.push(T),f.push(I),p.push(C)):C<p[P]&&(p[P]=C)})),b=1/0,m=-1/0,d=1/0,M=-1/0;for(let w=0;w<u.length;w++)b=Math.min(b,u[w]-1),m=Math.max(m,u[w]+1),d=Math.min(d,f[w]-1),M=Math.max(M,f[w]+1);let y=u.length?m-b+1:0,x=u.length?M-d+1:0,v=new Float64Array(y*x).fill(1/0);for(let w=0;w<u.length;w++)for(let _=-1;_<=1;_++)for(let E=-1;E<=1;E++){let C=(u[w]+_-b)*x+f[w]+E-d;p[w]<v[C]&&(v[C]=p[w])}let S=(w,_=Tv)=>{let E=0;return w.traverse(C=>{C.isMesh&&xu(C,c,(T,I,L)=>{let P=Math.round(T/c)-b,D=Math.round(I/c)-d;if(P<0||P>=y||D<0||D>=x)return;let k=L-v[P*x+D]+_;k>E&&(E=k)})}),E};if(this.packs.length){let w=new It;for(let C of this.packs)w.expandByObject(C,!0);let _=1/0,E=-1/0;for(let C of g)for(let T=0;T<C.length;T+=3)C[T+1]<w.min.y||C[T+1]>w.max.y||C[T+2]>w.max.z||(C[T]<_&&(_=C[T]),C[T]>E&&(E=C[T]));if(E-_>=(w.max.x-w.min.x)*.9){let C=Math.max(...this.packs.map(T=>S(T)-(T.userData.near||0)));for(let T of this.packs)n[Ba(T)]=Math.max(n[Ba(T)]||0,C)}}for(let w of r){let _=(this.alive||[]).filter(C=>{for(let T=C.node;T;T=T.parent)if(T===w)return!!C.axis;return!1}),E=S(w,Cp(w));for(let C of[.25,.5,.75,1]){for(let T of _){let[I,L]=tu[T.kind];T.node.quaternion.setFromAxisAngle(T.axis[I],L*T.k[0]*ht*C).multiply(T.q0)}this.root.updateMatrixWorld(!0),E=Math.max(E,S(w,Cp(w)))}for(let C of _)C.node.quaternion.copy(C.q0);this.root.updateMatrixWorld(!0),n[w.name]=E}for(let w in a)s[w].quaternion.copy(a[w][0]),s[w].position.copy(a[w][1]),s[w].scale.copy(a[w][2]);return this.root.position.copy(o),this.root.quaternion.copy(l),this.root.updateMatrixWorld(!0),n}fitHead(){let e=this.bones.Head,t=this.look,n=Zc[t.g];if(!e||!n)return;let r=new N,s=new Ge,a=new Se,o=!1,l=(m,d)=>{o||(this.root.updateMatrixWorld(!0),o=!0),m.position.add(r.fromArray(d).applyMatrix3(s.setFromMatrix4(a.copy(m.parent.matrixWorld).invert().multiply(e.matrixWorld))))},c=m=>m.name||m.children[0]&&m.children[0].name||"";for(let m of this.glasses.concat(this.moveProps)){let d=n.e[c(m)];d&&l(m,d)}for(let m of this.all?Object.keys(Rp):[t.j]){let d=Rp[m];if(!d)continue;let M=null;this.root.traverse(y=>{!M&&y.name===m&&!y.isBone&&(M=y)}),M&&l(M,d)}if(this.all)return;let h=Dt.props||[],u=Je(t.h),f=h.includes(u)&&h.includes(t.x)?n.x[u+"|"+t.x]:void 0,p=Fs[t.g];for(let m of[t.h,t.x]){let d=Je(m),M=!!u&&m===t.x&&!!(p&&p.b&&p.b[t.r+"|"+d])&&n.x[u+"|"+d]===void 0&&!(Ds[t.g]&&Ds[t.g].x&&Ds[t.g].x[u+"|"+d]),y=t.r&&d&&(m===t.h||!u||M),x=y&&n.r?n.r[t.r+"|"+d]:void 0,v=y&&p?p.t[t.r+"|"+d]:void 0,S=y&&p&&p.b?p.b[t.r+"|"+d]:void 0;if(!x&&!v&&!S)continue;let w=null;if(this.root.traverse(_=>{!w&&_.name===m&&!_.isBone&&(w=_)}),!!w){if(x&&x.length===3)l(w,x);else if(x&&w.parent===e){let _=new N().fromArray(n.c),E=new N(x[0],x[1],x[2]);if(w.position.sub(_).multiply(E).add(_),w.position.y+=x[3],w.position.z+=x[4],w.scale.multiply(E),x[5]){let C=new ut().setFromEuler(new fn(x[5],0,0));w.position.sub(_).applyQuaternion(C).add(_),w.quaternion.premultiply(C)}}v&&(this.root.updateMatrixWorld(!0),im(w,e,p.c,v)),S&&(this.root.updateMatrixWorld(!0),im(w,e,p.c,S,!0))}}let g=f;if(g===void 0)return;let b=null;this.root.traverse(m=>{!b&&m.name===t.x&&!m.isBone&&(b=m)}),b&&(g===0?b.visible=!1:l(b,g))}async tuck(){let e=this.look,t=Ds[e.g],n=this.bones.Head,r=Zc[e.g];if(this.all||!t||!n||!r||!r.c||!e.h)return;let s=Je(e.h),a=!!e.r&&t.r.includes(s+"|"+e.r),o=!!e.x&&t.b.includes(s+"|"+e.x),l=e.x?t.x[s+"|"+e.x]:null;if(!a&&!o&&!l)return;let c=E=>{let C=null;return this.root.traverse(T=>{!C&&T.name===E&&!T.isBone&&(C=T)}),C},h=new N().fromArray(r.c);if(l){let E=c(e.x);if(E&&E.parent===n){let C=Math.PI/180,T=new ut().setFromEuler(new fn(l[0]*C,l[1]*C,l[2]*C,"ZYX"));E.position.sub(h).applyQuaternion(T).add(h),E.quaternion.premultiply(T)}}if(!a&&!o)return;let u=c(e.h);if(!u)return;this.root.updateMatrixWorld(!0);let f=new Se().copy(n.matrixWorld).invert(),p=new N().setFromMatrixScale(n.matrixWorld).x||1,g=r.c,b=e.g+"|"+s+"|"+(e.r||""),m=hn.get(b);m||hn.set(b,m=Bs(u,f,.004/p,g).then(E=>(hn.set(b,E),E))),m instanceof Promise&&(m=await m);let d=new Se,M=new Se,y=new N,x=async(E,C,T)=>{let I=hn.get(T);if(I===void 0){let L=E.geometry.attributes.position,P=new Float32Array(L.count*3);for(let D=0;D<L.count;D++)y.fromBufferAttribute(L,D).applyMatrix4(d),P[3*D]=y.x,P[3*D+1]=y.y,P[3*D+2]=y.z;if(await _(),gp(P,g,C)){await _(),M.copy(d).invert();for(let D=0;D<L.count;D++)y.set(P[3*D],P[3*D+1],P[3*D+2]).applyMatrix4(M),P[3*D]=y.x,P[3*D+1]=y.y,P[3*D+2]=y.z;I=P}else I=null;hn.set(T,I)}return I},v=(E,C)=>{let T=E.clone();return T.setAttribute("position",new qe(C,3)),T.boundingSphere=null,T.computeBoundingBox(),T.computeBoundingSphere(),T},S=async(E,C,T,I)=>{let L=E.geometry,P=await x(E,C,T),D=I&&E.children.some(z=>z.userData.line)?await x(E,I,T+"|line"):null;if(!P&&!D)return;await _();let k=P?v(L,P):L,U=D?v(L,D):k;for(let z of[E,...E.children])if(z===E||z.geometry===L){let V=z.userData.line?U:k;V!==L&&(z.geometry=V,z.userData.bent=!0)}},w=performance.now(),_=async()=>{performance.now()-w>Ml&&(await Va(),w=performance.now())};if(a){let E=t.w&&t.w[s+"|"+e.r]||1,C=m.hair||(m.hair=Oa(Wf(m,E,.002/p),await gu(this,n,p,g),.003/p));await _();let T=m.line||(m.line=Wf(m,E,(.002+.008)/p));await _();for(let I of this.meshes){if(!I.isSkinnedMesh||I.userData.part!==e.r)continue;let L=I.skeleton.bones.indexOf(n);L<0||(d.multiplyMatrices(I.skeleton.boneInverses[L],I.bindMatrix),await S(I,C,"r|"+b+"|"+I.geometry.uuid,T),await _())}}if(o){let E=c(e.x);if(!E)return;let C=m.band||(m.band=qf(m.lo,3,.011/p));await _();let T=[];E.traverse(I=>{I.isMesh&&!I.isSkinnedMesh&&!I.userData.line&&I.geometry&&I.geometry.attributes.position&&T.push(I)});for(let I of T)d.multiplyMatrices(f,I.matrixWorld),await S(I,C,"b|"+b+"|"+e.x+"|"+I.geometry.uuid),await _()}}async hug(){let e=this.look,t=this.bones.Head,n=Zc[e.g];if(this.all||!t||!n||!n.c||!e.r)return;let r=Je(e.h),s=!!r&&!Xf.includes(r),a=[e.h,e.x].filter(m=>m&&Xf.includes(Je(m))&&!(s&&m===e.x)&&!xp.includes(e.r+"|"+Je(m)));if(!a.length&&!e.e)return;let o=this.meshes.filter(m=>m.isSkinnedMesh&&m.userData.part===e.r&&m.skeleton.bones.indexOf(t)>=0);if(!o.length)return;let l=m=>{let d=null;return this.root.traverse(M=>{!d&&M.name===m&&!M.isBone&&(d=M)}),d&&d.visible?d:null},c="u|"+e.g+"|"+e.r+"|"+a.map(Je).join(",")+"|"+(e.e||"")+"|"+(r||""),h=performance.now(),u=async()=>{performance.now()-h>Ml&&(await Va(),h=performance.now())},f=m=>m.children.find(d=>d.userData.line&&d.geometry!==m.geometry),p=async()=>{this.root.updateMatrixWorld(!0);let m=new Se().copy(t.matrixWorld).invert(),d=new N().setFromMatrixScale(t.matrixWorld).x||1,M=n.c,y=new N,x=360/2,v=180/2,S=x*v,w=Math.PI/180,_=[],E=[],C=[],T=[],I=[],L=Vf(),P=(O,W)=>{let $=O.attributes.position,re=new Float32Array($.count*3);for(let te=0;te<$.count;te++)y.fromBufferAttribute($,te).applyMatrix4(W),re[3*te]=y.x,re[3*te+1]=y.y,re[3*te+2]=y.z;return re};for(let O of o){let W=new Se().multiplyMatrices(O.skeleton.boneInverses[O.skeleton.bones.indexOf(t)],O.bindMatrix),$=P(O.geometry,W),re=f(O);for(let te=0;te<$.length;te+=3)$c(L,M,$[te],$[te+1],$[te+2],!0);_.push(W),E.push($),C.push(re?P(re.geometry,W):null),T.push(O.geometry.index?O.geometry.index.array:null),I.push(re?re.geometry.index?re.geometry.index.array:null:T[T.length-1]),await u()}let D=await Bs(null,null,.004/d,M,o.map((O,W)=>[O.geometry,_[W]])),k=O=>{let W=(Math.floor(O/v)+.5)*2*w,$=((O%v+.5)*2-90)*w;return[Math.cos($)*Math.sin(W),Math.sin($),Math.cos($)*Math.cos(W)]},U=null,z=null,V=null,Y=[];if(a.length){U=new Float32Array(S).fill(1/0);for(let O of a){let W=l(O);if(!W)continue;let $=Fs[e.g]&&Fs[e.g].b&&Fs[e.g].b[e.r+"|"+Je(O)],re=$?Hf($):null,te=await Bs(W,m,.004/d,M);if(re&&re.ring&&Jf){let Ee=await this.lift(W,m,d,M,te,D,x,v);Ee&&(Y.push([O,Ee.F]),te=Ee.bm)}let Ae=new Float64Array(S).fill(1/0),He=new Uint8Array(S);for(let Ee=0;Ee<S;Ee++)if(te.lo[Ee]>=0){if(re&&!re.ring){let je=k(Ee),Be=Math.atan2(je[0],je[1])/w;if(re.lo>-112&&Be<=re.lo+Yf||re.hi<112&&Be>=re.hi-Yf)continue}if(L.hi[Ee]-te.hi[Ee]>Kf/d){He[Ee]=1;continue}Ae[Ee]=te.lo[Ee]-bp/d}let ge=vp(Ae,jf/d);for(let Ee=0;Ee<S;Ee++)!He[Ee]&&ge[Ee]<U[Ee]&&(U[Ee]=ge[Ee]);await u()}V=await gu(this,t,d,M),Oa(U,V,.003/d)}let J=e.e?l(e.e):null;if(J){let O=await Bs(J,m,.004/d,M),W=new Float64Array(S),$=new Float64Array(S).fill(-1/0),re=new Float64Array(S).fill(1/0),te=-1/0,Ae=0,He=0;for(let Me=0;Me<S;Me++)O.hi[Me]>=0&&(W[Me]=O.hi[Me]*k(Me)[2],W[Me]>te&&(te=W[Me]));let ge=Me=>O.hi[Me]>=0&&W[Me]<=te-_p/d,Ee=Me=>Math.floor(Me/v)<x/2?0:1,je=[0,0],Be=[0,0];for(let Me=0;Me<S;Me++)ge(Me)&&D.lo[Me]>=0&&(je[Ee(Me)]++,D.hi[Me]>O.hi[Me]+yp/d&&Be[Ee(Me)]++);for(let Me=0;Me<S;Me++){if(!ge(Me))continue;let Rt=Ee(Me),Vt=je[Rt]>0&&Be[Rt]*2>=je[Rt],wt=Math.floor(Me/v),Lt=Me%v,G=O.hi[Me]+.002/d,Wt=O.lo[Me]-.002/d;for(let et=-1;et<=1;et++)for(let F=-1;F<=1;F++){let A=Lt+F;if(A<0||A>=v)continue;let q=((wt+et)%x+x)%x*v+A;Vt?G>$[q]&&($[q]=G):Wt<re[q]&&(re[q]=Wt)}Vt?Ae++:He++}if(Ae){z=new Float32Array(S).fill(NaN);for(let Me=0;Me<S;Me++)$[Me]>0&&(z[Me]=$[Me])}if(He){U||(U=new Float32Array(S).fill(1/0));for(let Me=0;Me<S;Me++)re[Me]<U[Me]&&(U[Me]=re[Me]);V=V||await gu(this,t,d,M),Oa(U,V,.003/d)}}if(!U&&!z&&!Y.length)return null;let ce=U?U.map(O=>O-.008/d):null,he=[],oe=[],ae=U?new Float32Array(S).fill(1e-9):null;ae&&V&&Oa(ae,V,.003/d);let ve=async(O,W,$,re)=>{let te=Float32Array.from(O),Ae=0;if(($||z)&&({k:Ae,P:te}=await n2(te,re,M,$,z,ae,.004/d)),!Ae)return null;let He=new Se().copy(W).invert();for(let ge=0;ge<te.length;ge+=3)y.set(te[ge],te[ge+1],te[ge+2]).applyMatrix4(He),te[ge]=y.x,te[ge+1]=y.y,te[ge+2]=y.z;return te};for(let O=0;O<o.length;O++)he.push(await ve(E[O],_[O],U,T[O])),oe.push(o[O].children.some(W=>W.userData.line)?await ve(C[O]||E[O],_[O],ce,I[O]):null),await u();return{F:he,FL:oe,lifts:Y}},g=hn.get(c);if(g===void 0&&hn.set(c,g=p().then(m=>(hn.set(c,m),m))),g instanceof Promise&&(g=await g),!g)return;let b=(m,d)=>{let M=m.clone();return M.setAttribute("position",new qe(d,3)),M.boundingSphere=null,M.computeBoundingBox(),M.computeBoundingSphere(),M};for(let[m,d]of g.lifts||[]){let M=l(m),y=new Map;if(!M)continue;let x=0;M.traverse(v=>{if(!v.isMesh||!v.geometry||!v.geometry.attributes.position)return;let S=d[x++];if(!S)return;let w=v.geometry,_=y.get(w);_||y.set(w,_=b(w,S)),v.geometry=_,v.userData.bent=!0})}for(let m=0;m<o.length;m++){let d=o[m],M=g.F[m],y=g.FL[m];if(!M&&!y)continue;let x=d.geometry,v=f(d),S=M?b(x,M):x,w=y?b(v?v.geometry:x,y):null;for(let _ of[d,...d.children]){if(_!==d&&!_.userData.line)continue;let E=_.userData.line?w||(_.geometry===x?S:_.geometry):S;E!==_.geometry&&(_.geometry=E,_.userData.bent=!0)}await u()}}async lift(e,t,n,r,s,a,o,l){let c=Kf/n,h=new Int32Array(o).fill(-1),u=new Int32Array(o).fill(-1),f=new Float64Array(o).fill(1/0),p=new Float64Array(o);for(let w=0;w<o;w++)for(let _=0;_<l;_++){let E=w*l+_;s.lo[E]>=0&&(h[w]<0&&(h[w]=_),u[w]=_,s.lo[E]<f[w]&&(f[w]=s.lo[E]))}let g=0;for(let w=0;w<o;w++){if(h[w]<0)continue;let _=-1;for(let E=h[w];E<l;E++){let C=w*l+E,T=E<=u[w]&&s.hi[C]>=0?s.hi[C]:f[w]+c;if(a.hi[C]>=0&&a.hi[C]-T>c)_=E;else if(E>u[w])break}_>=0&&(p[w]=_+2-h[w],g=1)}if(!g)return null;let b=new Float64Array(o),m=new Float64Array(o).fill(-1/0),d=new Float64Array(o).fill(-1/0),M=jf*2/n,y=(w,_)=>Math.min(Math.abs(w-_),o-Math.abs(w-_));for(let w=0;w<o;w++)for(let _=0;_<o;_++)if(p[_]>0){let E=p[_]-Jf*y(w,_);E>b[w]&&(b[w]=E)}for(let w=0;w<o;w++){if(!(b[w]>0)||h[w]<0)continue;let _=Math.min(l-1,Math.round(h[w]+b[w])),E=Math.min(l-1,Math.round(u[w]+b[w]));for(let C=_;C<=E;C++){let T=a.hi[w*l+C];T>m[w]&&(m[w]=T)}}for(let w=0;w<o;w++)for(let _=0;_<o;_++)if(m[_]>0){let E=m[_]-M*y(w,_);E>d[w]&&(d[w]=E)}for(let w=0;w<o;w++)d[w]=b[w]>0&&d[w]>0?d[w]+.002/n:NaN;let x=[],v=[],S=new N;return e.updateMatrixWorld(!0),e.traverse(w=>{if(!w.isMesh||!w.geometry||!w.geometry.attributes.position)return;let _=new Se().multiplyMatrices(t,w.matrixWorld),E=new Se().copy(_).invert(),C=w.geometry.attributes.position,T=new Float32Array(C.count*3);for(let I=0;I<C.count;I++)S.fromBufferAttribute(C,I).applyMatrix4(_),T[3*I]=S.x,T[3*I+1]=S.y,T[3*I+2]=S.z;if(Mp(T,r,l,b,f,d),!w.userData.line){let I=w.geometry.clone();I.setAttribute("position",new qe(Float32Array.from(T),3)),v.push([I,new Se])}for(let I=0;I<C.count;I++)S.set(T[3*I],T[3*I+1],T[3*I+2]).applyMatrix4(E),T[3*I]=S.x,T[3*I+1]=S.y,T[3*I+2]=S.z;x.push(T)}),{F:x,bm:await Bs(null,null,.004/n,r,v)}}cuffs(){let e=this.look,t=Mt["m-wai"],n=this.bones,r=5e-4,s=/^(Left|Right)(Arm|ForeArm|Hand)$/;if(this.all||!e.u||!t||!n.Spine2||!n.LeftArm)return;let a=this.meshes.filter(c=>c.isSkinnedMesh&&c.userData.part===e.u),o=c=>"c|"+e.g+"|"+e.z+"|"+e.u+"|"+c.geometry.uuid,l=a.filter(c=>hn.get(o(c))===void 0);if(l.length){let c=this.held,h=this.turn;this.held=[],this.turn=0,this.at("m-wai",t.still),this.root.updateMatrixWorld(!0);let u=new N,f=new N,p=new N,g=new Se,b=new Se,m=new Se;n.Spine2.getWorldPosition(u),f.setFromMatrixColumn(n.Spine2.matrixWorld,0).normalize();let d=Math.sign(n.LeftArm.getWorldPosition(p).sub(u).dot(f))||1;for(let M of l){let y=M.geometry,x=y.attributes.position,v=y.attributes.skinIndex,S=y.attributes.skinWeight,w=M.skeleton.bones,_=M.skeleton.boneInverses,E=w.map(T=>{let I=T.name.replace(/^mixamorig:?/,"");return s.test(I)?I[0]==="L"?d:-d:0}),C=null;m.multiplyMatrices(M.matrixWorld,M.bindMatrixInverse);for(let T=0;T<x.count;T++){let I=-1,L=0;for(let k=0;k<4;k++){let U=S.getComponent(T,k);U>L&&(L=U,I=v.getComponent(T,k))}let P=E[I];if(!P)continue;M.getVertexPosition(T,p).applyMatrix4(M.matrixWorld);let D=r-P*p.sub(u).dot(f);if(!(D<=0)){g.elements.fill(0);for(let k=0;k<4;k++){let U=S.getComponent(T,k);if(!U)continue;let z=v.getComponent(T,k);b.multiplyMatrices(w[z].matrixWorld,_[z]);for(let V=0;V<16;V++)g.elements[V]+=U*b.elements[V]}if(g.premultiply(m).multiply(M.bindMatrix).setPosition(0,0,0).invert(),!C){C=new Float32Array(x.count*3);for(let k=0;k<x.count;k++)p.fromBufferAttribute(x,k),C[3*k]=p.x,C[3*k+1]=p.y,C[3*k+2]=p.z}p.copy(f).multiplyScalar(P*D).applyMatrix4(g),C[3*T]+=p.x,C[3*T+1]+=p.y,C[3*T+2]+=p.z}}hn.set(o(M),C)}this.held=c,this.turn=h,this.at("",0)}for(let c of a){let h=hn.get(o(c)),u=c.geometry;if(!h)continue;let f=u.clone();f.setAttribute("position",new qe(h,3)),f.boundingSphere=null,f.computeBoundingBox(),f.computeBoundingSphere();for(let p of[c,...c.children])(p===c||p.geometry===u)&&(p.geometry=f,p.userData.bent=!0)}}tall(e){let t=this.bones;t.Hips&&(t.Hips.position.y*=1+(e-1)*1);for(let n of vv)t[n]&&t[n].position.multiplyScalar(e);for(let n of["LeftUpLeg","RightUpLeg"])t[n]&&(t[n].position.y*=e);this.rest()}rest(){let e=this.bones;this.root.updateMatrixWorld(!0),this.q0={},this.p0={},this.frame(),Us(this,Ua,1),this.root.updateMatrixWorld(!0),this.frame();for(let t of this.grips||[])t.userData.rest=hu(this.root,t.parent,new ut);for(let t of this.tossed||[])t.p0||(t.p0=t.node.position.clone(),t.q0=t.node.quaternion.clone());for(let t of this.alive||[]){let n=hu(this.root,t.node.parent,new ut).invert();t.q0||(t.q0=t.node.quaternion.clone(),t.p0=t.node.position.clone()),t.axis={up:new N(0,1,0),ahead:new N(0,0,1),side:new N(1,0,0)};for(let r in t.axis)t.axis[r].applyQuaternion(n)}}frame(){let e=this.bones;this.A={};for(let t in e){let n=e[t];this.q0[t]=n.quaternion.clone(),this.p0[t]=n.position.clone();let r=new ut;n.parent&&n.parent.getWorldQuaternion(r);let s=new ut;this.root.getWorldQuaternion(s),this.A[t]=s.invert().multiply(r).invert()}}busyHand(){return this.busy==null&&(this.busy=!!(this.held.length&&this.moveProps.some(e=>e.parent===this.held[0].parent))),this.busy}at(e,t,n){let r=this.bones;for(let b of this.grown)b.matrixAutoUpdate=!0;this.grown.length=0;for(let b in r)r[b].quaternion.copy(this.q0[b]),r[b].position.copy(this.p0[b]),r[b].scale.setScalar(b==="Head"||b==="HairLow"?zs:1);this.root.position.set(0,0,0),this.root.rotation.set(0,this.turn||0,0),this.root.scale.set(1,1,1);let s=e&&Mt[e],a=s?Math.min(t,s.ms)/s.ms:0,o=!!(s&&s.stow&&this.held&&this.held.length),l=!o&&s&&s.held&&this.held&&this.held.length&&!(Cr[e]&&this.moveProps&&this.moveProps.length&&this.busyHand())?s.held:null,c=s?l?l(a,t):s.at(a,t,this.look):Ls(t),h=!!(s&&this.moveProps&&this.moveProps.length&&Cr[e]),u=h?Kv(a,Cr[e][0]==="e",n):1;this.moveProps&&this.moveProps.forEach(b=>{b.visible=h&&u>.05,b.scale.setScalar((b.userData.s0||1)*Math.max(.001,u))});let f=this.holdTable||ap,p=b=>s&&f[e]&&f[e][b]||f[""]&&f[""][b];if(this.held&&this.held.length){let b=h&&this.busyHand(),m=s?a*s.ms:0;for(let d of this.held){let M=o?0:b?1-u:this.hideNone?1:rM(s&&f[e]&&f[e][d.userData.id],m,s&&s.ms);d.visible=M>.05,d.scale.setScalar(Math.max(.001,M))}}{let b=c.LeftArm||[0,0,0],m=c.RightArm||[0,0,0],d=(Qv[this.look.g]||{})[this.look.z]||0;c=Object.assign({},c,{LeftArm:[b[0],b[1],b[2]+Np+d*Up(b)],RightArm:[m[0],m[1],m[2]-Np-d*Up(m)]})}let g=s&&!l?1-Yv(a):1;if(g>0&&this.held&&this.held.length){let b=c.RightArm||[0,0,0];c=Object.assign({},c,{RightArm:[b[0],b[1],b[2]-Zv*g]})}if(this.glasses&&this.glasses.forEach(b=>{b.visible=!h||Cr[e][0]!=="e"||u<=.05}),this.looks(s&&sp[e]||"",s?Jv(a):0,s||this.blinks?t:1e3),Us(this,c,1),this.root.updateMatrixWorld(!0),s&&e!=="m-wai"&&tM(this),this.grips&&this.grips.length){for(let b of this.grips){let m=this.tiltNow||iM(p(b.userData.id),a);Ha.setFromUnitVectors(sM,bm.set(m[0],m[1],m[2]).normalize()),b.quaternion.copy(hu(this.root,b.parent,oM).invert().multiply(Ha).multiply(b.userData.rest))}this.root.updateMatrixWorld(!0)}if(this.tossed&&this.tossed.length){let[b,m]=h&&c.toss||[0,0];for(let d of this.tossed){if(!d.p0||(d.node.position.copy(d.p0),d.node.quaternion.copy(d.q0),!b&&!m))continue;let M=d.node.parent,y=M.localToWorld(xm.copy(d.p0));y.y+=b,d.node.position.copy(M.worldToLocal(y)),this.root.getWorldQuaternion(lu),Gp.set(1,0,0).applyQuaternion(lu).applyQuaternion(M.getWorldQuaternion(lu).invert()).normalize(),d.node.quaternion.setFromAxisAngle(Gp,m*ht).multiply(d.q0)}this.root.updateMatrixWorld(!0)}if(this.alive&&this.alive.length&&this.alive[0].axis){let b=this.blinks?performance.now()/1e3:0;for(let m of this.alive){let[d,M,y]=tu[m.kind],x=this.phase!=null?this.phase:2*Math.PI*y*m.k[1]*b;m.node.position.copy(m.p0),m.kind==="bob"&&m.node.position.addScaledVector(m.axis.up,.007*Math.sin(x));let v=M?M*m.k[0]*ht*(m.kind==="sway"?Math.sin(x):(1-Math.cos(x))/2):x;m.node.quaternion.setFromAxisAngle(m.axis[d],m.kind==="bob"?0:v).multiply(m.q0),m.kept&&m.node.scale.setScalar(1/this.root.scale.x)}this.root.updateMatrixWorld(!0)}}looks(e,t,n){if(!this.face.length)return;let r={};for(let c of String(e||"").split(" "))for(let h of jv[c]||[])r[h]=Math.max(r[h]||0,t);let s=Ap.some(c=>(r[c]||0)>0);if(!e){let c=n%3600,h=c<150?Math.sin(c/150*Math.PI):0;r["blink-L"]=r["blink-R"]=h}let a=this.faceBase||{},o=["open","tongue","puff"].some(c=>(r[c]||0)>0),l=s?0:r["blink-L"]||0;for(let c of this.face){let h=c.morphTargetDictionary,u=c.morphTargetInfluences,f=sm.has(c.material.name);for(let p in h){let b=(Ap.includes(p)?s:o)?0:(a[p]||0)*(f&&l&&/^happy-/.test(p)?1-l:1);u[h[p]]=Math.max(r[p]||0,b)}}}dispose(){this.root&&this.root.traverse(e=>{e.userData&&(e.userData.bent||e.userData.own)&&e.geometry&&e.geometry.dispose()}),this.root.traverse(e=>{e.isMesh&&e.material&&(e.material.dispose(),e.geometry&&e.geometry.index&&e.material.name==="skin"&&e.geometry.dispose())}),this.root.removeFromParent()}},jv={happy:["happy-L","happy-R"],wink:["happy-R"],open:["open"],tongue:["tongue"],puff:["puff"],dizzy:["blink-L","blink-R"]},cu=1-.03-.22;function Kv(i,e,t){let n=h=>(h=h<0?0:h>1?1:h,h*h*(3-2*h)),r=!t||t.first,s=t?t.off:0,a=r?e?i>0?1:0:n((i-.03)/.12):1;if(s==null)return a;if(e)return i<1?a:0;let o=Math.min(s,.999),l=o>cu?cu+(i-o)*(1-cu)/(1-o):i,c=n((1-l-.03)/.22);return a*c*c}function Yv(i){let e=t=>(t=t<0?0:t>1?1:t,t*t*(3-2*t));return e(i/.1)*e((1-i)/.1)}function Jv(i){let e=t=>(t=t<0?0:t>1?1:t,t*t*(3-2*t));return e(i/.12)*e((1-i)/.12)}var Zv=18,Np=3,Qv={f:{"z-1":3.5,"z-2":2.5,"z-3":1.5}},Up=i=>{let e=Math.max(Math.abs(i[0]),Math.abs(i[2]));return e<=15?1:e>=40?0:(40-e)/25},$v=.135,rl=[.276,.266,.236],eM=.04,ci=null;function tM(i){let e=i.bones.Head,t=i.bones;if(!e)return;ci||(ci=[Ha.clone(),Ha.clone(),Ha.clone()]);let n=e.matrixWorld.elements,r=i.root.matrixWorld.elements,s=Math.hypot(r[0],r[1],r[2])||1,a=[0,4,8].map(h=>{let u=Math.hypot(n[h],n[h+1],n[h+2])||1;return[n[h]/u,n[h+1]/u,n[h+2]/u]}),o=[0,1,2].map(h=>n[12+h]+a[1][h]*$v*s),l=(h,u)=>h[0]*u[0]+h[1]*u[1]+h[2]*u[2],c=!1;for(let h of["Left","Right"]){let u=t[h+"Arm"],f=t[h+"ForeArm"],p=t[h+"Hand"];if(!u||!f||!p)continue;let g=u.matrixWorld.elements,b=f.matrixWorld.elements,m=p.matrixWorld.elements,d=[g[12],g[13],g[14]],M=[m[12]-b[12],m[13]-b[13],m[14]-b[14]],y=Math.hypot(M[0],M[1],M[2])||1,x=[0,1,2].map(S=>m[12+S]+M[S]/y*eM*s),v=!1;ci[0].identity();for(let S=0;S<5;S++){let w=[x[0]-o[0],x[1]-o[1],x[2]-o[2]],_=a.map((J,ce)=>l(w,J)/(rl[ce]*s)),E=Math.hypot(_[0],_[1],_[2]);if(E>=.9995)break;let C=[0,1,2].map(J=>(_[0]*a[0][J]/rl[0]+_[1]*a[1][J]/rl[1]+_[2]*a[2][J]/rl[2])/(s*Math.max(E,.05))),T=[x[0]-d[0],x[1]-d[1],x[2]-d[2]],I=Math.hypot(T[0],T[1],T[2])||1,L=T.map(J=>J/I),P=l(C,L),D=C.map((J,ce)=>J-L[ce]*P),k=Math.hypot(D[0],D[1],D[2]);if(k<.001)break;let U=D.map(J=>J/k),z=Math.min((1-E)/k/I,.5),V=Math.cos(z),Y=Math.sin(z);x=[0,1,2].map(J=>d[J]+I*(L[J]*V+U[J]*Y)),ci[0].premultiply(ci[1].setFromAxisAngle(bm.set(L[1]*U[2]-L[2]*U[1],L[2]*U[0]-L[0]*U[2],L[0]*U[1]-L[1]*U[0]).normalize(),z)),v=!0}v&&(u.parent.getWorldQuaternion(ci[2]),u.quaternion.premultiply(ci[1].copy(ci[2]).invert().multiply(ci[0]).multiply(ci[2])),c=!0)}c&&i.root.updateMatrixWorld(!0)}var nM={"a-balloon":16,"a-candy":-10,"a-krathong":10};function iM(i,e){let t=i&&i.d;if(!t||!t.length)return aM;let n=0;for(;n<t.length-1&&t[n+1][0]<=e;)n++;let r=t[n],s=t[Math.min(n+1,t.length-1)],a=s[0]>r[0]?Math.min(1,Math.max(0,(e-r[0])/(s[0]-r[0]))):0,o=r[1]?r[2]:s[2],l=s[1]?s[2]:r[2],c=(r[1]+(s[1]-r[1])*a)*ht,h=(o+(l-o)*a)*ht;return[-Math.sin(c)*Math.cos(h),Math.cos(c),Math.sin(c)*Math.sin(h)]}function rM(i,e,t){let n=i&&i.hide;if(!n)return 1;let r=1;for(let[s,a]of n){let o=Math.max(1,Math.min(Op,s)),l=Math.max(1,Math.min(Op,(t||1/0)-a)),c=e<s?(s-e)/o:e>a?(e-a)/l:0,h=c>=1?1:c*c*(3-2*c);h<r&&(r=h)}return r}var Op=120,sM=new N(0,1,0),aM=[0,1,0],Ha=new ut,bm=new N,kp=new ut,Bp=new fn,oM=new ut,zp=new ut,lu=new ut,xm=new N,Gp=new N;function hu(i,e,t){return i.getWorldQuaternion(zp),e.getWorldQuaternion(t),t.premultiply(zp.invert())}var ht=Math.PI/180;function Us(i,e,t){let n=i.bones;for(let r in e){let s=n[r];if(!s)continue;let a=e[r];Bp.set(a[0]*ht*t,a[1]*ht*t,a[2]*ht*t,"YXZ"),kp.setFromEuler(Bp);let o=i.A[r];s.quaternion.copy(o).multiply(kp).multiply(o.clone().invert()).multiply(i.q0[r])}e.root&&i.root.position.set(e.root[0]||0,e.root[1]||0,e.root[2]||0),e.turn&&(i.root.rotation.y+=e.turn*ht),e.tilt&&(i.root.rotation.x=(e.tilt[0]||0)*ht,i.root.rotation.z=(e.tilt[1]||0)*ht),e.size&&i.root.scale.set(e.size[0],e.size[1],e.size[2]),e.grow&&lM(i,e.grow)}var Hp=new Se,cM=new Se;function lM(i,e){for(let t in e){let n=i.bones[t];if(n){Vp(i,e,n);for(let r=0;r<n.children.length;r++)Vp(i,e,n.children[r])}}}function Vp(i,e,t){if(i.grown.includes(t))return;let n=Wp(i,e,t),r=Wp(i,e,t.parent);!n&&!r||(t.matrix.makeTranslation(t.position.x,t.position.y,t.position.z),r&&t.matrix.multiply(Hp.makeScale(1/r[0],1/r[1],1/r[2])),t.matrix.multiply(cM.compose(xm.set(0,0,0),t.quaternion,t.scale)),n&&t.matrix.multiply(Hp.makeScale(n[0],n[1],n[2])),t.matrixAutoUpdate=!1,i.grown.push(t))}function Wp(i,e,t){if(t){for(let n in e)if(i.bones[n]===t)return e[n]}return null}var rt=null,pt=null,Fr=null,qn=null,hi=null,za=null;function hM(){if(za!==null)return!za;try{za=!ui().getContext()}catch{za=!0}return!za}function ui(){if(rt)return rt;rt=new Hc({antialias:!0,alpha:!0,powerPreference:"default",preserveDrawingBuffer:!1}),rt.outputColorSpace=_t,rt.toneMapping=Mr,rt.toneMappingExposure=.92,rt.setClearColor(0,0),rt.debug.checkShaderErrors=!1;let i=rt.render;rt.render=function(n,r){let s=El("c3-draw");try{i.call(this,n,r)}finally{s()}Il(),wm()},pt=new yi,pt.environmentIntensity=.42,pt.add(new xr(16774378,12167062,.95));let e=new ni(16772829,1.9);e.position.set(1.6,3.2,3),pt.add(e);let t=new ni(16777215,.9);return t.position.set(-1.2,2.6,-2.4),pt.add(t),Fr=new At(18,.5,.1,30),qn=new At(18,.5,.1,30),hi=new At(18,1,.01,10),rt.domElement.addEventListener("webglcontextlost",n=>{n.preventDefault(),Pt=!0,xl++,window.dispatchEvent(new Event("c3-lost"))}),rt.domElement.addEventListener("webglcontextrestored",()=>{Pt=!1,pt.environment&&(pt.environment=Ru()),window.dispatchEvent(new Event("c3-back"))}),rt}function Ru(){let i=El("c3-light");try{let e=new Tr(rt),t=e.fromScene(new Da,.04).texture;return e.dispose(),t}finally{i()}}function _m(){pt.environment||(pt.environment=Ru())}var sl=null;function ym(){return ui(),pt.environment||Pt?Promise.resolve():(sl||(sl=fM().catch(()=>null).then(i=>{try{Pt||_m()}finally{sl=null,i&&i()}})),sl)}async function fM(){let i=new Tr(rt);if(!rt.compileAsync||!i._setSize||!i._allocateTargets)return null;let e=new Da,t=new At(90,1,.1,100);i._setSize(256);let n=i._allocateTargets(),r=i._lodMeshes&&i._lodMeshes[0],s=new nt(new An,new Jt({side:Ft,depthWrite:!1,depthTest:!1})),a=[[e,t],[s,t]].concat(r?[i._blurMaterial,i._ggxMaterial].filter(Boolean).map(l=>[new nt(r.geometry,l),t]):[]),o=[];for(let[l,c]of a){if(Pt)break;let h=rt.getRenderTarget(),u=rt.toneMapping;try{rt.toneMapping=ln,rt.setRenderTarget(n),o.push(rt.compileAsync(l,c))}finally{rt.toneMapping=u,rt.setRenderTarget(h)}await new Promise(f=>setTimeout(f,0))}return await Promise.race([Promise.all(o).then(()=>Fu(rt)),new Promise(l=>setTimeout(l,vm))]),()=>{n.dispose(),s.geometry.dispose(),s.material.dispose(),i.dispose(),e.dispose&&e.dispose()}}var vm=15e3,Pt=!1,xl=0;async function Mm(i,e,t){for(let n=0;n<3;n++){let r=xl;if(t&&await ym(),await Vs(i,e,!0),Pt)break;if(r===xl&&(!t||pt.environment))return}throw new Error("no graphics")}var qp=new WeakSet,_u=0,uM=1500;function wm(){_u||(_u=setTimeout(dM,uM))}function dM(){if(_u=0,!rt||Pt)return;let i=rt.getContext(),e=rt.extensions.has("KHR_parallel_shader_compile"),t=!1;for(let n of rt.info.programs||[]){if(!n.program||qp.has(n.program))continue;if(e&&!i.getProgramParameter(n.program,37297)){t=!0;continue}if(qp.add(n.program),i.getProgramParameter(n.program,i.LINK_STATUS)!==!1||i.isContextLost())continue;let r=String(n.name||n.type||"?").replace(/[^\w.-]/g,"").slice(0,40);console.error("\u0E42\u0E1B\u0E23\u0E41\u0E01\u0E23\u0E21\u0E01\u0E32\u0E23\u0E4C\u0E14\u0E08\u0E2D\u0E44\u0E21\u0E48\u0E1C\u0E48\u0E32\u0E19 "+r+" "+String(i.getProgramInfoLog(n.program)||"").trim().slice(0,300)),window.dispatchEvent(Object.assign(new Event("c3-bad"),{program:r}))}t&&wm()}var yu=null;function pM(i){yu=i}var Xp=()=>{};function El(i){try{return yu&&yu(i)||Xp}catch{return Xp}}var vu=null;function mM(i){vu=i}function gM(){try{return!!(vu&&vu())}catch{return!1}}var Ii={low:-.04,high:1.42},Pi={side:.18,top:.16},bM={low:Ii.low,high:Ii.high,fov:18,up:.1},Dr=3,fu=1,xM=6.5,Cu=(i,e)=>{let t=0;return i.root.traverse(n=>{n.isMesh&&t++}),(!i.hull||i.hullN!==t)&&(i.hull=hp(i.root),i.hullN=t),fp(i.hull,bM,e)},fl=(i,e)=>(i.l=Math.min(i.l,e.l),i.r=Math.max(i.r,e.r),i.t=Math.max(i.t,e.t),i.b=Math.min(i.b,e.b),i);function uu(i,e,t,n){let r=e&&Mt[e],s=(r?e:"")+"|"+(n?"all":t),a=i.reaches||(i.reaches={});if(a[s])return a[s];let o=i.turn,l=i.blinks,c=i.phase,h=r?18:2,u={l:0,r:0,t:0,b:0};i.turn=t,i.blinks=!1;for(let f=0;f<=h;f++)i.phase=(1+f%3)*Math.PI/2,i.at(r?e:"",r?r.ms*f/h:0),fl(u,Cu(i,n));return i.turn=o,i.blinks=l,i.phase=c,a[s]=u}var Iu=new Map;function _M(i){return Iu.get(i)||null}var Sm=0;function yM(){return Sm}function vM(i,e,t){let n=0;for(let r=0;r<t;r++)i[r*e*4+3]>80&&n++,i[(r*e+e-1)*4+3]>80&&n++;for(let r=0;r<e;r++)i[r*4+3]>80&&n++,i[((t-1)*e+r)*4+3]>80&&n++;return n>1}function Am(i){return new Promise(e=>{let t=new Image;t.onerror=()=>e(!1),t.onload=()=>{try{let n=t.naturalWidth,r=t.naturalHeight,s=document.createElement("canvas"),a=0,o=(l,c,h)=>{s.width=l,s.height=c;let u=s.getContext("2d",{willReadFrequently:!0});h.forEach(([p,g],b)=>l===2?u.drawImage(t,p,g,1,c,b,0,1,c):u.drawImage(t,p,g,l,1,0,b,l,1));let f=u.getImageData(0,0,l,c).data;for(let p=3;p<f.length;p+=4)f[p]>80&&a++};o(2,r,[[0,0],[n-1,0]]),o(n,2,[[0,0],[0,r-1]]),e(a<2)}catch{e(!0)}},t.src=i})}function Em(i,e,t,n){let r=Ii.high-Ii.low,s=n||{};i.aspect=e/t,i.fov=s.fov||18;let a=r/2/Math.tan(i.fov*ht/2)/(s.zoom||1),o=s.y!=null?s.y:(Ii.low+Ii.high)/2,l=s.x||0;i.position.set(l,o+(s.up!=null?s.up:.1),a),i.lookAt(l,o,0),i.updateProjectionMatrix()}var jp={head:["Head",.226*zs,1.55/zs],chest:["Spine2",0,2.3]};function MM(i,e){let[t,n,r]=jp[e]||jp.head,s=new N;return i.bones[t]&&i.bones[t].getWorldPosition(s),{y:s.y+n,zoom:r,up:.02}}var gn=new Map;async function Tl(i){let e=Ur(i),t=gn.get(e);if(t)return gn.delete(e),gn.set(e,t),t;let n=[Nt&&Nt.fig,Hs].find(r=>r&&r.lookKey===e);if(n)n.gone=!1,t=Promise.resolve(n);else{let r=new bl(i);r.lookKey=e,t=r.build()}for(gn.set(e,t),t.catch(()=>{gn.get(e)===t&&gn.delete(e)});gn.size>4;){let[r,s]=gn.entries().next().value;gn.delete(r),s.then(a=>{a.gone=!0,Li(a)},()=>{})}return t}function Li(i){i.gone&&!i.using&&!(Nt&&Nt.fig===i)&&i!==Hs&&i.dispose()}var Hs=null;function Tm(i){let e=Hs;Hs=i,e&&e!==i&&Li(e)}var Kp=null;function Vs(i,e,t){let n=ui();if(!n.compileAsync||Pt)return t?Zp():Promise.resolve();let r=n.getRenderTarget(),s=null;try{t&&n.setRenderTarget(Kp||(Kp=new Xt(1,1))),s=n.compileAsync(i,e,pt)}catch{}n.setRenderTarget(r),Il();let a=0,o=Promise.race([Promise.resolve(s).catch(()=>{}).then(()=>Fu(n)),new Promise(l=>{a=setTimeout(l,t?vm:4e3)})]).then(()=>clearTimeout(a));return t?o.then(Zp):o}var Nr=new Map,Pn=[],al=!1;function Pu(i,e,t,n){return new Promise((r,s)=>{let a={key:i,job:e,ok:r,no:s,low:n};if(t)Pn.unshift(a);else if(n)Pn.push(a);else{let o=Pn.findIndex(l=>l.low);o<0?Pn.push(a):Pn.splice(o,0,a)}Rm()})}function Rm(){al||!Pn.length||(al=!0,EM(Pn[0]&&Pn[0].low?1200:160).then(()=>{let i=Pn.shift();if(!i){al=!1;return}let e=0,t=new Promise((r,s)=>{e=setTimeout(()=>s(new Error("too long")),2e4)}),n=El("c3-pic");Promise.race([Promise.resolve().then(i.job),t]).then(i.ok,i.no).then(()=>{clearTimeout(e),n(),al=!1,Rm()})}))}function wM(i){let e=Pn.findIndex(t=>t.key===i);e>0&&Pn.unshift(Pn.splice(e,1)[0])}var Cm=0;["pointerdown","pointermove","touchstart","touchmove","wheel","scroll","keydown"].forEach(i=>{window.addEventListener(i,()=>{Cm=performance.now()},{capture:!0,passive:!0})});var Im=0;function SM(i){Im=i?performance.now()+18e4:0}var _l=0;function AM(i){_l=Math.max(_l,performance.now()+(i||600))}var EM=(i=160)=>new Promise(e=>{let t=()=>{if(gM()){setTimeout(t,250);return}let n=Math.max(Im,_l)-performance.now();if(n>0){setTimeout(t,Math.min(n,250));return}let r=performance.now()-Cm;r>=i?e():setTimeout(t,i-r)};window.requestIdleCallback?requestIdleCallback(t,{timeout:150}):setTimeout(t,16)});function Xa(i,e,t,n,r,s){if(Nr.has(i))return t&&wM(i),Nr.get(i);let a=Promise.resolve(wu&&qM(i)).then(o=>o?Yp(o,!1).then(l=>!s||o.frame?l:Am(l).then(c=>c?(o.frame=s,Iu.set(l,s),tm(i,o),l):null)).catch(()=>null):null).then(o=>o||Promise.resolve(n&&n()).catch(()=>{}).then(()=>Pu(i,e,t,r)).then(l=>l&&l.later?l.later:l).then(l=>Yp(l,!0).then(c=>(wu&&tm(i,l),c))));return Nr.set(i,a),a.catch(()=>Nr.delete(i)),a}var yl=!1;function Yp(i,e){if(!i||!i.size)return Promise.reject(new Error("no picture"));let t=r=>(i.frame&&Iu.set(r,i.frame),r);if(yl)return Jp(i).then(du).then(t);let n=URL.createObjectURL(i);return du(n).then(t).catch(r=>{if(URL.revokeObjectURL(n),!e)throw r;return yl=!0,Jp(i).then(du).then(t)})}function du(i){return new Promise((e,t)=>{let n=new Image;n.onload=()=>n.naturalWidth?e(i):t(new Error("empty picture")),n.onerror=()=>t(new Error("picture")),n.src=i})}function Jp(i){return new Promise((e,t)=>{let n=new FileReader;n.onload=()=>e(n.result),n.onerror=()=>t(n.error||new Error("picture")),n.readAsDataURL(i)})}function TM(i){String(i).slice(0,5)==="blob:"&&(yl=!0);for(let[e,t]of Nr)t.then(n=>{(n===i||yl&&String(n).slice(0,5)==="blob:")&&Nr.delete(e)},()=>{})}function ja(){return Math.min(3,window.devicePixelRatio||1)}function RM(i,e={}){let t=Object.assign({w:180,h:336,dpr:ja(),move:"",at:null,turn:-18},e);(t.focus||t.view)&&(t.bleed=!1);let n="v"+Or+":"+Ur(i)+":"+(t.move||"")+(t.at!=null?"@"+t.at:"")+":"+t.w+"x"+t.h+"@"+t.dpr+":"+t.turn+(t.focus?":"+t.focus:"")+(t.view?":"+JSON.stringify(t.view):"")+(t.bleed?":b"+Pi.side+","+Pi.top:"");return Xa(n,()=>Lm(i,t),!!t.first,()=>Tu(i),!!t.low,t.bleed?Pm(t,0,0,0,0):null)}var CM=Pi;function Pm(i,e,t,n,r){let s=i.h/224,a=i.w*(1+2*Pi.side),o=i.h*Pi.top;return{x:60-(a/2+e)/s,y:-24-(o+n)/s,w:(a+e+t)/s,h:(i.h+o+n+r)/s}}async function Lm(i,e){if(ui(),Pt)throw new Error("no graphics");let t=await Tl(i);t.using=(t.using||0)+1;try{if(await Vs(t.root,qn,!0),Pt)throw new Error("no graphics");let n=new Ct,r=t.root.parent,s=t.turn,a=t.blinks;t.blinks=!1,n.add(t.root),pt.add(n),t.turn=e.turn*ht;let o=e.move&&Mt[e.move];t.at(e.move,e.at!=null?e.at:o?o.still:0);let l=e.bleed?e.w*(1+2*Pi.side):e.w,c=e.bleed?e.h*Pi.top:0;Em(qn,l,e.h,e.focus?MM(t,e.focus):e.view);let h=0,u=0,f=0,p=0;if(e.bleed){let b=e.h/224,m=Math.max(Dr,2.5/(b*e.dpr)),d=Cu(t),M=y=>y>0?Math.ceil((y+(e.room||0)*b)*e.dpr)/e.dpr:(e.room||0)*b;h=M((m-d.l)*b-l/2),u=M((m+d.r)*b-l/2),f=M((m+d.t)*b-e.h/2-c),p=M((m-d.b)*b-e.h/2)}(c||h||u||f||p)&&qn.setViewOffset(l,e.h,-h,-c-f,l+h+u,e.h+c+f+p);let g;try{Al(qn,Math.round(e.h*e.dpr)),g=Rl(n,qn,Math.round(l*e.dpr)+Math.round((h+u)*e.dpr),Math.round((e.h+c)*e.dpr)+Math.round((f+p)*e.dpr),e.bleed?Pm(e,h,u,f,p):null,(e.room||0)<60),e.bleed&&(g={later:g.later.catch(m=>{if(!m||!m.cut)throw m;return Sm++,Pu("",()=>Lm(i,Object.assign({},e,{room:(e.room||0)+20})),!0).then(d=>d.later)})})}finally{(c||h||u||f||p)&&qn.clearViewOffset()}return t.turn=s,t.blinks=a,pt.remove(n),r&&r.add(t.root),g}finally{t.using--,Li(t)}}function IM(i,e={}){let t=Object.assign({w:72,h:112,dpr:ja(),turn:-10},e),n=Fm(i),r="v"+Or+":h:"+Ur(n)+":"+t.w+"x"+t.h+"@"+t.dpr+":"+t.turn;return Xa(r,()=>PM(i,t),!1,()=>gn.has(Ur(i))?null:Tu(n),!!t.low)}function Fm(i){return Object.assign({},i||{},{l:"",k:""})}async function PM(i,e){if(ui(),Pt)throw new Error("no graphics");let t=await Tl(gn.has(Ur(i))?i:Fm(i));t.using=(t.using||0)+1;try{if(await Vs(t.root,qn,!0),Pt)throw new Error("no graphics");let n=new Ct,r=t.root.parent,s=t.turn,a=t.blinks;t.blinks=!1,n.add(t.root),pt.add(n),t.turn=e.turn*ht,t.at("",0),DM(qn,t,e),Al(qn,Math.round(e.h*e.dpr));let o=Rl(n,qn,Math.round(e.w*e.dpr),Math.round(e.h*e.dpr));return t.turn=s,t.blinks=a,pt.remove(n),r&&r.add(t.root),o}finally{t.using--,Li(t)}}var LM=1.22,Dm={"h-earmuff":LM,"h-santa":1.25},pu={"h-beanie":1.11,"h-cap":1.25,"h-chef":1.11,"h-flowers":1.09,"h-straw":1.3,"h-witch":1.3,"r-long":1.09,"r-spiky":1.07,"r-twin":1.21,"r-wave":1.09,"h-earmuff|r-twin":1.3};function Nm(i){let e=Je(i.h),t=Je(i.r),n=Dm[e]||1,r=Math.max(pu[e]||1,pu[t]||1,pu[e+"|"+t]||1);return r>n?r:0}function FM(i){let e=Nm(qa(i||{})),t=bu[Je(qa(i||{}).h)];return(e?":z"+e:"")+(t?":h"+t:"")}function DM(i,e,t){let n=new N,r=new N;e.bones.Head.getWorldPosition(n),(e.bones.Neck||e.bones.Head).getWorldPosition(r);let s=r.y-.1,a=n.y+.73,o=e.look&&Dm[Je(e.look.h)],l=e.look&&Nm(e.look)||o;if(l){let u=(s+a)/2,f=(a-s)/2*l;s=u-f,a=u+f}i.aspect=t.w/t.h,i.fov=16;let c=(a-s)/2/Math.tan(i.fov*ht/2),h=(s+a)/2;i.position.set(n.x,h+.04,n.z+c),i.lookAt(n.x,h,n.z),i.updateProjectionMatrix(),i.updateMatrixWorld(!0)}function Rl(i,e,t,n,r,s){let a=ui(),o=new Xt(t,n,{samples:4,colorSpace:_t}),l=pt.children.filter(u=>u.isGroup&&u.visible&&u!==i);l.forEach(u=>{u.visible=!1}),a.setRenderTarget(o),a.clear(),a.render(pt,e),l.forEach(u=>{u.visible=!0}),a.setRenderTarget(null);let c=new Uint8Array(t*n*4);return{later:Um(a,o,t,n,c).then(()=>{if(o.dispose(),Pt||Om(c))throw new Error("empty picture");if(r&&s&&vM(c,t,n))throw Object.assign(new Error("cut"),{cut:!0});return Gm(c,t,n).then(u=>(r&&(u.frame=r),u))},u=>{throw o.dispose(),u})}}var Xn=new Set,Mu=[],Ci=null,Cl=0,ol=0;function Il(){if(!Xn.size||!rt)return;let i=rt.getContext();Ci&&i.deleteSync(Ci),Ci=i.fenceSync(i.SYNC_GPU_COMMANDS_COMPLETE,0),i.flush()}function Um(i,e,t,n,r){let s=i.getContext();return new Promise((a,o)=>{let l=null;try{i.state.bindFramebuffer(s.FRAMEBUFFER,i.properties.get(e).__webglFramebuffer),l=s.createBuffer(),s.bindBuffer(s.PIXEL_PACK_BUFFER,l),s.bufferData(s.PIXEL_PACK_BUFFER,r.byteLength,s.STREAM_READ),s.readPixels(0,0,t,n,s.RGBA,s.UNSIGNED_BYTE,0),s.bindBuffer(s.PIXEL_PACK_BUFFER,null)}catch{l&&s.deleteBuffer(l),s.bindBuffer(s.PIXEL_PACK_BUFFER,null);try{i.readRenderTargetPixels(e,0,0,t,n,r),a()}catch(h){o(h)}return}finally{let c=i.getRenderTarget();i.state.bindFramebuffer(s.FRAMEBUFFER,c?i.properties.get(c).__webglFramebuffer:null)}Xn.size||(Cl=performance.now()),Xn.add({buf:l,px:r,ok:a,no:o}),Il(),NM()})}function Lu(i){if(!Xn.size)return!0;let e=rt.getContext();if(Pt||e.isContextLost())return Xn.forEach(t=>t.no(new Error("no graphics"))),Xn.clear(),Ci=null,Mu.splice(0).forEach(t=>t()),!0;if(!i&&Ci&&e.clientWaitSync(Ci,0,0)===e.TIMEOUT_EXPIRED)return!1;for(let t of Xn){try{e.bindBuffer(e.PIXEL_PACK_BUFFER,t.buf),e.getBufferSubData(e.PIXEL_PACK_BUFFER,0,t.px),t.ok()}catch(n){t.no(n)}e.bindBuffer(e.PIXEL_PACK_BUFFER,null),e.deleteBuffer(t.buf)}return Xn.clear(),Ci&&e.deleteSync(Ci),Ci=null,Mu.splice(0).forEach(t=>t()),!0}function NM(){if(ol)return;let i=()=>{ol=0,Lu(performance.now()-Cl>3e3)||(ol=setTimeout(i,4))};ol=setTimeout(i,4)}function Fu(i){if(i.extensions.has("KHR_parallel_shader_compile")||Pt)return Promise.resolve();let e=i.getContext(),t=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0);return t?(e.flush(),new Promise(n=>{let r=()=>{if(!Pt&&e.clientWaitSync(t,0,0)===e.TIMEOUT_EXPIRED){setTimeout(r,10);return}e.deleteSync(t),n()};setTimeout(r,10)})):Promise.resolve()}function Zp(){return Xn.size?new Promise(i=>Mu.push(i)).then(()=>new Promise(i=>setTimeout(i,0))):Promise.resolve()}function Om(i){for(let e=3;e<i.length;e+=4)if(i[e])return!1;return!0}var km="image/webp",Bm=.92;function UM(){self.onmessage=i=>{let e=i.data;try{let t=e.W,n=e.H,r=new ImageData(t,n);for(let a=0;a<n;a++)r.data.set(e.px.subarray((n-1-a)*t*4,(n-a)*t*4),a*t*4);let s=self.board||(self.board=new OffscreenCanvas(t,n));s.width!==t&&(s.width=t),s.height!==n&&(s.height=n),s.getContext("2d").putImageData(r,0,0),s.convertToBlob({type:e.type,quality:e.q}).then(a=>self.postMessage({id:e.id,blob:a}),()=>self.postMessage({id:e.id}))}catch{self.postMessage({id:e.id})}}}var fi=null,vl=new Map,OM=0;function kM(){if(fi!==null)return fi;try{if(typeof Worker>"u"||typeof OffscreenCanvas>"u")throw new Error("no worker");fi=new Worker(URL.createObjectURL(new Blob(["("+UM+")()"],{type:"text/javascript"}))),fi.onmessage=i=>{let e=vl.get(i.data&&i.data.id);e&&e(i.data)},fi.onerror=()=>{zm()}}catch{fi=!1}return fi}function zm(){if(fi)try{fi.terminate()}catch{}fi=!1,[...vl.values()].forEach(i=>i({}))}function Gm(i,e,t){let n=kM();return n?new Promise((r,s)=>{let a=++OM,o=setTimeout(()=>l({}),8e3);function l(c){clearTimeout(o),vl.delete(a),c.blob&&c.blob.size?r(c.blob):s(new Error("worker"))}vl.set(a,l),n.postMessage({id:a,px:i,W:e,H:t,type:km,q:Bm})}).catch(()=>(zm(),$p(i,e,t))):$p(i,e,t)}var Qp=null;function $p(i,e,t){let n=Qp||(Qp=document.createElement("canvas"));n.width!==e&&(n.width=e),n.height!==t&&(n.height=t);let r=n.getContext("2d",{willReadFrequently:!0}),s=r.createImageData(e,t);for(let a=0;a<t;a++)s.data.set(i.subarray((t-1-a)*e*4,(t-a)*e*4),a*e*4);return r.putImageData(s,0,0),new Promise((a,o)=>n.toBlob(l=>l&&l.size?a(l):o(new Error("picture")),km,Bm))}function ul(i){return!!(Dt.things&&Dt.things[i])}var cl=new Map;function Ws(i){if(!cl.has(i)){let e=Ga("o/"+i+".glb").then(t=>{let n=new Ct;if(n.add(t.scene),i.startsWith("p-")&&t.scene.traverse(a=>{!a.isMesh||a.userData.line||(a.material=ir(a.material),!a.material.transparent&&!pm(a.material)&&li(a))}),BM.test(i))return n;let r=new It().setFromObject(t.scene,!0),s=hm();return s.scale.set(Math.max(.03,(r.max.x-r.min.x)*1.3)/.75,Math.max(.02,(r.max.z-r.min.z)*1.3)/.48,1),s.position.y=5e-4,s.userData.aside=!0,n.add(s),n});cl.set(i,e),e.catch(()=>cl.delete(i))}return cl.get(i)}var BM=/^(b|lv|ui|pr|fx|box|rm|sh|pz|rn|ar)-/,dl={side:.35,top:.12,foot:.12};function zM(i,e={}){let t=Object.assign({w:100,h:120,dpr:ja(),turn:-18,low:.07},e),n="v"+Or+":o:"+i+":"+t.w+"x"+t.h+"@"+t.dpr+":"+t.turn+":"+t.low+(t.spin!=null?":s"+t.spin:"");return Xa(n,()=>GM(i,t),!!t.first,()=>Ws(i).catch(()=>{}),!!t.later)}async function GM(i,e){if(ui(),Pt)throw new Error("no graphics");let t=await Ws(i),n=new Ct;n.rotation.y=(e.spin!=null?e.spin:e.turn)*ht,n.add(t),await Mm(n,hi,!i.startsWith("p-")),pt.add(n),WM(hi,n,e),Al(hi,Math.round(e.h*e.dpr),hi.position.distanceTo(new It().setFromObject(n,!0).getCenter(In)),3e-4);let r=e.w,s=e.h;if(e.spin!=null){let o=Math.round(e.w*dl.side),l=Math.round(e.h*dl.top),c=Math.round(e.h*dl.foot);r=e.w+2*o,s=e.h+l+c,hi.setViewOffset(e.w,e.h,-o,-l,r,s),n.rotation.y=e.turn*ht,n.updateMatrixWorld(!0)}let a;try{a=Rl(n,hi,Math.round(r*e.dpr),Math.round(s*e.dpr))}finally{e.spin!=null&&hi.clearViewOffset()}return pt.remove(n),n.remove(t),a}function HM(i,e={}){let t=Object.assign({w:128,h:128,dpr:ja()},e),n="v"+Or+":e:"+i+":"+t.w+"x"+t.h+"@"+t.dpr+(t.fov?"f"+t.fov:"");return Xa(n,()=>VM(i,t),!1,()=>Ws(i).catch(()=>{}))}async function VM(i,e){if(ui(),Pt)throw new Error("no graphics");let t=await Ws(i),n=new Ct;n.add(t),await Mm(n,hi,!0),pt.add(n),n.updateMatrixWorld(!0);let r=new It().setFromObject(n,!0),s=new It;n.traverse(f=>{f.isMesh&&f.material&&f.material.opacity===0&&s.expandByObject(f,!0)});let a=s.isEmpty()?r:s,o=a.getCenter(new N),l=a.getSize(new N),c=hi;c.aspect=e.w/e.h,c.fov=e.fov||8;let h=Math.max(l.y,l.x/c.aspect)/2/Math.tan(c.fov*ht/2);c.position.set(o.x,o.y,o.z+h),c.lookAt(o),c.near=Math.max(.001,o.z+h-r.max.z-.01),c.far=o.z+h-r.min.z+1,c.updateProjectionMatrix(),c.updateMatrixWorld(!0);let u=Rl(n,c,Math.round(e.w*e.dpr),Math.round(e.h*e.dpr));return pt.remove(n),n.remove(t),u}var em=10*ht,In=new N;function WM(i,e,t){let n=Math.tan(i.fov*ht/2),r=t.w/t.h;e.updateMatrixWorld(!0);let s=new It().setFromObject(e,!0).getCenter(new N),a=new N(0,Math.sin(em),Math.cos(em));i.position.copy(s).addScaledVector(a,10),i.lookAt(s),i.updateMatrixWorld(!0);let o=i.matrixWorldInverse,l=1/0,c=-1/0,h=1/0,u=-1/0,f=-1/0;e.traverse(v=>{if(!v.isMesh||v.userData.aside)return;let S=v.geometry.getAttribute("position");for(let w=0;w<S.count;w++)In.fromBufferAttribute(S,w).applyMatrix4(v.matrixWorld).applyMatrix4(o),In.x<l&&(l=In.x),In.x>c&&(c=In.x),In.y<h&&(h=In.y),In.y>u&&(u=In.y),In.z>f&&(f=In.z)});let b=Math.max((u-h)/(2*n*(1-t.low-.04)),(c-l)/(2*n*r*(1-2*.05))),m=b+(f+10),d=(l+c)/2,M=h+(1-2*t.low)*b*n,y=new N(1,0,0).applyQuaternion(i.quaternion),x=new N(0,1,0).applyQuaternion(i.quaternion);i.position.copy(s).addScaledVector(a,m).addScaledVector(y,d).addScaledVector(x,M),i.aspect=r,i.near=Math.max(.001,b*.3),i.far=m*3+1,i.updateProjectionMatrix(),i.updateMatrixWorld(!0)}var ll=null;function Du(){return ll||(ll=new Promise(i=>{try{let e=indexedDB.open("seoulful-3d",1);e.onupgradeneeded=()=>e.result.createObjectStore("stills"),e.onsuccess=()=>{i(e.result),setTimeout(()=>XM(e.result),6e3)},e.onerror=()=>i(null)}catch{i(null)}}),ll)}function qM(i){return Du().then(e=>e&&new Promise(t=>{try{let n=e.transaction("stills").objectStore("stills").get(i);n.onsuccess=()=>{let r=n.result,s=r&&r.bytes?new Blob([r.bytes],{type:r.type||"image/png"}):null;s&&r.frame&&(s.frame=r.frame),t(s)},n.onerror=()=>t(null)}catch{t(null)}}))}function tm(i,e){Promise.all([Du(),new Response(e).arrayBuffer()]).then(([t,n])=>{if(t)try{t.transaction("stills","readwrite").objectStore("stills").put(e.frame?{bytes:n,type:e.type,frame:e.frame}:{bytes:n,type:e.type},i)}catch{}},()=>{})}function XM(i){try{let e=i.transaction("stills","readwrite").objectStore("stills"),t="v"+Or+":",n=e.openKeyCursor?e.openKeyCursor():e.openCursor();n.onsuccess=()=>{let r=n.result;r&&(String(r.key).indexOf(t)!==0&&e.delete(r.key),r.continue())}}catch{}}function hl(i){let e=0,t=0;for(let n=i;n;n=n.offsetParent)e+=n.offsetLeft,t+=n.offsetTop;return[e,t]}var nm=.06,jM=-6*ht;function Lr(i,e){for(let t=1;t<e.length;t++)if(i<=e[t][0]){let[n,r]=e[t-1],[s,a]=e[t],o=(i-n)/(s-n);return r+(a-r)*o*o*(3-2*o)}return e[e.length-1][1]}var Gs={1:[1.2,i=>({sx:Lr(i,[[0,1],[.3,1.12],[.6,.95],[1,1]]),sy:Lr(i,[[0,1],[.3,.9],[.6,1.08],[1,1]])})],2:[1.1,i=>({ry:2*Math.PI*Lr(i,[[0,0],[1,1]]),y:.14*Math.sin(Math.PI*i)})],3:[1,i=>({y:Lr(i,[[0,0],[.4,.36],[.7,0],[1,0]]),sx:Lr(i,[[0,1],[.4,1.05],[.7,1.08],[1,1]]),sy:Lr(i,[[0,1],[.4,1.05],[.7,.92],[1,1]])})],4:[1.4,i=>({rz:ht*Lr(i,[[0,0],[.2,-12],[.4,12],[.6,-10],[.8,10],[1,0]])})]};Gs[5]=[2.4,(i,e)=>e<1?Gs[3][1](e):Gs[4][1]((e-1)/1.4)];var Nt=null,KM=0;function Hm(i,e){let t=e-i.t0,n=i.move&&Mt[i.move];return n&&t>n.ms&&(i.loop?(i.t0=e,t=0,i.lap=(i.lap||0)+1,i.offAt=null):(i.move="",i.done&&i.done())),i.move?(i.loop?i.offAt=null:i.offAt==null&&(i.offAt=Math.min(t,n.ms)/n.ms),[t,{first:!i.lap,off:i.offAt}]):[e,null]}function YM(i,e,t={}){let n=ui();Nt&&Nt.stop();let r={n:++KM,el:i,fig:null,move:"",t0:0,loop:!!t.loop,turn:(t.turn!=null?t.turn:-12)*ht,turn0:(t.turn!=null?t.turn:-12)*ht,seen:!0,dpr:ja(),slow:0,frames:0,pet:null,petId:"",petEl:null,petParts:[],trick:0,trickT0:0,drawnAt:0,lap:0,offAt:0};Nt=r;let s=new Ct;pt.add(s);let a=new Ct;pt.add(a);let o=n.domElement;o.className="c3-live",r.reach=null;let l=()=>{let T=i.clientWidth||200,I=i.clientHeight||320,L=I/224,P=r.reach,D=Math.round(T*Pi.side),k=Math.round(I*Pi.top);if(!P)return{side:D,top:k,foot:0};let U=Math.max(Dr,2.5/L),z=Math.min(Math.max(U,2/L+fu),xM);return{side:Math.max(D,Math.ceil((Math.max(-P.l,P.r)+U+Dr)*L-T/2)),top:Math.max(k,Math.ceil((P.t+U+Dr)*L-I/2)),foot:(z-P.b)*L<=I/2?0:Math.ceil((U+fu-P.b)*L-I/2)}},c=!!t.drag,h=T=>{let I=r.reach;return I&&T.l>=I.l-Dr&&T.r<=I.r+Dr&&T.t<=I.t+Dr&&T.b>=I.b-fu?!1:(r.reach=fl(I?Object.assign({},I):{l:0,r:0,t:0,b:0},T),!0)};o.style.left=-l().side+"px",o.style.top=-l().top+"px",o.style.transition="none",o.style.opacity=t.fadeIn?"0":"",i.appendChild(o);let u=new Ve,f=()=>{if(!i.isConnected||!i.clientWidth){r.unlaid=!0;return}if(!r.fig)return;let T=r.unlaid;r.unlaid=!1;let I=i.clientWidth,L=i.clientHeight||320,{side:P,top:D,foot:k}=l();if(t.fit&&t.fit({side:P,top:D,foot:k}),Nt!==r)return;let U=-P,z=I+2*P,V=r.petEl&&r.petEl.isConnected&&r.petEl.offsetWidth&&(r.pet||r.petId&&ul(r.petId))?r.petEl:null;if(V){let oe=hl(V)[0]-hl(i)[0];U=Math.floor(Math.min(U,oe)),z=Math.ceil(Math.max(I+P,oe+V.offsetWidth))-U}let Y=L+D+k;n.getSize(u);let J=u.x!==z||u.y!==Y||n.getPixelRatio()!==r.dpr;J&&n.setDrawingBufferSize(z,Y,r.dpr),o.style.left!==U+"px"&&(o.style.left=U+"px"),o.style.top!==-D+"px"&&(o.style.top=-D+"px"),o.style.width!==z+"px"&&(o.style.width=z+"px"),o.style.height!==Y+"px"&&(o.style.height=Y+"px");let ce=t.view||{},he=(Ii.high-Ii.low)/L;if(Em(Fr,z,L,Object.assign({},ce,{x:(U+z/2-I/2)*he/(ce.zoom||1)})),Fr.setViewOffset(z,L,0,-D,z,Y),r.linePx=Math.round(L*r.dpr),V&&r.pet&&p(V,I,L,he),a.visible=!!(V&&r.pet),(J||T)&&r.fig&&Nt===r&&!Pt)return v(performance.now()),!0},p=(T,I,L,P)=>{let D=r.pet,k=D.userData.big,[U,z]=hl(i),[V,Y]=hl(T),J=T.offsetWidth,ce=T.offsetHeight,he=Y-z+ce*(1-nm),oe=Math.min(ce*(1-nm-.04)*P/k.y,J*.9*P/k.x);D.userData.at={x:(V-U+J/2-I/2)*P,y:Ii.low+(L-he)*P,z:.06,s:oe,h:k.y}};t.pet&&t.pet.id&&t.pet.el&&ul(t.pet.id)&&(r.petEl=t.pet.el,r.petId=t.pet.id),f(),n.setRenderTarget(null),n.clear();let g="IntersectionObserver"in window?new IntersectionObserver(T=>{r.seen=T[0].isIntersecting}):null;g&&g.observe(i);let b="ResizeObserver"in window?new ResizeObserver(f):null;b&&b.observe(i);let m=null,d=T=>{T.pointerType==="mouse"&&T.preventDefault(),m={x:T.clientX,t:r.turn}},M=T=>{m&&(r.turn=m.t+(T.clientX-m.x)*.012)},y=()=>{m=null};t.drag&&(i.addEventListener("pointerdown",d),window.addEventListener("pointermove",M),window.addEventListener("pointerup",y),window.addEventListener("pointercancel",y));let x=0,v=T=>{let I=r.fig,L=r.move&&Mt[r.move];if(L&&L.lie&&!m){let k=r.turn0-r.turn,U=1-Math.exp(-Math.min(200,Math.max(0,T-r.drawnAt))/130);r.turn+=(k-2*Math.PI*Math.round(k/(2*Math.PI)))*U}r.drawnAt=T,I.turn=r.turn;let[P,D]=Hm(r,T);if(I.at(r.move,P,D),r.move&&!r.lap&&!r.growing&&h(Cu(I,c))){r.growing=!0;let k=f();if(r.growing=!1,k)return;I.at(r.move,P,D)}r.pet&&S(T),Al(Fr,r.linePx||n.domElement.height),n.render(pt,Fr)},S=T=>{let I=r.pet,L=I.userData.at,P=I.children[0];if(!L){I.visible=!1;return}I.visible=!0;let D=(1-Math.cos(T/1e3*2*Math.PI/3.2))/2,k=.028*D,U=1,z=1+.02*D,V=0,Y=0;if(r.trick){let O=(T-r.trickT0)/1e3,[W,$]=Gs[r.trick];if(O>=W)r.trick=0;else{let re=$(O/W,O);k+=re.y||0,U*=re.sx||1,z*=re.sy||1,V+=re.rz||0,Y+=re.ry||0}}I.position.set(L.x,L.y,L.z),I.scale.setScalar(L.s),I.rotation.set(0,r.turn+jM,0),P.position.set(0,k*L.h,0),P.scale.set(U,z,U),P.rotation.set(0,Y,V);let J=T/1e3,ce=r.trick?1:0,he=J%4.6/4.6,oe=he<.92?1:he<.95?1-.9*(he-.92)/.03:.1+.9*(he-.95)/.05,ae=(1-Math.cos(J*2*Math.PI/3.4))/2,ve=ce?(1-Math.cos(J*2*Math.PI/.28))/2:0;for(let[O,W,$]of r.petParts)W==="blink"?O.scale.y=oe:W==="wag"?O.rotation.z=(ce?16:9)*ht*Math.sin(J*2*Math.PI/(ce?.45:1.1)):W==="ear"?O.rotation.z=-$*ht*(5*ae+10*ve):W==="wing"&&(O.rotation.z=$*ht*(8*ae+26*ve))},w=T=>{if(Nt!==r||!r.seen||document.hidden||!r.fig||Pt)return;let I=r.fig.turn!==r.turn;if(Xn.size&&!I){Lu(performance.now()-Cl>3e3);return}let L=!!r.move||m||!!r.trick||I;if(!L&&(T-x<30||T<_l))return;let P=T-x;if(x=T,r.frames++>20&&P>40&&L&&r.slow++,r.slow>30&&r.dpr>1){r.dpr=Math.max(1,r.dpr*.75),r.slow=0,f();return}v(T)};n.setAnimationLoop(w);let _=0,E=null,C=null;return r.ready=new Promise((T,I)=>{E=T,C=I}),r.ready.catch(()=>{}),r.set=T=>{let I=++_;return Tl(T).then(L=>(L.using=(L.using||0)+1,Vs(L.root,Fr,!1).then(()=>{if(L.using--,Nt!==r||I!==_){Li(L);return}let P=r.fig;s.clear(),s.add(L.root),r.fig=L,L.stageN!==r.n&&(L.stageN=r.n,L.stages=(L.stages||0)+1),L.blinks=!0,P&&P!==L&&Li(P);let D=Object.assign({},uu(L,"",r.turn0,c));[r.move,t.plan].forEach(k=>{k&&Mt[k]&&fl(D,uu(L,k,r.turn0,c))}),r.reach=r.reach?fl(D,r.reach):D,!f()&&!Pt&&v(performance.now()),o.style.opacity==="0"&&(o.style.transition="opacity .2s ease-out",o.style.opacity="1"),E(),t.ready&&t.ready()}))).catch(L=>{throw r.fig||C(L),L})},r.play=(T,I)=>{if(r.move=Mt[T]?T:"",r.move&&r.fig&&h(uu(r.fig,r.move,r.turn0,c))){let L=r.move;r.move="",f(),r.move=L}return r.loop=!!I,r.t0=performance.now(),r.lap=0,r.offAt=I?null:0,new Promise(L=>{r.done=L})},r.setPet=(T,I)=>{let L=r.petEl;return r.petEl=I||null,L&&L!==I&&t.petGone&&t.petGone(L),T===r.petId&&r.pet?(f(),I&&t.petShown&&t.petShown(I),Promise.resolve()):(r.petId=T||"",r.pet&&(a.remove(r.pet),r.pet=null,r.petParts=[],f()),!T||!I||!ul(T)?Promise.resolve():(b&&b.observe(I),Ws(T).then(P=>{if(Nt!==r||r.petId!==T)return;let D=P.clone(),k=[];D.traverse(z=>{let V=/^(blink|wag|ear|wing)(?:-([LR]))?$/.exec(z.name);V&&!(z.parent&&z.parent.name===z.name)&&k.push([z,V[1],V[2]==="L"?1:V[2]==="R"?-1:0])});let U=new It().setFromObject(D.children[0],!0);return D.userData.big={x:Math.max(.01,U.max.x-U.min.x),y:Math.max(.01,U.max.y-U.min.y)},D.visible=!1,Vs(D,Fr,!1).then(()=>{if(Nt!==r||r.petId!==T||r.pet)return;r.pet=D,r.petParts=k,a.add(D),f();let z=()=>{Nt===r&&r.pet===D&&r.petEl&&t.petShown&&t.petShown(r.petEl)};r.fig?(Pt||v(performance.now()),z()):r.ready.then(z,()=>{})})}).catch(()=>{})))},r.petPlay=T=>r.pet?(r.trick=Gs[T]?T:1,r.trickT0=performance.now(),!0):!1,r.rehost=T=>{T!==i&&(t.drag&&(i.removeEventListener("pointerdown",d),T.addEventListener("pointerdown",d)),g&&(g.unobserve(i),g.observe(T)),b&&(b.unobserve(i),b.observe(T)),i=T,r.el=T,T.appendChild(o),r.seen=!0,f(),r.fig&&Nt===r&&!Pt&&v(performance.now()))},r.stop=()=>{Nt===r&&(Nt=null,n.setAnimationLoop(null)),r.fig&&Tm(r.fig),g&&g.disconnect(),b&&b.disconnect(),i.removeEventListener("pointerdown",d),window.removeEventListener("pointermove",M),window.removeEventListener("pointerup",y),window.removeEventListener("pointercancel",y),pt.remove(s),pt.remove(a),o.parentNode===i&&i.removeChild(o),o.style.left="0px",o.style.top="0px",o.style.opacity="",o.style.transition="",r.petEl&&t.petGone&&t.petGone(r.petEl)},r.set(e).catch(()=>{}),t.pet&&r.setPet(t.pet.id,t.pet.el),t.move&&r.play(t.move,t.loop),r}function JM(){return Nt&&Nt.fig&&Nt.fig.stages||0}function ZM(){for(let[i,e]of[...gn])gn.delete(i),e.then(t=>{t.gone=!0,Li(t)},()=>{})}var wu=!0;function QM(i){i.stand&&(Object.keys(Ua).forEach(t=>delete Ua[t]),Object.assign(Ua,i.stand)),i.keep!=null&&(wu=i.keep),gn.clear(),Nr.clear();let e=Hs;Hs=null,e&&(e.gone=!0,Li(e))}var $M=Or,hn=new Map,e2=()=>hn.clear(),Ml=8,Va=()=>new Promise(i=>{let e=new MessageChannel;e.port1.onmessage=()=>{e.port1.close(),i()},e.port2.postMessage(0)}),tr=null,t2=0,Os=new Map;function mu(i){return{k:el(i.P,i.idx,i.c,i.lim,i.floor,i.low,i.step),P:i.P}}function n2(i,e,t,n,r,s,a){let o={P:i,idx:e,c:t,lim:n,floor:r,low:s,step:a};if(tr===null){tr=!1;try{if(typeof Worker=="function"&&typeof Blob=="function"&&typeof URL<"u"&&URL.createObjectURL){let l=new Worker(URL.createObjectURL(new Blob([Qf()],{type:"text/javascript"}))),c=()=>{tr===l&&(tr=!1);try{l.terminate()}catch{}Os.forEach(h=>h.ok(mu(h.j))),Os.clear()};l.onmessage=h=>{let u=Os.get(h.data&&h.data.id);u&&(Os.delete(h.data.id),u.ok({k:h.data.k,P:h.data.P}))},l.onerror=h=>{h&&h.preventDefault&&h.preventDefault(),c()},l.onmessageerror=c,tr=l}}catch{tr=!1}}return tr?new Promise(l=>{let c=++t2;Os.set(c,{ok:l,j:o});try{tr.postMessage({id:c,P:Float32Array.from(i),idx:e,c:t,lim:n,floor:r,low:s,step:a,R:Zf,B:2})}catch{Os.delete(c),l(mu(o))}}):Promise.resolve(mu(o))}async function Bs(i,e,t,n,r){let s=Vf(),a=Math.fround,o=new N,l=t,c=r||[];i&&i.traverse(f=>{f.isMesh&&!f.userData.line&&f.geometry&&f.geometry.attributes.position&&c.push([f.geometry,new Se().multiplyMatrices(e,f.matrixWorld)])});let h=performance.now(),u=0;for(let[f,p,g]of c){let b=f.attributes.position,m=f.index,d=new Float32Array(b.count*3);for(let v=0;v<b.count;v++)o.fromBufferAttribute(b,v).applyMatrix4(p),d[3*v]=o.x,d[3*v+1]=o.y,d[3*v+2]=o.z,(!g||g[v])&&$c(s,n,d[3*v],d[3*v+1],d[3*v+2],!0),(v&1023)===1023&&performance.now()-h>Ml&&(await Va(),h=performance.now());let M=m?m.count/3:b.count/3,y=(v,S)=>m?m.getX(v*3+S):v*3+S,x=(v,S)=>(d[v]-d[S])**2+(d[v+1]-d[S+1])**2+(d[v+2]-d[S+2])**2;for(let v=0;v<M;v++){let S=y(v,0)*3,w=y(v,1)*3,_=y(v,2)*3;if(g&&!(g[S/3]&&g[w/3]&&g[_/3]))continue;let E=x(S,w),C=x(w,_),T=x(_,S);C>=E&&C>=T?[S,w,_]=[w,_,S]:T>=E&&T>=C&&([S,w,_]=[_,S,w]);let I=Math.sqrt(Math.max(E,C,T));if(I<=t)continue;let L=d[w]-d[S],P=d[w+1]-d[S+1],D=d[w+2]-d[S+2],k=d[_]-d[S],U=d[_+1]-d[S+1],z=d[_+2]-d[S+2],V=d[_]-d[w],Y=d[_+1]-d[w+1],J=d[_+2]-d[w+2],ce=Math.hypot(P*z-D*U,D*k-L*z,L*U-P*k)/I,he=Math.max(1,Math.ceil(ce/l));for(let oe=0;oe<he;oe++){let ae=oe/he,ve=d[S]+k*ae,O=d[S+1]+U*ae,W=d[S+2]+z*ae,$=d[w]+V*ae-ve,re=d[w+1]+Y*ae-O,te=d[w+2]+J*ae-W,Ae=Math.max(1,Math.ceil(I*(1-ae)/l));for(let He=0;He<=Ae;He++)$c(s,n,a(ve+$*He/Ae),a(O+re*He/Ae),a(W+te*He/Ae),!1);u+=Ae+1}u>1024&&(u=0,performance.now()-h>Ml&&(await Va(),h=performance.now()))}}return await Va(),s}function gu(i,e,t,n){let r="skin|"+i.look.g,s=hn.get(r);if(s)return s;let a=[];for(let o of i.meshes){if(!o.isSkinnedMesh||o.userData.part&&o.userData.part!=="face")continue;let l=o.skeleton.bones.indexOf(e);if(l<0)continue;let c=o.geometry,h=c.attributes.skinIndex,u=c.attributes.skinWeight,f=new Uint8Array(h.count);for(let p=0;p<h.count;p++)for(let g=0;g<4;g++)h.getComponent(p,g)===l&&u.getComponent(p,g)>=.5&&(f[p]=1);a.push([c,new Se().multiplyMatrices(o.skeleton.boneInverses[l],o.bindMatrix),f])}return s=Bs(null,null,.004/t,n,a).then(o=>(hn.set(r,o),o)),hn.set(r,s),s}function im(i,e,t,n,r){let s=r?Hf(n):up(n),a=r?pp:dp,o=new Se().copy(e.matrixWorld).invert(),l=new Se,c=new Se,h=new N,u=[0,0,0],f=new Map;i.traverse(p=>{if(!p.isMesh||p.isSkinnedMesh||!p.geometry||!p.geometry.attributes.position)return;let g=p.geometry;if(f.has(g)){p.geometry=f.get(g),p.userData.bent=!0;return}l.multiplyMatrices(o,p.matrixWorld),c.copy(l).invert();let b=p.geometry.attributes.position,m=new Float32Array(b.count*3);for(let d=0;d<b.count;d++)h.fromBufferAttribute(b,d).applyMatrix4(l),a(s,t,h.x,h.y,h.z,u),h.set(u[0],u[1],u[2]).applyMatrix4(c),m[3*d]=h.x,m[3*d+1]=h.y,m[3*d+2]=h.z;p.geometry=p.geometry.clone(),p.geometry.setAttribute("position",new qe(m,3)),p.userData.bent=!0,p.geometry.computeBoundingBox(),p.geometry.computeBoundingSphere(),f.set(g,p.geometry)})}var i2={renderer:ui,figure:Tl,letGo:Li,keepLast:Tm,warm:Vs,kept:Xa,inTurn:Pu,readBack:Um,write:Gm,empty:Om,drain:Lu,drew:Il,thingOf:Ws,toon:ir,outline:li,OUTLINE:Eu,ramp:fm,roomLight:Ru,lookKey:Ur,PET_TRICKS:Gs,loader:Au,bytes:lm,store:Du,filesOf:Tu,get base(){return pl},get text(){return wl},get v(){return Or},get filesV(){return cm},lightSoon:ym,compiled:Fu,step:El,get losses(){return xl},get env(){return _m(),pt.environment},get lost(){return Pt},get reading(){return Xn.size},get readsAt(){return Cl},get live(){return Nt},set live(i){Nt=i}};var Uu={};ju(Uu,{AdditiveBlending:()=>ya,BackSide:()=>Ft,Box3:()=>It,BufferAttribute:()=>qe,BufferGeometry:()=>vt,CanvasTexture:()=>gr,Color:()=>Pe,DirectionalLight:()=>ni,DoubleSide:()=>Zt,FrontSide:()=>Tn,Group:()=>Ct,HemisphereLight:()=>xr,LinearFilter:()=>Et,LinearMipmapLinearFilter:()=>_n,Matrix3:()=>Ge,Matrix4:()=>Se,Mesh:()=>nt,MeshBasicMaterial:()=>Jt,MeshDepthMaterial:()=>ps,MeshStandardMaterial:()=>En,MultiplyBlending:()=>va,NeutralToneMapping:()=>Mr,NoToneMapping:()=>ln,PCFShadowMap:()=>yr,PerspectiveCamera:()=>At,PlaneGeometry:()=>Mi,Quaternion:()=>ut,Raycaster:()=>_a,RepeatWrapping:()=>Zn,RoundedBoxGeometry:()=>Pl,SRGBColorSpace:()=>_t,Scene:()=>yi,ShaderChunk:()=>Xe,ShaderMaterial:()=>cn,Vector2:()=>Ve,Vector3:()=>N,Vector4:()=>it,WebGLRenderTarget:()=>Xt});var Ka=new N;function Ln(i,e,t,n,r,s){let a=2*Math.PI*r/4,o=Math.max(s-2*r,0),l=Math.PI/4;Ka.copy(e),Ka[n]=0,Ka.normalize();let c=.5*a/(a+o),h=1-Ka.angleTo(i)/l;return Math.sign(Ka[t])===1?h*c:o/(a+o)+c+c*(1-h)}var Pl=class i extends An{constructor(e=1,t=1,n=1,r=2,s=.1){let a=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new N,c=new N,h=new N(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,g=u.length/6,b=new N,m=.5/a;for(let d=0,M=0;d<u.length;d+=3,M+=2)switch(l.fromArray(u,d),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[d+0]=h.x*Math.sign(l.x)+c.x*s,u[d+1]=h.y*Math.sign(l.y)+c.y*s,u[d+2]=h.z*Math.sign(l.z)+c.z*s,f[d+0]=c.x,f[d+1]=c.y,f[d+2]=c.z,Math.floor(d/g)){case 0:b.set(1,0,0),p[M+0]=Ln(b,c,"z","y",s,n),p[M+1]=1-Ln(b,c,"y","z",s,t);break;case 1:b.set(-1,0,0),p[M+0]=1-Ln(b,c,"z","y",s,n),p[M+1]=1-Ln(b,c,"y","z",s,t);break;case 2:b.set(0,1,0),p[M+0]=1-Ln(b,c,"x","z",s,e),p[M+1]=Ln(b,c,"z","x",s,n);break;case 3:b.set(0,-1,0),p[M+0]=1-Ln(b,c,"x","z",s,e),p[M+1]=1-Ln(b,c,"z","x",s,n);break;case 4:b.set(0,0,1),p[M+0]=1-Ln(b,c,"x","y",s,e),p[M+1]=1-Ln(b,c,"y","x",s,t);break;case 5:b.set(0,0,-1),p[M+0]=Ln(b,c,"x","y",s,e),p[M+1]=1-Ln(b,c,"y","x",s,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};globalThis.SEOUL3D={E:Nu,T3:Uu};export{zf as BACK,Sl as FACE_SHAPES,Wa as FACE_STYLES,bl as Figure,Mt as MOVES,i2 as R3,Fs as SNUG,dl as SPIN_PAD,Ds as TUCK,nr as VARIANTS,Je as baseOf,CM as bleed,TM as broken,AM as calm,ZM as crowd,yM as cutCount,HM as emblem,IM as face,el as fitTris,Qf as fitWorkerSource,_M as frameOf,Sv as has,ul as hasThing,FM as headV,SM as hold,Ur as lookKey,Av as manifest,Hm as moveClock,hM as ok,mM as rest,dv as setBase,YM as stage,JM as staged,pM as steps,RM as still,zM as thing,e2 as tuckDrop,QM as tune,$M as version,Am as whole};
