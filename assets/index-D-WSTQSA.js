var og=Object.defineProperty;var lg=(i,e,t)=>e in i?og(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var pe=(i,e,t)=>lg(i,typeof e!="symbol"?e+"":e,t);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Bd="attached",cg="detached";const Ot="srgb",$n="srgb-linear",fl="linear",xt="srgb";const kd="300 es";function ug(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function dg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ia(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function hg(){const i=Ia("canvas");return i.style.display="block",i}const Hd={};function pl(...i){const e="THREE."+i.shift();console.log(e,...i)}function Nf(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Fe(...i){i=Nf(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function We(...i){i=Nf(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function kr(...i){const e=i.join(" ");e in Hd||(Hd[e]=!0,Fe(...i))}function fg(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const pg={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3};class dr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Gd=1234567;const wa=Math.PI/180,Vr=180/Math.PI;function Xi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]+"-"+yn[e&255]+yn[e>>8&255]+"-"+yn[e>>16&15|64]+yn[e>>24&255]+"-"+yn[t&63|128]+yn[t>>8&255]+"-"+yn[t>>16&255]+yn[t>>24&255]+yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]).toLowerCase()}function st(i,e,t){return Math.max(e,Math.min(t,i))}function Nu(i,e){return(i%e+e)%e}function mg(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function gg(i,e,t){return i!==e?(t-i)/(e-i):0}function Aa(i,e,t){return(1-t)*i+t*e}function _g(i,e,t,n){return Aa(i,e,1-Math.exp(-t*n))}function xg(i,e=1){return e-Math.abs(Nu(i,e*2)-e)}function vg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Sg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function bg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function yg(i,e){return i+Math.random()*(e-i)}function Mg(i){return i*(.5-Math.random())}function Tg(i){i!==void 0&&(Gd=i);let e=Gd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Eg(i){return i*wa}function wg(i){return i*Vr}function Ag(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Rg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Uf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Cg(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),d=r((e-n)/2),h=a((e-n)/2),f=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*u,l*d,l*h,o*c);break;case"YZY":i.set(l*h,o*u,l*d,o*c);break;case"ZXZ":i.set(l*d,l*h,o*u,o*c);break;case"XZX":i.set(o*u,l*m,l*f,o*c);break;case"YXY":i.set(l*f,o*u,l*m,o*c);break;case"ZYZ":i.set(l*m,l*f,o*u,o*c);break;default:Fe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function zl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Uu(i,e){if(e.constructor===Float32Array)return i;const t=zl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Fu(i,e){if(e.constructor===Float32Array)return i;const t=zl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const hr={DEG2RAD:wa,RAD2DEG:Vr,generateUUID:Xi,clamp:st,euclideanModulo:Nu,mapLinear:mg,inverseLerp:gg,lerp:Aa,damp:_g,pingpong:xg,smoothstep:vg,smootherstep:Sg,randInt:bg,randFloat:yg,randFloatSpread:Mg,seededRandom:Tg,degToRad:Eg,radToDeg:wg,isPowerOfTwo:Ag,ceilPowerOfTwo:Rg,floorPowerOfTwo:Uf,setQuaternionFromProperEuler:Cg,normalize:Fu,denormalize:Uu},Md=class Md{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Md.prototype.isVector2=!0;let qe=Md;class Zn{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],h=r[a+0],f=r[a+1],m=r[a+2],v=r[a+3];if(d!==v||l!==h||c!==f||u!==m){let g=l*h+c*f+u*m+d*v;g<0&&(h=-h,f=-f,m=-m,v=-v,g=-g);let p=1-o;if(g<.9995){const x=Math.acos(g),E=Math.sin(x);p=Math.sin(p*x)/E,o=Math.sin(o*x)/E,l=l*p+h*o,c=c*p+f*o,u=u*p+m*o,d=d*p+v*o}else{l=l*p+h*o,c=c*p+f*o,u=u*p+m*o,d=d*p+v*o;const x=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=x,c*=x,u*=x,d*=x}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[a],h=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+u*d+l*f-c*h,e[t+1]=l*m+u*h+c*d-o*f,e[t+2]=c*m+u*f+o*h-l*d,e[t+3]=u*m-o*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),d=o(r/2),h=l(n/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d-h*f*m;break;case"YXZ":this._x=h*u*d+c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d+h*f*m;break;case"ZXY":this._x=h*u*d-c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d-h*f*m;break;case"ZYX":this._x=h*u*d-c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d+h*f*m;break;case"YZX":this._x=h*u*d+c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d-h*f*m;break;case"XZY":this._x=h*u*d-c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d+h*f*m;break;default:Fe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+o+d;if(h>0){const f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Td=class Td{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zd.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*u,this.y=n+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yc.copy(this).projectOnVector(e),this.sub(yc)}reflect(e){return this.sub(yc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Td.prototype.isVector3=!0;let D=Td;const yc=new D,zd=new Zn,Ed=class Ed{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],m=n[8],v=s[0],g=s[3],p=s[6],x=s[1],E=s[4],y=s[7],w=s[2],T=s[5],_=s[8];return r[0]=a*v+o*x+l*w,r[3]=a*g+o*E+l*T,r[6]=a*p+o*y+l*_,r[1]=c*v+u*x+d*w,r[4]=c*g+u*E+d*T,r[7]=c*p+u*y+d*_,r[2]=h*v+f*x+m*w,r[5]=h*g+f*E+m*T,r[8]=h*p+f*y+m*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*r,f=c*r-a*l,m=t*d+n*h+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return e[0]=d*v,e[1]=(s*c-u*n)*v,e[2]=(o*n-s*a)*v,e[3]=h*v,e[4]=(u*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return kr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Mc.makeScale(e,t)),this}rotate(e){return kr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Mc.makeRotation(-e)),this}translate(e,t){return kr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Mc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ed.prototype.isMatrix3=!0;let Ye=Ed;const Mc=new Ye,Vd=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wd=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lg(){const i={enabled:!0,workingColorSpace:$n,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===xt&&(s.r=rs(s.r),s.g=rs(s.g),s.b=rs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xt&&(s.r=Hr(s.r),s.g=Hr(s.g),s.b=Hr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===""?fl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[$n]:{primaries:e,whitePoint:n,transfer:fl,toXYZ:Vd,fromXYZ:Wd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ot},outputColorSpaceConfig:{drawingBufferColorSpace:Ot}},[Ot]:{primaries:e,whitePoint:n,transfer:xt,toXYZ:Vd,fromXYZ:Wd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ot}}}),i}const it=Lg();function rs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let xr;class Pg{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{xr===void 0&&(xr=Ia("canvas")),xr.width=e.width,xr.height=e.height;const s=xr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=xr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ia("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=rs(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(rs(t[n]/255)*255):t[n]=rs(t[n]);return{data:t,width:e.width,height:e.height}}else return Fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Dg=0;class Ou{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Dg++}),this.uuid=Xi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Tc(s[a].image)):r.push(Tc(s[a]))}else r=Tc(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Tc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Pg.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Fe("Texture: Unable to serialize Texture."),{})}let Ig=0;const Ec=new D;class Qt extends dr{constructor(e=Qt.DEFAULT_IMAGE,t=Qt.DEFAULT_MAPPING,n=1001,s=1001,r=1006,a=1008,o=1023,l=1009,c=Qt.DEFAULT_ANISOTROPY,u=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ig++}),this.uuid=Xi(),this.name="",this.source=new Ou(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ec).x}get height(){return this.source.getSize(Ec).y}get depth(){return this.source.getSize(Ec).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Fe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Fe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=300;Qt.DEFAULT_ANISOTROPY=1;const wd=class wd{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(c+1)/2,y=(f+1)/2,w=(p+1)/2,T=(u+h)/4,_=(d+v)/4,M=(m+g)/4;return E>y&&E>w?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=T/n,r=_/n):y>w?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=T/s,r=M/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=_/r,s=M/r),this.set(n,s,r,t),this}let x=Math.sqrt((g-m)*(g-m)+(d-v)*(d-v)+(h-u)*(h-u));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(d-v)/x,this.z=(h-u)/x,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};wd.prototype.isVector4=!0;let Tt=wd;class Ng extends dr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Qt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ou(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ui extends Ng{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Ff extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ug extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Gl=class Gl{constructor(e,t,n,s,r,a,o,l,c,u,d,h,f,m,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,d,h,f,m,v,g)}set(e,t,n,s,r,a,o,l,c,u,d,h,f,m,v,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Gl().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/vr.setFromMatrixColumn(e,0).length(),r=1/vr.setFromMatrixColumn(e,1).length(),a=1/vr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const h=a*u,f=a*d,m=o*u,v=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+m*c,t[5]=h-v*c,t[9]=-o*l,t[2]=v-h*c,t[6]=m+f*c,t[10]=a*l}else if(e.order==="YXZ"){const h=l*u,f=l*d,m=c*u,v=c*d;t[0]=h+v*o,t[4]=m*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=f*o-m,t[6]=v+h*o,t[10]=a*l}else if(e.order==="ZXY"){const h=l*u,f=l*d,m=c*u,v=c*d;t[0]=h-v*o,t[4]=-a*d,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*u,t[9]=v-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const h=a*u,f=a*d,m=o*u,v=o*d;t[0]=l*u,t[4]=m*c-f,t[8]=h*c+v,t[1]=l*d,t[5]=v*c+h,t[9]=f*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const h=a*l,f=a*c,m=o*l,v=o*c;t[0]=l*u,t[4]=v-h*d,t[8]=m*d+f,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*d+m,t[10]=h-v*d}else if(e.order==="XZY"){const h=a*l,f=a*c,m=o*l,v=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+v,t[5]=a*u,t[9]=f*d-m,t[2]=m*d-f,t[6]=o*u,t[10]=v*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Fg,e,Og)}lookAt(e,t,n){const s=this.elements;return Wn.subVectors(e,t),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),Ss.crossVectors(n,Wn),Ss.lengthSq()===0&&(Math.abs(n.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),Ss.crossVectors(n,Wn)),Ss.normalize(),mo.crossVectors(Wn,Ss),s[0]=Ss.x,s[4]=mo.x,s[8]=Wn.x,s[1]=Ss.y,s[5]=mo.y,s[9]=Wn.y,s[2]=Ss.z,s[6]=mo.z,s[10]=Wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],m=n[2],v=n[6],g=n[10],p=n[14],x=n[3],E=n[7],y=n[11],w=n[15],T=s[0],_=s[4],M=s[8],O=s[12],P=s[1],U=s[5],B=s[9],Y=s[13],N=s[2],X=s[6],te=s[10],W=s[14],le=s[3],$=s[7],ae=s[11],oe=s[15];return r[0]=a*T+o*P+l*N+c*le,r[4]=a*_+o*U+l*X+c*$,r[8]=a*M+o*B+l*te+c*ae,r[12]=a*O+o*Y+l*W+c*oe,r[1]=u*T+d*P+h*N+f*le,r[5]=u*_+d*U+h*X+f*$,r[9]=u*M+d*B+h*te+f*ae,r[13]=u*O+d*Y+h*W+f*oe,r[2]=m*T+v*P+g*N+p*le,r[6]=m*_+v*U+g*X+p*$,r[10]=m*M+v*B+g*te+p*ae,r[14]=m*O+v*Y+g*W+p*oe,r[3]=x*T+E*P+y*N+w*le,r[7]=x*_+E*U+y*X+w*$,r[11]=x*M+E*B+y*te+w*ae,r[15]=x*O+E*Y+y*W+w*oe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],m=e[3],v=e[7],g=e[11],p=e[15],x=l*f-c*h,E=o*f-c*d,y=o*h-l*d,w=a*f-c*u,T=a*h-l*u,_=a*d-o*u;return t*(v*x-g*E+p*y)-n*(m*x-g*w+p*T)+s*(m*E-v*w+p*_)-r*(m*y-v*T+g*_)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],m=e[12],v=e[13],g=e[14],p=e[15],x=t*o-n*a,E=t*l-s*a,y=t*c-r*a,w=n*l-s*o,T=n*c-r*o,_=s*c-r*l,M=u*v-d*m,O=u*g-h*m,P=u*p-f*m,U=d*g-h*v,B=d*p-f*v,Y=h*p-f*g,N=x*Y-E*B+y*U+w*P-T*O+_*M;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const X=1/N;return e[0]=(o*Y-l*B+c*U)*X,e[1]=(s*B-n*Y-r*U)*X,e[2]=(v*_-g*T+p*w)*X,e[3]=(h*T-d*_-f*w)*X,e[4]=(l*P-a*Y-c*O)*X,e[5]=(t*Y-s*P+r*O)*X,e[6]=(g*y-m*_-p*E)*X,e[7]=(u*_-h*y+f*E)*X,e[8]=(a*B-o*P+c*M)*X,e[9]=(n*P-t*B-r*M)*X,e[10]=(m*T-v*y+p*x)*X,e[11]=(d*y-u*T-f*x)*X,e[12]=(o*O-a*U-l*M)*X,e[13]=(t*U-n*O+s*M)*X,e[14]=(v*E-m*w-g*x)*X,e[15]=(u*w-d*E+h*x)*X,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,h=r*c,f=r*u,m=r*d,v=a*u,g=a*d,p=o*d,x=l*c,E=l*u,y=l*d,w=n.x,T=n.y,_=n.z;return s[0]=(1-(v+p))*w,s[1]=(f+y)*w,s[2]=(m-E)*w,s[3]=0,s[4]=(f-y)*T,s[5]=(1-(h+p))*T,s[6]=(g+x)*T,s[7]=0,s[8]=(m+E)*_,s[9]=(g-x)*_,s[10]=(1-(h+v))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=vr.set(s[0],s[1],s[2]).length();const o=vr.set(s[4],s[5],s[6]).length(),l=vr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),gi.copy(this);const c=1/a,u=1/o,d=1/l;return gi.elements[0]*=c,gi.elements[1]*=c,gi.elements[2]*=c,gi.elements[4]*=u,gi.elements[5]*=u,gi.elements[6]*=u,gi.elements[8]*=d,gi.elements[9]*=d,gi.elements[10]*=d,t.setFromRotationMatrix(gi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=2e3,l=!1){const c=this.elements,u=2*r/(t-e),d=2*r/(n-s),h=(t+e)/(t-e),f=(n+s)/(n-s);let m,v;if(l)m=r/(a-r),v=a*r/(a-r);else if(o===2e3)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===2001)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=2e3,l=!1){const c=this.elements,u=2/(t-e),d=2/(n-s),h=-(t+e)/(t-e),f=-(n+s)/(n-s);let m,v;if(l)m=1/(a-r),v=a/(a-r);else if(o===2e3)m=-2/(a-r),v=-(a+r)/(a-r);else if(o===2001)m=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Gl.prototype.isMatrix4=!0;let Xe=Gl;const vr=new D,gi=new Xe,Fg=new D(0,0,0),Og=new D(1,1,1),Ss=new D,mo=new D,Wn=new D,Xd=new Xe,qd=new Zn;class Ps{constructor(e=0,t=0,n=0,s=Ps.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-st(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(st(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Xd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qd.setFromEuler(this),this.setFromQuaternion(qd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ps.DEFAULT_ORDER="XYZ";class Bu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Bg=0;const Kd=new D,Sr=new Zn,Yi=new Xe,go=new D,ra=new D,kg=new D,Hg=new Zn,Yd=new D(1,0,0),$d=new D(0,1,0),Zd=new D(0,0,1),Jd={type:"added"},Gg={type:"removed"},br={type:"childadded",child:null},wc={type:"childremoved",child:null};class Lt extends dr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bg++}),this.uuid=Xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Lt.DEFAULT_UP.clone();const e=new D,t=new Ps,n=new Zn,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xe},normalMatrix:{value:new Ye}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=Lt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Sr.setFromAxisAngle(e,t),this.quaternion.multiply(Sr),this}rotateOnWorldAxis(e,t){return Sr.setFromAxisAngle(e,t),this.quaternion.premultiply(Sr),this}rotateX(e){return this.rotateOnAxis(Yd,e)}rotateY(e){return this.rotateOnAxis($d,e)}rotateZ(e){return this.rotateOnAxis(Zd,e)}translateOnAxis(e,t){return Kd.copy(e).applyQuaternion(this.quaternion),this.position.add(Kd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Yd,e)}translateY(e){return this.translateOnAxis($d,e)}translateZ(e){return this.translateOnAxis(Zd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?go.copy(e):go.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt(ra,go,this.up):Yi.lookAt(go,ra,this.up),this.quaternion.setFromRotationMatrix(Yi),s&&(Yi.extractRotation(s.matrixWorld),Sr.setFromRotationMatrix(Yi),this.quaternion.premultiply(Sr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(We("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Jd),br.child=e,this.dispatchEvent(br),br.child=null):We("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gg),wc.child=e,this.dispatchEvent(wc),wc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Jd),br.child=e,this.dispatchEvent(br),br.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,e,kg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,Hg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Lt.DEFAULT_UP=new D(0,1,0);Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class li extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const zg={type:"move"};class Ac{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new li,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new li,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new li,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const v of e.hand.values()){const g=t.getJointPose(v,n),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&h>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(zg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new li;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Of={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bs={h:0,s:0,l:0},_o={h:0,s:0,l:0};function Rc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Oe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=it.workingColorSpace){if(e=Nu(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Rc(a,r,e+1/3),this.g=Rc(a,r,e),this.b=Rc(a,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,t=Ot){function n(r){r!==void 0&&parseFloat(r)<1&&Fe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Fe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Fe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ot){const n=Of[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Fe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=rs(e.r),this.g=rs(e.g),this.b=rs(e.b),this}copyLinearToSRGB(e){return this.r=Hr(e.r),this.g=Hr(e.g),this.b=Hr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ot){return it.workingToColorSpace(Mn.copy(this),e),Math.round(st(Mn.r*255,0,255))*65536+Math.round(st(Mn.g*255,0,255))*256+Math.round(st(Mn.b*255,0,255))}getHexString(e=Ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(Mn.copy(this),t);const n=Mn.r,s=Mn.g,r=Mn.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(Mn.copy(this),t),e.r=Mn.r,e.g=Mn.g,e.b=Mn.b,e}getStyle(e=Ot){it.workingToColorSpace(Mn.copy(this),e);const t=Mn.r,n=Mn.g,s=Mn.b;return e!==Ot?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(bs),this.setHSL(bs.h+e,bs.s+t,bs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(bs),e.getHSL(_o);const n=Aa(bs.h,_o.h,t),s=Aa(bs.s,_o.s,t),r=Aa(bs.l,_o.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Mn=new Oe;Oe.NAMES=Of;class Bf extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ps,this.environmentIntensity=1,this.environmentRotation=new Ps,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const _i=new D,$i=new D,Cc=new D,Zi=new D,yr=new D,Mr=new D,Qd=new D,Lc=new D,Pc=new D,Dc=new D,Ic=new Tt,Nc=new Tt,Uc=new Tt;class ri{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),_i.subVectors(e,t),s.cross(_i);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){_i.subVectors(s,t),$i.subVectors(n,t),Cc.subVectors(e,t);const a=_i.dot(_i),o=_i.dot($i),l=_i.dot(Cc),c=$i.dot($i),u=$i.dot(Cc),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const h=1/d,f=(c*l-o*u)*h,m=(a*u-o*l)*h;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Zi)===null?!1:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zi.x),l.addScaledVector(a,Zi.y),l.addScaledVector(o,Zi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ic.setScalar(0),Nc.setScalar(0),Uc.setScalar(0),Ic.fromBufferAttribute(e,t),Nc.fromBufferAttribute(e,n),Uc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ic,r.x),a.addScaledVector(Nc,r.y),a.addScaledVector(Uc,r.z),a}static isFrontFacing(e,t,n,s){return _i.subVectors(n,t),$i.subVectors(e,t),_i.cross($i).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),_i.cross($i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ri.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ri.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return ri.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return ri.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ri.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;yr.subVectors(s,n),Mr.subVectors(r,n),Lc.subVectors(e,n);const l=yr.dot(Lc),c=Mr.dot(Lc);if(l<=0&&c<=0)return t.copy(n);Pc.subVectors(e,s);const u=yr.dot(Pc),d=Mr.dot(Pc);if(u>=0&&d<=u)return t.copy(s);const h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(yr,a);Dc.subVectors(e,r);const f=yr.dot(Dc),m=Mr.dot(Dc);if(m>=0&&f<=m)return t.copy(r);const v=f*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(Mr,o);const g=u*m-f*d;if(g<=0&&d-u>=0&&f-m>=0)return Qd.subVectors(r,s),o=(d-u)/(d-u+(f-m)),t.copy(s).addScaledVector(Qd,o);const p=1/(g+v+h);return a=v*p,o=h*p,t.copy(n).addScaledVector(yr,a).addScaledVector(Mr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ei{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(xi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(xi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=xi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,xi):xi.fromBufferAttribute(r,a),xi.applyMatrix4(e.matrixWorld),this.expandByPoint(xi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xo.copy(n.boundingBox)),xo.applyMatrix4(e.matrixWorld),this.union(xo)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xi),xi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(aa),vo.subVectors(this.max,aa),Tr.subVectors(e.a,aa),Er.subVectors(e.b,aa),wr.subVectors(e.c,aa),ys.subVectors(Er,Tr),Ms.subVectors(wr,Er),Xs.subVectors(Tr,wr);let t=[0,-ys.z,ys.y,0,-Ms.z,Ms.y,0,-Xs.z,Xs.y,ys.z,0,-ys.x,Ms.z,0,-Ms.x,Xs.z,0,-Xs.x,-ys.y,ys.x,0,-Ms.y,Ms.x,0,-Xs.y,Xs.x,0];return!Fc(t,Tr,Er,wr,vo)||(t=[1,0,0,0,1,0,0,0,1],!Fc(t,Tr,Er,wr,vo))?!1:(So.crossVectors(ys,Ms),t=[So.x,So.y,So.z],Fc(t,Tr,Er,wr,vo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ji=[new D,new D,new D,new D,new D,new D,new D,new D],xi=new D,xo=new Ei,Tr=new D,Er=new D,wr=new D,ys=new D,Ms=new D,Xs=new D,aa=new D,vo=new D,So=new D,qs=new D;function Fc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){qs.fromArray(i,r);const o=s.x*Math.abs(qs.x)+s.y*Math.abs(qs.y)+s.z*Math.abs(qs.z),l=e.dot(qs),c=t.dot(qs),u=n.dot(qs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Kt=new D,bo=new qe;let Vg=0;class Kn extends dr{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?zl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)bo.fromBufferAttribute(this,t),bo.applyMatrix3(e),this.setXY(t,bo.x,bo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Uu(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Fu(e,this.array)}}class kf extends Kn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Hf extends Kn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Bt extends Kn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const Wg=new Ei,oa=new D,Oc=new D;class qi{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Wg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;oa.subVectors(e,this.center);const t=oa.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(oa,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Oc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(oa.copy(e.center).add(Oc)),this.expandByPoint(oa.copy(e.center).sub(Oc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Xg=0;const ti=new Xe,Bc=new Lt,Ar=new D,Xn=new Ei,la=new Ei,an=new D;class jt extends dr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xg++}),this.uuid=Xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ug(e)?Hf:kf)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ye().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ti.makeRotationFromQuaternion(e),this.applyMatrix4(ti),this}rotateX(e){return ti.makeRotationX(e),this.applyMatrix4(ti),this}rotateY(e){return ti.makeRotationY(e),this.applyMatrix4(ti),this}rotateZ(e){return ti.makeRotationZ(e),this.applyMatrix4(ti),this}translate(e,t,n){return ti.makeTranslation(e,t,n),this.applyMatrix4(ti),this}scale(e,t,n){return ti.makeScale(e,t,n),this.applyMatrix4(ti),this}lookAt(e){return Bc.lookAt(e),Bc.updateMatrix(),this.applyMatrix4(Bc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ar).negate(),this.translate(Ar.x,Ar.y,Ar.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Bt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Xn.setFromBufferAttribute(r),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&We('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const n=this.boundingSphere.center;if(Xn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];la.setFromBufferAttribute(o),this.morphTargetsRelative?(an.addVectors(Xn.min,la.min),Xn.expandByPoint(an),an.addVectors(Xn.max,la.max),Xn.expandByPoint(an)):(Xn.expandByPoint(la.min),Xn.expandByPoint(la.max))}Xn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)an.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(an));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)an.fromBufferAttribute(o,c),l&&(Ar.fromBufferAttribute(e,c),an.add(Ar)),s=Math.max(s,n.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&We('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){We("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Kn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let O=0;O<n.count;O++)o[O]=new D,l[O]=new D;const u=new D,d=new D,h=new D,f=new qe,m=new qe,v=new qe,g=new D,p=new D;function x(O,P,U){c[O]=c[P]=c[U]=1,u.fromBufferAttribute(n,O),d.fromBufferAttribute(n,P),h.fromBufferAttribute(n,U),f.fromBufferAttribute(r,O),m.fromBufferAttribute(r,P),v.fromBufferAttribute(r,U),d.sub(u),h.sub(u),m.sub(f),v.sub(f);const B=1/(m.x*v.y-v.x*m.y);isFinite(B)&&(g.copy(d).multiplyScalar(v.y).addScaledVector(h,-m.y).multiplyScalar(B),p.copy(h).multiplyScalar(m.x).addScaledVector(d,-v.x).multiplyScalar(B),o[O].add(g),o[P].add(g),o[U].add(g),l[O].add(p),l[P].add(p),l[U].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let O=0,P=E.length;O<P;++O){const U=E[O],B=U.start,Y=U.count;for(let N=B,X=B+Y;N<X;N+=3)x(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const y=new D,w=new D,T=new D,_=new D;function M(O){T.fromBufferAttribute(s,O),_.copy(T);const P=o[O];y.copy(P),y.sub(T.multiplyScalar(T.dot(P))).normalize(),w.crossVectors(_,P);const B=w.dot(l[O])<0?-1:1;a.setXYZW(O,y.x,y.y,y.z,B)}for(let O=0,P=n.count;O<P;++O)c[O]&&M(O);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Kn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);const s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,u=new D,d=new D;if(e)for(let h=0,f=e.count;h<f;h+=3){const m=e.getX(h+0),v=e.getX(h+1),g=e.getX(h+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,g),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)an.fromBufferAttribute(e,t),an.normalize(),e.setXYZ(t,an.x,an.y,an.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u);let f=0,m=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*u;for(let p=0;p<u;p++)h[m++]=c[f++]}return new Kn(h,u,d)}if(this.index===null)return Fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new jt,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){const h=c[u],f=e(h,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){const f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Gf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=Xi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=jd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=jd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function jd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Xi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const An=new D;class Na{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?zl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)An.fromBufferAttribute(this,t),An.applyMatrix4(e),this.setXYZ(t,An.x,An.y,An.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.applyNormalMatrix(e),this.setXYZ(t,An.x,An.y,An.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.transformDirection(e),this.setXYZ(t,An.x,An.y,An.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){pl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Kn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Na(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){pl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Uu(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Fu(e,this.data.array)}}const kc=new D,qg=new D,Kg=new Ye;class ws{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=kc.subVectors(n,t).cross(qg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(kc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Kg.getNormalMatrix(e),s=this.coplanarPoint(kc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Yg=0;class bi extends dr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yg++}),this.uuid=Xi(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Fe(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Fe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Oe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ws().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new qe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new qe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class zf extends bi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Rr;const ca=new D,Cr=new D,Lr=new D,Pr=new qe,ua=new qe,Vf=new Xe,yo=new D,da=new D,Mo=new D,eh=new qe,Hc=new qe,th=new qe;class $g extends Lt{constructor(e=new zf){if(super(),this.isSprite=!0,this.type="Sprite",Rr===void 0){Rr=new jt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Gf(t,5);Rr.setIndex([0,1,2,0,2,3]),Rr.setAttribute("position",new Na(n,3,0,!1)),Rr.setAttribute("uv",new Na(n,2,3,!1))}this.geometry=Rr,this.material=e,this.center=new qe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&We('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Cr.setFromMatrixScale(this.matrixWorld),Vf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Lr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Cr.multiplyScalar(-Lr.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;To(yo.set(-.5,-.5,0),Lr,a,Cr,s,r),To(da.set(.5,-.5,0),Lr,a,Cr,s,r),To(Mo.set(.5,.5,0),Lr,a,Cr,s,r),eh.set(0,0),Hc.set(1,0),th.set(1,1);let o=e.ray.intersectTriangle(yo,da,Mo,!1,ca);if(o===null&&(To(da.set(-.5,.5,0),Lr,a,Cr,s,r),Hc.set(0,1),o=e.ray.intersectTriangle(yo,Mo,da,!1,ca),o===null))return;const l=e.ray.origin.distanceTo(ca);l<e.near||l>e.far||t.push({distance:l,point:ca.clone(),uv:ri.getInterpolation(ca,yo,da,Mo,eh,Hc,th,new qe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function To(i,e,t,n,s,r){Pr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ua.x=r*Pr.x-s*Pr.y,ua.y=s*Pr.x+r*Pr.y):ua.copy(Pr),i.copy(e),i.x+=ua.x,i.y+=ua.y,i.applyMatrix4(Vf)}const Qi=new D,Gc=new D,Eo=new D,wo=new D;class Qa{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qi.copy(this.origin).addScaledVector(this.direction,t),Qi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Gc.copy(e).add(t).multiplyScalar(.5),Eo.copy(t).sub(e).normalize(),wo.copy(this.origin).sub(Gc);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Eo),o=wo.dot(this.direction),l=-wo.dot(Eo),c=wo.lengthSq(),u=Math.abs(1-a*a);let d,h,f,m;if(u>0)if(d=a*l-o,h=a*o-l,m=r*u,d>=0)if(h>=-m)if(h<=m){const v=1/u;d*=v,h*=v,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-m?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=m?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Gc).addScaledVector(Eo,h),f}intersectSphere(e,t){if(e.radius<0)return null;Qi.subVectors(e.center,this.origin);const n=Qi.dot(this.direction),s=Qi.dot(Qi)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Qi)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=e.x-a.x,h=e.y-a.y,f=e.z-a.z,m=t.x-a.x,v=t.y-a.y,g=t.z-a.z,p=n.x-a.x,x=n.y-a.y,E=n.z-a.z,y=Math.abs(l),w=Math.abs(c),T=Math.abs(u);let _,M,O,P,U,B,Y,N,X,te,W,le;if(y>=w&&y>=T?(O=l,B=d,X=m,le=p,l>=0?(_=c,M=u,P=h,U=f,Y=v,N=g,te=x,W=E):(_=u,M=c,P=f,U=h,Y=g,N=v,te=E,W=x)):w>=T?(O=c,B=h,X=v,le=x,c>=0?(_=u,M=l,P=f,U=d,Y=g,N=m,te=E,W=p):(_=l,M=u,P=d,U=f,Y=m,N=g,te=p,W=E)):(O=u,B=f,X=g,le=E,u>=0?(_=l,M=c,P=d,U=h,Y=m,N=v,te=p,W=x):(_=c,M=l,P=h,U=d,Y=v,N=m,te=x,W=p)),O===0)return null;const $=_/O,ae=M/O,oe=1/O,De=P-$*B,de=U-ae*B,k=Y-$*X,ne=N-ae*X,he=te-$*le,Te=W-ae*le,Se=he*ne-Te*k,ke=De*Te-de*he,Et=k*de-ne*De;if(s){if(Se<0||ke<0||Et<0)return null}else if((Se<0||ke<0||Et<0)&&(Se>0||ke>0||Et>0))return null;const Ge=Se+ke+Et;if(Ge===0)return null;const dt=oe*(Se*B+ke*X+Et*le);return(Ge>0?dt<0:dt>0)?null:this.at(dt/Ge,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Vt extends bi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ps,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const nh=new Xe,Ks=new Qa,Ao=new qi,ih=new D,Ro=new D,Co=new D,Lo=new D,zc=new D,Po=new D,sh=new D,Do=new D;class ut extends Lt{constructor(e=new jt,t=new Vt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Po.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=o[l],d=r[l];u!==0&&(zc.fromBufferAttribute(d,e),a?Po.addScaledVector(zc,u):Po.addScaledVector(zc.sub(t),u))}t.add(Po)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ao.copy(n.boundingSphere),Ao.applyMatrix4(r),Ks.copy(e.ray).recast(e.near),!(Ao.containsPoint(Ks.origin)===!1&&(Ks.intersectSphere(Ao,ih)===null||Ks.origin.distanceToSquared(ih)>(e.far-e.near)**2))&&(nh.copy(r).invert(),Ks.copy(e.ray).applyMatrix4(nh),!(n.boundingBox!==null&&Ks.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ks)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=h.length;m<v;m++){const g=h[m],p=a[g.materialIndex],x=Math.max(g.start,f.start),E=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let y=x,w=E;y<w;y+=3){const T=o.getX(y),_=o.getX(y+1),M=o.getX(y+2);s=Io(this,p,e,n,c,u,d,T,_,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const m=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){const x=o.getX(g),E=o.getX(g+1),y=o.getX(g+2);s=Io(this,a,e,n,c,u,d,x,E,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=h.length;m<v;m++){const g=h[m],p=a[g.materialIndex],x=Math.max(g.start,f.start),E=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=x,w=E;y<w;y+=3){const T=y,_=y+1,M=y+2;s=Io(this,p,e,n,c,u,d,T,_,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const m=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){const x=g,E=g+1,y=g+2;s=Io(this,a,e,n,c,u,d,x,E,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function Zg(i,e,t,n,s,r,a,o){let l;if(e.side===1?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===0,o),l===null)return null;Do.copy(o),Do.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Do);return c<t.near||c>t.far?null:{distance:c,point:Do.clone(),object:i}}function Io(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Ro),i.getVertexPosition(l,Co),i.getVertexPosition(c,Lo);const u=Zg(i,e,t,n,Ro,Co,Lo,sh);if(u){const d=new D;ri.getBarycoord(sh,Ro,Co,Lo,d),s&&(u.uv=ri.getInterpolatedAttribute(s,o,l,c,d,new qe)),r&&(u.uv1=ri.getInterpolatedAttribute(r,o,l,c,d,new qe)),a&&(u.normal=ri.getInterpolatedAttribute(a,o,l,c,d,new D),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new D,materialIndex:0};ri.getNormal(Ro,Co,Lo,h.normal),u.face=h,u.barycoord=d}return u}const ha=new Tt,rh=new Tt,ah=new Tt,Jg=new Tt,oh=new Xe,No=new D,Vc=new qi,lh=new Xe,Wc=new Qa;class Qg extends ut{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Bd,this.bindMatrix=new Xe,this.bindMatrixInverse=new Xe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ei),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,No),this.boundingBox.expandByPoint(No)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new qi),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,No),this.boundingSphere.expandByPoint(No)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vc.copy(this.boundingSphere),Vc.applyMatrix4(s),e.ray.intersectsSphere(Vc)!==!1&&(lh.copy(s).invert(),Wc.copy(e.ray).applyMatrix4(lh),!(this.boundingBox!==null&&Wc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Wc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Tt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Bd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===cg?this.bindMatrixInverse.copy(this.bindMatrix).invert():Fe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;rh.fromBufferAttribute(s.attributes.skinIndex,e),ah.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(ha.copy(t),t.set(0,0,0,0)):(ha.set(t.x,t.y,t.z,1),t.set(0,0,0)),ha.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const a=ah.getComponent(r);if(a!==0){const o=rh.getComponent(r);oh.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Jg.copy(ha).applyMatrix4(oh),a)}}return t.isVector4&&(t.w=ha.w),t.applyMatrix4(this.bindMatrixInverse)}}class Wf extends Lt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class ku extends Qt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=1003,u=1003,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ch=new Xe,jg=new Xe;class Hu{constructor(e=[],t=[]){this.uuid=Xi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Fe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Xe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Xe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:jg;ch.multiplyMatrices(o,t[r]),ch.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Hu(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new ku(t,e,e,1023,1015);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let a=t[r];a===void 0&&(Fe("Skeleton: No bone found with UUID:",r),a=new Wf),this.bones.push(a),this.boneInverses.push(new Xe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const a=t[s];e.bones.push(a.uuid);const o=n[s];e.boneInverses.push(o.toArray())}return e}}class ml extends Kn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Dr=new Xe,uh=new Xe,Uo=[],dh=new Ei,e0=new Xe,fa=new ut,pa=new qi;class Gu extends ut{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ml(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,e0)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ei),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Dr),dh.copy(e.boundingBox).applyMatrix4(Dr),this.boundingBox.union(dh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new qi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Dr),pa.copy(e.boundingSphere).applyMatrix4(Dr),this.boundingSphere.union(pa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(fa.geometry=this.geometry,fa.material=this.material,fa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pa.copy(this.boundingSphere),pa.applyMatrix4(n),e.ray.intersectsSphere(pa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Dr),uh.multiplyMatrices(n,Dr),fa.matrixWorld=uh,fa.raycast(e,Uo);for(let a=0,o=Uo.length;a<o;a++){const l=Uo[a];l.instanceId=r,l.object=this,t.push(l)}Uo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ml(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ku(new Float32Array(s*this.count),s,this.count,1028,1015));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ys=new qi,t0=new qe(.5,.5),Fo=new D;class Ua{constructor(e=new ws,t=new ws,n=new ws,s=new ws,r=new ws,a=new ws){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],m=r[8],v=r[9],g=r[10],p=r[11],x=r[12],E=r[13],y=r[14],w=r[15];if(s[0].setComponents(c-a,f-u,p-m,w-x).normalize(),s[1].setComponents(c+a,f+u,p+m,w+x).normalize(),s[2].setComponents(c+o,f+d,p+v,w+E).normalize(),s[3].setComponents(c-o,f-d,p-v,w-E).normalize(),n)s[4].setComponents(l,h,g,y).normalize(),s[5].setComponents(c-l,f-h,p-g,w-y).normalize();else if(s[4].setComponents(c-l,f-h,p-g,w-y).normalize(),t===2e3)s[5].setComponents(c+l,f+h,p+g,w+y).normalize();else if(t===2001)s[5].setComponents(l,h,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ys.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ys.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ys)}intersectsSprite(e){Ys.center.set(0,0,0);const t=t0.distanceTo(e.center);return Ys.radius=.7071067811865476+t,Ys.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ys)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Fo.x=s.normal.x>0?e.max.x:e.min.x,Fo.y=s.normal.y>0?e.max.y:e.min.y,Fo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Fo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const hh=new Xe;class zu{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];hh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ua),n[s].setFromProjectionMatrix(hh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ua),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new zu().copy(this)}}class gl extends bi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const _l=new D,xl=new D,fh=new Xe,ma=new Qa,Oo=new qi,Xc=new D,ph=new D;class Fa extends Lt{constructor(e=new jt,t=new gl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)_l.fromBufferAttribute(t,s-1),xl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=_l.distanceTo(xl);e.setAttribute("lineDistance",new Bt(n,1))}else Fe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oo.copy(n.boundingSphere),Oo.applyMatrix4(s),Oo.radius+=r,e.ray.intersectsSphere(Oo)===!1)return;fh.copy(s).invert(),ma.copy(e.ray).applyMatrix4(fh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){const f=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let v=f,g=m-1;v<g;v+=c){const p=u.getX(v),x=u.getX(v+1),E=Bo(this,e,ma,l,p,x,v);E&&t.push(E)}if(this.isLineLoop){const v=u.getX(m-1),g=u.getX(f),p=Bo(this,e,ma,l,v,g,m-1);p&&t.push(p)}}else{const f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let v=f,g=m-1;v<g;v+=c){const p=Bo(this,e,ma,l,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){const v=Bo(this,e,ma,l,m-1,f,m-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Bo(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(_l.fromBufferAttribute(o,s),xl.fromBufferAttribute(o,r),t.distanceSqToSegment(_l,xl,Xc,ph)>n)return;Xc.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Xc);if(!(c<e.near||c>e.far))return{distance:c,point:ph.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const mh=new D,gh=new D;class n0 extends Fa{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)mh.fromBufferAttribute(t,s),gh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+mh.distanceTo(gh);e.setAttribute("lineDistance",new Bt(n,1))}else Fe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class i0 extends Fa{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Xf extends bi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const _h=new Xe,ru=new Qa,ko=new qi,Ho=new D;class s0 extends Lt{constructor(e=new jt,t=new Xf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ko.copy(n.boundingSphere),ko.applyMatrix4(s),ko.radius+=r,e.ray.intersectsSphere(ko)===!1)return;_h.copy(s).invert(),ru.copy(e.ray).applyMatrix4(_h);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){const h=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=h,v=f;m<v;m++){const g=c.getX(m);Ho.fromBufferAttribute(d,g),xh(Ho,g,l,s,e,t,this)}}else{const h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let m=h,v=f;m<v;m++)Ho.fromBufferAttribute(d,m),xh(Ho,m,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function xh(i,e,t,n,s,r,a){const o=ru.distanceSqToPoint(i);if(o<t){const l=new D;ru.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class qf extends Qt{constructor(e=[],t=301,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class fr extends Qt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Wr extends Qt{constructor(e,t,n=1014,s,r,a,o=1003,l=1003,c,u=1026,d=1){if(u!==1026&&u!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:d};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ou(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Kf extends Wr{constructor(e,t=1014,n=301,s,r,a=1003,o=1003,l,c=1026){const u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Yf extends Qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Cn extends jt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],d=[];let h=0,f=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(u,3)),this.setAttribute("uv",new Bt(d,2));function m(v,g,p,x,E,y,w,T,_,M,O){const P=y/_,U=w/M,B=y/2,Y=w/2,N=T/2,X=_+1,te=M+1;let W=0,le=0;const $=new D;for(let ae=0;ae<te;ae++){const oe=ae*U-Y;for(let De=0;De<X;De++){const de=De*P-B;$[v]=de*x,$[g]=oe*E,$[p]=N,c.push($.x,$.y,$.z),$[v]=0,$[g]=0,$[p]=T>0?1:-1,u.push($.x,$.y,$.z),d.push(De/_),d.push(1-ae/M),W+=1}}for(let ae=0;ae<M;ae++)for(let oe=0;oe<_;oe++){const De=h+oe+X*ae,de=h+oe+X*(ae+1),k=h+(oe+1)+X*(ae+1),ne=h+(oe+1)+X*ae;l.push(De,de,ne),l.push(de,k,ne),le+=6}o.addGroup(f,le,O),f+=le,h+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class vl extends jt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new D,u=new qe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){const f=n+d/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Bt(a,3)),this.setAttribute("normal",new Bt(o,3)),this.setAttribute("uv",new Bt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vl(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class on extends jt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],d=[],h=[],f=[];let m=0;const v=[],g=n/2;let p=0;x(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new Bt(d,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(f,2));function x(){const y=new D,w=new D;let T=0;const _=(t-e)/n;for(let M=0;M<=r;M++){const O=[],P=M/r,U=P*(t-e)+e;for(let B=0;B<=s;B++){const Y=B/s,N=Y*l+o,X=Math.sin(N),te=Math.cos(N);w.x=U*X,w.y=-P*n+g,w.z=U*te,d.push(w.x,w.y,w.z),y.set(X,_,te).normalize(),h.push(y.x,y.y,y.z),f.push(Y,1-P),O.push(m++)}v.push(O)}for(let M=0;M<s;M++)for(let O=0;O<r;O++){const P=v[O][M],U=v[O+1][M],B=v[O+1][M+1],Y=v[O][M+1];(e>0||O!==0)&&(u.push(P,U,Y),T+=3),(t>0||O!==r-1)&&(u.push(U,B,Y),T+=3)}c.addGroup(p,T,0),p+=T}function E(y){const w=m,T=new qe,_=new D;let M=0;const O=y===!0?e:t,P=y===!0?1:-1;for(let B=1;B<=s;B++)d.push(0,g*P,0),h.push(0,P,0),f.push(.5,.5),m++;const U=m;for(let B=0;B<=s;B++){const N=B/s*l+o,X=Math.cos(N),te=Math.sin(N);_.x=O*te,_.y=g*P,_.z=O*X,d.push(_.x,_.y,_.z),h.push(0,P,0),T.x=X*.5+.5,T.y=te*.5*P+.5,f.push(T.x,T.y),m++}for(let B=0;B<s;B++){const Y=w+B,N=U+B;y===!0?u.push(N,N+1,Y):u.push(N+1,N,Y),M+=3}c.addGroup(p,M,y===!0?1:2),p+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new on(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Sl extends on{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Sl(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class En extends jt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,d=e/o,h=t/l,f=[],m=[],v=[],g=[];for(let p=0;p<u;p++){const x=p*h-a;for(let E=0;E<c;E++){const y=E*d-r;m.push(y,-x,0),v.push(0,0,1),g.push(E/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){const E=x+c*p,y=x+c*(p+1),w=x+1+c*(p+1),T=x+1+c*p;f.push(E,y,T),f.push(y,w,T)}this.setIndex(f),this.setAttribute("position",new Bt(m,3)),this.setAttribute("normal",new Bt(v,3)),this.setAttribute("uv",new Bt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new En(e.width,e.height,e.widthSegments,e.heightSegments)}}class Gr extends jt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const u=[],d=new D,h=new D,f=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){const x=[],E=p/n,y=a+E*o,w=e*Math.cos(y),T=Math.sqrt(e*e-w*w);let _=0;p===0&&a===0?_=.5/t:p===n&&l===Math.PI&&(_=-.5/t);for(let M=0;M<=t;M++){const O=M/t,P=s+O*r;d.x=-T*Math.cos(P),d.y=w,d.z=T*Math.sin(P),m.push(d.x,d.y,d.z),h.copy(d).normalize(),v.push(h.x,h.y,h.z),g.push(O+_,1-E),x.push(c++)}u.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){const E=u[p][x+1],y=u[p][x],w=u[p+1][x],T=u[p+1][x+1];(p!==0||a>0)&&f.push(E,y,T),(p!==n-1||l<Math.PI)&&f.push(y,w,T)}this.setIndex(f),this.setAttribute("position",new Bt(m,3)),this.setAttribute("normal",new Bt(v,3)),this.setAttribute("uv",new Bt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gr(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Vu extends jt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],u=[],d=[],h=new D,f=new D,m=new D;for(let v=0;v<=n;v++){const g=a+v/n*o;for(let p=0;p<=s;p++){const x=p/s*r;f.x=(e+t*Math.cos(g))*Math.cos(x),f.y=(e+t*Math.cos(g))*Math.sin(x),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),m.subVectors(f,h).normalize(),u.push(m.x,m.y,m.z),d.push(p/s),d.push(v/n)}}for(let v=1;v<=n;v++)for(let g=1;g<=s;g++){const p=(s+1)*v+g-1,x=(s+1)*(v-1)+g-1,E=(s+1)*(v-1)+g,y=(s+1)*v+g;l.push(p,x,y),l.push(x,E,y)}this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(u,3)),this.setAttribute("uv",new Bt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vu(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Xr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(vh(s))s.isRenderTargetTexture?(Fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(vh(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Rn(i){const e={};for(let t=0;t<i.length;t++){const n=Xr(i[t]);for(const s in n)e[s]=n[s]}return e}function vh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function r0(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function $f(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}const a0={clone:Xr,merge:Rn};var o0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,l0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ds extends bi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=o0,this.fragmentShader=l0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xr(e.uniforms),this.uniformsGroups=r0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Oe().setHex(s.value);break;case"v2":this.uniforms[n].value=new qe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Tt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ye().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Xe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class c0 extends Ds{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Gt extends bi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ps,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class wi extends Gt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new qe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return st(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Oe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Oe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Oe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return kr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){kr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class u0 extends bi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class d0 extends bi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function As(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function va(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function h0(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Sh(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function f0(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}class Zr{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class p0 extends Zr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:r=e,o=2*t-n;break;case 2402:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case 2401:a=e,l=2*n-t;break;case 2402:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}const c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),v=m*m,g=v*m,p=-h*g+2*h*v-h*m,x=(1+h)*g+(-1.5-2*h)*v+(-.5+h)*m+1,E=(-1-f)*g+(1.5+f)*v+.5*m,y=f*g-f*v;for(let w=0;w!==o;++w)r[w]=p*a[u+w]+x*a[c+w]+E*a[l+w]+y*a[d+w];return r}}class m0 extends Zr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}}class g0 extends Zr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class _0 extends Zr{interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){const m=(n-t)/(s-t),v=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*v+a[l+g]*m;return r}const h=o*2,f=e-1;for(let m=0;m!==o;++m){const v=a[c+m],g=a[l+m],p=f*h+m*2,x=d[p],E=d[p+1],y=e*h+m*2,w=u[y],T=u[y+1],_=v0(n,t,x,w,s);r[m]=Zf(_,v,E,T,g)}return r}}function Zf(i,e,t,n,s){const r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function x0(i,e,t,n,s){const r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function v0(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){const o=Zf(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;const l=x0(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class Ai{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=As(t,this.TimeBufferType),this.values=As(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:As(e.times,Array),values:As(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),va(e.settings)&&(n.settings={inTangents:As(e.settings.inTangents,Array),outTangents:As(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new g0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new m0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new p0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new _0(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Fe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;va(this.settings)&&(bh(this.settings.inTangents,e),bh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;va(this.settings)&&(yh(this.settings.inTangents,e),yh(this.settings.outTangents,e))}return this}trim(e,t){const n=this.times,s=n.length;let r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(We("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(We("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){We("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){We("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&dg(s))for(let o=0,l=s.length;o!==l;++o){const c=s[o];if(isNaN(c)){We("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===2302,r=e.length-1;let a=1;for(let o=1;o<r;++o){let l=!1;const c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{const d=o*n,h=d-n,f=d+n;for(let m=0;m!==n;++m){const v=t[d+m];if(v!==t[h+m]||v!==t[f+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const d=o*n,h=a*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,va(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}}function bh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function yh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Ai.prototype.ValueTypeName="";Ai.prototype.TimeBufferType=Float32Array;Ai.prototype.ValueBufferType=Float32Array;Ai.prototype.DefaultInterpolation=2301;class Jr extends Ai{constructor(e,t,n){super(e,t,n)}}Jr.prototype.ValueTypeName="bool";Jr.prototype.ValueBufferType=Array;Jr.prototype.DefaultInterpolation=2300;Jr.prototype.InterpolantFactoryMethodLinear=void 0;Jr.prototype.InterpolantFactoryMethodSmooth=void 0;class Jf extends Ai{constructor(e,t,n,s){super(e,t,n,s)}}Jf.prototype.ValueTypeName="color";class Oa extends Ai{constructor(e,t,n,s){super(e,t,n,s)}}Oa.prototype.ValueTypeName="number";class S0 extends Zr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t);let c=e*o;for(let u=c+o;c!==u;c+=4)Zn.slerpFlat(r,0,a,c-o,a,c,l);return r}}class Ba extends Ai{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new S0(this.times,this.values,this.getValueSize(),e)}}Ba.prototype.ValueTypeName="quaternion";Ba.prototype.InterpolantFactoryMethodSmooth=void 0;class Qr extends Ai{constructor(e,t,n){super(e,t,n)}}Qr.prototype.ValueTypeName="string";Qr.prototype.ValueBufferType=Array;Qr.prototype.DefaultInterpolation=2300;Qr.prototype.InterpolantFactoryMethodLinear=void 0;Qr.prototype.InterpolantFactoryMethodSmooth=void 0;class bl extends Ai{constructor(e,t,n,s){super(e,t,n,s)}}bl.prototype.ValueTypeName="vector";class b0{constructor(e="",t=-1,n=[],s=2500){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Xi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(M0(n[a]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Ai.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);const u=h0(l);l=Sh(l,1,u),c=Sh(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Oa(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],u=c.name.match(r);if(u&&u.length>1){const d=u[1];let h=s[d];h||(s[d]=h=[]),h.push(c)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function y0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Oa;case"vector":case"vector2":case"vector3":case"vector4":return bl;case"color":return Jf;case"quaternion":return Ba;case"bool":case"boolean":return Jr;case"string":return Qr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function M0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=y0(i.type);if(i.times===void 0){const n=[],s=[];f0(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),va(i.settings)&&(t.settings={inTangents:As(i.settings.inTangents,Float32Array),outTangents:As(i.settings.outTangents,Float32Array)}),t}const ts={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Mh(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Mh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Mh(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class T0{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){const d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){const f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const E0=new T0;class jr{constructor(e){this.manager=e!==void 0?e:E0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}jr.DEFAULT_MATERIAL_NAME="__DEFAULT";const ji={};class w0 extends Error{constructor(e,t){super(e),this.response=t}}class Qf extends jr{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=ts.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ji[e]!==void 0){ji[e].push({onLoad:t,onProgress:n,onError:s});return}ji[e]=[],ji[e].push({onLoad:t,onProgress:n,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Fe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const u=ji[e],d=c.body.getReader(),h=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=h?parseInt(h):0,m=f!==0;let v=0;const g=new ReadableStream({start(p){x();function x(){d.read().then(({done:E,value:y})=>{if(E)p.close();else{v+=y.byteLength;const w=new ProgressEvent("progress",{lengthComputable:m,loaded:v,total:f});for(let T=0,_=u.length;T<_;T++){const M=u[T];M.onProgress&&M.onProgress(w)}p.enqueue(y),x()}},E=>{p.error(E)})}}});return new Response(g)}else throw new w0(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{const d=/charset="?([^;"\s]*)"?/i.exec(o),h=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(h);return c.arrayBuffer().then(m=>f.decode(m))}}}).then(c=>{ts.add(`file:${e}`,c);const u=ji[e];delete ji[e];for(let d=0,h=u.length;d<h;d++){const f=u[d];f.onLoad&&f.onLoad(c)}}).catch(c=>{const u=ji[e];if(u===void 0)throw this.manager.itemError(e),c;delete ji[e];for(let d=0,h=u.length;d<h;d++){const f=u[d];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Ir=new WeakMap;class A0 extends jr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=ts.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=Ir.get(a);d===void 0&&(d=[],Ir.set(a,d)),d.push({onLoad:t,onError:s})}return a}const o=Ia("img");function l(){u(),t&&t(this);const d=Ir.get(this)||[];for(let h=0;h<d.length;h++){const f=d[h];f.onLoad&&f.onLoad(this)}Ir.delete(this),r.manager.itemEnd(e)}function c(d){u(),s&&s(d),ts.remove(`image:${e}`);const h=Ir.get(this)||[];for(let f=0;f<h.length;f++){const m=h[f];m.onError&&m.onError(d)}Ir.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ts.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class R0 extends jr{constructor(e){super(e)}load(e,t,n,s){const r=new Qt,a=new A0(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class Vl extends Lt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class C0 extends Vl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const qc=new Xe,Th=new D,Eh=new D;class Wu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qe(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ua,this._frameExtents=new qe(1,1),this._viewportCount=1,this._viewports=[new Tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Th.setFromMatrixPosition(e.matrixWorld),t.position.copy(Th),Eh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Eh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){qc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(qc,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(qc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Go=new D,zo=new Zn,Li=new D;class jf extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Go,zo,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Go,zo,Li.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Go,zo,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Go,zo,Li.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ts=new D,wh=new qe,Ah=new qe;class On extends jf{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Vr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(wa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vr*2*Math.atan(Math.tan(wa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ts.x,Ts.y).multiplyScalar(-e/Ts.z),Ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ts.x,Ts.y).multiplyScalar(-e/Ts.z)}getViewSize(e,t){return this.getViewBounds(e,wh,Ah),t.subVectors(Ah,wh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(wa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class L0 extends Wu{constructor(){super(new On(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Vr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class P0 extends Vl{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new L0}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class D0 extends Wu{constructor(){super(new On(90,1,.5,500)),this.isPointLightShadow=!0}}class I0 extends Vl{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new D0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Xu extends jf{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class N0 extends Wu{constructor(){super(new Xu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class qu extends Vl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new N0}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Ra{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const Kc=new WeakMap;class U0 extends jr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Fe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Fe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=ts.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Kc.has(a)===!0?(s&&s(Kc.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}const o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ts.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Kc.set(l,c),ts.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ts.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Nr=-90,Ur=1;class au extends Lt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new On(Nr,Ur,e,t);s.layers=this.layers,this.add(s);const r=new On(Nr,Ur,e,t);r.layers=this.layers,this.add(r);const a=new On(Nr,Ur,e,t);a.layers=this.layers,this.add(a);const o=new On(Nr,Ur,e,t);o.layers=this.layers,this.add(o);const l=new On(Nr,Ur,e,t);l.layers=this.layers,this.add(l);const c=new On(Nr,Ur,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class F0 extends On{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Ku="\\[\\]\\.:\\/",O0=new RegExp("["+Ku+"]","g"),Yu="[^"+Ku+"]",B0="[^"+Ku.replace("\\.","")+"]",k0=/((?:WC+[\/:])*)/.source.replace("WC",Yu),H0=/(WCOD+)?/.source.replace("WCOD",B0),G0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yu),z0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yu),V0=new RegExp("^"+k0+H0+G0+z0+"$"),W0=["material","materials","bones","map"];class X0{constructor(e,t,n){const s=n||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class vt{constructor(e,t,n){this.path=t,this.parsedPath=n||vt.parseTrackName(t),this.node=vt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new vt.Composite(e,t,n):new vt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(O0,"")}static parseTrackName(e){const t=V0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);W0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=vt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Fe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){We("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){We("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){We("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){We("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){We("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const a=e[s];if(a===void 0){const c=t.nodeName;We("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}vt.Composite=X0;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const Rh=new Xe;class ep{constructor(e,t,n=0,s=1/0){this.ray=new Qa(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Bu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):We("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Rh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Rh),this}intersectObject(e,t=!0,n=[]){return ou(e,this,n,t),n.sort(Ch),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)ou(e[s],this,n,t);return n.sort(Ch),n}}function Ch(i,e){return i.distance-e.distance}function ou(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)ou(r[a],e,t,!0)}}class q0{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Fe("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Lh(i,e,t,n){const s=K0(n);switch(t){case 1021:return i*e;case 1028:return i*e/s.components*s.byteLength;case 1029:return i*e/s.components*s.byteLength;case 1030:return i*e*2/s.components*s.byteLength;case 1031:return i*e*2/s.components*s.byteLength;case 1022:return i*e*3/s.components*s.byteLength;case 1023:return i*e*4/s.components*s.byteLength;case 1033:return i*e*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(i,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(i,8)*Math.max(e,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(i/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(i/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function K0(i){switch(i){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function tp(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Y0(i){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,d=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const u=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,u);else{d.sort((f,m)=>f.start-m.start);let h=0;for(let f=1;f<d.length;f++){const m=d[h],v=d[f];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++h,d[h]=v)}d.length=h+1;for(let f=0,m=d.length;f<m;f++){const v=d[f];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var $0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Z0=`#ifdef USE_ALPHAHASH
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
#endif`,J0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Q0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,j0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,e_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,t_=`#ifdef USE_AOMAP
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
#endif`,n_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,i_=`#ifdef USE_BATCHING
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
#endif`,s_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,r_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,a_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,o_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,l_=`#ifdef USE_IRIDESCENCE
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
#endif`,c_=`#ifdef USE_BUMPMAP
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
#endif`,u_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,d_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,h_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,f_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,p_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,m_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,g_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,__=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,x_=`#define PI 3.141592653589793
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
} // validated`,v_=`vec3 transformedNormal = objectNormal;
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
#endif`,S_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,b_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,y_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,M_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,T_="gl_FragColor = linearToOutputTexel( gl_FragColor );",E_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,w_=`#ifdef USE_ENVMAP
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
#endif`,A_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,R_=`#ifdef USE_ENVMAP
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
#endif`,C_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,L_=`#ifdef USE_ENVMAP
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
#endif`,P_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,D_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,I_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,N_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,U_=`#ifdef USE_GRADIENTMAP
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
}`,F_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,O_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,B_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,k_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,H_=`#ifdef USE_ENVMAP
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
#endif`,G_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,z_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,V_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,W_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,X_=`PhysicalMaterial material;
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
#endif`,q_=`uniform sampler2D dfgLUT;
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
}`,K_=`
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
#endif`,Y_=`#if defined( RE_IndirectDiffuse )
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
#endif`,$_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Z_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,J_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Q_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ex=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,nx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ix=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sx=`#if defined( USE_POINTS_UV )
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
#endif`,rx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ax=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ox=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lx=`#if defined( USE_MORPHCOLORS )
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
#endif`,cx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ux=`#ifdef USE_MORPHTARGETS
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
#endif`,dx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,px=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,_x=`#ifdef USE_NORMALMAP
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
#endif`,xx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ex=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ax=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Px=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ix=`float getShadowMask() {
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
}`,Nx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ux=`#ifdef USE_SKINNING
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
#endif`,Fx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ox=`#ifdef USE_SKINNING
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
#endif`,Bx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zx=`#ifdef USE_TRANSMISSION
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
#endif`,Vx=`#ifdef USE_TRANSMISSION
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
#endif`,Wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Yx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$x=`uniform sampler2D t2D;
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
}`,Zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jx=`uniform float backgroundBlurriness;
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
}`,Qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ev=`#include <common>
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
}`,tv=`#if DEPTH_PACKING == 3200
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
}`,nv=`#define DISTANCE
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
}`,iv=`#define DISTANCE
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
}`,sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,av=`uniform float scale;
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
}`,ov=`uniform vec3 diffuse;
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
}`,lv=`#include <common>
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
}`,cv=`uniform vec3 diffuse;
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
}`,uv=`#define LAMBERT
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
}`,dv=`#define LAMBERT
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
}`,hv=`#define MATCAP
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
}`,fv=`#define MATCAP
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
}`,pv=`#define NORMAL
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
}`,mv=`#define NORMAL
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
}`,gv=`#define PHONG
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
}`,_v=`#define PHONG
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
}`,xv=`#define STANDARD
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
}`,vv=`#define STANDARD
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
}`,Sv=`#define TOON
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
}`,bv=`#define TOON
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
}`,yv=`uniform float size;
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
}`,Mv=`uniform vec3 diffuse;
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
}`,Tv=`#include <common>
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
}`,Ev=`uniform vec3 color;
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
}`,wv=`uniform float rotation;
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
}`,Av=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:$0,alphahash_pars_fragment:Z0,alphamap_fragment:J0,alphamap_pars_fragment:Q0,alphatest_fragment:j0,alphatest_pars_fragment:e_,aomap_fragment:t_,aomap_pars_fragment:n_,batching_pars_vertex:i_,batching_vertex:s_,begin_vertex:r_,beginnormal_vertex:a_,bsdfs:o_,iridescence_fragment:l_,bumpmap_pars_fragment:c_,clipping_planes_fragment:u_,clipping_planes_pars_fragment:d_,clipping_planes_pars_vertex:h_,clipping_planes_vertex:f_,color_fragment:p_,color_pars_fragment:m_,color_pars_vertex:g_,color_vertex:__,common:x_,defaultnormal_vertex:v_,displacementmap_pars_vertex:S_,displacementmap_vertex:b_,emissivemap_fragment:y_,emissivemap_pars_fragment:M_,colorspace_fragment:T_,colorspace_pars_fragment:E_,envmap_fragment:w_,envmap_common_pars_fragment:A_,envmap_pars_fragment:R_,envmap_pars_vertex:C_,envmap_physical_pars_fragment:H_,envmap_vertex:L_,fog_vertex:P_,fog_pars_vertex:D_,fog_fragment:I_,fog_pars_fragment:N_,gradientmap_pars_fragment:U_,lightmap_pars_fragment:F_,lights_lambert_fragment:O_,lights_lambert_pars_fragment:B_,lights_pars_begin:k_,lights_toon_fragment:G_,lights_toon_pars_fragment:z_,lights_phong_fragment:V_,lights_phong_pars_fragment:W_,lights_physical_fragment:X_,lights_physical_pars_fragment:q_,lights_fragment_begin:K_,lights_fragment_maps:Y_,lights_fragment_end:$_,lightprobes_pars_fragment:Z_,logdepthbuf_fragment:J_,logdepthbuf_pars_fragment:Q_,logdepthbuf_pars_vertex:j_,logdepthbuf_vertex:ex,map_fragment:tx,map_pars_fragment:nx,map_particle_fragment:ix,map_particle_pars_fragment:sx,metalnessmap_fragment:rx,metalnessmap_pars_fragment:ax,morphinstance_vertex:ox,morphcolor_vertex:lx,morphnormal_vertex:cx,morphtarget_pars_vertex:ux,morphtarget_vertex:dx,normal_fragment_begin:hx,normal_fragment_maps:fx,normal_pars_fragment:px,normal_pars_vertex:mx,normal_vertex:gx,normalmap_pars_fragment:_x,clearcoat_normal_fragment_begin:xx,clearcoat_normal_fragment_maps:vx,clearcoat_pars_fragment:Sx,iridescence_pars_fragment:bx,opaque_fragment:yx,packing:Mx,premultiplied_alpha_fragment:Tx,project_vertex:Ex,dithering_fragment:wx,dithering_pars_fragment:Ax,roughnessmap_fragment:Rx,roughnessmap_pars_fragment:Cx,shadowmap_pars_fragment:Lx,shadowmap_pars_vertex:Px,shadowmap_vertex:Dx,shadowmask_pars_fragment:Ix,skinbase_vertex:Nx,skinning_pars_vertex:Ux,skinning_vertex:Fx,skinnormal_vertex:Ox,specularmap_fragment:Bx,specularmap_pars_fragment:kx,tonemapping_fragment:Hx,tonemapping_pars_fragment:Gx,transmission_fragment:zx,transmission_pars_fragment:Vx,uv_pars_fragment:Wx,uv_pars_vertex:Xx,uv_vertex:qx,worldpos_vertex:Kx,background_vert:Yx,background_frag:$x,backgroundCube_vert:Zx,backgroundCube_frag:Jx,cube_vert:Qx,cube_frag:jx,depth_vert:ev,depth_frag:tv,distance_vert:nv,distance_frag:iv,equirect_vert:sv,equirect_frag:rv,linedashed_vert:av,linedashed_frag:ov,meshbasic_vert:lv,meshbasic_frag:cv,meshlambert_vert:uv,meshlambert_frag:dv,meshmatcap_vert:hv,meshmatcap_frag:fv,meshnormal_vert:pv,meshnormal_frag:mv,meshphong_vert:gv,meshphong_frag:_v,meshphysical_vert:xv,meshphysical_frag:vv,meshtoon_vert:Sv,meshtoon_frag:bv,points_vert:yv,points_frag:Mv,shadow_vert:Tv,shadow_frag:Ev,sprite_vert:wv,sprite_frag:Av},Ae={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},Ni={basic:{uniforms:Rn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:Rn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Oe(0)},envMapIntensity:{value:1}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:Rn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:Rn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:Rn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Oe(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:Rn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:Rn([Ae.points,Ae.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:Rn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:Rn([Ae.common,Ae.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:Rn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:Rn([Ae.sprite,Ae.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:Rn([Ae.common,Ae.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:Rn([Ae.lights,Ae.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Ni.physical={uniforms:Rn([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};const Vo={r:0,b:0,g:0},Rv=new Xe,np=new Ye;np.set(-1,0,0,0,1,0,0,0,1);function Cv(i,e,t,n,s,r){const a=new Oe(0);let o=s===!0?0:1,l,c,u=null,d=0,h=null;function f(x){let E=x.isScene===!0?x.background:null;if(E&&E.isTexture){const y=x.backgroundBlurriness>0;E=e.get(E,y)}return E}function m(x){let E=!1;const y=f(x);y===null?g(a,o):y&&y.isColor&&(g(y,1),E=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(x,E){const y=f(E);y&&y.isCubeTexture?(c===void 0&&(c=new ut(new Cn(1,1,1),new Ds({name:"BackgroundCubeMaterial",uniforms:Xr(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,T,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Rv.makeRotationFromEuler(E.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(np),c.material.toneMapped=it.getTransfer(y.colorSpace)!==xt,(u!==y||d!==y.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,h=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new ut(new En(2,2),new Ds({name:"BackgroundMaterial",uniforms:Xr(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=it.getTransfer(y.colorSpace)!==xt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,d=y.version,h=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function g(x,E){x.getRGB(Vo,$f(i)),t.buffers.color.setClear(Vo.r,Vo.g,Vo.b,E,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,E=1){a.set(x),o=E,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,g(a,o)},render:m,addToRenderList:v,dispose:p}}function Lv(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null);let r=s,a=!1;function o(U,B,Y,N,X){let te=!1;const W=d(U,N,Y,B);r!==W&&(r=W,c(r.object)),te=f(U,N,Y,X),te&&m(U,N,Y,X),X!==null&&e.update(X,i.ELEMENT_ARRAY_BUFFER),(te||a)&&(a=!1,y(U,B,Y,N),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function u(U){return i.deleteVertexArray(U)}function d(U,B,Y,N){const X=N.wireframe===!0;let te=n[B.id];te===void 0&&(te={},n[B.id]=te);const W=U.isInstancedMesh===!0?U.id:0;let le=te[W];le===void 0&&(le={},te[W]=le);let $=le[Y.id];$===void 0&&($={},le[Y.id]=$);let ae=$[X];return ae===void 0&&(ae=h(l()),$[X]=ae),ae}function h(U){const B=[],Y=[],N=[];for(let X=0;X<t;X++)B[X]=0,Y[X]=0,N[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:Y,attributeDivisors:N,object:U,attributes:{},index:null}}function f(U,B,Y,N){const X=r.attributes,te=B.attributes;let W=0;const le=Y.getAttributes();for(const $ in le)if(le[$].location>=0){const oe=X[$];let De=te[$];if(De===void 0&&($==="instanceMatrix"&&U.instanceMatrix&&(De=U.instanceMatrix),$==="instanceColor"&&U.instanceColor&&(De=U.instanceColor)),oe===void 0||oe.attribute!==De||De&&oe.data!==De.data)return!0;W++}return r.attributesNum!==W||r.index!==N}function m(U,B,Y,N){const X={},te=B.attributes;let W=0;const le=Y.getAttributes();for(const $ in le)if(le[$].location>=0){let oe=te[$];oe===void 0&&($==="instanceMatrix"&&U.instanceMatrix&&(oe=U.instanceMatrix),$==="instanceColor"&&U.instanceColor&&(oe=U.instanceColor));const De={};De.attribute=oe,oe&&oe.data&&(De.data=oe.data),X[$]=De,W++}r.attributes=X,r.attributesNum=W,r.index=N}function v(){const U=r.newAttributes;for(let B=0,Y=U.length;B<Y;B++)U[B]=0}function g(U){p(U,0)}function p(U,B){const Y=r.newAttributes,N=r.enabledAttributes,X=r.attributeDivisors;Y[U]=1,N[U]===0&&(i.enableVertexAttribArray(U),N[U]=1),X[U]!==B&&(i.vertexAttribDivisor(U,B),X[U]=B)}function x(){const U=r.newAttributes,B=r.enabledAttributes;for(let Y=0,N=B.length;Y<N;Y++)B[Y]!==U[Y]&&(i.disableVertexAttribArray(Y),B[Y]=0)}function E(U,B,Y,N,X,te,W){W===!0?i.vertexAttribIPointer(U,B,Y,X,te):i.vertexAttribPointer(U,B,Y,N,X,te)}function y(U,B,Y,N){v();const X=N.attributes,te=Y.getAttributes(),W=B.defaultAttributeValues;for(const le in te){const $=te[le];if($.location>=0){let ae=X[le];if(ae===void 0&&(le==="instanceMatrix"&&U.instanceMatrix&&(ae=U.instanceMatrix),le==="instanceColor"&&U.instanceColor&&(ae=U.instanceColor)),ae!==void 0){const oe=ae.normalized,De=ae.itemSize,de=e.get(ae);if(de===void 0)continue;const k=de.buffer,ne=de.type,he=de.bytesPerElement,Te=ne===i.INT||ne===i.UNSIGNED_INT||ae.gpuType===1013;if(ae.isInterleavedBufferAttribute){const Se=ae.data,ke=Se.isInterleavedBuffer===!0?Se.stride:Se.itemSize,Et=ae.offset;if(Se.isInstancedInterleavedBuffer||Se.isInstancedBufferAttribute){for(let Ge=0;Ge<$.locationSize;Ge++)p($.location+Ge,Se.meshPerAttribute);U.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let Ge=0;Ge<$.locationSize;Ge++)g($.location+Ge);i.bindBuffer(i.ARRAY_BUFFER,k);for(let Ge=0;Ge<$.locationSize;Ge++)E($.location+Ge,De/$.locationSize,ne,oe,ke*he,(Et+De/$.locationSize*Ge)*he,Te)}else{if(ae.isInstancedBufferAttribute){for(let Se=0;Se<$.locationSize;Se++)p($.location+Se,ae.meshPerAttribute);U.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Se=0;Se<$.locationSize;Se++)g($.location+Se);i.bindBuffer(i.ARRAY_BUFFER,k);for(let Se=0;Se<$.locationSize;Se++)E($.location+Se,De/$.locationSize,ne,oe,De*he,De/$.locationSize*Se*he,Te)}}else if(W!==void 0){const oe=W[le];if(oe!==void 0)switch(oe.length){case 2:i.vertexAttrib2fv($.location,oe);break;case 3:i.vertexAttrib3fv($.location,oe);break;case 4:i.vertexAttrib4fv($.location,oe);break;default:i.vertexAttrib1fv($.location,oe)}}}}x()}function w(){O();for(const U in n){const B=n[U];for(const Y in B){const N=B[Y];for(const X in N){const te=N[X];for(const W in te)u(te[W].object),delete te[W];delete N[X]}}delete n[U]}}function T(U){if(n[U.id]===void 0)return;const B=n[U.id];for(const Y in B){const N=B[Y];for(const X in N){const te=N[X];for(const W in te)u(te[W].object),delete te[W];delete N[X]}}delete n[U.id]}function _(U){for(const B in n){const Y=n[B];for(const N in Y){const X=Y[N];if(X[U.id]===void 0)continue;const te=X[U.id];for(const W in te)u(te[W].object),delete te[W];delete X[U.id]}}}function M(U){for(const B in n){const Y=n[B],N=U.isInstancedMesh===!0?U.id:0,X=Y[N];if(X!==void 0){for(const te in X){const W=X[te];for(const le in W)u(W[le].object),delete W[le];delete X[te]}delete Y[N],Object.keys(Y).length===0&&delete n[B]}}}function O(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:O,resetDefaultState:P,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:g,disableUnusedAttributes:x}}function Pv(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Dv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==1023&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const M=_===1016&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==1009&&_!==1015&&!M&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(Fe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Fe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Fe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:E,maxFragmentUniforms:y,maxSamples:w,samples:T}}function Iv(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new ws,o=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const f=d.length!==0||h||n!==0||s;return s=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){const m=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,p=i.get(d);if(!s||m===null||m.length===0||r&&!g)r?u(null):c();else{const x=r?0:n,E=x*4;let y=p.clippingState||null;l.value=y,y=u(m,h,E,f);for(let w=0;w!==E;++w)y[w]=t[w];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,m){const v=d!==null?d.length:0;let g=null;if(v!==0){if(g=l.value,m!==!0||g===null){const p=f+v*4,x=h.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let E=0,y=f;E!==v;++E,y+=4)a.copy(d[E]).applyMatrix4(x,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}class $u extends Ui{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new qf(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Cn(5,5,5),r=new Ds({name:"CubemapFromEquirect",uniforms:Xr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});r.uniforms.tEquirect.value=t;const a=new ut(s,r),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=1006),new au(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}const Ph=256,Nv=3,Uv=20,ip=256,sp=16,Fv=3,Ov=new D,Bv=new Oe;class ka{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new au(1,10,null),this._boxMesh=new ut(new Cn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=Ov}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(Bv));const g=new au(n,s,u);return g.position.copy(o),g.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=m,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ih(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ph,Uf(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Ph:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Dh(e,!1,!1),n=Math.log2(e)-Nv;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Dh(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nh()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ih()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=kv(),this._integrationMaterial=Hv());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/sp);for(let a=0;a<=n;a++){const o=ka.lodToRoughness(a,n);if(a>n-Fv)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(ip*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Gv());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}}function Dh(i,e,t){return new $u(i,{minFilter:1008,generateMipmaps:e,type:1016,colorSpace:$n,depthBuffer:t})}function ja(i,e,t){return new Ds({name:i,uniforms:e,vertexShader:je.cube_vert,fragmentShader:t,side:1,blending:0,depthTest:!1,depthWrite:!1})}function kv(){return ja("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ip}u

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
	`)}function Hv(){return ja("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:sp}},`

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
	`)}function Gv(){return ja("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Uv}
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
	`)}function Ih(){return ja("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Nh(){return ja("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function zv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){const f=h.mapping;if(f===303||f===304)if(e.has(h)){const m=e.get(h).texture;return o(m,h.mapping)}else{const m=h.image;if(m&&m.height>0){const v=new $u(m.height);return v.fromEquirectangularTexture(i,h),e.set(h,v),h.addEventListener("dispose",c),o(v.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const f=h.mapping,m=f===303||f===304,v=f===301||f===302;if(m||v){let g=t.get(h);const p=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return n===null&&(n=new ka(i)),g=m?n.fromEquirectangular(h,g):n.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{const x=h.image;return m&&x&&x.height>0||v&&x&&l(x)?(n===null&&(n=new ka(i)),g=m?n.fromEquirectangular(h):n.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function o(h,f){return f===303?h.mapping=301:f===304&&(h.mapping=302),h}function l(h){let f=0;const m=6;for(let v=0;v<m;v++)h[v]!==void 0&&f++;return f===m}function c(h){const f=h.target;f.removeEventListener("dispose",c);const m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(h){const f=h.target;f.removeEventListener("dispose",u);const m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Vv(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&kr("WebGLRenderer: "+n+" extension not supported."),s}}}function Wv(i,e,t,n){const s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(const g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);const v=r.get(m);v&&(e.remove(v),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function u(m){const v=m.attributes;for(const g in v)e.update(v[g],i.ARRAY_BUFFER)}function d(m){const v=m.index,g=m.attributes.position;let p=0;if(g===void 0)return;const x=v!==null?v.array.length:g.array.length/3-1,E=g.count>=65535?Hf:kf,y=new E(Math.ceil(x/3)*6,1),w=y.array;if(v!==null){const _=v.array;p=v.version;for(let M=0,O=0;M<x;M+=3){const P=_[M+0],U=_[M+1],B=_[M+2];w[O++]=P,w[O++]=U,w[O++]=U,w[O++]=B,w[O++]=B,w[O++]=P}}else{p=g.version;for(let _=0,M=0;_<x;_+=3){const O=_+0,P=_+1,U=_+2;w[M++]=O,w[M++]=P,w[M++]=P,w[M++]=U,w[M++]=U,w[M++]=O}}y.version=p;const T=r.get(m);T&&e.remove(T),r.set(m,y)}function h(m){const v=r.get(m);if(v){const g=m.index;g!==null&&v.version<g.version&&d(m)}else d(m);return r.get(m)}function f(){for(const m in s){const v=s[m].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function Xv(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){i.drawElements(n,h,r,d*a),t.update(h,n,1)}function c(d,h,f){f!==0&&(i.drawElementsInstanced(n,h,r,d*a,f),t.update(h,n,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let v=0;for(let g=0;g<f;g++)v+=h[g];t.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function qv(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:We("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Kv(i,e,t){const n=new WeakMap,s=new Tt;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let h=n.get(o);if(h===void 0||h.count!==d){let P=function(){M.dispose(),n.delete(o),o.removeEventListener("dispose",P)};var f=P;h!==void 0&&h.texture.dispose();const m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],E=o.morphAttributes.color||[];let y=0;m===!0&&(y=1),v===!0&&(y=2),g===!0&&(y=3);let w=o.attributes.position.count*y,T=1;w>e.maxTextureSize&&(T=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const _=new Float32Array(w*T*4*d),M=new Ff(_,w,T,d);M.type=1015,M.needsUpdate=!0;const O=y*4;for(let U=0;U<d;U++){const B=p[U],Y=x[U],N=E[U],X=w*T*4*U;for(let te=0;te<B.count;te++){const W=te*O;m===!0&&(s.fromBufferAttribute(B,te),_[X+W+0]=s.x,_[X+W+1]=s.y,_[X+W+2]=s.z,_[X+W+3]=0),v===!0&&(s.fromBufferAttribute(Y,te),_[X+W+4]=s.x,_[X+W+5]=s.y,_[X+W+6]=s.z,_[X+W+7]=0),g===!0&&(s.fromBufferAttribute(N,te),_[X+W+8]=s.x,_[X+W+9]=s.y,_[X+W+10]=s.z,_[X+W+11]=N.itemSize===4?s.w:1)}}h={count:d,texture:M,size:new qe(w,T)},n.set(o,h),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const v=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Yv(i,e,t,n,s){let r=new WeakMap;function a(c){const u=s.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const $v={1:"LINEAR_TONE_MAPPING",2:"REINHARD_TONE_MAPPING",3:"CINEON_TONE_MAPPING",4:"ACES_FILMIC_TONE_MAPPING",6:"AGX_TONE_MAPPING",7:"NEUTRAL_TONE_MAPPING",5:"CUSTOM_TONE_MAPPING"};function Zv(i,e,t,n,s,r){const a=new Ui(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new jt;u.setAttribute("position",new Bt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Bt([0,2,0,0,2,0],2));const d=new c0({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ut(u,d),f=new Xu(-1,1,1,-1,0,1);let m=null,v=null,g=!1,p,x=null,E=[],y=!1;this.setSize=function(w,T){a.setSize(w,T),o!==null&&o.setSize(w,T),l!==null&&l.setSize(w,T);for(let _=0;_<E.length;_++){const M=E[_];M.setSize&&M.setSize(w,T)}},this.setEffects=function(w){E=w,y=E.length>0&&E[0].isRenderPass===!0;const T=a.width,_=a.height;E.length>0&&o===null&&(o=new Ui(T,_,{type:1016,depthBuffer:!1,stencilBuffer:!1}),l=new Ui(T,_,{type:1016,depthBuffer:!1,stencilBuffer:!1}));const M=s===!0&&E.some(O=>O.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&c===null&&(c=new Wr(T,_),r===!0&&(c.format=1027,c.type=1020)),a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let O=0;O<E.length;O++){const P=E[O];P.setSize&&P.setSize(T,_),M&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(w,T){if(g||w.toneMapping===0&&E.length===0)return!1;if(x=T,T!==null){const _=T.width,M=T.height;(a.width!==_||a.height!==M)&&this.setSize(_,M)}return y===!1&&w.setRenderTarget(a),p=w.toneMapping,w.toneMapping=0,!0},this.hasRenderPass=function(){return y},this.end=function(w,T){w.toneMapping=p,g=!0;let _=a,M=o;for(let O=0;O<E.length;O++){const P=E[O];P.enabled!==!1&&(P.render(w,M,_,T),P.needsSwap!==!1&&(_=M,M=M===o?l:o))}if(m!==w.outputColorSpace||v!==w.toneMapping){m=w.outputColorSpace,v=w.toneMapping,d.defines={},it.getTransfer(m)===xt&&(d.defines.SRGB_TRANSFER="");const O=$v[v];O&&(d.defines[O]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,w.setRenderTarget(x),w.render(h,f),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}const rp=new Qt,ap=new Wr(1,1),op=new Kf(1),lp=new Ff,cp=new Ug,up=new qf,Uh=[],Fh=[],Oh=new Float32Array(16),Bh=new Float32Array(9),kh=new Float32Array(4);function ea(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Uh[s];if(r===void 0&&(r=new Float32Array(s),Uh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function en(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function tn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Wl(i,e){let t=Fh[e];t===void 0&&(t=new Int32Array(e),Fh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Jv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Qv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2fv(this.addr,e),tn(t,e)}}function jv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(en(t,e))return;i.uniform3fv(this.addr,e),tn(t,e)}}function eS(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4fv(this.addr,e),tn(t,e)}}function tS(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;kh.set(n),i.uniformMatrix2fv(this.addr,!1,kh),tn(t,n)}}function nS(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;Bh.set(n),i.uniformMatrix3fv(this.addr,!1,Bh),tn(t,n)}}function iS(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;Oh.set(n),i.uniformMatrix4fv(this.addr,!1,Oh),tn(t,n)}}function sS(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function rS(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2iv(this.addr,e),tn(t,e)}}function aS(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;i.uniform3iv(this.addr,e),tn(t,e)}}function oS(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4iv(this.addr,e),tn(t,e)}}function lS(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function cS(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2uiv(this.addr,e),tn(t,e)}}function uS(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;i.uniform3uiv(this.addr,e),tn(t,e)}}function dS(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4uiv(this.addr,e),tn(t,e)}}function Xl(i){return i.version===0&&(i.compareFunction=519,i.needsUpdate=!0),i}function hS(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Xl(ap):r=rp,t.setTexture2D(e||r,s)}function fS(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||cp,s)}function pS(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Xl(op):r=up,t.setTextureCube(e||r,s)}function mS(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||lp,s)}function gS(i){switch(i){case 5126:return Jv;case 35664:return Qv;case 35665:return jv;case 35666:return eS;case 35674:return tS;case 35675:return nS;case 35676:return iS;case 5124:case 35670:return sS;case 35667:case 35671:return rS;case 35668:case 35672:return aS;case 35669:case 35673:return oS;case 5125:return lS;case 36294:return cS;case 36295:return uS;case 36296:return dS;case 35678:case 36198:case 36298:case 36306:case 35682:return hS;case 35679:case 36299:case 36307:return fS;case 35680:case 36300:case 36308:case 36293:return pS;case 36289:case 36303:case 36311:case 36292:return mS}}function _S(i,e){i.uniform1fv(this.addr,e)}function xS(i,e){const t=ea(e,this.size,2);i.uniform2fv(this.addr,t)}function vS(i,e){const t=ea(e,this.size,3);i.uniform3fv(this.addr,t)}function SS(i,e){const t=ea(e,this.size,4);i.uniform4fv(this.addr,t)}function bS(i,e){const t=ea(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function yS(i,e){const t=ea(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function MS(i,e){const t=ea(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function TS(i,e){i.uniform1iv(this.addr,e)}function ES(i,e){i.uniform2iv(this.addr,e)}function wS(i,e){i.uniform3iv(this.addr,e)}function AS(i,e){i.uniform4iv(this.addr,e)}function RS(i,e){i.uniform1uiv(this.addr,e)}function CS(i,e){i.uniform2uiv(this.addr,e)}function LS(i,e){i.uniform3uiv(this.addr,e)}function PS(i,e){i.uniform4uiv(this.addr,e)}function DS(i,e,t){const n=this.cache,s=e.length,r=Wl(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Xl(ap):a=rp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function IS(i,e,t){const n=this.cache,s=e.length,r=Wl(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||cp,r[a])}function NS(i,e,t){const n=this.cache,s=e.length,r=Wl(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Xl(op):a=up;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function US(i,e,t){const n=this.cache,s=e.length,r=Wl(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||lp,r[a])}function FS(i){switch(i){case 5126:return _S;case 35664:return xS;case 35665:return vS;case 35666:return SS;case 35674:return bS;case 35675:return yS;case 35676:return MS;case 5124:case 35670:return TS;case 35667:case 35671:return ES;case 35668:case 35672:return wS;case 35669:case 35673:return AS;case 5125:return RS;case 36294:return CS;case 36295:return LS;case 36296:return PS;case 35678:case 36198:case 36298:case 36306:case 35682:return DS;case 35679:case 36299:case 36307:return IS;case 35680:case 36300:case 36308:case 36293:return NS;case 36289:case 36303:case 36311:case 36292:return US}}class OS{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=gS(t.type)}}class BS{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=FS(t.type)}}class kS{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const Yc=/(\w+)(\])?(\[|\.)?/g;function Hh(i,e){i.seq.push(e),i.map[e.id]=e}function HS(i,e,t){const n=i.name,s=n.length;for(Yc.lastIndex=0;;){const r=Yc.exec(n),a=Yc.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Hh(t,c===void 0?new OS(o,i,e):new BS(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new kS(o),Hh(t,d)),t=d}}}class rl{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);HS(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function Gh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const GS=37297;let zS=0;function VS(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const zh=new Ye;function WS(i){it._getMatrix(zh,it.workingColorSpace,i);const e=`mat3( ${zh.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(i)){case fl:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return Fe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Vh(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+VS(i.getShaderSource(e),o)}else return r}function XS(i,e){const t=WS(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const qS={1:"Linear",2:"Reinhard",3:"Cineon",4:"ACESFilmic",6:"AgX",7:"Neutral",5:"Custom"};function KS(i,e){const t=qS[e];return t===void 0?(Fe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Wo=new D;function YS(){it.getLuminanceCoefficients(Wo);const i=Wo.x.toFixed(4),e=Wo.y.toFixed(4),t=Wo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $S(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sa).join(`
`)}function ZS(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function JS(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Sa(i){return i!==""}function Wh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Xh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const QS=/^[ \t]*#include +<([\w\d./]+)>/gm;function lu(i){return i.replace(QS,jS)}function jS(i,e){const t=je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return lu(t)}const eb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qh(i){return i.replace(eb,tb)}function tb(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Kh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const nb={1:"SHADOWMAP_TYPE_PCF",3:"SHADOWMAP_TYPE_VSM"};function ib(i){return nb[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const sb={302:"ENVMAP_MODE_REFRACTION"};function rb(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":sb[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const ab={0:"ENVMAP_BLENDING_MULTIPLY",1:"ENVMAP_BLENDING_MIX",2:"ENVMAP_BLENDING_ADD"};function ob(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ab[i.combine]||"ENVMAP_BLENDING_NONE"}function lb(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=ib(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=rb(t),d=ob(t),h=$S(t),f=ZS(r),m=s.createProgram();let v,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Sa).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Sa).join(`
`),g.length>0&&(g+=`
`)):(v=[Kh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sa).join(`
`),g=[Kh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?je.tonemapping_pars_fragment:"",t.toneMapping!==0?KS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,XS("linearToOutputTexel",t.outputColorSpace),YS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Sa).join(`
`)),a=lu(a),a=Wh(a,t),a=Xh(a,t),o=lu(o),o=Wh(o,t),o=Xh(o,t),a=qh(a),o=qh(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",t.glslVersion===kd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===kd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const x=p+v+a,E=p+g+o,y=Gh(s,s.VERTEX_SHADER,x),w=Gh(s,s.FRAGMENT_SHADER,E);s.attachShader(m,y),s.attachShader(m,w),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function T(P){if(i.debug.checkShaderErrors){const U=s.getProgramInfoLog(m)||"",B=s.getShaderInfoLog(y)||"",Y=s.getShaderInfoLog(w)||"",N=U.trim(),X=B.trim(),te=Y.trim();let W=!0,le=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,y,w);else{const $=Vh(s,y,"vertex"),ae=Vh(s,w,"fragment");We("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+N+`
`+$+`
`+ae)}else N!==""?Fe("WebGLProgram: Program Info Log:",N):(X===""||te==="")&&(le=!1);le&&(P.diagnostics={runnable:W,programLog:N,vertexShader:{log:X,prefix:v},fragmentShader:{log:te,prefix:g}})}s.deleteShader(y),s.deleteShader(w),_=new rl(s,m),M=JS(s,m)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let O=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(m,GS)),O},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=zS++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=w,this}let cb=0;class ub{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new db(e),t.set(e,n)),n}}class db{constructor(e){this.id=cb++,this.code=e,this.usedTimes=0}}function hb(i){return i===1030||i===37490||i===36285}function fb(i,e,t,n,s,r){const a=new Bu,o=new ub,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,M,O,P,U,B){const Y=P.fog,N=U.geometry,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?P.environment:null,te=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,W=e.get(_.envMap||X,te),le=h[_.type];let $=n.precision;_.precision!==null&&($=n.getMaxPrecision(_.precision),$!==_.precision&&Fe("WebGLProgram.getParameters:",_.precision,"not supported, using",$,"instead."));const ae=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,oe=ae!==void 0?ae.length:0;let De=0;N.morphAttributes.position!==void 0&&(De=1),N.morphAttributes.normal!==void 0&&(De=2),N.morphAttributes.color!==void 0&&(De=3);let de,k,ne,he;if(le){const we=Ni[le];de=we.vertexShader,k=we.fragmentShader}else{de=_.vertexShader,k=_.fragmentShader;const we=o.getVertexShaderStage(_),_t=o.getFragmentShaderStage(_);o.update(_,we,_t),ne=we.id,he=_t.id}const Te=i.getRenderTarget(),Se=i.state.buffers.depth.getReversed(),ke=U.isInstancedMesh===!0,Et=U.isBatchedMesh===!0,Ge=!!_.map,dt=!!_.matcap,mt=!!W,et=mt&&W.isPMREMTexture===!0,fn=!!_.aoMap,$t=!!_.lightMap,Un=!!_.bumpMap&&_.wireframe===!1,Nt=!!_.normalMap,Ci=!!_.displacementMap,nn=!!_.emissiveMap,Jn=!!_.metalnessMap,Qn=!!_.roughnessMap,jn=_.anisotropy>0,F=_.clearcoat>0,ei=_.diffuseRoughness>0,Pt=_.dispersion>0,Dt=_.retroreflectivity>0,Ee=_.iridescence>0,Zt=_.sheen>0,Ve=_.transmission>0,Ke=jn&&!!_.anisotropyMap,A=F&&!!_.clearcoatMap,S=F&&!!_.clearcoatNormalMap,G=F&&!!_.clearcoatRoughnessMap,ce=ei&&!!_.diffuseRoughnessMap,re=Ee&&!!_.iridescenceMap,ge=Ee&&!!_.iridescenceThicknessMap,ye=Zt&&!!_.sheenColorMap,j=Zt&&!!_.sheenRoughnessMap,ie=!!_.specularMap,xe=!!_.specularColorMap,C=!!_.specularIntensityMap,se=Ve&&!!_.transmissionMap,Z=Ve&&!!_.thicknessMap,ve=!!_.gradientMap,fe=!!_.alphaMap,_e=_.alphaTest>0,Be=!!_.alphaHash,Qe=!!_.extensions;let ue=0;_.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(ue=i.toneMapping);const He=et?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,Ze={shaderID:le,shaderType:_.type,shaderName:_.name,vertexShader:de,fragmentShader:k,defines:_.defines,customVertexShaderID:ne,customFragmentShaderID:he,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:$,batching:Et,batchingColor:Et&&U._colorsTexture!==null,instancing:ke,instancingColor:ke&&U.instanceColor!==null,instancingMorph:ke&&U.morphTexture!==null,outputColorSpace:Te===null?i.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ge,matcap:dt,envMap:mt,envMapMode:mt&&W.mapping,envMapPMREM:et,envMapMaxLod:et?He.length-1:null,envMapSize:et?He[0].width:null,aoMap:fn,lightMap:$t,bumpMap:Un,normalMap:Nt,displacementMap:Ci,emissiveMap:nn,normalMapObjectSpace:Nt&&_.normalMapType===1,normalMapTangentSpace:Nt&&_.normalMapType===0,packedNormalMap:Nt&&_.normalMapType===0&&hb(_.normalMap.format),metalnessMap:Jn,roughnessMap:Qn,anisotropy:jn,anisotropyMap:Ke,clearcoat:F,clearcoatMap:A,clearcoatNormalMap:S,clearcoatRoughnessMap:G,diffuseRoughness:ei,diffuseRoughnessMap:ce,dispersion:Pt,retroreflection:Dt,iridescence:Ee,iridescenceMap:re,iridescenceThicknessMap:ge,sheen:Zt,sheenColorMap:ye,sheenRoughnessMap:j,specularMap:ie,specularColorMap:xe,specularIntensityMap:C,transmission:Ve,transmissionMap:se,thicknessMap:Z,gradientMap:ve,opaque:_.transparent===!1&&_.blending===1&&_.alphaToCoverage===!1,alphaMap:fe,alphaTest:_e,alphaHash:Be,combine:_.combine,mapUv:Ge&&f(_.map.channel),aoMapUv:fn&&f(_.aoMap.channel),lightMapUv:$t&&f(_.lightMap.channel),bumpMapUv:Un&&f(_.bumpMap.channel),normalMapUv:Nt&&f(_.normalMap.channel),displacementMapUv:Ci&&f(_.displacementMap.channel),emissiveMapUv:nn&&f(_.emissiveMap.channel),metalnessMapUv:Jn&&f(_.metalnessMap.channel),roughnessMapUv:Qn&&f(_.roughnessMap.channel),anisotropyMapUv:Ke&&f(_.anisotropyMap.channel),clearcoatMapUv:A&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:re&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(_.sheenRoughnessMap.channel),specularMapUv:ie&&f(_.specularMap.channel),specularColorMapUv:xe&&f(_.specularColorMap.channel),specularIntensityMapUv:C&&f(_.specularIntensityMap.channel),transmissionMapUv:se&&f(_.transmissionMap.channel),thicknessMapUv:Z&&f(_.thicknessMap.channel),alphaMapUv:fe&&f(_.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Nt||jn),vertexNormals:!!N.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!N.attributes.uv&&(Ge||fe),fog:!!Y,useFog:_.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||N.attributes.normal===void 0&&Nt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Se,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:De,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:B.filter(we=>we.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:ue,decodeVideoTexture:Ge&&_.map.isVideoTexture===!0&&it.getTransfer(_.map.colorSpace)===xt,decodeVideoTextureEmissive:nn&&_.emissiveMap.isVideoTexture===!0&&it.getTransfer(_.emissiveMap.colorSpace)===xt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===2,flipSided:_.side===1,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Qe&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&_.extensions.multiDraw===!0||Et)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ze.vertexUv1s=l.has(1),Ze.vertexUv2s=l.has(2),Ze.vertexUv3s=l.has(3),l.clear(),Ze}function v(_){const M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(const O in _.defines)M.push(O),M.push(_.defines[O]);return _.isRawShaderMaterial===!1&&(g(M,_),p(M,_),M.push(i.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function g(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function p(_,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function x(_){const M=h[_.type];let O;if(M){const P=Ni[M];O=a0.clone(P.uniforms)}else O=_.uniforms;return O}function E(_,M){let O=u.get(M);return O!==void 0?++O.usedTimes:(O=new lb(i,M,_,s),c.push(O),u.set(M,O)),O}function y(_){if(--_.usedTimes===0){const M=c.indexOf(_);c[M]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function w(_){o.remove(_)}function T(){o.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:x,acquireProgram:E,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:T}}function pb(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function mb(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Yh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function $h(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,m,v,g,p){let x=i[e];return x===void 0?(x={id:h.id,object:h,geometry:f,material:m,materialVariant:a(h),groupOrder:v,renderOrder:h.renderOrder,z:g,group:p},i[e]=x):(x.id=h.id,x.object=h,x.geometry=f,x.material=m,x.materialVariant=a(h),x.groupOrder=v,x.renderOrder=h.renderOrder,x.z=g,x.group=p),e++,x}function l(h,f,m,v,g,p,x){x.reversedDepth===!0&&(g=-g);const E=o(h,f,m,v,g,p);m.transmission>0?n.push(E):m.transparent===!0?s.push(E):t.push(E)}function c(h,f,m,v,g,p){const x=o(h,f,m,v,g,p);m.transmission>0?n.unshift(x):m.transparent===!0?s.unshift(x):t.unshift(x)}function u(h,f){t.length>1&&t.sort(h||mb),n.length>1&&n.sort(f||Yh),s.length>1&&s.sort(f||Yh)}function d(){for(let h=e,f=i.length;h<f;h++){const m=i[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function gb(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new $h,i.set(n,[a])):s>=r.length?(a=new $h,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function _b(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new Oe};break;case"SpotLight":t={position:new D,direction:new D,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function xb(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let vb=0;function Sb(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function bb(i){const e=new _b,t=xb(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);const s=new D,r=new Xe,a=new Xe;function o(c){let u=0,d=0,h=0;for(let B=0;B<9;B++)n.probe[B].set(0,0,0);let f=0,m=0,v=0,g=0,p=0,x=0,E=0,y=0,w=0,T=0,_=0,M=0,O=0,P=0;c.sort(Sb);for(let B=0,Y=c.length;B<Y;B++){const N=c[B],X=N.color,te=N.intensity,W=N.distance;let le=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===1030?le=N.shadow.map.texture:le=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=X.r*te,d+=X.g*te,h+=X.b*te;else if(N.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(N.sh.coefficients[$],te);P++}else if(N.isSunLight){const $=e.get(N);if($.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const ae=N.shadow,oe=t.get(N);oe.shadowIntensity=ae.intensity,oe.shadowBias=ae.bias,oe.shadowNormalBias=ae.normalBias,oe.shadowRadius=ae.radius,oe.shadowMapSize.copy(ae.mapSize).multiply(ae.getFrameExtents()),n.sunShadow[m]=oe,n.sunShadowMap[m]=le;const De=ae.getViewportCount();for(let de=0;de<De;de++)n.sunShadowMatrix[v+de]=ae.getMatrix(de),n.sunShadowCascade[v+de]=ae._cascadeData[de];v+=De,m++}n.sun[f]=$,f++}else if(N.isDirectionalLight){const $=e.get(N);if($.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const ae=N.shadow,oe=t.get(N);oe.shadowIntensity=ae.intensity,oe.shadowBias=ae.bias,oe.shadowNormalBias=ae.normalBias,oe.shadowRadius=ae.radius,oe.shadowMapSize=ae.mapSize,n.directionalShadow[g]=oe,n.directionalShadowMap[g]=le,n.directionalShadowMatrix[g]=N.shadow.matrix,w++}n.directional[g]=$,g++}else if(N.isSpotLight){const $=e.get(N);$.position.setFromMatrixPosition(N.matrixWorld),$.color.copy(X).multiplyScalar(te),$.distance=W,$.coneCos=Math.cos(N.angle),$.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),$.decay=N.decay,n.spot[x]=$;const ae=N.shadow;if(N.map&&(n.spotLightMap[M]=N.map,M++,ae.updateMatrices(N),N.castShadow&&O++),n.spotLightMatrix[x]=ae.matrix,N.castShadow){const oe=t.get(N);oe.shadowIntensity=ae.intensity,oe.shadowBias=ae.bias,oe.shadowNormalBias=ae.normalBias,oe.shadowRadius=ae.radius,oe.shadowMapSize=ae.mapSize,n.spotShadow[x]=oe,n.spotShadowMap[x]=le,_++}x++}else if(N.isRectAreaLight){const $=e.get(N);$.color.copy(X).multiplyScalar(te),$.halfWidth.set(N.width*.5,0,0),$.halfHeight.set(0,N.height*.5,0),n.rectArea[E]=$,E++}else if(N.isPointLight){const $=e.get(N);if($.color.copy(N.color).multiplyScalar(N.intensity),$.distance=N.distance,$.decay=N.decay,N.castShadow){const ae=N.shadow,oe=t.get(N);oe.shadowIntensity=ae.intensity,oe.shadowBias=ae.bias,oe.shadowNormalBias=ae.normalBias,oe.shadowRadius=ae.radius,oe.shadowMapSize=ae.mapSize,oe.shadowCameraNear=ae.camera.near,oe.shadowCameraFar=ae.camera.far,n.pointShadow[p]=oe,n.pointShadowMap[p]=le,n.pointShadowMatrix[p]=N.shadow.matrix,T++}n.point[p]=$,p++}else if(N.isHemisphereLight){const $=e.get(N);$.skyColor.copy(N.color).multiplyScalar(te),$.groundColor.copy(N.groundColor).multiplyScalar(te),n.hemi[y]=$,y++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ae.LTC_FLOAT_1,n.rectAreaLTC2=Ae.LTC_FLOAT_2):(n.rectAreaLTC1=Ae.LTC_HALF_1,n.rectAreaLTC2=Ae.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;const U=n.hash;(U.sunLength!==f||U.directionalLength!==g||U.pointLength!==p||U.spotLength!==x||U.rectAreaLength!==E||U.hemiLength!==y||U.numSunShadows!==m||U.numDirectionalShadows!==w||U.numPointShadows!==T||U.numSpotShadows!==_||U.numSpotMaps!==M||U.numLightProbes!==P)&&(n.sun.length=f,n.directional.length=g,n.spot.length=x,n.rectArea.length=E,n.point.length=p,n.hemi.length=y,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+M-O,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=O,n.numLightProbes=P,U.sunLength=f,U.directionalLength=g,U.pointLength=p,U.spotLength=x,U.rectAreaLength=E,U.hemiLength=y,U.numSunShadows=m,U.numDirectionalShadows=w,U.numPointShadows=T,U.numSpotShadows=_,U.numSpotMaps=M,U.numLightProbes=P,n.version=vb++)}function l(c,u){let d=0,h=0,f=0,m=0,v=0,g=0;const p=u.matrixWorldInverse;for(let x=0,E=c.length;x<E;x++){const y=c[x];if(y.isSunLight){const w=n.sun[d];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(p),d++}else if(y.isDirectionalLight){const w=n.directional[h];w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),h++}else if(y.isSpotLight){const w=n.spot[m];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),m++}else if(y.isRectAreaLight){const w=n.rectArea[v];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(p),a.identity(),r.copy(y.matrixWorld),r.premultiply(p),a.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){const w=n.point[f];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){const w=n.hemi[g];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:n}}function Zh(i){const e=new bb(i),t=[],n=[],s=[];function r(d){u.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}const u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function yb(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Zh(i),e.set(s,[o])):r>=a.length?(o=new Zh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Mb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tb=`uniform sampler2D shadow_pass;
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
}`,Eb=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],wb=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Jh=new Xe,ga=new D,$c=new D;function Ab(i,e,t){let n=new Ua;const s=new qe,r=new qe,a=new Tt,o=new u0,l=new d0,c={},u=t.maxTextureSize,d={0:1,1:0,2:2},h=new Ds({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:Mb,fragmentShader:Tb}),f=h.clone();f.defines.HORIZONTAL_PASS=1;const m=new jt;m.setAttribute("position",new Kn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ut(m,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let p=this.type;this.render=function(T,_,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===2&&(Fe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=1);const O=i.getRenderTarget(),P=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),B=i.state;B.setBlending(0),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const Y=p!==this.type;Y&&_.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(X=>X.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,X=T.length;N<X;N++){const te=T[N],W=te.shadow;if(W===void 0){Fe("WebGLShadowMap:",te,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const le=W.getFrameExtents();s.multiply(le),r.copy(W.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/le.x),s.x=r.x*le.x,W.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/le.y),s.y=r.y*le.y,W.mapSize.y=r.y));const $=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=$,W.map===null||Y===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===3){if(te.isPointLight){Fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Ui(s.x,s.y,{format:1030,type:1016,minFilter:1006,magFilter:1006,generateMipmaps:!1}),W.map.texture.name=te.name+".shadowMap",W.map.depthTexture=new Wr(s.x,s.y,1015),W.map.depthTexture.name=te.name+".shadowMapDepth",W.map.depthTexture.format=1026,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=1003,W.map.depthTexture.magFilter=1003}else te.isPointLight?(W.map=new $u(s.x),W.map.depthTexture=new Kf(s.x,1014)):(W.map=new Ui(s.x,s.y),W.map.depthTexture=new Wr(s.x,s.y,1014)),W.map.depthTexture.name=te.name+".shadowMap",W.map.depthTexture.format=1026,this.type===1?(W.map.depthTexture.compareFunction=$?518:515,W.map.depthTexture.minFilter=1006,W.map.depthTexture.magFilter=1006):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=1003,W.map.depthTexture.magFilter=1003);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);const ae=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();te.isPointLight!==!0&&W.updateMatrices(te,M);const oe=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:M.layers;for(let De=0;De<ae;De++){const de=W.getCamera(De);if(te.isPointLight){const k=W.camera,ne=W.matrix,he=te.distance||k.far;he!==k.far&&(k.far=he,k.updateProjectionMatrix()),ga.setFromMatrixPosition(te.matrixWorld),k.position.copy(ga),$c.copy(k.position),$c.add(Eb[De]),k.up.copy(wb[De]),k.lookAt($c),k.updateMatrixWorld(),ne.makeTranslation(-ga.x,-ga.y,-ga.z),Jh.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),W._frustum.setFromProjectionMatrix(Jh,k.coordinateSystem,k.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,De),i.clear();else{De===0&&(i.setRenderTarget(W.map),i.clear());const k=W.getViewport(De);a.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),B.viewport(a)}n=W.getFrustum(De),y(_,M,de,te,oe,this.type)}W.isPointLightShadow!==!0&&this.type===3&&x(W,M),W.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(O,P,U)};function x(T,_){const M=e.update(v);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new Ui(s.x,s.y,{format:1030,type:1016}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(_,null,M,h,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(_,null,M,f,v,null)}function E(T,_,M,O){let P=null;const U=M.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(U!==void 0)P=U;else if(P=M.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const B=P.uuid,Y=_.uuid;let N=c[B];N===void 0&&(N={},c[B]=N);let X=N[Y];X===void 0&&(X=P.clone(),N[Y]=X,_.addEventListener("dispose",w)),P=X}if(P.visible=_.visible,P.wireframe=_.wireframe,O===3?P.side=_.shadowSide!==null?_.shadowSide:_.side:P.side=_.shadowSide!==null?_.shadowSide:d[_.side],P.alphaMap=_.alphaMap,P.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,P.map=_.map,P.clipShadows=_.clipShadows,P.clippingPlanes=_.clippingPlanes,P.clipIntersection=_.clipIntersection,P.displacementMap=_.displacementMap,P.displacementScale=_.displacementScale,P.displacementBias=_.displacementBias,P.wireframeLinewidth=_.wireframeLinewidth,P.linewidth=_.linewidth,M.isPointLight===!0&&P.isMeshDistanceMaterial===!0){const B=i.properties.get(P);B.light=M}return P}function y(T,_,M,O,P,U){if(T.visible===!1)return;if(T.layers.test(P)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&U===3)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,T.matrixWorld);const N=e.update(T),X=T.material;if(Array.isArray(X)){const te=N.groups;for(let W=0,le=te.length;W<le;W++){const $=te[W],ae=X[$.materialIndex];if(ae&&ae.visible){const oe=E(T,ae,O,U);T.onBeforeShadow(i,T,_,M,N,oe,$),i.renderBufferDirect(M,null,N,oe,T,$),T.onAfterShadow(i,T,_,M,N,oe,$)}}}else if(X.visible){const te=E(T,X,O,U);T.onBeforeShadow(i,T,_,M,N,te,null),i.renderBufferDirect(M,null,N,te,T,null),T.onAfterShadow(i,T,_,M,N,te,null)}}const Y=T.children;for(let N=0,X=Y.length;N<X;N++)y(Y[N],_,M,O,P,U)}function w(T){T.target.removeEventListener("dispose",w);for(const M in c){const O=c[M],P=T.target.uuid;P in O&&(O[P].dispose(),delete O[P])}}}function Rb(i,e){function t(){let C=!1;const se=new Tt;let Z=null;const ve=new Tt(0,0,0,0);return{setMask:function(fe){Z!==fe&&!C&&(i.colorMask(fe,fe,fe,fe),Z=fe)},setLocked:function(fe){C=fe},setClear:function(fe,_e,Be,Qe,ue){ue===!0&&(fe*=Qe,_e*=Qe,Be*=Qe),se.set(fe,_e,Be,Qe),ve.equals(se)===!1&&(i.clearColor(fe,_e,Be,Qe),ve.copy(se))},reset:function(){C=!1,Z=null,ve.set(-1,0,0,0)}}}function n(){let C=!1,se=!1,Z=null,ve=null,fe=null;return{setReversed:function(_e){if(se!==_e){const Be=e.get("EXT_clip_control");_e?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),se=_e;const Qe=fe;fe=null,this.setClear(Qe)}},getReversed:function(){return se},setTest:function(_e){_e?Se(i.DEPTH_TEST):ke(i.DEPTH_TEST)},setMask:function(_e){Z!==_e&&!C&&(i.depthMask(_e),Z=_e)},setFunc:function(_e){if(se&&(_e=pg[_e]),ve!==_e){switch(_e){case 0:i.depthFunc(i.NEVER);break;case 1:i.depthFunc(i.ALWAYS);break;case 2:i.depthFunc(i.LESS);break;case 3:i.depthFunc(i.LEQUAL);break;case 4:i.depthFunc(i.EQUAL);break;case 5:i.depthFunc(i.GEQUAL);break;case 6:i.depthFunc(i.GREATER);break;case 7:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ve=_e}},setLocked:function(_e){C=_e},setClear:function(_e){fe!==_e&&(fe=_e,se&&(_e=1-_e),i.clearDepth(_e))},reset:function(){C=!1,Z=null,ve=null,fe=null,se=!1}}}function s(){let C=!1,se=null,Z=null,ve=null,fe=null,_e=null,Be=null,Qe=null,ue=null;return{setTest:function(He){C||(He?Se(i.STENCIL_TEST):ke(i.STENCIL_TEST))},setMask:function(He){se!==He&&!C&&(i.stencilMask(He),se=He)},setFunc:function(He,Ze,we){(Z!==He||ve!==Ze||fe!==we)&&(i.stencilFunc(He,Ze,we),Z=He,ve=Ze,fe=we)},setOp:function(He,Ze,we){(_e!==He||Be!==Ze||Qe!==we)&&(i.stencilOp(He,Ze,we),_e=He,Be=Ze,Qe=we)},setLocked:function(He){C=He},setClear:function(He){ue!==He&&(i.clearStencil(He),ue=He)},reset:function(){C=!1,se=null,Z=null,ve=null,fe=null,_e=null,Be=null,Qe=null,ue=null}}}const r=new t,a=new n,o=new s;let l={};const c=new WeakMap;let u={},d={},h={},f=new WeakMap,m=[],v=null,g=!1,p=null,x=null,E=null,y=null,w=null,T=null,_=null,M=new Oe(0,0,0),O=0,P=!1,U=null,B=null,Y=null,N=null,X=null;const te=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,le=0;const $=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec($)[1]),W=le>=1):$.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),W=le>=2);let ae=null,oe={};const De=i.getParameter(i.SCISSOR_BOX),de=i.getParameter(i.VIEWPORT),k=new Tt().fromArray(De),ne=new Tt().fromArray(de);function he(C,se,Z,ve){const fe=new Uint8Array(4),_e=i.createTexture();i.bindTexture(C,_e),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<Z;Be++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,ve,0,i.RGBA,i.UNSIGNED_BYTE,fe):i.texImage2D(se+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,fe);return _e}const Te={};Te[i.TEXTURE_2D]=he(i.TEXTURE_2D,i.TEXTURE_2D,1),Te[i.TEXTURE_CUBE_MAP]=he(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Te[i.TEXTURE_2D_ARRAY]=he(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Te[i.TEXTURE_3D]=he(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Se(i.DEPTH_TEST),a.setFunc(3),Un(!1),Nt(1),Se(i.CULL_FACE),fn(0);function Se(C){u[C]!==!0&&(i.enable(C),u[C]=!0)}function ke(C){u[C]!==!1&&(i.disable(C),u[C]=!1)}function Et(C,se){return h[C]!==se?(i.bindFramebuffer(C,se),h[C]=se,C===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=se),C===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=se),!0):!1}function Ge(C,se){let Z=m,ve=!1;if(C){Z=f.get(se),Z===void 0&&(Z=[],f.set(se,Z));const fe=C.textures;if(Z.length!==fe.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let _e=0,Be=fe.length;_e<Be;_e++)Z[_e]=i.COLOR_ATTACHMENT0+_e;Z.length=fe.length,ve=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,ve=!0);ve&&i.drawBuffers(Z)}function dt(C){return v!==C?(i.useProgram(C),v=C,!0):!1}const mt={100:i.FUNC_ADD,101:i.FUNC_SUBTRACT,102:i.FUNC_REVERSE_SUBTRACT};mt[103]=i.MIN,mt[104]=i.MAX;const et={200:i.ZERO,201:i.ONE,202:i.SRC_COLOR,204:i.SRC_ALPHA,210:i.SRC_ALPHA_SATURATE,208:i.DST_COLOR,206:i.DST_ALPHA,203:i.ONE_MINUS_SRC_COLOR,205:i.ONE_MINUS_SRC_ALPHA,209:i.ONE_MINUS_DST_COLOR,207:i.ONE_MINUS_DST_ALPHA,211:i.CONSTANT_COLOR,212:i.ONE_MINUS_CONSTANT_COLOR,213:i.CONSTANT_ALPHA,214:i.ONE_MINUS_CONSTANT_ALPHA};function fn(C,se,Z,ve,fe,_e,Be,Qe,ue,He){if(C===0){g===!0&&(ke(i.BLEND),g=!1);return}if(g===!1&&(Se(i.BLEND),g=!0),C!==5){if(C!==p||He!==P){if((x!==100||w!==100)&&(i.blendEquation(i.FUNC_ADD),x=100,w=100),He)switch(C){case 1:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.ONE,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:We("WebGLState: Invalid blending: ",C);break}else switch(C){case 1:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case 3:We("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case 4:We("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:We("WebGLState: Invalid blending: ",C);break}E=null,y=null,T=null,_=null,M.set(0,0,0),O=0,p=C,P=He}return}fe=fe||se,_e=_e||Z,Be=Be||ve,(se!==x||fe!==w)&&(i.blendEquationSeparate(mt[se],mt[fe]),x=se,w=fe),(Z!==E||ve!==y||_e!==T||Be!==_)&&(i.blendFuncSeparate(et[Z],et[ve],et[_e],et[Be]),E=Z,y=ve,T=_e,_=Be),(Qe.equals(M)===!1||ue!==O)&&(i.blendColor(Qe.r,Qe.g,Qe.b,ue),M.copy(Qe),O=ue),p=C,P=!1}function $t(C,se){C.side===2?ke(i.CULL_FACE):Se(i.CULL_FACE);let Z=C.side===1;se&&(Z=!Z),Un(Z),C.blending===1&&C.transparent===!1?fn(0):fn(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);const ve=C.stencilWrite;o.setTest(ve),ve&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),nn(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?Se(i.SAMPLE_ALPHA_TO_COVERAGE):ke(i.SAMPLE_ALPHA_TO_COVERAGE)}function Un(C){U!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),U=C)}function Nt(C){C!==0?(Se(i.CULL_FACE),C!==B&&(C===1?i.cullFace(i.BACK):C===2?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ke(i.CULL_FACE),B=C}function Ci(C){C!==Y&&(W&&i.lineWidth(C),Y=C)}function nn(C,se,Z){C?(Se(i.POLYGON_OFFSET_FILL),(N!==se||X!==Z)&&(N=se,X=Z,a.getReversed()&&(se=-se,Z=-Z),i.polygonOffset(se,Z))):ke(i.POLYGON_OFFSET_FILL)}function Jn(C){C?Se(i.SCISSOR_TEST):ke(i.SCISSOR_TEST)}function Qn(C){C===void 0&&(C=i.TEXTURE0+te-1),ae!==C&&(i.activeTexture(C),ae=C)}function jn(C,se,Z){Z===void 0&&(ae===null?Z=i.TEXTURE0+te-1:Z=ae);let ve=oe[Z];ve===void 0&&(ve={type:void 0,texture:void 0},oe[Z]=ve),(ve.type!==C||ve.texture!==se)&&(ae!==Z&&(i.activeTexture(Z),ae=Z),i.bindTexture(C,se||Te[C]),ve.type=C,ve.texture=se)}function F(){const C=oe[ae];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function ei(){try{i.compressedTexImage2D(...arguments)}catch(C){We("WebGLState:",C)}}function Pt(){try{i.compressedTexImage3D(...arguments)}catch(C){We("WebGLState:",C)}}function Dt(){try{i.texSubImage2D(...arguments)}catch(C){We("WebGLState:",C)}}function Ee(){try{i.texSubImage3D(...arguments)}catch(C){We("WebGLState:",C)}}function Zt(){try{i.compressedTexSubImage2D(...arguments)}catch(C){We("WebGLState:",C)}}function Ve(){try{i.compressedTexSubImage3D(...arguments)}catch(C){We("WebGLState:",C)}}function Ke(){try{i.texStorage2D(...arguments)}catch(C){We("WebGLState:",C)}}function A(){try{i.texStorage3D(...arguments)}catch(C){We("WebGLState:",C)}}function S(){try{i.texImage2D(...arguments)}catch(C){We("WebGLState:",C)}}function G(){try{i.texImage3D(...arguments)}catch(C){We("WebGLState:",C)}}function ce(C){return d[C]!==void 0?d[C]:i.getParameter(C)}function re(C,se){d[C]!==se&&(i.pixelStorei(C,se),d[C]=se)}function ge(C){k.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),k.copy(C))}function ye(C){ne.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),ne.copy(C))}function j(C,se){let Z=c.get(se);Z===void 0&&(Z=new WeakMap,c.set(se,Z));let ve=Z.get(C);ve===void 0&&(ve=i.getUniformBlockIndex(se,C.name),i.uniformBlockBinding(se,ve,ve),Z.set(C,ve))}function ie(C,se,Z){const fe=c.get(se).get(C);l[fe]!==Z&&(i.bindBufferBase(i.UNIFORM_BUFFER,fe,Z),l[fe]=Z)}function xe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},ae=null,oe={},h={},l={},f=new WeakMap,m=[],v=null,g=!1,p=null,x=null,E=null,y=null,w=null,T=null,_=null,M=new Oe(0,0,0),O=0,P=!1,U=null,B=null,Y=null,N=null,X=null,k.set(0,0,i.canvas.width,i.canvas.height),ne.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Se,disable:ke,bindFramebuffer:Et,drawBuffers:Ge,useProgram:dt,setBlending:fn,setMaterial:$t,setFlipSided:Un,setCullFace:Nt,setLineWidth:Ci,setPolygonOffset:nn,setScissorTest:Jn,activeTexture:Qn,bindTexture:jn,unbindTexture:F,compressedTexImage2D:ei,compressedTexImage3D:Pt,texImage2D:S,texImage3D:G,pixelStorei:re,getParameter:ce,updateUBOMapping:j,uniformBlockBinding:ie,texStorage2D:Ke,texStorage3D:A,texSubImage2D:Dt,texSubImage3D:Ee,compressedTexSubImage2D:Zt,compressedTexSubImage3D:Ve,scissor:ge,viewport:ye,reset:xe}}function Cb(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new qe,u=new WeakMap,d=new Set;let h;const f=new WeakMap,m=new Set,v=new FinalizationRegistry(A=>m.delete(A));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(A,S){return g?new OffscreenCanvas(A,S):Ia("canvas")}function x(A,S,G){let ce=1;const re=Ke(A);if((re.width>G||re.height>G)&&(ce=G/Math.max(re.width,re.height)),ce<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const ge=Math.floor(ce*re.width),ye=Math.floor(ce*re.height);h===void 0&&(h=p(ge,ye));const j=S?p(ge,ye):h;return j.width=ge,j.height=ye,j.getContext("2d").drawImage(A,0,0,ge,ye),Fe("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+ge+"x"+ye+")."),j}else return"data"in A&&Fe("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),A;return A}function E(A){return A.generateMipmaps}function y(A){i.generateMipmap(A)}function w(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(A,S,G,ce,re,ge=!1){if(A!==null){if(i[A]!==void 0)return i[A];Fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ye;ce&&(ye=e.get("EXT_texture_norm16"),ye||Fe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=S;if(S===i.RED&&(G===i.FLOAT&&(j=i.R32F),G===i.HALF_FLOAT&&(j=i.R16F),G===i.UNSIGNED_BYTE&&(j=i.R8),G===i.UNSIGNED_SHORT&&ye&&(j=ye.R16_EXT),G===i.SHORT&&ye&&(j=ye.R16_SNORM_EXT)),S===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.R8UI),G===i.UNSIGNED_SHORT&&(j=i.R16UI),G===i.UNSIGNED_INT&&(j=i.R32UI),G===i.BYTE&&(j=i.R8I),G===i.SHORT&&(j=i.R16I),G===i.INT&&(j=i.R32I)),S===i.RG&&(G===i.FLOAT&&(j=i.RG32F),G===i.HALF_FLOAT&&(j=i.RG16F),G===i.UNSIGNED_BYTE&&(j=i.RG8),G===i.UNSIGNED_SHORT&&ye&&(j=ye.RG16_EXT),G===i.SHORT&&ye&&(j=ye.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RG8UI),G===i.UNSIGNED_SHORT&&(j=i.RG16UI),G===i.UNSIGNED_INT&&(j=i.RG32UI),G===i.BYTE&&(j=i.RG8I),G===i.SHORT&&(j=i.RG16I),G===i.INT&&(j=i.RG32I)),S===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGB8UI),G===i.UNSIGNED_SHORT&&(j=i.RGB16UI),G===i.UNSIGNED_INT&&(j=i.RGB32UI),G===i.BYTE&&(j=i.RGB8I),G===i.SHORT&&(j=i.RGB16I),G===i.INT&&(j=i.RGB32I)),S===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),G===i.UNSIGNED_INT&&(j=i.RGBA32UI),G===i.BYTE&&(j=i.RGBA8I),G===i.SHORT&&(j=i.RGBA16I),G===i.INT&&(j=i.RGBA32I)),S===i.RGB&&(G===i.UNSIGNED_SHORT&&ye&&(j=ye.RGB16_EXT),G===i.SHORT&&ye&&(j=ye.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),S===i.RGBA){const ie=ge?fl:it.getTransfer(re);G===i.FLOAT&&(j=i.RGBA32F),G===i.HALF_FLOAT&&(j=i.RGBA16F),G===i.UNSIGNED_BYTE&&(j=ie===xt?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&ye&&(j=ye.RGBA16_EXT),G===i.SHORT&&ye&&(j=ye.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function _(A,S){let G;return A?S===null||S===1014||S===1020?G=i.DEPTH24_STENCIL8:S===1015?G=i.DEPTH32F_STENCIL8:S===1012&&(G=i.DEPTH24_STENCIL8,Fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===1014||S===1020?G=i.DEPTH_COMPONENT24:S===1015?G=i.DEPTH_COMPONENT32F:S===1012&&(G=i.DEPTH_COMPONENT16),G}function M(A,S){return E(A)===!0||A.isFramebufferTexture&&A.minFilter!==1003&&A.minFilter!==1006?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function O(A){const S=new WeakRef(A);n.get(A).__ref=S,m.add(S),v.register(A,S,S)}function P(A){const S=n.get(A).__ref;S!==void 0&&(m.delete(S),v.unregister(S))}function U(A){Y(A.target)}function B(A){N(A.target)}function Y(A){A.removeEventListener("dispose",U),P(A),te(A),A.isVideoTexture&&u.delete(A),A.isHTMLTexture&&d.delete(A)}function N(A){A.removeEventListener("dispose",B),P(A),le(A)}function X(){for(const A of m){const S=A.deref();S!==void 0&&(S.isRenderTarget===!0?N(S):Y(S))}m.clear(),d.clear()}function te(A){const S=n.get(A);if(S.__webglInit===void 0)return;const G=A.source,ce=f.get(G);if(ce){const re=ce[S.__cacheKey];re.usedTimes--,re.usedTimes===0&&W(A),Object.keys(ce).length===0&&f.delete(G)}n.remove(A)}function W(A){const S=n.get(A);i.deleteTexture(S.__webglTexture);const G=A.source,ce=f.get(G);delete ce[S.__cacheKey],a.memory.textures--}function le(A){const S=n.get(A);S.__depthDisposeCallback&&S.__depthDisposeCallback();const G=A.depthTexture;if(G&&G.renderTarget===A&&Y(G),A.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(S.__webglFramebuffer[re]))for(let ge=0;ge<S.__webglFramebuffer[re].length;ge++)i.deleteFramebuffer(S.__webglFramebuffer[re][ge]);else i.deleteFramebuffer(S.__webglFramebuffer[re]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[re])}else{if(Array.isArray(S.__webglFramebuffer))for(let re=0;re<S.__webglFramebuffer.length;re++)i.deleteFramebuffer(S.__webglFramebuffer[re]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let re=0;re<S.__webglColorRenderbuffer.length;re++)S.__webglColorRenderbuffer[re]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[re]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const ce=A.textures;for(let re=0,ge=ce.length;re<ge;re++){const ye=n.get(ce[re]);ye.__webglTexture&&(i.deleteTexture(ye.__webglTexture),a.memory.textures--),n.remove(ce[re])}n.remove(A)}let $=0;function ae(){$=0}function oe(){return $}function De(A){$=A}function de(){const A=$;return A>=s.maxTextures&&Fe("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,A}function k(A){const S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.mipmapsAutoUpdate),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function ne(A,S){const G=n.get(A);if(A.isVideoTexture&&Zt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&G.__version!==A.version){const ce=A.image;if(ce===null)Fe("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)Fe("WebGLRenderer: Texture marked for update but image is incomplete");else{$t(G,A,S);return}}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+S)}function he(A,S){const G=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){$t(G,A,S);return}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+S)}function Te(A,S){const G=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){$t(G,A,S);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+S)}function Se(A,S){const G=n.get(A);if(A.version>0&&G.__version!==A.version){Un(G,A,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+S)}const ke={1e3:i.REPEAT,1001:i.CLAMP_TO_EDGE,1002:i.MIRRORED_REPEAT},Et={1003:i.NEAREST,1004:i.NEAREST_MIPMAP_NEAREST,1005:i.NEAREST_MIPMAP_LINEAR,1006:i.LINEAR,1007:i.LINEAR_MIPMAP_NEAREST,1008:i.LINEAR_MIPMAP_LINEAR},Ge={512:i.NEVER,519:i.ALWAYS,513:i.LESS,515:i.LEQUAL,514:i.EQUAL,518:i.GEQUAL,516:i.GREATER,517:i.NOTEQUAL};function dt(A,S){if(S.type===1015&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===1006||S.magFilter===1007||S.magFilter===1005||S.magFilter===1008||S.minFilter===1006||S.minFilter===1007||S.minFilter===1005||S.minFilter===1008)&&Fe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,ke[S.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,ke[S.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,ke[S.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Et[S.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Et[S.minFilter]),S.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Ge[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===1003||S.minFilter!==1005&&S.minFilter!==1008||S.type===1015&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function mt(A,S){let G=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",U),O(S));const ce=S.source;let re=f.get(ce);re===void 0&&(re={},f.set(ce,re));const ge=k(S);if(ge!==A.__cacheKey){re[ge]===void 0&&(re[ge]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),re[ge].usedTimes++;const ye=re[A.__cacheKey];ye!==void 0&&(re[A.__cacheKey].usedTimes--,ye.usedTimes===0&&W(S)),A.__cacheKey=ge,A.__webglTexture=re[ge].texture}return G}function et(A,S,G){return Math.floor(Math.floor(A/G)/S)}function fn(A,S,G,ce){const ge=A.updateRanges;if(ge.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,G,ce,S.data);else{ge.sort((C,se)=>C.start-se.start);let ye=0;for(let C=1;C<ge.length;C++){const se=ge[ye],Z=ge[C],ve=se.start+se.count,fe=et(Z.start,S.width,4),_e=et(se.start,S.width,4);Z.start<=ve+1&&fe===_e&&et(Z.start+Z.count-1,S.width,4)===fe?se.count=Math.max(se.count,Z.start+Z.count-se.start):(++ye,ge[ye]=Z)}ge.length=ye+1;const j=t.getParameter(i.UNPACK_ROW_LENGTH),ie=t.getParameter(i.UNPACK_SKIP_PIXELS),xe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let C=0,se=ge.length;C<se;C++){const Z=ge[C],ve=Math.floor(Z.start/4),fe=Math.ceil(Z.count/4),_e=ve%S.width,Be=Math.floor(ve/S.width),Qe=fe,ue=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,_e),t.pixelStorei(i.UNPACK_SKIP_ROWS,Be),t.texSubImage2D(i.TEXTURE_2D,0,_e,Be,Qe,ue,G,ce,S.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,j),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,xe)}}function $t(A,S,G){let ce=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ce=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ce=i.TEXTURE_3D);const re=mt(A,S),ge=S.source;t.bindTexture(ce,A.__webglTexture,i.TEXTURE0+G);const ye=n.get(ge);if(ge.version!==ye.__version||re===!0){if(t.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){const ue=it.getPrimaries(it.workingColorSpace),He=S.colorSpace===""?null:it.getPrimaries(S.colorSpace),Ze=S.colorSpace===""||ue===He?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let ie=x(S.image,!1,s.maxTextureSize);ie=Ve(S,ie);const xe=r.convert(S.format,S.colorSpace),C=r.convert(S.type);let se=T(S.internalFormat,xe,C,S.normalized,S.colorSpace,S.isVideoTexture);dt(ce,S);let Z;const ve=S.mipmaps,fe=S.isVideoTexture!==!0,_e=ye.__version===void 0||re===!0,Be=ge.dataReady,Qe=M(S,ie);if(S.isDepthTexture)se=_(S.format===1027,S.type),_e&&(fe?t.texStorage2D(i.TEXTURE_2D,1,se,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,se,ie.width,ie.height,0,xe,C,null));else if(S.isDataTexture)if(ve.length>0){fe&&_e&&t.texStorage2D(i.TEXTURE_2D,Qe,se,ve[0].width,ve[0].height);for(let ue=0,He=ve.length;ue<He;ue++)Z=ve[ue],fe?Be&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,Z.width,Z.height,xe,C,Z.data):t.texImage2D(i.TEXTURE_2D,ue,se,Z.width,Z.height,0,xe,C,Z.data);S.generateMipmaps=!1}else fe?(_e&&t.texStorage2D(i.TEXTURE_2D,Qe,se,ie.width,ie.height),Be&&fn(S,ie,xe,C)):t.texImage2D(i.TEXTURE_2D,0,se,ie.width,ie.height,0,xe,C,ie.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){fe&&_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Qe,se,ve[0].width,ve[0].height,ie.depth);for(let ue=0,He=ve.length;ue<He;ue++)if(Z=ve[ue],S.format!==1023)if(xe!==null)if(fe){if(Be)if(S.layerUpdates.size>0){const Ze=Lh(Z.width,Z.height,S.format,S.type);for(const we of S.layerUpdates){const _t=Z.data.subarray(we*Ze/Z.data.BYTES_PER_ELEMENT,(we+1)*Ze/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,we,Z.width,Z.height,1,xe,_t)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,Z.width,Z.height,ie.depth,xe,Z.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ue,se,Z.width,Z.height,ie.depth,0,Z.data,0,0);else Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?Be&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,Z.width,Z.height,ie.depth,xe,C,Z.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ue,se,Z.width,Z.height,ie.depth,0,xe,C,Z.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{fe&&_e&&t.texStorage2D(i.TEXTURE_2D,Qe,se,ve[0].width,ve[0].height);for(let ue=0,He=ve.length;ue<He;ue++)Z=ve[ue],S.format!==1023?xe!==null?fe?Be&&t.compressedTexSubImage2D(i.TEXTURE_2D,ue,0,0,Z.width,Z.height,xe,Z.data):t.compressedTexImage2D(i.TEXTURE_2D,ue,se,Z.width,Z.height,0,Z.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?Be&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,Z.width,Z.height,xe,C,Z.data):t.texImage2D(i.TEXTURE_2D,ue,se,Z.width,Z.height,0,xe,C,Z.data)}else if(S.isDataArrayTexture)if(fe){if(_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Qe,se,ie.width,ie.height,ie.depth),Be)if(S.layerUpdates.size>0){const ue=Lh(ie.width,ie.height,S.format,S.type);for(const He of S.layerUpdates){const Ze=ie.data.subarray(He*ue/ie.data.BYTES_PER_ELEMENT,(He+1)*ue/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,He,ie.width,ie.height,1,xe,C,Ze)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,xe,C,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,se,ie.width,ie.height,ie.depth,0,xe,C,ie.data);else if(S.isData3DTexture)fe?(_e&&t.texStorage3D(i.TEXTURE_3D,Qe,se,ie.width,ie.height,ie.depth),Be&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,xe,C,ie.data)):t.texImage3D(i.TEXTURE_3D,0,se,ie.width,ie.height,ie.depth,0,xe,C,ie.data);else if(S.isFramebufferTexture){if(_e)if(fe)t.texStorage2D(i.TEXTURE_2D,Qe,se,ie.width,ie.height);else{let ue=ie.width,He=ie.height;for(let Ze=0;Ze<Qe;Ze++)t.texImage2D(i.TEXTURE_2D,Ze,se,ue,He,0,xe,C,null),ue>>=1,He>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){const ue=i.canvas;if(ue.hasAttribute("layoutsubtree")||ue.setAttribute("layoutsubtree","true"),ie.parentNode!==ue){ue.appendChild(ie),d.add(S),ue.onpaint=He=>{const Ze=He.changedElements;for(const we of d)Ze.includes(we.image)&&(we.needsUpdate=!0)},ue.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ie);else{const Ze=i.RGBA,we=i.RGBA,_t=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ze,we,_t,ie)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ve.length>0){if(fe&&_e){const ue=Ke(ve[0]);t.texStorage2D(i.TEXTURE_2D,Qe,se,ue.width,ue.height)}for(let ue=0,He=ve.length;ue<He;ue++)Z=ve[ue],fe?Be&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,xe,C,Z):t.texImage2D(i.TEXTURE_2D,ue,se,xe,C,Z);S.generateMipmaps=!1}else if(fe){if(_e){const ue=Ke(ie);t.texStorage2D(i.TEXTURE_2D,Qe,se,ue.width,ue.height)}Be&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,xe,C,ie)}else t.texImage2D(i.TEXTURE_2D,0,se,xe,C,ie);E(S)&&S.mipmapsAutoUpdate===!0&&y(ce),ye.__version=ge.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function Un(A,S,G){if(S.image.length!==6)return;const ce=mt(A,S),re=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+G);const ge=n.get(re);if(re.version!==ge.__version||ce===!0){t.activeTexture(i.TEXTURE0+G);const ye=it.getPrimaries(it.workingColorSpace),j=S.colorSpace===""?null:it.getPrimaries(S.colorSpace),ie=S.colorSpace===""||ye===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);const xe=S.isCompressedTexture||S.image[0].isCompressedTexture,C=S.image[0]&&S.image[0].isDataTexture,se=[];for(let we=0;we<6;we++)!xe&&!C?se[we]=x(S.image[we],!0,s.maxCubemapSize):se[we]=C?S.image[we].image:S.image[we],se[we]=Ve(S,se[we]);const Z=se[0],ve=r.convert(S.format,S.colorSpace),fe=r.convert(S.type);let _e=T(S.internalFormat,ve,fe,S.normalized,S.colorSpace);const Be=S.isVideoTexture!==!0,Qe=ge.__version===void 0||ce===!0,ue=re.dataReady;let He=M(S,Z);dt(i.TEXTURE_CUBE_MAP,S);let Ze;if(S.isDepthTexture){if(_e=_(S.format===1027,S.type),Qe)if(Be)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,_e,Z.width,Z.height);else for(let we=0;we<6;we++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,_e,Z.width,Z.height,0,ve,fe,null)}else if(xe){Be&&Qe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,He,_e,Z.width,Z.height);for(let we=0;we<6;we++){Ze=se[we].mipmaps;for(let _t=0;_t<Ze.length;_t++){const sn=Ze[_t];S.format!==1023?ve!==null?Be?ue&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,_t,0,0,sn.width,sn.height,ve,sn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,_t,_e,sn.width,sn.height,0,sn.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,_t,0,0,sn.width,sn.height,ve,fe,sn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,_t,_e,sn.width,sn.height,0,ve,fe,sn.data)}}}else{if(Ze=S.mipmaps,Be&&Qe){Ze.length>0&&He++;const we=Ke(se[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,He,_e,we.width,we.height)}for(let we=0;we<6;we++)if(C){Be?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,se[we].width,se[we].height,ve,fe,se[we].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,_e,se[we].width,se[we].height,0,ve,fe,se[we].data);for(let _t=0;_t<Ze.length;_t++){const xs=Ze[_t].image[we].image;Be?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,_t+1,0,0,xs.width,xs.height,ve,fe,xs.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,_t+1,_e,xs.width,xs.height,0,ve,fe,xs.data)}}else{Be?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,ve,fe,se[we]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,_e,ve,fe,se[we]);for(let _t=0;_t<Ze.length;_t++){const sn=Ze[_t];Be?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,_t+1,0,0,ve,fe,sn.image[we]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,_t+1,_e,ve,fe,sn.image[we])}}}E(S)&&S.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),ge.__version=re.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function Nt(A,S,G,ce,re,ge){const ye=r.convert(G.format,G.colorSpace),j=r.convert(G.type),ie=T(G.internalFormat,ye,j,G.normalized,G.colorSpace),xe=n.get(S),C=n.get(G);if(C.__renderTarget=S,!xe.__hasExternalTextures){const se=Math.max(1,S.width>>ge),Z=Math.max(1,S.height>>ge);re===i.TEXTURE_3D||re===i.TEXTURE_2D_ARRAY?t.texImage3D(re,ge,ie,se,Z,S.depth,0,ye,j,null):t.texImage2D(re,ge,ie,se,Z,0,ye,j,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),Ee(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,re,C.__webglTexture,0,Dt(S)):(re===i.TEXTURE_2D||re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ce,re,C.__webglTexture,ge),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ci(A,S,G){if(i.bindRenderbuffer(i.RENDERBUFFER,A),S.depthBuffer){const ce=S.depthTexture,re=ce&&ce.isDepthTexture?ce.type:null,ge=_(S.stencilBuffer,re),ye=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ee(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Dt(S),ge,S.width,S.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt(S),ge,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ge,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ye,i.RENDERBUFFER,A)}else{const ce=S.textures;for(let re=0;re<ce.length;re++){const ge=ce[re],ye=r.convert(ge.format,ge.colorSpace),j=r.convert(ge.type),ie=T(ge.internalFormat,ye,j,ge.normalized,ge.colorSpace);Ee(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Dt(S),ie,S.width,S.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt(S),ie,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ie,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function nn(A,S,G){const ce=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const re=n.get(S.depthTexture);re.__renderTarget=S;const ge=ce?S.depthTexture.image[0]:S.depthTexture.image;(!re.__webglTexture||ge.width!==S.width||ge.height!==S.height)&&(ge.width=S.width,ge.height=S.height,S.depthTexture.needsUpdate=!0),ce?Se(S.depthTexture,0):ne(S.depthTexture,0);const ye=re.__webglTexture,j=Dt(S),ie=ce?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,xe=S.depthTexture.format===1027?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===1026)Ee(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,ie,ye,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,xe,ie,ye,0);else if(S.depthTexture.format===1027)Ee(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,ie,ye,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,xe,ie,ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Jn(A){const S=n.get(A),G=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){const ce=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ce){const re=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ce.removeEventListener("dispose",re)};ce.addEventListener("dispose",re),S.__depthDisposeCallback=re}S.__boundDepthTexture=ce}if(A.depthTexture&&!S.__autoAllocateDepthBuffer)if(G)for(let ce=0;ce<6;ce++)nn(S.__webglFramebuffer[ce],A,ce);else A.texture.mipmaps.length>0?nn(S.__webglFramebuffer[0],A,0):nn(S.__webglFramebuffer,A,0);else if(G){S.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ce]),S.__webglDepthbuffer[ce]===void 0)S.__webglDepthbuffer[ce]=i.createRenderbuffer(),Ci(S.__webglDepthbuffer[ce],A,!1);else{const re=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=S.__webglDepthbuffer[ce];i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,ge)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Ci(S.__webglDepthbuffer,A,!1);else{const re=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,ge)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Qn(A,S,G){const ce=n.get(A);S!==void 0&&Nt(ce.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Jn(A)}function jn(A){const S=A.texture,G=n.get(A),ce=n.get(S);A.addEventListener("dispose",B),O(A);const re=A.textures,ge=A.isWebGLCubeRenderTarget===!0,ye=re.length>1;if(ye||(ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture()),ce.__version=S.version,a.memory.textures++),ge){G.__webglFramebuffer=[];for(let j=0;j<6;j++)if(S.mipmaps.length>0){G.__webglFramebuffer[j]=[];for(let ie=0;ie<S.mipmaps.length;ie++)G.__webglFramebuffer[j][ie]=i.createFramebuffer()}else G.__webglFramebuffer[j]=i.createFramebuffer()}else{if(S.mipmaps.length>0){G.__webglFramebuffer=[];for(let j=0;j<S.mipmaps.length;j++)G.__webglFramebuffer[j]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(ye)for(let j=0,ie=re.length;j<ie;j++){const xe=n.get(re[j]);xe.__webglTexture===void 0&&(xe.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&Ee(A)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let j=0;j<re.length;j++){const ie=re[j];G.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[j]);const xe=r.convert(ie.format,ie.colorSpace),C=r.convert(ie.type),se=T(ie.internalFormat,xe,C,ie.normalized,ie.colorSpace,A.isXRRenderTarget===!0),Z=Dt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,se,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,G.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Ci(G.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ge){t.bindTexture(i.TEXTURE_CUBE_MAP,ce.__webglTexture),dt(i.TEXTURE_CUBE_MAP,S);for(let j=0;j<6;j++)if(S.mipmaps.length>0)for(let ie=0;ie<S.mipmaps.length;ie++)Nt(G.__webglFramebuffer[j][ie],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ie);else Nt(G.__webglFramebuffer[j],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);E(S)?y(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(ye){for(let j=0,ie=re.length;j<ie;j++){const xe=re[j],C=n.get(xe);let se=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(se=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,C.__webglTexture),dt(se,xe),Nt(G.__webglFramebuffer,A,xe,i.COLOR_ATTACHMENT0+j,se,0),E(xe)&&y(se)}t.unbindTexture()}else{let j=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(j=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(j,ce.__webglTexture),dt(j,S),S.mipmaps.length>0)for(let ie=0;ie<S.mipmaps.length;ie++)Nt(G.__webglFramebuffer[ie],A,S,i.COLOR_ATTACHMENT0,j,ie);else Nt(G.__webglFramebuffer,A,S,i.COLOR_ATTACHMENT0,j,0);E(S)?y(j):S.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&Jn(A)}function F(A){const S=A.textures;for(let G=0,ce=S.length;G<ce;G++){const re=S[G];if(E(re)&&re.mipmapsAutoUpdate===!0){const ge=w(A),ye=n.get(re).__webglTexture;t.bindTexture(ge,ye),y(ge),t.unbindTexture()}}}const ei=[];function Pt(A){if(A.samples>0){if(Ee(A)===!1){const S=A.textures,G=A.width,ce=A.height;let re=i.COLOR_BUFFER_BIT;const ge=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=n.get(A),j=S.length>1;if(j)for(let xe=0;xe<S.length;xe++)t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let xe=0;xe<S.length;xe++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(re|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(re|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ye.__webglColorRenderbuffer[xe]);const C=n.get(S[xe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,C,0)}i.blitFramebuffer(0,0,G,ce,0,0,G,ce,re,i.NEAREST),l===!0&&(ei.length=0,ei.push(i.COLOR_ATTACHMENT0+xe),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&ei.push(ge),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ei))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let xe=0;xe<S.length;xe++){t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,ye.__webglColorRenderbuffer[xe]);const C=n.get(S[xe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,C,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){const S=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Dt(A){return Math.min(s.maxSamples,A.samples)}function Ee(A){const S=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Zt(A){const S=a.render.frame;u.get(A)!==S&&(u.set(A,S),A.update())}function Ve(A,S){const G=A.colorSpace,ce=A.format,re=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||G!==$n&&G!==""&&(it.getTransfer(G)===xt?(ce!==1023||re!==1009)&&Fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):We("WebGLTextures: Unsupported texture color space:",G)),S}function Ke(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=de,this.resetTextureUnits=ae,this.getTextureUnits=oe,this.setTextureUnits=De,this.setTexture2D=ne,this.setTexture2DArray=he,this.setTexture3D=Te,this.setTextureCube=Se,this.rebindTextures=Qn,this.setupRenderTarget=jn,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=Jn,this.setupFrameBufferTexture=Nt,this.useMultisampledRTT=Ee,this.dispose=X}function Lb(i,e){function t(n,s=""){let r;const a=it.getTransfer(s);if(n===1009)return i.UNSIGNED_BYTE;if(n===1017)return i.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return i.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return i.BYTE;if(n===1011)return i.SHORT;if(n===1012)return i.UNSIGNED_SHORT;if(n===1013)return i.INT;if(n===1014)return i.UNSIGNED_INT;if(n===1015)return i.FLOAT;if(n===1016)return i.HALF_FLOAT;if(n===1021)return i.ALPHA;if(n===1022)return i.RGB;if(n===1023)return i.RGBA;if(n===1026)return i.DEPTH_COMPONENT;if(n===1027)return i.DEPTH_STENCIL;if(n===1028)return i.RED;if(n===1029)return i.RED_INTEGER;if(n===1030)return i.RG;if(n===1031)return i.RG_INTEGER;if(n===1033)return i.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779)if(a===xt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===33776)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===33776)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===35840||n===35841||n===35842||n===35843)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===35840)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===36196||n===37492)return a===xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===37496)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return r.COMPRESSED_R11_EAC;if(n===37489)return r.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return r.COMPRESSED_RG11_EAC;if(n===37491)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===37808)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===36492||n===36494||n===36495)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===36492)return a===xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===36283||n===36284||n===36285||n===36286)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===36283)return r.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===1020?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Pb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Db=`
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

}`;class Ib{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Yf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Ds({vertexShader:Pb,fragmentShader:Db,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ut(new En(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Nb extends dr{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,m=null;const v=typeof XRWebGLBinding<"u",g=new Ib,p={},x=t.getContextAttributes();let E=null,y=null;const w=[],T=[],_=new qe;let M=null,O=null;const P=new On;P.viewport=new Tt;const U=new On;U.viewport=new Tt;const B=[P,U],Y=new F0;let N=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let ne=w[k];return ne===void 0&&(ne=new Ac,w[k]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(k){let ne=w[k];return ne===void 0&&(ne=new Ac,w[k]=ne),ne.getGripSpace()},this.getHand=function(k){let ne=w[k];return ne===void 0&&(ne=new Ac,w[k]=ne),ne.getHandSpace()};function te(k){const ne=T.indexOf(k.inputSource);if(ne===-1)return;const he=w[ne];he!==void 0&&(he.update(k.inputSource,k.frame,c||a),he.dispatchEvent({type:k.type,data:k.inputSource}))}function W(){s.removeEventListener("select",te),s.removeEventListener("selectstart",te),s.removeEventListener("selectend",te),s.removeEventListener("squeeze",te),s.removeEventListener("squeezestart",te),s.removeEventListener("squeezeend",te),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",le);for(let k=0;k<w.length;k++){const ne=T[k];ne!==null&&(T[k]=null,w[k].disconnect(ne))}N=null,X=null,g.reset();for(const k in p)delete p[k];if(e.setRenderTarget(E),f=null,h=null,d=null,s=null,y=null,de.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(_.width,_.height,!1),O!==null){const k=O.camera;k.fov=O.fov,k.zoom=O.zoom,k.updateProjectionMatrix(),O=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&Fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){o=k,n.isPresenting===!0&&Fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",te),s.addEventListener("selectstart",te),s.addEventListener("selectend",te),s.addEventListener("squeeze",te),s.addEventListener("squeezestart",te),s.addEventListener("squeezeend",te),s.addEventListener("end",W),s.addEventListener("inputsourceschange",le),x.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let he=null,Te=null,Se=null;x.depth&&(Se=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=x.stencil?1027:1026,Te=x.stencil?1020:1014);const ke={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(ke),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new Ui(h.textureWidth,h.textureHeight,{format:1023,type:1009,depthTexture:new Wr(h.textureWidth,h.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const he={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,he),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Ui(f.framebufferWidth,f.framebufferHeight,{format:1023,type:1009,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),de.setContext(s),de.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function le(k){for(let ne=0;ne<k.removed.length;ne++){const he=k.removed[ne],Te=T.indexOf(he);Te>=0&&(T[Te]=null,w[Te].disconnect(he))}for(let ne=0;ne<k.added.length;ne++){const he=k.added[ne];let Te=T.indexOf(he);if(Te===-1){for(let ke=0;ke<w.length;ke++)if(ke>=T.length){T.push(he),Te=ke;break}else if(T[ke]===null){T[ke]=he,Te=ke;break}if(Te===-1)break}const Se=w[Te];Se&&Se.connect(he)}}function $(k,ne){ne===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(ne.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let ne=k.near,he=k.far;g.texture!==null&&(g.depthNear>0&&(ne=g.depthNear),g.depthFar>0&&(he=g.depthFar)),Y.near=U.near=P.near=ne,Y.far=U.far=P.far=he,(N!==Y.near||X!==Y.far)&&(s.updateRenderState({depthNear:Y.near,depthFar:Y.far}),N=Y.near,X=Y.far),Y.layers.mask=k.layers.mask|6,P.layers.mask=Y.layers.mask&-5,U.layers.mask=Y.layers.mask&-3;const Te=k.parent,Se=Y.cameras;$(Y,Te);for(let ke=0;ke<Se.length;ke++)$(Se[ke],Te);Y.projectionMatrix.copy(P.projectionMatrix),Y.projectionMatrixInverse.copy(P.projectionMatrixInverse),O===null&&k.isPerspectiveCamera&&(O={camera:k,fov:k.fov,zoom:k.zoom}),ae(k,Y,Te)};function ae(k,ne,he){he===null?k.matrix.copy(ne.matrixWorld):(k.matrix.copy(he.matrixWorld),k.matrix.invert(),k.matrix.multiply(ne.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(ne.projectionMatrix),k.projectionMatrixInverse.copy(ne.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=Vr*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return Y},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(k){l=k,h!==null&&(h.fixedFoveation=k),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=k)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(Y)},this.getCameraTexture=function(k){return p[k]};let oe=null;function De(k,ne){if(u=ne.getViewerPose(c||a),m=ne,u!==null){const he=u.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let Te=!1;he.length!==Y.cameras.length&&(Y.cameras.length=0,Te=!0);for(let Ge=0;Ge<he.length;Ge++){const dt=he[Ge];let mt=null;if(f!==null)mt=f.getViewport(dt);else{const fn=d.getViewSubImage(h,dt);mt=fn.viewport,Ge===0&&(e.setRenderTargetTextures(y,fn.colorTexture,fn.depthStencilTexture),e.setRenderTarget(y))}let et=B[Ge];et===void 0&&(et=new On,et.layers.enable(Ge),et.viewport=new Tt,B[Ge]=et),et.matrix.fromArray(dt.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(dt.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(mt.x,mt.y,mt.width,mt.height),Ge===0&&(Y.matrix.copy(et.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale)),Te===!0&&Y.cameras.push(et)}const Se=s.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=n.getBinding();const Ge=d.getDepthInformation(he[0]);Ge&&Ge.isValid&&Ge.texture&&g.init(Ge,s.renderState)}if(Se&&Se.includes("camera-access")&&v){e.state.unbindTexture(),d=n.getBinding();for(let Ge=0;Ge<he.length;Ge++){const dt=he[Ge].camera;if(dt){let mt=p[dt];mt||(mt=new Yf,p[dt]=mt);const et=d.getCameraImage(dt);mt.sourceTexture=et}}}}for(let he=0;he<w.length;he++){const Te=T[he],Se=w[he];Te!==null&&Se!==void 0&&Se.update(Te,ne,c||a)}oe&&oe(k,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),m=null}const de=new tp;de.setAnimationLoop(De),this.setAnimationLoop=function(k){oe=k},this.dispose=function(){}}}const Ub=new Xe,dp=new Ye;dp.set(-1,0,0,0,1,0,0,0,1);function Fb(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,$f(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,x,E,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),h(g,p),p.isMeshPhysicalMaterial&&f(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,x,E):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===1&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===1&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const x=e.get(p),E=x.envMap,y=x.envMapRotation;E&&(g.envMap.value=E,g.envMapRotation.value.setFromMatrix4(Ub.makeRotationFromEuler(y)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(dp),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,x,E){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=E*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function h(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,x){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===1&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const x=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ob(i,e,t,n){let s={},r={};function a(x,E){const y=E.program;n.uniformBlockBinding(x,y,s[x.id])}function o(x,E){let y=s[x.id];y===void 0&&(m(x),y=l(x),s[x.id]=y,x.addEventListener("dispose",g));const w=E.program;n.updateUBOMapping(x,w);const T=e.render.frame;r[x.id]!==T&&(c(x),r[x.id]=T)}function l(x){const E=i.createBuffer(),y=x.__size,w=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,y,w),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(x){const E=s[x.id],y=x.uniforms,w=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let T=0,_=y.length;T<_;T++){const M=y[T];if(Array.isArray(M))for(let O=0,P=M.length;O<P;O++)u(M[O],T,O,w);else u(M,T,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(x,E,y,w){if(h(x,E,y,w)===!0){const T=x.__offset,_=x.value;if(Array.isArray(_)){let M=0;for(let O=0;O<_.length;O++){const P=_[O],U=v(P,!0);d(P,x.__data,M),M+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,x.__data)}}function d(x,E,y){typeof x=="number"||typeof x=="boolean"?E[y]=x:x.isMatrix3?(E[y]=x.elements[0],E[y+1]=x.elements[1],E[y+2]=x.elements[2],E[y+3]=0,E[y+4]=x.elements[3],E[y+5]=x.elements[4],E[y+6]=x.elements[5],E[y+7]=0,E[y+8]=x.elements[6],E[y+9]=x.elements[7],E[y+10]=x.elements[8],E[y+11]=0):ArrayBuffer.isView(x)?E.set(x.subarray(0,E.length-y),y):x.toArray(E,y)}function h(x,E,y,w){const T=x.value,_=E+"_"+y;if(Array.isArray(T)){w[_]===void 0&&(w[_]=[]);const M=w[_];let O=!1;for(let P=0;P<T.length;P++)f(T[P],M,P)===!0&&(O=!0);return O}return f(T,w,_)}function f(x,E,y){if(E[y]===void 0)return typeof x=="number"||typeof x=="boolean"?E[y]=x:ArrayBuffer.isView(x)?E[y]=x.slice():E[y]=x.clone(),!0;{const w=E[y];if(typeof x=="number"||typeof x=="boolean"){if(w!==x)return E[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(w.equals(x)===!1)return w.copy(x),!0}}return!1}function m(x){const E=x.uniforms;let y=0;const w=16;for(let _=0,M=E.length;_<M;_++){const O=Array.isArray(E[_])?E[_]:[E[_]];for(let P=0,U=O.length;P<U;P++){const B=O[P],Y=Array.isArray(B.value)?B.value:[B.value],N=Array.isArray(E[_])||Array.isArray(B.value);let X=y;for(let W=0,le=Y.length;W<le;W++){const $=Y[W],ae=v($,N),oe=y%w,De=oe%ae.boundary,de=oe+De;y+=De,de!==0&&w-de<ae.storage&&(y+=w-de),W===0&&(X=y),y+=ae.storage}const te=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new te((y-X)/Float32Array.BYTES_PER_ELEMENT),B.__offset=X}}const T=y%w;return T>0&&(y+=w-T),x.__size=y,x.__cache={},this}function v(x,E){const y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?Fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):Fe("WebGLRenderer: Unsupported uniform value type.",x),E===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(x){const E=x.target;E.removeEventListener("dispose",g),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(const x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:p}}const Bb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Pi=null;function kb(){return Pi===null&&(Pi=new ku(Bb,16,16,1030,1016),Pi.name="DFG_LUT",Pi.minFilter=1006,Pi.magFilter=1006,Pi.wrapS=1001,Pi.wrapT=1001,Pi.generateMipmaps=!1,Pi.needsUpdate=!0),Pi}class Hb{constructor(e={}){const{canvas:t=hg(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=1009}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const v=f,g=new Set([1033,1031,1029]),p=new Set([1009,1014,1012,1020,1017,1018]),x=new Uint32Array(4),E=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let w=null,T=null;const _=[],M=[];let O=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const P=this;let U=!1,B=null,Y=null,N=null,X=null;this._outputColorSpace=Ot;let te=0,W=0,le=null,$=-1,ae=null;const oe=new Tt,De=new Tt;let de=null;const k=new Oe(0);let ne=0,he=t.width,Te=t.height,Se=1,ke=null,Et=null;const Ge=new Tt(0,0,he,Te),dt=new Tt(0,0,he,Te);let mt=!1;const et=new Ua,fn=new zu;let $t=!1,Un=!1;const Nt=new Xe,Ci=new D,nn=new Tt,Jn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Qn=!1;function jn(){return le===null?Se:1}let F=n;function ei(b,I){return t.getContext(b,I)}let Pt,Dt,Ee,Zt,Ve,Ke,A,S,G,ce,re,ge,ye,j,ie,xe,C,se,Z,ve,fe,_e,Be;try{const b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r187"),t.addEventListener("webglcontextlost",He,!1),t.addEventListener("webglcontextrestored",Ze,!1),t.addEventListener("webglcontextcreationerror",we,!1),F===null){const I="webgl2";if(F=ei(I,b),F===null)throw ei(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qe()}catch(b){throw t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",Ze,!1),t.removeEventListener("webglcontextcreationerror",we,!1),We("WebGLRenderer: "+b.message),b}function Qe(){Pt=new Vv(F),Pt.init(),fe=new Lb(F,Pt),Dt=new Dv(F,Pt,e,fe),Ee=new Rb(F,Pt),Dt.reversedDepthBuffer&&h&&Ee.buffers.depth.setReversed(!0),Y=F.createFramebuffer(),N=F.createFramebuffer(),X=F.createFramebuffer(),Zt=new qv(F),Ve=new pb,Ke=new Cb(F,Pt,Ee,Ve,Dt,fe,Zt),A=new zv(P),S=new Y0(F),_e=new Lv(F,S),G=new Wv(F,S,Zt,_e),ce=new Yv(F,G,S,_e,Zt),se=new Kv(F,Dt,Ke),ie=new Iv(Ve),re=new fb(P,A,Pt,Dt,_e,ie),ge=new Fb(P,Ve),ye=new gb,j=new yb(Pt),C=new Cv(P,A,Ee,ce,m,l),xe=new Ab(P,ce,Dt),Be=new Ob(F,Zt,Dt,Ee),Z=new Pv(F,Pt,Zt),ve=new Xv(F,Pt,Zt),Zt.programs=re.programs,P.capabilities=Dt,P.extensions=Pt,P.properties=Ve,P.renderLists=ye,P.shadowMap=xe,P.state=Ee,P.info=Zt}v!==1009&&(O=new Zv(v,t.width,t.height,o,s,r));const ue=new Nb(P,F);this.xr=ue,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const b=Pt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Pt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(b){b!==void 0&&(Se=b,this.setSize(he,Te,!1))},this.getSize=function(b){return b.set(he,Te)},this.setSize=function(b,I,K=!0){if(ue.isPresenting){Fe("WebGLRenderer: Can't change size while VR device is presenting.");return}he=b,Te=I,t.width=Math.floor(b*Se),t.height=Math.floor(I*Se),K===!0&&(t.style.width=b+"px",t.style.height=I+"px"),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,b,I)},this.getDrawingBufferSize=function(b){return b.set(he*Se,Te*Se).floor()},this.setDrawingBufferSize=function(b,I,K){he=b,Te=I,Se=K,t.width=Math.floor(b*K),t.height=Math.floor(I*K),this.setViewport(0,0,b,I)},this.setEffects=function(b){if(v===1009){We("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let I=0;I<b.length;I++)if(b[I].isOutputPass===!0){Fe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(oe)},this.getViewport=function(b){return b.copy(Ge)},this.setViewport=function(b,I,K,H){b.isVector4?Ge.set(b.x,b.y,b.z,b.w):Ge.set(b,I,K,H),Ee.viewport(oe.copy(Ge).multiplyScalar(jn()).round())},this.getScissor=function(b){return b.copy(dt)},this.setScissor=function(b,I,K,H){b.isVector4?dt.set(b.x,b.y,b.z,b.w):dt.set(b,I,K,H),Ee.scissor(De.copy(dt).multiplyScalar(jn()).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(b){Ee.setScissorTest(mt=b)},this.setOpaqueSort=function(b){ke=b},this.setTransparentSort=function(b){Et=b},this.getClearColor=function(b){return b.copy(C.getClearColor())},this.setClearColor=function(){C.setClearColor(...arguments)},this.getClearAlpha=function(){return C.getClearAlpha()},this.setClearAlpha=function(){C.setClearAlpha(...arguments)},this.clear=function(b=!0,I=!0,K=!0){let H=0;if(b){let z=!1;if(le!==null){const Me=le.texture.format;z=g.has(Me)}if(z){const Me=le.texture.type,Pe=p.has(Me),be=C.getClearColor(),Re=C.getClearAlpha(),Ue=be.r,$e=be.g,at=be.b;Pe?(x[0]=Ue,x[1]=$e,x[2]=at,x[3]=Re,F.clearBufferuiv(F.COLOR,0,x)):(E[0]=Ue,E[1]=$e,E[2]=at,E[3]=Re,F.clearBufferiv(F.COLOR,0,E))}else H|=F.COLOR_BUFFER_BIT}I&&(H|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(H|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&F.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),B=b},this.dispose=function(){t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",Ze,!1),t.removeEventListener("webglcontextcreationerror",we,!1),C.dispose(),ye.dispose(),j.dispose(),Ke.dispose(),Ve.dispose(),A.dispose(),ce.dispose(),G.dispose(),_e.dispose(),Be.dispose(),re.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",Rd),ue.removeEventListener("sessionend",Cd),zs.stop()};function He(b){b.preventDefault(),pl("WebGLRenderer: Context Lost."),U=!0}function Ze(){pl("WebGLRenderer: Context Restored."),U=!1;const b=Zt.autoReset,I=xe.enabled,K=xe.autoUpdate,H=xe.needsUpdate,z=xe.type;Qe(),Zt.autoReset=b,xe.enabled=I,xe.autoUpdate=K,xe.needsUpdate=H,xe.type=z}function we(b){We("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function _t(b){const I=b.target;I.removeEventListener("dispose",_t),sn(I)}function sn(b){xs(b),Ve.remove(b)}function xs(b){const I=Ve.get(b).programs;I!==void 0&&(I.forEach(function(K){re.releaseProgram(K)}),b.isShaderMaterial&&re.releaseShaderCache(b))}this.renderBufferDirect=function(b,I,K,H,z,Me){I===null&&(I=Jn);const Pe=z.isMesh&&z.matrixWorld.determinantAffine()<0,be=sg(b,I,K,H,z);Ee.setMaterial(H,Pe);let Re=K.index,Ue=1;if(H.wireframe===!0){if(Re=G.getWireframeAttribute(K),Re===void 0)return;Ue=2}const $e=K.drawRange,at=K.attributes.position;let Ie=$e.start*Ue,ot=($e.start+$e.count)*Ue;Me!==null&&(Ie=Math.max(Ie,Me.start*Ue),ot=Math.min(ot,(Me.start+Me.count)*Ue)),Re!==null?(Ie=Math.max(Ie,0),ot=Math.min(ot,Re.count)):at!=null&&(Ie=Math.max(Ie,0),ot=Math.min(ot,at.count));const qt=ot-Ie;if(qt<0||qt===1/0)return;_e.setup(z,H,be,K,Re);let Rt,wt=Z;if(Re!==null&&(Rt=S.get(Re),wt=ve,wt.setIndex(Rt)),z.isMesh)H.wireframe===!0?(Ee.setLineWidth(H.wireframeLinewidth*jn()),wt.setMode(F.LINES)):wt.setMode(F.TRIANGLES);else if(z.isLine){let Sn=H.linewidth;Sn===void 0&&(Sn=1),Ee.setLineWidth(Sn*jn()),z.isLineSegments?wt.setMode(F.LINES):z.isLineLoop?wt.setMode(F.LINE_LOOP):wt.setMode(F.LINE_STRIP)}else z.isPoints?wt.setMode(F.POINTS):z.isSprite&&wt.setMode(F.TRIANGLES);if(z.isBatchedMesh)if(Pt.get("WEBGL_multi_draw"))wt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Sn=z._multiDrawStarts,Ne=z._multiDrawCounts,wn=z._multiDrawCount,pt=Re?S.get(Re).bytesPerElement:1,Vs=Ve.get(H).currentProgram.getUniforms();for(let bn=0;bn<wn;bn++)Vs.setValue(F,"_gl_DrawID",bn),wt.render(Sn[bn]/pt,Ne[bn])}else if(z.isInstancedMesh)wt.renderInstances(Ie,qt,z.count);else if(K.isInstancedBufferGeometry){const Sn=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ne=Math.min(K.instanceCount,Sn);wt.renderInstances(Ie,qt,Ne)}else wt.render(Ie,qt)};function Ad(b,I,K,H){B!==null&&b.isNodeMaterial&&B.setObject(H,b),$t===!0&&ie.setState(b,K,!1),b.transparent===!0&&b.side===2&&b.forceSinglePass===!1?(b.side=1,b.needsUpdate=!0,sa(b,I,H),b.side=0,b.needsUpdate=!0,sa(b,I,H),b.side=2):sa(b,I,H)}this.compile=function(b,I,K=null){K===null&&(K=b),B!==null&&B.renderStart(b,I,K),T=j.get(K),T.init(I),M.push(T),K.traverseVisible(function(z){z.isLight&&z.layers.test(I.layers)&&(T.pushLight(z),z.castShadow&&T.pushShadow(z))}),b!==K&&b.traverseVisible(function(z){z.isLight&&z.layers.test(I.layers)&&(T.pushLight(z),z.castShadow&&T.pushShadow(z))}),T.setupLights(),B!==null&&B.updateLights(T.state.lightsArray),Un=this.localClippingEnabled,$t=ie.init(this.clippingPlanes,Un),$t===!0&&ie.setGlobalState(this.clippingPlanes,I),B!==null&&xe.render(T.state.shadowsArray,K,I);const H=new Set;return b.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const Me=z.material;if(Me)if(Array.isArray(Me))for(let Pe=0;Pe<Me.length;Pe++){const be=Me[Pe];Ad(be,K,I,z),H.add(be)}else Ad(Me,K,I,z),H.add(Me)}),T=M.pop(),B!==null&&B.renderEnd(),H},this.compileAsync=function(b,I,K=null){const H=this.compile(b,I,K);return new Promise(z=>{function Me(){if(H.forEach(function(Pe){const Re=Ve.get(Pe).currentProgram;(Re===void 0||Re.isReady())&&H.delete(Pe)}),H.size===0){z(b);return}setTimeout(Me,10)}Pt.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let Sc=null;function ng(b){Sc&&Sc(b)}function Rd(){zs.stop()}function Cd(){zs.start()}const zs=new tp;zs.setAnimationLoop(ng),typeof self<"u"&&zs.setContext(self),this.setAnimationLoop=function(b){Sc=b,ue.setAnimationLoop(b),b===null?zs.stop():zs.start()},ue.addEventListener("sessionstart",Rd),ue.addEventListener("sessionend",Cd),this.render=function(b,I){if(I!==void 0&&I.isCamera!==!0){We("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;B!==null&&B.renderStart(b,I);const K=ue.enabled===!0&&ue.isPresenting===!0,H=O!==null&&(le===null||K)&&O.begin(P,le);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(I),I=ue.getCamera()),b.isScene===!0&&b.onBeforeRender(P,b,I,le),T=j.get(b,M.length),T.init(I),T.state.textureUnits=Ke.getTextureUnits(),M.push(T),Nt.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?fn.setFromArrayCamera(I):et.setFromProjectionMatrix(Nt,2e3,I.reversedDepth),Un=this.localClippingEnabled,$t=ie.init(this.clippingPlanes,Un),w=ye.get(b,_.length),w.init(),_.push(w),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){const Pe=P.xr.getDepthSensingMesh();Pe!==null&&bc(Pe,I,-1/0,P.sortObjects)}bc(b,I,0,P.sortObjects),w.finish(),B!==null&&B.updateLights(T.state.lightsArray),P.sortObjects===!0&&w.sort(ke,Et),Qn=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,Qn&&C.addToRenderList(w,b),this.info.autoReset===!0&&this.info.reset(),$t===!0&&ie.beginShadows();const z=T.state.shadowsArray;if(xe.render(z,b,I),$t===!0&&ie.endShadows(),(H&&O.hasRenderPass())===!1){const Pe=w.opaque,be=w.transmissive;if(T.setupLights(),I.isArrayCamera){const Re=I.cameras;if(be.length>0)for(let Ue=0,$e=Re.length;Ue<$e;Ue++){const at=Re[Ue];Pd(Pe,be,b,at)}Qn&&C.render(b);for(let Ue=0,$e=Re.length;Ue<$e;Ue++){const at=Re[Ue];Ld(w,b,at,at.viewport)}}else be.length>0&&Pd(Pe,be,b,I),Qn&&C.render(b),Ld(w,b,I)}le!==null&&W===0&&(Ke.updateMultisampleRenderTarget(le),Ke.updateRenderTargetMipmap(le)),H&&O.end(P),b.isScene===!0&&b.onAfterRender(P,b,I),_e.resetDefaultState(),$=-1,ae=null,M.pop(),M.length>0?(T=M[M.length-1],Ke.setTextureUnits(T.state.textureUnits),$t===!0&&ie.setGlobalState(P.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,B!==null&&B.renderEnd()};function bc(b,I,K,H){if(b.visible===!1)return;if(b.layers.test(I.layers)){if(b.isGroup)K=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(I);else if(b.isLight)T.pushLight(b),b.castShadow&&T.pushShadow(b);else if(b.isSprite){const Pe=I.isArrayCamera?fn:et;if(!b.frustumCulled||b.intersectsFrustum(Pe)){H&&nn.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Nt);const be=ce.update(b),Re=b.material;Re.visible&&w.push(b,be,Re,K,nn.z,null,I)}}else if(b.isMesh||b.isLine||b.isPoints){const Pe=I.isArrayCamera?fn:et;if(!b.frustumCulled||b.intersectsFrustum(Pe)){const be=ce.update(b),Re=b.material;if(H&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),nn.copy(b.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),nn.copy(be.boundingSphere.center)),nn.applyMatrix4(b.matrixWorld).applyMatrix4(Nt)),Array.isArray(Re)){const Ue=be.groups;for(let $e=0,at=Ue.length;$e<at;$e++){const Ie=Ue[$e],ot=Re[Ie.materialIndex];ot&&ot.visible&&w.push(b,be,ot,K,nn.z,Ie,I)}}else Re.visible&&w.push(b,be,Re,K,nn.z,null,I)}}}const Me=b.children;for(let Pe=0,be=Me.length;Pe<be;Pe++)bc(Me[Pe],I,K,H)}function Ld(b,I,K,H){const{opaque:z,transmissive:Me,transparent:Pe}=b;T.setupLightsView(K),$t===!0&&ie.setGlobalState(P.clippingPlanes,K),H&&Ee.viewport(oe.copy(H)),z.length>0&&fo(z,I,K),Me.length>0&&fo(Me,I,K),Pe.length>0&&fo(Pe,I,K),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function Pd(b,I,K,H){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[H.id]===void 0){const Ie=Pt.has("EXT_color_buffer_half_float")||Pt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[H.id]=new Ui(1,1,{generateMipmaps:!0,type:Ie?1016:1009,minFilter:1008,samples:Math.max(4,Dt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}const Me=T.state.transmissionRenderTarget[H.id],Pe=H.viewport||oe;Me.setSize(Pe.z*P.transmissionResolutionScale,Pe.w*P.transmissionResolutionScale);const be=P.getRenderTarget(),Re=P.getActiveCubeFace(),Ue=P.getActiveMipmapLevel();P.setRenderTarget(Me),P.getClearColor(k),ne=P.getClearAlpha(),ne<1&&P.setClearColor(16777215,.5),P.clear(),Qn&&C.render(K);const $e=P.toneMapping;P.toneMapping=0;const at=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),T.setupLightsView(H),$t===!0&&ie.setGlobalState(P.clippingPlanes,H),fo(b,K,H),Ke.updateMultisampleRenderTarget(Me),Ke.updateRenderTargetMipmap(Me),Pt.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let ot=0,qt=I.length;ot<qt;ot++){const Rt=I[ot],{object:wt,geometry:Sn,material:Ne,group:wn}=Rt;if(Ne.side===2&&wt.layers.test(H.layers)){const pt=Ne.side;Ne.side=1,Ne.needsUpdate=!0,Dd(wt,K,H,Sn,Ne,wn),Ne.side=pt,Ne.needsUpdate=!0,Ie=!0}}Ie===!0&&(Ke.updateMultisampleRenderTarget(Me),Ke.updateRenderTargetMipmap(Me))}P.setRenderTarget(be,Re,Ue),P.setClearColor(k,ne),at!==void 0&&(H.viewport=at),P.toneMapping=$e}function fo(b,I,K){const H=I.isScene===!0?I.overrideMaterial:null;for(let z=0,Me=b.length;z<Me;z++){const Pe=b[z],{object:be,geometry:Re,group:Ue}=Pe;let $e=Pe.material;$e.allowOverride===!0&&H!==null&&($e=H),be.layers.test(K.layers)&&Dd(be,I,K,Re,$e,Ue)}}function Dd(b,I,K,H,z,Me){B!==null&&z.isNodeMaterial&&B.setObject(b,z),b.onBeforeRender(P,I,K,H,z,Me),b.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),z.onBeforeRender(P,I,K,H,b,Me),z.transparent===!0&&z.side===2&&z.forceSinglePass===!1?(z.side=1,z.needsUpdate=!0,P.renderBufferDirect(K,I,H,z,b,Me),z.side=0,z.needsUpdate=!0,P.renderBufferDirect(K,I,H,z,b,Me),z.side=2):P.renderBufferDirect(K,I,H,z,b,Me),b.onAfterRender(P,I,K,H,z,Me)}function Id(b){let I=0;for(const K of b)K.texture!==null&&I++;return I}function sa(b,I,K){I.isScene!==!0&&(I=Jn);const H=Ve.get(b),z=T.state.lights,Me=T.state.shadowsArray,Pe=z.state.version,be=re.getParameters(b,z.state,Me,I,K,T.state.lightProbeGridArray),Re=re.getProgramCacheKey(be);let Ue=H.programs;H.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?I.environment:null,H.fog=I.fog;const $e=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;H.envMap=A.get(b.envMap||H.environment,$e),H.envMapRotation=H.environment!==null&&b.envMap===null?I.environmentRotation:b.envMapRotation,Ue===void 0&&(b.addEventListener("dispose",_t),Ue=new Map,H.programs=Ue,H.programVariants=new Map);let at=Ue.get(Re);if(at!==void 0){if(H.currentProgram===at&&H.lightsStateVersion===Pe)return Ud(b,be),at}else be.uniforms=re.getUniforms(b),B!==null&&b.isNodeMaterial&&B.build(b,K,be),b.onBeforeCompile(be,P),at=re.acquireProgram(be,Re),Ue.set(Re,at),H.uniforms=be.uniforms;const Ie=H.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ie.clippingPlanes=ie.uniform),Ud(b,be),H.needsLights=ag(b),H.lightsStateVersion=Pe,H.needsLights&&(Ie.ambientLightColor.value=z.state.ambient,Ie.lightProbe.value=z.state.probe,Ie.sunLights.value=z.state.sun,Ie.sunLightShadows.value=z.state.sunShadow,Ie.directionalLights.value=z.state.directional,Ie.directionalLightShadows.value=z.state.directionalShadow,Ie.spotLights.value=z.state.spot,Ie.spotLightShadows.value=z.state.spotShadow,Ie.rectAreaLights.value=z.state.rectArea,Ie.ltc_1.value=z.state.rectAreaLTC1,Ie.ltc_2.value=z.state.rectAreaLTC2,Ie.pointLights.value=z.state.point,Ie.pointLightShadows.value=z.state.pointShadow,Ie.hemisphereLights.value=z.state.hemi,Ie.sunShadowMatrix.value=z.state.sunShadowMatrix,Ie.sunShadowCascade.value=z.state.sunShadowCascade,Ie.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ie.spotLightMatrix.value=z.state.spotLightMatrix,Ie.spotLightMap.value=z.state.spotLightMap,Ie.pointShadowMatrix.value=z.state.pointShadowMatrix),H.numLightProbeGrids=Id(T.state.lightProbeGridArray),H.currentProgram=at,H.uniformsList=null,at}function ig(b,I,K,H,z){const Me=Ve.get(b),Pe=Me.currentProgram.id+","+H+","+z;let be=Me.programVariants.get(Pe);return be===void 0?(be=sa(b,I,K),Me.programVariants.set(Pe,be)):(Me.currentProgram=be,Me.uniformsList=null,Me.outputColorSpace=H,Me.toneMapping=z),be}function Nd(b){if(b.uniformsList===null){const I=b.currentProgram.getUniforms();b.uniformsList=rl.seqWithValue(I.seq,b.uniforms)}return b.uniformsList}function Ud(b,I){const K=Ve.get(b);K.outputColorSpace=I.outputColorSpace,K.batching=I.batching,K.batchingColor=I.batchingColor,K.instancing=I.instancing,K.instancingColor=I.instancingColor,K.instancingMorph=I.instancingMorph,K.skinning=I.skinning,K.morphTargets=I.morphTargets,K.morphNormals=I.morphNormals,K.morphColors=I.morphColors,K.morphTargetsCount=I.morphTargetsCount,K.numClippingPlanes=I.numClippingPlanes,K.numIntersection=I.numClipIntersection,K.vertexAlphas=I.vertexAlphas,K.vertexTangents=I.vertexTangents,K.toneMapping=I.toneMapping}function sg(b,I,K,H,z){I.isScene!==!0&&(I=Jn),Ke.resetTextureUnits();const Me=I.fog,Pe=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?I.environment:null,be=le===null?P.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:it.workingColorSpace,Re=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Ue=A.get(H.envMap||Pe,Re),$e=H.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,at=!!K.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ie=!!K.morphAttributes.position,ot=!!K.morphAttributes.normal,qt=!!K.morphAttributes.color;let Rt=0;H.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(Rt=P.toneMapping);const wt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Sn=wt!==void 0?wt.length:0,Ne=Ve.get(H),wn=T.state.lights;if($t===!0&&(Un===!0||b!==ae)){const Ut=b===ae&&H.id===$;ie.setState(H,b,Ut)}let pt=!1,Vs=!1;H.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==wn.state.version||z.isBatchedMesh&&Ne.batching===!1||!z.isBatchedMesh&&Ne.batching===!0||z.isBatchedMesh&&Ne.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&Ne.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&Ne.instancing===!1||!z.isInstancedMesh&&Ne.instancing===!0||z.isSkinnedMesh&&Ne.skinning===!1||!z.isSkinnedMesh&&Ne.skinning===!0||z.isInstancedMesh&&Ne.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ne.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ne.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ne.instancingMorph===!1&&z.morphTexture!==null||Ne.envMap!==Ue||H.fog===!0&&Ne.fog!==Me||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==ie.numPlanes||Ne.numIntersection!==ie.numIntersection)||Ne.vertexAlphas!==$e||Ne.vertexTangents!==at||Ne.morphTargets!==Ie||Ne.morphNormals!==ot||Ne.morphColors!==qt||Ne.morphTargetsCount!==Sn||Ne.numLightProbeGrids!==Id(T.state.lightProbeGridArray)?pt=!0:(Ne.outputColorSpace!==be||Ne.toneMapping!==Rt)&&(Vs=!0):(pt=!0,Ne.__version=H.version);let bn=Ne.currentProgram;(pt===!0||Vs===!0)&&(bn=Vs===!0?ig(H,I,z,be,Rt):sa(H,I,z),B&&H.isNodeMaterial&&B.onUpdateProgram(H,bn,Ne));let po=!1,vs=!1,Ws=!1;const ht=bn.getUniforms(),pn=Ne.uniforms;if(Ee.useProgram(bn.program)&&(po=!0,vs=!0,Ws=!0),H.id!==$&&($=H.id,vs=!0),po||ae!==b){Ee.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ht.setValue(F,"projectionMatrix",b.projectionMatrix),ht.setValue(F,"viewMatrix",b.matrixWorldInverse);const rn=ht.map.cameraPosition;rn!==void 0&&rn.setValue(F,Ci.setFromMatrixPosition(b.matrixWorld)),Dt.logarithmicDepthBuffer&&ht.setValue(F,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ht.setValue(F,"isOrthographic",b.isOrthographicCamera===!0),ae!==b&&(ae=b,vs=!0,Ws=!0)}if(Ne.needsLights&&(wn.state.sunShadowMap.length>0&&ht.setValue(F,"sunShadowMap",wn.state.sunShadowMap,Ke),wn.state.directionalShadowMap.length>0&&ht.setValue(F,"directionalShadowMap",wn.state.directionalShadowMap,Ke),wn.state.spotShadowMap.length>0&&ht.setValue(F,"spotShadowMap",wn.state.spotShadowMap,Ke),wn.state.pointShadowMap.length>0&&ht.setValue(F,"pointShadowMap",wn.state.pointShadowMap,Ke)),z.isSkinnedMesh){ht.setOptional(F,z,"bindMatrix"),ht.setOptional(F,z,"bindMatrixInverse");const Ut=z.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),ht.setValue(F,"boneTexture",Ut.boneTexture,Ke))}z.isBatchedMesh&&(ht.setOptional(F,z,"batchingTexture"),ht.setValue(F,"batchingTexture",z._matricesTexture,Ke),ht.setOptional(F,z,"batchingIdTexture"),ht.setValue(F,"batchingIdTexture",z._indirectTexture,Ke),ht.setOptional(F,z,"batchingColorTexture"),z._colorsTexture!==null&&ht.setValue(F,"batchingColorTexture",z._colorsTexture,Ke));const mi=K.morphAttributes;if((mi.position!==void 0||mi.normal!==void 0||mi.color!==void 0)&&se.update(z,K,bn),(vs||Ne.receiveShadow!==z.receiveShadow)&&(Ne.receiveShadow=z.receiveShadow,ht.setValue(F,"receiveShadow",z.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&I.environment!==null&&(pn.envMapIntensity.value=I.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=kb()),vs){if(ht.setValue(F,"toneMappingExposure",P.toneMappingExposure),Ne.needsLights&&rg(pn,Ws),Me&&H.fog===!0&&ge.refreshFogUniforms(pn,Me),ge.refreshMaterialUniforms(pn,H,Se,Te,T.state.transmissionRenderTarget[b.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){const Ut=y;let rn=0;for(const Ki of T.state.lightProbeGridArray)Ki.texture!==null&&(Ut.textures[rn]=Ki.texture,Ut.min[rn]=Ki.boundingBox.min,Ut.max[rn]=Ki.boundingBox.max,Ut.resolution[rn]=Ki.resolution,rn++);for(const Ki in Ut)Ut[Ki].length=rn;pn.probesSH.value=Ut.textures,pn.probesMin.value=Ut.min,pn.probesMax.value=Ut.max,pn.probesResolution.value=Ut.resolution}rl.upload(F,Nd(Ne),pn,Ke)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(rl.upload(F,Nd(Ne),pn,Ke),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ht.setValue(F,"center",z.center),ht.setValue(F,"modelViewMatrix",z.modelViewMatrix),ht.setValue(F,"normalMatrix",z.normalMatrix),ht.setValue(F,"modelMatrix",z.matrixWorld),H.uniformsGroups!==void 0){const Ut=H.uniformsGroups;for(let rn=0,Ki=Ut.length;rn<Ki;rn++){const Od=Ut[rn];Be.update(Od,bn),Be.bind(Od,bn)}}return bn}function rg(b,I){b.ambientLightColor.needsUpdate=I,b.lightProbe.needsUpdate=I,b.sunLights.needsUpdate=I,b.sunLightShadows.needsUpdate=I,b.directionalLights.needsUpdate=I,b.directionalLightShadows.needsUpdate=I,b.pointLights.needsUpdate=I,b.pointLightShadows.needsUpdate=I,b.spotLights.needsUpdate=I,b.spotLightShadows.needsUpdate=I,b.rectAreaLights.needsUpdate=I,b.hemisphereLights.needsUpdate=I}function ag(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return te},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return le},this.setRenderTargetTextures=function(b,I,K){const H=Ve.get(b);H.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ve.get(b.texture).__webglTexture=I,Ve.get(b.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:K,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,I){const K=Ve.get(b);K.__webglFramebuffer=I,K.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(b,I=0,K=0){le=b,te=I,W=K;let H=null,z=!1,Me=!1;if(b){const be=Ve.get(b);if(be.__useDefaultFramebuffer!==void 0){Ee.bindFramebuffer(F.FRAMEBUFFER,be.__webglFramebuffer),oe.copy(b.viewport),De.copy(b.scissor),de=b.scissorTest,Ee.viewport(oe),Ee.scissor(De),Ee.setScissorTest(de),$=-1;return}else if(be.__webglFramebuffer===void 0)Ke.setupRenderTarget(b);else if(be.__hasExternalTextures)Ke.rebindTextures(b,Ve.get(b.texture).__webglTexture,Ve.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const $e=b.depthTexture;if(be.__boundDepthTexture!==$e){if($e!==null&&Ve.has($e)&&(b.width!==$e.image.width||b.height!==$e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(b)}}const Re=b.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(Me=!0);const Ue=Ve.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ue[I])?H=Ue[I][K]:H=Ue[I],z=!0):b.samples>0&&Ke.useMultisampledRTT(b)===!1?H=Ve.get(b).__webglMultisampledFramebuffer:Array.isArray(Ue)?H=Ue[K]:H=Ue,oe.copy(b.viewport),De.copy(b.scissor),de=b.scissorTest}else oe.copy(Ge).multiplyScalar(Se).floor(),De.copy(dt).multiplyScalar(Se).floor(),de=mt;if(K!==0&&(H=Y),Ee.bindFramebuffer(F.FRAMEBUFFER,H)&&Ee.drawBuffers(b,H),Ee.viewport(oe),Ee.scissor(De),Ee.setScissorTest(de),z){const be=Ve.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+I,be.__webglTexture,K)}else if(Me){const be=I;for(let Re=0;Re<b.textures.length;Re++){const Ue=Ve.get(b.textures[Re]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Re,Ue.__webglTexture,K,be)}}else if(b!==null&&K!==0){const be=Ve.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,be.__webglTexture,K)}$=-1};function Fd(b){const I=Ve.get(b);return(I.__readFormat!==b.format||I.__readType!==b.type)&&(I.__readFormat=b.format,I.__readType=b.type,I.__formatReadable=Dt.textureFormatReadable(b.format),I.__typeReadable=Dt.textureTypeReadable(b.type)),I}this.readRenderTargetPixels=function(b,I,K,H,z,Me,Pe,be=0){if(!(b&&b.isWebGLRenderTarget)){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=Ve.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Pe!==void 0&&(Re=Re[Pe],Array.isArray(Re)&&(Re=Re[0])),Re){Ee.bindFramebuffer(F.FRAMEBUFFER,Re);try{const Ue=b.textures[be],$e=Ue.format,at=Ue.type;b.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+be);const Ie=Fd(Ue);if(Ie.__formatReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ie.__typeReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=b.width-H&&K>=0&&K<=b.height-z&&F.readPixels(I,K,H,z,fe.convert($e),fe.convert(at),Me)}finally{const Ue=le!==null?Ve.get(le).__webglFramebuffer:null;Ee.bindFramebuffer(F.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(b,I,K,H,z,Me,Pe,be=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=Ve.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Pe!==void 0&&(Re=Re[Pe],Array.isArray(Re)&&(Re=Re[0])),Re)if(I>=0&&I<=b.width-H&&K>=0&&K<=b.height-z){Ee.bindFramebuffer(F.FRAMEBUFFER,Re);const Ue=b.textures[be],$e=Ue.format,at=Ue.type;b.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+be);const Ie=Fd(Ue);if(Ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ot=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ot),F.bufferData(F.PIXEL_PACK_BUFFER,Me.byteLength,F.STREAM_READ),F.readPixels(I,K,H,z,fe.convert($e),fe.convert(at),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);const qt=le!==null?Ve.get(le).__webglFramebuffer:null;Ee.bindFramebuffer(F.FRAMEBUFFER,qt);const Rt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await fg(F,Rt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ot),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Me),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(ot),F.deleteSync(Rt),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,I=null,K=0){const H=Math.pow(2,-K),z=Math.floor(b.image.width*H),Me=Math.floor(b.image.height*H),Pe=I!==null?I.x:0,be=I!==null?I.y:0;Ke.setTexture2D(b,0),F.copyTexSubImage2D(F.TEXTURE_2D,K,0,0,Pe,be,z,Me),Ee.unbindTexture()},this.copyTextureToTexture=function(b,I,K=null,H=null,z=0,Me=0){let Pe,be,Re,Ue,$e,at,Ie,ot,qt;const Rt=b.isCompressedTexture?b.mipmaps[Me]:b.image;if(K!==null)Pe=K.max.x-K.min.x,be=K.max.y-K.min.y,Re=K.isBox3?K.max.z-K.min.z:1,Ue=K.min.x,$e=K.min.y,at=K.isBox3?K.min.z:0;else{const ht=Math.pow(2,-z);Pe=Math.floor(Rt.width*ht),be=Math.floor(Rt.height*ht),b.isDataArrayTexture?Re=Rt.depth:b.isData3DTexture?Re=Math.floor(Rt.depth*ht):Re=1,Ue=0,$e=0,at=0}H!==null?(Ie=H.x,ot=H.y,qt=H.z):(Ie=0,ot=0,qt=0);const wt=fe.convert(I.format),Sn=fe.convert(I.type);let Ne;I.isData3DTexture?(Ke.setTexture3D(I,0),Ne=F.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Ke.setTexture2DArray(I,0),Ne=F.TEXTURE_2D_ARRAY):(Ke.setTexture2D(I,0),Ne=F.TEXTURE_2D),Ee.activeTexture(F.TEXTURE0),Ee.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,I.flipY),Ee.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),Ee.pixelStorei(F.UNPACK_ALIGNMENT,I.unpackAlignment);const wn=Ee.getParameter(F.UNPACK_ROW_LENGTH),pt=Ee.getParameter(F.UNPACK_IMAGE_HEIGHT),Vs=Ee.getParameter(F.UNPACK_SKIP_PIXELS),bn=Ee.getParameter(F.UNPACK_SKIP_ROWS),po=Ee.getParameter(F.UNPACK_SKIP_IMAGES);Ee.pixelStorei(F.UNPACK_ROW_LENGTH,Rt.width),Ee.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Rt.height),Ee.pixelStorei(F.UNPACK_SKIP_PIXELS,Ue),Ee.pixelStorei(F.UNPACK_SKIP_ROWS,$e),Ee.pixelStorei(F.UNPACK_SKIP_IMAGES,at);const vs=b.isDataArrayTexture||b.isData3DTexture,Ws=I.isDataArrayTexture||I.isData3DTexture;if(b.isDepthTexture){const ht=Ve.get(b),pn=Ve.get(I),mi=Ve.get(ht.__renderTarget),Ut=Ve.get(pn.__renderTarget);Ee.bindFramebuffer(F.READ_FRAMEBUFFER,mi.__webglFramebuffer),Ee.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let rn=0;rn<Re;rn++)vs&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ve.get(b).__webglTexture,z,at+rn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ve.get(I).__webglTexture,Me,qt+rn)),F.blitFramebuffer(Ue,$e,Ue+Pe,$e+be,Ie,ot,Ie+Pe,ot+be,F.DEPTH_BUFFER_BIT,F.NEAREST);Ee.bindFramebuffer(F.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(z!==0||b.isRenderTargetTexture||Ve.has(b)){const ht=Ve.get(b),pn=Ve.get(I);Ee.bindFramebuffer(F.READ_FRAMEBUFFER,N),Ee.bindFramebuffer(F.DRAW_FRAMEBUFFER,X);for(let mi=0;mi<Re;mi++)vs?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ht.__webglTexture,z,at+mi):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ht.__webglTexture,z),Ws?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,pn.__webglTexture,Me,qt+mi):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,pn.__webglTexture,Me),z!==0?F.blitFramebuffer(Ue,$e,Ue+Pe,$e+be,Ie,ot,Ie+Pe,ot+be,F.COLOR_BUFFER_BIT,F.NEAREST):Ws?F.copyTexSubImage3D(Ne,Me,Ie,ot,qt+mi,Ue,$e,Pe,be):F.copyTexSubImage2D(Ne,Me,Ie,ot,Ue,$e,Pe,be);Ee.bindFramebuffer(F.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Ws?b.isDataTexture||b.isData3DTexture?F.texSubImage3D(Ne,Me,Ie,ot,qt,Pe,be,Re,wt,Sn,Rt.data):I.isCompressedArrayTexture?F.compressedTexSubImage3D(Ne,Me,Ie,ot,qt,Pe,be,Re,wt,Rt.data):F.texSubImage3D(Ne,Me,Ie,ot,qt,Pe,be,Re,wt,Sn,Rt):b.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Me,Ie,ot,Pe,be,wt,Sn,Rt.data):b.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Me,Ie,ot,Rt.width,Rt.height,wt,Rt.data):F.texSubImage2D(F.TEXTURE_2D,Me,Ie,ot,Pe,be,wt,Sn,Rt);Ee.pixelStorei(F.UNPACK_ROW_LENGTH,wn),Ee.pixelStorei(F.UNPACK_IMAGE_HEIGHT,pt),Ee.pixelStorei(F.UNPACK_SKIP_PIXELS,Vs),Ee.pixelStorei(F.UNPACK_SKIP_ROWS,bn),Ee.pixelStorei(F.UNPACK_SKIP_IMAGES,po),Me===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&F.generateMipmap(Ne),Ee.unbindTexture()},this.initRenderTarget=function(b){Ve.get(b).__webglFramebuffer===void 0&&Ke.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Ke.setTextureCube(b,0):b.isData3DTexture?Ke.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Ke.setTexture2DArray(b,0):Ke.setTexture2D(b,0),Ee.unbindTexture()},this.resetState=function(){te=0,W=0,le=null,Ee.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}}function Gb(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new jt;l.morphTargetsRelative=o;let c=0;for(let u=0;u<i.length;++u){const d=i[u];let h=0,f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in d.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(d.attributes[m]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in d.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(d.morphAttributes[m]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,u),c+=m}}if(t){let u=0;const d=[];for(let h=0;h<i.length;++h){const f=i[h].index;for(let m=0;m<f.count;++m)d.push(f.getX(m)+u);u+=i[h].attributes.position.count}l.setIndex(d)}for(const u in r){const d=Qh(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(const u in a){const d=a[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<d;++h){const f=[];for(let v=0;v<a[u].length;++v)f.push(a[u][v][h]);const m=Qh(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}}return l}function Qh(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){const u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const a=new e(r),o=new Kn(a,t,n);let l=0;for(let c=0;c<i.length;++c){const u=i[c];if(u.isInterleavedBufferAttribute){const d=l/t;for(let h=0,f=u.count;h<f;h++)for(let m=0;m<t;m++){const v=u.getComponent(h,m);o.setComponent(h+d,m,v)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}function jh(i,e){if(e===0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===2||e===1){let t=i.getIndex();if(t===null){const r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===2)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function zb(i){const e=new Map,t=new Map,n=i.clone();return hp(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;const r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function hp(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)hp(i.children[n],e.children[n],t)}class Vb extends jr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Yb(t)}),this.register(function(t){return new $b(t)}),this.register(function(t){return new Zb(t)}),this.register(function(t){return new ry(t)}),this.register(function(t){return new ay(t)}),this.register(function(t){return new oy(t)}),this.register(function(t){return new Qb(t)}),this.register(function(t){return new jb(t)}),this.register(function(t){return new ey(t)}),this.register(function(t){return new ty(t)}),this.register(function(t){return new Kb(t)}),this.register(function(t){return new ny(t)}),this.register(function(t){return new Jb(t)}),this.register(function(t){return new sy(t)}),this.register(function(t){return new iy(t)}),this.register(function(t){return new Xb(t)}),this.register(function(t){return new ef(t,tt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new ef(t,tt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new ly(t)})}load(e,t,n,s){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=Ra.extractUrlBase(e);a=Ra.resolveURL(c,this.path)}else a=Ra.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Qf(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===fp){try{a[tt.KHR_BINARY_GLTF]=new cy(e)}catch(d){s&&s(d);return}r=JSON.parse(a[tt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new yy(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const d=this.pluginCallbacks[u](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,a[d.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const d=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(d){case tt.KHR_MATERIALS_UNLIT:a[d]=new qb;break;case tt.KHR_DRACO_MESH_COMPRESSION:a[d]=new uy(r,this.dracoLoader);break;case tt.KHR_TEXTURE_TRANSFORM:a[d]=new dy;break;case tt.KHR_MESH_QUANTIZATION:a[d]=new hy;break;default:h.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function Wb(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function kt(i,e,t){const n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}const tt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Xb{constructor(e){this.parser=e,this.name=tt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const u=new Oe(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],$n);const d=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new qu(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new I0(u),c.distance=d;break;case"spot":c=new P0(u),c.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Ii(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}}class qb{constructor(){this.name=tt.KHR_MATERIALS_UNLIT}getMaterialType(){return Vt}extendParams(e,t,n){const s=[];e.color=new Oe(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],$n),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ot))}return Promise.all(s)}}class Kb{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const n=kt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class Yb{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return kt(this.parser,e,this.name)!==null?wi:null}extendMaterialParams(e,t){const n=kt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new qe(r,r)}return Promise.all(s)}}class $b{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return kt(this.parser,e,this.name)!==null?wi:null}extendMaterialParams(e,t){const n=kt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}}class Zb{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return kt(this.parser,e,this.name)!==null?wi:null}extendMaterialParams(e,t){const n=kt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class Jb{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return kt(this.parser,e,this.name)!==null?wi:null}extendMaterialParams(e,t){const n=kt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}}class Qb{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SHEEN}getMaterialType(e){return kt(this.parser,e,this.name)!==null?wi:null}extendMaterialParams(e,t){const n=kt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];if(t.sheenColor=new Oe(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){const r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],$n)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Ot)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}}class jb{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return kt(this.parser,e,this.name)!==null?wi:null}extendMaterialParams(e,t){const n=kt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}}class ey{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_VOLUME}getMaterialType(e){return kt(this.parser,e,this.name)!==null?wi:null}extendMaterialParams(e,t){const n=kt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;const r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Oe().setRGB(r[0],r[1],r[2],$n),Promise.all(s)}}class ty{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IOR}getMaterialType(e){return kt(this.parser,e,this.name)!==null?wi:null}extendMaterialParams(e,t){const n=kt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class ny{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return kt(this.parser,e,this.name)!==null?wi:null}extendMaterialParams(e,t){const n=kt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));const r=n.specularColorFactor||[1,1,1];return t.specularColor=new Oe().setRGB(r[0],r[1],r[2],$n),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Ot)),Promise.all(s)}}class iy{constructor(e){this.parser=e,this.name=tt.EXT_MATERIALS_BUMP}getMaterialType(e){return kt(this.parser,e,this.name)!==null?wi:null}extendMaterialParams(e,t){const n=kt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}}class sy{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return kt(this.parser,e,this.name)!==null?wi:null}extendMaterialParams(e,t){const n=kt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}}class ry{constructor(e){this.parser=e,this.name=tt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class ay{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class oy{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class ef{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const l=s.byteOffset||0,c=s.byteLength||0,u=s.count,d=s.byteStride,h=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,d,h,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){const f=new ArrayBuffer(u*d);return a.decodeGltfBuffer(new Uint8Array(f),u,d,h,s.mode,s.filter),f})})}else return null}}class ly{constructor(e){this.name=tt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const c of s.primitives)if(c.mode!==ni.TRIANGLES&&c.mode!==ni.TRIANGLE_STRIP&&c.mode!==ni.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const u=c.pop(),d=u.isGroup?u.children:[u],h=c[0].count,f=[];for(const m of d){const v=new Xe,g=new D,p=new Zn,x=new D(1,1,1),E=new Gu(m.geometry,m.material,h);for(let w=0;w<h;w++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,w),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,w),l.SCALE&&x.fromBufferAttribute(l.SCALE,w),E.setMatrixAt(w,v.compose(g,p,x));let y=null;for(const w in l)if(w==="_COLOR_0"){const T=l[w];E.instanceColor=new ml(T.array,T.itemSize,T.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(y===null){const _=E.geometry;y=new jt,y.name=_.name;for(const M in _.attributes)y.setAttribute(M,_.attributes[M]);for(const M in _.morphAttributes)y.morphAttributes[M]=_.morphAttributes[M];_.index!==null&&y.setIndex(_.index),y.morphTargetsRelative=_.morphTargetsRelative;for(const M of _.groups)y.addGroup(M.start,M.count,M.materialIndex);_.boundingBox!==null&&(y.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(y.boundingSphere=_.boundingSphere.clone()),y.drawRange.start=_.drawRange.start,y.drawRange.count=_.drawRange.count,y.userData=Object.assign({},_.userData),E.geometry=y}const T=l[w];y.setAttribute(w,new ml(T.array,T.itemSize,T.normalized))}Lt.prototype.copy.call(E,m),this.parser.assignFinalMaterial(E),f.push(E)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}}const fp="glTF",_a=12,tf={JSON:1313821514,BIN:5130562};class cy{constructor(e){this.name=tt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,_a),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==fp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-_a,r=new DataView(e,_a);let a=0;for(;a<s;){const o=r.getUint32(a,!0);a+=4;const l=r.getUint32(a,!0);if(a+=4,l===tf.JSON){const c=new Uint8Array(e,_a+a,o);this.content=n.decode(c)}else if(l===tf.BIN){const c=_a+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class uy{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=tt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(const u in a){const d=cu[u]||u.toLowerCase();o[d]=a[u]}for(const u in e.attributes){const d=cu[u]||u.toLowerCase();if(a[u]!==void 0){const h=n.accessors[e.attributes[u]],f=zr[h.componentType];c[d]=f.name,l[d]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(d,h){s.decodeDracoFile(u,function(f){for(const m in f.attributes){const v=f.attributes[m],g=l[m];g!==void 0&&(v.normalized=g)}d(f)},o,c,$n,h)})})}}class dy{constructor(){this.name=tt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class hy{constructor(){this.name=tt.KHR_MESH_QUANTIZATION}}class pp extends Zr{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=s-t,d=(n-t)/u,h=d*d,f=h*d,m=e*c,v=m-c,g=-2*f+3*h,p=f-h,x=1-g,E=p-h+d;for(let y=0;y!==o;y++){const w=a[v+y+o],T=a[v+y+l]*u,_=a[m+y+o],M=a[m+y]*u;r[y]=x*w+E*T+g*_+p*M}return r}}const fy=new Zn;class py extends pp{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return fy.fromArray(r).normalize().toArray(r),r}}const ni={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},zr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},nf={9728:1003,9729:1006,9984:1004,9985:1007,9986:1005,9987:1008},sf={33071:1001,33648:1002,10497:1e3},Zc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},cu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Es={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},my={CUBICSPLINE:void 0,LINEAR:2301,STEP:2300},Jc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function gy(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Gt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),i.DefaultMaterial}function $s(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ii(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function _y(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){const d=e[c];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(s=!0),d.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){const d=e[c];if(n){const h=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):i.attributes.position;a.push(h)}if(s){const h=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):i.attributes.normal;o.push(h)}if(r){const h=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):i.attributes.color;l.push(h)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const u=c[0],d=c[1],h=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=d),r&&(i.morphAttributes.color=h),i.morphTargetsRelative=!0,i})}function xy(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function vy(i){let e;const t=i.extensions&&i.extensions[tt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Qc(t.attributes):e=i.indices+":"+Qc(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Qc(i.targets[n]);return e}function Qc(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function uu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Sy(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const by=new Xe;class yy{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Wb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new R0(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new U0(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Qf(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return $s(r,o,s),Ii(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,u]of a.children.entries())r(u,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[tt.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,a){n.load(Ra.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const a=Zc[s.type],o=zr[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new Kn(c,a,l))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],l=Zc[s.type],c=zr[s.componentType],u=c.BYTES_PER_ELEMENT,d=u*l,h=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0;let v,g;if(f&&f!==d){const p=Math.floor(h/f),x="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count;let E=t.cache.get(x);E||(v=new c(o,p*f,s.count*f/u),E=new Gf(v,f/u),t.cache.add(x,E)),g=new Na(E,l,h%f/u,m)}else o===null?v=new c(s.count*l):v=new c(o,h,s.count*l),g=new Kn(v,l,m);if(s.sparse!==void 0){const p=Zc.SCALAR,x=zr[s.sparse.indices.componentType],E=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,w=new x(a[1],E,s.sparse.count*p),T=new c(a[2],y,s.sparse.count*l);o!==null&&(g=new Kn(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let _=0,M=w.length;_<M;_++){const O=w[_];if(g.setX(O,T[_*l]),l>=2&&g.setY(O,T[_*l+1]),l>=3&&g.setZ(O,T[_*l+2]),l>=4&&g.setW(O,T[_*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);const h=(r.samplers||{})[a.sampler]||{};return u.magFilter=nf[h.magFilter]||1006,u.minFilter=nf[h.minFilter]||1008,u.wrapS=sf[h.wrapS]||1e3,u.wrapT=sf[h.wrapT]||1e3,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==1003&&u.minFilter!==1006,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());const a=s.images[e],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(h){return new Promise(function(f,m){t.parse(h,f,m)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(h){c=!0;const f=new Blob([h],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(h){return new Promise(function(f,m){let v=f;t.isImageBitmapLoader===!0&&(v=function(g){const p=new Qt(g);p.needsUpdate=!0,f(p)}),t.load(Ra.resolveURL(h,r.path),v,void 0,m)})})}const d=u.then(function(h){return c===!0&&o.revokeObjectURL(l),Ii(h,a),h.userData.mimeType=a.mimeType||Sy(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=d,d}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[tt.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[tt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=r.associations.get(a);a=r.extensions[tt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Xf,bi.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new gl,bi.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Gt}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let a;const o={},l=r.extensions||{},c=[];if(l[tt.KHR_MATERIALS_UNLIT]){const d=s[tt.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),c.push(d.extendParams(o,r,t))}else{const d=r.pbrMetallicRoughness||{};if(o.color=new Oe(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){const h=d.baseColorFactor;o.color.setRGB(h[0],h[1],h[2],$n),o.opacity=h[3]}d.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",d.baseColorTexture,Ot)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=2);const u=r.alphaMode||Jc.OPAQUE;if(u===Jc.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Jc.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Vt&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new qe(1,1),r.normalTexture.scale!==void 0)){const d=r.normalTexture.scale;o.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&a!==Vt&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Vt){const d=r.emissiveFactor;o.emissive=new Oe().setRGB(d[0],d[1],d[2],$n)}return r.emissiveTexture!==void 0&&a!==Vt&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Ot)),Promise.all(c).then(function(){const d=new a(o);return r.name&&(d.name=r.name),Ii(d,r),t.associations.set(d,{materials:e}),r.extensions&&$s(s,d,r),d})}createUniqueName(e){const t=vt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[tt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return rf(l,o,t)})}const a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],u=vy(c),d=s[u];if(d)a.push(d.promise);else{let h;c.extensions&&c.extensions[tt.KHR_DRACO_MESH_COMPRESSION]?h=r(c):h=rf(new jt,c,t),c.mode===ni.TRIANGLE_STRIP?h=h.then(f=>jh(f,1)):c.mode===ni.TRIANGLE_FAN&&(h=h.then(f=>jh(f,2))),s[u]={primitive:c,promise:h},a.push(h)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const u=a[l].material===void 0?gy(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){const c=l.slice(0,l.length-1),u=l[l.length-1],d=[];for(let f=0,m=u.length;f<m;f++){const v=u[f],g=a[f];let p;const x=c[f];if(g.mode===ni.TRIANGLES||g.mode===ni.TRIANGLE_STRIP||g.mode===ni.TRIANGLE_FAN||g.mode===void 0){const E=r.isSkinnedMesh===!0,y=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");E&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=E&&y?new Qg(v,x):new ut(v,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(g.mode===ni.LINES)p=new n0(v,x);else if(g.mode===ni.LINE_STRIP)p=new Fa(v,x);else if(g.mode===ni.LINE_LOOP)p=new i0(v,x);else if(g.mode===ni.POINTS)p=new s0(v,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&xy(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Ii(p,r),g.extensions&&$s(s,p,g),t.assignFinalMaterial(p),d.push(p)}for(let f=0,m=d.length;f<m;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return r.extensions&&$s(s,d[0],r),d[0];const h=new li;r.extensions&&$s(s,h,r),t.associations.set(h,{meshes:e});for(let f=0,m=d.length;f<m;f++)h.add(d[f]);return h})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new On(hr.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Xu(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ii(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),a=s,o=[],l=[];for(let c=0,u=a.length;c<u;c++){const d=a[c];if(d){o.push(d);const h=new Xe;r!==null&&h.fromArray(r.array,c*16),l.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Hu(o,l)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let d=0,h=s.channels.length;d<h;d++){const f=s.channels[d],m=s.samplers[f.sampler],v=f.target,g=v.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,x=s.parameters!==void 0?s.parameters[m.output]:m.output;v.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",x)),c.push(m),u.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(d){const h=d[0],f=d[1],m=d[2],v=d[3],g=d[4],p=[];for(let E=0,y=h.length;E<y;E++){const w=h[E],T=f[E],_=m[E],M=v[E],O=g[E];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();const P=n._createAnimationTracks(w,T,_,M,O);if(P)for(let U=0;U<P.length;U++)p.push(P[U])}const x=new b0(r,void 0,p);return Ii(x,s),x})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,u=o.length;c<u;c++)a.push(n.getDependency("node",o[c]));const l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){const u=c[0],d=c[1],h=c[2];h!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(h,by)});for(let f=0,m=d.length;f<m;f++)u.add(d[f]);if(u.userData.pivot!==void 0&&d.length>0){const f=u.userData.pivot,m=d[0];u.pivot=new D().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],m.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(r.isBone===!0?u=new Wf:c.length>1?u=new li:c.length===1?u=c[0]:u=new Lt,u!==c[0])for(let d=0,h=c.length;d<h;d++)u.add(c[d]);if(r.name&&(u.userData.name=r.name,u.name=a),Ii(u,r),r.extensions&&$s(n,u,r),r.matrix!==void 0){const d=new Xe;d.fromArray(r.matrix),u.applyMatrix4(d)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const d=s.associations.get(u);s.associations.set(u,{...d})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new li;n.name&&(r.name=s.createUniqueName(n.name)),Ii(r,n),n.extensions&&$s(t,r,n);const a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,d=l.length;u<d;u++){const h=l[u];h.parent!==null?r.add(zb(h)):r.add(h)}const c=u=>{const d=new Map;for(const[h,f]of s.associations)(h instanceof bi||h instanceof Qt)&&d.set(h,f);return u.traverse(h=>{const f=s.associations.get(h);f!=null&&d.set(h,f)}),d};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){const a=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}Es[r.path]===Es.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let u;switch(Es[r.path]){case Es.weights:u=Oa;break;case Es.rotation:u=Ba;break;case Es.translation:case Es.scale:u=bl;break;default:switch(n.itemSize){case 1:u=Oa;break;case 2:case 3:default:u=bl;break}break}const d=s.interpolation!==void 0?my[s.interpolation]:2301,h=this._getArrayFromAccessor(n);for(let f=0,m=l.length;f<m;f++){const v=new u(l[f]+"."+Es[r.path],t.array,h,d);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),a.push(v)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=uu(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof Ba?py:pp;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function My(i,e,t){const n=e.attributes,s=new Ei;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new D(l[0],l[1],l[2]),new D(c[0],c[1],c[2])),o.normalized){const u=uu(zr[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new D,l=new D;for(let c=0,u=r.length;c<u;c++){const d=r[c];if(d.POSITION!==void 0){const h=t.json.accessors[d.POSITION],f=h.min,m=h.max;if(f!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),h.normalized){const v=uu(zr[h.componentType]);l.multiplyScalar(v)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;const a=new qi;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function rf(i,e,t){const n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(const a in n){const o=cu[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){const a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return it.workingColorSpace!==$n&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${it.workingColorSpace}" not supported.`),Ii(i,e),My(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?_y(i,e.targets,t):i})}const yl=["S","H","D","C"],Ty=[5,25,100],Yn=1e3,Ey=15,wy={11:"Jack",12:"Queen",13:"King",14:"Ace"};function Pn(i){return wy[i]??String(i)}function un(i){return i===14?"A":i===13?"K":i===12?"Q":i===11?"J":String(i)}function Xo(i){const e=i.slice(-1).toUpperCase(),t=i.slice(0,-1).toUpperCase(),n=t==="A"?14:t==="K"?13:t==="Q"?12:t==="J"?11:t==="T"?10:Number(t);if(!yl.includes(e)||!(n>=2&&n<=14))throw new Error("bad card "+i);return{rank:n,suit:e}}function Ti(){const i=[];for(const e of yl)for(let t=2;t<=14;t++)i.push({rank:t,suit:e});return i}function Is(i,e=Ay){const t=i.slice();for(let n=t.length-1;n>0;n--){const s=Math.floor(e()*(n+1));[t[n],t[s]]=[t[s],t[n]]}return t}function Ay(){const i=new Uint32Array(1);return crypto.getRandomValues(i),i[0]/4294967296}function Zu(i){if(i.length!==5)throw new Error("need 5 cards");const e=i.map(u=>u.rank),t=i.every(u=>u.suit===i[0].suit),n=[...new Set(e)].sort((u,d)=>u-d);let s=0;n.length===5&&(n[4]-n[0]===4?s=n[4]:n[0]===2&&n[1]===3&&n[2]===4&&n[3]===5&&n[4]===14&&(s=5));const r=s>0,a=new Map;for(const u of e)a.set(u,(a.get(u)??0)+1);const o=[...a.entries()].sort((u,d)=>d[1]-u[1]||d[0]-u[0]),l=[0,1,2,3,4],c=u=>l.filter(d=>u(i[d]));if(r&&t)return s===14?{name:"Royal Flush",odds:1e3,winning:l}:{name:s===5?"Straight Flush (Steel Wheel)":"Straight Flush",odds:200,winning:l};if(o[0][1]===4)return{name:"Four of a Kind",odds:50,winning:c(u=>u.rank===o[0][0])};if(o[0][1]===3&&o[1][1]===2)return{name:"Full House",odds:11,winning:l};if(t)return{name:"Flush",odds:8,winning:l};if(r)return{name:s===5?"Straight (Wheel)":"Straight",odds:5,winning:l};if(o[0][1]===3)return{name:"Three of a Kind",odds:3,winning:c(u=>u.rank===o[0][0])};if(o[0][1]===2&&o[1][1]===2)return{name:"Two Pair",odds:2,winning:c(u=>a.get(u.rank)===2)};if(o[0][1]===2){const u=o[0][0],d=c(h=>h.rank===u);return u>=10?{name:"Pair of "+du(u),odds:1,winning:d}:{name:"Pair of "+du(u),odds:0,winning:[]}}return{name:"High Card",odds:0,winning:[]}}function du(i){return i===6?"6s":Pn(i)+"s"}function Ry(i,e,t){const n=e*t;if(i<=0)return{activeBets:t,stake:n,winnings:0,returned:0};const s=i*e*t;return{activeBets:t,stake:n,winnings:s,returned:n+s}}function Q(i){return"$"+Math.round(i).toLocaleString("en-US")}function Cy(i){return i===1?["center"]:i===2?["left","right"]:["left","center","right"]}const jc=i=>un(i.rank)+i.suit,qn=["desertTrio","sunsetBoard","monsoon","heatWave","tripleMesa"],ql=[{id:"desertTrio",name:"Desert Trio",short:"Trio",perHand:!0,when:"deal",desc:"your 3 cards, pays right on the deal",pays:[["Straight Flush",40],["Three of a Kind",30],["Straight",5],["Flush",3],["Pair",1]]},{id:"sunsetBoard",name:"Sunset Board",short:"Sunset",perHand:!1,when:"showdown",desc:"the 2 shared cards, pays at showdown",pays:[["Pocket Aces",15],["Any Pair (2s-Ks)",5],["Suited Connectors",4]]},{id:"monsoon",name:"Monsoon",short:"Monsoon",perHand:!0,when:"showdown",desc:"5-card high-hand chase, trips or better",pays:[["Royal Flush",1e3],["Straight Flush",200],["Four of a Kind",50],["Full House",15],["Flush",8],["Straight",5],["Three of a Kind",3]]},{id:"heatWave",name:"Heat Wave",short:"Heat",perHand:!0,when:"showdown",desc:"5-card color & face sweat, best tier pays",pays:[["All Court / Ace Cards",25],["All Same Suit",12],["All Red or All Black",5]]},{id:"tripleMesa",name:"Triple Mesa",short:"Triple",perHand:!1,when:"showdown",desc:"all 3 hands win together",pays:[["All 3 win, 2+ are Two Pair or better",25],["All 3 hands win",8]]}],qo=[0,5,10,25],mp={desertTrio:!0,sunsetBoard:!0,monsoon:!1,heatWave:!1,tripleMesa:!1},Ns=i=>ql.find(e=>e.id===i),eo={name:"",odds:0};function Ly(i){const e=new Map;for(const t of i)e.set(t.rank,(e.get(t.rank)??0)+1);return e}function Py(i){const e=[...new Set(i)].sort((t,n)=>t-n);if(e.length!==i.length)return!1;if(e[e.length-1]-e[0]===e.length-1)return!0;if(e[e.length-1]===14){const t=[...e.slice(0,-1),1].sort((n,s)=>n-s);return t[t.length-1]-t[0]===t.length-1}return!1}function Dy(i){if(i.length!==3)throw new Error("need 3 cards");const e=i.every(r=>r.suit===i[0].suit),t=i.map(r=>r.rank),n=Py(t),s=Math.max(...Ly(i).values());return n&&e?{name:"Straight Flush",odds:40}:s===3?{name:"Three of a Kind",odds:30}:n?{name:"Straight",odds:5}:e?{name:"Flush",odds:3}:s===2?{name:"Pair",odds:1}:eo}function Iy(i){if(i.length!==2)throw new Error("need 2 cards");const[e,t]=i;if(e.rank===t.rank)return e.rank===14?{name:"Pocket Aces",odds:15}:{name:"Pair of "+du(e.rank),odds:5};const n=e.suit===t.suit,r=Math.abs(e.rank-t.rank)===1||Math.min(e.rank,t.rank)===2&&Math.max(e.rank,t.rank)===14;return n&&r?{name:"Suited Connectors",odds:4}:eo}function Ny(i){const e=Zu(i);return e.name==="Royal Flush"?{name:e.name,odds:1e3}:e.name.startsWith("Straight Flush")?{name:"Straight Flush",odds:200}:e.name==="Four of a Kind"?{name:e.name,odds:50}:e.name==="Full House"?{name:e.name,odds:15}:e.name==="Flush"?{name:e.name,odds:8}:e.name.startsWith("Straight")?{name:"Straight",odds:5}:e.name==="Three of a Kind"?{name:e.name,odds:3}:eo}function Uy(i){if(i.length!==5)throw new Error("need 5 cards");if(i.every(t=>t.rank>=11))return{name:"All Court / Ace Cards",odds:25};if(i.every(t=>t.suit===i[0].suit))return{name:"All Same Suit",odds:12};const e=t=>t.suit==="H"||t.suit==="D";return i.every(e)?{name:"All Red",odds:5}:i.every(t=>!e(t))?{name:"All Black",odds:5}:eo}function Fy(i){if(i.length!==3||!i.every(t=>t.odds>0))return eo;const e=i.filter(t=>t.odds>=2).length;return e>=2?{name:"All 3 win, "+e+" Two Pair+",odds:25}:{name:"All 3 hands win",odds:8}}function Ko(i,e,t,n,s){const r=Ns(i).name,a=n.odds>0?t*(n.odds+1):0,o=r+(e?" ("+e+")":""),l=n.odds>0?o+": "+n.name+" "+n.odds+":1 · +"+Q(a):o+": no win · −"+Q(t);return{id:i,name:r,spot:e,wager:t,hit:n.name,odds:n.odds,returned:a,when:s,text:l}}class Oy{constructor(){pe(this,"bankroll",Yn);pe(this,"unit",25);pe(this,"handCount",3);pe(this,"phase","betting");pe(this,"spots",[]);pe(this,"activeIndex",0);pe(this,"community",[]);pe(this,"revealed",[!1,!1]);pe(this,"deck",[]);pe(this,"rigged",null);pe(this,"message","pick a chip and press deal");pe(this,"roundStart",Yn);pe(this,"roundCost",0);pe(this,"roundReturned",0);pe(this,"sideActive",{...mp});pe(this,"sideWager",{desertTrio:0,sunsetBoard:0,monsoon:0,heatWave:0,tripleMesa:0});pe(this,"sideResults",[]);pe(this,"sidePlaced",[]);pe(this,"decideKind",null)}get activeSpots(){return Cy(this.handCount)}get mainCost(){return this.handCount*3*this.unit}sideLive(e){return this.sideActive[e]&&(e!=="tripleMesa"||this.handCount===3)}get liveSideBets(){return qn.filter(e=>this.sideLive(e))}sideCostOf(e,t=this.sideWager[e]){return!this.sideLive(e)||t<=0?0:Ns(e).perHand?t*this.handCount:t}get sideCost(){return qn.reduce((e,t)=>e+this.sideCostOf(t),0)}get dealCost(){return this.mainCost+this.sideCost}get current(){return this.phase!=="decision1"&&this.phase!=="decision2"?null:this.spots[this.activeIndex]??null}get activeStake(){return this.spots.reduce((e,t)=>e+t.bets.filter(Boolean).length*this.unit,0)}get canDeal(){return this.phase==="betting"&&this.bankroll>=this.dealCost}get needsRebuy(){return this.phase!=="decision1"&&this.phase!=="decision2"&&this.bankroll<Ey}get roundNet(){return this.bankroll-this.roundStart}get bets(){return(this.current??this.spots[0])?.bets??[!1,!1,!1]}get player(){return(this.current??this.spots[0])?.cards??[]}get activeBets(){return this.bets.filter(Boolean).length}get result(){return this.spots.length===1?this.spots[0].result:null}setUnit(e){return this.phase!=="betting"||!Ty.includes(e)?!1:(this.unit=e,this.trimSideBets(),this.message=this.bettingMessage(),!0)}setHandCount(e){return this.phase!=="betting"||![1,2,3].includes(e)?!1:(this.handCount=e,this.trimSideBets(),this.message=this.bettingMessage(),!0)}setSideActive(e,t){return qn.includes(e)?(this.sideActive[e]=!!t,t||(this.sideWager[e]=0),this.phase==="betting"&&(this.message=this.bettingMessage()),!0):!1}cycleSideBet(e){if(this.phase!=="betting"||!this.sideLive(e))return!1;const t=qo.indexOf(this.sideWager[e]);for(let n=1;n<=qo.length;n++){const s=qo[(Math.max(t,0)+n)%qo.length];if(s===0||this.mainCost+this.sideCost-this.sideCostOf(e)+this.sideCostOf(e,s)<=this.bankroll)return this.sideWager[e]=s,this.message=this.bettingMessage(),!0}return!1}clearSideBets(){for(const e of qn)this.sideWager[e]=0}trimSideBets(){const e=[...qn].sort((t,n)=>this.sideCostOf(n)-this.sideCostOf(t));for(const t of e){if(this.dealCost<=this.bankroll)break;this.sideWager[t]=0}}bettingMessage(){return this.needsRebuy?"out of chips: rebuy $1,000":this.bankroll<this.dealCost?"not enough chips for "+this.handCount+(this.handCount===1?" hand":" hands")+" at "+Q(this.unit)+(this.sideCost>0?" + side bets":"")+": lower bet, fewer hands, or reset $1,000":this.sideCost>0?"deal "+Q(this.dealCost)+" · side bets "+Q(this.sideCost):"pick a chip and press deal"}deal(){if(this.phase==="showdown"&&this.nextHand(),this.phase!=="betting")return!1;if(this.bankroll<this.dealCost)return this.message=this.bettingMessage(),!1;this.roundStart=this.bankroll,this.roundCost=this.dealCost,this.roundReturned=0,this.bankroll-=this.dealCost,this.sidePlaced=qn.filter(n=>this.sideCostOf(n)>0).map(n=>({id:n,wager:this.sideWager[n],hands:this.handCount})),this.sideResults=[];const e=this.rigged?this.riggedFrom(this.rigged):Is(Ti());this.rigged=null,this.deck=e;const t=this.activeSpots;return this.spots=t.map((n,s)=>({spot:n,cards:e.slice(s*3,s*3+3),bets:[!0,!0,!0],result:null,pulled:0})),this.community=e.slice(t.length*3,t.length*3+2),this.revealed=[!1,!1],this.activeIndex=0,this.phase="decision1",this.resolveDesertTrio(),this.message=this.decisionMessage(),!0}placed(e){return this.sidePlaced.find(t=>t.id===e)??null}resolveDesertTrio(){const e=this.placed("desertTrio");if(e)for(const t of this.spots){const n=Ko("desertTrio",this.spots.length>1?t.spot:null,e.wager,Dy(t.cards),"deal");this.sideResults.push(n),this.bankroll+=n.returned,this.roundReturned+=n.returned}}get desertTrioWon(){return this.sideResults.some(e=>e.id==="desertTrio"&&e.odds>0)}resolveShowdownSideBets(){const e=this.spots.map(t=>t.result.hand);for(const t of this.sidePlaced){if(t.id==="desertTrio")continue;const n=s=>{this.sideResults.push(s),this.bankroll+=s.returned,this.roundReturned+=s.returned};if(t.id==="sunsetBoard")n(Ko(t.id,null,t.wager,Iy(this.community),"showdown"));else if(t.id==="tripleMesa")this.spots.length===3&&n(Ko(t.id,null,t.wager,Fy(e),"showdown"));else for(const s of this.spots){const r=[...s.cards,...this.community];n(Ko(t.id,this.spots.length>1?s.spot:null,t.wager,t.id==="monsoon"?Ny(r):Uy(r),"showdown"))}}}get sideBetWon(){return this.sideResults.some(e=>e.odds>0)}sideSummary(e){return this.sideResults.filter(t=>!e||t.when===e).map(t=>t.text).join(" · ")}riggedFrom(e){const t=new Set(e.map(n=>n.rank+n.suit));return[...e,...Is(Ti().filter(n=>!t.has(n.rank+n.suit)))]}decisionMessage(){const e=this.current;if(!e)return this.message;const t=this.spots.length,n=this.phase==="decision2"?"bet 2":"bet 1";return(t===1?"":"hand "+(this.activeIndex+1)+"/"+t+" ("+e.spot+"): ")+"pull "+n+" or hold bet"}pullBack(){return this.decide(!0)}letItRide(){return this.decide(!1)}decide(e){const t=this.current;if(!t)return this.decideKind=null,!1;const n=this.phase==="decision1"?0:1;return e&&(t.bets[n]=!1,this.bankroll+=this.unit,t.pulled+=this.unit),this.activeIndex<this.spots.length-1?(this.activeIndex++,this.decideKind="next",this.message=this.decisionMessage(),!0):(this.activeIndex=0,this.phase==="decision1"?(this.revealed[0]=!0,this.phase="decision2",this.decideKind="flip1",this.message=this.decisionMessage()):(this.decideKind="flip2",this.showdown()),!0)}showdown(){this.revealed[1]=!0,this.phase="showdown";let e=0;for(const t of this.spots){const n=Zu([...t.cards,...this.community]),s=t.bets.filter(Boolean).length,r=Ry(n.odds,this.unit,s),a=n.odds>0?n.odds+":1 · "+r.activeBets+(r.activeBets===1?" bet":" bets")+" active → +"+Q(r.returned):"no payout · "+r.activeBets+(r.activeBets===1?" bet":" bets")+" lost → −"+Q(r.stake);t.result={...r,hand:n,text:this.spots.length===1?n.name+" · "+a:this.spotText(n,r)},e+=r.returned}this.bankroll+=e,this.roundReturned+=e,this.resolveShowdownSideBets(),this.message=this.showdownMessage()}spotText(e,t){return e.odds>0?"WIN · "+e.name+" "+e.odds+":1 · +"+Q(t.returned):"NO WIN · "+e.name}showdownMessage(){if(this.spots.length===1){const n=this.spots[0].result,s=n,r=n.hand.odds>0?n.hand.odds+":1 · "+s.activeBets+(s.activeBets===1?" bet":" bets")+" active → +"+Q(s.returned):"no payout · "+s.activeBets+(s.activeBets===1?" bet":" bets")+" lost → −"+Q(s.stake);return n.hand.name+" · "+r}const e=this.spots.map(n=>n.spot+" "+(n.result.hand.odds>0?n.result.hand.name+" +"+Q(n.result.returned):"no win")),t=this.roundNet;return e.join(" · ")+" · net "+(t>=0?"+":"−")+Q(Math.abs(t))}nextHand(){return this.phase!=="showdown"?!1:(this.phase="betting",this.spots=[],this.community=[],this.revealed=[!1,!1],this.activeIndex=0,this.sideResults=[],this.sidePlaced=[],this.message=this.bettingMessage(),!0)}rebuy(){this.bankroll=Yn,this.phase==="showdown"&&this.nextHand(),this.message=this.bettingMessage()}snapshot(){const e=this.current??this.spots[0]??null,t=this.spots.length===1?this.spots[0].result:null;return{bankroll:this.bankroll,unit:this.unit,phase:this.phase,handCount:this.handCount,bets:e?[...e.bets]:[!1,!1,!1],activeBets:e?e.bets.filter(Boolean).length:0,player:e?e.cards.map(jc):[],community:this.community.map(jc),revealed:[...this.revealed],result:t?{name:t.hand.name,odds:t.hand.odds,returned:t.returned,text:t.text,winning:t.hand.winning}:null,message:this.message,needsRebuy:this.needsRebuy,dealCost:this.dealCost,canDeal:this.canDeal,activeStake:this.activeStake,activeIndex:this.activeIndex,currentSpot:this.current?.spot??null,spots:this.spots.map(n=>({spot:n.spot,cards:n.cards.map(jc),bets:[...n.bets],activeBets:n.bets.filter(Boolean).length,pulled:n.pulled,result:n.result?{name:n.result.hand.name,odds:n.result.hand.odds,returned:n.result.returned,text:n.result.text,winning:n.result.hand.winning}:null})),roundReturned:this.roundReturned,roundNet:this.phase==="showdown"?this.roundNet:0,roundCost:this.roundCost,mainCost:this.mainCost,sideCost:this.sideCost,sideActive:{...this.sideActive},sideWager:{...this.sideWager},liveSideBets:this.liveSideBets,sideCosts:Object.fromEntries(qn.map(n=>[n,this.sideCostOf(n)])),sidePlaced:this.sidePlaced.map(n=>({...n})),sideResults:this.sideResults.map(n=>({...n})),desertTrioWon:this.desertTrioWon,sideBetWon:this.sideBetWon}}}function ks(i,e){const t=document.createElement("canvas");return t.width=i,t.height=e,{c:t,ctx:t.getContext("2d")}}function Hs(i,e=!0){const t=new fr(i);return e&&(t.colorSpace=Ot),t.anisotropy=8,t}const gp={S:"#111318",C:"#111318",H:"#c8102e",D:"#c8102e"};function af(i,e,t,n,s){if(i.save(),i.translate(t,n),i.fillStyle=gp[e],i.beginPath(),e==="D")i.moveTo(0,-s*.55),i.lineTo(s*.42,0),i.lineTo(0,s*.55),i.lineTo(-s*.42,0),i.closePath();else if(e==="H")i.moveTo(0,s*.5),i.bezierCurveTo(-s*.62,s*.05,-s*.5,-s*.5,0,-s*.18),i.bezierCurveTo(s*.5,-s*.5,s*.62,s*.05,0,s*.5);else if(e==="S")i.moveTo(0,-s*.52),i.bezierCurveTo(s*.62,s*0,s*.5,s*.42,0,s*.16),i.bezierCurveTo(-s*.5,s*.42,-s*.62,s*0,0,-s*.52),i.fill(),i.beginPath(),i.moveTo(-s*.2,s*.52),i.quadraticCurveTo(0,s*.3,0,s*.05),i.quadraticCurveTo(0,s*.3,s*.2,s*.52),i.closePath();else{const r=s*.2;i.arc(0,-s*.26,r,0,Math.PI*2),i.moveTo(-s*.24+r,s*.08),i.arc(-s*.24,s*.08,r,0,Math.PI*2),i.moveTo(s*.24+r,s*.08),i.arc(s*.24,s*.08,r,0,Math.PI*2),i.fill(),i.beginPath(),i.moveTo(-s*.16,s*.52),i.quadraticCurveTo(0,s*.3,0,s*.02),i.quadraticCurveTo(0,s*.3,s*.16,s*.52),i.closePath()}i.fill(),i.restore()}const Jt=256,gt=360;function Ln(i,e,t,n,s,r){i.beginPath(),i.moveTo(e+r,t),i.arcTo(e+n,t,e+n,t+s,r),i.arcTo(e+n,t+s,e,t+s,r),i.arcTo(e,t+s,e,t,r),i.arcTo(e,t,e+n,t,r),i.closePath()}function By(i,e,t){i.fillStyle="#ffffff",Ln(i,3,3,Jt-6,gt-6,18),i.fill(),i.lineWidth=7,i.strokeStyle="#14161b",Ln(i,4,4,Jt-8,gt-8,18),i.stroke();const n=un(e),s=gp[t],r=a=>{i.save(),a&&(i.translate(Jt,gt),i.rotate(Math.PI)),i.fillStyle=s,i.textAlign="center",i.textBaseline="middle",i.font="900 "+(n==="10"?92:112)+"px Arial, Helvetica, sans-serif",i.fillText(n,n==="10"?58:52,66),af(i,t,n==="10"?58:52,150,62),i.restore()};r(!1),r(!0),i.fillStyle=s,i.textAlign="center",i.textBaseline="middle",i.font="900 "+(n==="10"?118:140)+"px Arial, Helvetica, sans-serif",i.lineWidth=3,i.strokeStyle=s,i.fillText(n,Jt/2,gt/2-52),af(i,t,Jt/2,gt/2+72,118)}function ky(){const{c:i,ctx:e}=ks(Jt*13,gt*4);yl.forEach((n,s)=>{for(let r=0;r<13;r++)e.save(),e.translate(r*Jt,s*gt),By(e,r+2,n),e.restore()});const t=Hs(i);return t.generateMipmaps=!0,t.minFilter=1008,{texture:t,uv:n=>[(n.rank-2)/13,(3-yl.indexOf(n.suit))/4]}}let hu=null;const _p=new WeakMap;function xp(i){if(!hu)return;const e=i.getContext("2d");e.save(),Ln(e,14,14,Jt-28,gt-28,12),e.clip(),e.drawImage(hu,14,14,Jt-28,gt-28),e.restore()}function Hy(i,e){hu=e;const t=_p.get(i);!t||!e||(xp(t),i.needsUpdate=!0)}function Gy(){const{c:i,ctx:e}=ks(Jt,gt);e.fillStyle="#fbf6ec",Ln(e,3,3,Jt-6,gt-6,18),e.fill(),e.lineWidth=4,e.strokeStyle="#2a1a12",Ln(e,3,3,Jt-6,gt-6,18),e.stroke();const t=e.createLinearGradient(0,16,0,gt-16);t.addColorStop(0,"#c9603a"),t.addColorStop(.55,"#b24e30"),t.addColorStop(1,"#8e3a26"),Ln(e,14,14,Jt-28,gt-28,12),e.fillStyle=t,e.fill(),e.save(),Ln(e,14,14,Jt-28,gt-28,12),e.clip(),e.strokeStyle="rgba(15, 89, 89, 0.85)",e.lineWidth=5;const n=36;for(let o=-gt;o<Jt+gt;o+=n)e.beginPath(),e.moveTo(o,0),e.lineTo(o+gt,gt),e.stroke(),e.beginPath(),e.moveTo(o,gt),e.lineTo(o+gt,0),e.stroke();e.strokeStyle="rgba(240, 200, 120, 0.35)",e.lineWidth=1.5;for(let o=-gt+n/2;o<Jt+gt;o+=n)e.beginPath(),e.moveTo(o,0),e.lineTo(o+gt,gt),e.stroke(),e.beginPath(),e.moveTo(o,gt),e.lineTo(o+gt,0),e.stroke();e.restore(),e.strokeStyle="#e9c27a",e.lineWidth=4,Ln(e,22,22,Jt-44,gt-44,8),e.stroke(),e.strokeStyle="#0f5959",e.lineWidth=3,Ln(e,29,29,Jt-58,gt-58,6),e.stroke();const s=Jt/2,r=gt/2;e.fillStyle="#0d4a4c",e.beginPath(),e.arc(s,r,62,0,Math.PI*2),e.fill(),e.strokeStyle="#f0cc84",e.lineWidth=4,e.beginPath(),e.arc(s,r,62,0,Math.PI*2),e.stroke(),e.strokeStyle="#e9c27a",e.lineWidth=3;for(let o=0;o<16;o++){const l=o/16*Math.PI*2,c=40,u=o%2?50:56;e.beginPath(),e.moveTo(s+Math.cos(l)*c,r+Math.sin(l)*c),e.lineTo(s+Math.cos(l)*u,r+Math.sin(l)*u),e.stroke()}e.fillStyle="#c9603a",e.beginPath(),e.moveTo(s,r-36),e.lineTo(s+30,r),e.lineTo(s,r+36),e.lineTo(s-30,r),e.closePath(),e.fill(),e.strokeStyle="#f6d99a",e.lineWidth=2.5,e.stroke(),e.fillStyle="#fbe7b8",e.beginPath(),e.moveTo(s,r-16),e.lineTo(s+13,r),e.lineTo(s,r+16),e.lineTo(s-13,r),e.closePath(),e.fill();for(const o of[-104,104])e.fillStyle="#f0cc84",e.beginPath(),e.moveTo(s,r+o-12),e.lineTo(s+10,r+o),e.lineTo(s,r+o+12),e.lineTo(s-10,r+o),e.closePath(),e.fill();const a=Hs(i);return _p.set(a,i),xp(i),a}let ba={};function of(i){ba={...i}}function lf(i,e){const t=parseInt(i.slice(1),16),n=s=>Math.max(0,Math.min(255,Math.round(e<0?s*(1+e):s+(255-s)*e)));return"#"+[n(t>>16),n(t>>8&255),n(t&255)].map(s=>s.toString(16).padStart(2,"0")).join("")}const nt={x0:-.9,x1:.9,z0:-.46,z1:.46,w:1800,h:920};function Fr(i,e){return[(i-nt.x0)/(nt.x1-nt.x0)*nt.w,(e-nt.z0)/(nt.z1-nt.z0)*nt.h]}function Kl(i,e){const{c:t,ctx:n}=ks(nt.w,nt.h),s=n.createRadialGradient(nt.w/2,nt.h*.55,80,nt.w/2,nt.h*.55,nt.w*.62),r=ba.color;if(s.addColorStop(0,r?lf(r,.1):"#13696a"),s.addColorStop(.55,r??"#0f5959"),s.addColorStop(1,r?lf(r,-.36):"#0a3a3c"),n.fillStyle=s,n.fillRect(0,0,nt.w,nt.h),ba.logo){const x=ba.logo,E=x.naturalWidth||x.width||1,y=x.naturalHeight||x.height||1,w=Math.min(520/E,300/y),T=E*w,_=y*w;n.save(),n.globalAlpha=.38,n.drawImage(x,nt.w/2-T/2,nt.h*.56-_/2,T,_),n.restore()}let a=7;const o=()=>(a=a*1664525+1013904223>>>0,a/4294967296);for(let x=0;x<9e3;x++)n.fillStyle=o()>.5?"rgba(255,255,255,0.025)":"rgba(0,0,0,0.05)",n.fillRect(o()*nt.w,o()*nt.h,2,2);const l="rgba(240, 204, 128, 0.95)",c="rgba(214, 138, 84, 0.95)",u="rgba(255, 246, 222, 0.95)";n.textAlign="center",n.textBaseline="middle",n.strokeStyle=c,n.lineWidth=7,Ln(n,14,14,nt.w-28,nt.h-28,26),n.stroke(),n.strokeStyle=l,n.lineWidth=3,Ln(n,28,28,nt.w-56,nt.h-56,20),n.stroke();const d=(x,E,y,w)=>{n.fillStyle=w,n.beginPath(),n.moveTo(x,E-y),n.lineTo(x+y*.8,E),n.lineTo(x,E+y),n.lineTo(x-y*.8,E),n.closePath(),n.fill()};for(let x=70;x<nt.w-60;x+=58)d(x,21,6,l),d(x,nt.h-21,6,l);for(let x=70;x<nt.h-60;x+=58)d(21,x,6,l),d(nt.w-21,x,6,l);for(const[x,E]of[[52,52],[nt.w-52,52],[52,nt.h-52],[nt.w-52,nt.h-52]])d(x,E,16,c),d(x,E,8,"#0a3a3c"),d(x,E,4,l);const h=nt.w/2,f=Fr(0,-.012)[1];((x,E,y,w,T)=>{n.font=y,n.fillStyle=w;const _=[...x],M=_.map(U=>n.measureText(U).width+T);let P=-M.reduce((U,B)=>U+B,0)/E/2;for(let U=0;U<_.length;U++){const B=M[U]/2/E;P+=B,n.save(),n.translate(h,f+E),n.rotate(P),n.lineWidth=7,n.strokeStyle="rgba(4, 28, 30, 0.85)",n.lineJoin="round",n.strokeText(_[U],0,-E),n.fillStyle=w,n.fillText(_[U],0,-E),n.restore(),P+=B}})((ba.title||"MESA NIGHTS POKER").toUpperCase().slice(0,32),1500,"bold 50px Georgia, serif",l,8),n.font="bold 24px Arial, sans-serif",n.fillStyle=u,n.fillText("ARIZONA DESERT LOUNGE  ·  PLAY CHIPS ONLY",h,Fr(0,-.05)[1]);for(const x of e){const[E,y]=Fr(x.x-x.w/2,x.z-x.h/2),[w,T]=Fr(x.x+x.w/2,x.z+x.h/2);n.strokeStyle="rgba(240, 204, 128, 0.6)",n.lineWidth=3,Ln(n,E,y,w-E,T-y,10),n.stroke()}for(const x of i){const[E,y]=Fr(x.x,x.z),w=.058/(nt.x1-nt.x0)*nt.w;n.beginPath(),n.arc(E,y,w,0,Math.PI*2),n.strokeStyle=c,n.lineWidth=7,n.stroke(),n.beginPath(),n.arc(E,y,w*.8,0,Math.PI*2),n.strokeStyle=l,n.lineWidth=2.5,n.stroke(),n.fillStyle=u,n.font="bold 58px Georgia, serif",n.fillText(x.label,E,y+2)}const g=["BET 1","BET 2","BET $"];i.forEach((x,E)=>{const[y,w]=Fr(x.x+(x.captionDx??0),x.z+(x.captionAbove?-.076:.078));n.fillStyle=l,n.font="bold 24px Arial, sans-serif",n.fillText(x.caption??g[E%3],y,w)});const p=Hs(t);return p.wrapS=p.wrapT=1001,p}class zy{constructor(){pe(this,"canvas");pe(this,"ctx");pe(this,"texture");const{c:e,ctx:t}=ks(1280,800);this.canvas=e,this.ctx=t,this.texture=Hs(e)}draw(e,t,n,s="ARIZONA DESERT LOUNGE  ·  PLAY CHIPS ONLY",r=null){const a=this.ctx,o=1280,l=800;a.fillStyle="#0b2a2b",a.fillRect(0,0,o,l),a.strokeStyle="#c8824f",a.lineWidth=14,a.strokeRect(12,12,o-24,l-24),a.strokeStyle="#7a5a24",a.lineWidth=3,a.strokeRect(30,30,o-60,l-60),a.textAlign="center",a.textBaseline="middle",a.fillStyle="#f3d58a",a.font="bold 76px Georgia, serif",a.fillText("MESA NIGHTS POKER",o/2,92),a.fillStyle="#e9e2cf",a.font="30px Arial, sans-serif",a.fillText(s,o/2,150);const c=r??[["Royal Flush","1000 : 1"],["Straight Flush","200 : 1"],["Four of a Kind","50 : 1"],["Full House","11 : 1"],["Flush","8 : 1"],["Straight","5 : 1"],["Three of a Kind","3 : 1"],["Two Pair","2 : 1"],["Pair of 10s or Better","1 : 1"]],u=c.length>9?42:50;a.font="bold 40px Arial, sans-serif",c.forEach(([d,h],f)=>{const m=212+f*u,v=n&&(n===d||n.startsWith(d)||d==="Pair of 10s or Better"&&/^Pair of (10s|Jacks|Queens|Kings|Aces)$/.test(n)||d==="Straight Flush"&&n.startsWith("Straight Flush"));v&&(a.fillStyle="rgba(216, 178, 94, 0.32)",a.fillRect(70,m-24,o-140,48)),a.textAlign="left",a.fillStyle=v?"#fff4cf":"#f4efe2",a.fillText(d,100,m),a.textAlign="right",a.fillStyle=v?"#fff4cf":"#f3d58a",a.fillText(h,o-100,m)}),a.fillStyle="#06191a",a.fillRect(44,668,o-88,96),a.strokeStyle="#d8b25e",a.lineWidth=3,a.strokeRect(44,668,o-88,96),a.textAlign="center",a.fillStyle="#ffffff",a.font="bold 44px Arial, sans-serif",fu(a,e,o/2,t?700:716,o-120),t&&(a.fillStyle="#f3d58a",a.font="bold 32px Arial, sans-serif",fu(a,t,o/2,742,o-120)),this.texture.needsUpdate=!0}}function fu(i,e,t,n,s){let r=parseInt(i.font.match(/(\d+)px/)[1],10);for(;i.measureText(e).width>s&&r>18;)r-=2,i.font=i.font.replace(/\d+px/,r+"px");i.fillText(e,t,n)}function vp(i,e,t=!1){const{c:n,ctx:s}=ks(512,192),r={gold:["#f0c860","#b8862c"],green:["#2fbf6a","#15703a"],red:["#e0504a","#8c1f1c"],dark:["#2c3140","#14171f"],chip:["#f4f1ea","#cfc8b8"]},[a,o]=r[e],l=s.createLinearGradient(0,0,0,192);return l.addColorStop(0,a),l.addColorStop(1,o),s.fillStyle=t?"#ffe28a":l,Ln(s,6,6,500,180,40),s.fill(),s.lineWidth=t?14:8,s.strokeStyle=t?"#ffffff":e==="chip"?"#8a1c1c":"#f8e7b0",Ln(s,6,6,500,180,40),s.stroke(),s.fillStyle=t||e==="gold"||e==="chip"?"#1a1206":"#ffffff",s.textAlign="center",s.textBaseline="middle",s.font="bold 84px Arial, sans-serif",fu(s,i,256,100,450),Hs(n)}function Vy(){const{c:i,ctx:e}=ks(256,256),t=e.createRadialGradient(128,128,20,128,128,126);return t.addColorStop(0,"rgba(255,255,255,0.85)"),t.addColorStop(.55,"rgba(255,255,255,0.45)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,256,256),Hs(i,!1)}function Wy(){const i=new Bf,e=new ut(new Cn(20,10,20),new Vt({color:new Oe(.16,.08,.1),side:1}));i.add(e);const t=(n,s,r,a,o)=>{const l=new ut(new En(n,s),new Vt({color:new Oe(...r).multiplyScalar(a),side:2}));l.position.set(...o),l.lookAt(0,0,0),i.add(l)};return t(6,6,[1,.74,.42],8,[0,4.9,0]),t(18,4,[1,.52,.22],3.2,[0,.6,-9.8]),t(18,5,[.42,.3,.72],1.8,[0,4.5,-9.8]),t(18,4,[.36,.34,.8],1.4,[-9.8,2,0]),t(18,4,[1,.62,.34],1.4,[9.8,1.5,0]),t(18,3,[.95,.55,.32],1,[0,1,9.8]),i}function Xy(){const{c:i,ctx:e}=ks(512,512);let t=23;const n=()=>(t=t*1664525+1013904223>>>0,t/4294967296);e.fillStyle="#8c847c",e.fillRect(0,0,512,512);for(let r=0;r<260;r++){const a=n()*512,o=n()*512,l=10+n()*60,c=e.createRadialGradient(a,o,0,a,o,l),u=n()>.6;c.addColorStop(0,u?"rgba(214,150,100,0.10)":n()>.5?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.10)"),c.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=c,e.fillRect(a-l,o-l,l*2,l*2)}e.strokeStyle="rgba(0,0,0,0.38)",e.lineWidth=3;for(let r=0;r<=2;r++){const a=r*256+.5;e.beginPath(),e.moveTo(a,0),e.lineTo(a,512),e.stroke(),e.beginPath(),e.moveTo(0,a),e.lineTo(512,a),e.stroke()}const s=Hs(i);return s.wrapS=s.wrapT=1e3,s.repeat.set(4,4),s}function qy(){const{c:t,ctx:n}=ks(4096,512);n.clearRect(0,0,4096,512);let s=99;const r=()=>(s=s*1664525+1013904223>>>0,s/4294967296),a=508,o=(d,h,f,m,v)=>{n.fillStyle=d,n.beginPath(),n.moveTo(0,a);let g=0;for(n.lineTo(0,h+r()*f);g<4096;){const p=m*(.6+r()*.9),x=h+r()*f;v?(n.lineTo(g+p*.15,x),n.lineTo(g+p*.85,x),n.lineTo(g+p,x+f*.5)):(n.lineTo(g+p*.5,x),n.lineTo(g+p,x+f*(.3+r()*.5))),g+=p}n.lineTo(4096,a),n.closePath(),n.fill()};o("rgba(92, 52, 78, 0.92)",250,70,260,!1),o("rgba(70, 34, 52, 0.96)",300,60,340,!0);const l=(d,h,f,m)=>{n.fillStyle=m,n.beginPath(),n.moveTo(d-h*.7,a),n.lineTo(d-h*.5,a-f*.55),n.lineTo(d-h*.36,a-f),n.lineTo(d+h*.34,a-f),n.lineTo(d+h*.5,a-f*.5),n.lineTo(d+h*.72,a),n.closePath(),n.fill()};l(620,360,250,"#3e1f2e"),l(2150,460,290,"#3a1c2b"),l(3300,300,220,"#3e1f2e"),o("rgba(40, 18, 28, 1)",380,40,300,!1);const c=(d,h)=>{n.fillStyle="#1c0f16";const f=16*h,m=150*h,v=(g,p,x,E,y)=>{Ln(n,g,p,x,E,y),n.fill()};v(d-f/2,a-m,f,m,f/2),v(d-f*2.1,a-m*.72,f*.7,m*.34,f*.35),v(d-f*2.1,a-m*.46,f*1.8,f*.7,f*.3),v(d+f*1.4,a-m*.84,f*.7,m*.36,f*.35),v(d+f*.3,a-m*.56,f*1.8,f*.7,f*.3)};for(let d=0;d<26;d++){const h=60+d*157.53846153846155+r()*60;c(h,.55+r()*.75)}const u=Hs(t);return u.wrapS=1e3,u}const Tn=[{title:"Show Me on the Floor",file:"audio/show-me-on-the-floor.mp3",genre:"Late-Night R&B",album:"2AM On Main Street"},{title:"Barbie Is a Bitch",file:"audio/barbie-is-a-bitch.mp3",genre:"Dance / Club",album:"Mesa Nights Singles"},{title:"Choosin' Arizona",file:"audio/choosin-arizona.mp3",genre:"Late-Night R&B",album:"2AM On Main Street"},{title:"Monsoon Heat",file:"audio/monsoon-heat.mp3",genre:"Late-Night R&B",album:"2AM On Main Street"},{title:"Desert Heat",file:"audio/desert-heat.mp3",genre:"Conscious Hip-Hop",album:"The People's Receipt"},{title:"Say It Anyway",file:"audio/say-it-anyway.mp3",genre:"Political Hip-Hop",album:"Say It Anyway"},{title:"No Snow in Phoenix",file:"audio/no-snow-in-phoenix.mp3",genre:"Holiday",album:"Mesa Nights Holiday Album"}],Sp=[...new Set(Tn.map(i=>i.genre))],Ky=.28;class Yy{constructor(e){pe(this,"el");pe(this,"index",0);pe(this,"enabled",!1);pe(this,"onChange",()=>{});pe(this,"loaded",-1);this.base=e,this.el=new Audio,this.el.preload="none",this.el.volume=Ky,this.el.addEventListener("ended",()=>{this.index=(this.index+1)%Tn.length,this.start()}),this.el.addEventListener("play",()=>this.onChange()),this.el.addEventListener("pause",()=>this.onChange()),this.el.addEventListener("error",()=>this.onChange()),this.el.addEventListener("volumechange",()=>this.onChange())}get track(){return Tn[this.index]}get playing(){return this.enabled&&!this.el.paused}load(){this.loaded!==this.index&&(this.loaded=this.index,this.el.src=this.base+this.track.file)}start(){this.load(),this.enabled=!0;try{const e=this.el.play();e&&typeof e.catch=="function"&&e.catch(()=>{this.onChange()})}catch{}this.onChange()}play(){this.start()}pause(){this.enabled=!1,this.el.pause(),this.onChange()}toggle(){this.enabled?this.pause():this.play()}playIndex(e){e<0||e>=Tn.length||(this.index=e,this.start())}next(){this.index=(this.index+1)%Tn.length,this.enabled?this.start():(this.load(),this.onChange())}prev(){this.el.currentTime<=3&&(this.index=(this.index-1+Tn.length)%Tn.length),this.enabled?this.start():(this.load(),this.onChange())}setVolume(e){this.el.volume=Math.min(1,Math.max(0,e)),this.onChange()}state(){return{enabled:this.enabled,playing:this.playing,paused:this.el.paused,index:this.index,title:this.track.title,genre:this.track.genre,file:this.track.file,volume:this.el.volume,currentTime:this.el.currentTime,tracks:Tn.map(e=>e.title),catalog:Tn.map(e=>({title:e.title,genre:e.genre,album:e.album,file:e.file}))}}}class $y{constructor(){pe(this,"ctx",null);pe(this,"muted",!1);try{this.muted=localStorage.getItem("lir-muted")==="1"}catch{}}unlock(){if(!this.ctx)try{this.ctx=new AudioContext}catch{return}this.ctx.state==="suspended"&&this.ctx.resume()}toggle(){this.muted=!this.muted;try{localStorage.setItem("lir-muted",this.muted?"1":"0")}catch{}return this.muted}noise(e,t,n,s=0){const r=this.ctx;if(!r||this.muted)return;const a=Math.floor(r.sampleRate*e),o=r.createBuffer(1,a,r.sampleRate),l=o.getChannelData(0);for(let h=0;h<a;h++)l[h]=(Math.random()*2-1)*(1-h/a);const c=r.createBufferSource();c.buffer=o;const u=r.createBiquadFilter();u.type="bandpass",u.frequency.value=t,u.Q.value=.9;const d=r.createGain();d.gain.value=n,c.connect(u).connect(d).connect(r.destination),c.start(r.currentTime+s)}tone(e,t,n,s=0,r="sine"){const a=this.ctx;if(!a||this.muted)return;const o=a.createOscillator();o.type=r,o.frequency.value=e;const l=a.createGain(),c=a.currentTime+s;l.gain.setValueAtTime(1e-4,c),l.gain.exponentialRampToValueAtTime(n,c+.012),l.gain.exponentialRampToValueAtTime(1e-4,c+t),o.connect(l).connect(a.destination),o.start(c),o.stop(c+t+.02)}card(){this.noise(.09,2600,.35)}flip(){this.noise(.06,3800,.3)}chip(){this.tone(3200,.08,.12,0,"triangle"),this.tone(4700,.06,.08,.015,"sine"),this.noise(.04,5200,.12)}click(){this.tone(900,.05,.08,0,"square")}win(e=!1){(e?[523,659,784,1047,1319]:[659,784,988]).forEach((n,s)=>this.tone(n,.45,.12,s*.09))}lose(){this.tone(220,.25,.08,0,"sine"),this.tone(175,.35,.07,.12,"sine")}pull(){this.chip()}}const bp=["wrist","thumb-metacarpal","thumb-phalanx-proximal","thumb-phalanx-distal","thumb-tip","index-finger-metacarpal","index-finger-phalanx-proximal","index-finger-phalanx-intermediate","index-finger-phalanx-distal","index-finger-tip","middle-finger-metacarpal","middle-finger-phalanx-proximal","middle-finger-phalanx-intermediate","middle-finger-phalanx-distal","middle-finger-tip","ring-finger-metacarpal","ring-finger-phalanx-proximal","ring-finger-phalanx-intermediate","ring-finger-phalanx-distal","ring-finger-tip","pinky-finger-metacarpal","pinky-finger-phalanx-proximal","pinky-finger-phalanx-intermediate","pinky-finger-phalanx-distal","pinky-finger-tip"],Zy={thumbsUp:400,thumbsDown:400,palmUp:400,ok:400},Jy=900,Qy=.028,yp=["index-finger","middle-finger","ring-finger","pinky-finger"],Ha=(i,e)=>({x:i.x-e.x,y:i.y-e.y,z:i.z-e.z}),Mp=i=>Math.hypot(i.x,i.y,i.z),Ga=(i,e)=>Mp(Ha(i,e)),jy=(i,e)=>({x:i.y*e.z-i.z*e.y,y:i.z*e.x-i.x*e.z,z:i.x*e.y-i.y*e.x});function pu(i){const e=Mp(i)||1;return{x:i.x/e,y:i.y/e,z:i.z/e}}function eM(i){if(!i)return!1;for(const e of bp){const t=i[e];if(!t||!Number.isFinite(t.x)||!Number.isFinite(t.y)||!Number.isFinite(t.z))return!1}return!0}function tM(i,e){const t=[i[e+"-metacarpal"],i[e+"-phalanx-proximal"],i[e+"-phalanx-intermediate"],i[e+"-phalanx-distal"],i[e+"-tip"]];let n=0;for(let s=1;s<t.length;s++)n+=Ga(t[s-1],t[s]);return n>0?Ga(t[0],t[4])/n:0}function nM(i){const e=[i["thumb-metacarpal"],i["thumb-phalanx-proximal"],i["thumb-phalanx-distal"],i["thumb-tip"]];let t=0;for(let n=1;n<e.length;n++)t+=Ga(e[n-1],e[n]);return t>0?Ga(e[0],e[3])/t:0}const Yo=.86,iM=.68;function sM(i,e){const t=Ha(i["middle-finger-phalanx-proximal"],i.wrist),n=Ha(i["index-finger-phalanx-proximal"],i["pinky-finger-phalanx-proximal"]),s=pu(jy(n,t));return e==="right"?s:{x:-s.x,y:-s.y,z:-s.z}}function Tp(i,e){const t={pose:null,straight:[],thumbStraight:0,thumbTipIndexTip:0,thumbDirY:0,palmUp:0};if(!eM(i))return t;const n=yp.map(f=>tM(i,f)),s=nM(i),r=Ga(i["thumb-tip"],i["index-finger-tip"]),a=pu(Ha(i["thumb-tip"],i["thumb-phalanx-proximal"])).y,o=sM(i,e).y,l={pose:null,straight:n,thumbStraight:s,thumbTipIndexTip:r,thumbDirY:a,palmUp:o},c=n.every(f=>f<iM),u=n[1]>Yo&&n[2]>Yo&&n[3]>Yo,d=n[0]>Yo&&u,h=r<Qy;return c&&s>.85&&!h?(a>.7?l.pose="thumbsUp":a<-.7&&(l.pose="thumbsDown"),l):h&&u&&n[0]<.9?(l.pose="ok",l):h?(l.pose="pinch",l):(e==="left"&&d&&o>.7&&Math.abs(pu(Ha(i["middle-finger-tip"],i.wrist)).y)<.6&&(l.pose="palmUp"),l)}function rM(i,e){return Tp(i,e).pose}function aM(i,e){return i==="thumbsUp"||i==="thumbsDown"?e==="decision1"||e==="decision2":i==="ok"?e==="betting":!0}class oM{constructor(){pe(this,"enabled",!0);pe(this,"cooldownUntil",-1/0);pe(this,"lastFired",null);pe(this,"firedCount",0);pe(this,"hands",{left:{cand:null,since:0,fired:!1,pinchLatched:!1,touching:!1,lastSeen:-1/0},right:{cand:null,since:0,fired:!1,pinchLatched:!1,touching:!1,lastSeen:-1/0}})}reset(){for(const e of["left","right"])this.hands[e]={cand:null,since:0,fired:!1,pinchLatched:!1,touching:!1,lastSeen:-1/0};this.cooldownUntil=-1/0}notePinchSelect(e){this.hands[e].pinchLatched=!0}update(e,t,n,s){const r=this.hands[e];if(n-r.lastSeen>250&&(r.cand=null,r.fired=!1,r.pinchLatched=!1,r.touching=!1),r.lastSeen=n,!t)return r.cand=null,r.fired=!1,r.pinchLatched=!1,r.touching=!1,null;const a=rM(t,e),o=a==="ok"||a==="pinch";o||(r.pinchLatched=!1),r.touching=o;const l=a==="thumbsUp"||a==="thumbsDown"||a==="palmUp"||a==="ok"?a:null;return l?(l!==r.cand&&(r.cand=l,r.since=n,r.fired=!1),!this.enabled||r.fired||l==="ok"&&r.pinchLatched?null:aM(l,s)?n-r.since<Zy[l]||n<this.cooldownUntil?null:(r.fired=!0,this.cooldownUntil=n+Jy,this.firedCount++,this.lastFired={gesture:l,hand:e,at:n},this.lastFired):(r.since=n,null)):(r.cand=null,r.fired=!1,null)}debug(){const e=t=>({cand:this.hands[t].cand,fired:this.hands[t].fired,pinchLatched:this.hands[t].pinchLatched});return{enabled:this.enabled,cooldownUntil:this.cooldownUntil,firedCount:this.firedCount,lastFired:this.lastFired,left:e("left"),right:e("right")}}}function lM(i,e){const t=Math.cos(e),n=Math.sin(e);return{x:i.x,y:i.y*t-i.z*n,z:i.y*n+i.z*t}}function cM(i,e){const t=Math.cos(e),n=Math.sin(e);return{x:i.x*t-i.y*n,y:i.x*n+i.y*t,z:i.z}}function uM(i,e,t,n){const s=[{x:i,y:e-.03,z:0}];let r={x:i,y:e,z:0};s.push(r);const a=[n*1.35,n*1.75,n*1.6];let o=0;for(let l=0;l<3;l++)o+=a[l],r={x:i,y:r.y+t[l]*Math.cos(o),z:r.z-t[l]*Math.sin(o)},s.push(r);return s}function dM(i,e="right",t={}){const n={};n.wrist={x:0,y:0,z:0};const s=.04,r=.95,a=.42;let o=[s,s,s,s],l="out";switch(i){case"thumbsUp":o=[r,r,r,r],l="up";break;case"thumbsDown":o=[r,r,r,r],l="down";break;case"fist":o=[r,r,r,r],l="relaxed";break;case"relaxed":o=[a,a,a,a],l="relaxed";break;case"point":o=[s,r,r,r],l="relaxed";break;case"ok":o=[.62,s,s,s],l="touch";break;case"pinch":o=[.62,.5,.5,.5],l="touch";break;case"palmUp":case"open":default:o=[s,s,s,s],l="out";break}const c=[-.03,-.01,.012,.032],u=[[.04,.025,.02],[.045,.028,.02],[.04,.026,.019],[.032,.02,.017]];yp.forEach((E,y)=>{const w=uM(c[y],.07,u[y],o[y]);["-metacarpal","-phalanx-proximal","-phalanx-intermediate","-phalanx-distal","-tip"].forEach((T,_)=>{n[E+T]=w[_]})});const d={x:-.035,y:.02,z:.005};let h,f,m;l==="up"?(h={x:-.045,y:.06,z:.012},f={x:-.045,y:.095,z:.012},m={x:-.045,y:.125,z:.012}):l==="down"?(h={x:-.045,y:-.02,z:.012},f={x:-.045,y:-.055,z:.012},m={x:-.045,y:-.085,z:.012}):l==="touch"?(m={...n["index-finger-tip"]},m.x-=.012,f={x:m.x-.012,y:m.y-.026,z:m.z+.004},h={x:-.05,y:.045,z:.012}):l==="relaxed"?(h={x:-.055,y:.045,z:.012},f={x:-.048,y:.07,z:0},m={x:-.035,y:.085,z:-.012}):(h={x:-.06,y:.045,z:.005},f={x:-.08,y:.065,z:.005},m={x:-.098,y:.085,z:.005}),n["thumb-metacarpal"]=d,n["thumb-phalanx-proximal"]=h,n["thumb-phalanx-distal"]=f,n["thumb-tip"]=m;let v=n;if(i==="palmUp"){v={};for(const E of Object.keys(n))v[E]=lM(n[E],Math.PI/2)}const g=t.rotZ??0,p=t.offset??{x:e==="left"?-.2:.2,y:1.1,z:-.35},x={};for(const E of Object.keys(v)){let y=v[E];e==="left"&&(y={x:-y.x,y:y.y,z:y.z}),g&&(y=cM(y,g)),x[E]={x:y.x+p.x,y:y.y+p.y,z:y.z+p.z}}return x}function Or(i,e,t=0,n=0){return i<<12|e<<8|t<<4|n}function Us(i){if(i.length!==3)throw new Error("need 3 cards");const e=i.map(o=>o.rank).sort((o,l)=>l-o),t=i[0].suit===i[1].suit&&i[1].suit===i[2].suit,n=e[0]===e[1]&&e[1]===e[2];let s=0;e[0]!==e[1]&&e[1]!==e[2]&&(e[0]-e[2]===2?s=e[0]:e[0]===14&&e[1]===3&&e[2]===2&&(s=3));const r=s>0,a=e[0]===e[1]?e[0]:e[1]===e[2]?e[1]:0;if(r&&t)return{category:5,name:"Straight Flush"+(s===3?" (A-2-3)":""),keys:[s],score:Or(5,s)};if(n)return{category:4,name:"Three of a Kind, "+cf(e[0]),keys:[e[0]],score:Or(4,e[0])};if(r)return{category:3,name:"Straight"+(s===3?" (A-2-3)":", "+Pn(s)+" high"),keys:[s],score:Or(3,s)};if(t)return{category:2,name:"Flush, "+Pn(e[0])+" high",keys:[e[0],e[1],e[2]],score:Or(2,e[0],e[1],e[2])};if(a){const o=e[0]===a&&e[1]===a?e[2]:e[0];return{category:1,name:"Pair of "+cf(a),keys:[a,o],score:Or(1,a,o)}}return{category:0,name:Pn(e[0])+" high",keys:[e[0],e[1],e[2]],score:Or(0,e[0],e[1],e[2])}}function cf(i){return i===6?"6s":Pn(i)+"s"}function hM(i,e){return i.score-e.score}function Ep(i){return i.category>=1||i.keys[0]>=12}const fM={5:5,4:4,3:1},pM={5:40,4:30,3:6,2:3,1:1},wp=i=>fM[i.category]??0,mM=i=>pM[i.category]??0;function gM(i,e,t,n,s,r){const a=Us(i),o=Us(e),l=Ep(o);let c,u=0,d=0,h=0,f=0,m=0,v=0;if(r)c="fold";else if(h=wp(a),f=h*t,s>0&&(m=mM(a),v=m>0?s*(m+1):0),!l)c="dealer-no-qualify",u=t*2,d=n;else{const x=hM(a,o);x>0?(c="player-wins",u=t*2,d=n*2):x===0?(c="tie",u=t,d=n):c="dealer-wins"}const g=u+d+f+v,p={outcome:c,playerHand:a,dealerHand:o,dealerQualified:l,anteReturned:u,playReturned:d,bonusOdds:h,bonusWon:f,cactusOdds:m,cactusReturned:v,returned:g,text:""};return p.text=_M(p,t,n,s),p}function _M(i,e,t,n){if(i.outcome==="fold")return"folded · ante −"+Q(e)+(n>0?" · cactus pair −"+Q(n):"");const s=[],r=i.outcome==="dealer-no-qualify"?"dealer does not qualify ("+i.dealerHand.name.toLowerCase()+")":i.outcome==="player-wins"?"you win":i.outcome==="tie"?"tie, push":"dealer wins";return s.push(r),s.push("you: "+i.playerHand.name.toLowerCase()),s.push("dealer: "+i.dealerHand.name.toLowerCase()),i.outcome==="dealer-no-qualify"?s.push("ante +"+Q(i.anteReturned)+", play push"):i.outcome==="player-wins"?s.push("ante + play +"+Q(i.anteReturned+i.playReturned)):i.outcome==="tie"?s.push("ante + play returned"):s.push("ante + play −"+Q(e+t)),i.bonusOdds>0&&s.push("ante bonus "+i.bonusOdds+":1 +"+Q(i.bonusWon)),n>0&&s.push(i.cactusOdds>0?"cactus pair "+i.cactusOdds+":1 +"+Q(i.cactusReturned):"cactus pair −"+Q(n)),s.join(" · ")}class xM{constructor(){pe(this,"bankroll",Yn);pe(this,"unit",25);pe(this,"cactusOn",!1);pe(this,"phase","betting");pe(this,"player",[]);pe(this,"dealer",[]);pe(this,"ante",0);pe(this,"play",0);pe(this,"cactus",0);pe(this,"folded",!1);pe(this,"result",null);pe(this,"rigged",null);pe(this,"message","pick a chip for your ante and press deal");pe(this,"roundStart",Yn);pe(this,"roundCost",0)}get cactusWager(){return this.cactusOn?this.unit:0}get dealCost(){return this.unit*2+this.cactusWager}get postedCost(){return this.unit+this.cactusWager}get canDeal(){return this.phase==="betting"&&this.bankroll>=this.dealCost}get needsRebuy(){return this.phase!=="decision"&&this.bankroll<5}get canPlay(){return this.phase==="decision"&&this.bankroll>=this.ante}get activeStake(){return this.phase!=="decision"?0:this.ante+this.cactus}get roundNet(){return this.bankroll-this.roundStart}setUnit(e){return this.phase!=="betting"||![5,25,100].includes(e)?!1:(this.unit=e,this.message=this.bettingMessage(),!0)}setCactus(e){return this.phase!=="betting"?!1:(this.cactusOn=e,this.message=this.bettingMessage(),!0)}toggleCactus(){return this.setCactus(!this.cactusOn)}bettingMessage(){return this.needsRebuy?"out of chips: rebuy":this.bankroll<this.dealCost?"not enough chips for a "+Q(this.unit)+" ante + play"+(this.cactusOn?" + cactus pair":"")+": lower the ante or reset chips":"ante "+Q(this.unit)+(this.cactusOn?" + cactus pair "+Q(this.unit):"")+" · press deal"}riggedFrom(e){const t=new Set(e.map(n=>n.rank+n.suit));return[...e,...Is(Ti().filter(n=>!t.has(n.rank+n.suit)))]}deal(){if(this.phase==="showdown"&&this.nextHand(),this.phase!=="betting")return!1;if(this.bankroll<this.dealCost)return this.message=this.bettingMessage(),!1;this.roundStart=this.bankroll,this.ante=this.unit,this.cactus=this.cactusWager,this.play=0,this.folded=!1,this.result=null,this.roundCost=this.ante+this.cactus,this.bankroll-=this.roundCost;const e=this.rigged?this.riggedFrom(this.rigged):Is(Ti());return this.rigged=null,this.player=e.slice(0,3),this.dealer=e.slice(3,6),this.phase="decision",this.message="play "+Q(this.ante)+" or fold",!0}playBet(){return this.canPlay?(this.play=this.ante,this.bankroll-=this.play,this.showdown(!1),!0):!1}fold(){return this.phase!=="decision"?!1:(this.folded=!0,this.play=0,this.showdown(!0),!0)}showdown(e){this.phase="showdown";const t=gM(this.player,this.dealer,this.ante,this.play,this.cactus,e);this.result=t,this.bankroll+=t.returned;const n=this.roundNet;this.message=t.text+" · net "+(n>=0?"+":"−")+Q(Math.abs(n))}abandonRefund(){return this.phase==="decision"?this.ante+this.cactus:0}nextHand(){return this.phase!=="showdown"?!1:(this.resetRound(),!0)}resetRound(){this.phase="betting",this.player=[],this.dealer=[],this.ante=0,this.play=0,this.cactus=0,this.folded=!1,this.result=null,this.message=this.bettingMessage()}rebuy(e=Yn){this.bankroll=e,this.phase==="showdown"&&this.nextHand(),this.message=this.bettingMessage()}snapshot(){const e=t=>un(t.rank)+t.suit;return{mode:"desert-3card",bankroll:this.bankroll,unit:this.unit,phase:this.phase,cactusOn:this.cactusOn,ante:this.ante,play:this.play,cactus:this.cactus,folded:this.folded,player:this.player.map(e),dealer:this.dealer.map(e),playerHand:this.player.length===3?Us(this.player).name:null,dealerHand:this.dealer.length===3?Us(this.dealer).name:null,result:this.result?{...this.result}:null,message:this.message,needsRebuy:this.needsRebuy,canDeal:this.canDeal,canPlay:this.canPlay,dealCost:this.dealCost,postedCost:this.postedCost,activeStake:this.activeStake,roundNet:this.phase==="showdown"?this.roundNet:0}}}const uf=1e-9,df=i=>i.rank+i.suit;function vM(i,e=[],t=1){if(i.length!==3)throw new Error("need 3 player cards");const n=typeof performance<"u"?performance.now():Date.now(),s=Us(i),r=wp(s),a=new Set([...i,...e].map(df)),o=Ti().filter(p=>!a.has(df(p))),l=o.length;let c=0,u=0;for(let p=0;p<l;p++)for(let x=p+1;x<l;x++)for(let E=x+1;E<l;E++){const y=Us([o[p],o[x],o[E]]);let w;if(!Ep(y))w=1;else{const T=s.score-y.score;w=T>0?2:T===0?0:-2}c+=w+r,u++}const d=c/u,h=-1,f=Math.abs(d-h)<uf,m=d>h+uf?"play":"fold",v=typeof performance<"u"?performance.now():Date.now(),g=Math.abs(d-h);return{playEV:d,foldEV:h,optimal:m,tie:f,edgeUnits:g,edgeDollars:g*t,hands:u,ms:v-n,reason:SM(s.name,m,f),playerHand:s.name}}function SM(i,e,t){return t?i+" — break-even, either choice is fine":e==="play"?i+" — Q-6-4 or better, play":i+" — worse than Q-6-4, fold"}function Di(i,e){let t=i;for(let n=0;n<5;n++)t=t*16+(e[n]??0);return t}const Fn=i=>i===6?"6s":Pn(i)+"s";function mu(i){for(let t=14;t>=6;t--){const n=31<<t-4;if((i&n)===n)return t}const e=16444;return(i&e)===e?5:0}function bM(i){let e=0;for(const t of i)e|=1<<t;return mu(e)}function os(i){if(i.length!==5)throw new Error("need 5 cards");const e=i.map(o=>o.rank).sort((o,l)=>l-o),t=i.every(o=>o.suit===i[0].suit),n=new Map;for(const o of e)n.set(o,(n.get(o)??0)+1);const s=[...n.entries()].sort((o,l)=>l[1]-o[1]||l[0]-o[0]),r=n.size===5?bM(new Set(e)):0,a=(o,l,c)=>({category:o,name:c,keys:l,score:Di(o,l),cards:[...i]});return t&&r?r===14?a(9,[14],"Royal Flush"):a(8,[r],"Straight Flush, "+Pn(r)+" high"+(r===5?" (A-5)":"")):s[0][1]===4?a(7,[s[0][0],s[1][0]],"Four of a Kind, "+Fn(s[0][0])):s[0][1]===3&&s[1][1]===2?a(6,[s[0][0],s[1][0]],"Full House, "+Fn(s[0][0])+" over "+Fn(s[1][0])):t?a(5,e,"Flush, "+Pn(e[0])+" high"):r?a(4,[r],"Straight, "+Pn(r)+" high"+(r===5?" (A-5)":"")):s[0][1]===3?a(3,[s[0][0],s[1][0],s[2][0]],"Three of a Kind, "+Fn(s[0][0])):s[0][1]===2&&s[1][1]===2?a(2,[s[0][0],s[1][0],s[2][0]],"Two Pair, "+Fn(s[0][0])+" and "+Fn(s[1][0])):s[0][1]===2?a(1,[s[0][0],s[1][0],s[2][0],s[3][0]],"Pair of "+Fn(s[0][0])):a(0,e,Pn(e[0])+" high")}const $o=new Int8Array(15),Zo=new Int32Array(4),eu=new Int8Array(4),yM={S:0,H:1,D:2,C:3};function MM(i){$o.fill(0),Zo.fill(0),eu.fill(0);let e=0;for(let u=0;u<i.length;u++){const d=i[u],h=yM[d.suit];$o[d.rank]++,Zo[h]|=1<<d.rank,eu[h]++,e|=1<<d.rank}let t=-1;for(let u=0;u<4;u++)eu[u]>=5&&(t=u);if(t>=0){const u=mu(Zo[t]);if(u)return Di(u===14?9:8,[u])}let n=0,s=0,r=0,a=0,o=0;for(let u=14;u>=2;u--){const d=$o[u];d===4?n||(n=u):d===3?s?r||(r=u):s=u:d===2&&(a?o||(o=u):a=u)}const l=(u,d)=>{const h=[];for(let f=14;f>=2&&h.length<d;f--)$o[f]>0&&!u.includes(f)&&h.push(f);return h};if(n)return Di(7,[n,l([n],1)[0]]);if(s&&(r||a))return Di(6,[s,Math.max(r,a)]);if(t>=0){const u=[];for(let d=14;d>=2&&u.length<5;d--)Zo[t]&1<<d&&u.push(d);return Di(5,u)}const c=mu(e);return c?Di(4,[c]):s?Di(3,[s,...l([s],2)]):a&&o?Di(2,[a,o,l([a,o],1)[0]]):a?Di(1,[a,...l([a],3)]):Di(0,l([],5))}function TM(i,e){switch(i){case 9:return"Royal Flush";case 8:return"Straight Flush, "+Pn(e[0])+" high"+(e[0]===5?" (A-5)":"");case 7:return"Four of a Kind, "+Fn(e[0]);case 6:return"Full House, "+Fn(e[0])+" over "+Fn(e[1]);case 5:return"Flush, "+Pn(e[0])+" high";case 4:return"Straight, "+Pn(e[0])+" high"+(e[0]===5?" (A-5)":"");case 3:return"Three of a Kind, "+Fn(e[0]);case 2:return"Two Pair, "+Fn(e[0])+" and "+Fn(e[1]);case 1:return"Pair of "+Fn(e[0]);default:return Pn(e[0])+" high"}}function ls(i){if(i.length===5)return os(i);if(i.length<5||i.length>7)throw new Error("need 5 to 7 cards");const e=MM(i);let t=[];const n=i.length;e:for(let o=0;o<n;o++)for(let l=o+1;l<n;l++)for(let c=l+1;c<n;c++)for(let u=c+1;u<n;u++)for(let d=u+1;d<n;d++){const h=[i[o],i[l],i[c],i[u],i[d]];if(os(h).score===e){t=h;break e}}const s=Math.floor(e/1048576),r=[];let a=e%1048576;for(let o=0;o<5;o++)r.unshift(a%16),a=Math.floor(a/16);for(;r.length>1&&r[r.length-1]===0;)r.pop();return{category:s,name:TM(s,r),keys:r,score:e,cards:t}}function Ju(i,e){return i.score-e.score}const Ap=i=>i.category>=1;function Rp(i){switch(i.category){case 9:return 500;case 8:return 50;case 7:return 10;case 6:return 3;case 5:return 1.5;case 4:return 1;default:return 0}}function EM(i){switch(i.category){case 9:return 50;case 8:return 40;case 7:return 30;case 6:return 8;case 5:return 6;case 4:return 5;case 3:return 3;default:return 0}}function wM(i,e,t,n,s,r,a,o){const l=ls([...i,...t]),c=ls([...e,...t]),u=Ap(c);let d,h=0,f=0,m=0,v=0,g=0,p=0;if(a>0&&(g=EM(l),p=g>0?a*(g+1):0),o)d="fold";else{const y=Ju(l,c);y>0?(d="player-wins",h=u?n*2:n,m=r*2,v=Rp(l),f=v>0?s*(v+1):s):y===0?(d="tie",h=n,f=s,m=r):(d="dealer-wins",h=u?0:n)}const x=h+f+m+p,E={outcome:d,playerHand:l,dealerHand:c,dealerQualified:u,anteReturned:h,blindReturned:f,playReturned:m,blindOdds:v,tripsOdds:g,tripsReturned:p,returned:x,text:""};return E.text=RM(E,n,s,r,a),E}const AM=i=>i===1.5?"3:2":i+":1";function RM(i,e,t,n,s){const r=[];return i.outcome==="fold"?r.push("folded · ante + blind −"+Q(e+t)):(r.push(i.outcome==="player-wins"?"you win":i.outcome==="tie"?"tie, push":"dealer wins"),i.dealerQualified||r.push("dealer does not qualify ("+i.dealerHand.name.toLowerCase()+"), ante push"),r.push("you: "+i.playerHand.name.toLowerCase()),r.push("dealer: "+i.dealerHand.name.toLowerCase()),i.outcome==="player-wins"&&r.push(i.blindOdds>0?"blind "+AM(i.blindOdds):"blind push")),s>0&&r.push(i.tripsOdds>0?"mesa trips "+i.tripsOdds+":1 +"+Q(i.tripsReturned):"mesa trips −"+Q(s)),r.join(" · ")}class CM{constructor(){pe(this,"bankroll",Yn);pe(this,"unit",25);pe(this,"tripsOn",!1);pe(this,"phase","betting");pe(this,"player",[]);pe(this,"dealer",[]);pe(this,"board",[]);pe(this,"revealed",0);pe(this,"ante",0);pe(this,"blind",0);pe(this,"play",0);pe(this,"playMult",0);pe(this,"trips",0);pe(this,"folded",!1);pe(this,"result",null);pe(this,"rigged",null);pe(this,"message","pick a chip and press deal");pe(this,"roundStart",Yn)}get tripsWager(){return this.tripsOn?this.unit:0}get postedCost(){return this.unit*2+this.tripsWager}get dealCost(){return this.postedCost+this.unit*4}get canDeal(){return this.phase==="betting"&&this.bankroll>=this.dealCost}get needsRebuy(){return(this.phase==="betting"||this.phase==="showdown")&&this.bankroll<5}get deciding(){return this.phase==="preflop"||this.phase==="flop"||this.phase==="river"}get roundNet(){return this.bankroll-this.roundStart}get inPlay(){return this.ante+this.blind+this.play+this.trips}betOptions(){return this.phase==="preflop"?[4,3]:this.phase==="flop"?[2]:this.phase==="river"?[1]:[]}canBet(e){return this.betOptions().includes(e)&&this.bankroll>=this.ante*e}setUnit(e){return this.phase!=="betting"||![5,25,100].includes(e)?!1:(this.unit=e,this.message=this.bettingMessage(),!0)}setTrips(e){return this.phase!=="betting"?!1:(this.tripsOn=e,this.message=this.bettingMessage(),!0)}toggleTrips(){return this.setTrips(!this.tripsOn)}bettingMessage(){return this.needsRebuy?"out of chips: rebuy":this.bankroll<this.dealCost?"not enough chips for ante + blind + 4× play"+(this.tripsOn?" + mesa trips":"")+": lower the chip or reset chips":"ante "+Q(this.unit)+" + blind "+Q(this.unit)+(this.tripsOn?" + mesa trips "+Q(this.unit):"")+" · press deal"}riggedFrom(e){const t=new Set(e.map(n=>n.rank+n.suit));return[...e,...Is(Ti().filter(n=>!t.has(n.rank+n.suit)))]}deal(){if(this.phase==="showdown"&&this.nextHand(),this.phase!=="betting")return!1;if(this.bankroll<this.dealCost)return this.message=this.bettingMessage(),!1;this.roundStart=this.bankroll,this.ante=this.unit,this.blind=this.unit,this.trips=this.tripsWager,this.play=0,this.playMult=0,this.folded=!1,this.result=null,this.bankroll-=this.ante+this.blind+this.trips;const e=this.rigged?this.riggedFrom(this.rigged):Is(Ti());return this.rigged=null,this.player=e.slice(0,2),this.dealer=e.slice(2,4),this.board=e.slice(4,9),this.revealed=0,this.phase="preflop",this.message="preflop: bet 4×, bet 3× or check",!0}bet(e){return this.canBet(e)?(this.playMult=e,this.play=this.ante*e,this.bankroll-=this.play,this.revealed=5,this.showdown(!1),!0):!1}check(){return this.phase==="preflop"?(this.revealed=3,this.phase="flop",this.message="flop: bet 2× or check",!0):this.phase==="flop"?(this.revealed=5,this.phase="river",this.message="river: bet 1× or fold",!0):!1}fold(){return this.phase!=="river"?!1:(this.folded=!0,this.play=0,this.showdown(!0),!0)}showdown(e){this.phase="showdown",this.revealed=5;const t=wM(this.player,this.dealer,this.board,this.ante,this.blind,this.play,this.trips,e);this.result=t,this.bankroll+=t.returned;const n=this.roundNet;this.message=t.text+" · net "+(n>=0?"+":"−")+Q(Math.abs(n))}abandonRefund(){return this.deciding?this.ante+this.blind+this.trips:0}nextHand(){return this.phase!=="showdown"?!1:(this.resetRound(),!0)}resetRound(){this.phase="betting",this.player=[],this.dealer=[],this.board=[],this.revealed=0,this.ante=0,this.blind=0,this.play=0,this.playMult=0,this.trips=0,this.folded=!1,this.result=null,this.message=this.bettingMessage()}rebuy(e=Yn){this.bankroll=e,this.phase==="showdown"&&this.nextHand(),this.message=this.bettingMessage()}snapshot(){const e=n=>un(n.rank)+n.suit,t=this.phase==="showdown";return{mode:"desert-holdem",bankroll:this.bankroll,unit:this.unit,phase:this.phase,tripsOn:this.tripsOn,ante:this.ante,blind:this.blind,play:this.play,playMult:this.playMult,trips:this.trips,folded:this.folded,player:this.player.map(e),dealer:this.dealer.map(e),board:this.board.map(e),revealed:this.revealed,playerHand:t?ls([...this.player,...this.board]).name:null,dealerHand:t?ls([...this.dealer,...this.board]).name:null,result:this.result?{...this.result,playerHand:{...this.result.playerHand,cards:this.result.playerHand.cards.map(e)},dealerHand:{...this.result.dealerHand,cards:this.result.dealerHand.cards.map(e)}}:null,message:this.message,needsRebuy:this.needsRebuy,canDeal:this.canDeal,dealCost:this.dealCost,postedCost:this.postedCost,betOptions:this.betOptions(),roundNet:t?this.roundNet:0}}}const hf=1e-9,ff=i=>i.rank+i.suit,LM={S:"♠",H:"♥",D:"♦",C:"♣"},Ml=i=>un(i.rank)+LM[i.suit];function PM(i,e){const t=Math.max(i.rank,e.rank),n=Math.min(i.rank,e.rank),s=i.suit===e.suit,r=Ml(i)+" "+Ml(e);return t===n?t>=3?{bet:!0,why:r+" — pair of "+un(t)+"s, bet 4×"}:{bet:!1,why:r+" — small pair, check"}:t===14?{bet:!0,why:r+" — any ace bets 4×"}:t===13?s?{bet:!0,why:r+" — suited king (K-2s or better), bet 4×"}:n>=5?{bet:!0,why:r+" — king with a 5 or better, bet 4×"}:{bet:!1,why:r+" — offsuit king below K-5, check"}:t===12?s?n>=6?{bet:!0,why:r+" — suited queen, Q-6s or better, bet 4×"}:{bet:!1,why:r+" — suited queen below Q-6s, check"}:n>=8?{bet:!0,why:r+" — queen with an 8 or better, bet 4×"}:{bet:!1,why:r+" — offsuit queen below Q-8, check"}:t===11?s?n>=8?{bet:!0,why:r+" — suited jack, J-8s or better, bet 4×"}:{bet:!1,why:r+" — suited jack below J-8s, check"}:n===10?{bet:!0,why:r+" — J-10 offsuit, bet 4×"}:{bet:!1,why:r+" — offsuit jack, only J-10 bets, check"}:{bet:!1,why:r+" — no ace, king, queen or jack, check"}}function DM(i,e){const t=[...i,...e],n=ls(t);if(n.category>=2)return{bet:!0,why:n.name.toLowerCase()+" on the flop, bet 2×"};const s=i.map(r=>r.rank);if(s[0]===s[1]&&s[0]>=3)return{bet:!0,why:"pocket pair of "+un(s[0])+"s, bet 2×"};for(const r of i)if(r.rank>=3&&e.some(a=>a.rank===r.rank))return{bet:!0,why:"hidden pair of "+un(r.rank)+"s with your "+Ml(r)+", bet 2×"};for(const r of["S","H","D","C"])if(t.filter(o=>o.suit===r).length===4&&i.some(o=>o.suit===r&&o.rank>=10))return{bet:!0,why:"4 to a flush with your "+i.filter(o=>o.suit===r).map(Ml).join(" ")+", bet 2×"};return s[0]===s[1]?{bet:!1,why:"pocket 2s only, check"}:{bet:!1,why:n.name.toLowerCase()+", no hidden pair or flush draw, check"}}function IM(i,e){const t=Ap(e),n=Ju(i,e);if(n>0){const s=Rp(i);return(t?1:0)+1+s}return n===0?0:(t?-1:0)-1-1}function NM(i,e,t=1){const n=typeof performance<"u"?performance.now():Date.now(),s=ls([...i,...e]),r=new Set([...i,...e].map(ff)),a=Ti().filter(p=>!r.has(ff(p)));let o=0,l=0;for(let p=0;p<a.length;p++)for(let x=p+1;x<a.length;x++)o+=IM(s,ls([a[p],a[x],...e])),l++;const c=o/l,u=-2,d=Math.abs(c-u)<hf,h=c>u+hf?"bet1":"fold",f=typeof performance<"u"?performance.now():Date.now(),m=Math.abs(c-u),v=p=>(p>=0?"+":"−")+Math.abs(p).toFixed(2),g=d?s.name.toLowerCase()+" — break-even, either choice":h==="bet1"?s.name.toLowerCase()+" — bet 1× EV "+v(c)+" beats fold −2.00":s.name.toLowerCase()+" — bet 1× EV "+v(c)+" is worse than fold −2.00";return{street:"river",optimal:h,tie:d,betEV:c,foldEV:u,edgeUnits:m,edgeDollars:m*t,hands:l,ms:f-n,reason:g}}function UM(i,e,t,n=1){if(e.length!==2)throw new Error("need 2 hole cards");if(i==="river")return NM(e,t.slice(0,5),n);const s=typeof performance<"u"?performance.now():Date.now(),r=i==="preflop"?PM(e[0],e[1]):DM(e,t.slice(0,3)),a=i==="preflop"?r.bet?"bet4":"check":r.bet?"bet2":"check",o=typeof performance<"u"?performance.now():Date.now();return{street:i,optimal:a,tie:!1,betEV:null,foldEV:null,edgeUnits:0,edgeDollars:0,hands:0,ms:o-s,reason:r.why}}const FM=i=>({bet4:"BET 4×",bet3:"BET 3×",check:"CHECK",bet2:"BET 2×",bet1:"BET 1×",fold:"FOLD"})[i],Qu="mnp-game-mode-v1",OM="hold-pull",Tl=[{id:"hold-pull",name:"Hold & Pull",short:"HOLD & PULL",ready:!0},{id:"desert-3card",name:"Desert 3-Card",short:"DESERT 3-CARD",ready:!0},{id:"desert-holdem",name:"Desert Hold'em",short:"DESERT HOLD'EM",ready:!0},{id:"desert-5stud",name:"Desert 5-Card Stud",short:"5-CARD STUD",ready:!0},{id:"jacks-or-better",name:"Jacks or Better",short:"JACKS OR BETTER",ready:!1}],BM=()=>Tl.filter(i=>i.ready),kM=i=>Tl.find(e=>e.id===i)??Tl[0];function pf(i){const e=Tl.find(t=>t.id===i&&t.ready);return e?e.id:OM}function HM(i){return i.category>=1?!0:i.keys.includes(14)&&i.keys.includes(13)}function GM(i){switch(i.category){case 9:return 100;case 8:return 50;case 7:return 20;case 6:return 7;case 5:return 5;case 4:return 4;case 3:return 3;case 2:return 2;default:return 1}}function zM(i){switch(i.category){case 9:return 500;case 8:return 100;case 7:return 50;case 6:return 25;case 5:return 10;default:return 0}}function VM(i,e,t,n,s,r){const a=os(i),o=os(e),l=HM(o);let c,u=0,d=0,h=0,f=0,m=0;if(s>0&&(f=zM(a),m=f>0?s*(f+1):0),r)c="fold";else if(!l)c="dealer-no-qualify",u=t*2,d=n;else{const p=Ju(a,o);p>0?(c="player-wins",u=t*2,h=GM(a),d=n*(h+1)):p===0?(c="tie",u=t,d=n):c="dealer-wins"}const v=u+d+m,g={outcome:c,playerHand:a,dealerHand:o,dealerQualified:l,anteReturned:u,raiseReturned:d,raiseOdds:h,bonusOdds:f,bonusReturned:m,returned:v,text:""};return g.text=WM(g,t,s),g}function WM(i,e,t){const n=[];return i.outcome==="fold"?n.push("folded · ante −"+Q(e)):(i.outcome==="dealer-no-qualify"?n.push("dealer does not qualify ("+i.dealerHand.name.toLowerCase()+") · ante 1:1, raise push"):n.push(i.outcome==="player-wins"?"you win":i.outcome==="tie"?"tie, push":"dealer wins"),n.push("you: "+i.playerHand.name.toLowerCase()),n.push("dealer: "+i.dealerHand.name.toLowerCase()),i.outcome==="player-wins"&&n.push("raise "+i.raiseOdds+":1")),t>0&&n.push(i.bonusOdds>0?"saguaro bonus "+i.bonusOdds+":1 +"+Q(i.bonusReturned):"saguaro bonus −"+Q(t)),n.join(" · ")}class XM{constructor(){pe(this,"bankroll",Yn);pe(this,"unit",25);pe(this,"bonusOn",!1);pe(this,"phase","betting");pe(this,"player",[]);pe(this,"dealer",[]);pe(this,"ante",0);pe(this,"raise",0);pe(this,"bonus",0);pe(this,"folded",!1);pe(this,"result",null);pe(this,"rigged",null);pe(this,"message","pick a chip and press deal");pe(this,"roundStart",Yn)}get bonusWager(){return this.bonusOn?this.unit:0}get postedCost(){return this.unit+this.bonusWager}get dealCost(){return this.postedCost+this.unit*2}get canDeal(){return this.phase==="betting"&&this.bankroll>=this.dealCost}get needsRebuy(){return(this.phase==="betting"||this.phase==="showdown")&&this.bankroll<5}get deciding(){return this.phase==="decision"}get canRaise(){return this.phase==="decision"&&this.bankroll>=this.ante*2}get roundNet(){return this.bankroll-this.roundStart}get inPlay(){return this.ante+this.raise+this.bonus}get dealerUp(){return this.dealer.length===5?this.dealer[4]:null}setUnit(e){return this.phase!=="betting"||![5,25,100].includes(e)?!1:(this.unit=e,this.message=this.bettingMessage(),!0)}setBonus(e){return this.phase!=="betting"?!1:(this.bonusOn=e,this.message=this.bettingMessage(),!0)}toggleBonus(){return this.setBonus(!this.bonusOn)}bettingMessage(){return this.needsRebuy?"out of chips: rebuy":this.bankroll<this.dealCost?"not enough chips for ante + 2× raise"+(this.bonusOn?" + saguaro bonus":"")+": lower the chip or reset chips":"ante "+Q(this.unit)+(this.bonusOn?" + saguaro bonus "+Q(this.unit):"")+" · press deal"}riggedFrom(e){const t=new Set(e.map(n=>n.rank+n.suit));return[...e,...Is(Ti().filter(n=>!t.has(n.rank+n.suit)))]}deal(){if(this.phase==="showdown"&&this.nextHand(),this.phase!=="betting")return!1;if(this.bankroll<this.dealCost)return this.message=this.bettingMessage(),!1;this.roundStart=this.bankroll,this.ante=this.unit,this.bonus=this.bonusWager,this.raise=0,this.folded=!1,this.result=null,this.bankroll-=this.ante+this.bonus;const e=this.rigged?this.riggedFrom(this.rigged):Is(Ti());return this.rigged=null,this.player=e.slice(0,5),this.dealer=e.slice(5,10),this.phase="decision",this.message="raise 2× or fold",!0}raiseBet(){return this.canRaise?(this.raise=this.ante*2,this.bankroll-=this.raise,this.settle(!1),!0):!1}fold(){return this.phase!=="decision"?!1:(this.folded=!0,this.raise=0,this.settle(!0),!0)}settle(e){this.phase="showdown";const t=VM(this.player,this.dealer,this.ante,this.raise,this.bonus,e);this.bankroll+=t.returned,this.result=t;const n=this.roundNet;this.message=t.text+" · net "+(n>=0?"+":"−")+Q(Math.abs(n))}abandonRefund(){return this.deciding?this.ante+this.bonus:0}nextHand(){return this.phase!=="showdown"?!1:(this.resetRound(),!0)}resetRound(){this.phase="betting",this.player=[],this.dealer=[],this.ante=0,this.raise=0,this.bonus=0,this.folded=!1,this.result=null,this.message=this.bettingMessage()}rebuy(e=Yn){this.bankroll=e,this.phase==="showdown"&&this.nextHand(),this.message=this.bettingMessage()}snapshot(){const e=n=>un(n.rank)+n.suit,t=this.phase==="showdown";return{mode:"desert-5stud",bankroll:this.bankroll,unit:this.unit,phase:this.phase,bonusOn:this.bonusOn,ante:this.ante,raise:this.raise,bonus:this.bonus,folded:this.folded,player:this.player.map(e),dealer:this.dealer.map(e),dealerUp:this.dealerUp?e(this.dealerUp):null,playerHand:this.player.length===5?os(this.player).name:null,dealerHand:t?os(this.dealer).name:null,result:this.result?{...this.result,playerHand:{...this.result.playerHand,cards:this.result.playerHand.cards.map(e)},dealerHand:{...this.result.dealerHand,cards:this.result.dealerHand.cards.map(e)}}:null,message:this.message,needsRebuy:this.needsRebuy,canDeal:this.canDeal,dealCost:this.dealCost,postedCost:this.postedCost,canRaise:this.canRaise,roundNet:t?this.roundNet:0}}}const qM={S:"♠",H:"♥",D:"♦",C:"♣"},KM=i=>un(i.rank)+qM[i.suit];function YM(i,e){if(i.length!==5)throw new Error("need 5 player cards");const t=os(i);if(t.category>=1)return{raise:!0,why:t.name.toLowerCase()+" — pair or better, always RAISE 2×"};const n=i.map(u=>u.rank).sort((u,d)=>d-u),s=n.includes(14),r=n.includes(13);if(!(s&&r))return{raise:!1,why:t.name.toLowerCase()+" — less than A-K high, FOLD"};const a=e.rank,o=n.includes(a),l=n.includes(12),c=n.includes(11);return a>=2&&a<=12&&o?{raise:!0,why:"A-K high matching dealer's "+un(a)+" — RAISE 2×"}:(a===14||a===13)&&(l||c)?{raise:!0,why:"A-K high with a "+(l?"queen":"jack")+", dealer's "+un(a)+" up — RAISE 2×"}:!o&&l&&a<n[3]?{raise:!0,why:"A-K-Q high, dealer's "+un(a)+" is below your "+un(n[3])+" — RAISE 2×"}:{raise:!1,why:"A-K high, no raise condition against dealer's "+KM(e)+" — FOLD"}}function $M(i,e){const t=typeof performance<"u"?performance.now():Date.now(),n=YM(i,e),s=typeof performance<"u"?performance.now():Date.now();return{optimal:n.raise?"raise":"fold",reason:n.why,ms:s-t}}const ZM=i=>i==="raise"?"RAISE 2×":"FOLD",El={active:!0,tier:"default",brandName:"Mesa Nights Poker"},ju="https://poker.mesanights.vip",JM=/^[a-z0-9-]{1,64}$/,QM=/^#[0-9a-fA-F]{6}$/;function gu(i){if(typeof i!="string")return null;const e=i.trim();return JM.test(e)?e:null}function jM(i,e){try{const n=new URLSearchParams(i).get("table");if(n!==null)return gu(n)}catch{}const t=/(?:^|\/)t\/([^/?#]+)\/?$/.exec(e||"");if(!t)return null;try{return gu(decodeURIComponent(t[1]))}catch{return null}}function eT(i){return typeof i=="string"&&QM.test(i.trim())?i.trim().toLowerCase():void 0}function al(i){if(typeof i!="string")return;const e=i.trim();if(!(!/^https:\/\//i.test(e)||e.length>2048))try{const t=new URL(e);return t.protocol!=="https:"||t.username||t.password?void 0:t.href}catch{return}}const tu=(i,e)=>typeof i!="string"?void 0:i.replace(/[\u0000-\u001f\u007f]/g,"").trim().slice(0,e)||void 0;function tT(i,e){if(!i||typeof i!="object"||Array.isArray(i))return{...El,slug:e};const t=i,n={active:t.active!==!1};if(e)n.slug=e;else{const d=gu(t.slug);d&&(n.slug=d)}(t.tier==="default"||t.tier==="party"||t.tier==="whitelabel")&&(n.tier=t.tier);const s=tu(t.brandName,60);s&&(n.brandName=s);const r=eT(t.feltColor);r&&(n.feltColor=r);const a=al(t.feltLogoUrl);a&&(n.feltLogoUrl=a);const o=al(t.cardBackUrl);o&&(n.cardBackUrl=o);const l=tu(t.ctaLabel,40);l&&(n.ctaLabel=l);const c=al(t.ctaUrl);c&&(n.ctaUrl=c);const u=tu(t.paytablePreset,40);if(u&&(n.paytablePreset=u),typeof t.allowEmbed=="boolean"&&(n.allowEmbed=t.allowEmbed),Array.isArray(t.allowedModes)){const d=t.allowedModes.filter(h=>typeof h=="string").map(h=>h.trim()).slice(0,16);d.length&&(n.allowedModes=d)}return n}function nT(i,e){if(!e||!e.length)return i;const t=i.filter(n=>e.includes(n.id));return t.length?t:i}function iT(i,e){return i.replace(/\/+$/,"")+"/tables/"+encodeURIComponent(e)+"/config.json"}async function sT(i,e=ju,t=3e3,n=fetch){const s=new AbortController,r=setTimeout(()=>s.abort(),t);try{const a=await n(iT(e,i),{cache:"no-store",signal:s.signal,credentials:"omit"});return a.ok?tT(await a.json(),i):{...El}}catch{return{...El}}finally{clearTimeout(r)}}async function rT(i=location,e){const t=jM(i.search,i.pathname);return t?sT(t,e||ju):{...El}}function mf(i,e=6e3){const t=al(i);return!t||typeof Image>"u"?Promise.resolve(null):new Promise(n=>{const s=new Image;s.crossOrigin="anonymous";const r=o=>{clearTimeout(a),n(o)},a=setTimeout(()=>r(null),e);s.onload=()=>r(s),s.onerror=()=>r(null),s.src=t})}const aT={BASE_URL:"/mesa-nights-poker/",DEV:!1,MODE:"production",PROD:!0,SSR:!1},Jo="mnp-license-v1",oT=i=>{try{const e=aT?.[i];return typeof e=="string"?e.trim():""}catch{return""}},Cp=()=>oT("VITE_LICENSE_PUBLIC_KEY"),Lp=()=>Cp()!=="";function ol(i){const e=i.replace(/-/g,"+").replace(/_/g,"/").replace(/\s+/g,""),t=e+"=".repeat((4-e.length%4)%4),n=atob(t),s=new Uint8Array(n.length);for(let r=0;r<n.length;r++)s[r]=n.charCodeAt(r);return s}async function Br(i,e){try{return{key:await i(),alg:e}}catch{return null}}async function lT(i){const e=i.trim();if(!e)return null;if(e.startsWith("{")){try{const s=JSON.parse(e);if(s.kty==="OKP")return Br(()=>crypto.subtle.importKey("jwk",{kty:"OKP",crv:"Ed25519",x:s.x,ext:!0},{name:"Ed25519"},!1,["verify"]),"EdDSA");if(s.kty==="EC")return Br(()=>crypto.subtle.importKey("jwk",{kty:"EC",crv:"P-256",x:s.x,y:s.y,ext:!0},{name:"ECDSA",namedCurve:"P-256"},!1,["verify"]),"ES256")}catch{}return null}let t;try{t=ol(e.replace(/-----[^-]+-----/g,""))}catch{return null}const n=t;if(t.length===32){const s=await Br(()=>crypto.subtle.importKey("raw",n,{name:"Ed25519"},!1,["verify"]),"EdDSA");if(s)return s}if(t.length===65&&t[0]===4){const s=await Br(()=>crypto.subtle.importKey("raw",n,{name:"ECDSA",namedCurve:"P-256"},!1,["verify"]),"ES256");if(s)return s}return await Br(()=>crypto.subtle.importKey("spki",n,{name:"Ed25519"},!1,["verify"]),"EdDSA")??await Br(()=>crypto.subtle.importKey("spki",n,{name:"ECDSA",namedCurve:"P-256"},!1,["verify"]),"ES256")}async function nu(i,e=Cp(),t=Date.now()){if(typeof i!="string"||!i||i.length>4096)return{ok:!1,reason:"malformed"};const n=i.split(".");if(n.length!==3)return{ok:!1,reason:"malformed"};const[s,r,a]=n;let o,l,c;try{const f=new TextDecoder;o=JSON.parse(f.decode(ol(s))),l=JSON.parse(f.decode(ol(r))),c=ol(a)}catch{return{ok:!1,reason:"malformed"}}if(!o||typeof o!="object"||o.alg!=="EdDSA"&&o.alg!=="ES256")return{ok:!1,reason:"bad_header"};if(!l||typeof l!="object")return{ok:!1,reason:"bad_claims"};const u=await lT(e);if(!u)return{ok:!1,reason:"no_public_key"};if(u.alg!==o.alg)return{ok:!1,reason:"alg_mismatch"};const d=new TextEncoder().encode(s+"."+r);let h=!1;try{const f=o.alg==="EdDSA"?{name:"Ed25519"}:{name:"ECDSA",hash:"SHA-256"};h=await crypto.subtle.verify(f,u.key,c,d)}catch{h=!1}return h?l.exp!==void 0&&(typeof l.exp!="number"||l.exp*1e3<=t)?{ok:!1,reason:"expired"}:typeof l.nbf=="number"&&l.nbf*1e3>t+6e4?{ok:!1,reason:"not_yet_valid"}:l.pro===!0||l.tier==="pro"?{ok:!0,claims:l}:{ok:!1,reason:"not_pro"}:{ok:!1,reason:"bad_signature"}}const gf=i=>{try{return localStorage.getItem(i)}catch{return null}},cT=(i,e)=>{try{localStorage.setItem(i,e)}catch{}},uT=i=>{try{localStorage.removeItem(i)}catch{}};async function dT(i=location,e=history){const t=new URL(i.href),n=t.searchParams.get("license");if(n!==null){t.searchParams.delete("license");try{e.replaceState(e.state,"",t.pathname+t.search+t.hash)}catch{}}if(!Lp())return{licensed:!1,reason:"not_enforced"};if(n){const a=await nu(n);if(a.ok)return cT(Jo,n),{licensed:!0};const o=gf(Jo);return o&&(await nu(o)).ok?{licensed:!0}:{licensed:!1,reason:a.reason}}const s=gf(Jo);if(!s)return{licensed:!1,reason:"none"};const r=await nu(s);return!r.ok&&r.reason!=="no_public_key"&&uT(Jo),{licensed:r.ok,reason:r.reason}}const _f=1e-9,xf=i=>i.rank+i.suit,Pp=i=>{const e=Zu(i).odds;return e>0?e:-1};function Dp(i){const e=new Set(i.map(xf));return Ti().filter(t=>!e.has(xf(t)))}function Ip(i,e,t,n,s){const r=e/t,a=Math.abs(r)<_f,o=r>_f?"hold":"pull";return{bet:i,holdEV:r,pullEV:0,optimal:o,tie:a,edgeUnits:Math.abs(r),edgeDollars:Math.abs(r)*n,boards:t,reason:s(o,a)}}function Np(i){const e=new Map;for(const s of i)e.set(s.rank,(e.get(s.rank)??0)+1);const t=[...e.entries()].filter(([,s])=>s===2).map(([s])=>s),n=Math.max(...e.values());return{counts:e,pairRank:t.length?Math.max(...t):0,trips:n===3,quads:n===4,twoPair:t.length===2,flush:i.length>=4&&i.every(s=>s.suit===i[0].suit),suited3:i.length===3&&i.every(s=>s.suit===i[0].suit)}}const Ca=i=>i===6?"6s":Pn(i)+"s",ed=[];for(let i=1;i<=10;i++)ed.push([0,1,2,3,4].map(e=>i+e===1?14:i+e));function vf(i){const e=[...new Set(i)];return e.length!==i.length?[]:ed.filter(t=>e.every(n=>t.includes(n)))}const hT=i=>i[0]===10;function fT(i){const e=i.map(n=>n.rank);if(new Set(e).size!==4)return{kind:null,outs:[]};const t=new Set;for(const n of ed){const s=n.filter(r=>!e.includes(r));s.length===1&&t.add(s[0])}return t.size?{kind:t.size>=2?"outside":"inside",outs:[...t]}:{kind:null,outs:[]}}const La=i=>i.filter(e=>e.rank>=10).length;function pT(i,e=[],t=1){if(i.length!==3)throw new Error("need 3 player cards");const n=Dp([...i,...e]);let s=0,r=0;for(let a=0;a<n.length;a++)for(let o=a+1;o<n.length;o++)s+=Pp([i[0],i[1],i[2],n[a],n[o]]),r++;return Ip(1,s,r,t,(a,o)=>mT(i,a,o))}function mT(i,e,t){const n=Np(i),s=t?" — break-even, either choice is fine":e==="hold"?" — positive EV hold":" — negative EV, pull bet 1";if(n.trips)return"Made paying hand (Three "+Ca(i[0].rank)+") — always hold";if(n.pairRank>=10)return"Made paying hand (Pair of "+Ca(n.pairRank)+") — always hold";if(n.pairRank>0)return"Pair of "+Ca(n.pairRank)+" does not pay by itself"+s;if(n.suited3){const r=vf(i.map(a=>a.rank));if(r.some(hT))return"3-card Royal Flush draw"+s;if(r.length){const a=gT(i);return"3-card Straight Flush draw ("+(a===0?"no gap":a===1?"1 gap":a+" gaps")+", "+La(i)+" high card"+(La(i)===1?"":"s")+")"+s}return"3 suited cards, no straight-flush draw"+s}return vf(i.map(r=>r.rank)).length?"3-card straight (not suited)"+s:(e==="hold"&&!t?"Positive EV hold":"No paying hand or straight-flush draw")+(t?" — break-even, either choice is fine":e==="hold"?"":" — pulling saves EV")}function gT(i){const e=i.map(s=>s.rank),t=[e,e.map(s=>s===14?1:s)];let n=9;for(const s of t){const r=[...new Set(s)];if(r.length!==3)continue;const a=Math.max(...r)-Math.min(...r)+1;a<=5&&(n=Math.min(n,a-3))}return n===9?2:n}function _T(i,e,t=[],n=1){if(i.length!==3)throw new Error("need 3 player cards");const s=[...i,e],r=Dp([...s,...t]);let a=0;for(const o of r)a+=Pp([...s,o]);return Ip(2,a,r.length,n,(o,l)=>xT(s,o,l))}function xT(i,e,t){const n=Np(i),s=" — break-even (holding and pulling have the same EV)",r=t?s:e==="hold"?" — positive EV hold":" — negative EV, pull bet 2";if(n.quads)return"Made paying hand (Four of a Kind) — always hold";if(n.trips&&n.pairRank)return"Made paying hand (Full House) — always hold";if(n.trips)return"Made paying hand (Three of a Kind) — always hold";if(n.twoPair)return"Made paying hand (Two Pair) — always hold";if(n.pairRank>=10)return"Made paying hand (Pair of "+Ca(n.pairRank)+") — always hold";const a=fT(i);return n.flush?"4-card Flush draw"+r:a.kind==="outside"?"4-card Outside Straight draw"+r:a.kind==="inside"?"4-card Inside Straight ("+La(i)+" high card"+(La(i)===1?"":"s")+")"+r:La(i)===4?"4 high cards (10+)"+r:n.pairRank>0?"Pair of "+Ca(n.pairRank)+" does not pay by itself"+r:(e==="hold"&&!t?"Positive EV hold":"No paying hand or 4-card draw")+(t?s:e==="hold"?"":" — pulling saves EV")}const Hn=i=>un(i.rank)+i.suit;function vT(i,e,t){const n=i.tie||e===i.optimal,s=n?0:Math.abs(i.holdEV);return{t:t.t??new Date().toISOString(),spot:t.spot,bet:i.bet,cards:t.cards,choice:e,optimal:i.optimal,tie:i.tie,grade:n?"optimal":"mistake",evLostUnits:s,evLostDollars:s*t.unit,holdEV:i.holdEV,unit:t.unit,reason:i.reason}}const td=()=>({graded:0,optimal:0,mistakes:0,streak:0,bestStreak:0,evLostDollars:0,log:[]}),Sf=200;function Yl(i,e){return i.graded++,e.grade==="optimal"?(i.optimal++,i.streak++,i.bestStreak=Math.max(i.bestStreak,i.streak)):(i.mistakes++,i.streak=0,i.evLostDollars+=e.evLostDollars),i.log.push(e),i.log.length>Sf&&i.log.splice(0,i.log.length-Sf),i}function Up(i){return i.graded?100*i.optimal/i.graded:null}const ST=i=>{const e=String(i);return/[",\n]/.test(e)?'"'+e.replace(/"/g,'""')+'"':e},bT=["timestamp","hand spot","bet","cards","player choice","optimal choice","ev delta ($)","grade","reason"];function yT(i){const e=i.map(t=>[t.t,t.spot,"bet "+t.bet,t.cards,t.choice,t.tie?t.optimal+" (tie)":t.optimal,t.evLostDollars.toFixed(2),t.grade,t.reason].map(ST).join(","));return[bT.join(","),...e].join(`
`)+`
`}function cs(i){return"$"+i.toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2})}const za="/mesa-nights-poker/",L=i=>document.getElementById(i),_u="lir-bankroll-v1",Fp=.766,ar=[.71,.75,.766],Hi=["LOW","MID","HIGH"];let Ct=1,lt=ar[Ct],Bn=Fp-lt,er=Bn;const Op=.95,Bp=hr.degToRad(16),kn=.019,$l=[{x:-.19,z:.29,label:"1"},{x:0,z:.29,label:"2"},{x:.19,z:.29,label:"$"}],us=.088,ds=.123,wl=[-.125,0,.125].map(i=>({x:i,z:.105})),xu=[-.064,.064].map(i=>({x:i,z:-.04})),Va=new D(.5,lt+.06,-.1);function qr(i){if(i===1)return[{spot:"center",x:0,z:0,rot:0,scale:1.15}];const e=(t,n)=>({spot:t,x:n*.5,z:.035,rot:-n*.2,scale:.76});return i===2?[e("left",-1),e("right",1)]:[e("left",-1),{spot:"center",x:0,z:-.005,rot:0,scale:.76},e("right",1)]}function hs(i,e,t){const n=e*i.scale,s=t*i.scale,r=Math.cos(i.rot),a=Math.sin(i.rot);return{x:i.x+n*r+s*a,z:i.z-n*a+s*r}}function nd(i){return qr(R.handCount).find(e=>e.spot===i)??qr(R.handCount)[0]}const fs=L("scene"),ze=new Hb({canvas:fs,antialias:!0,alpha:!0,powerPreference:"high-performance"});ze.setPixelRatio(Math.min(devicePixelRatio,2));ze.setSize(innerWidth,innerHeight);ze.toneMapping=4;ze.toneMappingExposure=1;ze.xr.enabled=!0;ze.setClearAlpha(1);const ft=new Bf;ft.background=new Oe(2757680);const kp=new ka(ze);ft.environment=kp.fromScene(Wy(),.04).texture;ft.environmentIntensity=.9;kp.dispose();const At=new On(50,innerWidth/innerHeight,.05,40),ci=new li;ci.add(At);ft.add(ci);const Wa=new D(0,.8-er,.04),Hp=new D(0,.85-er,0),Gp=1.68,ll=new D(0,Gp,2.35),Qo=4.4,id=-.42,sd=1.1,bf=1.7,MT=450;let cn="sit",Gi="center",si=0,Cs=-.42,or=0,lr=-.42,tr=0,cr=0,vi=46,Fi=46;const Js=ll.clone(),ai=new D;let ln=null;const Xa=()=>innerHeight>innerWidth,Ls=()=>Xa()?64:46,ns=hr.clamp,rd=i=>Math.atan2(Math.sin(i),Math.cos(i)),TT=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;function zp(i,e){const t=e.x-i.x,n=e.y-i.y,s=e.z-i.z;return{yaw:Math.atan2(-t,-s),pitch:Math.atan2(n,Math.hypot(t,s))}}function ET(i){const e=Xa(),t=R.handCount>1,n=t?.42:.7,s=i==="left"?-n:i==="right"?n:0,r=e&&t&&i==="center"?.8:0,a=e&&t&&i!=="center"?.32:0;return new D(s,1.5+r*.25-a*.3-er,1.5+r-a)}function ad(i,e){const n=ET(i).clone().sub(Wa),s=n.length(),r=ns(s+e,s+id,s+sd),a=Wa.clone().add(n.multiplyScalar(r/s));return a.y=Math.max(a.y,1.08),a.z<.8&&(a.z=.8),a}function wT(i){if(R.handCount===1||i==="center")return Wa;const e=qr(R.handCount).find(t=>t.spot===i);return e?new D(e.x*.8,.8-er,.02):Wa}function Vp(i){const e=ad(i,0),t=zp(e,wT(i));return Xa()&&(t.pitch-=.005),Xa()&&R.handCount>1&&Gi!=="center"?t.pitch+=.2:t.pitch+=.035,t}function od(){ci.position.copy(ai),ci.rotation.set(0,si,0),At.rotation.set(Cs,0,0),At.fov!==vi&&(At.fov=vi,At.updateProjectionMatrix())}function Wp(i,e,t){ln={t0:performance.now(),fromPos:ai.clone(),toPos:i.clone(),fromYaw:si,toYaw:si+rd(e-si),fromPitch:Cs,toPitch:t},or=e,lr=t}function ld(){for(const i of document.querySelectorAll("#viewbar [data-seat]")){const e=cn==="sit"&&i.dataset.seat===Gi;i.classList.toggle("sel",e),i.setAttribute("aria-pressed",String(e))}L("stand").hidden=cn==="walk",L("sit").hidden=cn!=="walk",L("stick").hidden=cn!=="walk"||ze.xr.isPresenting,document.body.classList.toggle("walk",cn==="walk")}function qa(i,e=!1){cn="sit",Gi=i,tr=cr=0,vi=Fi=Ls();const t=Vp(i),n=ad(i,0);e?(ln=null,ai.copy(n),si=or=t.yaw,Cs=lr=t.pitch,od()):Wp(n,t.yaw,t.pitch),ld()}function AT(){if(cn==="walk")return;cn="walk",tr=cr=0,vi=Fi=Ls(),Js.copy(ll);const i=zp(ll,Hp);Wp(ll,i.yaw,i.pitch),ld()}function RT(i){i.x=ns(i.x,-Qo,Qo),i.z=ns(i.z,-Qo,Qo);const e=-.02,t=1.42,n=.92,s=i.x/t,r=(i.z-e)/n,a=Math.hypot(s,r);if(a<1){if(a<1e-4){i.z=e+n;return}i.x=s/a*t,i.z=e+r/a*n}}const ii=new Set,Kr={x:0,y:0};function CT(){let i=Kr.y,e=Kr.x;(ii.has("w")||ii.has("arrowup"))&&(i+=1),(ii.has("s")||ii.has("arrowdown"))&&(i-=1),(ii.has("d")||ii.has("arrowright"))&&(e+=1),(ii.has("a")||ii.has("arrowleft"))&&(e-=1);const t=Math.hypot(i,e);return t>1&&(i/=t,e/=t),{f:i,s:e}}function LT(i){if(ze.xr.isPresenting||mr)return;const e=performance.now();if(ln){const t=Math.min(1,(e-ln.t0)/MT),n=TT(t);ai.lerpVectors(ln.fromPos,ln.toPos,n),si=ln.fromYaw+(ln.toYaw-ln.fromYaw)*n,Cs=ln.fromPitch+(ln.toPitch-ln.fromPitch)*n,t>=1&&(ln=null,si=or,Cs=lr)}else{const t=1-Math.exp(-i*16);if(si+=rd(or-si)*t,Cs+=(lr-Cs)*t,cn==="walk"){const{f:n,s}=CT();if(n||s){const r=Math.sin(si),a=Math.cos(si);Js.x+=(-r*n+a*s)*bf*i,Js.z+=(-a*n-r*s)*bf*i,RT(Js)}Js.y=Gp,ai.copy(Js)}else tr+=(cr-tr)*t,ai.copy(ad(Gi,tr))}vi+=(Fi-vi)*(1-Math.exp(-i*12)),Math.abs(Fi-vi)<.01&&(vi=Fi),ai.y=Math.max(ai.y,.6),od()}function Al(){if(ze.xr.isPresenting||cn!=="sit"||!Xa())return;if((R.phase==="decision1"||R.phase==="decision2")&&R.current&&!ro){const e=R.current.spot;(Gi!==e||tr!==0)&&qa(e)}else R.phase==="showdown"&&R.spots.length>1&&Gi!=="center"&&qa("center")}function to(){if(At.aspect=innerWidth/innerHeight,ze.xr.isPresenting){At.updateProjectionMatrix();return}vi=Fi=Ls(),At.updateProjectionMatrix(),cn==="sit"?qa(Gi,!0):(ln=null,ai.copy(Js),od())}ft.add(new C0(16769728,1709072,.55));const Xp=new qu(16767400,1.6);Xp.position.set(.6,3,1.2);ft.add(Xp);const qp=new qu(9414911,.35);qp.position.set(-2,2,-2);ft.add(qp);const Kp={uTime:{value:0}};let Rl=null,Cl=null;function PT(){const i=new Ds({side:1,depthWrite:!1,uniforms:Kp,vertexShader:"varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
      varying vec3 vDir; uniform float uTime;
      float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      void main(){
        vec3 d = normalize(vDir);
        float h = d.y;
        vec3 zenith = vec3(0.07, 0.05, 0.24);
        vec3 violet = vec3(0.30, 0.13, 0.42);
        vec3 magenta = vec3(0.70, 0.27, 0.42);
        vec3 terra = vec3(0.93, 0.42, 0.20);
        vec3 gold = vec3(1.00, 0.74, 0.36);
        vec3 below = vec3(0.36, 0.16, 0.14);
        vec3 col = mix(below, gold, smoothstep(-0.18, -0.01, h));
        col = mix(col, terra, smoothstep(0.0, 0.07, h));
        col = mix(col, magenta, smoothstep(0.06, 0.20, h));
        col = mix(col, violet, smoothstep(0.18, 0.42, h));
        col = mix(col, zenith, smoothstep(0.40, 0.90, h));
        float sun = pow(max(dot(d, normalize(vec3(0.25, 0.02, -1.0))), 0.0), 6.0);
        col += vec3(1.0, 0.62, 0.28) * sun * 0.55 * (1.0 - smoothstep(0.0, 0.35, h));
        if (h > 0.30) {
          vec2 uv = vec2(atan(d.x, d.z), asin(clamp(d.y, -1.0, 1.0))) * 60.0;
          vec2 cell = floor(uv);
          float n = hash(cell);
          vec2 f = fract(uv) - 0.5;
          float star = step(0.975, n) * smoothstep(0.22, 0.0, length(f));
          float tw = 0.65 + 0.35 * sin(uTime * 1.7 + n * 40.0);
          col += vec3(1.0, 0.95, 0.85) * star * tw * smoothstep(0.30, 0.62, h);
        }
        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }`}),e=new ut(new Gr(36,40,24),i);Rl=e,e.renderOrder=-10,e.frustumCulled=!1,ft.add(e)}function DT(){PT();const i=new li;Cl=i;const e=new ut(new vl(35,48),new Gt({color:3809820,roughness:1}));e.rotation.x=-Math.PI/2,e.position.y=-.04,i.add(e);const t=new ut(new En(12.4,12.4),new Gt({map:Xy(),color:3814450,roughness:.5,metalness:.05}));t.rotation.x=-Math.PI/2,i.add(t);const n=new ut(new on(27,27,7,72,1,!0),new Vt({map:qy(),transparent:!0,depthWrite:!1,side:1}));n.position.y=2.9,i.add(n);const s=new Gt({color:11561541,roughness:.92}),r=new Gt({color:9063987,roughness:.92}),a=new Gt({color:12876357,metalness:.85,roughness:.34}),o=new Vt({color:new Oe(1,.66,.32).multiplyScalar(2.4)}),l=new Gt({color:4860956,roughness:.7}),c=(de,k)=>{de.length&&i.add(new ut(Gb(de),k))},u=[],d=[],h=[],f=.72,m=6,v=(de,k,ne,he)=>{const Te=new Cn(he?de:.32,f,he?.32:de);Te.translate(k,f/2,ne),u.push(Te);const Se=new Cn(he?de+.06:.42,.07,he?.42:de+.06);Se.translate(k,f+.035,ne),d.push(Se);const ke=new En(de,.05);he?(ne>0&&ke.rotateY(Math.PI),ke.translate(k,.035,ne+(ne<0?.17:-.17))):(ke.rotateY(k<0?Math.PI/2:-Math.PI/2),ke.translate(k+(k<0?.17:-.17),.035,ne)),h.push(ke)};v(12.3,0,-m,!0),v(12.3,0,m,!0),v(12.3,-m,0,!1),v(12.3,m,0,!1),c(u,s),c(d,a),c(h,new Vt({color:new Oe(1,.55,.28).multiplyScalar(1.6),side:2}));const g=[],p=[],x=[],E=(de,k)=>{const ne=new Cn(.46,2.9,.46);ne.translate(de,1.45,k),g.push(ne);const he=new Cn(.54,.09,.54);he.translate(de,2.55,k),p.push(he);const Te=new Cn(.56,.12,.56);Te.translate(de,.06,k),p.push(Te)};for(const de of[-5.6,5.6])for(const k of[-4.2,-1,2.2])E(de,k);for(const de of[-2.8,2.8])E(de,-5.6);const y=(de,k,ne)=>{const he=(ne-k)/2,Te=new Vu(he,.13,8,24,Math.PI);Te.rotateY(Math.PI/2),Te.translate(de,2.9,(k+ne)/2),x.push(Te)};for(const de of[-5.6,5.6])y(de,-4.2,-1),y(de,-1,2.2);c(g,r),c(x,r),c(p,a);const w=[],T=[],_=[],M=[];for(const de of[-4.2,-1,2.2]){const k=new Cn(11.7,.16,.2);k.translate(0,2.98,de),w.push(k)}const O=(de,k,ne,he)=>{const Te=new on(.11,.15,.3,8);Te.translate(de,k,ne),T.push(Te);const Se=new Sl(.17,.1,8);Se.translate(de,k+.2,ne),T.push(Se);const ke=new on(.085,.11,.2,8);ke.translate(de,k-.02,ne),_.push(ke);const Et=new on(.006,.006,Math.max(.05,he-k-.25),5);Et.translate(de,(he+k+.25)/2,ne),M.push(Et)};O(-2.4,2.35,-1,2.98),O(2.4,2.35,-1,2.98),O(-3.6,2.3,2.2,2.98),O(3.6,2.3,2.2,2.98),c(w,l),c(T,a),c(M,new Gt({color:1708044})),c(_,o);const P=new ut(new on(.2,.34,.18,32,1,!0),new Gt({color:11889724,metalness:.8,roughness:.36,side:2}));P.position.set(0,2.55,-.05),i.add(P);const U=new ut(new on(.006,.006,.45,6),new Gt({color:1708044}));U.position.set(0,2.86,-.05),i.add(U);const B=new ut(new Cn(.2,.16,3.4),l);B.position.set(0,2.98,-1.6),i.add(B);const Y=new ut(new vl(.3,24),new Vt({color:new Oe(1,.78,.48).multiplyScalar(2)}));Y.rotation.x=Math.PI/2,Y.position.set(0,2.47,-.05),i.add(Y);const N=[],X=[],te=[],W=[],le=[],$=(de,k,ne=.34)=>{const he=new on(ne,ne*.72,.62,14);he.translate(de,.31,k),N.push(he);const Te=new on(ne*1.08,ne*1.08,.08,14);Te.translate(de,.6,k),N.push(Te)},ae=(de,k,ne=1)=>{$(de,k);const he=new on(.11*ne,.13*ne,1.7*ne,10);he.translate(de,.6+.85*ne,k),X.push(he);const Te=new Gr(.11*ne,10,6);Te.translate(de,.6+1.7*ne,k),X.push(Te);const Se=(ke,Et,Ge)=>{const dt=new on(.07*ne,.07*ne,.34*ne,8);dt.rotateZ(Math.PI/2),dt.translate(de+ke*.26*ne,.6+Et*ne,k),X.push(dt);const mt=new on(.065*ne,.075*ne,Ge*ne,8);mt.translate(de+ke*.4*ne,.6+(Et+Ge/2)*ne,k),X.push(mt);const et=new Gr(.065*ne,8,5);et.translate(de+ke*.4*ne,.6+(Et+Ge)*ne,k),X.push(et)};Se(-1,.62,.5),Se(1,.9,.42)},oe=(de,k)=>{$(de,k,.3);for(let ne=0;ne<9;ne++){const he=ne/9*Math.PI*2,Te=new Sl(.07,.62,5);Te.translate(0,.31,0),Te.rotateZ(.75),Te.rotateY(he),Te.translate(de,.62,k),te.push(Te)}},De=(de,k)=>{const ne=new on(.08,.2,.7,10);ne.translate(de,.35,k),W.push(ne);const he=new on(.42,.22,.22,18,1,!0);he.translate(de,.8,k),W.push(he);const Te=new Gr(.3,14,8,0,Math.PI*2,0,Math.PI/2);Te.scale(1,.55,1),Te.translate(de,.86,k),le.push(Te)};ae(-4.3,-3.9,1),ae(4.3,-3.9,.9),oe(-4.6,2.6),oe(4.6,2.6),De(-3,-4.6),De(3,-4.6),c(N,new Gt({color:11886906,roughness:.85})),c(X,new Gt({color:4160074,roughness:.8})),c(te,new Gt({color:7314058,roughness:.75,side:2})),c(W,a),c(le,new Vt({color:new Oe(1,.55,.18).multiplyScalar(2.6)})),ft.add(i)}DT();const Zl=new ut(new En(1.7,1.7),new Vt({color:0,alphaMap:Vy(),transparent:!0,opacity:.7,depthWrite:!1}));Zl.rotation.x=-Math.PI/2;Zl.position.set(0,.003,.05);ft.add(Zl);const IT=new Vb,yf=i=>new Promise((e,t)=>IT.load(i,n=>e(n.scene),void 0,t)),vu={};function Mf(i){i.traverse(e=>{const t=e;if(!t.isMesh)return;const n=t.material;n.name==="felt"&&(n.roughness=.95,n.envMapIntensity=.35,n.color.set("#0f5959")),n.name==="brass"&&(n.color.set("#c8804a"),n.roughness=.36),n.name==="walnut"&&n.color.set("#4a2416"),n.name==="leather"&&n.color.set("#2a1a14"),n.name==="cards"&&n.color.set("#b8502f"),n.name==="leather"&&(n.roughness=.5),n.name==="shade"&&(n.emissiveIntensity=1.4)})}let ya=null,Su=null,bu=null,Zs=null;function NT(i){ya=i;const e=i.getObjectByName("column");if(e){const t=new Ei().setFromObject(e);Zs={bottom:t.min.y,h:t.max.y-t.min.y,scaleY:e.scale.y,posY:e.position.y}}Yp()}function Yp(){if(!ya)return;for(const e of["felt","rail","body","band","cups","collar"]){const t=ya.getObjectByName(e);t&&(t.position.y=-Bn)}const i=ya.getObjectByName("column");if(i&&Zs){const e=(Zs.h-Bn)/Zs.h;i.scale.y=Zs.scaleY*e,i.position.y=Zs.posY+Zs.bottom*(1-e)}ya.updateMatrixWorld(!0)}async function UT(){const[i,e]=await Promise.all([yf(za+"models/poker-table.glb"),yf(za+"models/casino-props.glb")]);vu["poker-table.glb"]=!0,vu["casino-props.glb"]=!0,Mf(i),Mf(e),i.rotation.y=Math.PI,NT(i),ft.add(i);const t=e.getObjectByName("tray"),n=e.getObjectByName("shoe");Su=t,bu=n;const s=e.getObjectByName("lamp");t.position.set(-.5,lt,-.06),t.rotation.y=.35,t.scale.setScalar(.62),n.position.set(.37,lt,-.24),n.rotation.y=Math.PI+.3,ft.add(t,n);for(const r of[-2.3,2.3]){const a=s.clone(!0);a.position.set(r+1.2,0,-1.9),ft.add(a)}}const gs=new ut(new En(1.8,.92),new Vt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));gs.rotation.x=-Math.PI/2;gs.position.set(0,lt+.0012,0);gs.renderOrder=1;ft.add(gs);let nr=0;function yi(i){if(bt()&&(i=100),yt()&&(i=101),Mt()&&(i=102),nr===i)return;if(nr=i,i===100){ZT();return}if(i===101){vE();return}if(i===102){IE();return}const e=[],t=[];for(const r of qr(i)){for(const a of $l)e.push({...hs(r,a.x,a.z),label:a.label});for(const a of wl)t.push({...hs(r,a.x,a.z),w:(us+.012)*r.scale,h:(ds+.012)*r.scale})}const n=i===1?1.1:.95;for(const r of xu)t.push({x:r.x*n,z:r.z,w:(us+.012)*n,h:(ds+.012)*n});const s=gs.material;s.map?.dispose(),s.map=Kl(e,t),s.needsUpdate=!0}const $p=ky(),Zp=Gy(),FT=new Gt({map:$p.texture,roughness:.55}),OT=new Gt({map:Zp,roughness:.55}),BT=new Gt({color:16052714,roughness:.6});class zt{constructor(){pe(this,"root",new li);pe(this,"flip",new li);pe(this,"front");pe(this,"lift",0);pe(this,"faceUp",!1);pe(this,"card",null);const e=new En(us,ds);this.front=new ut(e,FT),this.front.rotation.x=-Math.PI/2,this.front.position.y=8e-4;const t=new ut(e,OT);t.rotation.x=Math.PI/2,t.position.y=-8e-4;const n=new ut(new Cn(us-.001,.0012,ds-.001),BT);this.flip.add(this.front,t,n),this.flip.rotation.x=Bp,this.root.add(this.flip),this.root.visible=!1,ft.add(this.root)}setCard(e){this.card=e;const[t,n]=$p.uv(e),s=this.front.geometry;s.userData.own||(this.front.geometry=s.clone(),this.front.geometry.userData.own=!0);const r=this.front.geometry.attributes.uv;[[0,1],[1,1],[0,0],[1,0]].forEach(([o,l],c)=>r.setXY(c,t+o/13,n+l/4)),r.needsUpdate=!0}setFaceUp(e){this.faceUp=e,this.flip.rotation.z=e?0:Math.PI}}const Jl={5:13115434,25:2068302,100:1776416},Jp=40,St=new Gu(new on(.02,.02,.0034,24),new Gt({roughness:.4}),Jp),In=new Gu(new on(.0205,.0205,.0012,24),new Gt({color:15986660,roughness:.5}),Jp);St.instanceMatrix.setUsage(35048);In.instanceMatrix.setUsage(35048);St.frustumCulled=!1;In.frustumCulled=!1;ft.add(St,In);const Fs=[];function Qp(i=128,e=64){const t=document.createElement("canvas");t.width=i,t.height=e;const n=new $g(new zf({map:new fr(t),transparent:!0,depthTest:!1}));return n.scale.set(.06,.03,1),n.userData.canvas=t,n.renderOrder=5,ft.add(n),n}function Ql(i,e){const t=i.userData.canvas;if(i.userData.text===e)return;i.userData.text=e;const n=t.getContext("2d");n.clearRect(0,0,128,64),n.fillStyle="rgba(10,8,6,0.85)",n.beginPath(),n.roundRect(2,2,124,60,14),n.fill(),n.fillStyle="#ffe9b0",n.font="bold 40px Arial",n.textAlign="center",n.textBaseline="middle",n.fillText(e,64,34),i.material.map.needsUpdate=!0}const fi=["left","center","right"];for(let i=0;i<9;i++)Fs.push(Qp());const Ma={left:[0,0,0],center:[0,0,0],right:[0,0,0]},jl={left:[0,0,0],center:[0,0,0],right:[0,0,0]};function kT(){const i=new Xe,e=new Zn,t=new D(1,1,1),n=new D,s=new Oe;let r=0;const a=ee.unit===5?2:ee.unit===25?3:4,o=cd(),l=ee.phase==="decision"||ee.phase==="showdown"&&!ee.folded,c=ee.phase==="showdown"&&!ee.folded&&ee.play>0,u=ee.cactus>0&&(ee.phase==="decision"||ee.phase==="showdown"&&!ee.folded),d=[l,c,u];for(let h=0;h<9;h++)Fs[h].visible=!1;for(let h=0;h<3;h++){const f=Fs[h];if(!d[h]){f.visible=!1;continue}const m=$l[h],v=hs(o,m.x,m.z);e.identity();for(let g=0;g<a;g++){const p=lt+.0018+g*.0036;i.compose(n.set(v.x,p,v.z),e,t),St.setMatrixAt(r,i),St.setColorAt(r,s.setHex(Jl[ee.unit]??2068302)),i.compose(n.set(v.x,p+6e-4,v.z),e,t),In.setMatrixAt(r,i),r++}f.visible=!0,f.scale.set(.06,.03,1),f.position.set(v.x,lt+.035+a*.0036,v.z),Ql(f,Q(ee.unit))}St.count=r,In.count=r,St.instanceMatrix.needsUpdate=!0,In.instanceMatrix.needsUpdate=!0,St.instanceColor&&(St.instanceColor.needsUpdate=!0)}function HT(){if(Mt()){UE();return}if(yt()){SE();return}if(bt()){kT();return}const i=new Xe,e=new Zn,t=new D,n=new D,s=new Oe;let r=0;const a=R.unit===5?2:R.unit===25?3:4;let o=0;for(const l of fi){const c=R.spots.find(d=>d.spot===l),u=nd(l);for(let d=0;d<3;d++){const h=Fs[o++],f=Ma[l][d];if(f<=.001||!c){h.visible=!1;continue}const m=R.phase!=="betting"&&!c.bets[d],v=$l[d],g=hs(u,v.x,v.z+(m?(1-f)*.25:0));e.setFromAxisAngle(new D(0,1,0),u.rot),t.setScalar(u.scale);for(let p=0;p<a;p++){const x=lt+.0018+p*.0036*u.scale;i.compose(n.set(g.x,x,g.z),e,t),St.setMatrixAt(r,i),St.setColorAt(r,s.setHex(Jl[R.unit])),i.compose(n.set(g.x,x+6e-4,g.z),e,t),In.setMatrixAt(r,i),r++}h.visible=!0,h.scale.set(.06*u.scale,.03*u.scale,1),h.position.set(g.x,lt+(.035+a*.0036)*u.scale,g.z),Ql(h,m?"back":Q(R.unit))}}St.count=r,In.count=r,St.instanceMatrix.needsUpdate=!0,In.instanceMatrix.needsUpdate=!0,St.instanceColor&&(St.instanceColor.needsUpdate=!0)}function GT(){const i=document.createElement("canvas");i.width=i.height=256;const e=i.getContext("2d");e.strokeStyle="rgba(255, 214, 110, 0.95)",e.lineWidth=12,e.shadowColor="#ffcf5a",e.shadowBlur=22,e.beginPath(),e.roundRect(18,18,220,220,40),e.stroke(),e.stroke();const t=new fr(i);return t.colorSpace=Ot,t}const Ll={},zT=GT();for(const i of fi){const e=new ut(new En(.62,.56),new Vt({map:zT,transparent:!0,depthWrite:!1}));e.rotation.x=-Math.PI/2,e.visible=!1,e.renderOrder=2,ft.add(e),Ll[i]=e}const Ka={};function VT(i,e,t){const n=i.userData.canvas,s=e+t;if(i.userData.key===s)return;i.userData.key=s;const r=n.getContext("2d");r.clearRect(0,0,n.width,n.height),r.fillStyle=t?"rgba(18, 70, 36, 0.92)":"rgba(60, 18, 16, 0.92)",r.beginPath(),r.roundRect(4,4,n.width-8,n.height-8,26),r.fill(),r.strokeStyle=t?"#ffe08a":"#d98a80",r.lineWidth=6,r.stroke(),r.fillStyle="#fff8e6",r.font="bold 44px Arial",r.textAlign="center",r.textBaseline="middle",r.fillText(e,n.width/2,n.height/2+2,n.width-30),i.material.map.needsUpdate=!0}for(const i of fi){const e=Qp(512,96);e.scale.set(.34,.064,1),e.visible=!1,Ka[i]=e}function WT(){if(bt()||Mt()){for(const t of fi)Ll[t].visible=!1,Ka[t].visible=!1;return}const i=(R.phase==="decision1"||R.phase==="decision2")&&!q,e=R.phase==="showdown"&&!q;for(const t of fi){const n=qr(R.handCount).find(l=>l.spot===t),s=R.spots.find(l=>l.spot===t),r=Ll[t],a=Ka[t];if(!n){r.visible=!1,a.visible=!1;continue}const o=hs(n,0,.19);if(r.visible=!!(i&&s&&R.current?.spot===t),r.position.set(o.x,lt+.0025,o.z),r.rotation.set(-Math.PI/2,0,-n.rot),r.scale.setScalar(n.scale*(R.handCount===1?1.15:1)),r.visible&&(r.material.opacity=.75+.25*Math.sin(performance.now()/220)),a.visible=!!(e&&s?.result),a.visible&&s?.result){const l=hs(n,0,-.1);a.position.set(l.x,lt+.15,l.z-.02);const c=R.handCount===1?1.25:.95;a.scale.set(.34*c,.064*c,1),VT(a,s.result.text,s.result.hand.odds>0)}}}const no=new zy,ec=new ut(new En(1.28,.8),new Vt({map:no.texture}));ec.position.set(0,.95-Bn,-1.25);ec.scale.setScalar(.74);ft.add(ec);const io=new ut(new Cn(1.36,.88,.03),new Gt({color:2759184,roughness:.45}));io.position.set(0,.95-Bn,-1.27);io.scale.setScalar(.74);io.material.color.set("#6e3a22");ft.add(io);const pi=[],so=new li;so.position.y=-Bn;ft.add(so);function Ht(i,e,t,n,s,r,a=.2,o=.075){const l=new ut(new En(a,o),new Vt({map:vp(e,t),transparent:!0}));l.position.set(n,s,r),l.rotation.x=-.62,l.userData.button=!0,so.add(l);const c={action:i,mesh:l,label:e,style:t,active:!1,enabled:!0};return pi.push(c),c}Ht("unit5","$5","chip",-.66,1.02,.02,.12,.07);Ht("unit25","$25","chip",-.66,.93,.02,.12,.07);Ht("unit100","$100","chip",-.66,.84,.02,.12,.07);Ht("mute","SFX","dark",.585,1.02,.02,.085,.065);Ht("music","MUSIC","dark",.68,1.02,.02,.085,.065);Ht("musicNext","NEXT ♫","dark",.775,1.02,.02,.085,.065);Ht("hands1","1H","dark",.585,.92,.02,.085,.065);Ht("hands2","2H","dark",.68,.92,.02,.085,.065);Ht("hands3","3H","dark",.775,.92,.02,.085,.065);Ht("deal","DEAL","gold",0,.99,.2,.24,.08);Ht("pull","PULL BET","red",-.8,.93,.2,.22,.075);Ht("ride","HOLD BET","green",.8,.93,.2,.22,.075);Ht("bet3","BET 3×","gold",0,.99,.2,.22,.075);Ht("next","NEXT HAND","gold",0,.99,.2,.24,.08);Ht("rebuy","REBUY $1,000","gold",0,.99,.2,.28,.08);Ht("tableDown","TABLE −","dark",-.2,.8,-.2,.15,.06);Ht("tableUp","TABLE +","dark",0,.8,-.2,.15,.06);Ht("reset","RESET $1K","dark",.22,.8,-.2,.17,.06);function Le(i,e,t,n=!0,s=!1){if(i.mesh.visible=t,i.enabled=n&&t,i.label!==e||i.active!==s){const r=i.mesh.material;r.map?.dispose(),r.map=vp(e,i.style,s),r.needsUpdate=!0,i.label=e,i.active=s}i.mesh.material.opacity=n?1:.45,i.mesh.material.color.setScalar(Yr===i?1:.92)}const R=new Oy,ee=new xM,V=new CM;let It="hold-pull";const bt=()=>It==="desert-3card",yt=()=>It==="desert-holdem",J=new XM,Mt=()=>It==="desert-5stud";try{const i=Number(localStorage.getItem(_u));Number.isFinite(i)&&i>=0&&localStorage.getItem(_u)!==null&&(R.bankroll=i)}catch{}const jp="mnp-sidebets-v1";try{const i=JSON.parse(localStorage.getItem(jp)??"null");if(i&&typeof i=="object")for(const e of qn)typeof i[e]=="boolean"&&(R.sideActive[e]=i[e])}catch{}function em(){try{localStorage.setItem(jp,JSON.stringify(R.sideActive))}catch{}}yi(R.handCount);const me=new $y,Je=new Yy(za);Je.onChange=()=>{Gs()};function Gs(){const i=L("music");i.textContent=Je.enabled?"pause":"play",i.classList.toggle("sel",Je.enabled),i.setAttribute("aria-pressed",String(Je.enabled)),L("track").textContent="♫ "+Je.track.title,ew()}const _s={left:[new zt,new zt,new zt],center:[new zt,new zt,new zt],right:[new zt,new zt,new zt]},pr=[new zt,new zt],zi=[new zt,new zt,new zt],yu=[-.125,0,.125].map(i=>({x:i,z:-.055}));let ro=!1,Pa=[],q=!1;function ui(i,e,t=0,n){const s=zn?.5:1;Pa.push({start:performance.now()/1e3,t:0,dur:i*s,delay:t*s,update:e,done:n})}const Os=i=>1-Math.pow(1-i,3);function dn(){try{localStorage.setItem(_u,String(R.bankroll))}catch{}}function vn(){zi.forEach(i=>{i.root.visible=!1,i.lift=0}),pd(),NE();for(const i of fi){_s[i].forEach(e=>{e.root.visible=!1,e.lift=0});for(let e=0;e<3;e++)jl[i][e]=0}pr.forEach(i=>{i.root.visible=!1,i.lift=0})}function tm(i,e){const t=hs(i,wl[e].x,wl[e].z);return{x:t.x,z:t.z,rot:i.rot,scale:i.scale}}function XT(i){const e=R.handCount===1?1.1:.95;return{x:xu[i].x*e,z:xu[i].z,rot:0,scale:e}}function nm(){if(Mt()){FE();return}if(yt()){bE();return}if(bt()){QT();return}if(q)return;if(R.phase==="showdown"&&R.nextHand(),!R.deal()){Ce();return}me.chip(),q=!0,hn=null,dn(),vn(),yi(R.handCount);let i=0;const e=(s,r,a,o,l)=>{s.setCard(r),s.setFaceUp(!1),s.lift=0,s.root.visible=!0,s.root.position.copy(Va),s.root.rotation.y=.4,s.root.scale.setScalar(a.scale);const c=Va.clone(),u=i*.11;ui(.36,d=>{const h=Os(d);s.root.position.lerpVectors(c,new D(a.x,lt+.002+kn,a.z),h),s.root.position.y+=Math.sin(h*Math.PI)*.08,s.root.rotation.y=.4+(a.rot-.4)*h},u,()=>me.card()),o&&ui(.28,d=>{s.flip.rotation.z=Math.PI*(1-Os(d))},u+.38,()=>{s.faceUp=!0,l&&me.flip()}),i++},t=R.spots.length*3;let n=0;for(const s of R.spots){const r=nd(s.spot);s.cards.forEach((a,o)=>{n++,e(_s[s.spot][o],a,tm(r,o),!0,n===t)});for(let a=0;a<3;a++)jl[s.spot][a]=1}R.community.forEach((s,r)=>e(pr[r],s,XT(r),!1,!1)),ui(.01,()=>{},i*.11+.75,()=>{q=!1,R.desertTrioWon&&me.win(R.sideResults.some(s=>s.id==="desertTrio"&&s.odds>=30)),Ce(),Al()}),Ce()}function Tf(i,e){const t=pr[i];q=!0,ui(.45,n=>{t.flip.rotation.z=Math.PI*(1-Os(n)),t.root.position.y=lt+.002+kn+Math.sin(n*Math.PI)*.05},0,()=>{t.faceUp=!0,t.root.position.y=lt+.002+kn,me.flip(),e()})}const qT=300;let Ya=0,ao=0;function Pl(i){if(Mt()){OE(i);return}if(yt()){xm(i?"pass":"primary");return}if(bt()){eE(i);return}if(q||R.phase!=="decision1"&&R.phase!=="decision2")return;if(performance.now()<Ya){ao++;return}const t=R.phase==="decision1"?0:1,n=R.current?.spot;if(!n)return;rE(i),i?R.pullBack():R.letItRide();const s=R.decideKind;i?(jl[n][t]=0,me.pull()):me.click(),dn(),ro=!1,Ce(),s==="flip1"?Tf(0,()=>{q=!1,Ce(),Al()}):s==="flip2"?Tf(1,()=>{q=!1,KT()}):(R.handCount>1&&s==="next"&&(Ya=performance.now()+qT),Al())}function KT(){if(R.phase!=="showdown")return;dn();let i=!1,e=!1;for(const n of R.spots){const s=n.result;if(!(!s||s.hand.odds<=0)){i=!0,s.hand.odds>=11&&(e=!0),nd(n.spot);for(const r of s.hand.winning){const a=r<3?_s[n.spot][r]:pr[r-3];a.root.scale.x,ui(.35,o=>{a.lift=Os(o)*.012,a.root.position.y=lt+.002+kn+a.lift})}}}const t=R.sideResults.some(n=>n.when==="showdown"&&n.odds>0);R.sideResults.some(n=>n.when==="showdown"&&n.odds>=25)&&(e=!0),i||t?me.win(e):me.lose(),Ce(),Al()}function YT(){if(Mt()){BE();return}if(yt()){ME();return}if(bt()){tE();return}q||R.phase!=="showdown"||(R.nextHand(),vn(),ro=!1,me.click(),Ce())}function $T(){if(Mt()){J.rebuy(ct),R.bankroll=J.bankroll,vn(),dn(),me.chip(),Ce();return}if(yt()){V.rebuy(ct),R.bankroll=V.bankroll,vn(),dn(),me.chip(),Ce();return}if(bt()){ee.rebuy(ct),R.bankroll=ee.bankroll,vn(),dn(),me.chip(),Ce();return}R.rebuy(),R.bankroll=ct,vn(),dn(),me.chip(),Ce()}function Gn(){return!q}function ta(){if(Gn()){if(Mt()){J.bankroll=ct,J.resetRound(),R.bankroll=J.bankroll,vn(),dn(),Ce();return}if(yt()){V.bankroll=ct,V.resetRound(),R.bankroll=V.bankroll,vn(),dn(),Ce();return}if(bt()){ee.bankroll=ct,ee.resetRound(),R.bankroll=ee.bankroll,vn(),dn(),Ce();return}R.bankroll=ct,R.phase==="showdown"?R.nextHand():(R.phase==="decision1"||R.phase==="decision2")&&(R.phase="betting",R.spots=[],R.community=[],R.revealed=[!1,!1],R.activeIndex=0,R.sideResults=[],R.sidePlaced=[],R.message=R.bettingMessage()),vn();for(const i of fi)Ka[i].visible=!1;ro=!1,dn(),Ce()}}function Mu(i){const e=Math.max(0,Math.min(ar.length-1,i));if(e!==Ct){Ct=e,lt=ar[Ct],Bn=Fp-lt,er=Bn,Yp(),Su&&(Su.position.y=lt),bu&&(bu.position.y=lt),gs.position.y=lt+.0012,Va.y=lt+.06,so.position.y=-Bn,ec.position.y=.95-Bn,io.position.y=.95-Bn,gr.position.y=.95-.4*.74-.115*.74-.01-Bn;for(const t of fi)for(const n of _s[t])n.root.visible&&(n.root.position.y=lt+.002+kn+n.lift);for(const t of pr)t.root.visible&&(t.root.position.y=lt+.002+kn+t.lift);for(const t of zi)t.root.visible&&(t.root.position.y=lt+.002+kn+t.lift);for(const t of fd)t.root.visible&&(t.root.position.y=lt+.002+kn+t.lift);for(const t of lo)t.root.visible&&(t.root.position.y=lt+.002+kn+t.lift);Wa.y=.8-er,Hp.y=.85-er,!ze.xr.isPresenting&&!mr&&to(),me.click(),Ce()}}function cl(i){if(Mt()){!q&&J.setUnit(i)&&(R.unit=J.unit,me.chip(),Ce());return}if(yt()){!q&&V.setUnit(i)&&(R.unit=V.unit,me.chip(),Ce());return}if(bt()){!q&&ee.setUnit(i)&&(R.unit=ee.unit,me.chip(),Ce());return}q||R.setUnit(i)&&(me.chip(),Ce())}function ul(i){bt()||yt()||Mt()||q||R.setHandCount(i)&&(me.chip(),yi(R.handCount),Ce())}function Vn(i){if(!vc)switch(me.unlock(),i){case"deal":nm();break;case"pull":Pl(!0);break;case"ride":Pl(!1);break;case"next":YT();break;case"rebuy":$T();break;case"unit5":cl(5);break;case"unit25":cl(25);break;case"unit100":cl(100);break;case"hands1":ul(1);break;case"hands2":ul(2);break;case"hands3":ul(3);break;case"mute":me.toggle(),Ce();break;case"music":Je.toggle(),Ce();break;case"musicNext":Je.next(),Ce();break;case"tableDown":Mu(Ct-1);break;case"tableUp":Mu(Ct+1);break;case"reset":ta();break;case"vrSettings":Wt&&Dn==="settings"?Wi():Pu("settings"),Ce();break;case"bet3":yt()&&xm("bet3");break;case"vrSideBets":if(Mt()){wm();break}if(yt()){vm();break}if(bt()){im();break}Wt&&Dn==="side"?Wi():Pu("side"),Ce();break;case"vrCoach":aw();break;default:if(i.startsWith("side:")){const e=i.slice(5);!q&&R.cycleSideBet(e)&&(me.chip(),Ce())}}}const cd=()=>qr(1)[0];function ZT(){const i=cd(),e=$l.map((s,r)=>({...hs(i,s.x,s.z),label:["A","P","C"][r],caption:["ANTE","PLAY","CACTUS"][r]})),t=[];for(const s of wl)t.push({...hs(i,s.x,s.z),w:(us+.012)*i.scale,h:(ds+.012)*i.scale});for(const s of yu)t.push({x:s.x,z:s.z,w:us+.012,h:ds+.012});const n=gs.material;n.map?.dispose(),n.map=Kl(e,t),n.needsUpdate=!0}function JT(i){return{x:yu[i].x,z:yu[i].z,rot:0,scale:1}}function ir(i,e,t,n,s){i.setCard(e),i.setFaceUp(!1),i.lift=0,i.root.visible=!0,i.root.position.copy(Va),i.root.rotation.y=.4,i.root.scale.setScalar(t.scale);const r=Va.clone();ui(.36,a=>{const o=Os(a);i.root.position.lerpVectors(r,new D(t.x,lt+.002+kn,t.z),o),i.root.position.y+=Math.sin(o*Math.PI)*.08,i.root.rotation.y=.4+(t.rot-.4)*o},s,()=>me.card()),n&&ui(.28,a=>{i.flip.rotation.z=Math.PI*(1-Os(a))},s+.38,()=>{i.faceUp=!0})}function QT(){if(q)return;if(ee.phase==="showdown"&&ee.nextHand(),!ee.deal()){Ce();return}R.bankroll=ee.bankroll,me.chip(),q=!0,hn=null,Oi=null,dn(),vn(),yi(R.handCount);const i=cd();ee.player.forEach((e,t)=>ir(_s.center[t],e,tm(i,t),!0,t*.11)),ee.dealer.forEach((e,t)=>ir(zi[t],e,JT(t),!1,(3+t)*.11)),ui(.01,()=>{},6*.11+.75,()=>{q=!1,Ce()}),Ce()}function jT(i){q=!0,zi.forEach((e,t)=>{ui(.42,n=>{e.flip.rotation.z=Math.PI*(1-Os(n)),e.root.position.y=lt+.002+kn+Math.sin(n*Math.PI)*.05},t*.12,()=>{e.faceUp=!0,e.root.position.y=lt+.002+kn,t===zi.length-1&&(me.flip(),i())})})}function eE(i){if(q||ee.phase!=="decision")return;if(performance.now()<Ya){ao++;return}if(!i&&!ee.canPlay){Ce();return}lE(i),(i?ee.fold():ee.playBet())&&(R.bankroll=ee.bankroll,i?me.pull():me.chip(),dn(),Ce(),jT(()=>{q=!1,ee.roundNet>0?me.win((ee.result?.bonusOdds??0)>=4||(ee.result?.cactusOdds??0)>=30):i||me.lose(),Ce()}))}function tE(){q||ee.phase!=="showdown"||(ee.nextHand(),vn(),me.click(),Ce())}function im(){!bt()||q||ee.toggleCactus()&&(me.chip(),Ce())}function nE(){let i=0;if(Mt())i=J.abandonRefund(),J.bankroll+=i,J.resetRound(),R.bankroll=J.bankroll;else if(yt())i=V.abandonRefund(),V.bankroll+=i,V.resetRound(),R.bankroll=V.bankroll;else if(bt())i=ee.abandonRefund(),ee.bankroll+=i,ee.resetRound(),R.bankroll=ee.bankroll;else if(R.phase==="decision1"||R.phase==="decision2"){i=R.activeStake;for(const e of R.sidePlaced)R.sideResults.some(t=>t.id===e.id)||(i+=Ns(e.id).perHand?e.wager*e.hands:e.wager);R.bankroll+=i,R.phase="betting",R.spots=[],R.community=[],R.revealed=[!1,!1],R.activeIndex=0,R.sideResults=[],R.sidePlaced=[],R.message=R.bettingMessage()}else R.phase==="showdown"&&R.nextHand();return i}function tc(i,e=!0){if(!kM(i).ready||!ho().some(s=>s.id===i)||q)return;if(i===It){Ce();return}const t=nE();It==="desert-3card"&&(R.bankroll=ee.bankroll),It==="desert-holdem"&&(R.bankroll=V.bankroll),It==="desert-5stud"&&(R.bankroll=J.bankroll);const n=It==="desert-3card"?ee.unit:It==="desert-holdem"?V.unit:It==="desert-5stud"?J.unit:R.unit;It=i,bt()?(ee.bankroll=R.bankroll,ee.unit=R.unit,ee.resetRound()):Mt()?(J.bankroll=R.bankroll,J.unit=n,R.unit=n,J.resetRound()):yt()?(V.bankroll=R.bankroll,V.unit=n,R.unit=n,V.resetRound()):(R.unit=n,R.phase!=="betting"&&(R.phase="betting",R.spots=[],R.community=[]),R.message=R.bettingMessage()),ps(Qu,It),Pa=[],q=!1,vn();for(const s of fi)Ka[s].visible=!1,Ll[s].visible=!1;nr=-1,yi(R.handCount),hn=null,Oi=null,dn(),e&&me.click(),t>0&&(Mt()?J.message="switched to Desert 5-Card Stud · "+Q(t)+" in-play chips returned":yt()?V.message="switched to Desert Hold'em · "+Q(t)+" in-play chips returned":bt()?ee.message="switched to Desert 3-Card · "+Q(t)+" in-play chips returned":R.message="switched to Hold & Pull · "+Q(t)+" in-play chips returned"),Bi=null,ki=null,Ce(),na(),ud()}function na(){const i=L("mode-picker");if(!i)return;const e=It+(q?"1":"0");if(i.dataset.sig!==e){i.dataset.sig=e,i.innerHTML="";for(const t of ho()){const n=document.createElement("button");n.type="button",n.dataset.mode=t.id,n.textContent=t.name,n.className=t.id===It?"sel":"",n.setAttribute("aria-pressed",String(t.id===It)),n.disabled=q,n.addEventListener("click",()=>{me.unlock(),tc(t.id)}),i.appendChild(n)}}}const iE=[["Ante bonus: Straight Flush","5 : 1"],["Ante bonus: Three of a Kind","4 : 1"],["Ante bonus: Straight","1 : 1"],["Dealer qualifies","Queen high"],["Cactus: Straight Flush","40 : 1"],["Cactus: Three of a Kind","30 : 1"],["Cactus: Straight","6 : 1"],["Cactus: Flush","3 : 1"],["Cactus: Pair","1 : 1"]];function ud(){const i=L("paytable").querySelector(".sheet");if(!i)return;let e=document.getElementById("paytable-d3"),t=document.getElementById("paytable-dh"),n=document.getElementById("paytable-ds");const s=[...i.children].filter(r=>r.id!=="paytable-d3"&&r.id!=="paytable-dh"&&r.id!=="paytable-ds"&&r.id!=="paytable-close");if(t&&(t.hidden=!0),n&&(n.hidden=!0),Mt()){for(const r of s)r.hidden=!0;e&&(e.hidden=!0),n||(n=document.createElement("div"),n.id="paytable-ds",i.insertBefore(n,L("paytable-close"))),n.hidden=!1,n.innerHTML=`<h2>Desert 5-Card Stud</h2><p>Classic 5-card stud against the dealer. Post an Ante, plus the optional Saguaro Bonus side bet. You get 5 cards face up; the dealer gets 5 cards, 4 face down and 1 face up. Then RAISE 2× (post a Raise of twice the Ante) or FOLD.</p><table><tr><td>Raise 2×</td><td>Dealer's 4 hidden cards flip · showdown</td></tr><tr><td>Fold</td><td>Ante loses · Saguaro Bonus still pays on a Flush or better</td></tr><tr><td>You beat a qualifying dealer</td><td>Ante 1:1 · Raise per paytable</td></tr><tr><td>Tie</td><td>Ante &amp; Raise push</td></tr><tr><td>Qualifying dealer beats you</td><td>Ante &amp; Raise lose</td></tr><tr><td>Dealer does not qualify (worse than Ace-King high)</td><td>Ante 1:1 · Raise push</td></tr><tr><td>Dealer qualifies</td><td>Ace-King high or better</td></tr></table><h3 class="sbpt">Raise paytable (when you beat a qualifying dealer)</h3><table><tr><td>Royal Flush</td><td>100 : 1</td></tr><tr><td>Straight Flush</td><td>50 : 1</td></tr><tr><td>Four of a Kind</td><td>20 : 1</td></tr><tr><td>Full House</td><td>7 : 1</td></tr><tr><td>Flush</td><td>5 : 1</td></tr><tr><td>Straight</td><td>4 : 1</td></tr><tr><td>Three of a Kind</td><td>3 : 1</td></tr><tr><td>Two Pair</td><td>2 : 1</td></tr><tr><td>One Pair or High Card</td><td>1 : 1</td></tr></table><h3 class="sbpt">Saguaro Bonus</h3><p>Optional side bet on your 5 cards. Pays on a Flush or better, win or lose, and even if you fold.</p><table><tr><td>Royal Flush</td><td>500 : 1</td></tr><tr><td>Straight Flush</td><td>100 : 1</td></tr><tr><td>Four of a Kind</td><td>50 : 1</td></tr><tr><td>Full House</td><td>25 : 1</td></tr><tr><td>Flush</td><td>10 : 1</td></tr></table><p>Standard 5-card ranking. A-2-3-4-5 is the lowest straight.</p>`;return}if(yt()){for(const r of s)r.hidden=!0;e&&(e.hidden=!0),t||(t=document.createElement("div"),t.id="paytable-dh",i.insertBefore(t,L("paytable-close"))),t.hidden=!1,t.innerHTML=`<h2>Desert Hold'em</h2><p>Heads-up Hold'em against the dealer. Post equal Ante and Blind bets, plus the optional Mesa Trips side bet. You get 2 cards face up, the dealer 2 face down, and 5 community cards go in the middle.</p><table><tr><td>Preflop (no community cards)</td><td>Bet 4× · Bet 3× · Check</td></tr><tr><td>Flop (3 community cards)</td><td>Bet 2× · Check</td></tr><tr><td>River (all 5 community cards)</td><td>Bet 1× · Fold</td></tr><tr><td>You beat the dealer</td><td>Play 1:1 · Ante 1:1 · Blind per paytable</td></tr><tr><td>Tie</td><td>Ante, Blind &amp; Play push</td></tr><tr><td>Dealer beats you</td><td>Ante, Blind &amp; Play lose</td></tr><tr><td>Dealer does not qualify (no pair)</td><td>Ante push · Play &amp; Blind still settle</td></tr><tr><td>Fold on the river</td><td>Ante &amp; Blind lose · Mesa Trips still pays</td></tr></table><h3 class="sbpt">Blind paytable (when you win)</h3><table><tr><td>Royal Flush</td><td>500 : 1</td></tr><tr><td>Straight Flush</td><td>50 : 1</td></tr><tr><td>Four of a Kind</td><td>10 : 1</td></tr><tr><td>Full House</td><td>3 : 1</td></tr><tr><td>Flush</td><td>3 : 2</td></tr><tr><td>Straight</td><td>1 : 1</td></tr><tr><td>Three of a Kind or less</td><td>Push</td></tr></table><h3 class="sbpt">Mesa Trips</h3><p>Optional side bet on your best 5-card hand. Pays on Three of a Kind or better, win or lose, and even if you fold.</p><table><tr><td>Royal Flush</td><td>50 : 1</td></tr><tr><td>Straight Flush</td><td>40 : 1</td></tr><tr><td>Four of a Kind</td><td>30 : 1</td></tr><tr><td>Full House</td><td>8 : 1</td></tr><tr><td>Flush</td><td>6 : 1</td></tr><tr><td>Straight</td><td>5 : 1</td></tr><tr><td>Three of a Kind</td><td>3 : 1</td></tr></table><p>Best 5 of 7 cards. A-2-3-4-5 is the lowest straight. The Play bet is a multiple of the Ante.</p>`;return}if(!bt()){e&&(e.hidden=!0);for(const r of s)r.hidden=!1;return}for(const r of s)r.hidden=!0;e||(e=document.createElement("div"),e.id="paytable-d3",i.insertBefore(e,L("paytable-close"))),e.hidden=!1,e.innerHTML='<h2>Desert 3-Card</h2><p>Post an Ante, then PLAY (match the Ante) or FOLD. Dealer qualifies with Queen-high or better.</p><table><tr><td>Player beats dealer</td><td>Ante 1:1 · Play 1:1</td></tr><tr><td>Tie</td><td>Ante push · Play push</td></tr><tr><td>Dealer beats player</td><td>Ante &amp; Play lose</td></tr><tr><td>Dealer does not qualify</td><td>Ante 1:1 · Play push</td></tr><tr><td>Ante bonus · Straight Flush</td><td>5 : 1</td></tr><tr><td>Ante bonus · Three of a Kind</td><td>4 : 1</td></tr><tr><td>Ante bonus · Straight</td><td>1 : 1</td></tr></table><h3 class="sbpt">Cactus Pair</h3><p>Optional side bet on your 3 cards. Pays on a Pair or better when you PLAY. Folding forfeits the Ante and Cactus Pair.</p><table><tr><td>Straight Flush</td><td>40 : 1</td></tr><tr><td>Three of a Kind</td><td>30 : 1</td></tr><tr><td>Straight</td><td>6 : 1</td></tr><tr><td>Flush</td><td>3 : 1</td></tr><tr><td>Pair</td><td>1 : 1</td></tr></table><p>3-card ranking: Straight Flush, Three of a Kind, Straight, Flush, Pair, High Card. A-2-3 is a straight, and a straight beats a flush.</p>'}const sm="mnp-coach-mode-v1",rm="mnp-trainer-stats-v1",am="mnp-pro-preview-v1",dd="mnp-turbo-v1",om="mnp-start-bankroll-v1",hd=[1e3,2500,5e3];let nc=!0,rt="off",zn=!1,ct=Yn,_n=td(),hn=null;const Qs=i=>{try{return localStorage.getItem(i)}catch{return null}},ps=(i,e)=>{try{localStorage.setItem(i,e)}catch{}};{Qs(am)==="0"&&(nc=!1);const e=Qs(sm);(e==="learn"||e==="quiz")&&(rt=e),zn=Qs(dd)==="1";const t=Number(Qs(om));hd.includes(t)&&(ct=t);try{const n=JSON.parse(Qs(rm)??"null");n&&typeof n.graded=="number"&&Array.isArray(n.log)&&(_n={...td(),...n})}catch{}}const $a=Lp();let Dl=!1;const Nn=()=>$a?Dl:nc,Xt=()=>Nn()&&rt!=="off";function oo(){ps(rm,JSON.stringify(_n))}function sE(i){return R.spots.filter(e=>e.spot!==i).flatMap(e=>e.cards)}let jo=null;function ic(){const i=R.current;if(!i||q)return null;const e=R.phase==="decision2";if(e&&!R.revealed[0])return null;const t=sE(i.spot),n=R.phase+"|"+i.cards.map(Hn).join("")+"|"+(e?Hn(R.community[0]):"")+"|"+t.map(Hn).join("")+"|"+R.unit;if(jo&&jo.sig===n)return jo.ev;const s=e?_T(i.cards,R.community[0],t,R.unit):pT(i.cards,t,R.unit);return jo={sig:n,ev:s},s}const lm=(i,e)=>e==="hold"?"HOLD BET":"PULL BET "+i;function cm(i){const e="Coach: "+lm(i.bet,i.optimal),t=i.tie?" (break-even)":i.optimal==="hold"?" (+"+cs(i.edgeDollars)+" EV)":" (saves "+cs(i.edgeDollars)+" EV)";return e+t+" · "+i.reason}function um(i){return i.grade==="optimal"?"✓ Optimal"+(i.tie?" · break-even, either choice":" · "+lm(i.bet,i.choice)):"✗ Mistake · optimal was "+(i.optimal==="hold"?"HOLD":"PULL BET "+i.bet)+" · −"+cs(i.evLostDollars)+" EV"}function rE(i){if(!Xt()||rt!=="quiz")return;const e=R.current,t=ic();if(!e||!t)return;const n=R.phase==="decision2",s=e.cards.map(Hn).join(" ")+(n?" + "+Hn(R.community[0]):"");hn=vT(t,i?"pull":"hold",{spot:e.spot,cards:s,unit:R.unit}),Yl(_n,hn),oo()}function aE(){const i=L("coach"),e=L("pull"),t=L("ride");e.classList.remove("coach-hint"),t.classList.remove("coach-hint");const n=(R.phase==="decision1"||R.phase==="decision2")&&!q;let s="",r="";if(Xt()&&rt==="learn"&&n){const a=ic();a&&(s=cm(a),r=a.tie?"tie":"",(a.optimal==="hold"?t:e).classList.add("coach-hint"))}else Xt()&&rt==="quiz"&&(hn&&(n||R.phase==="showdown"||q)?(s=um(hn),r="quiz "+(hn.grade==="optimal"?"good":"bad")):n&&(s="Quiz: hold or pull? the grade shows after you choose",r="quiz"));i.hidden=!s,i.textContent!==s&&(i.textContent=s),i.className="coachbar"+(r?" "+r:""),i.dataset.coach=rt}function oE(){if(!Xt()||!Ri())return"";const i=(R.phase==="decision1"||R.phase==="decision2")&&!q;if(rt==="learn"&&i){const e=ic();return e?cm(e).toUpperCase():""}if(rt==="quiz"){if(hn&&(i||R.phase==="showdown"))return("QUIZ "+um(hn)).toUpperCase();if(i)return"QUIZ: HOLD OR PULL? GRADE SHOWS AFTER YOU CHOOSE"}return""}let Oi=null,el=null;function sc(){if(!bt()||ee.phase!=="decision"||q||ee.player.length!==3)return null;const i=ee.player.map(Hn).join("")+"|"+ee.ante;if(el&&el.sig===i)return el.ev;const e=vM(ee.player,[],ee.ante);return el={sig:i,ev:e},e}function lE(i){if(!Xt()||rt!=="quiz")return;const e=sc();if(!e)return;const t=i?"fold":"play",n=e.tie||t===e.optimal,s=n?0:e.edgeUnits;Oi={t:new Date().toISOString(),spot:"center",bet:1,cards:ee.player.map(Hn).join(" "),choice:t,optimal:e.optimal,tie:e.tie,grade:n?"optimal":"mistake",evLostUnits:s,evLostDollars:s*ee.ante,holdEV:e.playEV,unit:ee.ante,reason:"Desert 3-Card · "+e.reason},hn=Oi,Yl(_n,Oi),oo()}function dm(i){const e="Coach: "+i.optimal.toUpperCase(),t=i.tie?" (break-even)":" ("+(i.optimal==="play"?"+":"saves ")+cs(i.edgeDollars)+" EV)";return e+t+" · "+i.reason}function hm(i){return i.grade==="optimal"?"✓ Optimal"+(i.tie?" · break-even, either choice":" · "+i.choice.toUpperCase()):"✗ Mistake · optimal was "+i.optimal.toUpperCase()+" · −"+cs(i.evLostDollars)+" EV"}const cE={S:"♠",H:"♥",D:"♦",C:"♣"};function Si(i,e=!1){if(!i)return'<div class="pc back" data-card="back" aria-label="face-down card"></div>';const t=i.slice(-1),n=i.slice(0,-1);return'<div class="pc'+(t==="H"||t==="D"?" red":"")+(e?" win":"")+'" data-card="'+i+'"><b>'+n+"</b><i>"+cE[t]+"</i></div>"}let di="";function uE(){const i=L("tray"),e=R.phase,t=!q&&R.spots.length>0&&(e==="decision1"||e==="decision2"||e==="showdown");if(i.hidden=!t,!t){di="",Bs();return}const n=R.community.map((a,o)=>R.revealed[o]?hi(a):null);let s="";if(e==="showdown"){s='<div class="traybox show"><div class="srow comm"><span class="sname">SHARED</span><div class="grp">'+n.map(a=>Si(a)).join("")+"</div></div>";for(const a of R.spots){const o=a.result,l=!!(o&&o.hand.odds>0),c=new Set(l&&o?o.hand.winning:[]),u=a.cards.map((h,f)=>Si(hi(h),c.has(f))).join(""),d=l&&o?o.hand.name+" +"+Q(o.returned):"No win";s+='<div class="srow" data-spot="'+a.spot+'"><span class="sname">'+a.spot.toUpperCase()+'</span><div class="grp">'+u+'</div><span class="badge '+(l?"win":"lose")+'">'+d+"</span></div>"}s+=Ef()+"</div>"}else{const a=R.current??R.spots[0],o=R.spots.indexOf(a),l=R.spots.length>1?a.spot.toUpperCase()+"<small>HAND "+(o+1)+"/"+R.spots.length+"</small>":"YOUR<small>CARDS</small>";s='<div class="traybox"><div class="tlabel" data-spot="'+a.spot+'">'+l+'</div><div class="grp">'+a.cards.map(c=>Si(hi(c))).join("")+'</div><div class="div"></div><div class="col"><div class="grp">'+n.map(c=>Si(c)).join("")+'</div><div class="clbl">SHARED</div></div>'+Ef()+"</div>"}const r=e+s;r!==di&&(di=r,i.innerHTML=s),i.classList.toggle("show",e==="showdown"),Bs()}const dE=i=>i.replace("Straight Flush","Str. Flush").replace("Three of a Kind","Trips").replace("Four of a Kind","Quads").replace("Suited Connectors","Suited Conn.").replace("All Court / Ace Cards","All Court/Ace").replace("All Same Suit","Same Suit").replace(/^All 3 win, (\d) Two Pair\+$/,"all 3 win, $1 strong").replace("All 3 hands win","all 3 win");function hE(){const i=R.sideResults.filter(n=>n.when==="deal"),e=i.reduce((n,s)=>n+s.returned,0),t=i.filter(n=>n.odds>0).map(n=>(n.spot?n.spot.toUpperCase()+" ":"")+n.hit.toUpperCase()+" "+n.odds+":1");return t.length?"DESERT TRIO: "+t.join(" · ")+"  ·  PAID +"+Q(e):"DESERT TRIO: NO WIN"}function Ef(){const i=R.sideResults.filter(e=>R.phase==="showdown"||e.when==="deal");return i.length?'<div class="sbread" data-side-results="'+i.length+'">'+i.map(e=>{const t=e.odds>0,n=e.name+(e.spot&&R.spots.length>2?" "+e.spot[0].toUpperCase():e.spot?" "+e.spot:""),s=t?n+" · "+dE(e.hit)+" "+e.odds+":1 +"+Q(e.returned):n+" · no win";return'<span class="sbb '+(t?"win":"lose")+'" data-side="'+e.id+'">'+s+"</span>"}).join("")+"</div>":""}function Bs(){const i=L("bottom").getBoundingClientRect();document.documentElement.style.setProperty("--tray-bottom",Math.round(innerHeight-i.top+6)+"px")}function hi(i){return un(i.rank)+i.suit}const js=L("banner");function fE(){const i=ee.phase,e=i==="betting",t=i==="decision",n=i==="showdown",s=ee.needsRebuy,r=Ri();R.bankroll=ee.bankroll,L("bankroll").textContent=Q(ee.bankroll);const a=t?ee.ante+ee.cactus:n&&!ee.folded?ee.ante+ee.play+ee.cactus:0;L("stake").textContent=Q(a),pE(e&&!s);let o=ee.message;q&&t&&(o="dealing…"),q&&n&&(o="dealer flips…"),L("status").textContent=o;for(const p of document.querySelectorAll("#chips .chip")){const x=Number(p.dataset.unit);p.classList.toggle("sel",x===ee.unit),p.disabled=!e||q}const l=L("deal");l.hidden=!e||s,l.textContent="deal "+Q(ee.postedCost),l.disabled=q||!ee.canDeal;const c=L("pull"),u=L("ride");c.hidden=!t,u.hidden=!t,c.disabled=q,u.disabled=q||!ee.canPlay,c.textContent="fold",u.textContent="play "+Q(ee.ante);const d=L("next"),h=L("rebuy");d.hidden=!n||s||q,h.hidden=!(s&&!q),L("mute").textContent=me.muted?"sfx off":"sfx on",L("reset-settings").disabled=!Gn();const f=Q(ct);L("reset").textContent!=="reset "+f&&(L("reset").textContent="reset "+f,L("reset-settings").textContent="reset chips ("+f+")",L("rebuy").textContent="rebuy "+f),L("reset").disabled=!Gn(),Gs(),L("hands").hidden=!0;for(const p of pi)switch(p.action){case"unit5":case"unit25":case"unit100":{const x=Number(p.action.slice(4));Le(p,"$"+x,!0,e&&!q,x===ee.unit);break}case"mute":Le(p,me.muted?"SFX OFF":"SFX",!0,!0);break;case"music":Le(p,Je.enabled?"MUSIC ON":"MUSIC",!0,!0,Je.enabled);break;case"musicNext":Le(p,"NEXT ♫",!0,!0);break;case"tableDown":Le(p,"TABLE − "+Hi[Ct],ze.xr.isPresenting,Ct>0);break;case"tableUp":Le(p,"TABLE + "+Hi[Ct],ze.xr.isPresenting,Ct<ar.length-1);break;case"reset":Le(p,"RESET "+(ct>=1e3?"$"+ct/1e3+"K":Q(ct)),ze.xr.isPresenting,Gn());break;case"hands1":case"hands2":case"hands3":Le(p,p.action.slice(5)+"H",!1);break;case"deal":Le(p,"DEAL "+Q(ee.postedCost),e&&!s,ee.canDeal);break;case"pull":Le(p,"FOLD",t,!q);break;case"ride":Le(p,"PLAY "+Q(ee.ante),t,!q&&ee.canPlay);break;case"next":Le(p,"NEXT HAND",n&&!s&&!q);break;case"rebuy":Le(p,"REBUY "+Q(ct),s&&!q);break;case"vrSettings":Le(p,"SETTINGS",r,!0,Wt&&Dn==="settings");break;case"vrSideBets":Le(p,"CACTUS",r,e&&!q,ee.cactusOn);break;case"vrCoach":Le(p,"COACH "+(Nn()?rt.toUpperCase():"OFF"),r,!0,Xt());break;default:String(p.action).startsWith("side:")&&Le(p,p.label,!1)}Wt&&!r&&Wi(),Yt.visible=Wt&&r,Vi();let m="DESERT 3-CARD · POST ANTE, THEN DEAL",v="ante "+Q(ee.unit)+(ee.cactusOn?"  ·  cactus pair "+Q(ee.unit):"")+"  ·  bankroll "+Q(ee.bankroll),g=null;if(t&&!q&&(m="YOUR 3 CARDS: PLAY OR FOLD",v=Us(ee.player).name+"  ·  ante "+Q(ee.ante)+(ee.cactus?"  ·  cactus "+Q(ee.cactus):"")),n&&!q&&ee.result){m=ee.result.text.toUpperCase(),g=ee.folded?null:ee.result.playerHand.name;const p=ee.roundNet;v="net "+(p>=0?"+":"−")+Q(Math.abs(p))+"  ·  bankroll "+Q(ee.bankroll)}s&&e?(m="OUT OF CHIPS",v="press rebuy"):e&&!ee.canDeal&&(m="NOT ENOUGH CHIPS FOR ANTE + PLAY",v="lower the ante or reset chips"),no.draw(m,v,g,"DESERT 3-CARD  ·  ANTE / PLAY VS DEALER",iE),mc(gE()),mE(),js.hidden=!0,_E(),na()}let sr="";function pE(i){const e=L("sidebets");if(e.hidden=!i,!i){sr="",as="",e.innerHTML="";return}const t="cactus:"+(ee.cactusOn?1:0)+":"+ee.unit+":"+(q?1:0);if(t===sr)return;sr=t,as="",e.innerHTML="";const n=document.createElement("button");n.className="sbpill"+(ee.cactusOn?" on":""),n.dataset.side="cactusPair",n.disabled=q,n.setAttribute("aria-label","Cactus Pair side bet "+(ee.cactusOn?Q(ee.unit):"off")),n.innerHTML='<span class="sn"></span><span class="sv"></span>',n.querySelector(".sn").textContent="Cactus Pair",n.querySelector(".sv").textContent=ee.cactusOn?Q(ee.unit):"off",n.addEventListener("click",()=>{me.unlock(),im()}),e.appendChild(n)}function mE(){const i=L("coach"),e=L("pull"),t=L("ride");e.classList.remove("coach-hint"),t.classList.remove("coach-hint");const n=ee.phase==="decision"&&!q;let s="",r="";if(Xt()&&rt==="learn"&&n){const a=sc();a&&(s=dm(a),r=a.tie?"tie":"",(a.optimal==="play"?t:e).classList.add("coach-hint"))}else Xt()&&rt==="quiz"&&(Oi&&(n||ee.phase==="showdown"||q)?(s=hm(Oi),r="quiz "+(Oi.grade==="optimal"?"good":"bad")):n&&(s="Quiz: play or fold? the grade shows after you choose",r="quiz"));i.hidden=!s,i.textContent!==s&&(i.textContent=s),i.className="coachbar"+(r?" "+r:""),i.dataset.coach=rt}function gE(){if(!Xt()||!Ri())return"";const i=ee.phase==="decision"&&!q;if(rt==="learn"&&i){const e=sc();return e?dm(e).toUpperCase():""}if(rt==="quiz"){if(Oi&&(i||ee.phase==="showdown"))return("QUIZ "+hm(Oi)).toUpperCase();if(i)return"QUIZ: PLAY OR FOLD? GRADE SHOWS AFTER YOU CHOOSE"}return""}function _E(){const i=L("tray"),e=ee.phase,t=!q&&ee.player.length===3&&(e==="decision"||e==="showdown");if(i.hidden=!t,!t){di="",Bs();return}const n=e==="showdown",s=ee.dealer.map(l=>Si(n?hi(l):null)).join(""),r=ee.player.map(l=>Si(hi(l))).join("");let a='<div class="traybox'+(e==="showdown"?" show":"")+'"><div class="tlabel">YOU<small>'+(ee.player.length===3?Us(ee.player).name.toUpperCase():"")+'</small></div><div class="grp">'+r+'</div><div class="div"></div><div class="col"><div class="grp">'+s+'</div><div class="clbl">DEALER</div></div>';if(e==="showdown"&&ee.result){const l=ee.roundNet>0;a+='<span class="badge '+(l?"win":"lose")+'">'+(ee.folded?"Folded":ee.result.playerHand.name)+"</span>"}a+="</div>";const o="d3"+e+a;o!==di&&(di=o,i.innerHTML=a),i.classList.toggle("show",e==="showdown"),Bs()}let Tu="betting";function xE(i){return i==="preflop"?{ride:"BET 4×"}:i==="flop"?{ride:"BET 2×"}:{ride:"BET 1×"}}function Eu(){for(const i of pi)i.action==="bet3"&&(i.mesh.visible=!1)}const fd=[new zt,new zt,new zt],fm=[-.052,.052].map(i=>({x:i,z:.15})),pm=[-.052,.052].map(i=>({x:i,z:-.27})),mm=[-.2,-.1,0,.1,.2].map(i=>({x:i,z:-.035})),gm=[{x:-.285,z:.345,label:"A",caption:"ANTE",captionAbove:!0,captionDx:-.045},{x:-.095,z:.345,label:"B",caption:"BLIND",captionAbove:!0,captionDx:-.03},{x:.095,z:.345,label:"P",caption:"PLAY",captionAbove:!0,captionDx:.03},{x:.285,z:.345,label:"T",caption:"TRIPS",captionAbove:!0,captionDx:.045}],Il=i=>i<2?pr[i]:fd[i-2];function vE(){const i=[];for(const t of[...fm,...pm,...mm])i.push({x:t.x,z:t.z,w:us+.012,h:ds+.012});const e=gs.material;e.map?.dispose(),e.map=Kl(gm,i),e.needsUpdate=!0}function pd(){for(const i of fd)i.root.visible=!1,i.lift=0}function SE(){const i=new Xe,e=new Zn,t=new D(1,1,1),n=new D,s=new Oe;let r=0;const a=V.unit===5?2:V.unit===25?3:4,o=V.phase!=="betting",l=V.phase==="showdown",c=[o&&V.ante>0,o&&V.blind>0,l&&!V.folded&&V.play>0,o&&V.trips>0],u=[V.ante||V.unit,V.blind||V.unit,V.play,V.trips||V.unit];for(let d=0;d<9;d++)Fs[d].visible=!1;for(let d=0;d<4;d++){if(!c[d])continue;const h=gm[d];for(let m=0;m<a;m++){const v=lt+.0018+m*.0036;i.compose(n.set(h.x,v,h.z),e,t),St.setMatrixAt(r,i),St.setColorAt(r,s.setHex(Jl[V.unit]??2068302)),i.compose(n.set(h.x,v+6e-4,h.z),e,t),In.setMatrixAt(r,i),r++}const f=Fs[d];f.visible=!0,f.scale.set(.06,.03,1),f.position.set(h.x,lt+.03+a*.0036,h.z+.062),Ql(f,Q(u[d]))}St.count=r,In.count=r,St.instanceMatrix.needsUpdate=!0,In.instanceMatrix.needsUpdate=!0,St.instanceColor&&(St.instanceColor.needsUpdate=!0)}function bE(){if(!q){if(V.phase==="showdown"&&V.nextHand(),!V.deal()){Ce();return}R.bankroll=V.bankroll,me.chip(),q=!0,hn=null,Bi=null,dn(),vn(),pd(),yi(R.handCount),V.player.forEach((i,e)=>ir(_s.center[e],i,{...fm[e],rot:0,scale:1},!0,e*.1)),V.dealer.forEach((i,e)=>ir(zi[e],i,{...pm[e],rot:0,scale:1},!1,(2+e)*.1)),V.board.forEach((i,e)=>ir(Il(e),i,{...mm[e],rot:0,scale:1},!1,(4+e)*.1)),ui(.01,()=>{},9*.1+.75,()=>{q=!1,Ce()}),Ce()}}function _m(i,e){const t=i.filter(n=>!n.faceUp);if(!t.length){e();return}q=!0,t.forEach((n,s)=>{ui(.42,r=>{n.flip.rotation.z=Math.PI*(1-Os(r)),n.root.position.y=lt+.002+kn+Math.sin(r*Math.PI)*.05},s*.1,()=>{n.faceUp=!0,n.root.position.y=lt+.002+kn,s===t.length-1&&(me.flip(),e())})})}function yE(){if(q=!1,V.phase==="showdown"){const i=V.roundNet;i>0?me.win((V.result?.blindOdds??0)>=10||(V.result?.tripsOdds??0)>=30):!V.folded&&i<0&&me.lose()}Ce()}function xm(i){if(q||!V.deciding)return;if(performance.now()<Ya){ao++;return}const e=V.phase;let t,n=!1;const s=V.revealed;if(i==="pass")t=e==="river"?"fold":"check",wf(t),n=e==="river"?V.fold():V.check();else{const a=i==="bet3"?3:e==="preflop"?4:e==="flop"?2:1;if(t="bet"+a,!V.canBet(a)){Ce();return}wf(t),n=V.bet(a)}if(!n)return;R.bankroll=V.bankroll,i==="pass"?me.pull():me.chip(),dn(),Ce();const r=[];for(let a=s;a<V.revealed;a++)r.push(Il(a));V.phase==="showdown"&&!V.folded&&r.push(zi[0],zi[1]),_m(r,yE)}function ME(){q||V.phase!=="showdown"||(V.nextHand(),vn(),pd(),me.click(),Ce())}function vm(){!yt()||q||V.toggleTrips()&&(me.chip(),Ce())}let Bi=null,tl=null;function rc(){if(!yt()||!V.deciding||q||V.player.length!==2)return null;const i=V.phase,e=i+"|"+V.player.map(Hn).join("")+"|"+V.board.slice(0,V.revealed).map(Hn).join("")+"|"+V.ante;if(tl&&tl.sig===e)return tl.ev;const t=UM(i,V.player,V.board.slice(0,V.revealed),V.ante);return tl={sig:e,ev:t},t}function wf(i){if(!Xt()||rt!=="quiz")return;const e=rc();if(!e)return;const t=e.tie||i===e.optimal;let n=0;t||(n=e.street==="river"?e.edgeUnits:i==="bet3"&&e.optimal==="bet4"?.5:1);const s=[...V.player,...V.board.slice(0,V.revealed)].map(Hn).join(" ");Bi={t:new Date().toISOString(),spot:"center",bet:e.street==="preflop"?1:2,cards:s,choice:i,optimal:e.optimal,tie:e.tie,grade:t?"optimal":"mistake",evLostUnits:n,evLostDollars:n*V.ante,holdEV:e.betEV??0,unit:V.ante,reason:"Desert Hold'em "+e.street+" · "+e.reason},hn=Bi,Yl(_n,Bi),oo()}const wu=i=>FM(i);function Sm(i){let e="";return i.street==="river"&&i.betEV!==null&&(e=i.tie?" (break-even)":" ("+(i.optimal==="bet1"?"+":"saves ")+cs(i.edgeDollars)+" EV)"),"Coach: "+wu(i.optimal)+e+" · "+i.reason}function bm(i){return i.grade==="optimal"?"✓ Optimal"+(i.tie?" · break-even, either choice":" · "+wu(i.choice)):"✗ Mistake · optimal was "+wu(i.optimal)+(i.evLostDollars>0?" · −"+cs(i.evLostDollars)+" EV":"")}function TE(i){return i.optimal==="bet3"?"bet3":i.optimal==="check"||i.optimal==="fold"?"pull":"ride"}function EE(){const i=L("coach"),e=L("pull"),t=L("ride"),n=L("bet3");e.classList.remove("coach-hint"),t.classList.remove("coach-hint"),n.classList.remove("coach-hint");const s=V.deciding&&!q;let r="",a="";if(Xt()&&rt==="learn"&&s){const o=rc();o&&(r=Sm(o),a=o.tie?"tie":"",L(TE(o)).classList.add("coach-hint"))}else Xt()&&rt==="quiz"&&(Bi&&(s||V.phase==="showdown"||q)?(r=bm(Bi),a="quiz "+(Bi.grade==="optimal"?"good":"bad")):s&&(r="Quiz: choose your play, the grade shows after you choose",a="quiz"));i.hidden=!r,i.textContent!==r&&(i.textContent=r),i.className="coachbar"+(a?" "+a:""),i.dataset.coach=rt}function wE(){if(!Xt()||!Ri())return"";const i=V.deciding&&!q;if(rt==="learn"&&i){const e=rc();return e?Sm(e).toUpperCase():""}if(rt==="quiz"){if(Bi&&(i||V.phase==="showdown"))return("QUIZ "+bm(Bi)).toUpperCase();if(i)return"QUIZ: CHOOSE YOUR PLAY, GRADE SHOWS AFTER YOU CHOOSE"}return""}function AE(){const i=L("tray"),e=V.phase,t=!q&&V.player.length===2&&e!=="betting";if(i.hidden=!t,!t){di="",Bs();return}const n=e==="showdown",s=n&&!V.folded,r=V.dealer.map(d=>Si(s?hi(d):null)).join(""),a=V.board.map((d,h)=>Si(h<V.revealed?hi(d):null)).join(""),o=V.player.map(d=>Si(hi(d))).join(""),l=n?ls([...V.player,...V.board]).name.toUpperCase():"";let c='<div class="traybox dh'+(n?" show":"")+'"><div class="srow comm"><span class="sname">DEALER</span><div class="grp">'+r+'</div></div><div class="srow comm"><span class="sname">BOARD</span><div class="grp">'+a+'</div></div><div class="srow"><span class="sname">YOU</span><div class="grp">'+o+"</div>"+(n&&V.result?'<span class="badge '+(V.roundNet>0?"win":"lose")+'">'+(V.folded?"Folded":l)+"</span>":"")+"</div></div>";c=c.replace("traybox dh","traybox dh show");const u="dh"+e+c;u!==di&&(di=u,i.innerHTML=c),i.classList.toggle("show",!0),Bs()}let Da="";function RE(i){const e=L("sidebets");if(e.hidden=!i,!i){Da="",sr="",as="",e.innerHTML="";return}const t="trips:"+(V.tripsOn?1:0)+":"+V.unit+":"+(q?1:0);if(t===Da)return;Da=t,sr="",as="",e.innerHTML="";const n=document.createElement("button");n.className="sbpill"+(V.tripsOn?" on":""),n.dataset.side="mesaTrips",n.disabled=q,n.setAttribute("aria-label","Mesa Trips side bet "+(V.tripsOn?Q(V.unit):"off")),n.innerHTML='<span class="sn"></span><span class="sv"></span>',n.querySelector(".sn").textContent="Mesa Trips",n.querySelector(".sv").textContent=V.tripsOn?Q(V.unit):"off",n.addEventListener("click",()=>{me.unlock(),vm()}),e.appendChild(n)}function CE(){return V.phase==="preflop"?{ride:"BET 4× "+Q(V.ante*4),bet3:!0,pull:"CHECK"}:V.phase==="flop"?{ride:"BET 2× "+Q(V.ante*2),bet3:!1,pull:"CHECK"}:{ride:"BET 1× "+Q(V.ante),bet3:!1,pull:"FOLD"}}function LE(){const i=V.phase,e=i==="betting",t=V.deciding,n=i==="showdown",s=V.needsRebuy,r=Ri();R.bankroll=V.bankroll,L("bankroll").textContent=Q(V.bankroll),L("stake").textContent=Q(e?0:V.inPlay),RE(e&&!s);let a=V.message;q&&i!=="betting"&&i!=="showdown"&&V.revealed===0&&V.player.length===2&&!Il(0).root.visible&&(a="dealing…"),q&&n&&(a="cards flip…"),q&&t&&Il(0).root.visible&&(a="cards flip…"),L("status").textContent=a;for(const x of document.querySelectorAll("#chips .chip")){const E=Number(x.dataset.unit);x.classList.toggle("sel",E===V.unit),x.disabled=!e||q}const o=L("deal");o.hidden=!e||s,o.textContent="deal "+Q(V.postedCost),o.disabled=q||!V.canDeal;const l=L("pull"),c=L("ride"),u=L("bet3"),d=CE();l.hidden=!t,c.hidden=!t,u.hidden=!(t&&d.bet3),l.disabled=q,c.disabled=q,u.disabled=q,l.textContent=d.pull.toLowerCase(),c.textContent=d.ride.toLowerCase().replace("×","×"),u.textContent="bet 3× "+Q(V.ante*3);const h=L("next"),f=L("rebuy");h.hidden=!n||s||q,f.hidden=!(s&&!q),L("mute").textContent=me.muted?"sfx off":"sfx on",L("reset-settings").disabled=!Gn();const m=Q(ct);L("reset").textContent!=="reset "+m&&(L("reset").textContent="reset "+m,L("reset-settings").textContent="reset chips ("+m+")",L("rebuy").textContent="rebuy "+m),L("reset").disabled=!Gn(),Gs(),L("hands").hidden=!0;for(const x of pi)switch(x.action){case"unit5":case"unit25":case"unit100":{const E=Number(x.action.slice(4));Le(x,"$"+E,!0,e&&!q,E===V.unit);break}case"mute":Le(x,me.muted?"SFX OFF":"SFX",!0,!0);break;case"music":Le(x,Je.enabled?"MUSIC ON":"MUSIC",!0,!0,Je.enabled);break;case"musicNext":Le(x,"NEXT ♫",!0,!0);break;case"tableDown":Le(x,"TABLE − "+Hi[Ct],ze.xr.isPresenting,Ct>0);break;case"tableUp":Le(x,"TABLE + "+Hi[Ct],ze.xr.isPresenting,Ct<ar.length-1);break;case"reset":Le(x,"RESET "+(ct>=1e3?"$"+ct/1e3+"K":Q(ct)),ze.xr.isPresenting,Gn());break;case"hands1":case"hands2":case"hands3":Le(x,x.action.slice(5)+"H",!1);break;case"deal":Le(x,"DEAL "+Q(V.postedCost),e&&!s,V.canDeal);break;case"pull":Le(x,d.pull,t,!q);break;case"ride":Le(x,d.ride,t,!q);break;case"bet3":Le(x,"BET 3× "+Q(V.ante*3),t&&d.bet3,!q);break;case"next":Le(x,"NEXT HAND",n&&!s&&!q);break;case"rebuy":Le(x,"REBUY "+Q(ct),s&&!q);break;case"vrSettings":Le(x,"SETTINGS",r,!0,Wt&&Dn==="settings");break;case"vrSideBets":Le(x,"TRIPS",r,e&&!q,V.tripsOn);break;case"vrCoach":Le(x,"COACH "+(Nn()?rt.toUpperCase():"OFF"),r,!0,Xt());break;default:String(x.action).startsWith("side:")&&Le(x,x.label,!1)}for(const x of qn)_d(ur.get(x),x,!1);Wt&&!r&&Wi(),Yt.visible=Wt&&r,Vi();let v="DESERT HOLD'EM · POST ANTE + BLIND, THEN DEAL",g="ante "+Q(V.unit)+" + blind "+Q(V.unit)+(V.tripsOn?"  ·  mesa trips "+Q(V.unit):"")+"  ·  bankroll "+Q(V.bankroll),p=null;if(t&&!q){v=i==="preflop"?"PREFLOP: BET 4×, BET 3× OR CHECK":i==="flop"?"FLOP: BET 2× OR CHECK":"RIVER: BET 1× OR FOLD";const x=V.board.slice(0,V.revealed);g=(x.length>=3?ls([...V.player,...x]).name:V.player[0].rank===V.player[1].rank?"pocket "+un(V.player[0].rank)+un(V.player[1].rank):V.player.map(hi).join(" "))+"  ·  ante + blind "+Q(V.ante+V.blind)+(V.trips?"  ·  mesa trips "+Q(V.trips):"")}if(n&&!q&&V.result){v=V.result.text.toUpperCase(),p=V.folded?null:V.result.playerHand.name;const x=V.roundNet;g="net "+(x>=0?"+":"−")+Q(Math.abs(x))+"  ·  bankroll "+Q(V.bankroll)}s&&e?(v="OUT OF CHIPS",g="press rebuy"):e&&!V.canDeal&&(v="NOT ENOUGH CHIPS FOR ANTE + BLIND + 4× PLAY",g="lower the chip or reset chips"),no.draw(v,g,p,"DESERT HOLD'EM  ·  HEADS-UP VS DEALER",PE),mc(wE()),EE(),js.hidden=!0,AE(),na()}const PE=[["Blind: Royal Flush","500 : 1"],["Blind: Straight Flush","50 : 1"],["Blind: Four of a Kind","10 : 1"],["Blind: Full House","3 : 1"],["Blind: Flush","3 : 2"],["Blind: Straight","1 : 1"],["Dealer qualifies","Pair or better"],["Mesa Trips: Royal Flush","50 : 1"],["Mesa Trips: Straight Flush","40 : 1"],["Mesa Trips: Four of a Kind","30 : 1"]],lo=[new zt,new zt,new zt,new zt],ym=[-.2,-.1,0,.1,.2].map(i=>({x:i,z:.15})),Mm=[-.2,-.1,0,.1,.2].map(i=>({x:i,z:-.15})),Tm=[{x:-.2,z:.345,label:"A",caption:"ANTE",captionAbove:!0,captionDx:-.03},{x:0,z:.345,label:"R",caption:"RAISE",captionAbove:!0,captionDx:0},{x:.2,z:.345,label:"S",caption:"BONUS",captionAbove:!0,captionDx:.03}],DE=i=>i<3?_s.center[i]:lo[i-3],Em=i=>i<3?zi[i]:lo[i-1];function IE(){const i=[];for(const t of[...ym,...Mm])i.push({x:t.x,z:t.z,w:us+.008,h:ds+.012});const e=gs.material;e.map?.dispose(),e.map=Kl(Tm,i),e.needsUpdate=!0}function NE(){for(const i of lo)i.root.visible=!1,i.lift=0}function UE(){const i=new Xe,e=new Zn,t=new D(1,1,1),n=new D,s=new Oe;let r=0;const a=J.unit===5?2:J.unit===25?3:4,o=J.phase!=="betting",l=J.phase==="showdown",c=[o&&J.ante>0&&!(l&&J.folded),l&&!J.folded&&J.raise>0,o&&J.bonus>0],u=[J.ante||J.unit,J.raise,J.bonus||J.unit];for(let d=0;d<9;d++)Fs[d].visible=!1;for(let d=0;d<3;d++){if(!c[d])continue;const h=Tm[d];for(let m=0;m<a;m++){const v=lt+.0018+m*.0036;i.compose(n.set(h.x,v,h.z),e,t),St.setMatrixAt(r,i),St.setColorAt(r,s.setHex(Jl[J.unit]??2068302)),i.compose(n.set(h.x,v+6e-4,h.z),e,t),In.setMatrixAt(r,i),r++}const f=Fs[d];f.visible=!0,f.scale.set(.06,.03,1),f.position.set(h.x,lt+.03+a*.0036,h.z+.062),Ql(f,Q(u[d]))}St.count=r,In.count=r,St.instanceMatrix.needsUpdate=!0,In.instanceMatrix.needsUpdate=!0,St.instanceColor&&(St.instanceColor.needsUpdate=!0)}function FE(){if(!q){if(J.phase==="showdown"&&J.nextHand(),!J.deal()){Ce();return}R.bankroll=J.bankroll,me.chip(),q=!0,hn=null,ki=null,dn(),vn(),yi(R.handCount),J.player.forEach((i,e)=>ir(DE(e),i,{...ym[e],rot:0,scale:1},!0,e*.09)),J.dealer.forEach((i,e)=>ir(Em(e),i,{...Mm[e],rot:0,scale:1},e===4,(5+e)*.09)),ui(.01,()=>{},10*.09+.75,()=>{q=!1,Ce()}),Ce()}}function Af(){if(q=!1,J.phase==="showdown"){const i=J.roundNet;i>0?me.win((J.result?.raiseOdds??0)>=7||(J.result?.bonusOdds??0)>=50):!J.folded&&i<0&&me.lose()}Ce()}function OE(i){if(q||!J.deciding)return;if(performance.now()<Ya){ao++;return}if(!i&&!J.canRaise){Ce();return}if(kE(i?"fold":"raise"),!!(i?J.fold():J.raiseBet())){if(R.bankroll=J.bankroll,i?me.pull():me.chip(),dn(),Ce(),i){Af();return}_m([0,1,2,3].map(Em),Af)}}function BE(){q||J.phase!=="showdown"||(J.nextHand(),vn(),me.click(),Ce())}function wm(){!Mt()||q||J.toggleBonus()&&(me.chip(),Ce())}let ki=null,nl=null;function ac(){if(!Mt()||!J.deciding||q||J.player.length!==5||!J.dealerUp)return null;const i=J.player.map(Hn).join("")+"|"+Hn(J.dealerUp);if(nl&&nl.sig===i)return nl.ev;const e=$M(J.player,J.dealerUp);return nl={sig:i,ev:e},e}function kE(i){if(!Xt()||rt!=="quiz")return;const e=ac();if(!e)return;const t=i===e.optimal,n=t?0:1,s=J.player.map(Hn).join(" ")+(J.dealerUp?" vs "+Hn(J.dealerUp):"");ki={t:new Date().toISOString(),spot:"center",bet:1,cards:s,choice:i,optimal:e.optimal,tie:!1,grade:t?"optimal":"mistake",evLostUnits:n,evLostDollars:n*J.ante,holdEV:0,unit:J.ante,reason:"Desert 5-Card Stud · "+e.reason},hn=ki,Yl(_n,ki),oo()}const Au=i=>ZM(i);function Am(i){return"Coach: "+Au(i.optimal)+" · "+i.reason}function Rm(i){return i.grade==="optimal"?"✓ Optimal · "+Au(i.choice):"✗ Mistake · optimal was "+Au(i.optimal)}function HE(){const i=L("coach"),e=L("pull"),t=L("ride"),n=L("bet3");e.classList.remove("coach-hint"),t.classList.remove("coach-hint"),n.classList.remove("coach-hint");const s=J.deciding&&!q;let r="",a="";if(Xt()&&rt==="learn"&&s){const o=ac();o&&(r=Am(o),L(o.optimal==="raise"?"ride":"pull").classList.add("coach-hint"))}else Xt()&&rt==="quiz"&&(ki&&(s||J.phase==="showdown"||q)?(r=Rm(ki),a="quiz "+(ki.grade==="optimal"?"good":"bad")):s&&(r="Quiz: choose your play, the grade shows after you choose",a="quiz"));i.hidden=!r,i.textContent!==r&&(i.textContent=r),i.className="coachbar"+(a?" "+a:""),i.dataset.coach=rt}function GE(){if(!Xt()||!Ri())return"";const i=J.deciding&&!q;if(rt==="learn"&&i){const e=ac();return e?Am(e).toUpperCase():""}if(rt==="quiz"){if(ki&&(i||J.phase==="showdown"))return("QUIZ "+Rm(ki)).toUpperCase();if(i)return"QUIZ: CHOOSE YOUR PLAY, GRADE SHOWS AFTER YOU CHOOSE"}return""}function zE(){const i=L("tray"),e=J.phase,t=!q&&J.player.length===5&&e!=="betting";if(i.hidden=!t,!t){di="",Bs();return}const n=e==="showdown",s=n&&!J.folded,r=J.dealer.map((u,d)=>Si(s||d===4?hi(u):null)).join(""),a=J.player.map(u=>Si(hi(u))).join(""),o=J.player.length===5?os(J.player).name.toUpperCase():"",l='<div class="traybox dh show"><div class="srow comm"><span class="sname">DEALER</span><div class="grp">'+r+'</div></div><div class="srow"><span class="sname">YOU</span><div class="grp">'+a+'</div><span class="badge '+(n&&J.result&&J.roundNet>0?"win":n?"lose":"")+'">'+(n&&J.folded?"Folded":o)+"</span></div></div>",c="ds"+e+l;c!==di&&(di=c,i.innerHTML=l),i.classList.toggle("show",!0),Bs()}let iu="";function VE(i){const e=L("sidebets");if(e.hidden=!i,!i){iu="",Da="",sr="",as="",e.innerHTML="";return}const t="saguaro:"+(J.bonusOn?1:0)+":"+J.unit+":"+(q?1:0);if(t===iu)return;iu=t,Da="",sr="",as="",e.innerHTML="";const n=document.createElement("button");n.className="sbpill"+(J.bonusOn?" on":""),n.dataset.side="saguaroBonus",n.disabled=q,n.setAttribute("aria-label","Saguaro Bonus side bet "+(J.bonusOn?Q(J.unit):"off")),n.innerHTML='<span class="sn"></span><span class="sv"></span>',n.querySelector(".sn").textContent="Saguaro Bonus",n.querySelector(".sv").textContent=J.bonusOn?Q(J.unit):"off",n.addEventListener("click",()=>{me.unlock(),wm()}),e.appendChild(n)}const WE=[["Raise: Royal Flush","100 : 1"],["Raise: Straight Flush","50 : 1"],["Raise: Four of a Kind","20 : 1"],["Raise: Full House","7 : 1"],["Raise: Flush","5 : 1"],["Raise: Straight","4 : 1"],["Dealer qualifies","Ace-King high"],["Saguaro: Royal Flush","500 : 1"],["Saguaro: Straight Flush","100 : 1"],["Saguaro: Flush","10 : 1"]];function XE(){const i=J.phase,e=i==="betting",t=i==="decision",n=i==="showdown",s=J.needsRebuy,r=Ri();R.bankroll=J.bankroll,L("bankroll").textContent=Q(J.bankroll),L("stake").textContent=Q(e?0:J.folded?J.ante+J.bonus:J.inPlay),VE(e&&!s);let a=J.message;q&&t&&(a="dealing…"),q&&n&&!J.folded&&(a="dealer cards flip…"),L("status").textContent=a;for(const p of document.querySelectorAll("#chips .chip")){const x=Number(p.dataset.unit);p.classList.toggle("sel",x===J.unit),p.disabled=!e||q}const o=L("deal");o.hidden=!e||s,o.textContent="deal "+Q(J.postedCost),o.disabled=q||!J.canDeal;const l=L("pull"),c=L("ride"),u=L("bet3");l.hidden=!t,c.hidden=!t,u.hidden=!0,Eu(),l.disabled=q,c.disabled=q||!J.canRaise,l.textContent="fold",c.textContent="raise 2× "+Q(J.ante*2);const d=L("next"),h=L("rebuy");d.hidden=!n||s||q,h.hidden=!(s&&!q),L("mute").textContent=me.muted?"sfx off":"sfx on",L("reset-settings").disabled=!Gn();const f=Q(ct);L("reset").textContent!=="reset "+f&&(L("reset").textContent="reset "+f,L("reset-settings").textContent="reset chips ("+f+")",L("rebuy").textContent="rebuy "+f),L("reset").disabled=!Gn(),Gs(),L("hands").hidden=!0;for(const p of pi)switch(p.action){case"unit5":case"unit25":case"unit100":{const x=Number(p.action.slice(4));Le(p,"$"+x,!0,e&&!q,x===J.unit);break}case"mute":Le(p,me.muted?"SFX OFF":"SFX",!0,!0);break;case"music":Le(p,Je.enabled?"MUSIC ON":"MUSIC",!0,!0,Je.enabled);break;case"musicNext":Le(p,"NEXT ♫",!0,!0);break;case"tableDown":Le(p,"TABLE − "+Hi[Ct],ze.xr.isPresenting,Ct>0);break;case"tableUp":Le(p,"TABLE + "+Hi[Ct],ze.xr.isPresenting,Ct<ar.length-1);break;case"reset":Le(p,"RESET "+(ct>=1e3?"$"+ct/1e3+"K":Q(ct)),ze.xr.isPresenting,Gn());break;case"hands1":case"hands2":case"hands3":Le(p,p.action.slice(5)+"H",!1);break;case"deal":Le(p,"DEAL "+Q(J.postedCost),e&&!s,J.canDeal);break;case"pull":Le(p,"FOLD",t,!q);break;case"ride":Le(p,"RAISE 2× "+Q(J.ante*2),t,!q&&J.canRaise);break;case"bet3":Le(p,p.label,!1);break;case"next":Le(p,"NEXT HAND",n&&!s&&!q);break;case"rebuy":Le(p,"REBUY "+Q(ct),s&&!q);break;case"vrSettings":Le(p,"SETTINGS",r,!0,Wt&&Dn==="settings");break;case"vrSideBets":Le(p,"BONUS",r,e&&!q,J.bonusOn);break;case"vrCoach":Le(p,"COACH "+(Nn()?rt.toUpperCase():"OFF"),r,!0,Xt());break;default:String(p.action).startsWith("side:")&&Le(p,p.label,!1)}for(const p of qn)_d(ur.get(p),p,!1);Wt&&!r&&Wi(),Yt.visible=Wt&&r,Vi();let m="DESERT 5-CARD STUD · POST ANTE, THEN DEAL",v="ante "+Q(J.unit)+(J.bonusOn?"  ·  saguaro bonus "+Q(J.unit):"")+"  ·  bankroll "+Q(J.bankroll),g=null;if(t&&!q&&(m="RAISE 2× OR FOLD",v=os(J.player).name+"  ·  dealer shows "+(J.dealerUp?hi(J.dealerUp):"")+"  ·  ante "+Q(J.ante)+(J.bonus?"  ·  saguaro "+Q(J.bonus):"")),n&&!q&&J.result){m=J.result.text.toUpperCase(),g=J.folded?null:J.result.playerHand.name;const p=J.roundNet;v="net "+(p>=0?"+":"−")+Q(Math.abs(p))+"  ·  bankroll "+Q(J.bankroll)}s&&e?(m="OUT OF CHIPS",v="press rebuy"):e&&!J.canDeal&&(m="NOT ENOUGH CHIPS FOR ANTE + 2× RAISE",v="lower the chip or reset chips"),no.draw(m,v,g,"DESERT 5-CARD STUD  ·  5 CARDS VS DEALER",WE),mc(GE()),HE(),js.hidden=!0,zE(),na()}function Ce(){if(Mt()){XE();return}if(yt()){LE();return}if(bt()){fE(),L("bet3").hidden=!0,Eu();return}L("bet3").hidden=!0,Eu();const i=R.phase,e=i==="betting",t=i==="decision1"||i==="decision2",n=i==="showdown",s=R.needsRebuy,r=R.dealCost,a=Ri();L("bankroll").textContent=Q(R.bankroll);const o=R.sidePlaced.reduce((T,_)=>T+(Ns(_.id).perHand?_.wager*_.hands:_.wager),0)-R.sideResults.reduce((T,_)=>T+_.wager,0);L("stake").textContent=Q(e?0:R.activeStake+Math.max(0,o)),qE(e&&!s);let l=R.message;q&&i==="decision1"&&fi.some(T=>_s[T][0].root.visible)&&(l="dealing…"),q&&i==="showdown"&&(l="flipping the last card…"),L("status").textContent=l;for(const T of document.querySelectorAll("#chips .chip")){const _=Number(T.dataset.unit);T.classList.toggle("sel",_===R.unit),T.disabled=!e||q}const c=L("deal");c.hidden=!e||s,c.textContent="deal "+Q(r),c.disabled=q||!R.canDeal;const u=L("pull"),d=L("ride");u.hidden=!t,d.hidden=!t,u.disabled=q,d.disabled=q,u.textContent=i==="decision2"?"pull bet 2":"pull bet 1",d.textContent="hold bet";const h=L("next"),f=L("rebuy");h.hidden=!n||s||q,f.hidden=!(s&&!q),L("mute").textContent=me.muted?"sfx off":"sfx on",L("reset-settings").disabled=!Gn();const m=Q(ct);L("reset").textContent!=="reset "+m&&(L("reset").textContent="reset "+m,L("reset-settings").textContent="reset chips ("+m+")",L("rebuy").textContent="rebuy "+m),L("reset").disabled=!Gn(),Gs();for(const T of document.querySelectorAll("#hands button")){const _=Number(T.dataset.hands);T.classList.toggle("sel",_===R.handCount),T.disabled=!e||q,T.hidden=!e}L("hands").hidden=!e;for(const T of pi)switch(T.action){case"unit5":case"unit25":case"unit100":{const _=Number(T.action.slice(4));Le(T,"$"+_,!0,e&&!q,_===R.unit);break}case"mute":Le(T,me.muted?"SFX OFF":"SFX",!0,!0);break;case"music":Le(T,Je.enabled?"MUSIC ON":"MUSIC",!0,!0,Je.enabled);break;case"musicNext":Le(T,"NEXT ♫",!0,!0);break;case"tableDown":Le(T,"TABLE − "+Hi[Ct],ze.xr.isPresenting,Ct>0);break;case"tableUp":Le(T,"TABLE + "+Hi[Ct],ze.xr.isPresenting,Ct<ar.length-1);break;case"reset":Le(T,"RESET "+(ct>=1e3?"$"+ct/1e3+"K":Q(ct)),ze.xr.isPresenting,Gn());break;case"hands1":case"hands2":case"hands3":{const _=Number(T.action.slice(5));Le(T,_+"H",e,!q,_===R.handCount);break}case"deal":Le(T,"DEAL "+Q(r),e&&!s,R.canDeal);break;case"pull":Le(T,i==="decision2"?"PULL BET 2":"PULL BET 1",t,!q);break;case"ride":Le(T,"HOLD BET",t,!q);break;case"next":Le(T,"NEXT HAND",n&&!s&&!q);break;case"rebuy":Le(T,"REBUY "+Q(ct),s&&!q);break;case"vrSettings":Le(T,"SETTINGS",a,!0,Wt&&Dn==="settings");break;case"vrSideBets":Le(T,"SIDE BETS",a,!0,Wt&&Dn==="side");break;case"vrCoach":Le(T,"COACH "+(Nn()?rt.toUpperCase():"OFF"),a,!0,Xt());break}{const T=R.liveSideBets;sw(T);for(const _ of qn)_d(ur.get(_),_,a&&T.includes(_)&&e&&!s);Wt&&!a&&Wi(),Yt.visible=Wt&&a,Vi()}let v="PLACE 3 EQUAL BETS, THEN DEAL",g="bankroll "+Q(R.bankroll)+"  ·  "+Q(R.unit)+" per circle",p=null;const x=R.spots.length>1,E=R.current,y=x&&E?"HAND "+(R.activeIndex+1)+"/"+R.spots.length+" ("+E.spot.toUpperCase()+"): ":"";if(i==="decision1"&&(v=y+(x?"":"YOUR 3 CARDS: ")+"PULL BET 1 OR HOLD BET",g="on table "+Q(R.activeStake)+"  ·  bankroll "+Q(R.bankroll)),i==="decision1"&&R.sideResults.length&&(g=hE()),i==="decision2"&&(v=y+(x?"":"FIRST COMMUNITY CARD: ")+"PULL BET 2 OR HOLD BET",g="on table "+Q(R.activeStake)+"  ·  bankroll "+Q(R.bankroll)),n&&!q&&R.spots.length){!x&&R.spots[0].result?(v=R.spots[0].result.text.toUpperCase(),p=R.spots[0].result.hand.name):v=R.spots.map(_=>_.spot.toUpperCase()+": "+(_.result&&_.result.hand.odds>0?_.result.hand.name.toUpperCase()+" +"+Q(_.result.returned):"NO WIN")).join("  ·  ");const T=R.roundNet;g="paid "+Q(R.roundReturned)+"  ·  round net "+(T>=0?"+":"−")+Q(Math.abs(T))+"  ·  bankroll "+Q(R.bankroll)+(s?"  ·  rebuy $1,000":"")}s&&e?(v="OUT OF CHIPS",g="press rebuy $1,000"):e&&!R.canDeal?(v="NOT ENOUGH CHIPS FOR "+R.handCount+(R.handCount===1?" HAND":" HANDS"),g="lower the bet, pick fewer hands, or reset $1,000"):e&&(g=R.handCount+(R.handCount===1?" hand":" hands")+"  ·  "+Q(R.unit)+" per circle  ·  deal "+Q(R.dealCost));const w=oE();no.draw(v,g,p),mc(w),aE(),n&&R.result&&!q?(js.hidden=!0,js.textContent=R.result.text,js.classList.toggle("lose",R.result.hand.odds===0)):js.hidden=!0,uE()}let as="";function qE(i){const e=L("sidebets"),t=R.liveSideBets,n=i&&t.length>0;if(e.hidden=!n,!n){as="",e.innerHTML="";return}const s=t.map(r=>r+":"+R.sideWager[r]+":"+R.handCount+":"+(q?1:0)).join("|");if(s!==as){as=s,e.innerHTML="";for(const r of t){const a=Ns(r),o=R.sideWager[r],l=document.createElement("button");l.className="sbpill"+(o>0?" on":""),l.dataset.side=r,l.disabled=q,l.setAttribute("aria-label",a.name+" side bet "+(o>0?Q(o):"off"));const c=a.perHand&&R.handCount>1?" ×"+R.handCount:"";l.innerHTML='<span class="sn"></span><span class="sv"></span>',l.querySelector(".sn").textContent=a.name,l.querySelector(".sv").textContent=o>0?Q(o)+c:"off",l.title=a.perHand&&R.handCount>1&&o>0?a.name+" "+Q(o)+" per hand = "+Q(o*R.handCount):a.desc,l.addEventListener("click",()=>{me.unlock(),!q&&R.cycleSideBet(r)&&(me.chip(),Ce())}),e.appendChild(l)}}}function oc(){const i=L("sidebet-toggles");i.innerHTML="";for(const e of ql){const t=R.sideActive[e.id],n=document.createElement("div");n.className="sbrow",n.dataset.side=e.id,n.innerHTML='<div class="sbtxt"><b></b><small></small></div><button class="sbtoggle"></button>',n.querySelector("b").textContent=e.name,n.querySelector("small").textContent=e.desc+(e.id==="tripleMesa"?" · 3-hand mode only":e.perHand?" · per hand":" · once per deal");const s=n.querySelector("button");s.dataset.side=e.id,s.textContent=t?"on":"off",s.setAttribute("aria-pressed",String(t)),s.setAttribute("aria-label",e.name+" side bet "+(t?"on":"off")),s.addEventListener("click",()=>{me.unlock(),R.setSideActive(e.id,!R.sideActive[e.id]),em(),me.click(),oc(),lc(),Ce()}),i.appendChild(n)}}function lc(){const i=L("paytable-sidebets");i.innerHTML="";for(const e of ql){const t=R.sideActive[e.id],n=document.createElement("div");n.className="sbpay",n.dataset.side=e.id;const s=e.id==="tripleMesa"?"3-hand mode only":e.perHand?"per hand":"once per deal";n.innerHTML='<div class="sbpn"><span></span><span class="'+(t?"on":"off")+'">'+(t?"● active":"○ off")+"</span></div><table></table>",n.querySelector(".sbpn span").textContent=e.name+" ("+s+")",n.querySelector("table").innerHTML=e.pays.map(([r,a])=>"<tr><td>"+r+"</td><td>"+a+" : 1</td></tr>").join(""),i.appendChild(n)}}const Nl=new ep,Ul=new qe;let Yr=null;function KE(i,e){if(!Yt.visible)return;Ul.set(i/innerWidth*2-1,-(e/innerHeight)*2+1),Nl.setFromCamera(Ul,At);const t=eg(Nl);return t.panelHit?t.panel:void 0}function Cm(i,e){Ul.set(i/innerWidth*2-1,-(e/innerHeight)*2+1),Nl.setFromCamera(Ul,At);const t=Nl.intersectObjects(pi.filter(s=>s.mesh.visible).map(s=>s.mesh),!1);if(!t.length)return null;const n=pi.find(s=>s.mesh===t[0].object)??null;return n&&n.enabled?n:null}const YE=10,oi=new Map;let Ft=null,es=null;function Lm(){const[i,e]=[...oi.values()];return Math.hypot(i.x-e.x,i.y-e.y)}function $E(i){Ft={x:i.x,y:i.y,yaw:or,pitch:lr,moved:Ft?.moved??!1,multi:Ft?.multi??!1}}function ZE(i){cn==="sit"?cr=ns(cr+i,id,sd):Fi=ns(Fi+i*22,Ls()*.62,Ls()*1.2)}fs.addEventListener("pointerdown",i=>{if(me.unlock(),!ze.xr.isPresenting&&!(i.pointerType==="mouse"&&i.button!==0)){oi.set(i.pointerId,{x:i.clientX,y:i.clientY});try{fs.setPointerCapture(i.pointerId)}catch{}oi.size===1?(Ft={x:i.clientX,y:i.clientY,yaw:or,pitch:lr,moved:!1,multi:!1},es=null):oi.size===2&&(Ft&&(Ft.multi=!0),es={dist:Lm(),zoom:cr,fov:Fi})}});fs.addEventListener("pointermove",i=>{if(ze.xr.isPresenting)return;const e=oi.get(i.pointerId);if(!e){if(i.pointerType==="mouse"){const s=Cm(i.clientX,i.clientY);s!==Yr&&(Yr=s,fs.style.cursor=s?"pointer":"grab",Ce())}return}if(e.x=i.clientX,e.y=i.clientY,oi.size>=2&&es){const s=Lm();cn==="sit"?cr=ns(es.zoom+(es.dist-s)*.004,id,sd):Fi=ns(es.fov*(es.dist/Math.max(1,s)),Ls()*.62,Ls()*1.2);return}if(!Ft||oi.size!==1)return;const t=i.clientX-Ft.x,n=i.clientY-Ft.y;if(!Ft.moved&&Math.hypot(t,n)>YE&&(Ft.moved=!0),Ft.moved&&!Ft.multi&&!ln){const s=.0042*(vi/Ls()),r=cn==="walk"?Math.PI:1.35;let a=Ft.yaw+t*s;if(cn==="sit"){const c=Vp(Gi).yaw;a=c+ns(rd(a-c),-r,r)}or=a;const[o,l]=cn==="walk"?[-1.2,.55]:[-1.15,.2];lr=ns(Ft.pitch-n*s*.8,o,l)}});function Pm(i,e){if(!oi.has(i.pointerId))return;const t=oi.size===1;if(oi.delete(i.pointerId),t){if(!e&&Ft&&!Ft.moved&&!Ft.multi&&!ze.xr.isPresenting){const n=mr?KE(i.clientX,i.clientY):void 0;if(n){Wm(n);return}if(n===null)return;const s=Cm(i.clientX,i.clientY);s&&(Xm(s),Vn(s.action))}Ft=null,es=null}else if(oi.size===1){es=null;const n=[...oi.values()][0];Ft&&(Ft.multi=!0),$E(n),Ft&&(Ft.multi=!0)}}fs.addEventListener("pointerup",i=>Pm(i,!1));fs.addEventListener("pointercancel",i=>Pm(i,!0));fs.addEventListener("wheel",i=>{ze.xr.isPresenting||(i.preventDefault(),ZE(Math.sign(i.deltaY)*Math.min(.12,Math.abs(i.deltaY)*.0012)))},{passive:!1});fs.addEventListener("contextmenu",i=>i.preventDefault());for(const i of document.querySelectorAll("#viewbar [data-seat]"))i.addEventListener("click",()=>{me.unlock(),ro=!0,qa(i.dataset.seat)});L("stand").addEventListener("click",()=>{me.unlock(),AT()});L("sit").addEventListener("click",()=>{me.unlock(),qa(Gi)});const $r=L("stick"),Dm=L("knob");let co=null;function Im(i){const e=$r.getBoundingClientRect(),t=e.width*.34;let n=i.clientX-(e.left+e.width/2),s=i.clientY-(e.top+e.height/2);const r=Math.hypot(n,s);r>t&&(n=n/r*t,s=s/r*t),Dm.style.transform="translate("+n+"px,"+s+"px)";const a=Math.min(1,r/t),o=.12,l=a<o?0:(a-o)/(1-o);Kr.x=r?n/r*l:0,Kr.y=r?-(s/r)*l:0}function cc(){co=null,Kr.x=Kr.y=0,Dm.style.transform=""}$r.addEventListener("pointerdown",i=>{i.preventDefault(),co=i.pointerId;try{$r.setPointerCapture(i.pointerId)}catch{}Im(i)});$r.addEventListener("pointermove",i=>{i.pointerId===co&&Im(i)});$r.addEventListener("pointerup",i=>{i.pointerId===co&&cc()});$r.addEventListener("pointercancel",i=>{i.pointerId===co&&cc()});const JE=["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"];addEventListener("keydown",i=>{if(cn!=="walk"||ze.xr.isPresenting)return;const e=i.key.toLowerCase();JE.includes(e)&&i.target?.tagName!=="INPUT"&&(i.preventDefault(),ii.add(e))});addEventListener("keyup",i=>ii.delete(i.key.toLowerCase()));addEventListener("blur",()=>{ii.clear(),cc()});L("deal").addEventListener("click",()=>Vn("deal"));L("pull").addEventListener("click",()=>Vn("pull"));L("ride").addEventListener("click",()=>Vn("ride"));L("bet3").addEventListener("click",()=>Vn("bet3"));L("next").addEventListener("click",()=>Vn("next"));L("rebuy").addEventListener("click",()=>Vn("rebuy"));L("reset").addEventListener("click",()=>{me.unlock(),ta()});L("reset-settings").addEventListener("click",()=>{me.unlock(),ta(),Ce()});L("mute").addEventListener("click",()=>Vn("mute"));L("music").addEventListener("click",()=>Vn("music"));L("music-next").addEventListener("click",()=>Vn("musicNext"));for(const i of document.querySelectorAll("#chips .chip"))i.addEventListener("click",()=>cl(Number(i.dataset.unit)));for(const i of document.querySelectorAll("#hands button"))i.addEventListener("click",()=>{me.unlock(),ul(Number(i.dataset.hands))});L("paytable-btn").addEventListener("click",()=>{lc(),ud(),L("paytable").hidden=!1});L("paytable-close").addEventListener("click",()=>{L("paytable").hidden=!0});L("paytable").addEventListener("click",i=>{i.target===L("paytable")&&(L("paytable").hidden=!0)});let xn="All",Nm="";function Um(){L("player").hidden=!0,L("settings").hidden=!1,oc(),Gs()}function QE(){L("settings").hidden=!0,L("player").hidden=!1,uo(),Gs()}function ia(){L("settings").hidden=!0,L("player").hidden=!0,L("trainer").hidden=!0,L("upgrade").hidden=!0,L("terms").hidden=!0}function jE(i){const e=Tn[i];if(xn!=="All"&&e.genre!==xn)return!1;const t=Nm.trim().toLowerCase();return t?(e.title+" "+e.genre+" "+e.album).toLowerCase().includes(t):!0}function md(){const i=L("genres");i.innerHTML="";for(const e of["All",...Sp]){const t=document.createElement("button");t.className="gpill"+(e===xn?" sel":""),t.dataset.genre=e,t.textContent=e,t.setAttribute("aria-pressed",String(e===xn)),t.addEventListener("click",()=>{xn=e,md(),uo()}),i.appendChild(t)}}function uo(){const i=L("tracklist");i.innerHTML="";let e=0;Tn.forEach((t,n)=>{if(!jE(n))return;e++;const s=document.createElement("button");s.dataset.index=String(n),s.setAttribute("role","listitem");const r=n===Je.index;s.className=r?"active":"",s.innerHTML='<span class="tt"></span><span class="genre"></span>';const a=s.querySelector(".tt");a.textContent=t.title;const o=document.createElement("small");o.textContent=t.album,a.appendChild(o),s.querySelector(".genre").textContent=t.genre,s.addEventListener("click",()=>{Je.playIndex(n)}),i.appendChild(s)}),L("noresults").hidden=e>0}function ew(){const i=Je.track;L("np-title").textContent=i.title,L("np-genre").textContent=i.genre;const e=L("np-play");e.textContent=Je.enabled?"pause":"play",e.classList.toggle("on",Je.enabled);const t=L("np-vol"),n=String(Math.round(Je.el.volume*100));t.value!==n&&(t.value=n);for(const s of document.querySelectorAll("#tracklist button"))s.classList.toggle("active",Number(s.dataset.index)===Je.index)}L("settings-btn").addEventListener("click",()=>{me.unlock(),Um()});L("settings-close").addEventListener("click",ia);L("settings").addEventListener("click",i=>{i.target===L("settings")&&ia()});L("open-player").addEventListener("click",QE);L("player-close").addEventListener("click",ia);L("player").addEventListener("click",i=>{i.target===L("player")&&ia()});L("np-play").addEventListener("click",()=>Vn("music"));L("np-next").addEventListener("click",()=>Vn("musicNext"));L("np-prev").addEventListener("click",()=>{Je.prev()});L("np-vol").addEventListener("input",i=>{Je.setVolume(Number(i.target.value)/100)});L("search").addEventListener("input",i=>{Nm=i.target.value,uo()});addEventListener("keydown",i=>{i.key==="Escape"&&ia()});md();uo();oc();lc();let Ru=null;function uc(i){return Nn()?!0:(L("upgrade").hidden=!1,!1)}function Fm(i){nc=i,ps(am,i?"1":"0"),!i&&zn&&(zn=!1,ps(dd,"0")),ms(),Ce()}function gd(i){i!=="off"&&!uc()||(rt=i,hn=null,ps(sm,i),ms(),Ce())}function Om(i){i&&!uc()||(zn=i,ps(dd,i?"1":"0"),ms())}function Bm(i){hd.includes(i)&&(ct=i,ps(om,String(i)),q||ta(),ms(),Ce())}function km(){Ru=L("settings").hidden?null:"settings",ia(),L("trainer").hidden=!1,ms()}function Hm(){L("trainer").hidden=!0,Ru==="settings"&&Um(),Ru=null}function ms(){const i=!Nn();L("pro-status").textContent=i?"free view":"pro preview active",L("pro-status").classList.toggle("free",i),L("pro-toggle").textContent=i?"preview pro (test unlock)":"switch to free view";const e=i?"off":rt;for(const s of document.querySelectorAll("button[data-coach]")){const r=s.dataset.coach;s.classList.toggle("sel",r===e),s.classList.toggle("locked",i&&r!=="off"),s.setAttribute("aria-pressed",String(r===e))}for(const s of["turbo","turbo-trainer"]){const r=L(s);r.textContent=zn&&!i?"on":"off",r.setAttribute("aria-pressed",String(zn&&!i)),r.classList.toggle("sel",zn&&!i)}for(const s of document.querySelectorAll("button[data-bank]")){const r=Number(s.dataset.bank)===ct;s.classList.toggle("sel",r),s.setAttribute("aria-pressed",String(r))}const t=Up(_n);L("st-acc").textContent=t===null?"—":Math.round(t)+"%",L("st-graded").textContent=String(_n.graded),L("st-streak").textContent=String(_n.streak),L("st-mistakes").textContent=String(_n.mistakes),L("st-evlost").textContent=cs(_n.evLostDollars);const n=L("decision-log");if(n.innerHTML="",!_n.log.length){const s=document.createElement("div");s.className="dempty",s.textContent="no graded decisions yet · set coach mode to quiz and play a hand",n.appendChild(s)}for(const s of[..._n.log].reverse()){const r=document.createElement("div");r.className="drow "+s.grade,r.dataset.grade=s.grade;const a=document.createElement("b");a.textContent=(s.grade==="optimal"?"✓ ":"✗ ")+s.spot+" · bet "+s.bet+" · "+s.cards+" · you: "+s.choice;const o=document.createElement("small");o.textContent=(s.grade==="optimal"?"optimal":"optimal was "+s.optimal+" · −"+cs(s.evLostDollars)+" EV")+" · "+s.reason,r.append(a,o),n.appendChild(r)}L("mr-state").textContent=Ja?"passthrough available":"quest 3 / 3s in the headset browser"}function tw(){if(!uc())return;const i=new Blob([yT(_n.log)],{type:"text/csv;charset=utf-8"}),e=document.createElement("a");e.href=URL.createObjectURL(i),e.download="mesa-nights-poker-hand-history.csv",document.body.appendChild(e),e.click(),setTimeout(()=>{URL.revokeObjectURL(e.href),e.remove()},1e3)}for(const i of document.querySelectorAll("button[data-coach]"))i.addEventListener("click",()=>{me.unlock(),gd(i.dataset.coach)});for(const i of document.querySelectorAll("button[data-bank]"))i.addEventListener("click",()=>{me.unlock(),Bm(Number(i.dataset.bank))});for(const i of["turbo","turbo-trainer"])L(i).addEventListener("click",()=>{me.unlock(),Om(!(zn&&Nn()))});L("pro-toggle").addEventListener("click",()=>{me.unlock(),Fm(!nc)});L("open-trainer").addEventListener("click",()=>{me.unlock(),km()});L("coach").addEventListener("click",()=>{me.unlock(),km()});L("trainer-close").addEventListener("click",Hm);L("trainer").addEventListener("click",i=>{i.target===L("trainer")&&Hm()});L("reset-stats").addEventListener("click",()=>{_n=td(),hn=null,oo(),ms(),Ce()});L("export-csv").addEventListener("click",tw);L("upgrade-close").addEventListener("click",()=>{L("upgrade").hidden=!0});L("upgrade").addEventListener("click",i=>{i.target===L("upgrade")&&(L("upgrade").hidden=!0)});L("preview-pro").addEventListener("click",()=>{$a||(Fm(!0),L("upgrade").hidden=!0)});L("open-terms").addEventListener("click",()=>{L("terms").hidden=!1});L("terms-close").addEventListener("click",()=>{L("terms").hidden=!0});L("terms-ok").addEventListener("click",()=>{L("terms").hidden=!0});L("terms").addEventListener("click",i=>{i.target===L("terms")&&(L("terms").hidden=!0)});let mr=!1;const Ri=()=>ze.xr.isPresenting||mr,nw=-(Math.PI/2-hr.degToRad(18)),ur=new Map;for(const i of qn){const e=Ht("side:"+i,Ns(i).name.toUpperCase(),"dark",0,.8,.43,.25,.125);e.mesh.rotation.x=nw,e.mesh.position.y=.9,e.mesh.visible=!1,ur.set(i,e)}const Gm=Ht("vrSettings","SETTINGS","gold",.56,.86,.3,.2,.08),zm=Ht("vrSideBets","SIDE BETS","gold",-.56,.86,.3,.2,.08),Vm=Ht("vrCoach","COACH OFF","dark",.46,.8,-.2,.2,.06);for(const i of[Gm,zm,Vm])i.mesh.visible=!1;const Fl=new Map;function iw(i,e,t,n,s){const r=document.createElement("canvas");r.width=512,r.height=256;const a=r.getContext("2d");a.fillStyle=s?"#ffe28a":t?"#1f7a45":"#10131c",a.beginPath(),a.roundRect(6,6,500,244,36),a.fill(),a.lineWidth=n||s?18:10,a.strokeStyle=n||s?"#ffffff":t?"#ffe28a":"#f3d58a",a.beginPath(),a.roundRect(6,6,500,244,36),a.stroke(),a.textAlign="center",a.textBaseline="middle",a.fillStyle=s?"#1a1206":"#ffffff",a.font="bold 64px Arial, sans-serif";let o=64;for(;a.measureText(i).width>460&&o>36;)o-=2,a.font="bold "+o+"px Arial, sans-serif";a.fillText(i,256,84),a.fillStyle=s?"#1a1206":t?"#ffe28a":"#cfd6e6",a.font="bold 78px Arial, sans-serif",a.fillText(e,256,180);const l=new fr(r);return l.colorSpace=Ot,l.anisotropy=4,l}let Cu=null;function _d(i,e,t){if(i.mesh.visible=t,i.enabled=t&&R.phase==="betting"&&!q,!t)return;const n=R.sideWager[e],s=n>0?"$"+n:"OFF",r=Yr===i,a=Cu===i,o=[s,r,a,i.enabled].join("|");if(Fl.get(i)!==o){Fl.set(i,o);const l=i.mesh.material;l.map?.dispose(),l.map=iw(Ns(e).name.toUpperCase(),s,n>0,r,a),l.needsUpdate=!0,i.label=Ns(e).name.toUpperCase()+" "+s}i.mesh.material.opacity=i.enabled?1:.5}function sw(i){const e=i.length;if(!e)return;const t=Math.min(.27,1.3/e),n=Math.min(.25,t-.02);i.forEach((s,r)=>{const a=ur.get(s);a.mesh.position.x=(r-(e-1)/2)*t,a.mesh.scale.set(n/.25,1,1)})}let Wt=!1,Dn="music";const gn=1280,rr=860,dc=document.createElement("canvas");dc.width=gn;dc.height=rr;const hc=new fr(dc);hc.colorSpace=Ot;hc.anisotropy=4;const Yt=new ut(new En(.78,.78*rr/gn),new Vt({map:hc,transparent:!0}));Yt.position.set(0,1.06,.1);Yt.rotation.x=-hr.degToRad(14);Yt.visible=!1;Yt.renderOrder=6;Yt.material.depthTest=!1;so.add(Yt);let fc=[],Za=null,Ol=null,Lu="";function mn(i,e,t,n,s,r,a,o={}){fc.push({id:e,x:t,y:n,w:s,h:r});const l=!!o.active,c=Za===e,u=Ol===e,d=o.style??"dark";i.fillStyle=u?"#ffe28a":l?"#f0c860":d==="gold"?"#b8862c":d==="green"?"#1f8f4e":d==="red"?"#a8322c":"#262c3c",i.beginPath(),i.roundRect(t,n,s,r,22),i.fill(),i.lineWidth=c||u?10:5,i.strokeStyle=c||u||l?"#ffffff":"#f3d58a",i.beginPath(),i.roundRect(t,n,s,r,22),i.stroke(),i.fillStyle=u||l?"#1a1206":"#ffffff",i.globalAlpha=o.disabled?.45:1,i.font="bold "+(o.font??46)+"px Arial, sans-serif",i.textAlign="center",i.textBaseline="middle";let h=o.font??46;for(;i.measureText(a).width>s-28&&h>26;)h-=2,i.font="bold "+h+"px Arial, sans-serif";i.fillText(a,t+s/2,n+r/2+2),i.globalAlpha=1}function Vi(i=!1){if(!Wt)return;const e=Je.state(),t=JSON.stringify([Dn,Za,Ol,e.enabled,e.index,e.volume,xn,R.sideActive,rt,Nn(),zn,Ct,ct,R.phase,q,Mi,It,ee.phase,ee.cactusOn,V.phase,V.tripsOn,J.phase,J.bonusOn]);if(!i&&t===Lu)return;Lu=t,fc=[];const n=dc.getContext("2d");if(n.clearRect(0,0,gn,rr),n.fillStyle="rgba(8, 14, 20, 0.96)",n.beginPath(),n.roundRect(4,4,gn-8,rr-8,40),n.fill(),n.lineWidth=10,n.strokeStyle="#c8824f",n.beginPath(),n.roundRect(8,8,gn-16,rr-16,38),n.stroke(),n.textAlign="left",n.textBaseline="middle",n.fillStyle="#f3d58a",n.font="bold 50px Georgia, serif",n.fillText("MESA NIGHTS CONTROLS",44,66),mn(n,"close",gn-230,26,190,80,"CLOSE",{style:"red",font:44}),[["music","MUSIC"],["side","SIDE BETS"],["settings","SETTINGS"]].forEach(([r,a],o)=>mn(n,"tab:"+r,44+o*400,126,380,86,a,{active:Dn===r,font:48})),Dn==="music"){n.fillStyle="#0b2a2b",n.beginPath(),n.roundRect(44,236,gn-88,190,24),n.fill(),n.strokeStyle="#d8b25e",n.lineWidth=4,n.beginPath(),n.roundRect(44,236,gn-88,190,24),n.stroke(),n.textAlign="center",n.fillStyle="#f3d58a",n.font="bold 36px Arial, sans-serif",n.fillText(e.enabled?"NOW PLAYING":"PAUSED  ·  NOW SELECTED",gn/2,276),n.fillStyle="#ffffff",n.font="bold 68px Arial, sans-serif";let r=68;for(;n.measureText(e.title).width>gn-140&&r>40;)r-=2,n.font="bold "+r+"px Arial, sans-serif";n.fillText(e.title,gn/2,342),n.fillStyle="#cfe8e0",n.font="bold 40px Arial, sans-serif",n.fillText(e.genre+"  ·  "+Je.track.album,gn/2,398),mn(n,"prev",44,452,370,110,"◀ PREV",{font:52}),mn(n,"play",454,452,372,110,e.enabled?"❚❚ PAUSE":"▶ PLAY",{style:e.enabled?"green":"gold",active:!1,font:52}),mn(n,"next",866,452,370,110,"NEXT ▶",{font:52}),n.textAlign="left",n.fillStyle="#f3d58a",n.font="bold 44px Arial, sans-serif",n.fillText("VOLUME",60,640),mn(n,"volDown",300,586,170,108,"−",{font:72}),n.textAlign="center",n.fillStyle="#ffffff",n.font="bold 56px Arial, sans-serif",n.fillText(Math.round(e.volume*100)+"%",600,640),mn(n,"volUp",730,586,170,108,"+",{font:72}),n.textAlign="left",n.fillStyle="#f3d58a",n.font="bold 44px Arial, sans-serif",n.fillText("GENRE",60,770),mn(n,"genre",300,716,936,108,xn.toUpperCase()+"   ▸",{font:48})}else if(Dn==="side")n.textAlign="left",n.fillStyle="#cfe8e0",n.font="bold 34px Arial, sans-serif",n.fillText("turn each desert side bet on or off · saved on this headset",50,244),ql.forEach((r,a)=>{const o=272+a*112,l=R.sideActive[r.id];n.fillStyle="#ffffff",n.font="bold 50px Arial, sans-serif",n.textAlign="left",n.fillText(r.name.toUpperCase(),60,o+46),n.fillStyle="#b9c2d4",n.font="32px Arial, sans-serif",n.fillText(r.id==="tripleMesa"?"3-hand mode only":r.perHand?"per hand":"once per deal",62,o+88),mn(n,"side:"+r.id,880,o+8,356,96,l?"ON":"OFF",{active:l,font:52})});else{const r=!Nn();n.textAlign="left",n.fillStyle="#f3d58a",n.font="bold 32px Arial, sans-serif",n.fillText("GAME MODE",50,246);{const a=ho(),o=250,l=gn-44-o,c=20;if(a.length>=4){const u=(l-c)/2;a.forEach((d,h)=>mn(n,"mode:"+d.id,o+h%2*(u+c),214+Math.floor(h/2)*34,u,31,d.name.toUpperCase(),{active:It===d.id,font:24,disabled:q}))}else{const u=Math.min(470,(l-c*(a.length-1))/a.length),d=a.length>2?u+c:490;a.forEach((h,f)=>mn(n,"mode:"+h.id,o+f*d,222,a.length>2?u:470,58,h.short,{active:It===h.id,font:a.length>2?30:34,disabled:q}))}}n.textAlign="left",n.fillStyle="#f3d58a",n.font="bold 38px Arial, sans-serif",n.fillText("COACH"+(r?" (PRO)":""),50,318),["off","learn","quiz"].forEach((a,o)=>mn(n,"coach:"+a,290+o*170,282,160,72,a.toUpperCase(),{active:(r?"off":rt)===a,font:38})),n.textAlign="left",n.fillStyle="#f3d58a",n.font="bold 38px Arial, sans-serif",n.fillText("TURBO"+(r?" (PRO)":""),830,318),mn(n,"turbo",990,282,246,72,zn&&!r?"ON":"OFF",{active:zn&&!r,font:38}),n.textAlign="left",n.fillStyle="#f3d58a",n.font="bold 38px Arial, sans-serif",n.fillText("TABLE HEIGHT",50,392),Hi.forEach((a,o)=>mn(n,"table:"+o,356+o*160,356,150,72,a,{active:Ct===o,font:38})),n.textAlign="left",n.fillStyle="#f3d58a",n.font="bold 38px Arial, sans-serif",n.fillText("STARTING CHIPS",50,466),hd.forEach((a,o)=>mn(n,"bank:"+a,380+o*164,430,154,72,"$"+a.toLocaleString("en-US"),{active:ct===a,font:36})),mn(n,"reset",880,430,356,72,"RESET $"+ct/1e3+"K",{style:"gold",font:38,disabled:!Gn()}),n.textAlign="left",n.fillStyle="#f3d58a",n.font="bold 38px Arial, sans-serif",n.fillText("HAND GESTURES",50,540),mn(n,"gestures",380,504,350,72,Mi?"ON":"OFF",{active:Mi,font:38}),n.strokeStyle="rgba(243, 213, 138, 0.35)",n.lineWidth=3,n.beginPath(),n.moveTo(50,586),n.lineTo(gn-50,586),n.stroke(),n.textAlign="left",n.fillStyle="#ffe9c2",n.font="bold 36px Arial, sans-serif",fw().forEach((a,o)=>n.fillText(a,60,618+o*44)),n.textAlign="center",n.fillStyle="#b9c2d4",n.font="28px Arial, sans-serif",n.fillText("hold a gesture about half a second · play chips only",gn/2,826)}hc.needsUpdate=!0}function Pu(i){Wt=!0,Dn=i,Yt.visible=Ri(),Lu="",Vi(!0)}function Wi(){Wt=!1,Yt.visible=!1,Za=null}function Du(i){Je.enabled?Je.playIndex(i):(Je.index=(i-1+Tn.length)%Tn.length,Je.next())}function Rf(i){const e=Tn.length;for(let t=1;t<=e;t++){const n=(Je.index+i*t+e*2)%e;if(xn==="All"||Tn[n].genre===xn)return n}return Je.index}function rw(){const i=["All",...Sp];if(xn=i[(i.indexOf(xn)+1)%i.length],md(),uo(),xn!=="All"&&Je.track.genre!==xn){const e=Tn.findIndex(t=>t.genre===xn);e>=0&&Du(e)}Gs()}function Wm(i){if(me.unlock(),i==="close"){Wi(),me.click(),Ce();return}if(i.startsWith("tab:"))Dn=i.slice(4),me.click();else if(i==="play")Je.toggle();else if(i==="next"){const e=Rf(1);xn==="All"?Je.next():Du(e)}else if(i==="prev"){const e=Rf(-1);xn==="All"?Je.prev():Du(e)}else if(i==="volDown")Je.setVolume(Math.round((Je.el.volume-.1)*10)/10);else if(i==="volUp")Je.setVolume(Math.round((Je.el.volume+.1)*10)/10);else if(i==="genre")rw();else if(i.startsWith("side:")){const e=i.slice(5);R.setSideActive(e,!R.sideActive[e]),em(),oc(),lc(),me.click()}else if(i.startsWith("coach:")){const e=i.slice(6);(e==="off"||Nn())&&gd(e)}else i==="turbo"?Nn()&&Om(!zn):i.startsWith("table:")?Mu(Number(i.slice(6))):i.startsWith("bank:")?Bm(Number(i.slice(5))):i==="reset"?ta():i==="gestures"?gc(!Mi):i.startsWith("mode:")&&tc(i.slice(5));Ce(),Vi()}function aw(){const i=["off","learn","quiz"];if(!Nn()){rt="off",Ce();return}gd(i[(i.indexOf(rt)+1)%i.length])}function ow(i){if(!i.uv)return null;const e=i.uv.x*gn,t=(1-i.uv.y)*rr,n=fc.find(s=>e>=s.x&&e<=s.x+s.w&&t>=s.y&&t<=s.y+s.h);return n?n.id:null}function Xm(i){i&&(Cu=i,i.mesh.scale.y*=.92,setTimeout(()=>{Cu=null,i.mesh.scale.y/=.92,Fl.delete(i),Ce()},140),Fl.delete(i))}const lw=40;let qm=0;const pc=document.createElement("canvas");pc.width=1280;pc.height=220;const xd=new fr(pc);xd.colorSpace=Ot;const gr=new ut(new En(1.28,.22),new Vt({map:xd,transparent:!0}));gr.scale.setScalar(.74);gr.position.set(0,.95-.4*.74-.115*.74-.01-Bn,-1.24);gr.visible=!1;ft.add(gr);let dl="";function cw(i,e,t){const n=e.split(" "),s=[];let r="";for(const a of n){const o=r?r+" "+a:a;i.measureText(o).width>t&&r?(s.push(r),r=a):r=o}return r&&s.push(r),s}function mc(i){const e=!!i&&Ri();if(gr.visible=e,!e){dl="";return}if(i===dl)return;dl=i;const t=pc.getContext("2d");t.clearRect(0,0,1280,220);const n=/OPTIMAL/.test(i),s=/MISTAKE/.test(i);t.fillStyle=s?"rgba(90, 18, 16, 0.96)":n?"rgba(14, 70, 36, 0.96)":"rgba(6, 25, 26, 0.96)",t.beginPath(),t.roundRect(4,4,1272,212,28),t.fill(),t.lineWidth=6,t.strokeStyle="#f3d58a",t.beginPath(),t.roundRect(6,6,1268,208,26),t.stroke(),t.textAlign="center",t.textBaseline="middle",t.fillStyle="#ffffff";let r=lw,a=[];for(;t.font="bold "+r+"px Arial, sans-serif",a=cw(t,i,1210),!(a.length<=3||r<=32);)r-=2;qm=r;const o=r*1.2,l=110-(a.length-1)*o/2;a.slice(0,3).forEach((c,u)=>t.fillText(c,640,l+u*o)),xd.needsUpdate=!0}const Km="mnp-hand-gestures-v1";let Mi=Qs(Km)!=="0";const _r=new oM;_r.enabled=Mi;const Bl=["left","right"],uw=["THUMBS UP  (decision):  HOLD BET","THUMBS DOWN  (decision):  PULL BET","OK SIGN  (betting):  DEAL","LEFT PALM UP  (look at wrist):  MENU"],il={thumbsUp:"THUMBS UP  ·  HOLD BET",thumbsDown:"THUMBS DOWN  ·  PULL BET",ok:"OK  ·  DEAL",palmUp:"PALM UP  ·  MENU"},is=[];function gc(i){Mi=i,_r.enabled=i,ps(Km,i?"1":"0");const e=L("gestures");e&&(e.textContent=i?"on":"off",e.setAttribute("aria-pressed",String(i)),e.classList.toggle("sel",i)),Vi()}L("gestures").addEventListener("click",()=>{me.unlock(),gc(!Mi)});gc(Mi);const _c=document.createElement("canvas");_c.width=1024;_c.height=192;const vd=new fr(_c);vd.colorSpace=Ot;const ss=new ut(new En(.64,.12),new Vt({map:vd,transparent:!0,depthTest:!1}));ss.renderOrder=8;ss.visible=!1;ft.add(ss);let Ym=0,$m="";function dw(i){$m=i;const e=_c.getContext("2d");e.clearRect(0,0,1024,192),e.fillStyle="rgba(10, 30, 32, 0.94)",e.beginPath(),e.roundRect(4,4,1016,184,40),e.fill(),e.lineWidth=8,e.strokeStyle="#f3d58a",e.beginPath(),e.roundRect(8,8,1008,176,36),e.stroke(),e.fillStyle="#ffffff",e.textAlign="center",e.textBaseline="middle";let t=76;for(e.font="bold "+t+"px Arial, sans-serif";e.measureText(i).width>940&&t>40;)t-=2,e.font="bold "+t+"px Arial, sans-serif";e.fillText(i,512,100),vd.needsUpdate=!0,Ym=performance.now()+1800,ss.visible=!0}const Cf=new D;function hw(){if(ss.visible){if(performance.now()>Ym){ss.visible=!1;return}ss.position.set(0,.95-.4*.74-.115*.74-.13-Bn,-1.2),At.getWorldPosition(Cf),ss.lookAt(Cf)}}function Sd(){return Mt()?J.deciding?"decision1":J.phase==="showdown"?"showdown":"betting":yt()?V.deciding?"decision1":V.phase==="showdown"?"showdown":"betting":bt()?ee.phase==="decision"?"decision1":ee.phase:R.phase}function fw(){return Mt()?["THUMBS UP  (decision):  RAISE 2×","THUMBS DOWN  (decision):  FOLD","OK SIGN  (betting):  DEAL","LEFT PALM UP  (look at wrist):  MENU"]:yt()?["THUMBS UP  (decision):  BET 4× / 2× / 1×","THUMBS DOWN  (decision):  CHECK / FOLD","OK SIGN  (betting):  DEAL","LEFT PALM UP  (look at wrist):  MENU"]:bt()?["THUMBS UP  (decision):  PLAY","THUMBS DOWN  (decision):  FOLD","OK SIGN  (betting):  DEAL","LEFT PALM UP  (look at wrist):  MENU"]:uw}function pw(i){return Mt()?i==="thumbsUp"?"THUMBS UP  ·  RAISE 2×":i==="thumbsDown"?"THUMBS DOWN  ·  FOLD":il[i]:yt()?i==="thumbsUp"?"THUMBS UP  ·  "+xE(Tu).ride:i==="thumbsDown"?"THUMBS DOWN  ·  "+(Tu==="river"?"FOLD":"CHECK"):il[i]:bt()?i==="thumbsUp"?"THUMBS UP  ·  PLAY":i==="thumbsDown"?"THUMBS DOWN  ·  FOLD":il[i]:il[i]}function Zm(i){if(vc)return;const e=Sd();Tu=V.phase;let t=!1;Mi&&!q&&(i.gesture==="thumbsUp"&&(e==="decision1"||e==="decision2")?(Pl(!1),t=!0):i.gesture==="thumbsDown"&&(e==="decision1"||e==="decision2")?(Pl(!0),t=!0):i.gesture==="ok"&&e==="betting"&&(Mt()?J.canDeal&&!J.needsRebuy:yt()?V.canDeal&&!V.needsRebuy:bt()?ee.canDeal&&!ee.needsRebuy:R.canDeal&&!R.needsRebuy)?(nm(),t=!0):i.gesture==="palmUp"&&i.hand==="left"&&(Wt?Wi():Pu("settings"),Ce(),t=!0)),t&&(me.click(),dw(pw(i.gesture))),is.push({gesture:i.gesture,hand:i.hand,acted:t,phase:e,at:Math.round(i.at)}),is.length>40&&is.shift()}const sl=new D;function mw(i){const e=ze.xr.getHand(i);if(!e||!e.joints)return null;const t={};for(const n of bp){const s=e.joints[n];if(!s||!s.visible)return null;s.getWorldPosition(sl),t[n]={x:sl.x,y:sl.y,z:sl.z}}return t}function gw(i){if(Mi)for(let e=0;e<2;e++){const t=_r.update(Bl[e],mw(e),i,Sd());t&&Zm(t)}}function _w(i,e,t,n={}){const s=typeof t=="number"?t:performance.now(),r=e==="none"?null:typeof e=="string"?dM(e,i,n):e,a=is.length,o=_r.update(i,r,s,Sd());return o&&Zm(o),{fired:o?o.gesture:null,logged:is.length>a?is[is.length-1]:null,detected:r?Tp(r,i).pose:null,phase:R.phase}}function xw(){return{enabled:Mi,tracker:_r.debug(),log:is.slice(),toast:{visible:ss.visible,text:$m},panelOpen:Wt,panelTab:Dn,phase:R.phase,busy:q,handSides:[...Bl],settingsToggle:L("gestures")?.textContent??null}}let Ta="unregistered";"serviceWorker"in navigator&&window.isSecureContext&&addEventListener("load",()=>{navigator.serviceWorker.register(za+"sw.js",{scope:za}).then(i=>{Ta=i.active?"active":i.installing?"installing":i.waiting?"waiting":"registered",i.addEventListener("updatefound",()=>{Ta="installing"}),navigator.serviceWorker.ready.then(()=>{Ta="active"}).catch(()=>{})}).catch(()=>{Ta="failed"})});const Rs=L("vr-btn");let Jm=!1,Ja=!1,bd=!1,kl=!1;const yd=L("mr-btn");navigator.xr?(navigator.xr.isSessionSupported("immersive-ar").then(i=>{Ja=i,yd.hidden=!i,ms()}).catch(()=>{Ja=!1}),navigator.xr.isSessionSupported("immersive-vr").then(i=>{Jm=i,Rs.textContent=i?"enter VR":"VR not available on this device",Rs.disabled=!i}).catch(()=>{Rs.textContent="VR not available",Rs.disabled=!0})):(Rs.textContent="VR not available on this device",Rs.disabled=!0);Rs.addEventListener("click",async()=>{if(me.unlock(),!(!navigator.xr||!Jm))try{const i=await navigator.xr.requestSession("immersive-vr",{optionalFeatures:["local-floor","bounded-floor","hand-tracking"]});await ze.xr.setSession(i)}catch(i){Rs.textContent="could not start VR, try again",console.warn(i)}});const vw=ft.background;function xc(i){bd=i,Cl&&(Cl.visible=!i),Rl&&(Rl.visible=!i),Zl.visible=!i,i?(ft.background=null,ze.setClearColor(0,0),ze.setClearAlpha(0)):(ft.background=vw,ze.setClearColor(0,1),ze.setClearAlpha(1)),document.body.classList.toggle("mr-preview",i)}async function Qm(){if(me.unlock(),!!uc()){if(!navigator.xr||!Ja){L("mr-state").textContent="mixed reality needs the Quest 3 / 3S browser";return}try{kl=!0;const i=await navigator.xr.requestSession("immersive-ar",{optionalFeatures:["local-floor","bounded-floor","hand-tracking"]});await ze.xr.setSession(i)}catch(i){kl=!1,yd.textContent="could not start MR, try again",console.warn(i)}}}yd.addEventListener("click",Qm);L("mr-trainer").addEventListener("click",Qm);const jm=[],Ea=[null,null];for(let i=0;i<2;i++){const e=ze.xr.getController(i),t=new jt().setFromPoints([new D(0,0,0),new D(0,0,-1)]),n=new Fa(t,new gl({color:16767370,transparent:!0,opacity:.8}));n.scale.z=2,e.add(n),jm.push(n),e.addEventListener("selectstart",()=>Lf(i)),ci.add(e);const s=ze.xr.getHand(i),r=new jt().setFromPoints([new D(0,0,0),new D(0,0,-1)]),a=new Fa(r,new gl({color:10477823,transparent:!0,opacity:.7}));a.scale.z=2,s.add(a),s.addEventListener("selectstart",()=>{_r.notePinchSelect(Bl[i]),Lf(i)}),s.addEventListener("connected",o=>{const l=o?.data?.handedness;(l==="left"||l==="right")&&(Bl[i]=l)}),ci.add(s)}const xa=new Xe,su=new ep,hl=[null,null];function Lf(i){me.unlock();const e=hl[i];if(e){Ol=e,Wm(e),setTimeout(()=>{Ol=null,Vi()},140),Vi();return}const t=Ea[i];t&&t.enabled&&(Xm(t),Vn(t.action))}function eg(i){const e=i.intersectObjects(pi.filter(s=>s.mesh.visible).map(s=>s.mesh),!1),t=Yt.visible?i.intersectObject(Yt,!1):[];if(t.length)return{button:null,panel:ow(t[0]),panelHit:!0,distance:t[0].distance};const n=e.length?pi.find(s=>s.mesh===e[0].object)??null:null;return{button:n&&n.enabled?n:null,panel:null,panelHit:!1,distance:e.length?e[0].distance:2}}function Sw(){for(let t=0;t<2;t++){const n=ze.xr.getController(t),s=ze.xr.getHand(t);let r=null,a=null;if(s.visible&&s.joints["index-finger-tip"]){const l=s.joints["index-finger-tip"],c=s.joints.wrist;r=l,a=s.children.find(h=>h.isLine),xa.copy(l.matrixWorld);const u=new D().setFromMatrixPosition(xa),d=c?u.clone().sub(new D().setFromMatrixPosition(c.matrixWorld)).normalize():new D(0,0,-1).transformDirection(xa);su.set(u,d)}else(n.visible||n.targetRayVisible!==!1)&&(r=n,a=jm[t],xa.identity().extractRotation(n.matrixWorld),su.set(new D().setFromMatrixPosition(n.matrixWorld),new D(0,0,-1).applyMatrix4(xa)));if(!r){Ea[t]=null;continue}const o=eg(su);Ea[t]=o.button,hl[t]=o.panel,a&&(a.scale.z=o.distance,a.material.color.setHex(o.button||o.panel?8257434:16767370))}const i=Ea[0]??Ea[1],e=hl[0]??hl[1];e!==Za&&(Za=e,Vi()),i!==Yr&&(Yr=i,Ce())}ze.xr.addEventListener("sessionstart",()=>{document.body.classList.add("xr"),ln=null,ii.clear(),cc(),L("stick").hidden=!0,ci.position.set(0,0,Op),ci.rotation.set(0,0,0),At.rotation.set(0,0,0),kl&&xc(!0),Ce()});ze.xr.addEventListener("sessionend",()=>{document.body.classList.remove("xr"),kl=!1,bd&&xc(!1),Wi(),to(),ld(),Ce()});addEventListener("resize",()=>{ze.setSize(innerWidth,innerHeight),!ze.xr.isPresenting&&!mr&&to()});to();const bw=new q0;ze.setAnimationLoop(()=>{const i=Math.min(bw.getDelta(),.1);if(Pa.length){const e=[],t=performance.now()/1e3;for(const n of Pa){const s=Math.min(1,Math.max(0,(t-n.start-n.delay)/n.dur));if(t-n.start<n.delay){e.push(n);continue}n.update(s),s<1?e.push(n):n.done?.()}Pa=e}for(const e of fi)for(let t=0;t<3;t++){const n=jl[e][t];Ma[e][t]+=(n-Ma[e][t])*Math.min(1,i*8),Math.abs(n-Ma[e][t])<.002&&(Ma[e][t]=n)}HT(),WT(),LT(i),ze.xr.isPresenting&&(Sw(),gw(performance.now())),hw(),Kp.uTime.value=performance.now()/1e3,ze.render(ft,At)});function yw(i,e=!1){mr=i,document.body.classList.toggle("xr",i),i?(ln=null,ci.position.set(0,0,Op),ci.rotation.set(0,0,0),At.position.set(0,1.2,0),At.rotation.set(-.42,0,0),At.fov=60,At.aspect=innerWidth/innerHeight,At.updateProjectionMatrix()):(Wi(),At.position.set(0,0,0),At.rotation.set(0,0,0),ci.position.set(0,0,0),to()),xc(i&&e),Ce()}function Pf(){ft.updateMatrixWorld(!0),At.updateMatrixWorld(!0);const i=r=>{const a=r.getWorldPosition(new D).project(At);return{x:(a.x+1)/2*innerWidth,y:(1-a.y)/2*innerHeight}},e=qn.filter(r=>ur.get(r).mesh.visible).map(r=>{const a=ur.get(r),o=90+hr.radToDeg(a.mesh.rotation.x),l=a.mesh.geometry;return{id:r,label:a.label,wager:R.sideWager[r],tiltDeg:+o.toFixed(1),w:+(l.parameters.width*a.mesh.scale.x).toFixed(3),h:l.parameters.height,...i(a.mesh)}}),t=Yt.getWorldPosition(new D),n=At.getWorldPosition(new D),s=Yt.geometry;return{vr:Ri(),preview:mr,panelOpen:Wt,panelVisible:Yt.visible,panelTab:Dn,panelDistance:+t.distanceTo(n).toFixed(3),panelY:+t.y.toFixed(3),regions:Yt.visible?fc.map(r=>{const a=(r.x+r.w/2)/gn-.5,o=.5-(r.y+r.h/2)/rr,l=Yt.localToWorld(new D(a*s.parameters.width,o*s.parameters.height,0)).project(At);return{id:r.id,x:(l.x+1)/2*innerWidth,y:(1-l.y)/2*innerHeight}}):[],pads:e,vrButtons:[Gm,zm,Vm].filter(r=>r.mesh.visible).map(r=>({action:r.action,label:r.label,...i(r.mesh)})),coachStrip:{visible:gr.visible,fontPx:qm,text:dl},genre:xn,sideActive:{...R.sideActive},decisionLocks:ao,drawCalls:ze.info.render.calls}}const tg=ju.replace(/\/+$/,""),Mw=!1;let Hl={active:!0,tier:"default"},vc=!1,Iu=!1;const ho=()=>nT(BM(),Hl.allowedModes);function Tw(i){let e=document.getElementById("brand-cta");if(!i.ctaLabel||!i.ctaUrl){e&&e.remove();return}e||(e=document.createElement("a"),e.id="brand-cta",e.target="_blank",e.rel="noopener noreferrer",e.style.cssText="position:fixed;right:10px;bottom:150px;z-index:7;max-width:46vw;padding:5px 11px;border-radius:999px;background:rgba(20,10,20,0.72);border:1px solid rgba(240,204,128,0.55);color:#f3d58a;font:600 13px Arial,sans-serif;text-decoration:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;",document.body.appendChild(e)),e.textContent=i.ctaLabel,e.href=i.ctaUrl}function Ew(i){let e=document.getElementById("table-paused");if(!e){e=document.createElement("div"),e.id="table-paused",e.setAttribute("role","alertdialog"),e.style.cssText="position:fixed;inset:0;z-index:40;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;background:#1c0f1c;color:#f6ecd8;font-family:Arial,sans-serif;text-align:center;padding:24px;";const n=document.createElement("h1");n.id="table-paused-title",n.style.cssText="margin:0;font-size:30px;color:#f3d58a;",n.textContent="Table Paused — Contact Host";const s=document.createElement("p");s.id="table-paused-brand",s.style.cssText="margin:0;font-size:18px;",e.append(n,s),document.body.appendChild(e)}const t=document.getElementById("table-paused-brand");t.textContent=i.brandName??"",t.hidden=!i.brandName}function Df(){nr=-1,yi(R.handCount)}async function ww(i){if(Hl=i,Iu=!0,i.active===!1){vc=!0,Ew(i);return}const e=i.brandName&&i.brandName!=="Mesa Nights Poker"?i.brandName:void 0;if((i.feltColor||e)&&(of({color:i.feltColor,title:e}),Df()),i.feltLogoUrl){const s=await mf(i.feltLogoUrl);s&&(of({color:i.feltColor,title:e,logo:s}),Df())}if(i.cardBackUrl){const s=await mf(i.cardBackUrl);s&&Hy(Zp,s)}Tw(i),i.brandName&&e&&(document.title=i.brandName+" · 3D/VR Poker Strategy Trainer & Table Simulator");const t=ho();if(!t.some(s=>s.id===It)){const s=t[0].id;q?(It=s,ps(Qu,It)):tc(s,!1)}const n=L("mode-picker");n&&delete n.dataset.sig,na(),Ce()}function If(){if(!$a)return;const i=L("preview-pro"),e=i.nextElementSibling,t=L("pro-toggle");if(t.hidden=!0,Dl){i.textContent="pro unlocked",i.disabled=!0,e&&(e.textContent="pro license active on this device");return}i.textContent="unlock pro",e&&(e.textContent="one-time unlock · opens secure checkout"),i.onclick=()=>{window.location.href=tg+"/api/checkout/pro"}}const Aw=rT(location,tg),Rw=dT();UT().then(()=>{ms(),It=pf(Qs(Qu)),Rw.then(e=>{$a&&(Dl=e.licensed,If(),ms(),Ce())}).catch(()=>{}),If(),Aw.then(e=>ww(e)).catch(()=>{Iu=!0}),bt()&&(ee.bankroll=R.bankroll,ee.unit=R.unit,ee.resetRound(),nr=-1,yi(R.handCount)),yt()&&(V.bankroll=R.bankroll,V.unit=R.unit,V.resetRound(),nr=-1,yi(R.handCount)),Mt()&&(J.bankroll=R.bankroll,J.unit=R.unit,J.resetRound(),nr=-1,yi(R.handCount)),na(),ud(),Ce(),L("loading").hidden=!0;const i={state:()=>({...Mt()?J.snapshot():yt()?V.snapshot():bt()?ee.snapshot():R.snapshot(),gameMode:It,busy:q,drawCalls:ze.info.render.calls,triangles:ze.info.render.triangles,models:{...vu},muted:me.muted,music:Je.state(),sideDefaults:{...mp},chipsVisible:St.count}),rig:e=>{Mt()?J.rigged=e.map(Xo):yt()?V.rigged=e.map(Xo):bt()?ee.rigged=e.map(Xo):R.rigged=e.map(Xo)},setMode:e=>(tc(pf(e)),It),act:Vn,reset:ta,buttonLabels:()=>Object.fromEntries(pi.map(e=>[e.action,e.label])),buttons:()=>pi.filter(e=>e.mesh.visible).map(e=>{const t=e.mesh.getWorldPosition(new D).project(At);return{action:e.action,enabled:e.enabled,x:(t.x+1)/2*innerWidth,y:(1-t.y)/2*innerHeight}}),xrPresenting:()=>ze.xr.isPresenting,ergo:()=>{ft.updateMatrixWorld(!0),At.updateMatrixWorld(!0),ft.getObjectByName("felt")?.parent;const e=r=>{const a=ft.getObjectByName(r);if(!a)return null;const o=new Ei().setFromObject(a);return{min:+o.min.y.toFixed(4),max:+o.max.y.toFixed(4)}},t=[],n=r=>{const a=r.clone().project(At);return{x:(a.x+1)/2*innerWidth,y:(1-a.y)/2*innerHeight,z:a.z}},s=(r,a)=>{if(!r.root.visible)return;r.root.updateMatrixWorld(!0);const o=[];for(const u of[-1,1])for(const d of[-1,1])o.push(n(r.front.localToWorld(new D(u*us/2,d*ds/2,0))));const l=o.map(u=>u.y),c=o.map(u=>u.x);t.push({label:a,faceUp:r.faceUp,top:Math.min(...l),bottom:Math.max(...l),left:Math.min(...c),right:Math.max(...c),behind:o.some(u=>u.z>1)})};for(const r of fi)_s[r].forEach((a,o)=>s(a,r+o));return pr.forEach((r,a)=>s(r,"comm"+a)),zi.forEach((r,a)=>s(r,"dealer"+a)),lo.forEach((r,a)=>s(r,"dsExtra"+a)),{feltY:lt,tableLevel:Ct,tableLevelName:Hi[Ct],rigZ:ci.position.z,cardPitchDeg:hr.radToDeg(Bp),felt:e("felt"),rail:e("rail"),column:e("column"),foot:e("foot"),base:e("base"),cards:t,vw:innerWidth,vh:innerHeight}},mr:e=>(typeof e=="boolean"&&xc(e),{mrSupported:Ja,mrActive:bd,roomVisible:!!Cl?.visible&&!!Rl?.visible,clearAlpha:ze.getClearAlpha(),background:ft.background!==null}),vrUi:Pf,gestures:xw,gesturePose:_w,gestureReset:()=>{_r.reset(),is.length=0},setGestures:gc,pwa:()=>({swSupported:"serviceWorker"in navigator,secure:window.isSecureContext,swState:Ta}),vrPreview:(e,t=!1)=>(yw(e,t),Pf()),branding:()=>({ready:Iu,paused:vc,slug:Hl.slug??null,config:{...Hl},modes:ho().map(e=>e.id),cta:document.getElementById("brand-cta")?.textContent??null}),license:()=>({enforced:$a,licensed:Dl,proUnlocked:Nn(),metaBuild:Mw}),trainer:()=>({proPreview:Nn(),coachMode:rt,coachOn:Xt(),turbo:zn,startBankroll:ct,stats:{..._n,accuracy:Up(_n)},lastGrade:hn,coachText:L("coach").hidden?"":L("coach").textContent,hint:L("ride").classList.contains("coach-hint")?Mt()?"raise":yt()?"bet":bt()?"play":"hold":L("bet3").classList.contains("coach-hint")?"bet3":L("pull").classList.contains("coach-hint")?Mt()?"fold":yt()?"pass":bt()?"fold":"pull":null,evalNow:Mt()?ac():yt()?rc():bt()?sc():ic()}),view:()=>({mode:cn,seat:Gi,moving:!!ln,x:ai.x,y:ai.y,z:ai.z,yaw:si,pitch:Cs,zoom:tr,fov:vi,stickVisible:!L("stick").hidden,viewbarVisible:getComputedStyle(L("viewbar")).display!=="none"})};window.__LIR__=i,window.__LMRI__=i,window.__MNP__=i}).catch(i=>{console.error("failed to load models",i),L("loading").textContent="could not load the table: "+(i?.message??i)});
